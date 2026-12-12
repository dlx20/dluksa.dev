import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import PixelBackground from "@/components/PixelBackground";

// Hero in the style of omarchy.org: announcement badge, big pixel wordmark,
// headline, two short lines and two buttons, centred in the screen below the header.
const Cta = () => {
  return (
    <section className="relative isolate flex w-full shrink-0 min-h-[calc(100svh-5.2rem)] flex-col items-center overflow-hidden px-6 py-10">
      {/* animated pixel squares, only behind this CTA */}
      <PixelBackground />
      {/* spacers above and below keep the content centred */}
      <div className="flex-1" />

      {/* all CTA content lives in one wrapper, which the background keeps clear of ripples */}
      <div data-cta-content className="flex w-full flex-col items-center">
      {/* announcement badge */}
      <Link
        href="/contact"
        className="group inline-flex max-w-full items-center gap-2 border border-accent/40 bg-surface-base px-3.5 py-1.5 text-ui text-accent transition-colors hover:border-accent hover:bg-accent hover:text-surface-base"
      >
        <span className="size-1.5 shrink-0 rounded-full bg-success group-hover:bg-surface-base" />
        Open to roles
        <FiArrowRight aria-hidden />
      </Link>

      {/* big pixel wordmark */}
      <div className="mt-10 flex w-full justify-center">
        <svg viewBox="0 0 31 7" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" className="h-auto w-[78%] max-w-3xl text-accent sm:w-[64%]">
          <rect x="5" y="0" width="2" height="1" />
          <rect x="13" y="0" width="2" height="1" />
          <rect x="5" y="1" width="2" height="1" />
          <rect x="13" y="1" width="2" height="1" />
          <rect x="1" y="2" width="6" height="1" />
          <rect x="9" y="2" width="6" height="1" />
          <rect x="17" y="2" width="5" height="1" />
          <rect x="25" y="2" width="2" height="1" />
          <rect x="29" y="2" width="2" height="1" />
          <rect x="0" y="3" width="2" height="1" />
          <rect x="5" y="3" width="2" height="1" />
          <rect x="8" y="3" width="2" height="1" />
          <rect x="13" y="3" width="2" height="1" />
          <rect x="16" y="3" width="2" height="1" />
          <rect x="21" y="3" width="2" height="1" />
          <rect x="25" y="3" width="2" height="1" />
          <rect x="29" y="3" width="2" height="1" />
          <rect x="0" y="4" width="2" height="1" />
          <rect x="5" y="4" width="2" height="1" />
          <rect x="8" y="4" width="2" height="1" />
          <rect x="13" y="4" width="2" height="1" />
          <rect x="16" y="4" width="7" height="1" />
          <rect x="25" y="4" width="2" height="1" />
          <rect x="29" y="4" width="2" height="1" />
          <rect x="0" y="5" width="2" height="1" />
          <rect x="5" y="5" width="2" height="1" />
          <rect x="8" y="5" width="2" height="1" />
          <rect x="13" y="5" width="2" height="1" />
          <rect x="16" y="5" width="2" height="1" />
          <rect x="26" y="5" width="4" height="1" />
          <rect x="1" y="6" width="6" height="1" />
          <rect x="9" y="6" width="6" height="1" />
          <rect x="17" y="6" width="5" height="1" />
          <rect x="27" y="6" width="2" height="1" />
        </svg>
      </div>

      {/* headline, summary and buttons */}
      <div className="mt-10 flex w-full max-w-2xl flex-col items-center text-center">
        <h1 className="text-2xl font-medium tracking-tight text-fg-base sm:text-3xl">
          Dovydas <span className="text-accent">Lukša</span>
        </h1>
        <p className="mt-4 leading-relaxed text-fg-muted">
          <span className="block">Full-stack Next.js and machine learning.</span>
          <span className="block bg-surface-base">
            MSc in Robotics, AI and Autonomous Systems. Looking for Next.js
            full-stack or AI/ML roles in London.
          </span>
        </p>

        <div className="mt-9 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <Link
            href="/projects"
            className="inline-flex h-10 items-center justify-center gap-2 bg-accent px-5 font-bold text-surface-base transition-opacity hover:opacity-90"
          >
            View Projects
            <FiArrowRight aria-hidden />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 bg-surface-base items-center justify-center gap-2 box border-border/60 px-5 text-fg-base transition-colors hover:border-accent hover:text-accent"
          >
            Contact Me
            <FiArrowUpRight aria-hidden />
          </Link>
        </div>
      </div>
      </div>

      <div className="flex-1" />
    </section>
  );
};

export default Cta;
