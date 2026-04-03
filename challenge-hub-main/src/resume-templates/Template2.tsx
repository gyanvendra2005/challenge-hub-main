import { ResumeData } from "../assets/dummy/dummy";

interface Template2Props {
  resumeData: ResumeData;
}

const Template2 = ({ resumeData }: Template2Props) => {
  if (!resumeData) return null;

  return (
    <div className="bg-white text-black flex" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Left Sidebar */}
      <div className="w-1/3 p-6" style={{ backgroundColor: resumeData.themeColor }}>
        <div className="text-white">
          {/* Name */}
          <h1 className="text-2xl font-bold mb-1">
            {resumeData.firstName}
          </h1>
          <h1 className="text-2xl font-bold mb-3">
            {resumeData.lastName}
          </h1>
          <p className="text-sm mb-6 opacity-90">{resumeData.jobTitle}</p>

          {/* Contact */}
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase mb-2 border-b border-white/30 pb-1">Contact</h2>
            <div className="space-y-1 text-xs">
              <p className="break-words">{resumeData.email}</p>
              <p>{resumeData.phone}</p>
              <p className="text-xs">{resumeData.address}</p>
            </div>
          </div>

          {/* Skills */}
          {resumeData.skills && resumeData.skills.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase mb-2 border-b border-white/30 pb-1">Skills</h2>
              <div className="space-y-2">
                {resumeData.skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="flex justify-between text-xs mb-1">
                      <span>{skill.name}</span>
                      <span>{skill.rating}%</span>
                    </div>
                    <div className="w-full bg-white/30 rounded-full h-1.5">
                      <div
                        className="bg-white h-1.5 rounded-full"
                        style={{ width: `${skill.rating}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Content */}
      <div className="w-2/3 p-6">
        {/* Summary */}
        {resumeData.summery && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase mb-2" style={{ color: resumeData.themeColor }}>
              Profile
            </h2>
            <p className="text-xs leading-relaxed text-gray-800">{resumeData.summery}</p>
          </div>
        )}

        {/* Experience */}
        {resumeData.experience && resumeData.experience.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase mb-2" style={{ color: resumeData.themeColor }}>
              Experience
            </h2>
            {resumeData.experience.map((exp) => (
              <div key={exp.id} className="mb-3">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="text-sm font-bold">{exp.title}</h3>
                    <p className="text-xs text-gray-700">{exp.companyName} • {exp.city}, {exp.state}</p>
                  </div>
                  <p className="text-xs text-gray-600 whitespace-nowrap">
                    {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                  </p>
                </div>
                <p className="text-xs whitespace-pre-line text-gray-800">{exp.workSummery}</p>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {resumeData.education && resumeData.education.length > 0 && (
          <div>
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
                  <p className="text-xs text-gray-600 whitespace-nowrap">{edu.startDate} - {edu.endDate}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Template2;
