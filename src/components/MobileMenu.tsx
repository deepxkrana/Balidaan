"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Item = { href: string; label: string };

export function MobileMenu({ items, menuLabel, closeLabel, footer }: { items: Item[]; menuLabel: string; closeLabel: string; footer: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button type="button" className="type-label h-10 px-1" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
        {menuLabel}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex flex-col bg-paper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            // Any link click inside the menu navigates, so close it
            onClickCapture={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
          >
            <div className="shell flex h-16 items-center justify-end border-b border-line">
              <button type="button" className="type-label h-10 px-1" onClick={() => setOpen(false)} autoFocus>
                {closeLabel}
              </button>
            </div>
            <nav className="shell flex flex-1 flex-col justify-center gap-2">
              {items.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.05 + i * 0.05 }}
                >
                  <Link href={item.href} className="type-md block py-1">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="shell border-t border-line py-(--space-sm)">{footer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
