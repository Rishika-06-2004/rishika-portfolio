import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const contactLinks = [
  {
    label: "LinkedIn",
    handle: "rishika-bhowmick",
    href: "https://www.linkedin.com/in/rishika-bhowmick-2403b529a/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    handle: "Rishika-06-2004",
    href: "https://github.com/Rishika-06-2004",
    icon: Github,
  },
  {
    label: "Email",
    handle: "rishikabhowmick06@gmail.com",
    href: "mailto:rishikabhowmick06@gmail.com",
    icon: Mail,
  },
];

export default function FooterSection() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,#1a0b33,#0b1026_45%,#070a1c)] px-5 py-14 text-white"
    >
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-4xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">
          Get in{" "}
          <span className="bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Touch
          </span>
        </h2>
        <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-400">
          Open to collaborations, freelance work and opportunities in software
          development. Let&apos;s build something together.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          {contactLinks.map(({ label, handle, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex w-full max-w-xs items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left transition-colors hover:border-pink-400/50 hover:bg-white/10 sm:w-auto"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-purple-500 to-pink-500">
                <Icon className="h-5 w-5 text-white" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-white">
                  {label}
                </span>
                <span className="block truncate text-xs text-slate-400">
                  {handle}
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-pink-400" />
            </a>
          ))}
        </div>

        <p className="mt-10 text-sm text-slate-500">
          © {new Date().getFullYear()} Rishika Bhowmick · Built with Next.js &
          Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
