"use client";

import { useResume, COLOR_THEMES } from "@/context/ResumeContext";
import ResumePreview from "@/components/ResumePreview";
import ATSScorePanel from "@/components/ATSScorePanel";
import { TemplateType } from "@/context/ResumeContext";
import { analyzeBullets } from "@/utils/bulletDiscipline";
import TagInput from "@/components/TagInput";
import TemplateThumbnail from "@/components/TemplateThumbnail";
import ColorThemePicker from "@/components/ColorThemePicker";
import { useState } from "react";

function SectionHeader({ title }: { title: string }) {
  return (
    <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3 pt-2">
      {title}
    </h3>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-neutral-500">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-md bg-white text-neutral-900 placeholder-neutral-300 focus:outline-none focus:ring-1 focus:ring-neutral-400 focus:border-neutral-400 transition"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-neutral-500">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-md bg-white text-neutral-900 placeholder-neutral-300 focus:outline-none focus:ring-1 focus:ring-neutral-400 focus:border-neutral-400 transition resize-none"
      />
    </div>
  );
}

function BulletGuidance({ description }: { description: string }) {
  const guidance = analyzeBullets(description);
  
  if (guidance.length === 0) return null;
  
  // Filter only guidance with suggestions
  const validGuidance = guidance.filter(g => g.suggestions.length > 0);
  if (validGuidance.length === 0) return null;
  
  return (
    <div className="mt-2 space-y-1">
      {validGuidance.map((g, idx) => (
        <div key={idx} className="flex items-start gap-1.5 text-xs text-amber-600 bg-amber-50 border border-amber-200 px-2 py-1.5 rounded">
          <svg className="w-3 h-3 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <span>{g.suggestions.join(" ")}</span>
        </div>
      ))}
    </div>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-neutral-900 border border-dashed border-neutral-300 hover:border-neutral-400 px-3 py-2 rounded-md transition-colors w-full justify-center mt-1"
    >
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
      {label}
    </button>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-neutral-300 hover:text-red-400 transition-colors ml-auto"
      title="Remove"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  );
}

