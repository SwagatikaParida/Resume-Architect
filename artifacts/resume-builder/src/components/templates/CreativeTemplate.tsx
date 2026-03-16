import React from 'react';
import { ResumeData } from "@workspace/api-client-react";
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from "lucide-react";

export function CreativeTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, sectionOrder = [] } = data;

  const initials = personalInfo.fullName ? personalInfo.fullName.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase() : 'ME';

  const renderSidebarSection = (section: string) => {
    switch (section) {
      case 'skills':
        if (!data.skills?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-sm font-bold text-white/90 uppercase tracking-widest mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span key={skill.id} className="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-medium border border-white/10 shadow-sm backdrop-blur-sm">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        );
      case 'languages':
        if (!data.languages?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-sm font-bold text-white/90 uppercase tracking-widest mb-4">Languages</h3>
            <div className="space-y-3">
              {data.languages.map((lang) => (
                <div key={lang.id} className="text-sm flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-medium text-white">{lang.name}</span>
                  <span className="text-white/70 capitalize text-xs bg-black/20 px-2 py-0.5 rounded">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderMainSection = (section: string) => {
    switch (section) {
      case 'workExperience':
        if (!data.workExperience?.length) return null;
        return (
          <div key={section} className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center mr-3 text-sm">💼</span>
              Work Experience
            </h3>
            <div className="space-y-8 pl-4 border-l-2 border-purple-200 ml-4 relative">
              {data.workExperience.map((exp) => (
                <div key={exp.id} className="relative">
                  <div className="absolute w-3 h-3 bg-purple-500 rounded-full -left-[23px] top-1.5 border-2 border-white shadow-sm" />
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">{exp.position}</h4>
                        <div className="text-purple-600 font-semibold text-sm">{exp.company} {exp.location && `• ${exp.location}`}</div>
                      </div>
                      <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full whitespace-nowrap">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    {exp.description && <p className="text-sm text-gray-600 mt-3">{exp.description}</p>}
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-4 mt-3 text-sm text-gray-600 space-y-1 marker:text-purple-300">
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
          <div key={section} className="mb-10">
             <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center mr-3 text-sm">🎓</span>
              Education
            </h3>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id} className="bg-pink-50/50 rounded-2xl p-5 border border-pink-100">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-gray-900">{edu.degree} {edu.field && `in ${edu.field}`}</h4>
                    <span className="text-xs font-bold text-pink-700 bg-pink-100 px-3 py-1 rounded-full whitespace-nowrap">
                      {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-pink-600">{edu.institution}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'projects':
        if (!data.projects?.length) return null;
        return (
          <div key={section} className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">🚀</span>
              Projects
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {data.projects.map((proj) => (
                <div key={proj.id} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">{proj.name}</h4>
                  <p className="text-xs text-gray-600 mb-3 line-clamp-3">{proj.description}</p>
                  {proj.technologies && (
                    <div className="flex flex-wrap gap-1">
                      {proj.technologies.slice(0, 3).map((tech, i) => (
                        <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{tech}</span>
                      ))}
                    </div>
                  )}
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
    <div className="w-full h-full bg-gray-50 text-left font-sans flex shadow-sm">
      {/* Left Sidebar */}
      <div className="w-[35%] bg-gradient-to-br from-indigo-700 to-purple-800 p-8 text-white flex flex-col">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-32 h-32 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center text-4xl font-bold shadow-xl mb-6 backdrop-blur-sm">
            {initials}
          </div>
          <h2 className="text-2xl font-bold font-display leading-tight">{personalInfo.fullName}</h2>
          {personalInfo.jobTitle && <p className="text-purple-200 font-medium mt-1">{personalInfo.jobTitle}</p>}
        </div>

        <div className="mb-10 space-y-4 text-sm bg-black/10 p-5 rounded-2xl">
          {personalInfo.email && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/10 rounded-lg"><Mail className="w-4 h-4" /></div>
              <span className="truncate">{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/10 rounded-lg"><Phone className="w-4 h-4" /></div>
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/10 rounded-lg"><MapPin className="w-4 h-4" /></div>
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/10 rounded-lg"><Linkedin className="w-4 h-4" /></div>
              <span className="truncate">{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}</span>
            </div>
          )}
        </div>

        <div className="flex-1">
          {sectionOrder.map(renderSidebarSection)}
        </div>
      </div>

      {/* Main Content */}
      <div className="w-[65%] p-10 bg-[#FAFAFA]">
        {/* Name Header for print or if sidebar is narrow */}
        <div className="mb-10">
          <h1 className="text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-2">
            {personalInfo.fullName.split(' ')[0]} <span className="font-light">{personalInfo.fullName.split(' ').slice(1).join(' ')}</span>
          </h1>
        </div>

        {personalInfo.summary && (
          <div className="mb-10 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500"></div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">About Me</h3>
            <p className="text-sm text-gray-700 leading-relaxed font-medium">
              {personalInfo.summary}
            </p>
          </div>
        )}

        <div>
          {sectionOrder.map(renderMainSection)}
        </div>
      </div>
    </div>
  );
}
