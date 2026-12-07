import Image from 'next/image';

const names = Array.from({ length: 24 }, (_, i) => `/images/posters/tc-poster-${String(i + 1).padStart(2, '0')}.webp`);

function Row({ items, reverse, label }) {
  const loop = [...items, ...items];
  return (
    <div className="posters__row">
      <ul className={`posters__track${reverse ? ' posters__track--rev' : ''}`} aria-label={label}>
        {loop.map((src, i) => {
          const dup = i >= items.length;
          return (
            <li key={`${src}-${i}`} aria-hidden={dup || undefined}>
              <Image src={src} alt={dup ? '' : 'Movie or series poster from the TVCorn on-demand library'} width={150} height={225} sizes="150px" loading="lazy" unoptimized />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Two slow sideways rows of small posters. Pause on hover; still under reduced motion. */
export default function PosterStrip() {
  return (
    <div className="posters" role="group" aria-label="Sample posters from the movie and series library">
      <Row items={names.slice(0, 12)} label="Posters, first row" />
      <Row items={names.slice(12)} reverse label="Posters, second row" />
    </div>
  );
}
