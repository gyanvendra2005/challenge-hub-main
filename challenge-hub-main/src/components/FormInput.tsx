import { useState, useCallback } from "react";
import { ResumeData, Experience, Education, Skill } from "../assets/dummy/dummy";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

interface FormInputProps {
  resumeData: ResumeData;
  setResumeData: (data: ResumeData) => void;
}

interface SectionProps {
  title: string;
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const Section = ({ title, isActive, onClick, children }: SectionProps) => (
  <div className="border border-gray-800 rounded-lg bg-gray-900 mb-3">
    <button
      type="button"
      onClick={onClick}
      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-800/50 transition-colors"
    >
      <h3 className="text-sm font-bold text-white">{title}</h3>
      {isActive ? (
        <ChevronUp className="h-4 w-4 text-gray-400" />
      ) : (
        <ChevronDown className="h-4 w-4 text-gray-400" />
      )}
    </button>
    {isActive && <div className="px-4 pb-4">{children}</div>}
  </div>
);

const FormInput = ({ resumeData, setResumeData }: FormInputProps) => {
  const [activeSection, setActiveSection] = useState<string>("personal");

  if (!resumeData) return null;

  const updateField = useCallback((field: keyof ResumeData, value: any) => {
    setResumeData({ ...resumeData, [field]: value });
  }, [resumeData, setResumeData]);

  const updateExperience = useCallback((id: number, field: keyof Experience, value: any) => {
    const updated = resumeData.experience.map((exp) =>
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    setResumeData({ ...resumeData, experience: updated });
  }, [resumeData, setResumeData]);

  const addExperience = useCallback(() => {
    const newExp: Experience = {
      id: Date.now(),
      title: "",
      companyName: "",
      city: "",
      state: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      workSummery: "",
    };
    setResumeData({ ...resumeData, experience: [...resumeData.experience, newExp] });
  }, [resumeData, setResumeData]);

  const deleteExperience = useCallback((id: number) => {
    setResumeData({ ...resumeData, experience: resumeData.experience.filter((exp) => exp.id !== id) });
  }, [resumeData, setResumeData]);

  const updateEducation = useCallback((id: number, field: keyof Education, value: any) => {
    const updated = resumeData.education.map((edu) =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    setResumeData({ ...resumeData, education: updated });
  }, [resumeData, setResumeData]);

  const addEducation = useCallback(() => {
    const newEdu: Education = {
      id: Date.now(),
      universityName: "",
      startDate: "",
      endDate: "",
      degree: "",
      major: "",
      description: "",
    };
    setResumeData({ ...resumeData, education: [...resumeData.education, newEdu] });
  }, [resumeData, setResumeData]);

  const deleteEducation = useCallback((id: number) => {
    setResumeData({ ...resumeData, education: resumeData.education.filter((edu) => edu.id !== id) });
  }, [resumeData, setResumeData]);

  const updateSkill = useCallback((id: number, field: keyof Skill, value: any) => {
    const updated = resumeData.skills.map((skill) =>
      skill.id === id ? { ...skill, [field]: value } : skill
    );
    setResumeData({ ...resumeData, skills: updated });
  }, [resumeData, setResumeData]);

  const addSkill = useCallback(() => {
    const newSkill: Skill = {
      id: Date.now(),
      name: "",
      rating: 50,
    };
    setResumeData({ ...resumeData, skills: [...resumeData.skills, newSkill] });
  }, [resumeData, setResumeData]);

  const deleteSkill = useCallback((id: number) => {
    setResumeData({ ...resumeData, skills: resumeData.skills.filter((skill) => skill.id !== id) });
  }, [resumeData, setResumeData]);

  return (
    <div className="space-y-3 max-h-screen overflow-y-auto pr-2">
      <h2 className="text-xl font-bold text-white mb-4">Edit Resume</h2>

      {/* Personal Information */}
      <Section
        title="Personal Information"
        isActive={activeSection === "personal"}
        onClick={() => setActiveSection(activeSection === "personal" ? "" : "personal")}
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">First Name</label>
              <Input
                value={resumeData.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                className="bg-gray-800 border-gray-700 text-sm h-9"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Last Name</label>
              <Input
                value={resumeData.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                className="bg-gray-800 border-gray-700 text-sm h-9"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Job Title</label>
            <Input
              value={resumeData.jobTitle}
              onChange={(e) => updateField("jobTitle", e.target.value)}
              className="bg-gray-800 border-gray-700 text-sm h-9"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Email</label>
            <Input
              value={resumeData.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="bg-gray-800 border-gray-700 text-sm h-9"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Phone</label>
            <Input
              value={resumeData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="bg-gray-800 border-gray-700 text-sm h-9"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Address</label>
            <Input
              value={resumeData.address}
              onChange={(e) => updateField("address", e.target.value)}
              className="bg-gray-800 border-gray-700 text-sm h-9"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Theme Color</label>
            <Input
              type="color"
              value={resumeData.themeColor}
              onChange={(e) => updateField("themeColor", e.target.value)}
              className="bg-gray-800 border-gray-700 h-9 cursor-pointer"
            />
          </div>
        </div>
      </Section>

      {/* Summary */}
      <Section
        title="Professional Summary"
        isActive={activeSection === "summary"}
        onClick={() => setActiveSection(activeSection === "summary" ? "" : "summary")}
      >
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Summary</label>
          <textarea
            value={resumeData.summery}
            onChange={(e) => updateField("summery", e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-sm text-white min-h-[100px]"
          />
        </div>
      </Section>

      {/* Experience */}
      <Section
        title="Experience"
        isActive={activeSection === "experience"}
        onClick={() => setActiveSection(activeSection === "experience" ? "" : "experience")}
      >
        <div className="space-y-4">
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="border border-gray-700 rounded-lg p-3 bg-gray-800/50">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-purple-400">Experience {index + 1}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteExperience(exp.id)}
                  className="h-7 px-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
              <div className="space-y-2">
                <Input
                  placeholder="Job Title"
                  value={exp.title}
                  onChange={(e) => updateExperience(exp.id, "title", e.target.value)}
                  className="bg-gray-800 border-gray-700 text-sm h-9"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Company"
                    value={exp.companyName}
                    onChange={(e) => updateExperience(exp.id, "companyName", e.target.value)}
                    className="bg-gray-800 border-gray-700 text-sm h-9"
                  />
                  <Input
                    placeholder="City"
                    value={exp.city}
                    onChange={(e) => updateExperience(exp.id, "city", e.target.value)}
                    className="bg-gray-800 border-gray-700 text-sm h-9"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Start Date"
                    value={exp.startDate}
                    onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                    className="bg-gray-800 border-gray-700 text-sm h-9"
                  />
                  <Input
                    placeholder="End Date"
                    value={exp.endDate}
                    onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                    disabled={exp.currentlyWorking}
                    className="bg-gray-800 border-gray-700 text-sm h-9"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs text-gray-400">
                  <input
                    type="checkbox"
                    checked={exp.currentlyWorking}
                    onChange={(e) => updateExperience(exp.id, "currentlyWorking", e.target.checked)}
                    className="rounded"
                  />
                  Currently Working
                </label>
                <textarea
                  placeholder="Work Summary"
                  value={exp.workSummery}
                  onChange={(e) => updateExperience(exp.id, "workSummery", e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-sm text-white min-h-[80px]"
                />
              </div>
            </div>
          ))}
          <Button
            onClick={addExperience}
            variant="outline"
            size="sm"
            className="w-full border-gray-700 hover:bg-purple-500/10"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Experience
          </Button>
        </div>
      </Section>

      {/* Education */}
      <Section
        title="Education"
        isActive={activeSection === "education"}
        onClick={() => setActiveSection(activeSection === "education" ? "" : "education")}
      >
        <div className="space-y-4">
          {resumeData.education.map((edu, index) => (
            <div key={edu.id} className="border border-gray-700 rounded-lg p-3 bg-gray-800/50">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-blue-400">Education {index + 1}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteEducation(edu.id)}
                  className="h-7 px-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
              <div className="space-y-2">
                <Input
                  placeholder="University Name"
                  value={edu.universityName}
                  onChange={(e) => updateEducation(edu.id, "universityName", e.target.value)}
                  className="bg-gray-800 border-gray-700 text-sm h-9"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Degree"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                    className="bg-gray-800 border-gray-700 text-sm h-9"
                  />
                  <Input
                    placeholder="Major"
                    value={edu.major}
                    onChange={(e) => updateEducation(edu.id, "major", e.target.value)}
                    className="bg-gray-800 border-gray-700 text-sm h-9"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Start Date"
                    value={edu.startDate}
                    onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                    className="bg-gray-800 border-gray-700 text-sm h-9"
                  />
                  <Input
                    placeholder="End Date"
                    value={edu.endDate}
                    onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                    className="bg-gray-800 border-gray-700 text-sm h-9"
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            onClick={addEducation}
            variant="outline"
            size="sm"
            className="w-full border-gray-700 hover:bg-blue-500/10"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Education
          </Button>
        </div>
      </Section>

      {/* Skills */}
      <Section
        title="Skills"
        isActive={activeSection === "skills"}
        onClick={() => setActiveSection(activeSection === "skills" ? "" : "skills")}
      >
        <div className="space-y-3">
          {resumeData.skills.map((skill, index) => (
            <div key={skill.id} className="flex items-center gap-2">
              <Input
                placeholder="Skill Name"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                className="bg-gray-800 border-gray-700 text-sm h-9 flex-1"
              />
              <Input
                type="number"
                min="0"
                max="100"
                value={skill.rating}
                onChange={(e) => updateSkill(skill.id, "rating", parseInt(e.target.value))}
                className="bg-gray-800 border-gray-700 text-sm h-9 w-16"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => deleteSkill(skill.id)}
                className="h-9 px-2 text-red-400 hover:text-red-300"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          ))}
          <Button
            onClick={addSkill}
            variant="outline"
            size="sm"
            className="w-full border-gray-700 hover:bg-green-500/10"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Skill
          </Button>
        </div>
      </Section>
    </div>
  );
};

export default FormInput;