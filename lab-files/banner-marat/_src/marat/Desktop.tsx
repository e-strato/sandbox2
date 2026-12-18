import { useEffect, useState, useRef } from "react";
import { createStage, type Spec, type poses } from "./art.js";
import "./art.css";
export function useBannerStage() {
  const [stage, set] = useState<ReturnType<typeof createStage>>();
  useEffect(() => {
    const instance = createStage();
    set(instance);
    return () => instance.dispose();
  }, []);
  return stage;
}
export function BannerArt({
  stage,
  spec,
  on,
}: {
  stage: ReturnType<typeof useBannerStage>;
  spec: Spec;
  on: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const card = useRef<ReturnType<
    ReturnType<typeof createStage>["attach"]
  > | null>(null);
  useEffect(() => {
    if (!stage || !ref.current) return;
    const handle = stage.attach(ref.current, spec);
    card.current = handle;
    return () => {
      handle.remove();
      card.current = null;
    };
  }, [stage, spec]);
  useEffect(() => {
    card.current?.select(on);
  }, [stage, spec, on]);
  return <span ref={ref} aria-hidden="true" />;
}
export function TimerArt({
  pose,
  base,
}: {
  pose: (typeof poses)[number];
  base: string;
}) {
  return (
    <img
      key={pose}
      className="gs-timer"
      alt=""
      data-pose={pose}
      src={base + "mascot/" + pose + ".webp"}
      onError={(e) => (e.currentTarget.hidden = true)}
    />
  );
}
