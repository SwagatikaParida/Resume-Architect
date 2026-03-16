import React from "react";
import { ResumeData } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

interface FormProps<K extends keyof ResumeData> {
  data: ResumeData[K];
  onChange: (data: ResumeData[K]) => void;
}

export function PersonalInfoForm({ data, onChange }: FormProps<'personalInfo'>) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Full Name</Label>
          <Input name="fullName" value={data.fullName || ''} onChange={handleChange} placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <Label>Job Title</Label>
          <Input name="jobTitle" value={data.jobTitle || ''} onChange={handleChange} placeholder="Software Engineer" />
        </div>
        <div className="space-y-2">
          <Label>Email</Label>
          <Input name="email" type="email" value={data.email || ''} onChange={handleChange} placeholder="john@example.com" />
        </div>
        <div className="space-y-2">
          <Label>Phone</Label>
          <Input name="phone" value={data.phone || ''} onChange={handleChange} placeholder="+1 234 567 890" />
        </div>
        <div className="space-y-2">
          <Label>Location</Label>
          <Input name="location" value={data.location || ''} onChange={handleChange} placeholder="City, Country" />
        </div>
        <div className="space-y-2">
          <Label>Website</Label>
          <Input name="website" value={data.website || ''} onChange={handleChange} placeholder="https://..." />
        </div>
        <div className="space-y-2">
          <Label>LinkedIn</Label>
          <Input name="linkedin" value={data.linkedin || ''} onChange={handleChange} placeholder="linkedin.com/in/..." />
        </div>
        <div className="space-y-2">
          <Label>GitHub</Label>
          <Input name="github" value={data.github || ''} onChange={handleChange} placeholder="github.com/..." />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Professional Summary</Label>
        <Textarea 
          name="summary" 
          value={data.summary || ''} 
          onChange={handleChange} 
          placeholder="Brief overview of your experience and goals..."
          className="min-h-[120px]"
        />
      </div>
    </div>
  );
}

