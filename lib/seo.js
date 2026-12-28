export const SITE_NAME = "PayCalcify";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://paycalcify.vercel.app"
).replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "PayCalcify — Free U.S. Work Hours, Overtime & Pay Calculators",
};

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}) {
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
