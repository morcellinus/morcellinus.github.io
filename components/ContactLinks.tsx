import { socialLinks } from "@/lib/profile";

export function ContactLinks() {
  return (
    <section className="social" aria-label="Contact and profiles">
      <div className="contact-icons">
        {socialLinks.map(({ label, href, icon }) => (
          <a key={label} href={href} title={label} aria-label={label}>
            <i aria-hidden="true" className={icon} />
          </a>
        ))}
      </div>
      <p>Email is the best way to reach me.</p>
    </section>
  );
}
