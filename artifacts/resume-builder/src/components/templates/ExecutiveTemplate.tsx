import React from 'react';
import { ResumeData } from "@workspace/api-client-react";

export function ExecutiveTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, sectionOrder = [] } = data;

  const leftColumnSections = ['workExperience', 'education', 'projects'];
  const rightColumnSections = ['skills', 'certifications', 'languages'];

  const renderSection = (section: string) => {
    switch (section) {
      case 'workExperience':
        if (!data.workExperience?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 border-b-2 border-[#C9A84C] pb-2 mb-4 uppercase tracking-widest font-serif">Professional Experience</h3>
            <div className="space-y-6">
              {data.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-bold text-lg text-gray-900 font-serif">{exp.company}</h4>
                    <span className="text-sm text-gray-600 font-semibold tracking-wide">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-md font-semibold text-[#C9A84C] mb-2">{exp.position} {exp.location && `| ${exp.location}`}</div>
                  {exp.description && <p className="text-sm text-gray-700 mb-2 leading-relaxed">{exp.description}</p>}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-none text-sm text-gray-700 space-y-1.5 ml-4">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="relative before:content-[''] before:absolute before:left-[-12px] before:top-[8px] before:w-1.5 before:h-1.5 before:bg-[#C9A84C] before:rounded-sm">
                          {highlight}
                        </li>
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
          <div key={section} className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 border-b-2 border-[#C9A84C] pb-2 mb-4 uppercase tracking-widest font-serif">Education</h3>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-gray-900 font-serif">{edu.institution}</h4>
                    <span className="text-sm text-gray-600 font-semibold">
                      {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                    </span>
                  </div>
                  <div className="text-md text-[#C9A84C] font-semibold">{edu.degree} {edu.field && `in ${edu.field}`}</div>
                  {edu.gpa && <div className="text-sm text-gray-600 mt-1">GPA: {edu.gpa}</div>}
                </div>
              ))}
            </div>
          </div>
        );
      case 'skills':
        if (!data.skills?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 border-b-2 border-[#C9A84C] pb-2 mb-4 uppercase tracking-widest font-serif">Core Competencies</h3>
            <div className="flex flex-col gap-2">
              {data.skills.map((skill) => (
                <div key={skill.id} className="text-sm text-gray-800 font-medium">
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        );
      case 'projects':
        if (!data.projects?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 border-b-2 border-[#C9A84C] pb-2 mb-4 uppercase tracking-widest font-serif">Key Projects</h3>
            <div className="space-y-4">
              {data.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-gray-900 font-serif">{proj.name}</h4>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mt-1">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'languages':
        if (!data.languages?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 border-b-2 border-[#C9A84C] pb-2 mb-4 uppercase tracking-widest font-serif">Languages</h3>
            <div className="space-y-2">
              {data.languages.map((lang) => (
                <div key={lang.id} className="text-sm flex justify-between">
                  <span className="font-semibold text-gray-900">{lang.name}</span>
                  <span className="text-gray-600 capitalize">{lang.proficiency}</span>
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
    <div className="w-full h-full bg-white text-left font-sans shadow-sm flex flex-col">
      {/* Header */}
      <header className="bg-[#1A1A1A] text-white p-10 flex flex-col items-center text-center border-b-4 border-[#C9A84C]">
        <h1 className="text-4xl font-bold uppercase tracking-widest font-serif mb-2">{personalInfo.fullName}</h1>
        {personalInfo.jobTitle && <h2 className="text-xl text-[#C9A84C] font-medium tracking-wider mb-4">{personalInfo.jobTitle}</h2>}
      </header>

      {/* Two Column Layout */}
      <div className="flex flex-1">
        {/* Main Content */}
        <div className="w-[70%] p-10 pr-8">
          {personalInfo.summary && (
            <div className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 border-b-2 border-[#C9A84C] pb-2 mb-4 uppercase tracking-widest font-serif">Executive Summary</h3>
              <p className="text-sm text-gray-800 leading-relaxed font-serif text-justify">
                {personalInfo.summary}
              </p>
            </div>
          )}
          {sectionOrder.filter(s => leftColumnSections.includes(s)).map(renderSection)}
        </div>

        {/* Sidebar */}
        <div className="w-[30%] bg-gray-50 p-8 border-l border-gray-200">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 border-b-2 border-[#C9A84C] pb-2 mb-4 uppercase tracking-widest font-serif">Contact</h3>
            <div className="space-y-3 text-sm text-gray-700">
              {personalInfo.email && <div><strong className="block text-gray-900 font-serif">Email</strong>{personalInfo.email}</div>}
              {personalInfo.phone && <div><strong className="block text-gray-900 font-serif">Phone</strong>{personalInfo.phone}</div>}
              {personalInfo.location && <div><strong className="block text-gray-900 font-serif">Location</strong>{personalInfo.location}</div>}
              {personalInfo.linkedin && <div><strong className="block text-gray-900 font-serif">LinkedIn</strong>{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}</div>}
            </div>
          </div>
          
          {sectionOrder.filter(s => rightColumnSections.includes(s)).map(renderSection)}
        </div>
      </div>
    </div>
  );
}
