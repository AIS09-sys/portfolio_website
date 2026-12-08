import { useEffect, useState } from "react";

// Types one line, deletes it, then types the next one
function useTyping(lines) {
  const [text, setText] = useState("");

  useEffect(() => {
    let line = 0;
    let count = 0;
    let deleting = false;
    let timer;

    function tick() {
      const full = lines[line];
      if (!deleting) {
        count++;
        setText(full.slice(0, count));
        if (count === full.length) {
          deleting = true;
          timer = setTimeout(tick, 1500);
          return;
        }
        timer = setTimeout(tick, 70);
      } else {
        count--;
        setText(full.slice(0, count));
        if (count === 0) {
          deleting = false;
          line = (line + 1) % lines.length;
        }
        timer = setTimeout(tick, 35);
      }
    }

    tick();
    return () => clearTimeout(timer);
  }, []);

  return text;
}

export default useTyping;