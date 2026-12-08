import ratings from "./nearby-ratings.json";
import records from "./nearby-places.json";
import facts from "./nearby-facts.json";

export type Locale = "id" | "en";
type Localized = [string, string];
type Facts = { source: string; manager?: string[]; hours?: string[]; fee?: string[] };
const factsBySlug: Partial<Record<string, Facts>> = facts;
export type Place = (typeof records)[number];

export const places = records;
export const local = (value: readonly string[], lang: Locale) => value[lang === "en" ? 1 : 0];
export const guidePath = (lang: Locale, slug = "") =>
  (lang === "en" ? "/en/nearby/" : "/sekitar/") + (slug ? slug + "/" : "");
export const mapQuery = (place: Place) => [place.name[0], place.address, place.area, "Jakarta"].join(", ");
type MapsRating = { score: number; count: number; observed: string; placeId: string };
const ratingsBySlug: Partial<Record<string, MapsRating>> = ratings;
export const mapRating = (place: Place) => ratingsBySlug[place.slug];

export function mapLink(place: Place) {
  const rating = mapRating(place);
  const query = new URLSearchParams({api: "1", query: mapQuery(place)});
  if (rating) query.set("query_place_id", rating.placeId);
  return "https://www.google.com/maps/search/?" + query;
}

export function directions(place: Place) {
  const rating = mapRating(place);
  const query = new URLSearchParams({
    api: "1", origin: "Taman Suropati, Menteng, Jakarta", destination: mapQuery(place),
  });
  if (rating) query.set("destination_place_id", rating.placeId);
  return "https://www.google.com/maps/dir/?" + query;
}

export const visitFacts = (place: Place) => factsBySlug[place.slug];
export const otherLanguage = (lang: Locale): Locale => lang === "en" ? "id" : "en";

export const types: Record<string, Localized> = {
  park: ["Taman kota", "City park"],
  museum: ["Museum", "Museum"],
  monument: ["Landmark", "Landmark"],
  arts: ["Pusat seni", "Arts venue"],
  market: ["Kawasan belanja", "Shopping destination"],
  worship: ["Tempat ibadah", "Place of worship"],
  harbour: ["Pelabuhan", "Harbour"],
};

const corridors = [
  { areas: ["Menteng", "Cikini"], name: ["Menteng, Cikini & Thamrin", "Menteng, Cikini & Thamrin"] },
  { areas: ["Gambir", "Sawah Besar", "Senen", "Tanah Abang"], name: ["Gambir, Pasar Baru, Senen & Tanah Abang", "Gambir, Pasar Baru, Senen & Tanah Abang"] },
  { areas: ["Kota Tua", "Glodok", "Penjaringan"], name: ["Kota Tua, Glodok & Sunda Kelapa", "Kota Tua, Glodok & Sunda Kelapa"] },
  { areas: ["Senayan", "Tebet", "Mampang Prapatan"], name: ["Jakarta Selatan", "South Jakarta"] },
];

export const groups = corridors.map(({areas, name}) => ({
  name,
  places: places.filter(place => areas.includes(place.area)),
})).filter(group => group.places.length);

export function related(place: Place) {
  const group = groups.find(group => group.places.includes(place));
  return (group?.places ?? places).filter(candidate => candidate !== place)
    .sort((a, b) => Number(b.area === place.area) - Number(a.area === place.area))
    .slice(0, 3);
}
