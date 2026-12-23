import Image from "next/image";
import { MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="bg-white px-6 pt-32 pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* TEXTE */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Disponible pour de nouvelles opportunités
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500">
              <MapPin size={14} /> Montréal, QC
            </span>
          </div>

          <p className="mt-6 text-sm font-semibold uppercase text-emerald-700">
            Développeur web & mobile
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
            De l’analyse du besoin à la mise en production.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-gray-600">
            Diplômé de l’Institut Teccart, je conçois des sites, des
            applications, des API et des outils de gestion avec React, Next.js,
            Node.js et Python, puis je les déploie avec Docker, Netlify ou sur
            VPS.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="rounded-lg bg-emerald-700 px-6 py-3 text-center font-medium text-white transition hover:bg-emerald-800"
            >
              Voir mes projets
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-gray-300 px-6 py-3 text-center font-medium text-gray-800 transition hover:border-emerald-700 hover:text-emerald-700"
            >
              Me contacter
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5 text-sm font-medium text-gray-500">
            <a
              href="https://github.com/Mohamed-Tandji"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-emerald-700"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/mahamadou-tandjigora-40402924a"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-emerald-700"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* IMAGE + BORDURE DÉGRADÉE */}
        <div className="flex justify-center md:justify-end">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-400 via-emerald-600 to-emerald-800 p-[2px] shadow-lg shadow-emerald-500/20">
            <div className="relative h-[380px] w-[280px] overflow-hidden rounded-3xl bg-white md:h-[480px] md:w-[360px]">
              <Image
                src="/mahamadou-hero.jpeg"
                alt="Portrait de Mahamadou Tandjigora"
                fill
                sizes="(min-width: 768px) 360px, 280px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
