import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl">
          Contact Me
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Have a question or want to work together? Fill out the form below and I&apos;ll get back to you as soon as possible.
        </p>
      </div>
      <div className="mt-12">
        <ContactForm />
      </div>
    </div>
  );
}
