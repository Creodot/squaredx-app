import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata({
  title,
  description,
  path,
  social = title,
}: {
  title: string;
  description: string;
  path: string;
  social?: string;
}): Metadata {
  const full = `${social} | ${site.name}`;
  return {
    title: path === "/" ? { absolute: `${title} | ${site.name}` } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: site.name,
      url: path,
      title: full,
      description,
    },
    twitter: {
      card: "summary_large_image",
      site: site.x,
      title: full,
      description,
    },
  };
}

export function pageJsonLd({ title: name, description, path }: { title: string; description: string; path: string }) {
  const home = path === "/";
  const url = `${site.url}${home ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en-GB",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#org` },
        ...(home ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
      },
      ...(home
        ? []
        : [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: site.name, item: site.url },
                { "@type": "ListItem", position: 2, name, item: url },
              ],
            },
          ]),
    ],
  };
}
