import type { CitySearchParams, PageState } from "./types.js";

const STORAGE_KEY = "tamara-cities-lab6-state";

export const defaultState: PageState = {
  theme: "light",
  countryIds: "UA",
  namePrefix: "Ky",
  minPopulation: "100000",
  limit: "5"
};

export function loadState(): PageState {
  try {
    const saved: Partial<PageState> | null = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") as Partial<PageState> | null;
    return { ...defaultState, ...saved };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return defaultState;
  }
}

export function saveState(state: PageState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetSearchParams(): CitySearchParams {
  return {
    countryIds: defaultState.countryIds,
    namePrefix: defaultState.namePrefix,
    minPopulation: defaultState.minPopulation,
    limit: defaultState.limit
  };
}
