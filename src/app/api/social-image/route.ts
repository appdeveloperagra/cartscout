import { createElement } from "react";
import { ImageResponse } from "next/og";
import SocialImage from "@/components/social-image";

function getSocialText(value: string | null, fallback: string, maximumLength: number) {
  return value?.replace(/[\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, maximumLength) || fallback;
}

export function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const title = getSocialText(
    searchParams.get("title"),
    "Golf Carts for Sale & Hire in South Africa | CartScout",
    100,
  );
  const description = getSocialText(
    searchParams.get("description"),
    "Compare golf carts and request a rental with CartScout.",
    180,
  );

  return new ImageResponse(createElement(SocialImage, { title, description }), {
    width: 1200,
    height: 630,
  });
}
