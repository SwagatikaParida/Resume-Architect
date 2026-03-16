import React from "react";
import { useLocation } from "wouter";
import { useCreateResume } from "@workspace/api-client-react";
import { TEMPLATES, DEFAULT_RESUME_DATA } from "@/lib/constants";
import { ArrowLeft, Layout, Sparkles, CircleMinus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NewResume() {
  const [, setLocation] = useLocation();
  const { mutate: createResume, isPending } = useCreateResume();

  const handleSelectTemplate = (templateId: string) => {
    createResume(
      {
        data: {
          title: `My ${templateId.charAt(0).toUpperCase() + templateId.slice(1)} Resume`,
          template: templateId,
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
    modern: <Sparkles className="w-8 h-8" />,
    classic: <Layout className="w-8 h-8" />,
    minimal: <div className="font-serif text-2xl font-bold">M</div>
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-primary/5 blur-3xl rounded-full opacity-50 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 py-12 relative z-10">
        <Button variant="ghost" onClick={() => setLocation("/")} className="mb-8 hover:bg-black/5">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Button>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Choose Your Starting Point</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Select a professionally designed template. You can easily switch templates later without losing your data.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEMPLATES.map((tpl) => (
            <div 
              key={tpl.id} 
              className="group relative bg-card rounded-3xl border border-border/50 p-8 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 flex flex-col text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-20 h-20 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {icons[tpl.id]}
              </div>
              
              <h3 className="text-2xl font-display font-bold text-foreground mb-3 capitalize">{tpl.name}</h3>
              <p className="text-muted-foreground flex-1 mb-8">{tpl.description}</p>
              
              <Button 
                size="lg" 
                className="w-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground shadow-lg transition-colors relative z-10"
                onClick={() => handleSelectTemplate(tpl.id)}
                disabled={isPending}
              >
                {isPending ? "Creating..." : "Use Template"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
