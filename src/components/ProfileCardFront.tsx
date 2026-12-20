import type { RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HiOutlineBriefcase, HiOutlineMapPin } from "react-icons/hi2";
import { FiArrowUpRight } from "react-icons/fi";
import { PROFILE } from "../data/profile";
import { VerifiedBadge } from "./VerifiedBadge";

interface ProfileCardFrontProps {
  cardRef: RefObject<HTMLElement>;
  isFlipped: boolean;
  theme: "light" | "dark";
}

/** Front face with full-bleed portrait, frosted overlay, and portfolio CTA. */
export function ProfileCardFront({ cardRef, isFlipped, theme }: ProfileCardFrontProps) {
  const shouldReduceMotion = useReducedMotion();
  const portraitSrc = theme === "light" ? PROFILE.portraitLightSrc : PROFILE.portraitDarkSrc;

  return (
    <section
      ref={cardRef}
      id="profile-card-front"
      className={`card-face card-face--front ${isFlipped ? "card-face--inactive" : "card-face--active"}`}
      aria-labelledby="front-profile-name"
      aria-hidden={isFlipped}
    >
      <div className="card-glass-backing" aria-hidden="true" />
      <div className="front-media-shell">
        <img
          src={portraitSrc}
          alt={PROFILE.portraitAlt}
          className="front-media-shell__image"
          loading="eager"
          decoding="async"
        />

        <div className="front-blur-layer front-blur-layer--soft" aria-hidden="true" />
        <div className="front-blur-layer front-blur-layer--mid" aria-hidden="true" />
        <div className="front-blur-layer front-blur-layer--deep" aria-hidden="true" />
        <div className="front-scrim-layer" aria-hidden="true" />
        <div className="front-glass-rim" aria-hidden="true" />

        <div className="front-overlay-content">
          <div className="name-row name-row--front">
            <h1 id="front-profile-name" className="card-name card-name--front">
              {PROFILE.name}
            </h1>
            <VerifiedBadge />
          </div>

          <p className="card-bio card-bio--front">{PROFILE.frontBio}</p>

          <div className="front-bottom-bar">
            <div className="front-meta-items" aria-label="Quick profile details">
              <span className="front-meta-item">
                <HiOutlineMapPin aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <span className="front-meta-item">
                <HiOutlineBriefcase aria-hidden="true" />
                <span>{PROFILE.discipline}</span>
              </span>
            </div>

            <motion.a
              className="pill-cta pill-cta--front"
              href={PROFILE.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              tabIndex={isFlipped ? -1 : undefined}
              whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="pill-cta__label">Portfolio</span>
              <FiArrowUpRight className="pill-cta__icon" aria-hidden="true" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
