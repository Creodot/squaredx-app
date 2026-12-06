"use client";

import { useEffect, useState, type ComponentType } from "react";
import { useNear } from "../useNear";
import type { IllustrationName } from "./Illustrations";

export function LazyIllustration({ name }: { name: IllustrationName }) {
  const [ref, near] = useNear<HTMLDivElement>();
  const [Art, setArt] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!near) return;
    import("./Illustrations").then((m) => setArt(() => m.illustrations[name]));
  }, [near, name]);

  return <div ref={ref} className="aspect-[4/3]">{Art && <Art />}</div>;
}
