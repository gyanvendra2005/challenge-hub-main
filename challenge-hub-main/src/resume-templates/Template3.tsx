import { ResumeData } from "../assets/dummy/dummy";

interface Template3Props {
  resumeData: ResumeData;
}

const Template3 = ({ resumeData }: Template3Props) => {
  if (!resumeData) return null;

  return (
    <div className="bg-white text-black p-8 shadow-lg" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Header - Centered */}
      <div className="text-center mb-6 pb-4 border-b-2 border-gray-300">
        <h1 className="text-4xl font-bold mb-1" style={{ color: resumeData.themeColor }}>
          {resumeData.firstName} {resumeData.lastName}
        </h1>
        <p className="text-base mb-2 text-gray-700">{resumeData.jobTitle}</p>
        <div className="flex justify-center flex-wrap gap-3 text-xs text-gray-600">
          <span>{resumeData.email}</span>
          <span>•</span>
          <span>{resumeData.phone}</span>
          <span>•</span>
          <span>{resumeData.address}</span>
        </div>
      </div>

      {/* Summary */}
      {resumeData.summery && (
        <div className="mb-5">
          <h2 className="text-base font-bold mb-2 uppercase tracking-wide" style={{ color: resumeData.themeColor }}>
            Summary
          </h2>
          <div className="border-l-4 pl-3" style={{ borderColor: resumeData.themeColor }}>
            <p className="text-xs leading-relaxed text-gray-800">{resumeData.summery}</p>
          </div>
        </div>
      )}

      {/* Experience */}
      {resumeData.experience && resumeData.experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-base font-bold mb-2 uppercase tracking-wide" style={{ color: resumeData.themeColor }}>
            Professional Experience
          </h2>
          <div className="border-l-4 pl-3 space-y-4" style={{ borderColor: resumeData.themeColor }}>
            {resumeData.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="text-sm font-bold">{exp.title}</h3>
                    <p className="text-xs italic text-gray-700">{exp.companyName}, {exp.city}, {exp.state}</p>
                  </div>
                  <p className="text-xs text-gray-600">
                    {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                  </p>
                </div>
                <p className="text-xs mt-1 whitespace-pre-line text-gray-800">{exp.workSummery}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {resumeData.education && resumeData.education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-base font-bold mb-2 uppercase tracking-wide" style={{ color: resumeData.themeColor }}>
            Education
          </h2>
          <div className="border-l-4 pl-3 space-y-3" style={{ borderColor: resumeData.themeColor }}>
            {resumeData.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold">{edu.degree} in {edu.major}</h3>
                    <p className="text-xs italic text-gray-700">{edu.universityName}</p>
                  </div>
                  <p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {resumeData.skills && resumeData.skills.length > 0 && (
        <div>
          <h2 className="text-base font-bold mb-2 uppercase tracking-wide" style={{ color: resumeData.themeColor }}>
            Skills
          </h2>
          <div className="border-l-4 pl-3" style={{ borderColor: resumeData.themeColor }}>
            <div className="grid grid-cols-2 gap-2">
              {resumeData.skills.map((skill) => (
                <div key={skill.id} className="text-xs">
                  • <span className="font-semibold">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template3;
