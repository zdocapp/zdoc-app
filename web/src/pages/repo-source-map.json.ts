import type { APIRoute } from "astro";
import { getRepoSourceLangMap } from "@/lib/content";

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(getRepoSourceLangMap()), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
