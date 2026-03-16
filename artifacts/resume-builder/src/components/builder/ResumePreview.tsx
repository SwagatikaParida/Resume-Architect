import React, { forwardRef } from 'react';
import { ResumeData } from "@workspace/api-client-react";
import { ModernTemplate } from "../templates/ModernTemplate";
import { ClassicTemplate } from "../templates/ClassicTemplate";
import { MinimalTemplate } from "../templates/MinimalTemplate";
import { ExecutiveTemplate } from "../templates/ExecutiveTemplate";
import { CreativeTemplate } from "../templates/CreativeTemplate";
import { TechTemplate } from "../templates/TechTemplate";

interface ResumePreviewProps {
  data: ResumeData;
  template: string;
}

export const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(
  ({ data, template }, ref) => {
    
    const renderTemplate = () => {
      switch (template) {
        case 'executive':
          return <ExecutiveTemplate data={data} />;
        case 'creative':
          return <CreativeTemplate data={data} />;
        case 'tech':
          return <TechTemplate data={data} />;
        case 'classic':
          return <ClassicTemplate data={data} />;
        case 'minimal':
          return <MinimalTemplate data={data} />;
        case 'modern':
        default:
          return <ModernTemplate data={data} />;
      }
    };

    return (
      <div 
        ref={ref} 
        className="w-[210mm] min-h-[297mm] bg-white shadow-2xl mx-auto origin-top"
        style={{
          // Provide fixed aspect ratio for print preview
        }}
      >
        {renderTemplate()}
      </div>
    );
  }
);
ResumePreview.displayName = 'ResumePreview';
