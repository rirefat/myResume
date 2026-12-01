import { ActionToolbar } from "@/components/ActionToolbar";
import { ResumeDocument } from "@/components/ResumeDocument";
import { resumeData } from "@/data/resume";

export default function HomePage() {
  return (
    <>
      <a href="#resume-content" className="skip-link visually-hidden">
        Skip to resume content
      </a>

      <ActionToolbar
        name={resumeData.name}
        email={resumeData.email}
        pdfPath={resumeData.pdfPath}
        pdfDownloadName={resumeData.pdfDownloadName}
      />

      <main className="resume-viewport">
        <ResumeDocument data={resumeData} />
      </main>
    </>
  );
}
