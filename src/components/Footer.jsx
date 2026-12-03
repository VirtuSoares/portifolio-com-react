import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-content">
        <p>© {new Date().getFullYear()} Victor Soares</p>
        <a href="#topo">Voltar ao topo <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
