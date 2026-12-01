import AutoVideo from '@/components/site/AutoVideo';

/**
 * One frame split diagonally into two independently playing videos.
 * Top-left triangle = first clip, bottom-right triangle = second clip.
 */
export default function SplitVideoFrame({ top, bottom, topLabel, bottomLabel, poster = '' }) {
  return (
    <figure className="group relative isolate aspect-[3/4] w-full overflow-hidden rounded-2xl bg-ink">
      <AutoVideo
        src={top.src}
        poster={poster}
        label={topLabel}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.05]"
        style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
      />
      <AutoVideo
        src={bottom.src}
        poster={poster}
        label={bottomLabel}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.05]"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
      />

      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <line
          x1="100"
          y1="0"
          x2="0"
          y2="100"
          stroke="#B5122A"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/35" />
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:ring-racing/60" />

      <span className="pointer-events-none absolute start-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
        {topLabel}
      </span>
      <span className="pointer-events-none absolute bottom-11 end-3 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
        {bottomLabel}
      </span>
      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white">Detailing</span>
      </figcaption>
    </figure>
  );
}