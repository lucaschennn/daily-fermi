"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { HowToPlay } from "./HowToPlay";

const POWERS = Array.from({ length: 25 }, (_, i) => i - 3);
const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sup = (n: number) => String(n).replace(/./g, (c) => SUP[c] ?? c);

export function SiteHeader() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  return (
    <>
      <header className="site-header">
        <div className="container">
          <Link href="/" className="brand" aria-label="Daily Fermi, today's puzzle">
            <span className="brand-mark" aria-hidden="true">
              10<sup>n</sup>
            </span>
            <span>Daily Fermi</span>
          </Link>
          <nav className="nav" aria-label="Main">
            <button
              type="button"
              className="btn btn-secondary btn-small help-btn"
              aria-label="How to play"
              onClick={() => dialogRef.current?.showModal()}
            >
              <span className="hide-sm">How to play</span>
              <span className="show-sm" aria-hidden="true">?</span>
            </button>
            {pathname === "/history" ? (
              <Link href="/" className="btn btn-small">
                Play
              </Link>
            ) : (
              <Link href="/history" className="btn btn-small">
                History
              </Link>
            )}
          </nav>
        </div>
      </header>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) =>
            POWERS.map((p) => <span key={`${copy}-${p}`}>10{sup(p)}</span>),
          )}
        </div>
      </div>
      <HowToPlay ref={dialogRef} />
    </>
  );
}
