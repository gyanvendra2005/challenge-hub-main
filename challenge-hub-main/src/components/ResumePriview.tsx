import { useState } from "react";
import { ResumeData } from "../assets/dummy/dummy";
import Template1 from "../resume-templates/Template1";
import Template2 from "../resume-templates/Template2";
import Template3 from "../resume-templates/Template3";
import Template4 from "../resume-templates/Template4";
import { Button } from "./ui/button";
import { Download, FileText } from "lucide-react";

interface ResumePreviewProps {
  resumeData: ResumeData;
}

const templates = [
  { id: 1, name: "Classic", component: Template1, preview: "Traditional layout with clean lines" },
  { id: 2, name: "Modern", component: Template2, preview: "Two-column design with sidebar" },
  { id: 3, name: "Professional", component: Template3, preview: "Centered header with elegant styling" },
  { id: 4, name: "Minimal", component: Template4, preview: "Contemporary with accent bars" },
];

const ResumePreview = ({ resumeData }: ResumePreviewProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState(1);

  if (!resumeData) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>Loading resume preview...</p>
      </div>
    );
  }

  const TemplateComponent = templates.find((t) => t.id === selectedTemplate)?.component || Template1;

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {/* Template Selector */}
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-white">Choose Template</h3>
          <Button
            onClick={handleDownload}
            size="sm"
            className="gap-2 bg-purple-600 hover:bg-purple-700"
          >
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={`p-3 rounded-lg border-2 transition-all text-left ${
                selectedTemplate === template.id
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-gray-700 bg-gray-800 hover:border-gray-600"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <FileText className={`h-4 w-4 ${selectedTemplate === template.id ? "text-purple-400" : "text-gray-400"}`} />
                <span className={`text-xs font-bold ${selectedTemplate === template.id ? "text-purple-400" : "text-white"}`}>
                  {template.name}
                </span>
              </div>
              <p className="text-[10px] text-gray-400">{template.preview}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Resume Preview */}
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden" style={{ aspectRatio: '8.5/11' }}>
        <div className="w-full h-full overflow-auto" id="resume-preview">
          <TemplateComponent resumeData={resumeData} />
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #resume-preview, #resume-preview * {
            visibility: visible;
          }
          #resume-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default ResumePreview;

