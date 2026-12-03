import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const links = [
  ["Sobre", "#sobre"],
  ["Projetos", "#projetos"],
  ["Habilidades", "#habilidades"],
  ["Trajetória", "#trajetoria"],
  ["Certificados", "#certificados"],
  ["Contato", "#contato"],
];

export default function Navbar({ theme, onThemeToggle, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar" id="topo">
      <nav className="container nav-content" aria-label="Navegação principal">
        <a className="brand" href="#topo" aria-label="Ir para o início">VS<span>.</span></a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-links${menuOpen ? " open" : ""}`} id="nav-links">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={activeSection === href.slice(1) ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
        <button
          className="theme-toggle"
          id="theme-toggle"
          type="button"
          aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          onClick={onThemeToggle}
        >
          {theme === "dark" ? <Moon className="theme-icon" size={18} /> : <Sun className="theme-icon" size={18} />}
          <span className="theme-text">Tema</span>
        </button>
      </nav>
    </header>
  );
}
