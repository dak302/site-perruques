"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

// Galerie qui zoome au défilement : la tuile du centre grandit jusqu'à remplir l'écran,
// les autres s'écartent. Jusqu'à 7 tuiles. Adaptée du composant ZoomParallax (21st.dev).
export function ZoomParallax({ items, label }: { items: ReactNode[]; label: string }) {
  const container = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);
  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  // Mouvement réduit demandé par le téléphone : on montre les perruques sans zoom.
  if (reduce) {
    return (
      <div className="zp-static" aria-label={label} role="img">
        {items.slice(0, 4).map((it, i) => <div key={i} className="zp-static__tile">{it}</div>)}
      </div>
    );
  }

  return (
    <div ref={container} className="zp" aria-label={label} role="img">
      <div className="zp__sticky">
        {items.slice(0, 7).map((it, i) => (
          <motion.div key={i} style={{ scale: scales[i % scales.length] }} className={`zp__layer zp__layer--${i}`}>
            <div className="zp__tile">{it}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
