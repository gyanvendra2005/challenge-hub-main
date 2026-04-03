import { ResumeData } from "../assets/dummy/dummy";

interface Template4Props {
  resumeData: ResumeData;
}

const Template4 = ({ resumeData }: Template4Props) => {
  if (!resumeData) return null;

  return (
    <div className="bg-white text-black p-8 shadow-lg" style={{ fontFamily: 'Calibri, sans-serif' }}>
      {/* Header - Modern Minimal */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold mb-1">
          {resumeData.firstName} {resumeData.lastName}
        </h1>
        <div className="flex items-center gap-3 mb-3">
          <div className="h-1 w-16 rounded" style={{ backgroundColor: resumeData.themeColor }}></div>
          <p className="text-sm text-gray-700 uppercase tracking-wider">{resumeData.jobTitle}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-gray-600">
          <span>{resumeData.email}</span>
          <span>|</span>
          <span>{resumeData.phone}</span>
          <span>|</span>
          <span>{resumeData.address}</span>
        </div>
      </div>

      {/* Summary */}
      {resumeData.summery && (
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-6 w-1 rounded" style={{ backgroundColor: resumeData.themeColor }}></div>
            <h2 className="text-sm font-bold uppercase tracking-wide">Professional Summary</h2>
          </div>
          <p className="text-xs leading-relaxed text-gray-800 ml-3">{resumeData.summery}</p>
        </div>
      )}

      {/* Experience */}
      {resumeData.experience && resumeData.experience.length > 0 && (
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-6 w-1 rounded" style={{ backgroundColor: resumeData.themeColor }}></div>
            <h2 className="text-sm font-bold uppercase tracking-wide">Work Experience</h2>
          </div>
          <div className="ml-3 space-y-4">
            {resumeData.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="text-sm font-bold">{exp.title}</h3>
                    <p className="text-xs text-gray-700">
                      <span className="font-semibold">{exp.companyName}</span> - {exp.city}, {exp.state}
                    </p>
                  </div>
                  <div 
                    className="text-xs px-2 py-0.5 rounded text-white whitespace-nowrap"
                    style={{ backgroundColor: resumeData.themeColor }}
                  >
                    {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                  </div>
                </div>
                <p className="text-xs mt-1 whitespace-pre-line text-gray-800">{exp.workSummery}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education & Skills Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Education */}
        {resumeData.education && resumeData.education.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-6 w-1 rounded" style={{ backgroundColor: resumeData.themeColor }}></div>
              <h2 className="text-sm font-bold uppercase tracking-wide">Education</h2>
            </div>
            <div className="ml-3 space-y-3">
              {resumeData.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="text-sm font-bold">{edu.degree}</h3>
                  <p className="text-xs text-gray-700">{edu.major}</p>
                  <p className="text-xs text-gray-600">{edu.universityName}</p>
                  <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {resumeData.skills && resumeData.skills.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-6 w-1 rounded" style={{ backgroundColor: resumeData.themeColor }}></div>
              <h2 className="text-sm font-bold uppercase tracking-wide">Technical Skills</h2>
            </div>
            <div className="ml-3 space-y-2">
              {resumeData.skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-2">
                  <div className="w-20 text-xs font-semibold">{skill.name}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${skill.rating}%`,
                        backgroundColor: resumeData.themeColor 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Template4;
