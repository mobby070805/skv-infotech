import { NextResponse, type NextRequest } from "next/server";

/**
 * Spam / junk URLs that bots and spam links point at this domain.
 * None of these are, or have ever been, pages of this site, so they answer
 * 410 Gone, which tells Google to drop them faster than a 404.
 *
 * They are patterns, not a fixed list, because new variations keep appearing.
 * Real pages are only /, /about, /contact, /terms, /privacy (plus /api/enquiry,
 * /robots.txt, /sitemap.xml and static files): nothing below overlaps them.
 */
const GONE_PATHS: RegExp[] = [
  /^\/\d+\.shtml$/i, //                 /5707277.shtml
  /^\/products\/\d+(?:\/.*)?$/i, //     /products/7773647/
  /^\/public\/products\/\d+(?:\/.*)?$/i, // /public/products/123
  /^\/search(?:\/.*)?$/i, //            /search?anything
  /^\/zhhant(?:\/.*)?$/i, //            /zhHant/...
  /^\/shop(?:\/.*)?$/i, //              /shop/...
  /^\/jukyuban(?:\/.*)?$/i, //          /jukyuban/
  /^\/toyu(?:\/.*)?$/i, //              /toyu/...
];

/** Spam query strings on the homepage. Tracking tags (utm_*, gclid, fbclid…) are untouched. */
function isGoneHomepageQuery(params: URLSearchParams): boolean {
  for (const [key, value] of params) {
    if (key === "k" && /^\d+$/.test(value)) return true; //     /?k=0208539610
    if (/^tab.*\.html$/i.test(key)) return true; //            /?tab10457hifkjsjc568.html
  }
  return false;
}

const GONE_BODY = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>410 Gone | SKV Infotech</title></head>
<body style="font-family:system-ui,sans-serif;text-align:center;padding:4rem 1rem;color:#1f2937">
<h1>This page does not exist</h1><p>The address you followed is not part of the SKV Infotech website.</p>
<p><a href="/" style="color:#2E7D1F">Go to the SKV Infotech homepage</a></p></body></html>`;

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  const gone = pathname === "/" ? isGoneHomepageQuery(searchParams) : GONE_PATHS.some((re) => re.test(pathname));
  if (gone) {
    return new NextResponse(req.method === "HEAD" ? null : GONE_BODY, {
      status: 410,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  // Old page from a previous version of the site: send its visitors to the homepage.
  if (/^\/e-waste-recycling-chennai\.php\/?$/i.test(pathname)) {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // Next's automatic trailing-slash redirect is switched off (next.config.ts) so spam
  // paths like /products/123/ answer 410 directly instead of redirecting first.
  // Every other URL keeps the old behaviour: /about/ → /about (308).
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.replace(/\/+$/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Skip build assets and the form API; everything else (pages, unknown paths) is checked.
  matcher: ["/((?!_next/static|_next/image|api/).*)"],
};
