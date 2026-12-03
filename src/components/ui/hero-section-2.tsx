"use client";

// Haut de page en deux parties (21st.dev « HeroSection »), adapté au site :
// - classes Tailwind traduites dans globals.css (section « Hero section 2 ») ;
// - logo et slogan retirés : l'en-tête du site affiche déjà « Flora Wigs » ;
// - deux actions (bouton + lien) au lieu d'un seul lien en majuscules ;
// - la photo est une <Picture> responsive, et sa diagonale s'inverse en hébreu ;
// - l'apparition est désactivée si le téléphone demande moins d'animations.

import React from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type ContactItem = { type: "phone" | "address" | "hours"; label: React.ReactNode; href?: string };

interface HeroSectionProps {
  title: React.ReactNode;
  subtitle: string;
  primary: { text: string; href: string };
  secondary?: { text: string; href: string };
  image: React.ReactNode;
  overlay?: React.ReactNode;
  contactInfo: ContactItem[];
  className?: string;
}

const icons: Record<ContactItem["type"], React.ReactNode> = {
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  address: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  hours: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
};

const InfoIcon = ({ type }: { type: ContactItem["type"] }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hs2__icon" aria-hidden="true">
    {icons[type]}
  </svg>
);

const container: Variants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const item: Variants = { hidden: { y: 16, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.2, 0, 0, 1] } } };

export function HeroSection({ title, subtitle, primary, secondary, image, overlay, contactInfo, className }: HeroSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section className={cn("hs2", className)} initial="hidden" animate="visible" variants={container}>
        <div className="hs2__content">
          <motion.div variants={container}>
            <motion.h1 className="hs2__title" variants={item}>{title}</motion.h1>
            <motion.div className="hs2__bar" variants={item} />
            <motion.p className="hs2__subtitle" variants={item}>{subtitle}</motion.p>
            <motion.div className="hs2__actions" variants={item}>
              <a href={primary.href} className="btn btn--primary">{primary.text}</a>
              {secondary && <a href={secondary.href} className="hs2__link">{secondary.text}</a>}
            </motion.div>
          </motion.div>
          <motion.footer className="hs2__contact" variants={item}>
            {contactInfo.map((c) => {
              const body = (
                <>
                  <InfoIcon type={c.type} />
                  <span className="hs2__label">{c.label}</span>
                </>
              );
              return c.href ? (
                <a key={c.type} href={c.href} className="hs2__info" target="_blank" rel="noopener">{body}</a>
              ) : (
                <span key={c.type} className="hs2__info">{body}</span>
              );
            })}
          </motion.footer>
        </div>
        <div className="hs2__image">
          {image}
          {overlay}
        </div>
      </motion.section>
    </MotionConfig>
  );
}
