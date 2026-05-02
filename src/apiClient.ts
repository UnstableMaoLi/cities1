import type { CitiesApiResponse, City, CitySearchParams } from "./types.js";

const GEO_DB_ENDPOINT = "https://wft-geo-db.p.rapidapi.com/v1/geo/cities";
const GEO_DB_HOST = "wft-geo-db.p.rapidapi.com";

export class ApiRequestError extends Error {
  public readonly status: number;

  constructor(status: number, statusText: string) {
    super(`Request failed: ${status} ${statusText}`);
    this.name = "ApiRequestError";
    this.status = status;
  }
}

export function buildCitiesUrl(params: CitySearchParams): string {
  const searchParams: URLSearchParams = new URLSearchParams();

  if (params.countryIds.trim()) {
    searchParams.set("countryIds", params.countryIds.trim());
  }

  if (params.namePrefix.trim()) {
    searchParams.set("namePrefix", params.namePrefix.trim());
  }

  if (params.minPopulation.trim()) {
    searchParams.set("minPopulation", params.minPopulation.trim());
  }

  searchParams.set("limit", params.limit.trim() || "5");
  searchParams.set("sort", "-population");

  return `${GEO_DB_ENDPOINT}?${searchParams.toString()}`;
}

export async function fetchCities(apiKey: string, params: CitySearchParams): Promise<City[]> {
  const cleanedKey: string = apiKey.trim();

  if (!cleanedKey) {
    throw new Error("RapidAPI key is required.");
  }

  const response: Response = await fetch(buildCitiesUrl(params), {
    method: "GET",
    headers: {
      "X-RapidAPI-Key": cleanedKey,
      "X-RapidAPI-Host": GEO_DB_HOST
    }
  });

  if (!response.ok) {
    throw new ApiRequestError(response.status, response.statusText);
  }

  const json: CitiesApiResponse = await response.json() as CitiesApiResponse;
  return Array.isArray(json.data) ? json.data : [];
}
