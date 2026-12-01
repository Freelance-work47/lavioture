import AutoVideo from '@/components/site/AutoVideo';

export default function ResultFrame({ src, name, poster = '', className = '' }) {
  return (
    <figure className={`group relative isolate overflow-hidden rounded-2xl bg-ink ${className}`}>
      <div className="relative aspect-[3/4] w-full">
        <AutoVideo
          src={src}
          poster={poster}
          label={name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:ring-racing/60" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-racing transition-transform duration-500 group-hover:scale-x-100" />

        <figcaption className="absolute inset-x-0 bottom-0 p-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white">{name}</span>
        </figcaption>
      </div>
    </figure>
  );
}