export function ExperienceForm({ data = [], onChange }: FormProps<'workExperience'>) {
  const addExperience = () => {
    onChange([...data, { id: uuidv4(), company: "", position: "", startDate: "", highlights: [] }]);
  };

  const updateExperience = (id: string, field: string, value: any) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const removeExperience = (id: string) => {
    onChange(data.filter(item => item.id !== id));
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    const items = Array.from(data);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    onChange(items);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="experience-list">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
              {data.map((exp, index) => (
                <Draggable key={exp.id} draggableId={exp.id} index={index}>
                  {(provided) => (
                    <div 
                      ref={provided.innerRef} 
                      {...provided.draggableProps} 
                      className="bg-card border border-border rounded-xl p-5 shadow-sm relative group"
                    >
                      <div 
                        {...provided.dragHandleProps}
                        className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-grab"
                      >
                        <GripVertical className="h-5 w-5" />
                      </div>
                      
                      <div className="pl-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold">{exp.company || 'New Experience'}</h4>
                          <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={() => removeExperience(exp.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Company</Label>
                            <Input value={exp.company} onChange={e => updateExperience(exp.id, 'company', e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label>Position</Label>
                            <Input value={exp.position} onChange={e => updateExperience(exp.id, 'position', e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label>Start Date</Label>
                            <Input value={exp.startDate} onChange={e => updateExperience(exp.id, 'startDate', e.target.value)} placeholder="MM/YYYY" />
                          </div>
                          <div className="space-y-2">
                            <Label>End Date</Label>
                            <div className="flex items-center gap-2">
                              <Input disabled={exp.current} value={exp.current ? '' : exp.endDate} onChange={e => updateExperience(exp.id, 'endDate', e.target.value)} placeholder="MM/YYYY" />
                              <label className="flex items-center gap-2 text-sm whitespace-nowrap">
                                <input type="checkbox" checked={exp.current || false} onChange={e => updateExperience(exp.id, 'current', e.target.checked)} className="rounded border-gray-300 text-primary focus:ring-primary" />
                                Current
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Description / Highlights</Label>
                          <Textarea 
                            value={(exp.highlights || []).join('\n')} 
                            onChange={e => updateExperience(exp.id, 'highlights', e.target.value.split('\n').filter(Boolean))} 
                            placeholder="Add bullet points separated by new lines"
                            className="min-h-[100px]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      
      <Button variant="outline" className="w-full border-dashed" onClick={addExperience}>
        <Plus className="mr-2 h-4 w-4" /> Add Experience
      </Button>
    </div>
  );
}

// Similar implementation for Education
export function EducationForm({ data = [], onChange }: FormProps<'education'>) {
  const addEducation = () => {
    onChange([...data, { id: uuidv4(), institution: "", degree: "", startDate: "" }]);
  };

  const updateEducation = (id: string, field: string, value: any) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const removeEducation = (id: string) => {
    onChange(data.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      {data.map((edu) => (
        <div key={edu.id} className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <h4 className="font-semibold">{edu.institution || 'New Education'}</h4>
            <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={() => removeEducation(edu.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Institution</Label>
              <Input value={edu.institution} onChange={e => updateEducation(edu.id, 'institution', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Degree / Certificate</Label>
              <Input value={edu.degree} onChange={e => updateEducation(edu.id, 'degree', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Field of Study</Label>
              <Input value={edu.field || ''} onChange={e => updateEducation(edu.id, 'field', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>GPA (Optional)</Label>
              <Input value={edu.gpa || ''} onChange={e => updateEducation(edu.id, 'gpa', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Start Date</Label>
              <Input value={edu.startDate} onChange={e => updateEducation(edu.id, 'startDate', e.target.value)} placeholder="YYYY" />
            </div>
            <div className="space-y-2">
              <Label>End Date</Label>
              <Input value={edu.endDate || ''} onChange={e => updateEducation(edu.id, 'endDate', e.target.value)} placeholder="YYYY" />
            </div>
          </div>
        </div>
      ))}
      <Button variant="outline" className="w-full border-dashed" onClick={addEducation}>
        <Plus className="mr-2 h-4 w-4" /> Add Education
      </Button>
    </div>
  );
}


export function SkillsForm({ data = [], onChange }: FormProps<'skills'>) {
  const addSkill = () => {
    onChange([...data, { id: uuidv4(), name: "", level: 3 }]);
  };

  const updateSkill = (id: string, field: string, value: any) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const removeSkill = (id: string) => {
    onChange(data.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map((skill) => (
          <div key={skill.id} className="bg-card border border-border rounded-xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex-1 space-y-3">
              <Input value={skill.name} onChange={e => updateSkill(skill.id, 'name', e.target.value)} placeholder="Skill name" className="h-8" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Level</span>
                <input 
                  type="range" 
                  min="1" max="5" 
                  value={skill.level} 
                  onChange={e => updateSkill(skill.id, 'level', parseInt(e.target.value))}
                  className="w-24 accent-primary" 
                />
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-destructive h-8 w-8 shrink-0" onClick={() => removeSkill(skill.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
      <Button variant="outline" className="w-full border-dashed" onClick={addSkill}>
        <Plus className="mr-2 h-4 w-4" /> Add Skill
      </Button>
    </div>
  );
}

export function SectionOrderForm({ data = [], onChange }: FormProps<'sectionOrder'>) {
  const sectionsMap: Record<string, string> = {
    'workExperience': 'Work Experience',
    'education': 'Education',
    'skills': 'Skills',
    'projects': 'Projects',
    'certifications': 'Certifications',
    'languages': 'Languages'
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    const items = Array.from(data);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    onChange(items);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300 max-w-md">
      <p className="text-sm text-muted-foreground mb-4">Drag and drop to reorder how sections appear on your resume.</p>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="sections-list">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
              {data.map((sectionId, index) => (
                <Draggable key={sectionId} draggableId={sectionId} index={index}>
                  {(provided) => (
                    <div 
                      ref={provided.innerRef} 
                      {...provided.draggableProps} 
                      {...provided.dragHandleProps}
                      className="bg-card border border-border rounded-lg p-3 shadow-sm flex items-center gap-3 cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors"
                    >
                      <GripVertical className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium text-foreground">{sectionsMap[sectionId] || sectionId}</span>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
