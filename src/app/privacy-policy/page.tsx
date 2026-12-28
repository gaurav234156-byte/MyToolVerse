import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MyToolVerse handles files, contact messages, analytics and advertising." ,
};

const sections = [
  { title: "Files you process", body: "Tools designed for local processing handle selected files in your browser. Those files are not uploaded by the tool. Some future or third-party powered features may require sending data to a service; each such feature must explain that before use. Do not upload confidential or sensitive files unless you understand the processing described on that tool page." },
  { title: "Contact form", body: "If you contact us, we process the name, email address and message you submit to respond to your request. When configured, contact messages are delivered through Resend to our support inbox. We do not display a success message unless the delivery provider accepts the submission." },
  { title: "Analytics", body: "If Google Analytics is configured on this deployment, it may collect usage information such as page views, approximate location, device and browser information, and interactions. Analytics may be subject to consent requirements depending on your location. You can use browser privacy controls and applicable consent choices to manage optional tracking." },
  { title: "Advertising and cookies", body: "If Google AdSense is enabled, Google and its partners may use cookies or similar technologies to serve, measure and personalize advertisements, subject to your settings, applicable consent requirements and Google's policies. Advertising is not loaded when the publisher configuration is absent. Browser storage may also be used for essential preferences such as theme settings." },
  { title: "Third-party services", body: "Depending on the features enabled, this website may use hosting, analytics, advertising and email-delivery providers. Those providers process information under their own terms and privacy policies. We do not sell personal data." },
  { title: "Your choices and contact", body: "You can disable cookies through your browser settings, use available consent controls where presented, or contact support@mytoolverse.com with privacy questions. Disabling some technologies may affect optional features." },
  { title: "Changes to this policy", body: "We may update this policy when site features or legal requirements change. The updated version will be published on this page." },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="container max-w-2xl py-16">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: December 24, 2026</p>
      <div className="mt-10 flex flex-col gap-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-lg font-semibold">{section.title}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
