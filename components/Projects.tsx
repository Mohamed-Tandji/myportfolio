import { projects, otherClientWork, type Project } from "@/data/projects";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
  </svg>
);

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {project.status}
        </span>

        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Code source de ${project.title} sur GitHub`}
            title="Code source sur GitHub"
            className="text-gray-400 transition hover:scale-110 hover:text-emerald-700"
          >
            <GithubIcon />
          </a>
        )}
      </div>

      <h3 className="mt-6 text-xl font-bold text-gray-900">{project.title}</h3>
      <p className="mt-1 text-sm font-medium text-emerald-700">{project.type}</p>

      <p className="mt-4 text-sm leading-7 text-gray-600">{project.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-lg border border-gray-200 px-3 py-1 text-xs text-gray-600"
          >
            {item}
          </span>
        ))}
      </div>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-block pt-6 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
        >
          Voir le site ↗
        </a>
      )}
    </article>
  );
}

export default function Projects() {
  const clientProjects = projects.filter((p) => p.category === "client");
  const academicProjects = projects.filter((p) => p.category === "academic");

  return (
    <section id="projects" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase text-emerald-700">
            Projets
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Des solutions livrées et en production
          </h2>

          <p className="mt-4 text-gray-600">
            Des sites et des applications réalisés pour des clients et pour mes
            propres projets, puis des projets d’intelligence artificielle
            développés pendant ma formation.
          </p>
        </div>

        {/* Clients */}
        <h3 className="mt-14 text-lg font-bold text-gray-900">
          Réalisations clients
        </h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {clientProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <p className="mt-6 text-sm text-gray-600">
          <span className="font-semibold text-gray-900">Aussi :</span>{" "}
          {otherClientWork.map((w, i) => (
            <span key={w.title}>
              {w.title} ({w.detail})
              {i < otherClientWork.length - 1 ? " · " : "."}
            </span>
          ))}
        </p>

        {/* Académique */}
        <h3 className="mt-16 text-lg font-bold text-gray-900">
          Intelligence artificielle et vision par ordinateur
        </h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {academicProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/Mohamed-Tandji"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-800 transition hover:border-emerald-700 hover:text-emerald-700"
          >
            <GithubIcon />
            Voir mon GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
