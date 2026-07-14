export type TravelMode = "driving" | "walking";

export interface NavigationOptions {
  name?: string;
  googlePlaceId?: string;
  applePlaceId?: string;
  travelMode?: TravelMode;
}

function coordinates(lat: number, lng: number) {
  return `${lat},${lng}`;
}

export function googleDirections(
  lat: number,
  lng: number,
  options: NavigationOptions = {},
) {
  const url = new URL("https://www.google.com/maps/dir/");
  url.searchParams.set("api", "1");
  url.searchParams.set("destination", coordinates(lat, lng));
  url.searchParams.set("travelmode", options.travelMode ?? "walking");
  if (options.googlePlaceId) {
    url.searchParams.set("destination_place_id", options.googlePlaceId);
  }
  return url.toString();
}

export function googlePlace(
  lat: number,
  lng: number,
  options: NavigationOptions = {},
) {
  const url = new URL("https://www.google.com/maps/search/");
  url.searchParams.set("api", "1");
  url.searchParams.set("query", coordinates(lat, lng));
  if (options.googlePlaceId) {
    url.searchParams.set("query_place_id", options.googlePlaceId);
  }
  return url.toString();
}

export function appleDirections(
  lat: number,
  lng: number,
  options: NavigationOptions = {},
) {
  const url = new URL("https://maps.apple.com/directions");
  url.searchParams.set("destination", coordinates(lat, lng));
  url.searchParams.set("mode", options.travelMode ?? "walking");
  if (options.applePlaceId) {
    url.searchParams.set("destination-place-id", options.applePlaceId);
  }
  return url.toString();
}

export function applePlace(
  lat: number,
  lng: number,
  options: NavigationOptions = {},
) {
  const url = new URL("https://maps.apple.com/place");
  if (options.applePlaceId) {
    url.searchParams.set("place-id", options.applePlaceId);
  } else {
    url.searchParams.set("coordinate", coordinates(lat, lng));
    if (options.name) url.searchParams.set("name", options.name);
  }
  return url.toString();
}
