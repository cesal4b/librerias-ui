import { Showcase } from "@/shared/Showcase";
import { brand, cards, footer, hero, img, nav } from "@/shared/content";
import { GradientHeading } from "@/libs/cultui/ui/gradient-heading";
import { TextAnimate } from "@/libs/cultui/ui/text-animate";
import { CosmicButton } from "@/libs/cultui/ui/cosmic-button";
import { GradientAnimation } from "@/libs/cultui/ui/bg-animated-gradient";
import { FeatureCarousel } from "@/libs/cultui/ui/feature-carousel";
import {
  MinimalCard,
  MinimalCardContent,
  MinimalCardDescription,
  MinimalCardImage,
  MinimalCardTitle,
} from "@/libs/cultui/ui/minimal-card";
import ThreeDPhotoCarousel from "@/libs/cultui/ui/three-d-carousel";
import { GridBeam, GridBeamContent } from "@/libs/cultui/ui/grid-beam";

const heroGradients = [
  { stops: [{ color: "#6366f1", position: 0 }, { color: "#0b0b12", position: 60 }], centerX: 20, centerY: 20 },
  { stops: [{ color: "#9E7AFF", position: 0 }, { color: "#0b0b12", position: 60 }], centerX: 80, centerY: 30 },
  { stops: [{ color: "#FE8BBB", position: 0 }, { color: "#0b0b12", position: 60 }], centerX: 50, centerY: 80 },
];

export default function Page() {
  return (
    <Showcase
      sections={[
        {
          id: "navbar",
          source: "compuesto",
          note: "GradientHeading (marca) + CosmicButton (CTA, borde con gradiente cósmico animado)",
          render: () => (
            <header className="flex flex-wrap items-center justify-between gap-y-3 px-6 py-4">
              <GradientHeading size="xs" weight="bold">
                {brand}
              </GradientHeading>
              <nav className="order-last flex w-full flex-wrap justify-center gap-5 text-sm text-neutral-600 md:order-none md:w-auto dark:text-neutral-300">
                {nav.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </nav>
              <CosmicButton as="button">Ingresar</CosmicButton>
            </header>
          ),
        },
        {
          id: "hero",
          source: "compuesto",
          note: "GradientAnimation (fondo) + GradientHeading + TextAnimate + CosmicButton",
          render: () => (
            <div className="relative overflow-hidden px-6 py-24 text-center text-white">
              <GradientAnimation gradients={heroGradients} animationDuration={10} />
              <div className="relative mx-auto max-w-3xl">
                <TextAnimate text={hero.eyebrow} type="whipInUp" className="justify-center text-sm font-medium text-violet-300" />
                <GradientHeading size="xxl" variant="light" className="-mt-4 block">
                  {hero.title}
                </GradientHeading>
                <p className="mx-auto mt-2 max-w-2xl text-base text-white/80">{hero.subtitle}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <CosmicButton as="button">{hero.primary}</CosmicButton>
                  <CosmicButton as="button" className="opacity-80">
                    {hero.secondary}
                  </CosmicButton>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: "features",
          source: "oficial",
          note: "FeatureCarousel: cuatro pasos animados que se recorren con un clic, mostrando una funcionalidad a la vez",
          render: () => (
            <div className="mx-auto max-w-4xl px-6 py-16">
              <div className="relative h-[420px] overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800">
                <FeatureCarousel
                  title="Prototipado rápido"
                  description="De la idea a un prototipo navegable en días, con IA como copiloto."
                  image={{
                    step1light1: img("cultui-step1a", 600, 500),
                    step1light2: img("cultui-step1b", 600, 500),
                    step2light1: img("cultui-step2a", 600, 500),
                    step2light2: img("cultui-step2b", 600, 500),
                    step3light: img("cultui-step3", 700, 500),
                    step4light: img("cultui-step4", 700, 500),
                    alt: "Captura de ejemplo",
                  }}
                />
              </div>
            </div>
          ),
        },
        {
          id: "cards",
          source: "oficial",
          note: "MinimalCard (borde y sombra suaves, capas anidadas)",
          render: () => (
            <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">
              {cards.map((c) => (
                <MinimalCard key={c.title}>
                  <MinimalCardImage src={c.image} alt={c.title} />
                  <MinimalCardContent>
                    <p className="text-xs font-medium tracking-wide text-violet-600 uppercase">{c.tag}</p>
                    <MinimalCardTitle>{c.title}</MinimalCardTitle>
                    <MinimalCardDescription>{c.text}</MinimalCardDescription>
                  </MinimalCardContent>
                </MinimalCard>
              ))}
            </div>
          ),
        },
        {
          id: "gallery",
          source: "oficial",
          note: "ThreeDPhotoCarousel: cilindro 3D arrastrable, cada foto se abre en grande al hacer clic",
          render: () => (
            <div className="mx-auto max-w-5xl px-6 py-16">
              <ThreeDPhotoCarousel />
            </div>
          ),
        },
        {
          id: "footer",
          source: "compuesto",
          note: "GridBeam (haz de luz recorriendo una grilla) de fondo",
          render: () => (
            <GridBeam rows={10} cols={16} className="border-t">
              <GridBeamContent>
                <footer className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
                  <div>
                    <GradientHeading size="xs" weight="bold">
                      {brand}
                    </GradientHeading>
                    <p className="text-muted-foreground mt-2 text-sm">{footer.copy}</p>
                  </div>
                  {footer.columns.map((c) => (
                    <div key={c.title}>
                      <h4 className="text-sm font-medium">{c.title}</h4>
                      <ul className="text-muted-foreground mt-3 space-y-2 text-sm">
                        {c.links.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </footer>
              </GridBeamContent>
            </GridBeam>
          ),
        },
      ]}
    />
  );
}
