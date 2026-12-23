import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";
import ContactForm from "../../components/ContactForm";
import { site } from "../../data/site";

export const metadata = { title: "Contact | Sachi Gupta" };

export default function Contact() {
  return (
    <>
      <main>
        <PageHeader label="Contact" title="Let's talk." intro="Questions, ideas or opportunities, I would like to hear them." />
        <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 lg:grid-cols-12 lg:px-10">
          <ul className="space-y-4 text-lg lg:col-span-4">
            <li><a href={`mailto:${site.email}`} className="border-b border-ink pb-1 hover:border-dusk hover:text-dusk">Email</a></li>
            <li><a href={site.linkedin} className="border-b border-ink pb-1 hover:border-dusk hover:text-dusk">LinkedIn</a></li>
            <li><a href={site.github} className="border-b border-ink pb-1 hover:border-dusk hover:text-dusk">GitHub</a></li>
          </ul>
          <div className="lg:col-span-8"><ContactForm /></div>
        </div>
      </main>
      <Footer />
    </>
  );
}