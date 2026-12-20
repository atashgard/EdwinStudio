import { Photo } from "./ProjectMedia"

export function MonifaPage() {
  return (
    <main
      className="portfolio taban-page"
      id="monifa"
      aria-label="Monifa visual identity"
    >
      <h1 className="sr-only">Monifa — Visual identity design</h1>
      <div className="intro-content taban-content">
        <img
          fetchPriority="high"
          decoding="async"
          className="taban-photo taban-hero"
          src="/assets/9a3f2.webp"
          alt="Monifa Persian and Latin logotypes in white over a black-and-white fashion photograph"
        />
        <section className="intro-panels" aria-label="Project overview">
          <article className="intro-panel">
            <h2>The challenge</h2>
            <p className="studio-body-copy">
              Monifa is a clothing brand designed between office culture and
              street uniform. The challenge was to build a bilingual identity
              whose Persian and Latin names feel like one voice, bold enough for
              labels, tags, and packaging, and confident enough to stand next to
              fashion photography.
            </p>
          </article>
          <article className="intro-panel">
            <h2>The Solution</h2>
            <p className="studio-body-copy">
              A fluid, calligraphic Persian logotype is paired with a sharp,
              geometric Latin wordmark built on a precise construction grid.
              Large cropped forms from the Persian letters become a bold
              black-and-white pattern that carries the brand across woven
              labels, hang tags, garments, packaging, and digital touchpoints.
            </p>
          </article>
        </section>
        <Photo
          file="ad404.webp"
          alt="Monifa Latin wordmark on its construction grid"
          ratio="3/1"
        />
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Packaging and campaign"
        >
          <Photo
            file="31d7d.webp"
            alt="Monifa socks with branded packaging sleeve"
            ratio="45/43"
          />
          <Photo
            file="5d386.webp"
            alt="Monifa campaign visual asking where did all your money go"
            ratio="45/43"
          />
        </section>
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Label and headwear"
        >
          <Photo
            file="ccc17.webp"
            alt="Woven Monifa label above the black-and-white brand pattern"
            ratio="15/16"
          />
          <Photo
            file="f2f40.webp"
            alt="Patterned bucket hat with the Monifa wordmark"
            ratio="15/16"
          />
        </section>
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-2!"
          aria-label="Hang tags and print"
        >
          <Photo
            file="75866.webp"
            alt="Monifa hang tag on a black knit sweater"
            ratio="15/16"
          />
          <Photo
            file="95af8.webp"
            alt="Monifa hang tag, patterned card, and photo print"
            ratio="15/16"
          />
        </section>
        <section
          className="intro-panels taban-photo-row min-[1101px]:grid-cols-4!"
          aria-label="Digital touchpoints"
        >
          <Photo
            file="5197e.webp"
            alt="Monifa app icon with a notification badge"
            ratio="2230/2090"
          />
          <Photo
            file="74e03.webp"
            alt="Monifa push notification on a black background"
            ratio="2230/2090"
          />
          <Photo
            file="aa086.webp"
            alt="Monifa website address in a browser bar"
            ratio="2230/2090"
          />
          <Photo
            file="bf4c7.webp"
            alt="Monifa social media profile"
            ratio="2230/2090"
          />
        </section>
        <Photo
          file="b84b4.webp"
          alt="White shopping bag with the Monifa Persian logotype label"
          ratio="45/25.6"
        />
        <Photo
          file="604f4.webp"
          alt="Set of Monifa hang tags and size labels"
          ratio="45/19"
        />
      </div>
    </main>
  )
}
