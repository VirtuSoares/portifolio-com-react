import { Github } from "lucide-react";
import ImageWithFallback from "./ImageWithFallback.jsx";

export default function Hero({ profile }) {
  return (
    <section className="hero" id="sobre">
      <div className="container hero-grid">
        <div className="hero-photo-wrap">
          <div className="photo-glow" />
          <ImageWithFallback className="hero-photo" src={profile.image} alt="Foto de Victor Hugo dos Santos Soares" initials="VS" />
        </div>
        <div className="hero-content">
          <div className="availability"><span className="status-dot" />{profile.availability}</div>
          <h1>{profile.name}</h1>
          <p className="hero-subtitle">{profile.subtitle}</p>
          <p className="hero-bio">{profile.bio}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">Ver Projetos</a>
            <a className="button button-secondary" href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github size={17} /> GitHub
            </a>
            <a className="button button-ghost" href="#contato">Contato</a>
          </div>
        </div>
      </div>
    </section>
  );
}
