import { Glass, Reveal, SectionTitle } from "./Shared.jsx";

// [name shown, skillicons id]
const groups = [
  {
    title: "Things I'm learning and working with",
    items: [["Python", "py"], ["JavaScript", "js"], ["React", "react"], ["HTML", "html"], ["CSS", "css"]]
  },
  {
    title: "Tools I use",
    items: [["Git", "git"], ["GitHub", "github"], ["VS Code", "vscode"]]
  }
];

function Skills({ theme }) {
  return (
    <section id="skills">
      <Reveal>
        <SectionTitle title="Skills" />
        <div className="stack two">
          {groups.map((group) => (
            <Glass key={group.title} className="pad">
              <h3>{group.title}</h3>
              <div className="chips list">
                {group.items.map(([name, icon]) => (
                  <span className="chip" key={icon}>
                    <img src={`https://skillicons.dev/icons?i=${icon}&theme=${theme}`} alt="" width="26" height="26" />
                    {name}
                  </span>
                ))}
              </div>
            </Glass>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Skills;