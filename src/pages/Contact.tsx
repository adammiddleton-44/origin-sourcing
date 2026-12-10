import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { SEO } from "@/components/SEO";
import { usePageSEO } from "@/hooks/usePageSEO";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { usePrerenderReady } from "@/hooks/usePrerenderReady";

const contactInfo = [{
  icon: Mail,
  label: "Email",
  value: "info@originsourcing.co.uk",
  href: "mailto:info@originsourcing.co.uk"
}, {
  icon: Phone,
  label: "Phone",
  value: "+44 (0) 7739 473671",
  href: "tel:+447739473671"
}, {
  icon: MapPin,
  label: "Location",
  value: "London, United Kingdom",
  href: null
}];
const Contact = () => {
  const {
    toast
  } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    consent: false,
    marketingConsent: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const seo = usePageSEO("/contact", {
    fallbackTitle: "Get in Touch",
    fallbackDescription: "Contact Origin Sourcing for expert packaging purchasing consultancy. Get a free consultation today."
  });
  usePrerenderReady(!seo.isLoading);
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.company.trim()) {
      newErrors.company = "Company is required";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters";
    }
    if (!formData.consent) {
      newErrors.consent = "You must agree to the Privacy Policy to submit this form";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      toast({
        title: "Please fix the errors",
        description: "Some required fields are missing or invalid.",
        variant: "destructive"
      });
      return;
    }
    setIsSubmitting(true);
    const {
      error
    } = await supabase.from('contact_submissions').insert({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      company: formData.company.trim(),
      message: formData.message.trim()
    });
    if (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }

    // Send email notification via secure Edge Function
    try {
      await supabase.functions.invoke('send-contact-email', {
        body: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || undefined,
          company: formData.company.trim(),
          message: formData.message.trim(),
          marketingConsent: formData.marketingConsent
        }
      });
    } catch (emailError) {
      // Email notification failed but submission was saved - don't show error to user
      console.error('Email notification error:', emailError);
    }
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours."
    });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };
  if (isSubmitted) {
    return <Layout>
        <section className="section-padding bg-gradient-to-br from-section-primary via-background to-section-accent min-h-[60vh] flex items-center relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          </div>
          
          <div className="container-narrow relative">
            <div className="max-w-lg mx-auto text-center animate-scale-in">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h1 className="text-3xl font-heading font-bold text-foreground mb-4">
                Thank You!
              </h1>
              <p className="text-muted-foreground mb-8">
                Your message has been received. We'll get back to you within 24 hours to discuss how we can help transform your packaging supply chain.
              </p>
              <Button onClick={() => {
              setIsSubmitted(false);
              setFormData({
                name: "",
                email: "",
                phone: "",
                company: "",
                message: "",
                consent: false,
                marketingConsent: false
              });
            }} variant="outline">
                Send Another Message
              </Button>
            </div>
          </div>
        </section>
      </Layout>;
  }
  return <Layout>
      <SEO title={seo.title} description={seo.description} canonical="/contact" ogImage={seo.ogImage} noindex={seo.noindex} />
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-section-primary via-background to-section-accent relative overflow-hidden py-[30px]">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container-narrow relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Get in <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Ready to transform your packaging supply chain? Let's start a conversation about how we can help your business.
            </p>
            <p className="text-muted-foreground mt-4">Want a quick number first? <a href="/price-check" className="text-primary hover:underline">Get a free price check on one packaging item</a>.</p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-background py-[30px]">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 animate-fade-up">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                Contact Information
              </h2>
              <div className="space-y-6 mb-8">
                {contactInfo.map(item => <div key={item.label} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center flex-shrink-0 group-hover:from-primary/25 group-hover:to-primary/10 transition-all">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{item.label}</div>
                      {item.href ? <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                          {item.value}
                        </a> : <span className="text-muted-foreground">{item.value}</span>}
                    </div>
                  </div>)}
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-section-primary to-section-accent border border-border/50 shadow-soft relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] to-accent/[0.03]" />
                <div className="relative">
                  <h3 className="font-heading font-bold text-foreground mb-2">
                    Prefer to Schedule Directly?
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Book a free 30-minute call to discuss your packaging needs.
                  </p>
                  <Button asChild variant="default" size="default" className="w-full">
                    <a href="https://app.apollo.io/#/meet/adam_middleton_851/30-min" target="_blank" rel="noopener noreferrer">
                      <Calendar className="w-4 h-4 mr-2" />
                      Book a Call
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 animate-fade-up" style={{
            animationDelay: "0.1s"
          }}>
              <div className="bg-card rounded-2xl border border-border/50 shadow-soft p-8 relative overflow-hidden">
                {/* Subtle gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.01] to-accent/[0.01]" />
                
                <div className="relative">
                  <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                    Send Us a Message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">
                          Name <span className="text-destructive">*</span>
                        </Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Smith" className={errors.name ? "border-destructive" : ""} />
                        {errors.name && <p className="text-destructive text-sm">{errors.name}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@company.co.uk" className={errors.email ? "border-destructive" : ""} />
                        {errors.email && <p className="text-destructive text-sm">{errors.email}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">
                          Phone <span className="text-destructive">*</span>
                        </Label>
                        <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+44 20 1234 5678" className={errors.phone ? "border-destructive" : ""} />
                        {errors.phone && <p className="text-destructive text-sm">{errors.phone}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">
                          Company <span className="text-destructive">*</span>
                        </Label>
                        <Input id="company" name="company" value={formData.company} onChange={handleChange} placeholder="Your Company Ltd" className={errors.company ? "border-destructive" : ""} />
                        {errors.company && <p className="text-destructive text-sm">{errors.company}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">
                        Message <span className="text-destructive">*</span>
                      </Label>
                      <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your packaging challenges and what you're looking to achieve..." rows={5} className={errors.message ? "border-destructive" : ""} />
                      {errors.message && <p className="text-destructive text-sm">{errors.message}</p>}
                      <p className="text-muted-foreground text-xs">
                        Minimum 20 characters
                      </p>
                    </div>

                    {/* GDPR Consent Checkbox */}
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="consent"
                          checked={formData.consent}
                          onCheckedChange={(checked) => {
                            setFormData(prev => ({ ...prev, consent: checked === true }));
                            if (errors.consent) {
                              setErrors(prev => ({ ...prev, consent: "" }));
                            }
                          }}
                          className={errors.consent ? "border-destructive" : ""}
                        />
                        <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer">
                          I agree to the{" "}
                          <Link to="/privacy" className="text-primary hover:underline" target="_blank">
                            Privacy Policy
                          </Link>{" "}
                          and consent to having my data processed to respond to my inquiry.{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                      </div>
                      {errors.consent && <p className="text-destructive text-sm">{errors.consent}</p>}
                    </div>

                    {/* Marketing Consent Checkbox */}
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="marketingConsent"
                        checked={formData.marketingConsent}
                        onCheckedChange={(checked) => {
                          setFormData(prev => ({ ...prev, marketingConsent: checked === true }));
                        }}
                      />
                <Label htmlFor="marketingConsent" className="text-sm leading-relaxed cursor-pointer">
                  I would like to receive marketing communications, industry insights, and updates from Origin Sourcing.
                </Label>
                    </div>

                    {/* Data Processing Notice */}
                    <p className="text-muted-foreground text-xs">
                      Your data is securely stored and will only be used to respond to your inquiry. 
                      Email notifications are sent via a secure third-party service. 
                      You can request deletion of your data at any time by contacting us.
                    </p>

                    <Button type="submit" variant="hero" size="lg" className="w-full md:w-auto" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Contact;