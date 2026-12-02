"use client";
import { useState } from "react";
import { resolveVideoSource } from "@/lib/video";
import { Icon } from "./icons";

export function Video({
  url,
  title = "A perspective from Acharya Raman",
  poster,
  duration,
}: {
  url: string;
  title?: string;
  poster?: string;
  duration?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const source = resolveVideoSource(url);
  if (!source) return null;
  if (playing) {
    if (source.type === "file")
      return (
        <video
          className="video-embed"
          controls
          autoPlay
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={title}
        >
          <source src={source.src} type="video/mp4" />
          Your browser does not support this video.{" "}
          <a href={source.src}>Open video.</a>
        </video>
      );
    return (
      <iframe
        className="video-embed"
        title={title}
        src={source.src}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }
  return (
    <button
      className="video-facade"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
    >
      <span>
        <Icon name="play" size={24} />
      </span>
      <strong>{title}</strong>
      <small>{duration ? `Play video · ${duration}` : "Play video"}</small>
    </button>
  );
}
