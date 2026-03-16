import React from "react";
import { Link, useLocation } from "wouter";
import { useListResumes, useDeleteResume } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { FileText, Plus, Edit2, Trash2, LayoutTemplate } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardFooter, CardContent } from "@/components/ui/card";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: resumes, isLoading } = useListResumes();
  const { mutate: deleteResume } = useDeleteResume();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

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
          <Button onClick={() => setLocation("/new")} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm hover:shadow transition-all">
            <Plus className="w-4 h-4 mr-2" /> Create Resume
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-display font-bold text-foreground">Your Resumes</h2>
            <p className="text-muted-foreground mt-1">Manage and edit your professional profiles</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : resumes?.length === 0 ? (
          <div className="text-center py-24 bg-card rounded-3xl border border-dashed border-border/60 shadow-sm">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No resumes yet</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">Create your first resume to start applying for your dream jobs with a professional edge.</p>
            <Button size="lg" onClick={() => setLocation("/new")}>Start Building</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {resumes?.map((resume) => (
              <Card key={resume.id} className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 bg-card rounded-2xl flex flex-col">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div className="bg-primary/10 p-2.5 rounded-xl text-primary">
                      <LayoutTemplate className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 bg-secondary text-secondary-foreground rounded-full capitalize">
                      {resume.template}
                    </span>
                  </div>
                  <CardTitle className="text-lg mt-4 truncate">{resume.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 pb-2">
                  <p className="text-sm text-muted-foreground">
                    Last updated: {format(new Date(resume.updatedAt), 'MMM d, yyyy')}
                  </p>
                </CardContent>
                <CardFooter className="pt-4 border-t border-border/30 bg-muted/20 flex justify-between gap-2">
                  <Button variant="default" className="flex-1 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary" onClick={() => setLocation(`/builder/${resume.id}`)}>
                    <Edit2 className="w-4 h-4 mr-2" /> Edit
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 shrink-0" onClick={() => handleDelete(resume.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
