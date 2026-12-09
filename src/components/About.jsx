import { Glass, Reveal, SectionTitle } from "./Shared.jsx";

// Each step: [label, what it is]
const steps = [
  ["Right now", "Learning React, step by step"],
  ["In the future", "Becoming a Full Stack Developer"]
];

const beyond = [
  ["🎓", "BIT student at KIST College."],
  ["🔎", "Curious about how technology works behind the scenes."],
  ["🧩", "Enjoy understanding problems and figuring out solutions."],
  ["🌿", "Love spending time in nature."],
  ["🎵", "Enjoy listening to music."],
  ["✈️", "Enjoy traveling and exploring new places."]
];

function About() {
  return (
    <section id="about">
      <Reveal>
        <SectionTitle title="About me" />

        <div className="about-grid">
          <Glass className="pad">
            <h3 className="card-title">Who am I?</h3>
            <p className="hello">Hey! I'm <strong>ALISH</strong>.</p>
            <p>I'm a BIT student at KIST College, Nepal, curious about how technology works behind the scenes.</p>
            <p>Right now, I'm learning <strong>React</strong>. I'm still at the beginning, and this is where I'll keep track of what I learn and build.</p>
          </Glass>

          <Glass className="pad">
            <h3 className="card-title">The direction I'm taking</h3>
            <p>I want to understand how the whole system comes together.</p>
            <ol className="path">
              {steps.map(([stage, focus], i) => (
                <li key={stage} className={i === 0 ? "now" : ""}>
                  <span className="stage">{stage}</span>
                  <span className="focus">{focus}</span>
                </li>
              ))}
            </ol>
            <p className="small">One concept at a time. One project at a time.</p>
          </Glass>
        </div>

        <Glass className="pad beyond">
          <h3 className="card-title">Beyond the screen</h3>
          <ul className="about-list">
            {beyond.map(([emoji, text]) => (
              <li key={text}><span>{emoji}</span>{text}</li>
            ))}
          </ul>
        </Glass>
      </Reveal>
    </section>
  );
}

export default About;
