import { Photo } from "./ProjectMedia"

export function PaysaPage() {
  return (
    <main
      className="portfolio taban-page"
      id="paysa"
      aria-label="PAYSA logo design and visual identity"
    >
      <h1 className="sr-only">PAYSA — Logo design and visual identity</h1>
      <div className="intro-content taban-content">
        <img
          fetchPriority="high"
          decoding="async"
          className="taban-photo taban-hero"
          src="/assets/7ee43.webp"
          alt="PAYSA symbol and Persian logotype in white on deep teal"
        />
        <section className="intro-panels" aria-label="Project overview">
          <article className="intro-panel">
            <h2>The challenge</h2>
            <p className="studio-body-copy">
              PAYSA brings trusted everyday services, from home healthcare to
              pet care, right to people’s doorsteps. The challenge was to build
              an identity that feels warm, safe, and personal while staying
              clear and dependable enough to represent a wide range of services
              under one name.
            </p>
          </article>
          <article className="intro-panel">
            <h2>The Solution</h2>
            <p className="studio-body-copy">
              The symbol merges a house with a speech bubble, a home that
              listens, paired with a custom geometric Persian logotype. A calm
              palette of deep teal and warm beige, a modular pattern of
              house-shaped forms, and a dedicated typeface carry the system
              across app icons, social media, posters, stationery, and staff
              uniforms.
            </p>
          </article>
        </section>
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Symbol construction and clear space"
        >
          <Photo
            file="eca63.webp"
            alt="PAYSA house-and-speech-bubble symbol on its construction grid"
            ratio="1/1"
          />
          <Photo
            file="994b7.webp"
            alt="PAYSA logo with clear space guides"
            ratio="1/1"
          />
        </section>
        <Photo
          file="49555.webp"
          alt="PAYSA color palette with deep teal, warm beige, and cultured white tints"
          ratio="4500/2668"
        />
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Pattern and typeface"
        >
          <Photo
            file="ad323.webp"
            alt="PAYSA pattern made of house-shaped building blocks"
            ratio="1/1"
          />
          <Photo
            file="92561.webp"
            alt="Custom Persian PAYSA typeface specimen"
            ratio="1/1"
          />
        </section>
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="App icons and social media"
        >
          <Photo
            file="60f97.webp"
            alt="PAYSA app icons on dark, white, and round backgrounds"
            ratio="1/1"
          />
          <Photo
            file="e8b89.webp"
            alt="PAYSA social media post designs"
            ratio="1/1"
          />
        </section>
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Posters and stationery"
        >
          <Photo
            file="a5ecb.webp"
            alt="PAYSA posters for home healthcare and pet care services"
            ratio="15/16"
          />
          <Photo
            file="db25a.webp"
            alt="PAYSA stationery with letterhead, folder, business cards, and pens"
            ratio="15/16"
          />
        </section>
        <Photo
          file="04a9d.webp"
          alt="PAYSA staff member wearing a branded badge while making a bed"
          ratio="4500/2531"
        />
      </div>
    </main>
  )
}
