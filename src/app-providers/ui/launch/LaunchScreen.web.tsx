import { useEffect, useRef, useState } from "react";
import { COLORS } from "@/shared/theme";
import { LaunchBrand, type MarkResult } from "./LaunchBrand";
import { launchMotion, type LaunchScreenProps } from "./launch-motion";

const styles = `
  .lt-launch { position: absolute; inset: 0; display: grid; place-items: center;
    background: ${COLORS.light.background}; }
  .lt-launch-brand { opacity: 0; }
  .lt-launch-brand[data-loaded] {
    opacity: 1; animation: lt-enter ${launchMotion.entrance}ms ease-out both; }
  .lt-launch-brand[data-loaded] .lt-launch-pulse { animation: lt-breathe ${launchMotion.pulseHalf}ms ease-in-out
    ${launchMotion.entrance}ms infinite alternate; }
  @keyframes lt-enter { from { opacity: 0 } to { opacity: 1 } }
  @keyframes lt-breathe { from { transform: scale(1) } to { transform: scale(${launchMotion.pulseScale}) } }
  @media (prefers-reduced-motion: reduce) {
    .lt-launch-brand[data-loaded], .lt-launch-brand[data-loaded] .lt-launch-pulse { animation: none }
  }
`;

export function LaunchScreen({ ready, onFinish }: LaunchScreenProps) {
  const screen = useRef<HTMLDivElement>(null);
  const brand = useRef<HTMLDivElement>(null);
  const [mark, setMark] = useState<MarkResult | "pending">("pending");

  useEffect(() => {
    const element = screen.current;
    if (!ready || mark === "pending" || !element) return;
    if (mark === "failed" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !element.animate) {
      onFinish();
      return;
    }

    let active = true;
    let fade: Animation | undefined;
    async function dismiss(node: HTMLDivElement) {
      const entrance = brand.current?.getAnimations()[0];
      if (entrance) await entrance.finished.catch(() => {});
      if (!active) return;
      fade = node.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: launchMotion.exit, easing: "ease-in-out", fill: "forwards",
      });
      await fade.finished.catch(() => {});
      if (active) onFinish();
    }
    void dismiss(element);
    return () => { active = false; fade?.cancel(); };
  }, [ready, mark, onFinish]);

  return (
    <div ref={screen} className="lt-launch" data-testid="launch-screen">
      <style>{styles}</style>
      <div ref={brand} className="lt-launch-brand" data-testid="launch-brand" data-loaded={mark === "loaded" ? "" : undefined}>
        <div className="lt-launch-pulse"><LaunchBrand onMarkResult={setMark} /></div>
      </div>
    </div>
  );
}
