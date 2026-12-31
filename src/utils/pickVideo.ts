// Copyright (C) 2026 Yotam Sechayk
// SPDX-License-Identifier: AGPL-3.0-or-later

// Which picked or dropped file is the lecture. The MIME type is the browser's guess from the
// extension, and it is often empty (a .mov or .m4v on some systems, anything with an unusual
// extension), so a type check alone silently ignored real videos: the picker closed and nothing
// happened, with no error.
//
// `.ts` is left out on purpose. It is a video container, but far more often TypeScript, and a
// source file must not win over the real video picked with it.
const isVideoFile = (f: File) =>
  f.type.startsWith("video/") || /\.(mp4|m4v|mov|webm|mkv|avi|mpe?g|m2ts|3gp|ogv|wmv)$/i.test(f.name);

export const isMomentsFile = (f: File) => /\.json$/i.test(f.name);

// A recognised video wins. Failing that, it depends on what there is to lose. With nothing open,
// any file that is not a moments sidecar is tried, and the analyzer says plainly if it cannot
// read it. With a video open, a guess would throw that video away for a stray text file or
// image, so there is no guess.
export function pickVideo(files: File[], videoOpen: boolean): File | undefined {
  const known = files.find(isVideoFile);
  return known || videoOpen ? known : files.find((f) => !isMomentsFile(f));
}
