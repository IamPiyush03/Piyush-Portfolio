"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Linkedin, Github, FileText, Send } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useToast } from "@/hooks/use-toast"
import { PROFILE } from "@/lib/portfolio-data"

const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactValues = z.infer<typeof ContactSchema>

export default function ContactPage() {
  const { toast } = useToast()
  const form = useForm<ContactValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
    mode: "onTouched",
  })

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(values: ContactValues) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.error || "Failed to send message")
      }
      toast({ title: "Message sent!", description: "Thanks! I will get back to you soon." })
      form.reset()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Please try again later."
      toast({
        title: "Something went wrong",
        description: message,
        variant: "destructive",
      })
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <div className="text-center mb-12">
        <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-vibrant-orange mb-4">
          GET IN TOUCH
        </h1>
        <div className="w-24 h-1.5 bg-vibrant-orange border border-border mx-auto mb-5" />
        <p className="font-mono text-base sm:text-lg text-ink-muted max-w-2xl mx-auto">
          Ready to collaborate on your next project or role? Let&apos;s build something great together.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Contact Information */}
        <Card className="bg-surface border-2 border-border shadow-[6px_6px_0px_var(--shadow-ink)] rounded-none">
          <CardHeader>
            <CardTitle className="font-pixel text-lg text-dark-green mb-1">
              CONTACT INFO
            </CardTitle>
            <CardDescription className="font-mono text-sm text-ink-muted">
              Reach out directly through any of these channels
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-vibrant-orange border-2 border-border flex items-center justify-center shadow-[3px_3px_0px_var(--shadow-ink)] shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-pixel text-xs text-dark-green mb-1">EMAIL</h3>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-sm text-bright-blue hover:underline break-all"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-bright-blue border-2 border-border flex items-center justify-center shadow-[3px_3px_0px_var(--shadow-ink)] shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-pixel text-xs text-dark-green mb-1">PHONE</h3>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="font-mono text-sm text-bright-blue hover:underline"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-lime-green border-2 border-border flex items-center justify-center shadow-[3px_3px_0px_var(--shadow-ink)] shrink-0">
                <MapPin className="w-5 h-5 text-[#1e3a0f]" />
              </div>
              <div>
                <h3 className="font-pixel text-xs text-dark-green mb-1">LOCATION</h3>
                <p className="font-mono text-sm text-dark-green">{PROFILE.location}</p>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-border/20">
              <h3 className="font-pixel text-xs text-dark-green mb-3">SOCIAL &amp; RESUME</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-button-secondary gap-2"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-button gap-2"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-button-primary gap-2"
                >
                  <FileText size={15} />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Form */}
        <Card className="bg-surface border-2 border-border shadow-[6px_6px_0px_var(--shadow-ink)] rounded-none">
          <CardHeader>
            <CardTitle className="font-pixel text-lg text-dark-green mb-1">
              SEND MESSAGE
            </CardTitle>
            <CardDescription className="font-mono text-sm text-ink-muted">
              Drop a message and I&apos;ll reply as soon as possible
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-pixel text-[11px] text-dark-green">
                        NAME
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your name"
                          className="border-2 border-border bg-surface-alt font-mono rounded-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="font-mono text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-pixel text-[11px] text-dark-green">
                        EMAIL
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="you@example.com"
                          className="border-2 border-border bg-surface-alt font-mono rounded-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="font-mono text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-pixel text-[11px] text-dark-green">
                        SUBJECT
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Project inquiry / Hiring / Collaboration"
                          className="border-2 border-border bg-surface-alt font-mono rounded-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="font-mono text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-pixel text-[11px] text-dark-green">
                        MESSAGE
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          rows={5}
                          placeholder="Tell me about your project or opportunity..."
                          className="border-2 border-border bg-surface-alt font-mono rounded-none resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="font-mono text-xs" />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="pixel-button-primary w-full gap-2 py-3 disabled:opacity-60"
                >
                  <Send size={15} />
                  <span>{isSubmitting ? "SENDING..." : "SEND MESSAGE"}</span>
                </button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
