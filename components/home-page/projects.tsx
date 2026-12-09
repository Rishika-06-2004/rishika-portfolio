import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects, type Project } from "@/lib/portfolio-data";
import { ExternalLink, Github } from "lucide-react";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col transition-transform duration-300 hover:scale-[1.02]">
      <CardHeader>
        <p className="text-xs font-semibold tracking-wide text-pink-800 uppercase dark:text-pink-400">
          {project.category}
        </p>
        <CardTitle className="text-lg leading-snug text-pink-800 dark:text-pink-300">
          {project.title}
        </CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex grow flex-col gap-4">
        <ul className="list-disc space-y-1.5 pl-5 text-sm">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-pink-800 dark:bg-green-900 dark:text-pink-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>

      {(project.githubUrl || project.liveUrl) && (
        <CardFooter className="flex flex-wrap gap-2 [.border-t]:pt-4">
          {project.githubUrl && (
            <Button asChild variant="outline" size="sm">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Github />
                GitHub
              </a>
            </Button>
          )}
          {project.liveUrl && (
            <Button asChild variant="outline" size="sm">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <ExternalLink />
                Live Site
              </a>
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto w-full max-w-6xl scroll-mt-20">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold">My Projects</h2>
        <p className="mt-2 text-muted-foreground">
          Projects from my CV — Generative AI, machine learning, distributed
          systems and full-stack web applications.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
