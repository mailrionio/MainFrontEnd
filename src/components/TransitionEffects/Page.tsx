import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { useLocation } from "react-router-dom";

const containerVariants = {
  present: {
    x: 0,
  },
  next: {
    x: "-100%", // Slide the next page in from the right
  },
};

const pageVariants = {
  present: {
    x: 0,
    opacity: 1,
  },
  next: {
    x: "100%", // Slide the present page off to the left
    opacity: 0,
  },
};

interface PageEffectProps {
  children: React.ReactNode;
}

const PageEffect: React.FC<PageEffectProps> = ({ children }) => {
  const location = useLocation();
  const { pathname } = location;

  return (
    <div className="effect-1">
      <AnimatePresence initial={false}>
        <motion.div
          key={pathname}
          variants={containerVariants}
          transition={{ type: "tween", ease: "anticipate", duration: 1.2 }}
          animate="present"
          initial="next" // Set initial to "next" for the page to slide in from the right initially
          exit="next" // Set exit to "next" for the page to slide out to the left when exiting
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default PageEffect;
