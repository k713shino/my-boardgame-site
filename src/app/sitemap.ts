import type { MetadataRoute } from "next";
import { getAllPosts, getAllGames, getAllPlays } from "@/lib/content";
import { fetchAllGVGames } from "@/lib/gamevault";
import { manuals } from "./vrchat/manuals";

const BASE_URL = "https://my-boardgame-site.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = getAllPosts();
  const games = getAllGames();
  const plays = getAllPlays();
  const gvGames = await fetchAllGVGames();

  const staticPages: MetadataRoute.Sitemap = [
    ...manuals.map(({ slug }) => ({
      url: `${BASE_URL}/vrchat/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${BASE_URL}/vrchat/message-uchiwa`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/vrchat/baby-bottle-penlight`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/vrchat/surface-snapper`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/vrchat/vrc-desk-switch`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/vrchat/upload-checker`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/vrchat/hair-colorist`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/games`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/posts`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/plays`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/events`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/vrchat`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/vrchat/vrc-memory-album`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/posts/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const gamePages: MetadataRoute.Sitemap = games.map((game) => ({
    url: `${BASE_URL}/games/${game.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const playPages: MetadataRoute.Sitemap = plays.map((play) => ({
    url: `${BASE_URL}/plays/${play.id}`,
    lastModified: play.date ? new Date(play.date) : new Date(),
    changeFrequency: "never" as const,
    priority: 0.4,
  }));

  const gvGamePages: MetadataRoute.Sitemap = gvGames.map((game) => ({
    url: `${BASE_URL}/games/gv/${game.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...postPages, ...gamePages, ...gvGamePages, ...playPages];
}
