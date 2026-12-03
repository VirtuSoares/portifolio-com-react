import { useState } from "react";

function createFallbackImage(fileName, initials = "") {
  const safeName = String(fileName).replace(/[&<>"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  })[character]);
  const icon = initials
    ? `<text x="50%" y="42%" fill="#f4f4f5" font-size="58" font-family="Arial" font-weight="700" text-anchor="middle">${initials}</text>`
    : `<rect x="202" y="70" width="96" height="96" rx="24" fill="#8b5cf6" fill-opacity=".28" stroke="#a855f7" stroke-width="4"/><path d="M226 142h48M250 118v48" stroke="#f4f4f5" stroke-width="8" stroke-linecap="round"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="300" viewBox="0 0 500 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#241052"/><stop offset=".55" stop-color="#121218"/><stop offset="1" stop-color="#09090b"/></linearGradient></defs><rect width="500" height="300" rx="18" fill="url(#g)"/>${icon}<text x="250" y="220" fill="#d4d4d8" font-size="15" font-family="Arial" font-weight="700" text-anchor="middle">Salvar print em:</text><text x="250" y="248" fill="#a1a1aa" font-size="13" font-family="Arial" text-anchor="middle">${safeName}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export default function ImageWithFallback({ src, alt, initials = "", ...props }) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      {...props}
      src={failed ? createFallbackImage(src, initials) : src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}
