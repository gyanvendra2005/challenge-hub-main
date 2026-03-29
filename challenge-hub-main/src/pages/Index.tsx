import { Link } from "react-router-dom";
import { Code2, Terminal, Trophy, Zap, ChevronRight, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { problems } from "@/data/problems";

const stats = {
  total: problems.length,
  solved: problems.filter((p) => p.solved).length,
  easy: problems.filter((p) => p.difficulty === "Easy").length,
  medium: problems.filter((p) => p.difficulty === "Medium").length,
  hard: problems.filter((p) => p.difficulty === "Hard").length,
};

const HeroSection = () => (
  <section className="relative overflow-hidden border-b border-border">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
    <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
    <div className="container relative py-24 md:py-32">
      <div className="max-w-3xl space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary font-mono">
          <Terminal className="h-3.5 w-3.5" />
          <span>Master DSA — One Problem at a Time</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight">
          Level Up Your{" "}
          <span className="text-gradient">Coding Skills</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
          Curated problems, structured sheets, and guided learning paths to help you crack any coding interview.
        </p>
        <div className="flex gap-3 pt-2">
          <Link to="/problems">
            <Button size="lg" className="gap-2 font-semibold glow-primary animate-pulse-glow">
              Start Solving <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/problems">
            <Button size="lg" variant="outline" className="gap-2 border-border hover:bg-accent">
              <BarChart3 className="h-4 w-4" /> View Problems
            </Button>
          </Link>
        </div>
      </div>
    </div>
  </section>
);

const StatCard = ({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: number | string; color?: string }) => (
  <div className="rounded-lg border border-border bg-card p-6 space-y-2 hover:border-glow transition-colors">
    <Icon className={`h-5 w-5 ${color || "text-primary"}`} />
    <p className="text-3xl font-bold font-mono">{value}</p>
    <p className="text-sm text-muted-foreground">{label}</p>
  </div>
);

const StatsSection = () => (
  <section className="container py-16">
    <h2 className="text-2xl font-bold mb-8">Your Progress</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard icon={Code2} label="Total Problems" value={stats.total} />
      <StatCard icon={Trophy} label="Solved" value={`${stats.solved}/${stats.total}`} color="text-primary" />
      <StatCard icon={Zap} label="Easy Solved" value={problems.filter(p => p.difficulty === "Easy" && p.solved).length} color="text-easy" />
      <StatCard icon={BarChart3} label="Acceptance Avg" value={`${Math.round(problems.reduce((a, b) => a + b.acceptance, 0) / problems.length)}%`} />
    </div>
  </section>
);

const TopicCard = ({ topic, count }: { topic: string; count: number }) => (
  <Link
    to={`/problems?topic=${topic}`}
    className="flex items-center justify-between rounded-lg border border-border bg-card p-4 hover:border-glow hover:bg-accent/50 transition-all group"
  >
    <span className="font-medium text-sm">{topic}</span>
    <span className="text-xs text-muted-foreground font-mono group-hover:text-primary transition-colors">{count} problems</span>
  </Link>
);

const TopicsSection = () => {
  const topicCounts = problems.reduce((acc, p) => {
    p.topics.forEach((t) => {
      acc[t] = (acc[t] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  return (
    <section className="container py-16 border-t border-border">
      <h2 className="text-2xl font-bold mb-8">Explore by Topic</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {Object.entries(topicCounts)
          .sort((a, b) => b[1] - a[1])
          .map(([topic, count]) => (
            <TopicCard key={topic} topic={topic} count={count} />
          ))}
      </div>
    </section>
  );
};

const Index = () => (
  <div className="min-h-screen">
    <HeroSection />
    <StatsSection />
    <TopicsSection />
  </div>
);

export default Index;
