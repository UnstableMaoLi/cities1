const STORAGE_KEY = "tamara-cities-lab6-state";
export const defaultState = {
    theme: "light",
    countryIds: "UA",
    namePrefix: "Ky",
    minPopulation: "100000",
    limit: "5"
};
export function loadState() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
        return { ...defaultState, ...saved };
    }
    catch {
        localStorage.removeItem(STORAGE_KEY);
        return defaultState;
    }
}
export function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
export function resetSearchParams() {
    return {
        countryIds: defaultState.countryIds,
        namePrefix: defaultState.namePrefix,
        minPopulation: defaultState.minPopulation,
        limit: defaultState.limit
    };
}
