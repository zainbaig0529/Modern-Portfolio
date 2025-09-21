import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { hasIntersected } = useIntersectionObserver({ ref: sectionRef });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: InsertContact) => {
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('subject', data.subject);
      formData.append('message', data.message);
      formData.append('_replyto', data.email);
      formData.append('_subject', `Portfolio Contact: ${data.subject}`);
      
      const response = await fetch("https://formsubmit.co/zain.baig0529@gmail.com", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "Thank you for your message! I'll get back to you soon.",
          variant: "default",
        });
        form.reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 px-6 parallax"
      data-testid="contact-section"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold mb-4 reveal-text ${hasIntersected ? "revealed" : ""}`} data-testid="contact-title">
            Let's Connect
          </h2>
          <p className={`text-xl text-muted-foreground reveal-text ${hasIntersected ? "revealed" : ""}`} data-testid="contact-subtitle">
            Interested in discussing opportunities? I'd love to hear from you.
          </p>
          <p className={`text-sm text-muted-foreground/80 mt-2 reveal-text ${hasIntersected ? "revealed" : ""}`}>
            Messages are sent directly to my email - I typically respond within 24 hours.
          </p>
          <p className={`text-xs text-muted-foreground/60 mt-1 reveal-text ${hasIntersected ? "revealed" : ""}`}>
            Note: First-time setup requires email verification, then all future messages come through automatically.
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={`glassmorphic rounded-xl p-8 reveal-text ${hasIntersected ? "revealed" : ""}`}
          data-testid="contact-form"
        >
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Your Name"
                  {...form.register("name")}
                  className="bg-input border-border focus:ring-ring"
                  data-testid="input-name"
                />
                {form.formState.errors.name && (
                  <p className="text-sm text-destructive" data-testid="error-name">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  {...form.register("email")}
                  className="bg-input border-border focus:ring-ring"
                  data-testid="input-email"
                />
                {form.formState.errors.email && (
                  <p className="text-sm text-destructive" data-testid="error-email">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="Project Collaboration"
                {...form.register("subject")}
                className="bg-input border-border focus:ring-ring"
                data-testid="input-subject"
              />
              {form.formState.errors.subject && (
                <p className="text-sm text-destructive" data-testid="error-subject">
                  {form.formState.errors.subject.message}
                </p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Tell me about your project..."
                className="bg-input border-border focus:ring-ring h-32 resize-none"
                {...form.register("message")}
                data-testid="textarea-message"
              />
              {form.formState.errors.message && (
                <p className="text-sm text-destructive" data-testid="error-message">
                  {form.formState.errors.message.message}
                </p>
              )}
            </div>
            
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform font-medium"
              disabled={isSubmitting}
              data-testid="button-send-message"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </form>

        {/* Contact Links */}
        <div className={`flex justify-center space-x-6 mt-8 reveal-text ${hasIntersected ? "revealed" : ""}`} data-testid="contact-links">
          <Button
            variant="ghost"
            size="lg"
            asChild
            className="glassmorphic p-4 hover:scale-110 transition-transform"
            data-testid="link-email"
          >
            <a
              href="mailto:zain.baig0529@gmail.com"
              aria-label="Send email to Zain"
            >
              <Mail className="h-6 w-6" />
            </a>
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            asChild
            className="glassmorphic p-4 hover:scale-110 transition-transform"
            data-testid="link-github"
          >
            <a
              href="https://github.com/zainbaig0529"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Zain's GitHub profile"
            >
              <Github className="h-6 w-6" />
            </a>
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            asChild
            className="glassmorphic p-4 hover:scale-110 transition-transform"
            data-testid="link-linkedin"
          >
            <a
              href="https://linkedin.com/in/zain-baig"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Zain's LinkedIn profile"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
