import { Photo } from "./ProjectMedia"

export function QuarkinoPage() {
  return (
    <main
      className="portfolio taban-page"
      id="quarkino"
      aria-label="Quarkino logo design and visual identity"
    >
      <h1 className="sr-only">Quarkino — Logo design and visual identity</h1>
      <div className="intro-content taban-content">
        <img
          fetchPriority="high"
          decoding="async"
          className="taban-photo taban-hero"
          src="/assets/a21e4.webp"
          alt="Quarkino logo in white on a dark background with the tagline built to build up"
        />
        <section className="intro-panels" aria-label="Project overview">
          <article className="intro-panel">
            <h2>The challenge</h2>
            <p className="studio-body-copy">
              Quarkino is a software company focused on building products that
              help other businesses grow. The challenge was to create an
              identity that expresses technology and precision while feeling
              human and approachable, and to translate the idea behind its
              tagline, “built to build up”, into a clear and memorable visual
              language.
            </p>
          </article>
          <article className="intro-panel">
            <h2>The Solution</h2>
            <p className="studio-body-copy">
              Inspired by the paths of subatomic particles, the symbol is built
              from layered circles that spiral outward from a single core. A
              monochrome palette and the Acumin typeface keep the system clean
              and confident, while a hand-drawn particle-trace pattern gives
              stationery, print, digital, and social applications energy and
              movement.
            </p>
          </article>
        </section>
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Logo and brand typography"
        >
          <Photo
            file="f85db.webp"
            alt="Quarkino logo in black on white"
            ratio="15/16"
          />
          <Photo
            file="be142.webp"
            alt="Acumin typeface weights and the Quarkino monochrome color palette"
            ratio="15/16"
          />
        </section>
        <Photo
          file="5a565.webp"
          alt="Quarkino stationery with business cards, letterhead, and envelope"
          ratio="45/38"
        />
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Printed brand applications"
        >
          <Photo
            file="a39ed.webp"
            alt="Quarkino brochure cover with the particle-trace pattern"
            ratio="15/16"
          />
          <Photo
            file="81bdb.webp"
            alt="Black Quarkino 2026 planner with a patterned paper band"
            ratio="15/16"
          />
        </section>
        <Photo
          file="3d2aa.webp"
          alt="Quarkino social media profile banner with the built to build up tagline"
          ratio="66/35"
        />
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-3!"
          aria-label="Social media stories"
        >
          <Photo
            file="16530.webp"
            alt="Quarkino story design reading think beyond, build what's next"
            ratio="1340/2065"
          />
          <Photo
            file="31b69.webp"
            alt="Quarkino story design with a woman holding a laptop"
            ratio="1340/2065"
          />
          <Photo
            file="bc96f.webp"
            alt="Quarkino story design with the particle pattern and tagline"
            ratio="1340/2065"
          />
        </section>
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Website and brand merchandise"
        >
          <Photo
            file="eb759.webp"
            alt="Quarkino website banner shown on a laptop"
            ratio="15/16"
          />
          <Photo
            file="87a36.webp"
            alt="Quarkino stickers on a laptop and branded tape"
            ratio="15/16"
          />
        </section>
      </div>
    </main>
  )
}
