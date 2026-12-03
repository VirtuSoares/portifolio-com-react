export default function Trajectory({ items }) {
  return (
    <section className="section" id="trajetoria">
      <div className="container">
        <div className="section-heading">
          <div><span className="eyebrow">Experiência e aprendizado</span><h2>Trajetória</h2></div>
        </div>
        <div className="timeline">
          {items.map((item) => (
            <article className="timeline-item" key={item.title}>
              <div className="timeline-marker" />
              <div className="timeline-card">
                <span className="timeline-role">{item.role}</span>
                <h3>{item.title}</h3>
                {item.organization && <p>{item.organization}</p>}
                {item.detail && <p className="timeline-detail">{item.detail}</p>}
                {item.items && <ul className="timeline-list">{item.items.map((entry) => <li key={entry}>{entry}</li>)}</ul>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
