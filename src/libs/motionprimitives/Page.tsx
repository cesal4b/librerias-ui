import { CalendarDays, FolderKanban, Home, Mail, Sparkles } from "lucide-react";
import { Showcase } from "@/shared/Showcase";
import { brand, cards, features, footer, gallery, hero } from "@/shared/content";
import { featureIcons } from "@/shared/icons";
import { Dock, DockIcon, DockItem, DockLabel } from "@/libs/motionprimitives/ui/dock";
import { TextEffect } from "@/libs/motionprimitives/ui/text-effect";
import { Spotlight } from "@/libs/motionprimitives/ui/spotlight";
import { GlowEffect } from "@/libs/motionprimitives/ui/glow-effect";
import { AnimatedGroup } from "@/libs/motionprimitives/ui/animated-group";
import { Tilt } from "@/libs/motionprimitives/ui/tilt";
import { BorderTrail } from "@/libs/motionprimitives/ui/border-trail";
import { InfiniteSlider } from "@/libs/motionprimitives/ui/infinite-slider";
import { ProgressiveBlur } from "@/libs/motionprimitives/ui/progressive-blur";
import { TextShimmer } from "@/libs/motionprimitives/ui/text-shimmer";

const navIcons = [Home, FolderKanban, CalendarDays, Sparkles, Mail];
const navLabels = ["Inicio", "Programas", "Proyectos", "Eventos", "Contacto"];

export default function Page() {
  return (
    <Showcase
      sections={[
        {
          id: "navbar",
          source: "oficial",
          note: "Dock: cada ícono crece según su distancia al cursor, con una etiqueta que aparece arriba",
          render: () => (
            <header className="flex flex-wrap items-center justify-between gap-y-3 px-6 py-4">
              <span className="font-semibold">{brand}</span>
              <Dock className="order-last w-full justify-center md:order-none md:w-auto">
                {navIcons.map((Icon, i) => (
                  <DockItem key={navLabels[i]} className="aspect-square rounded-full bg-neutral-100 dark:bg-neutral-800">
                    <DockLabel>{navLabels[i]}</DockLabel>
                    <DockIcon>
                      <Icon className="h-full w-full p-2" />
                    </DockIcon>
                  </DockItem>
                ))}
              </Dock>
              <button className="rounded-full border px-4 py-2 text-sm font-medium">Ingresar</button>
            </header>
          ),
        },
        {
          id: "hero",
          source: "oficial",
          note: "Spotlight (brillo que sigue el cursor) + TextEffect (revelado por palabras) + GlowEffect",
          render: () => (
            <div className="relative overflow-hidden px-6 py-24 text-center">
              <Spotlight className="from-violet-600/40 via-violet-500/20" size={300} />
              <div className="relative mx-auto max-w-3xl">
                <TextEffect as="h1" per="word" preset="blur" className="text-5xl font-bold tracking-tighter md:text-6xl">
                  {hero.title}
                </TextEffect>
                <TextEffect as="p" per="line" preset="fade" delay={0.4} className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg">
                  {hero.subtitle}
                </TextEffect>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <div className="relative">
                    <GlowEffect colors={["#8b5cf6", "#ec4899", "#6366f1"]} mode="colorShift" blur="soft" />
                    <button className="relative rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900">
                      {hero.primary}
                    </button>
                  </div>
                  <button className="rounded-full border px-6 py-2.5 text-sm font-medium">{hero.secondary}</button>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: "features",
          source: "oficial",
          note: "AnimatedGroup (entrada escalonada, una tras otra) al entrar en la vista",
          render: () => (
            <div className="mx-auto max-w-6xl px-6 py-16">
              <AnimatedGroup preset="blur-slide" className="grid gap-6 md:grid-cols-3">
                {features.map((f) => {
                  const Icon = featureIcons[f.icon];
                  return (
                    <div key={f.title} className="rounded-xl border p-6">
                      <Icon className="size-6 text-violet-600" />
                      <h3 className="mt-3 text-base font-semibold">{f.title}</h3>
                      <p className="text-muted-foreground mt-1 text-sm">{f.text}</p>
                    </div>
                  );
                })}
              </AnimatedGroup>
            </div>
          ),
        },
        {
          id: "cards",
          source: "oficial",
          note: "Tilt (inclinación 3D hacia el cursor) + BorderTrail (borde que recorre el contorno)",
          render: () => (
            <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">
              {cards.map((c) => (
                <Tilt key={c.title} rotationFactor={10} className="relative overflow-hidden rounded-xl border p-4">
                  <BorderTrail className="bg-violet-500" size={80} />
                  <img src={c.image} alt="" className="aspect-[4/3] w-full rounded-lg object-cover" />
                  <p className="mt-4 text-xs font-medium tracking-wide text-violet-600 uppercase">{c.tag}</p>
                  <h3 className="mt-1 text-lg font-semibold">{c.title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">{c.text}</p>
                </Tilt>
              ))}
            </div>
          ),
        },
        {
          id: "gallery",
          source: "oficial",
          note: "InfiniteSlider + ProgressiveBlur en los bordes (combinación de ejemplo de la propia librería)",
          render: () => (
            <div className="relative overflow-hidden py-16">
              <InfiniteSlider gap={16} className="px-6">
                {gallery.map((g) => (
                  <figure key={g.src} className="relative w-72 shrink-0 overflow-hidden rounded-xl border">
                    <img src={g.src} alt={g.alt} className="aspect-video w-full object-cover" />
                    <figcaption className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-0.5 text-xs text-white">
                      {g.caption}
                    </figcaption>
                  </figure>
                ))}
              </InfiniteSlider>
              <ProgressiveBlur direction="left" className="pointer-events-none absolute inset-y-0 left-0 w-1/5" />
              <ProgressiveBlur direction="right" className="pointer-events-none absolute inset-y-0 right-0 w-1/5" />
            </div>
          ),
        },
        {
          id: "footer",
          source: "oficial",
          note: "TextShimmer (brillo recorriendo el texto) en la marca",
          render: () => (
            <footer className="border-t">
              <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
                <div>
                  <TextShimmer as="span" className="font-semibold" duration={2.5}>
                    {brand}
                  </TextShimmer>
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
              </div>
            </footer>
          ),
        },
      ]}
    />
  );
}
