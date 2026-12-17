// Readable fleet URLs, e.g. /fleet/develon-dx190wa-wheel-excavator-ast-06qdxv
//
// The slug is the brand, model name and asset ID, so two units of the same model
// still get different URLs and the ID keeps each URL tied to one machine.
// Old /fleet/AST-XXXXXX links (and slugs from a renamed model) redirect to the
// current slug in src/app/fleet/[id]/page.tsx.

export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function fleetSlug(assetId: string, brand: string, name: string): string {
  return slugify(`${brand} ${name} ${assetId}`) || encodeURIComponent(assetId);
}

export function fleetPath(assetId: string, brand: string, name: string): string {
  return `/fleet/${fleetSlug(assetId, brand, name)}`;
}
