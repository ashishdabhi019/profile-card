import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FiCheckCircle, FiCopy } from "react-icons/fi";
import { HiOutlineEnvelope, HiOutlinePhone } from "react-icons/hi2";
import { PROFILE } from "../data/profile";
import { VerifiedBadge } from "./VerifiedBadge";

interface ProfileCardBackProps {
  cardRef: RefObject<HTMLElement>;
  isFlipped: boolean;
  theme: "light" | "dark";
}

type ContactField = "email" | "phone";

/** Back face: top rounded portrait, bio, borderless contact lines, and GitHub/LinkedIn pills. */
export function ProfileCardBack({ cardRef, isFlipped, theme }: ProfileCardBackProps) {
  const shouldReduceMotion = useReducedMotion();
  const portraitSrc = theme === "light" ? PROFILE.portraitLightSrc : PROFILE.portraitDarkSrc;
  const [copiedField, setCopiedField] = useState<ContactField | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (field: ContactField, value: string) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand("copy");
        document.body.removeChild(helper);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedField(field);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const contactItems = [
    {
      field: "email" as const,
      label: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      copyValue: PROFILE.email,
      ariaLabel: "Copy email address",
      icon: HiOutlineEnvelope,
    },
    {
      field: "phone" as const,
      label: PROFILE.phoneDisplay,
      href: PROFILE.phoneHref,
      copyValue: PROFILE.phoneDisplay,
      ariaLabel: "Copy phone number",
      icon: HiOutlinePhone,
    },
  ];

  return (
    <section
      ref={cardRef}
      id="profile-card-back"
      className={`card-face card-face--back ${isFlipped ? "card-face--active" : "card-face--inactive"}`}
      aria-labelledby="back-profile-name"
      aria-hidden={!isFlipped}
    >
      <div className="back-photo-box">
        <img
          src={portraitSrc}
          alt={PROFILE.portraitAlt}
          className="back-photo-box__image"
          loading="eager"
          decoding="async"
        />
      </div>

      <motion.div
        className="back-content"
        initial={false}
        animate={
          shouldReduceMotion
            ? { opacity: 1, y: 0 }
            : { opacity: isFlipped ? 1 : 0.35, y: isFlipped ? 0 : 4 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { delay: isFlipped ? 0.12 : 0, duration: 0.3, ease: [0.16, 1, 0.3, 1] }
        }
      >
        <div>
          <div className="name-row name-row--back">
            <h2 id="back-profile-name" className="card-name card-name--back">
              {PROFILE.name}
            </h2>
            <VerifiedBadge tone="accent" />
          </div>
          <p className="card-bio card-bio--back">{PROFILE.backBio}</p>
        </div>

        <div className="back-contact-group">
          {contactItems.map(({ field, label, href, copyValue, ariaLabel, icon: Icon }) => {
            const isCopied = copiedField === field;
            return (
              <div key={field} className="back-contact-row">
                <a
                  className="back-contact-link"
                  href={href}
                  tabIndex={!isFlipped ? -1 : undefined}
                >
                  <Icon className="back-contact-link__icon" aria-hidden="true" />
                  <span className="back-contact-link__text">{label}</span>
                </a>

                <button
                  type="button"
                  className={`back-copy-btn ${isCopied ? "back-copy-btn--success" : ""}`}
                  onClick={() => handleCopy(field, copyValue)}
                  tabIndex={!isFlipped ? -1 : undefined}
                  aria-label={ariaLabel}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isCopied ? (
                      <motion.span
                        key="ok"
                        className="back-copy-status"
                        initial={shouldReduceMotion ? false : { opacity: 0, x: -4, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, x: 3, scale: 0.92 }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 26 }
                        }
                      >
                        <FiCheckCircle className="back-copy-status__icon" aria-hidden="true" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        className="back-copy-icon"
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.14 }}
                      >
                        <FiCopy aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            );
          })}
          <span className="sr-only" aria-live="polite">
            {copiedField === "email"
              ? "Email copied to clipboard."
              : copiedField === "phone"
                ? "Phone number copied to clipboard."
                : ""}
          </span>
        </div>

        <div className="back-actions-row">
          <motion.a
            className="pill-cta pill-cta--back"
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            tabIndex={!isFlipped ? -1 : undefined}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.025 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          >
            <FaGithub className="pill-cta__brand-icon" aria-hidden="true" />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            className="pill-cta pill-cta--back"
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            tabIndex={!isFlipped ? -1 : undefined}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.025 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          >
            <FaLinkedinIn className="pill-cta__brand-icon" aria-hidden="true" />
            <span>LinkedIn</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
