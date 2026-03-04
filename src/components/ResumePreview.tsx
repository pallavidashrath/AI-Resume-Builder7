"use client";

import { useResume } from "@/context/ResumeContext";
import { getTemplateStyles } from "@/utils/templateStyles";

export default function ResumePreview() {
  const { resume } = useResume();
  const { personalInfo, summary, education, experience, projects, skills, links, template, accentColor } = resume;
  
  // Get template styles with accent color
  const { styles: templateStyles, colors } = getTemplateStyles(template, accentColor);

  const hasAnyContent =
    personalInfo.name ||
    summary ||
    education.length > 0 ||
    experience.length > 0 ||
    projects.length > 0 ||
    skills ||
    links.github ||
    links.linkedin;

  if (!hasAnyContent) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-neutral-300 gap-3 py-20">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="text-sm font-medium">Your resume preview will appear here</p>
        <p className="text-xs text-neutral-400">Fill in the form or load sample data</p>
      </div>
    );
  }

  const skillList = [
    ...skills.technical,
    ...skills.soft,
    ...skills.tools
  ];

  // Modern template has sidebar layout
  if (template === "modern") {
    return (
      <div className={templateStyles.container}>
        {/* Left Sidebar */}
        <div 
          className={templateStyles.sidebar}
          style={{ backgroundColor: colors.sidebarBg }}
        >
          {/* Contact Info in Sidebar */}
          {(personalInfo.email || personalInfo.phone || personalInfo.location) && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2">Contact</h3>
              <div className="space-y-1 text-xs">
                {personalInfo.email && <p>{personalInfo.email}</p>}
                {personalInfo.phone && <p>{personalInfo.phone}</p>}
                {personalInfo.location && <p>{personalInfo.location}</p>}
              </div>
            </div>
          )}

          {/* Links in Sidebar */}
          {(links.github || links.linkedin) && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2 mt-4">Links</h3>
              <div className="space-y-1 text-xs truncate">
                {links.github && <p className="truncate">{links.github.replace("https://", "")}</p>}
                {links.linkedin && <p className="truncate">{links.linkedin.replace("https://", "")}</p>}
              </div>
            </div>
          )}

          {/* Skills in Sidebar */}
          {(skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0) && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2 mt-4">Skills</h3>
              <div className="flex flex-wrap gap-1.5">
                {[...skills.technical, ...skills.soft, ...skills.tools].slice(0, 15).map((skill, i) => (
                  <span 
                    key={i} 
                    className={templateStyles.skillBadge}
                    style={{
                      backgroundColor: colors.skillBadgeBg,
                      color: colors.skillBadgeText,
                      borderColor: colors.skillBadgeBorder
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Content Area */}
        <div className={templateStyles.content}>
          {/* Name as header */}
          {personalInfo.name && (
            <div 
              className="mb-6 pb-4 border-b-2"
              style={{ borderColor: colors.sectionTitleBorder }}
            >
              <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
                {personalInfo.name}
              </h1>
            </div>
          )}

          {/* Summary */}
          {summary && (
            <section className="mb-6">
              <h2 
                className={templateStyles.sectionTitle}
                style={{ 
                  color: colors.sectionTitleColor,
                  borderColor: colors.sectionTitleBorder
                }}
              >
                Summary
              </h2>
              <p className="text-sm text-neutral-700 leading-relaxed">{summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section className="mb-6">
              <h2 
                className={templateStyles.sectionTitle}
                style={{ 
                  color: colors.sectionTitleColor,
                  borderColor: colors.sectionTitleBorder
                }}
              >
                Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className={templateStyles.entry}>
                    <div className="flex justify-between items-start">
                      <div>
                        {exp.role && <p className="font-semibold text-sm text-neutral-900">{exp.role}</p>}
                        {exp.company && <p className="text-sm text-neutral-600">{exp.company}</p>}
                      </div>
                      <p className="text-xs text-neutral-400 shrink-0 ml-2">
                        {exp.startDate}{exp.startDate && (exp.endDate || exp.current) ? " – " : ""}
                        {exp.current ? "Present" : exp.endDate}
                      </p>
                    </div>
                    {exp.description && (
                      <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section className="mb-6">
              <h2 
                className={templateStyles.sectionTitle}
                style={{ 
                  color: colors.sectionTitleColor,
                  borderColor: colors.sectionTitleBorder
                }}
              >
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-start">
                    <div>
                      {edu.school && <p className="font-semibold text-sm text-neutral-900">{edu.school}</p>}
                      {(edu.degree || edu.field) && (
                        <p className="text-xs text-neutral-600">
                          {edu.degree}{edu.degree && edu.field ? ", " : ""}{edu.field}
                        </p>
                      )}
                    </div>
                    <p className="text-xs text-neutral-400 shrink-0 ml-2">
                      {edu.startYear}{edu.startYear && edu.endYear ? " – " : ""}{edu.endYear}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section className="mb-6">
              <h2 
                className={templateStyles.sectionTitle}
                style={{ 
                  color: colors.sectionTitleColor,
                  borderColor: colors.sectionTitleBorder
                }}
              >
                Projects
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="bg-neutral-50 rounded-lg p-3 border border-neutral-100">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        {proj.title && <p className="font-semibold text-sm text-neutral-900">{proj.title}</p>}
                        {proj.description && (
                          <p className="text-xs text-neutral-600 mt-1 leading-relaxed line-clamp-2">{proj.description}</p>
                        )}
                      </div>
                      {(proj.liveUrl || proj.githubUrl) && (
                        <div className="flex gap-2 shrink-0 ml-2">
                          {proj.liveUrl && (
                            <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-600">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-700 hover:text-neutral-900">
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
                          <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded-full border border-blue-100">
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
        </div>
      </div>
    );
  }

  // Classic and Minimal templates (single column)
  return (
    <div className={templateStyles.container}>
      {/* Header */}
      {(personalInfo.name || personalInfo.email || personalInfo.phone || personalInfo.location) && (
        <div 
          className={templateStyles.header}
          style={template === "classic" ? { borderColor: colors.headerBorder } : {}}
        >
          {personalInfo.name && (
            <h1 className={`text-2xl font-bold tracking-tight ${template === "minimal" ? "text-neutral-900" : "text-neutral-900 mb-1"}`}>
              {personalInfo.name}
            </h1>
          )}
          {template !== "minimal" && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
              {personalInfo.location && <span>{personalInfo.location}</span>}
              {links.github && (
                <span className="truncate max-w-[160px]">{links.github.replace("https://", "")}</span>
              )}
              {links.linkedin && (
                <span className="truncate max-w-[160px]">{links.linkedin.replace("https://", "")}</span>
              )}
            </div>
          )}
          {template === "minimal" && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500 mt-2">
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
              {personalInfo.location && <span>{personalInfo.location}</span>}
              {links.github && (
                <span className="truncate max-w-[160px]">{links.github.replace("https://", "")}</span>
              )}
              {links.linkedin && (
                <span className="truncate max-w-[160px]">{links.linkedin.replace("https://", "")}</span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Summary */}
      {summary && (
        <section className="mb-5">
          <h2 
            className={templateStyles.sectionTitle}
            style={template === "classic" ? { 
              color: colors.sectionTitleColor,
              borderColor: colors.sectionTitleBorder
            } : {}}
          >
            Summary
          </h2>
          <p className={`leading-relaxed ${template === "minimal" ? "text-sm text-neutral-700" : "text-xs text-neutral-700"}`}>{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-5">
          <h2 
            className={templateStyles.sectionTitle}
            style={template === "classic" ? { 
              color: colors.sectionTitleColor,
              borderColor: colors.sectionTitleBorder
            } : {}}
          >
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className={templateStyles.entry}>
                <div className="flex justify-between items-start">
                  <div>
                    {exp.role && <p className="font-semibold text-xs text-neutral-900">{exp.role}</p>}
                    {exp.company && <p className="text-xs text-neutral-600">{exp.company}</p>}
                  </div>
                  <p className="text-xs text-neutral-400 shrink-0 ml-2">
                    {exp.startDate}{exp.startDate && (exp.endDate || exp.current) ? " – " : ""}
                    {exp.current ? "Present" : exp.endDate}
                  </p>
                </div>
                {exp.description && (
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-5">
          <h2 
            className={templateStyles.sectionTitle}
            style={template === "classic" ? { 
              color: colors.sectionTitleColor,
              borderColor: colors.sectionTitleBorder
            } : {}}
          >
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  {edu.school && <p className="font-semibold text-xs text-neutral-900">{edu.school}</p>}
                  {(edu.degree || edu.field) && (
                    <p className="text-xs text-neutral-600">
                      {edu.degree}{edu.degree && edu.field ? ", " : ""}{edu.field}
                    </p>
                  )}
                </div>
                <p className="text-xs text-neutral-400 shrink-0 ml-2">
                  {edu.startYear}{edu.startYear && edu.endYear ? " – " : ""}{edu.endYear}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 
            className={templateStyles.sectionTitle}
            style={template === "classic" ? { 
              color: colors.sectionTitleColor,
              borderColor: colors.sectionTitleBorder
            } : {}}
          >
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="bg-neutral-50 rounded-lg p-3 border border-neutral-100">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    {proj.title && <p className="font-semibold text-xs text-neutral-900">{proj.title}</p>}
                    {proj.description && (
                      <p className="text-xs text-neutral-600 mt-1 leading-relaxed line-clamp-2">{proj.description}</p>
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
        <section className="mb-5">
          <h2 
            className={templateStyles.sectionTitle}
            style={template === "classic" ? { 
              color: colors.sectionTitleColor,
              borderColor: colors.sectionTitleBorder
            } : {}}
          >
            Skills
          </h2>
          <div className="space-y-3">
            {skills.technical.length > 0 && (
              <div>
                <p className="text-xs font-medium text-neutral-700 mb-1.5">Technical</p>
                <div className="flex flex-wrap gap-1.5">
                  {skills.technical.map((skill, i) => (
                    <span 
                      key={i} 
                      className={templateStyles.skillBadge}
                      style={template === "classic" ? {
                        backgroundColor: colors.skillBadgeBg,
                        color: colors.skillBadgeText,
                        borderColor: colors.skillBadgeBorder
                      } : {}}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {skills.soft.length > 0 && (
              <div>
                <p className="text-xs font-medium text-neutral-700 mb-1.5">Soft Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {skills.soft.map((skill, i) => (
                    <span 
                      key={i} 
                      className={templateStyles.skillBadge}
                      style={template === "classic" ? {
                        backgroundColor: colors.skillBadgeBg,
                        color: colors.skillBadgeText,
                        borderColor: colors.skillBadgeBorder
                      } : {}}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div>
                <p className="text-xs font-medium text-neutral-700 mb-1.5">Tools & Technologies</p>
                <div className="flex flex-wrap gap-1.5">
                  {skills.tools.map((skill, i) => (
                    <span 
                      key={i} 
                      className={templateStyles.skillBadge}
                      style={template === "classic" ? {
                        backgroundColor: colors.skillBadgeBg,
                        color: colors.skillBadgeText,
                        borderColor: colors.skillBadgeBorder
                      } : {}}
                    >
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
  );
}
