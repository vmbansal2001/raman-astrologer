import assert from "node:assert/strict";
import test from "node:test";
import { resolveVideoSource } from "../lib/video";

test("the introduction plays directly from the website's own media", () => {
  assert.deepEqual(resolveVideoSource("/videos/introduction.mp4"), {
    type: "file",
    src: "/videos/introduction.mp4",
  });
  assert.equal(resolveVideoSource("/assets/videos/introduction.mp4")?.type, "file");
  assert.equal(
    resolveVideoSource("https://cdn.sanity.io/files/xqbous5j/production/video.mp4")
      ?.type,
    "file",
  );
});

test("existing YouTube links use the privacy-enhanced player", () => {
  const expected = {
    type: "youtube",
    src: "https://www.youtube-nocookie.com/embed/6aUTFE9acyI?autoplay=1&rel=0",
  };
  for (const url of [
    "https://www.youtube.com/embed/6aUTFE9acyI?version=3&rel=1",
    "https://www.youtube.com/watch?v=6aUTFE9acyI",
    "https://youtu.be/6aUTFE9acyI",
  ])
    assert.deepEqual(resolveVideoSource(url), expected);
});

test("WordPress players and unapproved sources cannot be embedded", () => {
  for (const url of [
    "https://video.wordpress.com/embed/GorbkLtS",
    "https://videopress.com/embed/GorbkLtS",
    "https://youtube.com.example.com/embed/6aUTFE9acyI",
    "http://www.youtube.com/watch?v=6aUTFE9acyI",
    "javascript:alert(1)",
    "//example.com/video.mp4",
    "/videos/../video.mp4",
    "https://www.youtube.com/watch?v=invalid",
  ])
    assert.equal(resolveVideoSource(url), null, url);
});
