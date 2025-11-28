import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Download, Github, Linkedin } from 'lucide-react';

export default function AboutPage() {
  const headshot = PlaceHolderImages.find(p => p.id === 'alex-doe-headshot');

  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="order-last md:order-first">
          <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl">
            About Me
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            I&apos;m John Doe, a detail-oriented QA Automation Engineer dedicated to enhancing software quality and reliability.
          </p>
          <p className="mt-4 text-muted-foreground">
            With a solid foundation in software testing principles and a passion for coding, I specialize in creating robust automated testing frameworks. My experience spans across various technologies including Selenium, Cypress, and Playwright, and I am proficient in languages like Java and JavaScript.
          </p>
          <p className="mt-4 text-muted-foreground">
            My goal is to catch bugs before they reach production, ensure seamless user experiences, and contribute to a culture of quality within development teams. I thrive on solving complex problems and continuously learning new technologies to stay at the forefront of the QA field.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild>
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/resume.pdf" target="_blank">
                <Download className="mr-2 h-4 w-4" />
                My Resume
              </Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
            {headshot && (
              <div className="relative h-80 w-80">
                <Image
                  src={headshot.imageUrl}
                  alt={headshot.description}
                  data-ai-hint={headshot.imageHint}
                  fill
                  className="rounded-xl object-cover shadow-lg"
                />
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
