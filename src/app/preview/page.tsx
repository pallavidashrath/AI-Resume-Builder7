"use client";

import Link from "next/link";
import { useResume } from "@/context/ResumeContext";
import { TEMPLATE_STYLES } from "@/utils/templateConfig";
import { TemplateType } from "@/context/ResumeContext";
import { generatePlainText, copyToClipboard } from "@/utils/exportResume";
import { useState } from "react";

export default function PreviewPage() {
  const { resume } = useResume();
  const { personalInfo, summary, education, experience, projects, skills, links, template } = resume;
  
  // Flatten all skills for preview page
  const skillList = [
    ...skills.technical,
    ...skills.soft,
    ...skills.tools
  ];
  
  // Get template styles
  const templateStyles = TEMPLATE_STYLES[template];
  const { updateTemplate } = useResume();
  const [showCopiedMessage, setShowCopiedMessage] = useState(false);
  const [showPdfMessage, setShowPdfMessage] = useState(false);

  // Validation: Check for critical missing info
  const hasCriticalMissingInfo = !personalInfo.name || (experience.length === 0 && projects.length === 0);

  // Handle print/PDF
  const handlePrint = () => {
    setShowPdfMessage(true);
    setTimeout(() => setShowPdfMessage(false), 3000);
    window.print();
  };

  // Handle copy to clipboard
  const handleCopy = async () => {
    const plainText = generatePlainText(resume);
    const success = await copyToClipboard(plainText);
    
    if (success) {
      setShowCopiedMessage(true);
      setTimeout(() => setShowCopiedMessage(false), 2000);
    }
  };

  // Template tab button component
  const TemplateTab = ({ template, label }: { template: TemplateType; label: string }) => (
    <button
      onClick={() => updateTemplate(template)}
      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors ${
        template === resume.template
          ? "bg-neutral-900 text-white"
          : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-400"
      }`}
    >
      {label}
    </button>
  );

  // Export buttons component (hidden in print)
  const ExportButtons = () => (
    <div className="flex gap-2 no-print">
      <button
        onClick={handlePrint}
        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-200 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 text-neutral-700 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002-2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
        </svg>
        Print / Save as PDF
      </button>
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-200 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 text-neutral-700 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
        </svg>
        Copy as Text
      </button>
    </div>
  );

  const hasContent = personalInfo.name || summary || experience.length > 0 || education.length > 0;

  return (
    <div className="min-h-screen bg-neutral-100 pt-14">
      {/* Toolbar */}
      <div className="bg-white border-b border-neutral-100 px-6 py-3 no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold text-neutral-900">Resume Preview</h1>
            <p className="text-xs text-neutral-400 mt-0.5">Clean, ATS-friendly layout</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Export Buttons */}
            <ExportButtons />
            
            {/* Template Selector */}
            <div className="flex gap-2">
              <TemplateTab template="classic" label="Classic" />
              <TemplateTab template="modern" label="Modern" />
              <TemplateTab template="minimal" label="Minimal" />
            </div>
            <Link
              href="/builder"
              className="flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 transition-colors hover:border-neutral-400"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Back to Builder
            </Link>
          </div>
        </div>
      </div>

      {/* Resume sheet */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Validation Warning (hidden in print) */}
        {hasCriticalMissingInfo && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-md no-print">
            <p className="text-xs text-amber-800 flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Your resume may look incomplete. Consider adding your name and at least one project or experience.
            </p>
          </div>
        )}

        {/* Copied Message (hidden in print) */}
        {showCopiedMessage && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md no-print">
            <p className="text-xs text-green-800 flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Resume copied to clipboard!
            </p>
          </div>
        )}

        {/* PDF Export Message (hidden in print) */}
        {showPdfMessage && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md no-print">
            <p className="text-xs text-blue-800 flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              PDF export ready! Check your downloads.
            </p>
          </div>
        )}

        {!hasContent ? (
          <div className="bg-white rounded-lg border border-neutral-200 p-16 text-center">
            <p className="text-sm text-neutral-400 mb-4">No resume data yet.</p>
            <Link
              href="/builder"
              className="px-5 py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-700 transition-colors"
            >
              Go to Builder
            </Link>
          </div>
        ) : (
          <div className="bg-white shadow-sm border border-neutral-100 rounded-lg">
            {/* Print-like A4 sheet */}
            <div className={`p-12 max-w-[700px] mx-auto ${templateStyles.container}`}>

              {/* Header */}
              <div className={`mb-8 pb-6 border-b border-neutral-200 ${templateStyles.header}`}>
                {personalInfo.name && (
                  <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-2">
                    {personalInfo.name}
                  </h1>
                )}
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-neutral-500">
                  {personalInfo.email && <span>{personalInfo.email}</span>}
                  {personalInfo.phone && <span>{personalInfo.phone}</span>}
                  {personalInfo.location && <span>{personalInfo.location}</span>}
                  {links.github && (
                    <span>{links.github.replace("https://", "")}</span>
                  )}
                  {links.linkedin && (
                    <span>{links.linkedin.replace("https://", "")}</span>
                  )}
                </div>
              </div>

              {/* Summary */}
              {summary && (
                <section className="mb-7">
                  <h2 className={templateStyles.sectionTitle}>
                    Summary
                  </h2>
                  <p className="text-sm text-neutral-700 leading-relaxed">{summary}</p>
                </section>
              )}

              {/* Experience */}
              {experience.length > 0 && (
                <section className="mb-7">
                  <h2 className={templateStyles.sectionTitle}>
                    Experience
                  </h2>
                  <div className="space-y-5">
                    {experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline mb-1">
                          <div>
                            {exp.role && (
                              <span className="text-sm font-semibold text-neutral-900">{exp.role}</span>
                            )}
                            {exp.company && (
                              <span className="text-sm text-neutral-500 ml-2">— {exp.company}</span>
                            )}
                          </div>
                          <span className="text-xs text-neutral-400 shrink-0 ml-4">
                            {exp.startDate}
                            {exp.startDate && (exp.endDate || exp.current) ? " – " : ""}
                            {exp.current ? "Present" : exp.endDate}
                          </span>
                        </div>
                        {exp.description && (
                          <p className="text-xs text-neutral-600 leading-relaxed mt-1">{exp.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Education */}
              {education.length > 0 && (
                <section className="mb-7">
                  <h2 className={templateStyles.sectionTitle}>
                    Education
                  </h2>
                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="flex justify-between items-start">
                        <div>
                          {edu.school && (
                            <p className="text-sm font-semibold text-neutral-900">{edu.school}</p>
                          )}
                          {(edu.degree || edu.field) && (
                            <p className="text-xs text-neutral-500">
                              {edu.degree}{edu.degree && edu.field ? ", " : ""}{edu.field}
                            </p>
                          )}
                        </div>
                        <span className="text-xs text-neutral-400 shrink-0 ml-4">
                          {edu.startYear}{edu.startYear && edu.endYear ? " – " : ""}{edu.endYear}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Projects */}
              {projects.length > 0 && (
                <section className="mb-7">
                  <h2 className={templateStyles.sectionTitle}>
                    Projects
                  </h2>
                  <div className="space-y-4">
                    {projects.map((proj) => (
                      <div key={proj.id} className="bg-neutral-50 rounded-lg p-3 border border-neutral-100">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            {proj.title && (
                              <h3 className="text-sm font-semibold text-neutral-900">{proj.title}</h3>
                            )}
                            {proj.description && (
                              <p className="text-xs text-neutral-600 mt-1 leading-relaxed line-clamp-2">
                                {proj.description}
                              </p>
                            )}
                          </div>
                          {(proj.liveUrl || proj.githubUrl) && (
                            <div className="flex gap-2 shrink-0 ml-2">
                              {proj.liveUrl && (
                                <a 
                                  href={proj.liveUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-blue-500 hover:text-blue-600"
                                  title="Live Demo"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                  </svg>
                                </a>
                              )}
                              {proj.githubUrl && (
                                <a 
                                  href={proj.githubUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-neutral-700 hover:text-neutral-900"
                                  title="GitHub Repository"
                                >
                                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.897 1.03-2.537-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.64 1.028 1.444 1.028 2.537 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                  </svg>
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                        {proj.techStack && proj.techStack.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {proj.techStack.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded-full border border-blue-100"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Skills */}
              {(skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0) && (
                <section>
                  <h2 className={templateStyles.sectionTitle}>
                    Skills
                  </h2>
                  <div className="space-y-3">
                    {skills.technical.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-neutral-600 mb-1.5">Technical Skills</p>
                        <div className="flex flex-wrap gap-2">
                          {skills.technical.map((skill, i) => (
                            <span key={i} className={templateStyles.skillBadge}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {skills.soft.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-neutral-600 mb-1.5">Soft Skills</p>
                        <div className="flex flex-wrap gap-2">
                          {skills.soft.map((skill, i) => (
                            <span key={i} className={templateStyles.skillBadge}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {skills.tools.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-neutral-600 mb-1.5">Tools & Technologies</p>
                        <div className="flex flex-wrap gap-2">
                          {skills.tools.map((skill, i) => (
                            <span key={i} className={templateStyles.skillBadge}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
