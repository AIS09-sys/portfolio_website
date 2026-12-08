import { useEffect, useRef, useState } from "react";

// A glass card with a soft light that follows the mouse
export function Glass({ children, className = "" }) {
  function move(e) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  }

  return <div className={`glass ${className}`} onMouseMove={move}>{children}</div>;
}

// Fades a block in when it scrolls into view
export function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${shown ? "shown" : ""} ${className}`}>{children}</div>;
}

// Heading at the top of each section
export function SectionTitle({ title }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
    </div>
  );
}

// Quote at the bottom of the page
export function Footer() {
  return (
    <footer>
      <p className="quote">"The interesting part isn't knowing everything. It's being curious enough to keep learning."</p>
      <p className="sign">Designed around curiosity. Built through learning. — AIS</p>
    </footer>
  );
}