import { Code2, ContactRound, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const hasLinks =
    profile.email || profile.linkedIn || profile.github || profile.resumePath;
  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
    >
      <SectionHeading
        label="Contact"
        title="Let’s build something together."
        subtitle="I’m open to new opportunities and would love to hear from you."
      />
      {hasLinks ? (
        <div className="contact-links">
          {profile.email && (
            <a href={profile.email} title="Send email">
              <Mail aria-hidden="true" />
              Email
            </a>
          )}
          {profile.linkedIn && (
            <a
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
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              title="Open GitHub profile"
            >
              <Code2 aria-hidden="true" />
              GitHub
            </a>
          )}
          {profile.resumePath && (
            <a href={profile.resumePath} download title="Download resume">
              <Download aria-hidden="true" />
              Resume
            </a>
          )}
        </div>
      ) : (
        <p className="muted contact-placeholder">
          Contact links will appear here once profile details are configured.
        </p>
      )}
    </section>
  );
}
