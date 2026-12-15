import { Showcase } from "@/shared/Showcase";
import { brand, cards, features, footer, gallery, hero, nav } from "@/shared/content";
import { featureIcons } from "@/shared/icons";
import { LiquidButton } from "@/libs/animateui/ui/liquid";
import { FlipButton, FlipButtonBack, FlipButtonFront } from "@/libs/animateui/ui/flip";
import { GitHubStarsButton, GitHubStarsButtonLogo, GitHubStarsButtonNumber } from "@/libs/animateui/ui/github-stars";
import { GradientBackground } from "@/libs/animateui/ui/gradient";
import { HexagonBackground } from "@/libs/animateui/ui/hexagon";
import { TopographyBackground } from "@/libs/animateui/ui/topography";

export default function Page() {
  return (
    <Showcase
      sections={[
        {
          id: "navbar",
          source: "compuesto",
          note: "LiquidButton (el color sube desde abajo al pasar el mouse)",
          render: () => (
            <header className="flex flex-wrap items-center justify-between gap-y-3 px-6 py-4">
              <span className="font-semibold">{brand}</span>
              <nav className="order-last flex w-full flex-wrap justify-center gap-5 text-sm text-neutral-600 md:order-none md:w-auto dark:text-neutral-300">
                {nav.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </nav>
              <LiquidButton>Ingresar</LiquidButton>
            </header>
          ),
        },
        {
          id: "hero",
          source: "compuesto",
          note: "TopographyBackground (curvas de nivel que reaccionan al cursor) + LiquidButton + FlipButton",
          render: () => (
            <TopographyBackground className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
              <div className="relative mx-auto max-w-3xl">
                <h1 className="text-5xl font-bold tracking-tighter md:text-6xl">{hero.title}</h1>
                <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg">{hero.subtitle}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <LiquidButton className="h-11 px-6">{hero.primary}</LiquidButton>
                  <FlipButton from="top">
                    <FlipButtonFront className="h-11 rounded-lg border bg-transparent px-6 text-sm font-medium text-foreground">
                      {hero.secondary}
                    </FlipButtonFront>
                    <FlipButtonBack className="h-11 rounded-lg px-6 text-sm font-medium">¡Vamos!</FlipButtonBack>
                  </FlipButton>
                </div>
              </div>
            </TopographyBackground>
          ),
        },
        {
          id: "features",
          source: "compuesto",
          note: "FlipButton: el detalle de cada tarjeta se voltea para mostrar un check al pasar el mouse",
          render: () => (
            <div className="mx-auto max-w-6xl px-6 py-16">
              <div className="grid gap-6 md:grid-cols-3">
                {features.slice(0, 6).map((f) => {
                  const Icon = featureIcons[f.icon];
                  return (
                    <div key={f.title} className="flex h-40 flex-col justify-between rounded-2xl border p-6">
                      <Icon className="size-6 text-violet-600" />
                      <div>
                        <h3 className="text-base font-semibold">{f.title}</h3>
                        <p className="text-muted-foreground mt-1 text-sm">{f.text}</p>
                      </div>
                      <FlipButton from="bottom" className="self-end">
                        <FlipButtonFront>Detalle</FlipButtonFront>
                        <FlipButtonBack>✓ Listo</FlipButtonBack>
                      </FlipButton>
                    </div>
                  );
                })}
              </div>
            </div>
          ),
        },
        {
          id: "cards",
          source: "compuesto",
          note: "HexagonBackground de fondo en cada tarjeta",
          render: () => (
            <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">
              {cards.map((c) => (
                <div key={c.title} className="relative overflow-hidden rounded-xl border">
                  <HexagonBackground hexagonSize={28} className="absolute inset-0 opacity-40" />
                  <div className="relative p-4">
                    <img src={c.image} alt="" className="aspect-[4/3] w-full rounded-lg object-cover" />
                    <p className="mt-4 text-xs font-medium tracking-wide text-violet-600 uppercase">{c.tag}</p>
                    <h3 className="mt-1 text-lg font-semibold">{c.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          ),
        },
        {
          id: "gallery",
          source: "compuesto",
          note: "GradientBackground detrás de la cuadrícula de imágenes",
          render: () => (
            <div className="relative overflow-hidden py-16">
              <GradientBackground className="absolute inset-0 opacity-70" />
              <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-3">
                {gallery.map((g) => (
                  <figure key={g.src} className="relative overflow-hidden rounded-xl border">
                    <img src={g.src} alt={g.alt} className="aspect-video w-full object-cover" />
                    <figcaption className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-0.5 text-xs text-white">
                      {g.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ),
        },
        {
          id: "footer",
          source: "compuesto",
          note: "GitHubStarsButton (estrellas que se cuentan solas) + LiquidButton",
          render: () => (
            <footer className="relative border-t">
              <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
                <div>
                  <span className="font-semibold">{brand}</span>
                  <p className="text-muted-foreground mt-2 text-sm">{footer.copy}</p>
                  <div className="mt-4 flex gap-3">
                    <GitHubStarsButton value={1800} variant="outline" size="sm">
                      <GitHubStarsButtonLogo />
                      <GitHubStarsButtonNumber />
                    </GitHubStarsButton>
                    <LiquidButton className="h-8 px-3 text-xs">Síguenos</LiquidButton>
                  </div>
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
              </div>
            </footer>
          ),
        },
      ]}
    />
  );
}
