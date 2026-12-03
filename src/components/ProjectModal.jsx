import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import ImageWithFallback from "./ImageWithFallback.jsx";

function ModalActions({ item }) {
  if (item.kind === "certificate") {
    return <span className="private-badge">Certificação Concluída</span>;
  }
  if (item.actionType === "private") {
    return <span className="private-badge">Repositório Privado (Projeto Acadêmico)</span>;
  }
  if (item.actionType === "pokedex") {
    return (
      <>
        <a className="button button-primary" href="https://pokedex-react-deploy-seven.vercel.app/" target="_blank" rel="noopener noreferrer">Ver App (Vercel)</a>
        <a className="button button-secondary" href="https://github.com/VirtuSoares/pokedex-react-deploy" target="_blank" rel="noopener noreferrer">Código no GitHub</a>
      </>
    );
  }
  if (item.actionType === "figma") {
    return <a className="button button-primary" href={item.actionUrl} target="_blank" rel="noopener noreferrer">Ver Projeto no Figma</a>;
  }
  if (item.actionType === "linkedin") {
    return <a className="button button-primary" href={item.actionUrl} target="_blank" rel="noopener noreferrer">Ver Demonstração no LinkedIn</a>;
  }
  if (item.actionType === "internal") {
    return <span className="private-badge">Projeto Interno Corporativo · Protótipo no Figma</span>;
  }
  if (item.actionType === "grupo-sp") {
    return <span className="private-badge">Desafio TechX · Protótipo UI/UX (Figma)</span>;
  }
  return null;
}

export default function ProjectModal({ item, onClose, returnFocusRef }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [imageIndex, setImageIndex] = useState(0);
  const isCertificate = item?.kind === "certificate";
  const images = isCertificate ? [{ label: "Certificado", src: item.image }] : item?.images ?? [];
  const selectedImage = images[imageIndex] ?? images[0];
  const isOpen = Boolean(item);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = modalRef.current?.querySelectorAll("button:not(:disabled), a[href]");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  useEffect(() => {
    setImageIndex(0);
  }, [item]);

  if (!item || !selectedImage) return null;

  const statusClass = item.status === "Concluído" ? "completed" : "development";
  const shellClasses = [
    "phone-shell",
    isCertificate ? "certificate-document" : "",
    !isCertificate && item.frame === "browser" ? "desktop-browser" : "",
    !isCertificate && (item.frame === "mobile" || selectedImage.type === "mobile") ? "phone" : "",
    !isCertificate && selectedImage.type === "desktop" ? "desktop" : "",
  ].filter(Boolean).join(" ");

  return (
    <div className="modal open" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={modalRef}>
      <button className="modal-backdrop" type="button" aria-label="Fechar detalhes" onClick={onClose} />
      <div className="modal-panel" role="document">
        <button ref={closeButtonRef} className="modal-close" type="button" aria-label="Fechar modal" onClick={onClose}>
          <X size={20} />
        </button>
        <div className="modal-grid">
          <div className="mockup-column">
            {!isCertificate && images.length > 1 && (
              <div className="mockup-controls" aria-label="Selecionar imagem do projeto">
                {images.map((image, index) => (
                  <button
                    className={`mockup-control${imageIndex === index ? " active" : ""}`}
                    type="button"
                    key={image.src}
                    aria-pressed={imageIndex === index}
                    onClick={() => setImageIndex(index)}
                  >
                    {image.label}
                  </button>
                ))}
              </div>
            )}
            <div className={shellClasses}>
              <div className="browser-bar" aria-hidden="true">
                <span className="browser-dot" /><span className="browser-dot" /><span className="browser-dot" /><span className="browser-address" />
              </div>
              <div className="phone-notch" />
              <div className="phone-screen">
                <ImageWithFallback
                  key={selectedImage.src}
                  src={selectedImage.src}
                  alt={isCertificate ? `Certificado: ${item.title}` : `Mockup de ${item.title}: ${selectedImage.label}`}
                />
              </div>
              <div className="phone-button phone-button-left" />
              <div className="phone-button phone-button-right" />
            </div>
          </div>
          <div className="modal-details">
            <span className="eyebrow">{isCertificate ? "Certificado & Qualificação" : item.category}</span>
            <h2 id="modal-title">{item.title}</h2>
            <div className="modal-badges">
              {isCertificate ? (
                <>
                  <span className="context-badge">{item.institution}</span>
                  <span className="context-badge">{item.hours}</span>
                </>
              ) : (
                <>
                  <span className={`status-badge ${statusClass}`}>{item.status}</span>
                  <span className="context-badge">{item.category}</span>
                </>
              )}
            </div>
            <p className="modal-summary">{isCertificate ? item.description : item.detail}</p>
            <div className="modal-stack">
              <h3>{isCertificate ? "Qualificação" : "Tecnologias & abordagem"}</h3>
              <div className="tag-list">
                {(isCertificate ? [item.badge] : item.tags).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
            </div>
            <div className="modal-actions"><ModalActions item={item} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
