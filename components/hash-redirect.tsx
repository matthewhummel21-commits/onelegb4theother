"use client";

import { useEffect } from "react";

/** Old homepage anchors still land on the dedicated form pages. */
export function HashRedirect() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#request")) {
      window.location.replace("/request");
      return;
    }
    if (hash.startsWith("#donate")) {
      const donated = hash.includes("donated=1") || window.location.search.includes("donated=1");
      window.location.replace(donated ? "/donate?donated=1" : "/donate");
    }
  }, []);

  return null;
}