export default function BuilderPage() {
  const {
    resume,
    loadSample,
    clearData,
    updatePersonalInfo,
    updateSummary,
    addSkill,
    removeSkill,
    updateLinks,
    addEducation,
    updateEducation,
    removeEducation,
    addExperience,
    updateExperience,
    removeExperience,
    addProject,
    updateProject,
    removeProject,
    updateTemplate,
    updateAccentColor,
  } = useResume();

  const [expandedProjects, setExpandedProjects] = useState<string[]>([]);

  const toggleProjectExpand = (projectId: string) => {
    setExpandedProjects((prev) => 
      prev.includes(projectId) 
        ? prev.filter(id => id !== projectId)
        : [...prev, projectId]
    );
  };

  // Suggest skills handler
  const handleSuggestSkills = () => {
    // Simulate loading delay
    setTimeout(() => {
      // Add suggested skills to each category
      const suggestedSkills = {
        technical: ["TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"],
        soft: ["Team Leadership", "Problem Solving"],
        tools: ["Git", "Docker", "AWS"]
      };
      
      suggestedSkills.technical.forEach(skill => {
        if (!resume.skills.technical.includes(skill)) {
          addSkill("technical", skill);
        }
      });
      suggestedSkills.soft.forEach(skill => {
        if (!resume.skills.soft.includes(skill)) {
          addSkill("soft", skill);
        }
      });
      suggestedSkills.tools.forEach(skill => {
        if (!resume.skills.tools.includes(skill)) {
          addSkill("tools", skill);
        }
      });
    }, 1000);
  };

  // Template tab button component
  const TemplateTab = ({ template, label }: { template: TemplateType; label: string }) => (
    <button
      onClick={() => updateTemplate(template)}
      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors ${
        resume.template === template
          ? "bg-neutral-900 text-white"
          : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-400"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-neutral-50 pt-14">
      {/* Page header */}
      <div className="bg-white border-b border-neutral-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-neutral-900">Resume Builder</h1>
            <p className="text-xs text-neutral-400 mt-0.5">Fill in your details — preview updates live</p>
          </div>
          <button
            onClick={loadSample}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-200 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 text-neutral-600 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Load Sample Data
          </button>
          <button
            onClick={clearData}
            className="ml-3 flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-400 text-red-600 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear All Data
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="max-w-7xl mx-auto flex h-[calc(100vh-7rem)] overflow-hidden">
        {/* LEFT — Form */}
        <div className="w-[55%] overflow-y-auto px-6 py-6 space-y-6 border-r border-neutral-200 bg-white">
          {/* Personal Info */}
          <div>
            <SectionHeader title="Personal Info" />
            <div className="grid grid-cols-2 gap-3">
              <InputField label="Full Name" value={resume.personalInfo.name} onChange={(v) => updatePersonalInfo("name", v)} placeholder="Jane Doe" />
              <InputField label="Email" type="email" value={resume.personalInfo.email} onChange={(v) => updatePersonalInfo("email", v)} placeholder="jane@example.com" />
              <InputField label="Phone" value={resume.personalInfo.phone} onChange={(v) => updatePersonalInfo("phone", v)} placeholder="+91 98765 43210" />
              <InputField label="Location" value={resume.personalInfo.location} onChange={(v) => updatePersonalInfo("location", v)} placeholder="Bangalore, India" />
            </div>
          </div>

          <div className="border-t border-neutral-100" />

          {/* Summary */}
          <div>
            <SectionHeader title="Summary" />
            <TextAreaField
              label="Professional Summary"
              value={resume.summary}
              onChange={updateSummary}
              placeholder="Write 2–3 sentences about your experience, strengths, and goals..."
              rows={4}
            />
          </div>

          <div className="border-t border-neutral-100" />

          {/* Education */}
          <div>
            <SectionHeader title="Education" />
            <div className="space-y-4">
              {resume.education.map((edu) => (
                <div key={edu.id} className="bg-neutral-50 border border-neutral-100 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-neutral-500">Education Entry</span>
                    <RemoveButton onClick={() => removeEducation(edu.id)} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                      <InputField label="School / University" value={edu.school} onChange={(v) => updateEducation(edu.id, "school", v)} placeholder="KodNest Institute of Technology" />
                    </div>
                    <InputField label="Degree" value={edu.degree} onChange={(v) => updateEducation(edu.id, "degree", v)} placeholder="B.E / B.Tech" />
                    <InputField label="Field of Study" value={edu.field} onChange={(v) => updateEducation(edu.id, "field", v)} placeholder="Computer Science" />
                    <InputField label="Start Year" value={edu.startYear} onChange={(v) => updateEducation(edu.id, "startYear", v)} placeholder="2018" />
                    <InputField label="End Year" value={edu.endYear} onChange={(v) => updateEducation(edu.id, "endYear", v)} placeholder="2022" />
                  </div>
                </div>
              ))}
            </div>
            <AddButton label="Add Education" onClick={addEducation} />
          </div>

          <div className="border-t border-neutral-100" />

          {/* Experience */}
          <div>
            <SectionHeader title="Experience" />
            <div className="space-y-4">
              {resume.experience.map((exp) => (
                <div key={exp.id} className="bg-neutral-50 border border-neutral-100 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-neutral-500">Experience Entry</span>
                    <RemoveButton onClick={() => removeExperience(exp.id)} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <InputField label="Company" value={exp.company} onChange={(v) => updateExperience(exp.id, "company", v)} placeholder="Acme Corp" />
                    <InputField label="Role / Title" value={exp.role} onChange={(v) => updateExperience(exp.id, "role", v)} placeholder="Software Engineer" />
                    <InputField label="Start Date" value={exp.startDate} onChange={(v) => updateExperience(exp.id, "startDate", v)} placeholder="Jan 2022" />
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-neutral-500">End Date</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={exp.current ? "" : exp.endDate}
                          disabled={exp.current}
                          onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                          placeholder="Dec 2023"
                          className="flex-1 px-3 py-2 text-sm border border-neutral-200 rounded-md bg-white text-neutral-900 placeholder-neutral-300 focus:outline-none focus:ring-1 focus:ring-neutral-400 disabled:bg-neutral-100 disabled:text-neutral-400 transition"
                        />
                        <label className="flex items-center gap-1 text-xs text-neutral-500 cursor-pointer shrink-0">
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => updateExperience(exp.id, "current", e.target.checked)}
                            className="w-3.5 h-3.5"
                          />
                          Now
                        </label>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <TextAreaField
                        label="Description"
                        value={exp.description}
                        onChange={(v) => updateExperience(exp.id, "description", v)}
                        placeholder="Describe your responsibilities and key achievements..."
                        rows={3}
                      />
                      <BulletGuidance description={exp.description} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <AddButton label="Add Experience" onClick={addExperience} />
          </div>

          <div className="border-t border-neutral-100" />

          {/* Projects */}
          <div>
            <SectionHeader title="Projects" />
            <div className="space-y-4">
              {resume.projects.map((proj) => (
                <div key={proj.id} className="bg-neutral-50 border border-neutral-100 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between mb-1">
                    <button
                      onClick={() => toggleProjectExpand(proj.id)}
                      className="text-xs font-medium text-neutral-700 flex items-center gap-1 hover:text-neutral-900"
                    >
                      <svg className={`w-4 h-4 transition-transform ${expandedProjects.includes(proj.id) ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {proj.title || "Untitled Project"}
                    </button>
                    <RemoveButton onClick={() => removeProject(proj.id)} />
                  </div>
                  {expandedProjects.includes(proj.id) && (
                    <div className="space-y-3">
                      <InputField label="Project Title" value={proj.title} onChange={(v) => updateProject(proj.id, "title", v)} placeholder="AI Resume Builder" />
                      <TextAreaField
                        label="Description (max 200 chars)"
                        value={proj.description}
                        onChange={(v) => updateProject(proj.id, "description", v.slice(0, 200))}
                        placeholder="What did you build and what impact did it have?"
                        rows={3}
                      />
                      <div className="flex items-center justify-between text-xs text-neutral-500">
                        <span>{proj.description.length}/200 characters</span>
                      </div>
                      <TagInput
                        tags={proj.techStack}
                        onAddTag={(tag) => updateProject(proj.id, "techStack", [...proj.techStack, tag])}
                        onRemoveTag={(tag) => updateProject(proj.id, "techStack", proj.techStack.filter(t => t !== tag))}
                        placeholder="Add tech stack..."
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <InputField label="Live URL (optional)" value={proj.liveUrl || ""} onChange={(v) => updateProject(proj.id, "liveUrl", v)} placeholder="https://myapp.com" />
                        <InputField label="GitHub URL (optional)" value={proj.githubUrl || ""} onChange={(v) => updateProject(proj.id, "githubUrl", v)} placeholder="https://github.com/..." />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <AddButton label="Add Project" onClick={addProject} />
          </div>

          <div className="border-t border-neutral-100" />

          {/* Skills */}
          <div>
            <SectionHeader title="Skills" />
            <div className="grid grid-cols-3 gap-3">
              <TagInput
                label="Technical Skills"
                tags={resume.skills.technical}
                onAddTag={(v) => addSkill("technical", v)}
                onRemoveTag={(v) => removeSkill("technical", v)}
              />
              <TagInput
                label="Soft Skills"
                tags={resume.skills.soft}
                onAddTag={(v) => addSkill("soft", v)}
                onRemoveTag={(v) => removeSkill("soft", v)}
              />
              <TagInput
                label="Tools & Technologies"
                tags={resume.skills.tools}
                onAddTag={(v) => addSkill("tools", v)}
                onRemoveTag={(v) => removeSkill("tools", v)}
              />
            </div>
            <button
              onClick={handleSuggestSkills}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-200 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 text-neutral-600 transition-colors mt-2"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              ✨ Suggest Skills
            </button>
          </div>

          <div className="border-t border-neutral-100" />

          {/* Links */}
          <div>
            <SectionHeader title="Links" />
            <div className="grid grid-cols-1 gap-3">
              <InputField label="GitHub URL" value={resume.links.github} onChange={(v) => updateLinks("github", v)} placeholder="https://github.com/username" />
              <InputField label="LinkedIn URL" value={resume.links.linkedin} onChange={(v) => updateLinks("linkedin", v)} placeholder="https://linkedin.com/in/username" />
            </div>
          </div>

          <div className="pb-10" />
        </div>

        {/* RIGHT — Live Preview + ATS Score */}
        <div className="w-[45%] overflow-y-auto bg-neutral-50">
          <div className="sticky top-0 bg-neutral-50 border-b border-neutral-200 px-6 py-4 z-10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">Live Preview</span>
              <span className="text-xs text-neutral-300">Updates as you type</span>
            </div>
            
            {/* Template Thumbnails */}
            <div>
              <p className="text-xs font-medium text-neutral-600 mb-2">Choose Template:</p>
              <div className="flex gap-3">
                <TemplateThumbnail 
                  template="classic"
                  isActive={resume.template === "classic"}
                  onClick={() => updateTemplate("classic")}
                />
                <TemplateThumbnail 
                  template="modern"
                  isActive={resume.template === "modern"}
                  onClick={() => updateTemplate("modern")}
                />
                <TemplateThumbnail 
                  template="minimal"
                  isActive={resume.template === "minimal"}
                  onClick={() => updateTemplate("minimal")}
                />
              </div>
            </div>

            {/* Color Theme Picker */}
            <ColorThemePicker
              themes={COLOR_THEMES}
              activeColor={resume.accentColor}
              onColorChange={updateAccentColor}
            />
          </div>
          
          <div className="p-6 space-y-6">
            {/* ATS Score Panel */}
            <ATSScorePanel />
            
            {/* Resume Preview */}
            <div className="bg-white rounded-lg shadow-sm border border-neutral-100 p-8 min-h-[800px]">
              <ResumePreview />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
