"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const TEASER_ID = "teaser";

/**
 * Vertical (9:16) teaser film: muted, looping, no controls.
 * As the section scrolls in, the film emerges from a small rounded card and
 * grows to its full size (scrubbed to the scroll position with GSAP).
 * The whole frame is always visible (never cropped):
 * - Mobile: full width with a small page-coloured border, height from 9:16
 *   (capped so it still fits on screen).
 * - Tablet / laptop: full screen height at its natural width, centred.
 */
export default function TeaserVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const video = videoRef.current;
      if (!video) return;
      // React does not always write the `muted` attribute into server HTML;
      // set it on the element so browsers allow autoplay and no sound plays.
      video.muted = true;
      video.defaultMuted = true;

      // Play only while the film is on screen.
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) video.play().catch(() => {});
          else video.pause();
        },
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            // Fully grown once the film is centred on screen. On tablet and
            // laptop the section is one screen tall, so this is "top top".
            end: "center center",
            scrub: 0.6,
          },
        });
        tl.fromTo(
          frameRef.current,
          {
            scale: 0.55,
            yPercent: 18,
            opacity: 0.35,
            clipPath: "inset(10% 10% 10% 10% round 40px)",
          },
          {
            scale: 1,
            yPercent: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 0px)",
          },
        ).fromTo(video, { scale: 1.3 }, { scale: 1 }, 0);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        video.pause();
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={TEASER_ID}
      aria-label="DIPMALA NYFW teaser"
      className="flex w-full items-center justify-center overflow-hidden bg-page p-3 sm:p-4 md:h-[100svh] md:p-0"
    >
      <div
        ref={frameRef}
        className="aspect-[9/16] w-[min(100%,calc((100svh-1.5rem)*9/16))] overflow-hidden will-change-transform sm:w-[min(100%,calc((100svh-2rem)*9/16))] md:h-full md:w-auto"
      >
        <video
          ref={videoRef}
          className="pointer-events-none block h-full w-full object-cover will-change-transform"
          src="/videos/dipmala-nyfw-teaser.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>
    </section>
  );
}
