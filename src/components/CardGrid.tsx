import { useState } from 'react'
import type { Card } from '../content/site'

function CardBody({ card }: { card: Card }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {card.name && (
        <span className="text-2xl stage:text-3xl">{card.name}</span>
      )}
      <div className="relative w-full transition-transform group-hover:-translate-y-1">
        <img
          src={card.image}
          alt={card.name ?? card.caption ?? ''}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`aspect-square w-full border-4 border-hotpink bg-white object-cover ${loaded ? 'motion-safe:animate-fade-in' : 'invisible'}`}
        />
        {!loaded && (
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden border-4 border-hotpink bg-blush"
          >
            <div className="absolute inset-0 bg-crosses opacity-15" />
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="relative size-1/4 fill-hotpink motion-safe:animate-heartbeat"
            >
              <rect x="8" y="1" width="8" height="22" rx="2" />
              <rect x="1" y="8" width="22" height="8" rx="2" />
            </svg>
            <span className="relative font-display text-lg motion-safe:animate-pulse">
              Loading…
            </span>
          </div>
        )}
        {loaded && card.sticker && (
          <img
            src={card.sticker}
            alt=""
            className="absolute -bottom-[4%] -left-[4%] aspect-square w-2/5 object-contain stage:-bottom-[8%] stage:-left-[8%]"
          />
        )}
      </div>
      {card.caption && (
        <span className="text-center text-base stage:text-xl">
          {card.caption}
        </span>
      )}
    </>
  )
}

export function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <ul className="mx-auto grid w-full max-w-xs grid-cols-1 gap-8 stage:max-w-none stage:grid-cols-3 stage:gap-16 stage:px-6">
      {cards.map((card, i) => (
        // Keyed by image so a new page gets fresh cards, not the old pictures.
        <li key={`${i}-${card.image}`}>
          {card.url ? (
            <a
              href={card.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-2"
            >
              <CardBody card={card} />
            </a>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <CardBody card={card} />
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
