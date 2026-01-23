const MAP_TOKEN =
  "pk.eyJ1IjoiZmFpemFuLXJhbXphbjM2IiwiYSI6ImNta25wY2ZqbjBqcGozZHNlNnZ1aWl3amEifQ.wtaH_xQ01j04eMYsItAsTg";
const MAPBOX_BASE = "https://api.mapbox.com/geocoding/v5/mapbox.places";
export function getMapPreview(lat, lng) {
  const zoom = 14;
  const width = 400;
  const height = 200;

  return `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/${lng},${lat},${zoom}/${width}x${height}?access_token=${MAP_TOKEN}`;
}

export async function getAddress(lat, lng) {
  const response = await fetch(
    `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${MAP_TOKEN}`,
  );

  const data = await response.json();

  if (!data.features || data.features.length === 0) return null;

  return extractAddress(data.features);
}

function extractAddress(features) {
  const get = (type) => features.find((f) => f.place_type.includes(type))?.text;

  const street = get("address");
  const town = get("neighborhood") || get("locality");
  const city = get("place");
  const province = get("region");
  const country = get("country");

  return [street, town, city, province, country].filter(Boolean).join(", ");
}
