import React from 'react';
import { ResumeData } from "@workspace/api-client-react";
import { Github, Globe, Linkedin, Mail, MapPin, Code2, Terminal } from "lucide-react";

export function TechTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, sectionOrder = [] } = data;

  const renderSection = (section: string) => {
    switch (section) {
      case 'skills':
        if (!data.skills?.length) return null;
        
        // Group skills by category
        const categories = data.skills.reduce((acc, skill) => {
          const cat = skill.category || 'Other';
          if (!acc[cat]) acc[cat] = [];
          acc[cat].push(skill.name);
          return acc;
        }, {} as Record<string, string[]>);

        return (
          <div key={section} className="mb-8">
            <h3 className="text-xl font-mono font-bold text-gray-900 border-b-2 border-gray-200 pb-2 mb-4 flex items-center">
              <Terminal className="w-5 h-5 mr-2 text-[#00d26a]" /> <span className="text-gray-400 mr-2">~/</span>skills
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(categories).map(([cat, skills]) => (
                <div key={cat} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{cat}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map(skill => (
                      <span key={skill} className="bg-white border border-gray-200 text-gray-800 text-xs px-2 py-1 rounded shadow-sm font-mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'workExperience':
        if (!data.workExperience?.length) return null;
        return (
          <div key={section} className="mb-8">
             <h3 className="text-xl font-mono font-bold text-gray-900 border-b-2 border-gray-200 pb-2 mb-4 flex items-center">
              <Code2 className="w-5 h-5 mr-2 text-[#00d26a]" /> <span className="text-gray-400 mr-2">~/</span>experience
            </h3>
            <div className="space-y-6">
              {data.workExperience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-gray-200">
                  <div className="absolute w-2 h-2 bg-[#00d26a] rounded-full -left-[5px] top-2" />
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-lg text-gray-900">{exp.position}</h4>
                    <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-md font-medium text-gray-700 mb-2">@ {exp.company} {exp.location && `| ${exp.location}`}</div>
                  {exp.description && <p className="text-sm text-gray-600 mb-2">{exp.description}</p>}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-none space-y-1 mb-3">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="text-sm text-gray-700 flex items-start before:content-['>'] before:text-[#00d26a] before:mr-2 before:font-mono">
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        if (!data.projects?.length) return null;
        return (
          <div key={section} className="mb-8">
            <h3 className="text-xl font-mono font-bold text-gray-900 border-b-2 border-gray-200 pb-2 mb-4 flex items-center">
              <Github className="w-5 h-5 mr-2 text-[#00d26a]" /> <span className="text-gray-400 mr-2">~/</span>projects
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {data.projects.map((proj) => (
                <div key={proj.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:border-[#00d26a] transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-gray-900 flex items-center gap-2">
                      {proj.name}
                      {proj.url && <a href={proj.url} className="text-gray-400 hover:text-[#00d26a]"><Globe className="w-4 h-4" /></a>}
                      {proj.github && <a href={proj.github} className="text-gray-400 hover:text-[#00d26a]"><Github className="w-4 h-4" /></a>}
                    </h4>
                    <span className="text-xs font-mono text-gray-500">{proj.startDate}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{proj.description}</p>
                  {proj.technologies && (
                    <div className="flex flex-wrap gap-2">
                      {proj.technologies.map((tech, i) => (
                        <span key={i} className="text-xs bg-[#1a1a2e] text-white px-2 py-0.5 rounded-full font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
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
             <h3 className="text-xl font-mono font-bold text-gray-900 border-b-2 border-gray-200 pb-2 mb-4 flex items-center">
              <span className="text-gray-400 mr-2">~/</span>education
            </h3>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-baseline">
                  <div>
                    <h4 className="font-bold text-gray-900">{edu.degree} {edu.field && `in ${edu.field}`}</h4>
                    <div className="text-sm text-gray-600">{edu.institution}</div>
                  </div>
                  <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                  </span>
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
      <header className="bg-[#1a1a2e] text-white p-10 pb-12">
        <h1 className="text-4xl font-mono font-bold mb-2 flex items-center">
          <span className="text-[#00d26a] mr-2">const</span> 
          {personalInfo.fullName.replace(/\s+/g, '_')} 
          <span className="text-gray-500 ml-2">=</span>
        </h1>
        {personalInfo.jobTitle && (
          <h2 className="text-xl text-gray-300 font-mono mb-6 pl-8">
            <span className="text-pink-500">new</span> Developer<span className="text-[#00d26a]">()</span>; // {personalInfo.jobTitle}
          </h2>
        )}
        
        <div className="flex flex-wrap gap-x-6 gap-y-3 mt-4 text-sm font-mono text-gray-400 pl-8">
          {personalInfo.email && (
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-4 h-4 text-[#00d26a]" /> {personalInfo.email}
            </span>
          )}
          {personalInfo.github && (
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Github className="w-4 h-4 text-[#00d26a]" /> {personalInfo.github.replace(/^https?:\/\/(www\.)?github\.com\//, '')}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4 text-[#00d26a]" /> {personalInfo.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MapPin className="w-4 h-4 text-[#00d26a]" /> {personalInfo.location}
            </span>
          )}
        </div>
      </header>

      <div className="p-10 -mt-6 bg-white rounded-t-3xl relative z-10 flex-1">
        {personalInfo.summary && (
          <div className="mb-8">
            <p className="text-sm text-gray-700 leading-relaxed font-mono bg-gray-50 p-4 rounded-lg border border-gray-200 border-l-4 border-l-[#00d26a]">
              {personalInfo.summary}
            </p>
          </div>
        )}

        <div className="space-y-2">
          {/* Default to specific order for tech template if order isn't fully defined */}
          {sectionOrder.length > 0 ? sectionOrder.map(renderSection) : (
            <>
              {renderSection('skills')}
              {renderSection('workExperience')}
              {renderSection('projects')}
              {renderSection('education')}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
