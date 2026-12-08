
import { useEffect, useState } from "react";
import "./Loader.css";

function Loader({ seconds = 3, onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = seconds * 1000;
    const start = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const value = Math.min((elapsed / duration) * 100, 100);

      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);
        onDone?.();
      }
    }, 30);

    return () => clearInterval(timer);
  }, [seconds, onDone]);

  return (
    <div className="loader-page">
      <div className="loader-content">

        <div className="spiral">
          <div className="spiral-ring ring-one"></div>
          <div className="spiral-ring ring-two"></div>
          <div className="spiral-ring ring-three"></div>
          <div className="spiral-center"></div>
        </div>

        <h2 className="loader-name">Alish<span>.</span></h2>

        <p className="loader-message">
          {progress < 100 ? "Putting things together..." : "Ready to explore."}
        </p>

        <div className="progress-area">
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="progress-info">
            <span>LOADING PORTFOLIO</span>
            <span>{Math.floor(progress)}%</span>
          </div>
        </div>

      </div>

      <div className="loader-bottom">
        <span>DESIGNED & BUILT BY ALISH NEUPANE</span>
        <span>PLEASE WAIT A MOMENT</span>
      </div>
    </div>
  );
}

export default Loader;
