import { useState } from 'react'
import { Link } from 'react-router'
import { BBCode } from '../components/BBCode'
import { HomeApple } from '../components/HomeLinks'
import { PeekingCat, RoamingCat } from '../components/LobbyCat'
import { Stage } from '../components/Stage'
import { builtContent, MENU } from '../content/site'
import { PAGES } from '../routes'

export default function Lobby() {
  const { lobby } = builtContent
  const [catStart, setCatStart] = useState<DOMRect | null>(null)
  const hasCatImages = lobby.cat.peek && lobby.cat.fall && lobby.cat.walk

  return (
    <Stage>
      {/* Phones only: the desktop's sliding crosses, fading out down the top half of the screen. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[50dvh] overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-35 stage:hidden"
      >
        <div className="absolute -inset-24 bg-crosses motion-safe:animate-drift" />
      </div>
      {/* Phones: banner, welcome box, nav stacked. Stage: nav down the left. */}
      <div className="flex flex-col gap-6 stage:grid stage:h-full stage:grid-cols-[17rem_1fr] stage:grid-rows-[auto_1fr] stage:gap-x-10 stage:p-10 stage:pr-24">
        <div className="relative overflow-hidden rounded-2xl stage:col-start-2 stage:row-start-1">
          <img
            src={lobby.banner}
            alt=""
            className="aspect-3/1 w-full object-cover"
          />
          {hasCatImages && !catStart && <PeekingCat onPoke={setCatStart} />}
        </div>

        <section className="flex flex-col border-4 border-hotpink bg-white/60 p-5 stage:col-start-2 stage:row-start-2 stage:mt-6 stage:min-h-0 stage:px-8">
          <h1 className="border-b-4 border-hotpink pb-2 text-center font-display text-3xl stage:text-5xl">
            {lobby.heading}
          </h1>
          <div className="flex flex-1 flex-col justify-center gap-3 py-6 text-center stage:text-lg">
            <BBCode text={lobby.description} />
          </div>
          <p className="text-xs stage:text-sm">{lobby.disclaimer}</p>
        </section>

        <nav className="grid grid-cols-2 gap-4 stage:col-start-1 stage:row-span-2 stage:row-start-1 stage:flex stage:flex-col stage:justify-around">
          {MENU.map((item, i) => (
            <Link
              key={i}
              to={PAGES[item.page].path}
              className="group relative flex h-16 items-center rounded-xl border-4 border-hotpink bg-white/70 pr-12 pl-4 font-display text-xl transition duration-150 [-webkit-tap-highlight-color:transparent] hover:bg-white active:bg-white motion-safe:active:scale-[0.97] stage:h-20 stage:pr-20 stage:pl-8 stage:text-3xl"
            >
              {item.label}
              <img
                src={lobby.menuIcons[item.page]}
                alt=""
                // Centred with my-auto, not translate: the float animation owns translate.
                className="absolute inset-y-0 right-1 my-auto size-12 rounded-lg object-cover drop-shadow-md transition-[rotate,scale] duration-200 motion-safe:animate-float motion-safe:group-active:scale-110 motion-safe:group-active:-rotate-8 stage:-right-6 stage:size-20"
                // Start each icon at a different point so they don't bob in unison.
                style={{ animationDelay: `${-i * 1.25}s` }}
              />
            </Link>
          ))}
        </nav>
      </div>
      <HomeApple />
      {catStart && <RoamingCat start={catStart} />}
    </Stage>
  )
}
