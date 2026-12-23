export default function About() {
  return (
    <section id="about" className="bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase text-emerald-700">
          À propos
        </p>

        <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
          Du besoin à la réalisation concrète.
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
          Diplômé en Techniques de l’informatique – Programmation Web et mobile
          (Institut Teccart), je crée des applications web, des API et des
          outils de gestion. Mon parcours combine le développement de solutions
          numériques avec le soutien administratif, la gestion commerciale et
          la coordination d’équipe.
        </p>

        <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">
          Entrepreneur et développeur indépendant, je sais analyser un besoin,
          organiser le travail et livrer une solution qui fonctionne en
          production.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-bold text-emerald-700">3+</p>
            <p className="mt-2 text-sm text-gray-600">
              Années en développement web
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-bold text-emerald-700">10+</p>
            <p className="mt-2 text-sm text-gray-600">
              Projets clients et académiques
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-bold text-emerald-700">Web · Mobile · IA</p>
            <p className="mt-2 text-sm text-gray-600">
              De l’interface au déploiement
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
