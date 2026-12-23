import { Briefcase, GraduationCap, Languages } from "lucide-react";

const experiences = [
  {
    role: "Développeur web indépendant",
    company: "MT Origins — Montréal",
    period: "2022 – aujourd’hui",
    points: [
      "Conception et développement de sites et d’applications web selon les besoins des clients.",
      "Création d’interfaces, de formulaires, de fonctionnalités de gestion et d’intégrations API.",
      "Débogage, mises en production et organisation des livraisons avec Git/GitHub.",
    ],
  },
  {
    role: "Stagiaire en développement logiciel",
    company: "Ton Consultant — Saint-Jérôme",
    period: "2024 – 2025",
    points: [
      "Développement et évolution d’une application mobile avec React Native et Laravel.",
      "Travail en environnement de développement et de test; correction de problèmes fonctionnels.",
    ],
  },
  {
    role: "Fondateur — projet entrepreneurial",
    company: "PureSahel",
    period: "Projet en cours",
    points: [
      "Approvisionnement et importation de beurre de karité du Mali.",
      "Suivi des achats, des coûts et des stocks; coordination avec les fournisseurs.",
    ],
  },
  {
    role: "Assistant administratif",
    company: "Savana-Exports — Bamako, Mali",
    period: "2020 – 2022",
    points: [
      "Soutien aux activités administratives et au suivi des dossiers.",
      "Organisation de l’information, traitement de documents et coordination des tâches courantes.",
    ],
  },
];

const otherExperiences = [
  "Commis, chef d’équipe et formateur — Dollarama (2023 – 2024)",
  "Agent d’entretien léger, chef d’équipe et formateur — Casino de Montréal",
];

export default function Experience() {
  return (
    <section id="experience" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase text-emerald-700">
            Parcours
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Expérience et formation
          </h2>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          {/* Timeline */}
          <ol className="relative space-y-8 border-l-2 border-emerald-100 pl-8 lg:col-span-2">
            {experiences.map((exp) => (
              <li key={exp.role + exp.company} className="relative">
                <span className="absolute -left-[43px] flex h-7 w-7 items-center justify-center rounded-full bg-emerald-700 text-white">
                  <Briefcase size={14} />
                </span>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-bold text-gray-900">{exp.role}</h3>
                  <span className="text-sm font-medium text-emerald-700">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-500">{exp.company}</p>

                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-600">
                  {exp.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}

            <li className="relative">
              <span className="absolute -left-[43px] flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Briefcase size={14} />
              </span>
              <h3 className="text-lg font-bold text-gray-900">
                Autres expériences
              </h3>
              <p className="text-sm text-gray-500">
                Service à la clientèle, encadrement et formation du personnel
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-600">
                {otherExperiences.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </li>
          </ol>

          {/* Formation + langues */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-slate-50 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <GraduationCap size={22} />
              </div>
              <h3 className="font-bold text-gray-900">
                DEC — Techniques de l’informatique
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                Programmation Web et mobile
              </p>
              <p className="mt-2 text-sm font-medium text-emerald-700">
                Institut Teccart, Montréal · 2022 – 2025
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-slate-50 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Languages size={22} />
              </div>
              <h3 className="font-bold text-gray-900">Langues</h3>
              <ul className="mt-3 space-y-1 text-sm text-gray-600">
                <li>Français — courant</li>
                <li>Bambara — courant</li>
                <li>Anglais — intermédiaire (fonctionnel)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
