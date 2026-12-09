import { profile } from "@/lib/portfolio-data";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const contactLinks = [
  {
    label: profile.email,
    href: profile.emailHref,
    icon: Mail,
    external: false,
  },
  {
    label: profile.phoneDisplay,
    href: profile.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    label: profile.githubLabel,
    href: profile.githubUrl,
    icon: Github,
    external: true,
  },
  {
    label: profile.linkedinLabel,
    href: profile.linkedinUrl,
    icon: Linkedin,
    external: true,
  },
];

export default function FooterSection() {
  return (
    <footer
      id="contact"
      className="px-5 py-10 text-center bg-gray-400 text-white dark:bg-gray-800 dark:text-yellow-200"
    >
      <h2 className="text-3xl font-semibold text-green-600 dark:text-cyan-300">
        Contact
      </h2>
      <p className="mt-3 flex items-start justify-center gap-1.5 text-base">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span>{profile.location}</span>
      </p>
      <ul className="mt-4 flex flex-col items-center gap-2">
        {contactLinks.map(({ label, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external
                ? { target: "_blank", rel: "noreferrer noopener" }
                : {})}
              className="inline-flex items-center gap-2 text-lg font-medium text-red-950 underline-offset-4 hover:underline dark:text-yellow-200"
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">
        <span className="font-semibold">Languages: </span>
        {profile.languages
          .map((language) => `${language.name} (${language.level})`)
          .join(", ")}
      </p>
    </footer>
  );
}
