import { ExternalLink } from "lucide-react";
import { socialLinks } from "../data/portfolioData.js";

export default function Contact({ profile }) {
  return (
    <section className="section contact-section" id="contato">
      <div className="container contact-card">
        <div>
          <span className="eyebrow">Vamos conversar</span>
          <h2>Contato</h2>
          <p>{profile.contact}</p>
        </div>
        <div className="contact-links">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
              {link.label}<ExternalLink size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
