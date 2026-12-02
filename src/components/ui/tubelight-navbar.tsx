"use client";

// Barre de navigation « tubelight » (21st.dev), adaptée au site :
// - classes Tailwind remplacées par le CSS du site (globals.css, section « Navigation tubelight ») ;
// - l'onglet actif suit la page affichée (prop `active`), et plus seulement le dernier clic ;
// - sur téléphone, l'icône garde un petit libellé dessous, pour que chaque bouton soit compréhensible.

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavBarProps {
  items: NavItem[];
  className?: string;
  /** Nom de l'onglet actif ; null si la page n'en a pas. Sans cette prop, le premier onglet est actif. */
  active?: string | null;
  label?: string;
}

export function NavBar({ items, className, active, label }: NavBarProps) {
  const [activeTab, setActiveTab] = useState<string | null>(active === undefined ? items[0].name : active);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (active !== undefined) setActiveTab(active);
  }, [active]);

  return (
    <nav className={cn("tubelight", className)} aria-label={label}>
      <div className="tubelight__bar">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;
          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={() => setActiveTab(item.name)}
              aria-current={isActive ? "page" : undefined}
              className={cn("tubelight__item", isActive && "is-active")}
            >
              <Icon className="tubelight__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
              <span className="tubelight__label">{item.name}</span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="tubelight__lamp"
                  initial={false}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div className="tubelight__tube">
                    <div className="tubelight__glow tubelight__glow--1" />
                    <div className="tubelight__glow tubelight__glow--2" />
                    <div className="tubelight__glow tubelight__glow--3" />
                  </div>
                </motion.div>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
