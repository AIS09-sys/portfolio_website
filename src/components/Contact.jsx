import { useState } from "react";
import { Glass, Reveal, SectionTitle } from "./Shared.jsx";

// Messages from the form are sent to this email (through formsubmit.co)
const EMAIL = "mynameisalish1@gmail.com";

function Contact() {
  const [status, setStatus] = useState("idle"); // idle, sending, sent or error

  async function sendMessage(e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    // Hidden field only bots fill in
    if (data.get("_honey")) return;

    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          _subject: `Portfolio message from ${data.get("name")}`,
          _captcha: "false"
        })
      });
      const result = await response.json();

      if (response.ok && String(result.success) === "true") {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  }

  return (
    <section id="contact">
      <Reveal>
        <SectionTitle title="Contact" />
        <div className="stack">
          <Glass className="pad">
            <h3>Send me a message</h3>
            <form className="form" onSubmit={sendMessage}>
              <label>
                Your name
                <input type="text" name="name" required />
              </label>
              <label>
                Your email
                <input type="email" name="email" required />
              </label>
              <label>
                Message
                <textarea name="message" rows="5" required></textarea>
              </label>

              {/* spam trap: people never see this */}
              <input type="text" name="_honey" className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />

              <button type="submit" className="send" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send message"}
              </button>

              {status === "sent" && <p className="status ok">Thank you! Your message was sent.</p>}
              {status === "error" && <p className="status bad">Sorry, it didn't send. Please try again.</p>}
            </form>
          </Glass>

          <Glass className="pad">
            <h3>Find me around the web</h3>
            <div className="links">
              <a href="https://github.com/AIS09-sys" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/alish-neupane-b442581b2/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </Glass>
        </div>
      </Reveal>
    </section>
  );
}

export default Contact;