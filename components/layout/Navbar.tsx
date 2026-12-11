"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a
        className="brand"
        href="#top"
        aria-label="Back to top"
        title="Back to top"
      >
        <span>JK.</span>
        {profile.brand}
      </a>
      <nav
        aria-label="Primary navigation"
        className={open ? "nav-links open" : "nav-links"}
      >
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            title={`Go to ${label}`}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <button
          type="button"
          className="icon-button menu-button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          title={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <span id="mobile-navigation" className="sr-only">
        Mobile navigation
      </span>
    </header>
  );
}
