import React, { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useListResumes, useDeleteResume } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { FileText, Plus, Edit2, Trash2, LayoutTemplate, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardFooter, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const { data: resumes, isLoading } = useListResumes();
  const { mutate: deleteResume } = useDeleteResume();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<{name: string, email: string} | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("resumeforge_user");
    if (!storedUser) {
      setLocation("/landing");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [setLocation]);

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this resume?")) {
      deleteResume(
        { id },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/resumes"] });
          }
        }
      );
    }
  };

  if (!user) return null;

  const firstName = user.name ? user.name.split(' ')[0] : 'User';
  const initials = user.name ? user.name[0].toUpperCase() : 'U';
  const totalResumes = resumes?.length || 0;
  const lastEdited = resumes?.length ? format(new Date(Math.max(...resumes.map(r => new Date(r.updatedAt).getTime()))), 'MMM d, yyyy') : 'Never';

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <FileText className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold font-display tracking-tight text-foreground">ResumeForge</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={() => setLocation("/profile")} variant="ghost" className="rounded-full w-10 h-10 p-0 bg-muted/50 hover:bg-muted border border-border">
              {initials}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-display font-bold text-foreground">Good morning, {firstName}!</h2>
            <p className="text-muted-foreground mt-1">Manage and edit your professional profiles</p>
          </div>
          
          <div className="flex gap-4 items-center bg-card p-3 rounded-2xl border border-border/50 shadow-sm">
            <div className="px-4 border-r border-border/50">
              <div className="text-2xl font-bold text-primary">{totalResumes}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Resumes</div>
            </div>
            <div className="px-4">
              <div className="text-sm font-semibold text-foreground">{lastEdited}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Last Edited</div>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            {/* Always show Add New card first */}
            <motion.div variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}>
              <button 
                onClick={() => setLocation("/new")}
                className="w-full h-full min-h-[280px] bg-card/30 border-2 border-dashed border-primary/30 rounded-3xl flex flex-col items-center justify-center hover:bg-primary/5 hover:border-primary/50 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <Plus className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground">New Resume</h3>
                <p className="text-sm text-muted-foreground mt-2">Start from a template</p>
              </button>
            </motion.div>

            <AnimatePresence>
              {resumes?.map((resume) => (
                <motion.div
                  key={resume.id}
                  variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  layout
                >
                  <Card className="group h-full overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 bg-card rounded-3xl flex flex-col min-h-[280px]">
                    <CardHeader className="pb-4 relative">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full pointer-events-none" />
                      <div className="flex justify-between items-start relative z-10">
                        <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                          <LayoutTemplate className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold px-3 py-1 bg-secondary text-secondary-foreground rounded-full capitalize">
                          {resume.template}
                        </span>
                      </div>
                      <CardTitle className="text-xl mt-6 truncate font-display">{resume.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 pb-2">
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Edit2 className="w-3 h-3" />
                        Edited {format(new Date(resume.updatedAt), 'MMM d, yyyy')}
                      </p>
                    </CardContent>
                    <CardFooter className="pt-4 border-t border-border/30 bg-muted/20 flex justify-between gap-2 p-4">
                      <Button variant="default" className="flex-1 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary font-semibold" onClick={() => setLocation(`/builder/${resume.id}`)}>
                        <Edit2 className="w-4 h-4 mr-2" /> Open
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 shrink-0" onClick={() => handleDelete(resume.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </div>
  );
}
