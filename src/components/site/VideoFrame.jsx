import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

/**
 * Cinematic video frame: loads when near the viewport, plays only while visible,
 * pauses off-screen, and lifts on hover.
 */
export default function VideoFrame({
  src,
  poster,
  label,
  badge,
  ratio = 'aspect-[16/10]',
  className = '',
  rounded = 'rounded-2xl',
}) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNear(true);
      setInView(true);
      return;
    }
    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    const playObserver = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.15,
    });
    loadObserver.observe(el);
    playObserver.observe(el);
    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView) video.play().catch(() => {});
    else video.pause();
  }, [inView, near]);

  return (
    <div
      ref={wrapRef}
      className={`group relative isolate overflow-hidden ${rounded} bg-ink shadow-[0_30px_70px_-45px_rgba(23,23,23,0.65)] ${className}`}
    >
      <div className={`relative w-full ${ratio}`}>
        {poster && (
          <img
            src={poster}
            alt={label || ''}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {near && (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-label={label}
            className="absolute  inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-racing transition-transform duration-500 group-hover:scale-x-100" />

        {badge && (
          <div className="pointer-events-none absolute start-4 top-4 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 backdrop-blur-md">
            <Play className="h-3 w-3 fill-gold text-gold" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white">{badge}</span>
          </div>
        )}
      </div>
    </div>
  );
}