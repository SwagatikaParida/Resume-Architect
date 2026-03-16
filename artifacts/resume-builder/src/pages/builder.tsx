import React, { useRef, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useGetResume } from "@workspace/api-client-react";
import { useResumeState } from "@/hooks/use-resume-state";
import { useReactToPrint } from "react-to-print";
import { ResumePreview } from "@/components/builder/ResumePreview";
import { PersonalInfoForm, ExperienceForm, EducationForm, SkillsForm, SectionOrderForm } from "@/components/builder/SectionForms";
import { AtsAnalyzer } from "@/components/builder/AtsAnalyzer";
import { TEMPLATES } from "@/lib/constants";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save, Download, Target, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Builder() {
  const [, params] = useRoute("/builder/:id");
  const id = parseInt(params?.id || "0");
  const [, setLocation] = useLocation();
  const printRef = useRef<HTMLDivElement>(null);

  const { data: initialResume, isLoading } = useGetResume(id, {
    query: {
      enabled: !!id
    }
  });

  const [atsOpen, setAtsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: initialResume?.title || 'Resume',
  });

  if (isLoading) {
    return <div className="h-screen w-full flex items-center justify-center bg-background"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  }

  if (!initialResume) {
    return <div className="h-screen flex items-center justify-center">Resume not found</div>;
  }

  return <BuilderContent initialResume={initialResume} handlePrint={handlePrint} printRef={printRef} atsOpen={atsOpen} setAtsOpen={setAtsOpen} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} setLocation={setLocation} />;
}

function BuilderContent({ initialResume, handlePrint, printRef, atsOpen, setAtsOpen, sidebarOpen, setSidebarOpen, setLocation }: any) {
  const { data, title, template, setTitle, setTemplate, updateSection, isSaving } = useResumeState({
    initialData: initialResume.data,
    initialTitle: initialResume.title,
    initialTemplate: initialResume.template,
    resumeId: initialResume.id,
  });

  return (
    <div className="h-screen w-full bg-background flex flex-col overflow-hidden">
      {/* Top Navbar */}
      <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 shrink-0 z-20">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation("/")} className="shrink-0">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center">
            <Input 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              className="font-display font-bold text-lg border-transparent hover:border-input focus:border-input bg-transparent w-[200px] sm:w-[300px]"
            />
            {isSaving ? (
              <span className="text-xs text-muted-foreground ml-3 animate-pulse flex items-center gap-1"><Save className="h-3 w-3"/> Saving...</span>
            ) : (
              <span className="text-xs text-green-600 ml-3 flex items-center gap-1"><CheckCircle2 className="h-3 w-3"/> Saved</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:flex items-center bg-muted rounded-lg p-1 mr-2">
            {TEMPLATES.map(t => (
              <button 
                key={t.id}
                onClick={() => setTemplate(t.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${template === t.id ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {t.name}
              </button>
            ))}
          </div>

          <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary/5" onClick={() => setAtsOpen(true)}>
            <Target className="h-4 w-4 mr-2 hidden sm:block" /> ATS Score
          </Button>
          <Button className="bg-foreground text-background hover:bg-foreground/90 shadow-md" onClick={() => handlePrint()}>
            <Download className="h-4 w-4 mr-2" /> PDF
          </Button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Form Sidebar */}
        <div 
          className={`h-full bg-card border-r border-border shrink-0 transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-full sm:w-[450px] lg:w-[500px] translate-x-0' : 'w-0 -translate-x-full overflow-hidden'}`}
        >
          <Tabs defaultValue="personal" className="h-full flex flex-col">
            <ScrollArea className="w-full border-b border-border bg-muted/30">
              <TabsList className="h-12 w-full justify-start rounded-none bg-transparent p-0 overflow-x-auto overflow-y-hidden px-2 whitespace-nowrap hide-scrollbar flex-nowrap shrink-0">
                <TabsTrigger value="personal" className="data-[state=active]:bg-card rounded-t-lg border-b-2 border-transparent data-[state=active]:border-primary pb-2 rounded-b-none px-4">Personal</TabsTrigger>
                <TabsTrigger value="experience" className="data-[state=active]:bg-card rounded-t-lg border-b-2 border-transparent data-[state=active]:border-primary pb-2 rounded-b-none px-4">Experience</TabsTrigger>
                <TabsTrigger value="education" className="data-[state=active]:bg-card rounded-t-lg border-b-2 border-transparent data-[state=active]:border-primary pb-2 rounded-b-none px-4">Education</TabsTrigger>
                <TabsTrigger value="skills" className="data-[state=active]:bg-card rounded-t-lg border-b-2 border-transparent data-[state=active]:border-primary pb-2 rounded-b-none px-4">Skills</TabsTrigger>
                <TabsTrigger value="order" className="data-[state=active]:bg-card rounded-t-lg border-b-2 border-transparent data-[state=active]:border-primary pb-2 rounded-b-none px-4">Order</TabsTrigger>
              </TabsList>
            </ScrollArea>
            
            <ScrollArea className="flex-1 p-6">
              <TabsContent value="personal" className="mt-0 outline-none">
                <PersonalInfoForm data={data.personalInfo} onChange={(v) => updateSection('personalInfo', v)} />
              </TabsContent>
              <TabsContent value="experience" className="mt-0 outline-none">
                <ExperienceForm data={data.workExperience} onChange={(v) => updateSection('workExperience', v)} />
              </TabsContent>
              <TabsContent value="education" className="mt-0 outline-none">
                <EducationForm data={data.education} onChange={(v) => updateSection('education', v)} />
              </TabsContent>
              <TabsContent value="skills" className="mt-0 outline-none">
                <SkillsForm data={data.skills} onChange={(v) => updateSection('skills', v)} />
              </TabsContent>
              <TabsContent value="order" className="mt-0 outline-none">
                <SectionOrderForm data={data.sectionOrder} onChange={(v) => updateSection('sectionOrder', v)} />
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </div>

        {/* Toggle Sidebar Button */}
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-card border border-border border-l-0 rounded-r-xl p-1.5 shadow-md text-muted-foreground hover:text-foreground hidden sm:block"
          style={{ left: sidebarOpen ? '500px' : '0' }}
        >
          {sidebarOpen ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
        </button>

        {/* Right Preview Panel */}
        <div className="flex-1 bg-muted/30 overflow-y-auto p-4 sm:p-8 flex justify-center print:p-0 print:bg-white relative">
          {/* We scale the preview down slightly on smaller screens to fit nicely without horizontal scrolling if possible, 
              but since it's A4 size, we'll let it use natural width and rely on flex center. */}
          <div className="shadow-2xl bg-white border border-border/50 print:border-none print:shadow-none" id="print-resume-container">
             <ResumePreview ref={printRef} data={data} template={template} />
          </div>
        </div>
      </div>

      <AtsAnalyzer open={atsOpen} onOpenChange={setAtsOpen} resumeId={initialResume.id} />
    </div>
  );
}
