import { Glass, Reveal, SectionTitle } from "./Shared.jsx";

// Add your real projects here. Example of one project:
// { title: "My Project", description: "One short line about it.", tech: ["React", "CSS"], link: "https://github.com/AIS09-sys/my-project" }
const projects = [];

function Projects() {
  return (
    <section id="projects">
      <Reveal>
        <SectionTitle title="Projects" />

        {projects.length === 0 ? (
          <Glass className="pad">
            <p className="lead">Projects will appear here as I build them.</p>
            <p className="small">This profile is where I'll share what I build.</p>
          </Glass>
        ) : (
          <div className="project-grid">
            {projects.map((project) => (
              <Glass key={project.title} className="pad project">
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="chips">
                  {project.tech.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" className="project-link">View on GitHub ↗</a>
                )}
              </Glass>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}

export default Projects;