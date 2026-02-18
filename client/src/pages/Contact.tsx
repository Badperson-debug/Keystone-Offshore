import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { COMPANY } from "@/lib/constants";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    mutation.mutate(data);
  };

  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[40vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/sf-office.png" alt="Contact Us" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/60 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">Get in Touch</div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Contact Us</h1>
              <p className="text-lg text-white/60 max-w-xl">
                We'd love to hear from you. Reach out with questions, partnership inquiries, or career interests.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm mb-1">Headquarters</h4>
                      <p className="text-white/50 text-sm">{COMPANY.fullAddress}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm mb-1">Phone</h4>
                      <a href={`tel:${COMPANY.phoneRaw}`} className="text-white/50 text-sm hover:text-white transition-colors" data-testid="link-contact-phone">
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm mb-1">Email</h4>
                      <a href={`mailto:${COMPANY.email}`} className="text-white/50 text-sm hover:text-white transition-colors" data-testid="link-contact-email">
                        {COMPANY.email}
                      </a>
                      <br />
                      <a href={`mailto:${COMPANY.ceoEmail}`} className="text-white/50 text-sm hover:text-white transition-colors" data-testid="link-contact-ceo-email">
                        {COMPANY.ceoEmail}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm mb-1">Business Hours</h4>
                      <p className="text-white/50 text-sm">Monday - Friday: 8:00 AM - 6:00 PM PST</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <h3 className="text-white font-semibold mb-4">Global Offices</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {["San Francisco, CA", "Houston, TX", "Singapore", "Rotterdam, NL"].map((office) => (
                      <div key={office} className="bg-[#0f1d33] border border-white/5 rounded-md p-3">
                        <div className="text-white text-sm font-medium">{office}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-3">
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                {submitted ? (
                  <div className="bg-[#0f1d33] border border-white/5 rounded-md p-12 text-center">
                    <CheckCircle2 className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-white mb-3" data-testid="text-success-title">Thank You!</h3>
                    <p className="text-white/60 mb-6">
                      Your message has been received. Our team will get back to you within 1-2 business days.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white no-default-hover-elevate"
                      data-testid="button-send-another"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <div className="bg-[#0f1d33] border border-white/5 rounded-md p-8">
                    <h3 className="text-xl font-bold text-white mb-6">Send us a Message</h3>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/70 text-sm">Full Name *</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    placeholder="John Smith"
                                    className="bg-[#0a1628] border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50"
                                    data-testid="input-name"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/70 text-sm">Email *</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    type="email"
                                    placeholder="john@company.com"
                                    className="bg-[#0a1628] border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50"
                                    data-testid="input-email"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="company"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/70 text-sm">Company</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    value={field.value || ""}
                                    placeholder="Company Name"
                                    className="bg-[#0a1628] border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50"
                                    data-testid="input-company"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/70 text-sm">Phone</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    value={field.value || ""}
                                    placeholder="+1 (555) 123-4567"
                                    className="bg-[#0a1628] border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50"
                                    data-testid="input-phone"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70 text-sm">Subject *</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-[#0a1628] border-white/10 text-white" data-testid="select-subject">
                                    <SelectValue placeholder="Select a subject" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-[#0f1d33] border-white/10">
                                  <SelectItem value="general" className="text-white">General Inquiry</SelectItem>
                                  <SelectItem value="partnership" className="text-white">Partnership Opportunity</SelectItem>
                                  <SelectItem value="investor" className="text-white">Investor Relations</SelectItem>
                                  <SelectItem value="careers" className="text-white">Career Inquiry</SelectItem>
                                  <SelectItem value="media" className="text-white">Media / Press</SelectItem>
                                  <SelectItem value="technical" className="text-white">Technical Inquiry</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70 text-sm">Message *</FormLabel>
                              <FormControl>
                                <Textarea
                                  {...field}
                                  rows={5}
                                  placeholder="How can we help you?"
                                  className="bg-[#0a1628] border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 resize-none"
                                  data-testid="textarea-message"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          disabled={mutation.isPending}
                          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white no-default-hover-elevate"
                          data-testid="button-submit-contact"
                        >
                          {mutation.isPending ? (
                            "Sending..."
                          ) : (
                            <>
                              Send Message
                              <Send className="w-4 h-4 ml-2" />
                            </>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
