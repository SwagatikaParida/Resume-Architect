import React, { useState } from "react";
import { useLocation } from "wouter";
import { useCreateResume } from "@workspace/api-client-react";
import { TEMPLATES, DEFAULT_RESUME_DATA } from "@/lib/constants";
import { ArrowLeft, Layout, Sparkles, Briefcase, Paintbrush, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function NewResume() {
  const [, setLocation] = useLocation();
  const { mutate: createResume, isPending } = useCreateResume();
  const [selectedTemplate, setSelectedTemplate] = useState<string>("modern");

  const handleCreate = () => {
    createResume(
      {
        data: {
          title: `My ${selectedTemplate.charAt(0).toUpperCase() + selectedTemplate.slice(1)} Resume`,
          template: selectedTemplate,
          data: DEFAULT_RESUME_DATA
        }
      },
      {
        onSuccess: (data) => {
          setLocation(`/builder/${data.id}`);
        }
      }
    );
  };

  const icons: Record<string, React.ReactNode> = {
    modern: <Sparkles className="w-6 h-6" />,
    classic: <Layout className="w-6 h-6" />,
    minimal: <div className="font-serif text-lg font-bold">M</div>,
    executive: <Briefcase className="w-6 h-6" />,
    creative: <Paintbrush className="w-6 h-6" />,
    tech: <Terminal className="w-6 h-6" />
  };

  const previewStyles: Record<string, string> = {
    modern: "bg-white border-l-8 border-primary",
    classic: "bg-[#f8f9fa] border-t-8 border-slate-800",
    minimal: "bg-white border-4 border-black",
    executive: "bg-zinc-50 border-x-8 border-[#C9A84C]",
    creative: "bg-gradient-to-br from-purple-50 to-pink-50 border-l-[16px] border-purple-600",
    tech: "bg-[#1a1a2e] border-l-4 border-[#00d26a]"
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-primary/5 blur-3xl rounded-full opacity-50 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 py-12 relative z-10 flex-1 w-full">
        <Button variant="ghost" onClick={() => setLocation("/")} className="mb-8 hover:bg-black/5">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Button>

        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            Choose Your Starting Point
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Select a professionally designed template. You can easily switch templates later without losing your data.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
        >
          {TEMPLATES.map((tpl) => {
            const isSelected = selectedTemplate === tpl.id;
            return (
              <motion.div 
                key={tpl.id} 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className={`group cursor-pointer bg-card rounded-3xl border-2 transition-all duration-300 flex flex-col p-6
                  ${isSelected ? 'border-primary shadow-xl shadow-primary/20 scale-[1.02] ring-4 ring-primary/10' : 'border-border/50 hover:border-primary/40 hover:shadow-lg'}`}
                onClick={() => setSelectedTemplate(tpl.id)}
              >
                {/* Miniature Preview */}
                <div className={`w-full aspect-[1/1.2] rounded-xl mb-6 shadow-inner flex items-center justify-center p-4 ${previewStyles[tpl.id] || "bg-white"}`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${tpl.id === 'tech' ? 'bg-white/10 text-[#00d26a]' : 'bg-black/5 text-slate-700'}`}>
                    {icons[tpl.id]}
                  </div>
                </div>
                
                <h3 className="text-2xl font-display font-bold text-foreground mb-2 capitalize flex items-center justify-between">
                  {tpl.name}
                  {isSelected && <span className="w-3 h-3 rounded-full bg-primary animate-pulse" />}
                </h3>
                <p className="text-muted-foreground text-sm flex-1">{tpl.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      
      {/* Sticky Bottom Bar */}
      <div className="sticky bottom-0 w-full bg-background/80 backdrop-blur-md border-t border-border p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Selected Template</p>
            <p className="text-lg font-bold capitalize font-display text-primary">{selectedTemplate}</p>
          </div>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-14 px-8 text-lg font-semibold"
            onClick={handleCreate}
            disabled={isPending}
          >
            {isPending ? "Creating..." : "Use This Template →"}
          </Button>
        </div>
      </div>
    </div>
  );
}
