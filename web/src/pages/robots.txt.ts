import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin ?? "";
  const body = [
    // Link-preview crawlers obey robots.txt. They need the page and its /og/ image to draw a card.
    "User-agent: Twitterbot",
    "User-agent: facebookexternalhit",
    "User-agent: LinkedInBot",
    "User-agent: Slackbot",
    "User-agent: Discordbot",
    "User-agent: TelegramBot",
    "User-agent: WhatsApp",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /intro",
    "Disallow: /og/",
    "Disallow: /api/",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};
