export default function Skills({ skills }) {
  return (
    <section className="section" id="habilidades">
      <div className="container">
        <div className="section-heading">
          <div><span className="eyebrow">Competências técnicas</span><h2>Habilidades</h2></div>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.name}>
              <div className="skill-header"><h3>{skill.name}</h3><strong>{skill.level}%</strong></div>
              <p>{skill.description}</p>
              <div
                className="progress"
                role="progressbar"
                aria-label={skill.name}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={skill.level}
              >
                <span style={{ "--progress": `${skill.level}%` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
