import { Code2, ContactRound, Download } from "lucide-react";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">Hi, I’m {profile.firstName}.</h1>
      <p className="hero-title">{profile.title}</p>
      <details className="expandable-copy hero-summary">
        <summary>
          <span>{profile.summary}</span>
          <span className="read-more more">Read more</span>
          <span className="read-more less">Show less</span>
        </summary>
        <div className="expanded-copy">
          {profile.summaryDetails.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <strong>Tech stack:</strong> {profile.heroTechStack.join(", ")}.
          </p>
        </div>
      </details>
      <div className="hero-actions">
        {profile.resumePath && (
          <a
            className="button primary"
            href={profile.resumePath}
            download
            title="Download CV"
          >
            <Download aria-hidden="true" />
            Download CV
          </a>
        )}
        {profile.linkedIn && (
          <a
            className="button"
            href={profile.linkedIn}
            target="_blank"
            rel="noreferrer"
            title="Open LinkedIn profile"
          >
            <ContactRound aria-hidden="true" />
            LinkedIn
          </a>
        )}
        {profile.github && (
          <a
            className="button"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            title="Open GitHub profile"
          >
            <Code2 aria-hidden="true" />
            GitHub
          </a>
        )}
      </div>
    </section>
  );
}
