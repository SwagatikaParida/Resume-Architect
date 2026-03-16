import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAnalyzeAtsScore } from "@workspace/api-client-react";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

interface AtsAnalyzerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resumeId: number;
}

export function AtsAnalyzer({ open, onOpenChange, resumeId }: AtsAnalyzerProps) {
  const [jobDescription, setJobDescription] = useState("");
  const { mutate: analyze, data: result, isPending } = useAnalyzeAtsScore();

  const handleAnalyze = () => {
    if (!jobDescription.trim()) return;
    analyze({ id: resumeId, data: { jobDescription } });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>ATS Resume Analyzer</DialogTitle>
          <DialogDescription>
            Paste a job description below to see how well your resume matches the requirements.
          </DialogDescription>
        </DialogHeader>

        {!result ? (
          <div className="space-y-4 py-4">
            <Textarea
              placeholder="Paste job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="min-h-[200px]"
            />
            <Button 
              onClick={handleAnalyze} 
              disabled={isPending || !jobDescription.trim()} 
              className="w-full bg-gradient-to-r from-primary to-primary/80"
            >
              {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : "Analyze Match Score"}
            </Button>
          </div>
        ) : (
          <div className="space-y-6 py-4 animate-in fade-in duration-500">
            <div className="text-center space-y-2">
              <div className="text-5xl font-display font-bold text-primary">
                {result.score}%
              </div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Match Score</p>
              <Progress value={result.score} className="h-3 w-full bg-muted" />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2 text-green-600">
                  <CheckCircle2 className="h-5 w-5" /> Matched Keywords
                </h4>
                <ul className="text-sm space-y-1">
                  {result.matchedKeywords.length > 0 
                    ? result.matchedKeywords.map((kw, i) => <li key={i} className="flex items-center before:content-['•'] before:mr-2 before:text-green-500">{kw}</li>)
                    : <li className="text-muted-foreground italic">None found</li>
                  }
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2 text-destructive">
                  <XCircle className="h-5 w-5" /> Missing Keywords
                </h4>
                <ul className="text-sm space-y-1">
                  {result.missingKeywords.length > 0
                    ? result.missingKeywords.map((kw, i) => <li key={i} className="flex items-center before:content-['•'] before:mr-2 before:text-destructive">{kw}</li>)
                    : <li className="text-muted-foreground italic">No obvious missing keywords!</li>
                  }
                </ul>
              </div>
            </div>

            {result.suggestions.length > 0 && (
              <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
                <h4 className="font-semibold text-primary mb-2">Suggestions</h4>
                <ul className="text-sm space-y-2 text-gray-700">
                  {result.suggestions.map((sug, i) => (
                    <li key={i}>{sug}</li>
                  ))}
                </ul>
              </div>
            )}

            <Button variant="outline" className="w-full" onClick={() => analyze({ id: resumeId, data: { jobDescription } })}>
              Re-analyze
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
