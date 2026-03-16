import { useState, useEffect, useRef } from "react";
import { useDebounce } from "use-debounce";
import { ResumeData } from "@workspace/api-client-react";
import { useUpdateResume } from "@workspace/api-client-react";

interface UseResumeStateProps {
  initialData: ResumeData;
  initialTitle: string;
  initialTemplate: string;
  resumeId: number;
}

export function useResumeState({ initialData, initialTitle, initialTemplate, resumeId }: UseResumeStateProps) {
  const [data, setData] = useState<ResumeData>(initialData);
  const [title, setTitle] = useState(initialTitle);
  const [template, setTemplate] = useState(initialTemplate);

  // Debounce the entire state for auto-saving
  const [debouncedData] = useDebounce(data, 1500);
  const [debouncedTitle] = useDebounce(title, 1000);
  const [debouncedTemplate] = useDebounce(template, 500);

  const { mutate: updateResume, isPending: isSaving } = useUpdateResume();
  
  // Track if initial load is done to prevent immediate save on mount
  const isMounted = useRef(false);

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }

    updateResume({
      id: resumeId,
      data: {
        title: debouncedTitle,
        template: debouncedTemplate,
        data: debouncedData,
      }
    });
  }, [debouncedData, debouncedTitle, debouncedTemplate, resumeId, updateResume]);

  const updateSection = <K extends keyof ResumeData>(
    section: K,
    value: ResumeData[K]
  ) => {
    setData((prev) => ({ ...prev, [section]: value }));
  };

  return {
    data,
    title,
    template,
    setData,
    setTitle,
    setTemplate,
    updateSection,
    isSaving,
  };
}
