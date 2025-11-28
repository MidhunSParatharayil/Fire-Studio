import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github } from "lucide-react";
import type { Project } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const projectImage = PlaceHolderImages.find(p => p.id === project.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:border-primary/50 hover:bg-card/80">
      <CardHeader>
        {projectImage && (
          <div className="relative aspect-video w-full">
            <Image
              src={projectImage.imageUrl}
              alt={projectImage.description}
              data-ai-hint={projectImage.imageHint}
              fill
              className="rounded-lg object-cover"
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="flex-grow">
        <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
        <CardDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex gap-2">
          {project.projectUrl && (
            <Button variant="link" asChild className="p-0">
              <Link href={project.projectUrl}>
                View Case Study
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
        <Button variant="ghost" size="icon" asChild>
          <a href={project.githubUrl} target="_blank" aria-label="View on GitHub">
            <Github className="h-5 w-5" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
