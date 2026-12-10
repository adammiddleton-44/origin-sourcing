import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { usePrerenderReady } from "@/hooks/usePrerenderReady";

const Privacy = () => {
  usePrerenderReady(true);
  return (
    <Layout>
      <SEO 
        title="Privacy Policy | Origin Sourcing" 
        description="Learn how Origin Sourcing collects, uses, and protects your personal data in accordance with GDPR and UK data protection laws."
        canonical="/privacy"
      />
      
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-section-primary via-background to-section-accent relative overflow-hidden py-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container-narrow relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Privacy <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Policy</span>
            </h1>
            <p className="text-muted-foreground">
              Last updated: 10 December 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background py-12">
        <div className="container-narrow">
          <div className="max-w-3xl mx-auto prose prose-lg prose-slate dark:prose-invert">
            
            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">1. Introduction</h2>
            <p className="text-muted-foreground mb-4">
              Origin Sourcing Limited ("Origin Sourcing", "we", "our", "us") is responsible for the personal data described in this policy. This policy explains what we collect when you visit our website or use our services, why, who we share it with and how long we keep it.
            </p>
            <p className="text-muted-foreground mb-4">
              We comply with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
            </p>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">2. Information We Collect</h2>
            <p className="text-muted-foreground mb-4">We may collect the following types of information:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li><strong>Contact form:</strong> your name, email address, company, phone number (optional) and your message.</li>
              <li><strong>Price check requests:</strong> your name, work email, company and phone number (optional); details of the packaging item (type, size, yearly volume, print colours, material, print coverage, deliveries and your current price); optional business details (number of sites and total packaging spend); and any photo, artwork or invoice you email us about it. Invoices can include supplier names, prices and delivery addresses, so please cover anything you'd rather not share.</li>
              <li><strong>Newsletter:</strong> your email address, if you sign up on our blog or tick the marketing box on our contact form.</li>
              <li><strong>Booking a call:</strong> the details you enter when you book a call through our scheduling link.</li>
              <li><strong>Technical data:</strong> your IP address and browser details, used to keep our website secure and prevent spam.</li>
              <li><strong>Cookies:</strong> see section 8.</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">3. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">We use the information we collect to:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Reply to your enquiry and provide the services you ask for</li>
              <li>Prepare your price check, including asking suppliers to quote like for like</li>
              <li>Contact you about your enquiry or price check</li>
              <li>Send you our newsletter and marketing emails, only if you have opted in</li>
              <li>Keep our website secure and prevent fraud and spam</li>
              <li>Meet our legal obligations</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">4. Legal Basis for Processing</h2>
            <p className="text-muted-foreground mb-4">Under UK GDPR, we process your data based on:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li><strong>Steps at your request and legitimate interests:</strong> when you send us a contact form or price check request, we use your details to reply, prepare your price check and follow up about it.</li>
              <li><strong>Consent:</strong> for our newsletter and marketing emails. You can withdraw consent at any time with the unsubscribe link in any email, or by contacting us.</li>
              <li><strong>Legitimate interests:</strong> to keep our website secure and improve our services.</li>
              <li><strong>Legal obligation:</strong> where the law requires it.</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">5. Who We Share Your Information With</h2>
            <p className="text-muted-foreground mb-4">
              We never sell your data.
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li><strong>Packaging suppliers:</strong> to get you a price, we share the packaging specification (item, size, volumes, print and material). We don't share your name or contact details with suppliers unless you agree.</li>
              <li><strong>Service providers who process data on our behalf:</strong>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4 ml-6">
                  <li><strong>Supabase:</strong> stores form submissions and runs our website's forms</li>
                  <li><strong>Web3Forms:</strong> sends us an email when you submit a form</li>
                  <li><strong>Klaviyo:</strong> sends our newsletter and marketing emails, only if you have opted in</li>
                  <li><strong>Netlify:</strong> hosts our website</li>
                  <li><strong>Google Analytics:</strong> measures how our website is used, only if you accept cookies</li>
                  <li><strong>Apollo.io:</strong> identifies which companies visit our website, only if you accept cookies</li>
                  <li><strong>Business software:</strong> the tools we use for email, documents, customer records and booking calls</li>
                </ul>
              </li>
            </ul>
            <p className="text-muted-foreground mb-4">
              These providers must protect your data in line with data protection law.
            </p>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">6. Data Retention</h2>
            <p className="text-muted-foreground mb-4">
              We keep your personal data only for as long as we need it:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li><strong>Contact form and price check requests:</strong> up to 3 years after our last contact with you, or until you ask us to delete them.</li>
              <li><strong>Photos, artwork and invoices you send us:</strong> up to 12 months, then deleted.</li>
              <li><strong>Newsletter subscriptions:</strong> until you unsubscribe.</li>
              <li><strong>Technical data:</strong> up to 12 months.</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">7. Your Rights</h2>
            <p className="text-muted-foreground mb-4">Under UK GDPR, you have the following rights:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li><strong>Right of Access:</strong> Request a copy of your personal data.</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate data.</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your personal data.</li>
              <li><strong>Right to Restrict Processing:</strong> Request limitation of data processing.</li>
              <li><strong>Right to Data Portability:</strong> Request transfer of your data to another service.</li>
              <li><strong>Right to Object:</strong> Object to processing based on legitimate interests.</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw your consent at any time.</li>
            </ul>
            <p className="text-muted-foreground mb-4">
              To exercise any of these rights, please contact us at{" "}
              <a href="mailto:info@originsourcing.co.uk" className="text-primary hover:underline">
                info@originsourcing.co.uk
              </a>.
            </p>
            <p className="text-muted-foreground mb-4">
              You can unsubscribe from marketing emails at any time with the link in any email.
            </p>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">8. Cookie Policy</h2>
            <p className="text-muted-foreground mb-4">
              We only use analytics cookies if you click Accept on our cookie banner. Google Analytics helps us understand how visitors use this website, and the Apollo website tracker helps us see which companies visit. If you click Decline, or make no choice, neither is loaded. You can change your choice at any time with the Cookie settings link at the bottom of every page. Cookies already set stay in your browser until they expire, or until you clear them.
            </p>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">9. Data Security</h2>
            <p className="text-muted-foreground mb-4">
              We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. This includes encryption of data in transit and at rest.
            </p>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">10. International Transfers</h2>
            <p className="text-muted-foreground mb-4">
              Your data may be transferred to and processed in countries outside the UK. Where this occurs, we ensure appropriate safeguards are in place to protect your data in accordance with UK GDPR requirements.
            </p>
            <p className="text-muted-foreground mb-4">
              Some of our service providers store data outside the UK, for example in the EU or the United States.
            </p>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">11. Changes to This Policy</h2>
            <p className="text-muted-foreground mb-4">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>

            <h2 className="text-2xl font-heading font-bold text-foreground mt-8 mb-4">12. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <ul className="list-none text-muted-foreground space-y-2 mb-4">
              <li><strong>Email:</strong> <a href="mailto:info@originsourcing.co.uk" className="text-primary hover:underline">info@originsourcing.co.uk</a></li>
              <li><strong>Address:</strong> London, United Kingdom</li>
            </ul>
            <p className="text-muted-foreground mb-4">
              You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) if you believe your data protection rights have been violated.
            </p>

            <div className="mt-12 pt-8 border-t border-border">
              <Link to="/contact" className="text-primary hover:underline font-medium">
                ← Back to Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
