import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skills, projects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";

export default function Home() {
  const headshot = PlaceHolderImages.find(p => p.id === 'alex-doe-headshot');
  const featuredProjects = projects.slice(0, 2);

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto">
            <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:gap-12">
              <div className="flex flex-col gap-6 text-center lg:w-2/3 lg:text-left">
                <div className="flex flex-col gap-2">
                  <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl">
                    QA Automation Engineer
                  </h1>
                  <h2 className="text-lg text-muted-foreground">
                    Passionate about building robust and reliable software through comprehensive and efficient test automation.
                  </h2>
                </div>
                <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                  <Button asChild size="lg" className="transition-transform hover:scale-105">
                    <Link href="/projects">
                      View My Projects
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="transition-colors">
                    <Link href="/resume.pdf" target="_blank">
                      Download Resume
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex w-full justify-center lg:w-1/3">
                {headshot && (
                  <div className="relative h-64 w-64">
                    <Image
                      src={headshot.imageUrl}
                      alt={headshot.description}
                      data-ai-hint={headshot.imageHint}
                      fill
                      className="rounded-full object-cover"
                      priority
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16 sm:py-20">
          <h2 className="pb-6 pt-5 text-center text-3xl font-bold tracking-tight text-foreground">
            My Skills
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {skills.map((skill) => (
              <Card key={skill.name} className="flex flex-col items-center justify-center gap-3 p-4 text-center transition-all hover:border-primary/50 hover:bg-card/80">
                <skill.icon className="h-8 w-8 text-primary" />
                <h3 className="text-base font-bold">{skill.name}</h3>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-16 sm:py-20">
          <h2 className="pb-6 pt-5 text-center text-3xl font-bold tracking-tight text-foreground">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
