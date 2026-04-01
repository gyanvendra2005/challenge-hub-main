import { 
  Code2, 
  Terminal, 
  Trophy, 
  Zap, 
  ChevronRight, 
  BarChart3,
  FileText,
  BookOpen,
  Briefcase,
  Users,
  Target,
  Sparkles,
  Building2,
  Award,
  TrendingUp,
  Brain,
  Rocket,
  CheckCircle2,
  Star
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Link } from "react-router-dom";

const stats = {
  total: 500,
  solved: 0,
  companies: 15,
  users: 10000,
};

const HeroSection = () => (
  <section className="relative overflow-hidden bg-black">
    {/* Animated background gradients */}
    <div className="absolute inset-0">
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
    </div>
    
    <div className="container relative py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium">
          <Sparkles className="h-3.5 w-3.5 text-purple-400" />
          <span className="text-purple-300">Your One-Stop Platform for FAANG Success</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight text-white">
          Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">FAANG Interviews</span>
          <br />
          & Land Your Dream Job
        </h1>

        {/* Subheading */}
        <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Real OA questions from Amazon, Google, Meta & more. Plus resume builder, 
          CS fundamentals, and full-stack interview prep—all in one place.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link to="/problems">
            <Button 
              size="lg" 
              className="gap-2 font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/25"
            >
              Start Solving <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/companies">
            <Button 
              size="lg" 
              variant="outline" 
              className="gap-2 border-gray-700 bg-gray-900 hover:bg-gray-800 text-white"
            >
              <Building2 className="h-4 w-4" /> Browse Companies
            </Button>
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-8 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-purple-400" />
            <span><span className="text-white font-semibold">10,000+</span> Students</span>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-yellow-400" />
            <span><span className="text-white font-semibold">500+</span> Problems</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span><span className="text-white font-semibold">15+</span> Companies</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FeatureCard = ({ 
  icon: Icon, 
  title, 
  description, 
  color,
  link 
}: { 
  icon: React.ElementType; 
  title: string; 
  description: string; 
  color: string;
  link: string;
}) => (
  <Link to={link}>
    <div className="group relative rounded-xl border border-gray-800 bg-gray-900 p-6 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/10">
      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${color} mb-4`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="text-base font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">
        {title}
      </h3>
      <p className="text-xs text-gray-400 leading-relaxed">
        {description}
      </p>
      <ChevronRight className="absolute top-6 right-6 h-4 w-4 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
    </div>
  </Link>
);

const FeaturesSection = () => (
  <section className="bg-black py-16 px-4">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">
          Everything You Need to Succeed
        </h2>
        <p className="text-sm text-gray-400 max-w-2xl mx-auto">
          We're not just another coding platform. We provide a complete interview preparation ecosystem.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <FeatureCard
          icon={Code2}
          title="FAANG OA Questions"
          description="Real online assessment questions from Amazon, Google, Meta, Microsoft, and more top tech companies."
          color="from-purple-500 to-purple-700"
          link="/problems"
        />
        <FeatureCard
          icon={FileText}
          title="ATS Resume Builder"
          description="Create professional, ATS-optimized resumes that get past the bots and impress recruiters."
          color="from-blue-500 to-blue-700"
          link="/resume-builder"
        />
        <FeatureCard
          icon={Brain}
          title="Core CS Fundamentals"
          description="OS, DBMS, Networks, OOP—all the theory questions asked in technical interviews."
          color="from-green-500 to-green-700"
          link="/cs-fundamentals"
        />
        <FeatureCard
          icon={Briefcase}
          title="Full-Stack Questions"
          description="Frontend, backend, system design, and DevOps questions for full-stack engineering roles."
          color="from-orange-500 to-orange-700"
          link="/fullstack"
        />
        <FeatureCard
          icon={Target}
          title="Mock Interviews"
          description="Practice with AI-powered mock interviews that simulate real FAANG interview experiences."
          color="from-pink-500 to-pink-700"
          link="/mock-interviews"
        />
        <FeatureCard
          icon={TrendingUp}
          title="Learning Paths"
          description="Structured roadmaps for SDE-1, SDE-2, and senior roles with personalized progress tracking."
          color="from-cyan-500 to-cyan-700"
          link="/learning-paths"
        />
      </div>
    </div>
  </section>
);

const CompanyCard = ({ 
  name, 
  logo, 
  problems, 
  difficulty 
}: { 
  name: string; 
  logo: string; 
  problems: number; 
  difficulty: string;
}) => (
  <Link to={`/companies/${name.toLowerCase()}`}>
    <div className="group relative rounded-xl border border-gray-800 bg-gray-900 p-5 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/10">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-xl font-bold">
          {logo}
        </div>
        <div>
          <h3 className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors">
            {name}
          </h3>
          <p className="text-xs text-gray-500">{difficulty} focus</p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">{problems} OA Questions</span>
        <ChevronRight className="h-4 w-4 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  </Link>
);

const CompaniesSection = () => (
  <section className="bg-gray-950 py-16 px-4 border-t border-gray-900">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">
          Company-Specific Preparation
        </h2>
        <p className="text-sm text-gray-400 max-w-2xl mx-auto">
          Real OA questions from top tech companies. Practice exactly what they ask.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <CompanyCard name="Amazon" logo="🟠" problems={120} difficulty="Medium" />
        <CompanyCard name="Google" logo="🔴" problems={95} difficulty="Hard" />
        <CompanyCard name="Meta" logo="🔵" problems={88} difficulty="Medium-Hard" />
        <CompanyCard name="Microsoft" logo="🟢" problems={76} difficulty="Easy-Medium" />
        <CompanyCard name="Apple" logo="⚫" problems={54} difficulty="Medium" />
        <CompanyCard name="Netflix" logo="🔴" problems={42} difficulty="Hard" />
        <CompanyCard name="Adobe" logo="🔴" problems={38} difficulty="Medium" />
        <CompanyCard name="Uber" logo="⚫" problems={45} difficulty="Medium" />
        <CompanyCard name="Salesforce" logo="🔵" problems={33} difficulty="Easy-Medium" />
        <CompanyCard name="LinkedIn" logo="🔵" problems={29} difficulty="Medium" />
      </div>

      <div className="text-center mt-8">
        <Link to="/companies">
          <Button variant="outline" className="gap-2 border-gray-700 bg-gray-900 hover:bg-gray-800">
            View All Companies <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  </section>
);

const WhyUsCard = ({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ElementType; 
  title: string; 
  description: string;
}) => (
  <div className="flex gap-4 p-5 rounded-xl border border-gray-800 bg-gray-900">
    <div className="flex-shrink-0">
      <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
        <Icon className="h-5 w-5 text-purple-400" />
      </div>
    </div>
    <div>
      <h4 className="text-sm font-bold mb-1 text-white">{title}</h4>
      <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
    </div>
  </div>
);

const WhyUsSection = () => (
  <section className="bg-black py-16 px-4">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-purple-500/20 text-purple-300 border-purple-500/30">
          Why Choose Us?
        </Badge>
        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">
          What Makes Us Different
        </h2>
        <p className="text-sm text-gray-400 max-w-2xl mx-auto">
          We're not just another LeetCode clone. Here's what sets us apart.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <WhyUsCard
          icon={Building2}
          title="Real Company OA Questions"
          description="Questions directly from recent online assessments at FAANG companies, not just generic problems."
        />
        <WhyUsCard
          icon={FileText}
          title="Integrated Resume Builder"
          description="Build ATS-friendly resumes with tech-specific templates. Most platforms make you go elsewhere."
        />
        <WhyUsCard
          icon={BookOpen}
          title="CS Fundamentals Library"
          description="Complete theory prep for OS, DBMS, Networks—often asked but rarely covered by coding platforms."
        />
        <WhyUsCard
          icon={Rocket}
          title="Full Interview Ecosystem"
          description="From DSA to system design to behavioral—everything you need to prepare for any interview round."
        />
        <WhyUsCard
          icon={Target}
          title="Role-Based Learning Paths"
          description="Customized roadmaps for different roles: SDE-1, SDE-2, Frontend, Backend, Full-Stack."
        />
        <WhyUsCard
          icon={Users}
          title="Get Placement Support  (Coming Soon)"
          description="Connect with peers, get referrals, and learn from others who've cracked interviews."
        />
      </div>
    </div>
  </section>
);

const TestimonialCard = ({ 
  name, 
  role, 
  company, 
  text,
  avatar
}: { 
  name: string; 
  role: string; 
  company: string; 
  text: string;
  avatar: string;
}) => (
  <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
    <p className="text-sm text-gray-300 mb-6 leading-relaxed">"{text}"</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
        {avatar}
      </div>
      <div>
        <p className="text-sm font-bold text-white">{name}</p>
        <p className="text-xs text-gray-500">{role} at {company}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => (
  <section className="bg-gray-950 py-16 px-4 border-t border-gray-900">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">
          Success Stories
        </h2>
        <p className="text-sm text-gray-400 max-w-2xl mx-auto">
          Join thousands who've landed their dream jobs using our platform.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <TestimonialCard
          name="Priya Sharma"
          role="SDE-2"
          company="Amazon"
          avatar="PS"
          text="The Amazon OA questions were exactly what I faced in my interview. Got the offer within 2 weeks of prep!"
        />
        <TestimonialCard
          name="Rahul Kumar"
          role="SDE-1"
          company="Google"
          avatar="RK"
          text="The CS fundamentals section helped me ace the system design round. The resume builder got me 3x more callbacks!"
        />
        <TestimonialCard
          name="Sneha Patel"
          role="Full-Stack Dev"
          company="Microsoft"
          avatar="SP"
          text="Best investment I made. Full-stack questions + DSA prep + resume—everything in one place. Highly recommend!"
        />
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-16 px-4">
    <div className="container mx-auto max-w-4xl text-center">
      <h2 className="text-2xl md:text-4xl font-bold mb-4 text-white">
        Ready to Land Your Dream Job?
      </h2>
      <p className="text-sm md:text-base text-purple-100 mb-8 max-w-2xl mx-auto">
        Join 10,000+ students who've cracked FAANG interviews using our platform.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/problems">
          <Button 
            size="lg" 
            className="gap-2 font-semibold bg-white text-purple-600 hover:bg-gray-100"
          >
            Start Free Trial <Rocket className="h-4 w-4" />
          </Button>
        </Link>
        <Link to="/pricing">
          <Button 
            size="lg" 
            variant="outline" 
            className="gap-2 border-white text-white hover:bg-white/10"
          >
            View Pricing <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  </section>
);

const Index = () => (
  <div className="min-h-screen bg-black">
    <HeroSection />
    <FeaturesSection />
    <CompaniesSection />
    <WhyUsSection />
    {/* <TestimonialsSection /> */}
    {/* <CTASection /> */}
  </div>
);

export default Index;

