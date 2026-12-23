import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export const metadata = { title: "Resume | Sachi Gupta" };

export default function Resume() {
  return (
    <>
      <main>
        <PageHeader label="Resume" title="The short version." intro="Preview it here or download the PDF." />
        <div className="mx-auto max-w-5xl px-6 pb-24 lg:px-10">
          <a href="/resume.pdf" download className="inline-block border border-ink px-7 py-3 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-ink hover:text-ivory">
            Download PDF
          </a>
          <object data="/resume.pdf" type="application/pdf" className="mt-10 h-[80vh] w-full border border-sand">
            <p className="p-6 text-ink/70">The preview could not load. Use the download button above.</p>
          </object>
        </div>
      </main>
      <Footer />
    </>
  );
}