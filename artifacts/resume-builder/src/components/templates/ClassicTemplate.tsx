import React from 'react';
import { ResumeData } from "@workspace/api-client-react";

export function ClassicTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, sectionOrder = [] } = data;

  const leftColumnSections = ['workExperience', 'education', 'projects'];
  const rightColumnSections = ['skills', 'certifications', 'languages'];

  const renderSection = (section: string) => {
    switch (section) {
      case 'workExperience':
        if (!data.workExperience?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3 uppercase tracking-widest font-serif">Experience</h3>
            <div className="space-y-4">
              {data.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline font-serif">
                    <h4 className="font-bold text-gray-900">{exp.position}</h4>
                    <span className="text-sm text-gray-600 italic">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-gray-800 mb-1">{exp.company} {exp.location && `| ${exp.location}`}</div>
                  {exp.description && <p className="text-sm text-gray-700 mb-1">{exp.description}</p>}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-0.5 ml-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      case 'education':
        if (!data.education?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3 uppercase tracking-widest font-serif">Education</h3>
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline font-serif">
                    <h4 className="font-bold text-gray-900">{edu.degree} {edu.field && `in ${edu.field}`}</h4>
                    <span className="text-sm text-gray-600 italic">
                      {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                    </span>
                  </div>
                  <div className="text-sm text-gray-800 font-semibold">{edu.institution}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'projects':
        if (!data.projects?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3 uppercase tracking-widest font-serif">Projects</h3>
            <div className="space-y-3">
              {data.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline font-serif">
                    <h4 className="font-bold text-gray-900">{proj.name}</h4>
                    <span className="text-sm text-gray-600 italic">
                      {proj.startDate} {proj.endDate ? `- ${proj.endDate}` : ''}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'skills':
        if (!data.skills?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-md font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2 uppercase tracking-widest font-serif">Skills</h3>
            <div className="space-y-1">
              {data.skills.map((skill) => (
                <div key={skill.id} className="text-sm text-gray-800 flex justify-between">
                  <span>{skill.name}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div key={level} className={`w-2 h-2 rounded-full ${level <= skill.level ? 'bg-gray-800' : 'bg-gray-200'}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'certifications':
        if (!data.certifications?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-md font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2 uppercase tracking-widest font-serif">Certifications</h3>
            <div className="space-y-2">
              {data.certifications.map((cert) => (
                <div key={cert.id} className="text-sm">
                  <div className="font-bold text-gray-900">{cert.name}</div>
                  <div className="text-gray-700">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'languages':
        if (!data.languages?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-md font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2 uppercase tracking-widest font-serif">Languages</h3>
            <div className="space-y-1">
              {data.languages.map((lang) => (
                <div key={lang.id} className="text-sm flex justify-between">
                  <span className="text-gray-900">{lang.name}</span>
                  <span className="text-gray-600 italic text-xs">{lang.proficiency}</span>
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
    <div className="w-full h-full bg-white text-left p-10 font-sans shadow-sm flex flex-col">
      {/* Header */}
      <header className="mb-6 text-center border-b-2 border-gray-800 pb-6">
        <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-widest font-serif mb-2">{personalInfo.fullName}</h1>
        <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-700">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <><span className="text-gray-300">|</span><span>{personalInfo.phone}</span></>}
          {personalInfo.location && <><span className="text-gray-300">|</span><span>{personalInfo.location}</span></>}
          {personalInfo.linkedin && <><span className="text-gray-300">|</span><span>{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}</span></>}
        </div>
      </header>

      {personalInfo.summary && (
        <div className="mb-6">
          <p className="text-sm text-gray-800 text-justify leading-relaxed italic font-serif">
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Two Column Layout */}
      <div className="flex gap-8 flex-1">
        {/* Left Column (Main Content) */}
        <div className="w-2/3 pr-4 border-r border-gray-200">
          {sectionOrder
            .filter(s => leftColumnSections.includes(s))
            .map(renderSection)}
        </div>

        {/* Right Column (Sidebar) */}
        <div className="w-1/3">
          {sectionOrder
            .filter(s => rightColumnSections.includes(s))
            .map(renderSection)}
        </div>
      </div>
    </div>
  );
}
