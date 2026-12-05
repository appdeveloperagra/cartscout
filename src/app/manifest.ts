import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CartScout - Golf Carts for Sale & Hire",
    short_name: "CartScout",
    description: "Explore golf carts for sale and hire in South Africa.",
    start_url: "/",
    display: "browser",
    background_color: "#fcfbf7",
    theme_color: "#244b3b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
