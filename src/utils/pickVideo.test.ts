// Copyright (C) 2026 Yotam Sechayk
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, expect, it } from "vitest";
import { pickVideo } from "./pickVideo";

const file = (name: string, type = "") => new File(["x"], name, { type });
const picked = (files: File[], videoOpen: boolean) => pickVideo(files, videoOpen)?.name;

describe("pickVideo", () => {
  it("recognises a video whose type the browser left empty", () => {
    for (const name of ["a.mov", "a.m4v", "A.MOV", "a.avi"]) {
      expect(picked([file(name)], false)).toBe(name);
      expect(picked([file(name)], true)).toBe(name);
    }
  });

  it("tries an unknown file when nothing is open, so the viewer gets a reason", () => {
    expect(picked([file("lecture.bin", "application/octet-stream")], false)).toBe("lecture.bin");
    expect(picked([file("notes.txt", "text/plain")], false)).toBe("notes.txt");
  });

  it("never replaces an open video with a file it does not recognise", () => {
    expect(picked([file("notes.txt", "text/plain")], true)).toBeUndefined();
    expect(picked([file("slide.png", "image/png")], true)).toBeUndefined();
    expect(picked([file("notes.txt", "text/plain"), file("l.veasyguide.json")], true)).toBeUndefined();
  });

  it("prefers the real video over whatever was picked with it", () => {
    const video = file("lecture.mp4", "video/mp4");
    expect(picked([file("slides.ts"), video], false)).toBe("lecture.mp4");
    expect(picked([file("notes.txt", "text/plain"), video], true)).toBe("lecture.mp4");
  });

  it("never takes a moments file for the video", () => {
    expect(picked([file("l.veasyguide.json", "application/json")], false)).toBeUndefined();
    expect(picked([], false)).toBeUndefined();
  });
});
