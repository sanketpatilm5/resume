import { motion, useReducedMotion } from "framer-motion";
import type { RefObject } from "react";
import { SocialIcons } from "./SocialIcons";

type HangingCardProps = {
  dragAreaRef?: RefObject<HTMLElement | null>;
};

export function HangingCard({ dragAreaRef }: HangingCardProps) {
  const reduce = useReducedMotion();

  return (
    <div className="portrait-stage">
      <motion.div
        className="portrait-card"
        style={{ touchAction: "none" }}
        initial={reduce ? false : { y: -80, scale: 0.92, opacity: 0 }}
        animate={reduce ? undefined : { y: 0, scale: 1, opacity: 1 }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                type: "spring",
                stiffness: 140,
                damping: 16,
                mass: 0.95,
                delay: 0.12,
              }
        }
        drag={!reduce}
        dragConstraints={dragAreaRef}
        dragElastic={0.22}
        dragMomentum={false}
        dragPropagation={false}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 22 }}
        whileHover={
          reduce
            ? undefined
            : {
                y: -6,
                scale: 1.03,
                transition: { type: "spring", stiffness: 360, damping: 16 },
              }
        }
        whileTap={reduce ? undefined : { scale: 1.02, cursor: "grabbing" }}
      >
        <div className="portrait-frame">
          <div className="portrait-face">
            <span className="portrait-letter">S</span>
            <div className="portrait-available">
              <span className="status-dot" aria-hidden="true" />
              Available
            </div>
          </div>
        </div>
        <div className="portrait-meta">
          <p className="portrait-name">Sanket Patil</p>
          <p className="portrait-role">Full-Stack + Applied AI Engineer</p>
          <SocialIcons className="social-icons portrait-socials" showEmail />
        </div>
      </motion.div>
    </div>
  );
}
