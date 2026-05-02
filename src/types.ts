export interface City {
  id?: number;
  wikiDataId?: string;
  type?: string;
  city?: string;
  name: string;
  country: string;
  countryCode: string;
  region?: string;
  regionCode?: string;
  latitude: number;
  longitude: number;
  population?: number;
  timezone?: string;
}

export interface CitiesApiResponse {
  data: City[];
  links?: Array<{
    rel: string;
    href: string;
  }>;
  metadata?: {
    currentOffset?: number;
    totalCount?: number;
  };
}

export interface CitySearchParams {
  countryIds: string;
  namePrefix: string;
  minPopulation: string;
  limit: string;
}

export interface PageState extends CitySearchParams {
  theme: "light" | "dark";
}

export type StatusType = "default" | "loading" | "success" | "warning" | "error";

export interface CityPageElements {
  form: HTMLFormElement;
  apiKeyInput: HTMLInputElement;
  countrySelect: HTMLSelectElement;
  namePrefixInput: HTMLInputElement;
  minPopulationInput: HTMLInputElement;
  limitSelect: HTMLSelectElement;
  demoButton: HTMLButtonElement;
  clearButton: HTMLButtonElement;
  status: HTMLElement;
  results: HTMLElement;
  counter: HTMLElement;
  themeToggle: HTMLButtonElement | null;
  backToTop: HTMLButtonElement | null;
  visitStatus: HTMLElement | null;
}
