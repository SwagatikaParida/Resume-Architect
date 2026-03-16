import React from 'react';
import { ResumeData } from "@workspace/api-client-react";

export function MinimalTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, sectionOrder = [] } = data;

  const renderSection = (section: string) => {
    switch (section) {
      case 'workExperience':
        if (!data.workExperience?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-4">Experience</h3>
            <div className="space-y-6">
              {data.workExperience.map((exp) => (
                <div key={exp.id} className="grid grid-cols-[1fr_3fr] gap-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                  </div>
                  <div>
                    <h4 className="font-semibold text-black">{exp.position}</h4>
                    <div className="text-sm text-gray-600 mb-2">{exp.company}</div>
                    {exp.description && <p className="text-sm text-gray-800 mb-2">{exp.description}</p>}
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-3 text-sm text-gray-800 space-y-1">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'education':
        if (!data.education?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-4">Education</h3>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id} className="grid grid-cols-[1fr_3fr] gap-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                    {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                  </div>
                  <div>
                    <h4 className="font-semibold text-black">{edu.degree} {edu.field && `— ${edu.field}`}</h4>
                    <div className="text-sm text-gray-600">{edu.institution}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'skills':
        if (!data.skills?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-4">Skills</h3>
            <div className="grid grid-cols-[1fr_3fr] gap-4">
              <div className="text-xs text-transparent">Spacers</div>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {data.skills.map((skill) => (
                  <span key={skill.id} className="text-sm text-gray-800">
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      case 'projects':
        if (!data.projects?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-4">Projects</h3>
            <div className="space-y-6">
              {data.projects.map((proj) => (
                <div key={proj.id} className="grid grid-cols-[1fr_3fr] gap-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                    {proj.startDate} {proj.endDate ? `— ${proj.endDate}` : ''}
                  </div>
                  <div>
                    <h4 className="font-semibold text-black">{proj.name}</h4>
                    <p className="text-sm text-gray-800 mt-1">{proj.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full bg-white text-left p-12 font-sans shadow-sm">
      <header className="mb-12 grid grid-cols-[1fr_3fr] gap-4 items-end">
        <div></div> {/* Empty left col for alignment */}
        <div>
          <h1 className="text-3xl font-light text-black tracking-tight mb-4">{personalInfo.fullName}</h1>
          <div className="text-xs text-gray-500 uppercase tracking-widest space-y-1">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
            {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
          </div>
        </div>
      </header>

      {personalInfo.summary && (
        <div className="mb-12 grid grid-cols-[1fr_3fr] gap-4">
          <div className="text-sm font-bold text-black uppercase tracking-widest">About</div>
          <p className="text-sm text-gray-800 leading-relaxed">
            {personalInfo.summary}
          </p>
        </div>
      )}

      <div>
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
}
