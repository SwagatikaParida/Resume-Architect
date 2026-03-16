import React from 'react';
import { ResumeData } from "@workspace/api-client-react";
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from "lucide-react";

export function ModernTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, sectionOrder = [] } = data;

  const renderSection = (section: string) => {
    switch (section) {
      case 'workExperience':
        if (!data.workExperience?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-wider border-b-2 border-primary/20 pb-1">Experience</h3>
            <div className="space-y-4">
              {data.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-semibold text-gray-900">{exp.position}</h4>
                    <span className="text-sm text-gray-500 font-medium">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-primary mb-2">{exp.company} {exp.location && `• ${exp.location}`}</div>
                  {exp.description && <p className="text-sm text-gray-700 mb-2 leading-relaxed">{exp.description}</p>}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4 marker:text-primary/70">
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
            <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-wider border-b-2 border-primary/20 pb-1">Education</h3>
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-semibold text-gray-900">{edu.degree} {edu.field && `in ${edu.field}`}</h4>
                    <span className="text-sm text-gray-500 font-medium">
                      {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                    </span>
                  </div>
                  <div className="text-sm text-gray-700 font-medium">{edu.institution} {edu.location && `• ${edu.location}`}</div>
                  {edu.gpa && <div className="text-sm text-gray-600">GPA: {edu.gpa}</div>}
                </div>
              ))}
            </div>
          </div>
        );
      case 'skills':
        if (!data.skills?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-wider border-b-2 border-primary/20 pb-1">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span key={skill.id} className="px-3 py-1 bg-primary/10 text-primary-foreground text-primary rounded-full text-sm font-medium">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        );
      case 'projects':
        if (!data.projects?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-wider border-b-2 border-primary/20 pb-1">Projects</h3>
            <div className="space-y-4">
              {data.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                      {proj.name}
                      {proj.url && <a href={proj.url} className="text-primary text-xs hover:underline">Link</a>}
                    </h4>
                    <span className="text-sm text-gray-500 font-medium">
                      {proj.startDate} {proj.endDate ? `- ${proj.endDate}` : ''}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 my-1 leading-relaxed">{proj.description}</p>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <p className="text-xs text-gray-500 font-medium">Technologies: {proj.technologies.join(', ')}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      case 'certifications':
        if (!data.certifications?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-wider border-b-2 border-primary/20 pb-1">Certifications</h3>
            <div className="space-y-2">
              {data.certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between items-baseline">
                  <div>
                    <h4 className="font-semibold text-gray-900">{cert.name}</h4>
                    <p className="text-sm text-gray-700">{cert.issuer}</p>
                  </div>
                  <span className="text-sm text-gray-500 font-medium">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'languages':
        if (!data.languages?.length) return null;
        return (
          <div key={section} className="mb-6">
            <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-wider border-b-2 border-primary/20 pb-1">Languages</h3>
            <div className="grid grid-cols-2 gap-2">
              {data.languages.map((lang) => (
                <div key={lang.id} className="text-sm">
                  <span className="font-semibold text-gray-900">{lang.name}</span>
                  <span className="text-gray-500 ml-2 capitalize">({lang.proficiency})</span>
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
    <div className="w-full h-full bg-white text-left p-8 sm:p-10 font-sans shadow-sm">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight font-display">{personalInfo.fullName}</h1>
        {personalInfo.jobTitle && (
          <h2 className="text-xl text-primary font-medium mt-1">{personalInfo.jobTitle}</h2>
        )}
        
        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-sm text-gray-600">
          {personalInfo.email && (
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-primary" /> {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-primary" /> {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" /> {personalInfo.location}
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-primary" /> {personalInfo.website.replace(/^https?:\/\//, '')}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1.5">
              <Linkedin className="w-3.5 h-3.5 text-primary" /> {personalInfo.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}
            </span>
          )}
          {personalInfo.github && (
            <span className="flex items-center gap-1.5">
              <Github className="w-3.5 h-3.5 text-primary" /> {personalInfo.github.replace(/^https?:\/\/(www\.)?github\.com\//, '')}
            </span>
          )}
        </div>

        {personalInfo.summary && (
          <p className="mt-5 text-gray-700 leading-relaxed text-sm">
            {personalInfo.summary}
          </p>
        )}
      </header>

      {/* Dynamic Sections based on order */}
      <div className="space-y-2">
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
}
