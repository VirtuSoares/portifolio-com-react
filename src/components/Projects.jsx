import { useMemo, useState } from "react";
import { projectCategories } from "../data/portfolioData.js";
import ImageWithFallback from "./ImageWithFallback.jsx";

export default function Projects({ projects, onOpenProject }) {
  const [category, setCategory] = useState("Todos");
  const [technology, setTechnology] = useState("Todas as tecnologias");
  const technologies = useMemo(
    () => [...new Set(projects.flatMap((project) => project.tags))].sort((a, b) => a.localeCompare(b, "pt-BR")),
    [projects],
  );
  const visibleProjects = projects.filter((project) => (
    (category === "Todos" || project.category === category)
    && (technology === "Todas as tecnologias" || project.tags.includes(technology))
  ));

  return (
    <section className="section" id="projetos">
      <div className="container">
        <div className="section-heading">
          <div><span className="eyebrow">Portfólio selecionado</span><h2>Projetos</h2></div>
        </div>
        <div className="project-filters" role="group" aria-label="Filtrar projetos">
          {projectCategories.map((item) => (
            <button
              className={`filter-button${category === item ? " active" : ""}`}
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
          <label className="technology-filter">
            <span className="sr-only">Filtrar projetos por tecnologia</span>
            <select className="filter-select" value={technology} onChange={(event) => setTechnology(event.target.value)}>
              <option>Todas as tecnologias</option>
              {technologies.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="projects-grid" aria-live="polite">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-cover">
                <ImageWithFallback src={project.cover} alt={`Capa do projeto ${project.title}`} />
                <span className={`status-badge ${project.status === "Concluído" ? "completed" : "development"}`}>{project.status}</span>
              </div>
              <div className="project-body">
                <span className="context-tag">{project.category}</span>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-tags">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                <div className="project-actions">
                  <button className="card-button" type="button" onClick={(event) => onOpenProject(project, event.currentTarget)}>Ver mais</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {visibleProjects.length === 0 && <p className="empty-state" aria-live="polite">Nenhum projeto encontrado para esse filtro.</p>}
      </div>
    </section>
  );
}
