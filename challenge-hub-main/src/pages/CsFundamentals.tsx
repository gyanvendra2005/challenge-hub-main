import { Link } from "react-router-dom";
import { Code, Database, Cpu, Network, BookOpen, ArrowRight } from "lucide-react";

const SubjectCard = ({
  title,
  description,
  icon: Icon,
  color,
  questionsCount,
  link,
  gradient
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  questionsCount: number;
  link: string;
  gradient: string;
}) => (
  <Link to={link}>
    <div className="group relative rounded-xl border border-gray-800 bg-gray-900 p-6 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/10">
      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${gradient} mb-4`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      
      <h3 className="text-lg font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">
        {title}
      </h3>
      
      <p className="text-xs text-gray-400 leading-relaxed mb-4">
        {description}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-gray-500" />
          <span className="text-xs text-gray-500">{questionsCount} Questions</span>
        </div>
        <ArrowRight className="h-4 w-4 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  </Link>
);

const CSFundamentalsPage = () => {
  const subjects = [
    {
      title: "Object-Oriented Programming (OOP)",
      description: "Master classes, objects, inheritance, polymorphism, encapsulation, and abstraction concepts for technical interviews.",
      icon: Code,
      color: "purple",
      questionsCount: 60,
      link: "/cs-fundamentals/oops",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      title: "Database Management System (DBMS)",
      description: "Learn SQL, normalization, transactions, indexing, and database design principles asked in interviews.",
      icon: Database,
      color: "blue",
      questionsCount: 58,
      link: "/cs-fundamentals/dbms",
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      title: "Operating System (OS)",
      description: "Understand processes, threads, scheduling, memory management, deadlocks, and synchronization.",
      icon: Cpu,
      color: "orange",
      questionsCount: 25,
      link: "/cs-fundamentals/os",
      gradient: "from-orange-600 to-red-600"
    },
    {
      title: "Computer Networks",
      description: "Cover OSI model, TCP/IP, routing, DNS, HTTP/HTTPS, and network protocols for technical rounds.",
      icon: Network,
      color: "green",
      questionsCount: 18,
      link: "/cs-fundamentals/networks",
      gradient: "from-green-600 to-emerald-600"
    },
  ];

  const totalQuestions = subjects.reduce((sum, subject) => sum + subject.questionsCount, 0);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto py-6 px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            CS Fundamentals
          </h1>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto mb-6">
            Master core computer science concepts that are frequently asked in technical interviews. 
            From OOP to Operating Systems, we've got you covered.
          </p>
          
          {/* Stats */}
          <div className="flex gap-3 justify-center">
            <div className="bg-gray-900 border border-gray-800 rounded-lg px-6 py-3">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Total Questions</p>
              <p className="text-2xl font-bold text-purple-400">{totalQuestions}</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-lg px-6 py-3">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Subjects</p>
              <p className="text-2xl font-bold text-blue-400">{subjects.length}</p>
            </div>
          </div>
        </div>

        {/* Subject Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {subjects.map((subject) => (
            <SubjectCard key={subject.title} {...subject} />
          ))}
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-8">
          <h2 className="text-xl font-bold mb-3">Why CS Fundamentals Matter?</h2>
          <div className="grid md:grid-cols-2 gap-4 text-xs text-gray-300">
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-purple-400">✓</span>
              </div>
              <div>
                <p className="font-semibold mb-1">Asked in Every Technical Round</p>
                <p className="text-gray-400">80% of interviews include CS fundamental questions</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-purple-400">✓</span>
              </div>
              <div>
                <p className="font-semibold mb-1">Build Strong Foundation</p>
                <p className="text-gray-400">Understanding these concepts improves problem-solving skills</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-purple-400">✓</span>
              </div>
              <div>
                <p className="font-semibold mb-1">Quick Revision Before Interviews</p>
                <p className="text-gray-400">Organized Q&A format for last-minute preparation</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-purple-400">✓</span>
              </div>
              <div>
                <p className="font-semibold mb-1">Categorized by Difficulty</p>
                <p className="text-gray-400">Start with basics, progress to advanced topics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CSFundamentalsPage;