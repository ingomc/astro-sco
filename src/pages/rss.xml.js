import rss from "@astrojs/rss";
import { getContentCollection } from "../lib/content-source";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";

// Astro 4 erwartet `GET` (großgeschrieben) – mit `get` wurde der Feed gar nicht erzeugt (404).
export async function GET(context) {
  const now = new Date();
  // Entwürfe (hidden) und noch nicht veröffentlichte Termine nicht in den Feed.
  const events = (await getContentCollection("veranstaltungen"))
    .filter((event) => event.data.pubDate <= now && !event.data.hidden)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: events.map((event) => ({
      title: event.data.title,
      description: event.data.description,
      pubDate: event.data.pubDate,
      link: `/veranstaltungen/${event.slug}/`,
    })),
  });
}
