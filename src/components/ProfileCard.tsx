import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { HiOutlineArrowPath } from "react-icons/hi2";
import { ProfileCardBack } from "./ProfileCardBack";
import { ProfileCardFront } from "./ProfileCardFront";

const FLIP_SPRING = {
  type: "spring",
  stiffness: 205,
  damping: 25,
  mass: 0.9,
} as const;

const TILT_SPRING = {
  stiffness: 185,
  damping: 24,
} as const;

interface ProfileCardProps {
  theme: "light" | "dark";
}

/** Two-sided 3D profile card with spring flip rotation and mouse tilt. */
export function ProfileCard({ theme }: ProfileCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isFlipped, setIsFlipped] = useState(false);

  const frontRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, TILT_SPRING);
  const springY = useSpring(pointerY, TILT_SPRING);
  const tiltRotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);
  const tiltRotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);

  // Keep hidden card links out of keyboard tab order and screen readers.
  useEffect(() => {
    if (frontRef.current) {
      frontRef.current.inert = isFlipped;
    }
    if (backRef.current) {
      backRef.current.inert = !isFlipped;
    }
  }, [isFlipped]);

  const toggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!isFlipped) {
      return;
    }
    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsFlipped(false);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isFlipped]);

  const handleCardSurfaceClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const target = event.target as HTMLElement | null;
      // Let direct link clicks, button taps, and text selection complete without flipping.
      if (target?.closest("a, button")) {
        return;
      }
      if (window.getSelection()?.toString()) {
        return;
      }
      toggleFlip();
    },
    [toggleFlip],
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || event.pointerType !== "mouse") {
        return;
      }
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }
      pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
      pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
    },
    [pointerX, pointerY, shouldReduceMotion],
  );

  const handlePointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  return (
    <div className="card-showcase">
      <motion.div
        className="card-stage"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="card-tilt-wrapper"
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX: tiltRotateX,
                  rotateY: tiltRotateY,
                  transformStyle: "preserve-3d",
                }
          }
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <motion.article
            className={`card-flipper ${shouldReduceMotion ? "card-flipper--reduced" : ""}`}
            aria-label="Ashish Dabhi interactive profile card"
            onClick={handleCardSurfaceClick}
            animate={shouldReduceMotion ? { rotateY: 0 } : { rotateY: isFlipped ? 180 : 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : FLIP_SPRING}
          >
            <ProfileCardFront cardRef={frontRef} isFlipped={isFlipped} theme={theme} />
            <ProfileCardBack cardRef={backRef} isFlipped={isFlipped} theme={theme} />
          </motion.article>
        </motion.div>
      </motion.div>

      <button
        type="button"
        className="flip-hint-control"
        onClick={toggleFlip}
        aria-expanded={isFlipped}
        aria-controls={isFlipped ? "profile-card-front" : "profile-card-back"}
      >
        <HiOutlineArrowPath className="flip-hint-control__icon" aria-hidden="true" />
        <span>{isFlipped ? "Flip to Front" : "Click card to flip"}</span>
      </button>
    </div>
  );
}
