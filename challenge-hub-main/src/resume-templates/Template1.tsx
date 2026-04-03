import { ResumeData } from "../assets/dummy/dummy";

interface Template1Props {
  resumeData: ResumeData;
}

const Template1 = ({ resumeData }: Template1Props) => {
  if (!resumeData) return null;

  return (
    <div className="bg-white text-black p-8 shadow-lg" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div className="border-b-2 pb-4 mb-4" style={{ borderColor: resumeData.themeColor }}>
        <h1 className="text-3xl font-bold uppercase tracking-wide">
          {resumeData.firstName} {resumeData.lastName}
        </h1>
        <p className="text-lg mt-1" style={{ color: resumeData.themeColor }}>
          {resumeData.jobTitle}
        </p>
        <div className="flex flex-wrap gap-4 text-xs mt-2 text-gray-700">
          <span>{resumeData.email}</span>
          <span>{resumeData.phone}</span>
          <span>{resumeData.address}</span>
        </div>
      </div>

      {/* Summary */}
      {resumeData.summery && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase mb-2" style={{ color: resumeData.themeColor }}>
            Professional Summary
          </h2>
          <p className="text-xs leading-relaxed text-gray-800">{resumeData.summery}</p>
        </div>
      )}

      {/* Experience */}
      {resumeData.experience && resumeData.experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase mb-2" style={{ color: resumeData.themeColor }}>
            Professional Experience
          </h2>
          {resumeData.experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold">{exp.title}</h3>
                  <p className="text-xs text-gray-700">{exp.companyName} • {exp.city}, {exp.state}</p>
                </div>
                <p className="text-xs text-gray-600">
                  {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                </p>
              </div>
              <p className="text-xs mt-1 whitespace-pre-line text-gray-800">{exp.workSummery}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {resumeData.education && resumeData.education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase mb-2" style={{ color: resumeData.themeColor }}>
            Education
          </h2>
          {resumeData.education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold">{edu.degree} in {edu.major}</h3>
                  <p className="text-xs text-gray-700">{edu.universityName}</p>
                </div>
                <p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p>
              </div>
              {edu.description && (
                <p className="text-xs mt-1 text-gray-800">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {resumeData.skills && resumeData.skills.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase mb-2" style={{ color: resumeData.themeColor }}>
            Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {resumeData.skills.map((skill) => (
              <div key={skill.id} className="text-xs">
                <span className="font-semibold">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Template1;
