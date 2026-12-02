export type VideoSource =
  | { type: "file"; src: string }
  | { type: "youtube"; src: string };

export function resolveVideoSource(url: string): VideoSource | null {
  if (/^\/(?:assets\/)?videos\/[a-z0-9][a-z0-9._-]*\.mp4$/i.test(url))
    return { type: "file", src: url };

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    if (
      parsed.hostname === "cdn.sanity.io" &&
      /^\/files\/[^/]+\/[^/]+\/[^/]+\.mp4$/i.test(parsed.pathname)
    )
      return { type: "file", src: parsed.href };

    if (
      ![
        "www.youtube.com",
        "youtube.com",
        "youtu.be",
        "www.youtube-nocookie.com",
      ].includes(parsed.hostname)
    )
      return null;

    const id =
      parsed.hostname === "youtu.be"
        ? parsed.pathname.slice(1)
        : parsed.searchParams.get("v") ||
          parsed.pathname.split("/").filter(Boolean).pop();
    return /^[a-zA-Z0-9_-]{11}$/.test(id || "")
      ? {
          type: "youtube",
          src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
        }
      : null;
  } catch {
    return null;
  }
}
