import useTyping from "../hooks/useTyping.js";

const typingLines = [
  "Curious by nature.",
  "Learning by building.",
  "Exploring what happens behind the code."
];

function Home() {
  const typed = useTyping(typingLines);

  return (
    <section id="home" className="hero">
      <p className="eyebrow">BIT student · KIST College, Nepal</p>
      <h1>
        Hey, I'm <span className="wavy">AlS</span>.
      </h1>
      <p className="tagline">Building my way through technology, one step at a time.</p>
      <p className="typing">{typed}<span className="cursor">|</span></p>
    </section>
  );
}

export default Home;
