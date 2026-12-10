"use client";

import { useEffect, useRef } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function PointerSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    const shell = spotlight?.parentElement;

    if (!spotlight || !shell) return;

    const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    let frame: number | undefined;
    let activeCard: HTMLElement | null = null;

    const clearActiveCard = () => {
      activeCard?.classList.remove("is-pointer-active");
      activeCard = null;
    };

    const hideSpotlights = () => {
      spotlight.classList.remove("is-visible");
      clearActiveCard();
    };

    const updateSpotlights = (event: PointerEvent) => {
      if (reducedMotionQuery.matches || event.pointerType !== "mouse") {
        hideSpotlights();
        return;
      }

      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const shellRect = shell.getBoundingClientRect();
        spotlight.style.setProperty(
          "--pointer-x",
          `${event.clientX - shellRect.left}px`,
        );
        spotlight.style.setProperty(
          "--pointer-y",
          `${event.clientY - shellRect.top}px`,
        );
        spotlight.classList.add("is-visible");

        const target = event.target instanceof Element ? event.target : null;
        const nextCard = target?.closest<HTMLElement>(".project-card") ?? null;

        if (nextCard !== activeCard) {
          clearActiveCard();
          activeCard = nextCard;
          activeCard?.classList.add("is-pointer-active");
        }

        if (activeCard) {
          const cardRect = activeCard.getBoundingClientRect();
          activeCard.style.setProperty(
            "--card-pointer-x",
            `${event.clientX - cardRect.left}px`,
          );
          activeCard.style.setProperty(
            "--card-pointer-y",
            `${event.clientY - cardRect.top}px`,
          );
        }
      });
    };

    const handlePointerPreference = () => {
      if (reducedMotionQuery.matches) hideSpotlights();
    };

    shell.addEventListener("pointermove", updateSpotlights);
    shell.addEventListener("pointerleave", hideSpotlights);
    reducedMotionQuery.addEventListener("change", handlePointerPreference);

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      shell.removeEventListener("pointermove", updateSpotlights);
      shell.removeEventListener("pointerleave", hideSpotlights);
      reducedMotionQuery.removeEventListener("change", handlePointerPreference);
      clearActiveCard();
    };
  }, []);

  return (
    <div ref={spotlightRef} className="pointer-spotlight" aria-hidden="true" />
  );
}
