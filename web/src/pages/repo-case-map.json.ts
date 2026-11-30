import type { APIRoute } from "astro";
import { getRepoCaseMap } from "@/lib/content";

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(getRepoCaseMap()), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
