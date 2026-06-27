import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const doorEase = [0.22, 1, 0.36, 1];

function PalaceDoorIntro({ onStart, onComplete }) {
  const [opening, setOpening] = useState(false);
  const completeTimerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(completeTimerRef.current);
  }, []);

  const openInvitation = () => {
    if (opening) {
      return;
    }

    setOpening(true);
    onStart?.();
    completeTimerRef.current = setTimeout(() => {
      onComplete?.();
    }, 2100);
  };

  return (
    <section
      className="palace-door-intro"
      aria-label="Open wedding invitation"
      role="button"
      tabIndex={0}
      onClick={openInvitation}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openInvitation();
        }
      }}
    >
      <motion.div
        className="palace-door-intro__glow"
        animate={{
          opacity: opening ? [0, 0.86, 0.68] : 0,
          scale: opening ? 1.08 : 0.96,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />

      <motion.div
        className="palace-door-intro__camera"
        animate={{ scale: opening ? 1.04 : 1 }}
        transition={{ duration: 4, ease: doorEase }}
      >
        <motion.div
          className="palace-door-intro__door palace-door-intro__door--left"
          animate={{ rotateY: opening ? -100 : 0 }}
          transition={{ duration: 4, ease: doorEase }}
        />
        <motion.div
          className="palace-door-intro__door palace-door-intro__door--right"
          animate={{ rotateY: opening ? 100 : 0 }}
          transition={{ duration: 4, ease: doorEase }}
        />
        
        {/* JP Monogram */}
        <motion.img
          className="palace-door-intro__monogram"
          src="/jp-monogram.svg"
          alt="JP Wedding Monogram"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: opening ? 0 : 1, scale: opening ? 0.6 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </motion.div>

      <motion.div
        className="palace-door-intro__prompt"
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <motion.span
          animate={{ opacity: [0.78, 1, 0.78], scale: [1, 1.035, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          ✨ Open Our Wedding Invitation ✨
        </motion.span>
      </motion.div>
    </section>
  );
}

export default PalaceDoorIntro;
