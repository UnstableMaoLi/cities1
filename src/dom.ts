import type { City, CityPageElements, CitySearchParams, StatusType } from "./types.js";

export function getRequiredElement<T extends HTMLElement>(id: string, constructor: { new (): T }): T {
  const element: HTMLElement | null = document.getElementById(id);

  if (!(element instanceof constructor)) {
    throw new Error(`Required element #${id} was not found or has an unexpected type.`);
  }

  return element;
}

export function getPageElements(): CityPageElements {
  return {
    form: getRequiredElement("citySearchForm", HTMLFormElement),
    apiKeyInput: getRequiredElement("apiKey", HTMLInputElement),
    countrySelect: getRequiredElement("countryIds", HTMLSelectElement),
    namePrefixInput: getRequiredElement("namePrefix", HTMLInputElement),
    minPopulationInput: getRequiredElement("minPopulation", HTMLInputElement),
    limitSelect: getRequiredElement("limit", HTMLSelectElement),
    demoButton: getRequiredElement("demoDataButton", HTMLButtonElement),
    clearButton: getRequiredElement("clearApiButton", HTMLButtonElement),
    status: getRequiredElement("apiStatus", HTMLElement),
    results: getRequiredElement("cityResults", HTMLElement),
    counter: getRequiredElement("cityCounter", HTMLElement),
    themeToggle: document.getElementById("themeToggle") instanceof HTMLButtonElement
      ? document.getElementById("themeToggle") as HTMLButtonElement
      : null,
    backToTop: document.getElementById("backToTop") instanceof HTMLButtonElement
      ? document.getElementById("backToTop") as HTMLButtonElement
      : null,
    visitStatus: document.getElementById("visitStatus")
  };
}

export function collectSearchParams(elements: CityPageElements): CitySearchParams {
  return {
    countryIds: elements.countrySelect.value,
    namePrefix: elements.namePrefixInput.value,
    minPopulation: elements.minPopulationInput.value,
    limit: elements.limitSelect.value
  };
}

export function fillForm(elements: CityPageElements, params: CitySearchParams): void {
  elements.countrySelect.value = params.countryIds;
  elements.namePrefixInput.value = params.namePrefix;
  elements.minPopulationInput.value = params.minPopulation;
  elements.limitSelect.value = params.limit;
}

export function setStatus(elements: CityPageElements, message: string, type: StatusType = "default"): void {
  elements.status.textContent = message;
  elements.status.className = `panel api-status-card api-status-${type}`;
}

export function renderCities(elements: CityPageElements, cities: City[]): void {
  elements.counter.textContent = `${cities.length} cities`;

  if (cities.length === 0) {
    elements.results.innerHTML = `
      <article class="panel empty-card">
        <h3>No cities to display</h3>
        <p>Use the form above to request data from the external API.</p>
      </article>
    `;
    return;
  }

  elements.results.innerHTML = cities.map((city: City): string => `
    <article class="panel city-card">
      <div class="city-card-header">
        <span class="badge">${escapeHtml(city.countryCode || "N/A")}</span>
        <span class="city-type">${escapeHtml(city.type || "CITY")}</span>
      </div>
      <h3>${escapeHtml(city.name || city.city || "Unknown city")}</h3>
      <p>${escapeHtml(city.country || "Unknown country")}${city.region ? `, ${escapeHtml(city.region)}` : ""}</p>
      <dl class="city-stats">
        <div>
          <dt>Population</dt>
          <dd>${formatNumber(city.population)}</dd>
        </div>
        <div>
          <dt>Latitude</dt>
          <dd>${formatCoordinate(city.latitude)}</dd>
        </div>
        <div>
          <dt>Longitude</dt>
          <dd>${formatCoordinate(city.longitude)}</dd>
        </div>
        <div>
          <dt>Timezone</dt>
          <dd>${escapeHtml(city.timezone || "—")}</dd>
        </div>
      </dl>
    </article>
  `).join("");
}

export function updateVisitStatus(element: HTMLElement | null): void {
  if (!element) return;

  const formatted: string = new Intl.DateTimeFormat("uk-UA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());

  element.textContent = `Compiled TypeScript module is active. Page opened: ${formatted}.`;
}

function formatNumber(value: number | undefined): string {
  if (typeof value !== "number") return "—";
  return new Intl.NumberFormat("uk-UA").format(value);
}

function formatCoordinate(value: number | undefined): string {
  if (typeof value !== "number") return "—";
  return value.toFixed(4);
}

function escapeHtml(value: string | number): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
