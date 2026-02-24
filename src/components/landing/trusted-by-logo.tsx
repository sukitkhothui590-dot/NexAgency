"use client";

import Image from "next/image";
import { useState } from "react";

type TrustedByLogoProps = {
  name: string;
  logo?: string;
  /** ขนาดโลโก้ (px) — default 48 */
  size?: number;
};

export function TrustedByLogo({ name, logo, size = 48 }: TrustedByLogoProps) {
  const [failed, setFailed] = useState(false);
  const initial = name.slice(0, 2).toUpperCase().replace(/\s/g, "") || name.slice(0, 1);

  const showImage = logo && !failed;

  return (
    <div
      className="flex shrink-0 items-center gap-3 opacity-80 transition-opacity duration-200 hover:opacity-100"
    >
      {showImage ? (
        <span
          className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white object-contain"
          style={{ width: size, height: size }}
        >
          <Image
            src={logo}
            alt=""
            width={size}
            height={size}
            className="object-contain p-1"
            unoptimized={logo.endsWith(".svg")}
            onError={() => setFailed(true)}
          />
        </span>
      ) : (
        <span
          className="flex shrink-0 items-center justify-center rounded-xl text-sm font-bold"
          style={{
            width: size,
            height: size,
            backgroundColor: "var(--color-mkt-border)",
            color: "var(--color-mkt-heading)",
          }}
          aria-hidden
        >
          {initial}
        </span>
      )}
      <span
        className="whitespace-nowrap text-base font-semibold tracking-tight sm:text-lg"
        style={{ color: "var(--color-mkt-heading)" }}
      >
        {name}
      </span>
    </div>
  );
}
