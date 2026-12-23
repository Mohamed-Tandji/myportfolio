"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { id: "home", label: "Accueil" },
  { id: "about", label: "À propos" },
  { id: "skills", label: "Compétences" },
  { id: "experience", label: "Parcours" },
  { id: "projects", label: "Projets" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 100;
          const bottom = top + el.offsetHeight;

          if (window.scrollY >= top && window.scrollY < bottom) {
            setActive(id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id: string) =>
    active === id
      ? "text-emerald-700 font-bold"
      : "text-gray-600 hover:text-emerald-700";

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="flex w-full items-center justify-between px-6 py-4 md:px-10 lg:px-14">
        <a href="#home" className="flex items-center gap-3">
          <span className="text-3xl font-black tracking-[-0.15em] text-emerald-500">
            MT
          </span>
          <span className="text-lg font-bold text-gray-900">
            Mahamadou Tandjigora
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-bold lg:flex">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={linkClass(id)}>
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-lg bg-emerald-700 px-5 py-2 font-medium text-white transition hover:bg-emerald-800 lg:block"
        >
          Me contacter
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gray-200 bg-white px-6 pb-6 lg:hidden">
          <div className="flex flex-col pt-2 text-base font-semibold">
            {links.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`border-b border-gray-100 py-3 ${linkClass(id)}`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
