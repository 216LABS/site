import OgImage from "./card";

// Normal route so /opengraph-image stays stable. A metadata image file under
// the site route group would be published at a hashed path.
export function GET() {
  return OgImage();
}
