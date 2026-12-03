import { useState } from "react";
import { certificateCategories } from "../data/portfolioData.js";

export default function Certificates({ certificates, onOpenCertificate }) {
  const [category, setCategory] = useState("Todos");
  const visibleCertificates = certificates.filter((certificate) => category === "Todos" || certificate.category === category);

  return (
    <section className="section" id="certificados">
      <div className="container">
        <div className="section-heading">
          <div><span className="eyebrow">Aprendizado contínuo</span><h2>Certificados &amp; Qualificações</h2></div>
        </div>
        <div className="filter-bar" role="group" aria-label="Filtrar certificados por categoria">
          {certificateCategories.map((item) => (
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
        </div>
        <div className="certificates-grid" aria-live="polite">
          {visibleCertificates.map((certificate) => (
            <article className="certificate-card" key={certificate.id}>
              <div className="certificate-meta">
                <span className="certificate-badge">{certificate.badge}</span>
                <span className="certificate-hours">{certificate.hours}</span>
              </div>
              <h3>{certificate.title}</h3>
              <p className="certificate-institution">{certificate.institution}</p>
              <p className="certificate-description">{certificate.description}</p>
              <button
                className="card-button certificate-button"
                type="button"
                onClick={(event) => onOpenCertificate(certificate, event.currentTarget)}
              >
                Ver Certificado
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
