"use client";

import { useRef, useState } from "react";
import { Lightbox } from "@/components/interior/lightbox";

type LightboxImageProps = {
  src: string;
  alt: string;
  caption?: string;
  containerClassName?: string;
  imgClassName?: string;
};

export default function LightboxImage({
  src,
  alt,
  caption,
  containerClassName = "",
  imgClassName = "",
}: LightboxImageProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View full image: ${caption ?? alt}`}
        className={`group relative block cursor-zoom-in overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--leaf)] ${containerClassName}`}
      >
        <img src={src} alt={alt} className={imgClassName} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(20,39,28,0.68)] text-[var(--sand-on-dark)] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
            <path d="M11 8v6M8 11h6" />
          </svg>
        </span>
      </button>

      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        src={src}
        alt={alt}
        caption={caption ?? alt}
        originRef={triggerRef}
      />
    </>
  );
}
