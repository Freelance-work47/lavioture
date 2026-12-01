import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Image } from '@/components/ui/image';

export default function GalleryTile({ item, index, image, selected, dimmed, onSelect }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-13, 13]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [11, -11]), {
    stiffness: 240,
    damping: 24,
  });
  const glareX = useTransform(pointerX, [-0.5, 0.5], ['15%', '85%']);
  const glareY = useTransform(pointerY, [-0.5, 0.5], ['15%', '85%']);
  const glare = useMotionTemplate`radial-gradient(240px circle at ${glareX} ${glareY}, rgba(255,255,255,0.18), transparent 70%)`;

  const handleMove = (event) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const toggle = () => onSelect(selected ? null : index);

  return (
    <motion.figure
      ref={ref}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggle();
        }
      }}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      style={
        reduced
          ? undefined
          : { rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }
      }
      animate={{
        scale: selected ? 1.05 : dimmed ? 0.96 : 1,
        y: selected ? -10 : 0,
        opacity: dimmed ? 0.5 : 1,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className={`group relative aspect-[4/5] cursor-pointer overflow-hidden border bg-obsidian outline-none transition-[border-color,box-shadow] duration-500 focus-visible:border-gold ${
        selected
          ? 'border-racing shadow-[0_44px_90px_-40px_rgba(227,6,19,0.9)]'
          : 'border-white/10 hover:border-racing/60'
      }`}
    >
      <Image
        src={image}
        alt={item.title}
        fittingType="fill"
        className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={reduced ? undefined : { background: glare }}
      />
      <div className="pointer-events-none absolute inset-0 grid-etch opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-40" />

      <figcaption
        className="absolute inset-x-0 bottom-0 p-4"
        style={reduced ? undefined : { transform: 'translateZ(46px)' }}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-gold">
          0{index + 1} · {item.tag}
        </span>
        <p className="mt-1 font-heading text-sm font-medium text-white">{item.title}</p>
        <span
          className={`mt-2 block h-[2px] bg-racing transition-all duration-500 ${
            selected ? 'w-12' : 'w-0 group-hover:w-10'
          }`}
        />
      </figcaption>
    </motion.figure>
  );
}