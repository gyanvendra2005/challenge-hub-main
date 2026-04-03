import { useState, useEffect } from "react";
import dummyData from "../assets/dummy/dummy";
import FormInput from "../components/FormInput";
import ResumePreview from "../components/ResumePriview";
import { ResumeData } from "../assets/dummy/dummy";
import { FileText } from "lucide-react";

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);

  useEffect(() => {
    setResumeData(dummyData);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto py-6 px-4">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">ATS Resume Builder</h1>
              <p className="text-xs text-gray-400">Create professional, ATS-optimized resumes</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Section */}
          <div className="order-2 lg:order-1">
            {resumeData && (
              <FormInput resumeData={resumeData} setResumeData={setResumeData} />
            )}
          </div>

          {/* Preview Section */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-6 lg:self-start">
            {resumeData && <ResumePreview resumeData={resumeData} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
