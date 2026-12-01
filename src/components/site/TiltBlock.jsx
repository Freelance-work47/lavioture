import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Scroll-driven 3D entrance: the block leans back, lifts and fades in as it enters. */
export default function TiltBlock({
  children,
  className = '',
  intensity = 10,
  lift = 56,
  origin = '50% 100%',
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });

  const rotateX = useTransform(scrollYProgress, [0, 1], [intensity, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [lift, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.3, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={
        reduced
          ? undefined
          : { rotateX, y, opacity, transformPerspective: 1300, transformOrigin: origin }
      }
    >
      {children}
    </motion.div>
  );
}