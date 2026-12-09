import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: profile.githubUrl,
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: profile.linkedinUrl,
    icon: Linkedin,
  },
  {
    label: "Email",
    href: profile.emailHref,
    icon: Mail,
  },
];

export default function Hero() {
  return (
    <div id="home" className="px-5 py-10 text-center">
      <h1 className="text-5xl font-bold dark:text-5xl dark:text-black">
        WELCOME TO MY PAGE !!
      </h1>
      <h2 className="mt-4 text-3xl">
        My name is{" "}
        <b className="text-4xl text-red-800 dark:text-orange-300">
          {profile.name}
        </b>
      </h2>
      <p className="mt-3 text-xl font-semibold">{profile.role}</p>
      <p className="mt-4 mx-auto flex max-w-2xl items-start justify-center gap-1.5 text-base">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span>{profile.location}</span>
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed">
        {profile.academicProfile}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <Button
            key={label}
            asChild
            variant="outline"
            className="bg-pink-200 dark:bg-blue-300 dark:hover:bg-blue-400"
          >
            <a href={href} target="_blank" rel="noreferrer noopener">
              <Icon />
              {label}
            </a>
          </Button>
        ))}
        <Button
          asChild
          className="bg-pink-200 text-cyan-800 hover:bg-pink-300 dark:bg-blue-300 dark:text-black dark:hover:bg-blue-400"
        >
          <a href="#projects">View Projects</a>
        </Button>
      </div>
    </div>
  );
}
