import { fetchCities } from "./apiClient.js";
import { demoCities } from "./data.js";
import { collectSearchParams, fillForm, getPageElements, renderCities, setStatus, updateVisitStatus } from "./dom.js";
import { defaultState, loadState, resetSearchParams, saveState } from "./state.js";
let pageState = loadState();
document.addEventListener("DOMContentLoaded", () => {
    try {
        const elements = getPageElements();
        updateVisitStatus(elements.visitStatus);
        initializeTheme(elements);
        initializeBackToTop(elements);
        initializeRevealBlocks();
        initializeForm(elements);
    }
    catch (error) {
        console.error(error);
    }
});
function initializeForm(elements) {
    fillForm(elements, pageState);
    renderCities(elements, []);
    elements.form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const params = collectSearchParams(elements);
        pageState = { ...pageState, ...params };
        saveState(pageState);
        await loadCitiesFromApi(elements, params);
    });
    elements.form.addEventListener("input", () => {
        const params = collectSearchParams(elements);
        pageState = { ...pageState, ...params };
        saveState(pageState);
    });
    elements.demoButton.addEventListener("click", () => {
        setStatus(elements, "Demo data is shown. Use a RapidAPI key to receive live data from GeoDB Cities.", "success");
        renderCities(elements, demoCities);
    });
    elements.clearButton.addEventListener("click", () => {
        const params = resetSearchParams();
        pageState = { ...defaultState, theme: pageState.theme };
        fillForm(elements, params);
        saveState(pageState);
        renderCities(elements, []);
        setStatus(elements, "Results cleared. Enter search parameters and load cities again.", "default");
    });
}
async function loadCitiesFromApi(elements, params) {
    const apiKey = elements.apiKeyInput.value.trim();
    if (!apiKey) {
        setStatus(elements, "Please enter your RapidAPI key first. Without it the request cannot be authorized.", "error");
        renderCities(elements, []);
        return;
    }
    setStatus(elements, "Loading data from GeoDB Cities API...", "loading");
    try {
        const cities = await fetchCities(apiKey, params);
        if (cities.length === 0) {
            setStatus(elements, "The API returned no cities for these filters. Try another prefix, country or population value.", "warning");
            renderCities(elements, []);
            return;
        }
        setStatus(elements, `Loaded ${cities.length} cities from GeoDB Cities API.`, "success");
        renderCities(elements, cities);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown request error";
        setStatus(elements, `Error: ${message}. Check the API key, Internet connection or request limit.`, "error");
        renderCities(elements, []);
    }
}
function initializeTheme(elements) {
    applyTheme(elements, pageState.theme);
    elements.themeToggle?.addEventListener("click", () => {
        pageState.theme = document.body.classList.contains("dark-theme") ? "light" : "dark";
        applyTheme(elements, pageState.theme);
        saveState(pageState);
    });
}
function applyTheme(elements, theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-theme", isDark);
    if (elements.themeToggle) {
        elements.themeToggle.textContent = isDark ? "Light theme" : "Dark theme";
        elements.themeToggle.setAttribute("aria-pressed", String(isDark));
    }
}
function initializeBackToTop(elements) {
    if (!elements.backToTop)
        return;
    const updateButton = () => {
        elements.backToTop?.classList.toggle("back-to-top-visible", window.scrollY > 420);
    };
    window.addEventListener("scroll", updateButton, { passive: true });
    elements.backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    updateButton();
}
function initializeRevealBlocks() {
    const blocks = document.querySelectorAll(".reveal-target");
    if (!("IntersectionObserver" in window)) {
        blocks.forEach((block) => block.classList.add("is-visible"));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.16 });
    blocks.forEach((block) => observer.observe(block));
}
