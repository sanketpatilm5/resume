import { useState, type FormEvent } from "react";
import { EMAIL, contactServices, socials } from "../data/content";
import { Reveal } from "./Reveal";
import { TextReveal } from "./TextReveal";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(contactServices[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      "",
      message || "(No message)",
    ].join("\n");

    const mailto = `${EMAIL}?subject=${encodeURIComponent(
      `Portfolio inquiry — ${service}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
  };

  return (
    <section className="page-hero contact">
      <Reveal>
        <p className="section-label">// Contact me</p>
        <TextReveal
          text="Feel free to send me a message, I will get back to you as soon as possible."
          as="h1"
          className="page-title"
        />
      </Reveal>

      <div className="contact-layout">
        <Reveal delay={0.08}>
          <form className="contact-form" onSubmit={onSubmit}>
            <label className="field">
              <span>Name*</span>
              <input
                type="text"
                name="name"
                required
                placeholder="John doe"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="field">
              <span>Email*</span>
              <input
                type="email"
                name="email"
                required
                placeholder="john@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="field">
              <span>Service*</span>
              <div className="select-wrap">
                <select
                  name="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {contactServices.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </label>

            <label className="field">
              <span>Message</span>
              <textarea
                name="message"
                rows={5}
                placeholder="Enter your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <button className="contact-submit" type="submit">
              <span className="contact-submit-label">
                {sent ? "Opening mail…" : "Submit"}
              </span>
              <span className="contact-submit-hint">I'll reach you soon</span>
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.16} className="contact-aside">
          <div className="contact-portrait">
            <div className="contact-portrait-mark" aria-hidden="true">
              SP
            </div>
            <div className="contact-available">
              <span className="status-dot" aria-hidden="true" />
              Available
            </div>
          </div>
          <div className="contact-aside-meta">
            <p className="contact-aside-name">Sanket Patil</p>
            <p className="contact-aside-role">Full-Stack + Applied AI Engineer</p>
            <div className="contact-aside-socials">
              {socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
