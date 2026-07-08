import { useState, useMemo, useEffect } from "react";
import { CheckCircle2, Circle, Search, Filter, X, TrendingUp, Award, Target, BarChart3 } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import axios from "axios";
import { Loader } from 'lucide-react';


// Mock data types (replace with your actual types)
type Difficulty = "Easy" | "Medium" | "Hard";
type Topic = string;

const topicsList: Topic[] = [
  "Array",
  "String",
  "Hash Table",
  "Dynamic Programming",
  "Math",
  "Sorting",
  "Greedy",
  "Depth-First Search",
  "Binary Search",
  "Tree",
  "Breadth-First Search",
  "Two Pointers",
];

const difficultyVariant = (d: Difficulty) =>
  d === "Easy" ? "easy" : d === "Medium" ? "medium" : "hard";

const difficulties: Difficulty[] = ["Easy", "Medium", "Hard"];

const ProblemsPage = () => {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get("topic") as Topic | null;
  const [problems, setProblems] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [selectedTopics, setSelectedTopics] = useState<Topic[]>(
    initialTopic ? [initialTopic] : [],
  );
  const [showFilters, setShowFilters] = useState(!!initialTopic);

  const [isLoaded, setIsLoaded] = useState(false);
  const [solvedProblems, setSolvedProblems] = useState<any[]>([]);
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "/signin";
  }

  const toggleTopic = (t: Topic) =>
    setSelectedTopics((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );

  // FETCH PROBLEMS FROM API
  const fetchProblems = async () => {
    try {
      const response = await axios("http://localhost:5000/api/problems");
      setProblems(response.data.data);
      // setProblems(mockProblems);
      setIsLoaded(true);
    } catch (error) {
      console.error("Error fetching problems:", error);
    }
  };
   
  // solved problems
  const fetchSolvedProblems = async () => {
  try {
    const response = await axios.get(
      "http://localhost:5000/api/solved/",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Solved problems response:", response.data);
    const solvedIds = response.data.solvedProblems.map(
      (p: any) => p.problem.id
    );

    console.log("Solved IDs:", solvedIds);

    setSolvedProblems(solvedIds);
    console.log("Solved problems fetched:", solvedIds.length);
    console.log("Solved problems fetched:", solvedProblems);
  } catch (error) {
    console.error("Error fetching solved problems:", error);
  }
};

  useEffect(() => {
    fetchSolvedProblems();
    fetchProblems();
  }, []);

  // FILTERED DATA
  const filtered = useMemo(() => {
    return problems.filter((p) => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (selectedDifficulty && p.difficulty !== selectedDifficulty)
        return false;
      if (
        selectedTopics.length &&
        !selectedTopics.some((t) => p.topics.includes(t))
      )
        return false;
      return true;
    });
  }, [search, selectedDifficulty, selectedTopics, problems]);

  // GROUP BY TOPIC + DIFFICULTY
  const grouped = useMemo(() => {
    const map: Record<string, { Easy: any[]; Medium: any[]; Hard: any[] }> = {};

    topicsList.forEach((topic) => {
      map[topic] = { Easy: [], Medium: [], Hard: [] };

      filtered.forEach((p) => {
        if (p.topics.includes(topic)) {
          map[topic][p.difficulty].push(p);
        }
      });
    });

    return map;
  }, [filtered]);

  // Calculate stats
  const stats = useMemo(() => {
    const solved = solvedProblems.length;
    const total = problems.length;
    const easy = problems.filter(p => p.difficulty === "Easy").length;
    const medium = problems.filter(p => p.difficulty === "Medium").length;
    const hard = problems.filter(p => p.difficulty === "Hard").length;
    return { solved, total, easy, medium, hard };
  }, [problems,solvedProblems]);

  const clearFilters = () => {
    setSelectedDifficulty(null);
    setSelectedTopics([]);
    setSearch("");
  };

  const activeFiltersCount = (selectedDifficulty ? 1 : 0) + selectedTopics.length;

  if (!isLoaded) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white">
      <Loader className="h-8 w-8 animate-spin" />
    </div>
  );
}

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto py-6 px-4 max-w-7xl space-y-5">
        {/* Header with Stats */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-1">Problem Set</h1>
            <p className="text-xs text-gray-400">
              Showing {filtered.length} of {problems.length} problems
            </p>
          </div>

          {/* Quick Stats */}
          <div className="flex gap-3">
            <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2">
              <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Solved</p>
              <p className="text-lg font-bold">
                {stats.solved}<span className="text-xs text-gray-500">/{stats.total}</span>
              </p>
            </div>
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-2">
              <p className="text-[10px] text-green-400 uppercase tracking-wide mb-1">Easy</p>
              <p className="text-lg font-bold text-green-400">{stats.easy}</p>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-2">
              <p className="text-[10px] text-yellow-400 uppercase tracking-wide mb-1">Medium</p>
              <p className="text-lg font-bold text-yellow-400">{stats.medium}</p>
            </div>
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2">
              <p className="text-[10px] text-red-400 uppercase tracking-wide mb-1">Hard</p>
              <p className="text-lg font-bold text-red-400">{stats.hard}</p>
            </div>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="flex gap-3 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search problems..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-gray-900 border-gray-800 text-sm h-10 focus:border-purple-500"
            />
          </div>

          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2 bg-gray-900 border-gray-800 hover:bg-gray-800 h-10 text-sm"
          >
            <Filter className="h-3.5 w-3.5" /> 
            Filters
            {activeFiltersCount > 0 && (
              <span className="ml-1 bg-purple-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {activeFiltersCount}
              </span>
            )}
          </Button>
        </div>

        {/* Active Filters Tags */}
        {(selectedDifficulty || selectedTopics.length > 0) && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-gray-400">Active filters:</span>
            {selectedDifficulty && (
              <Badge 
                variant="secondary" 
                className="gap-1 cursor-pointer bg-gray-800 border border-gray-700 hover:bg-gray-700 text-xs"
                onClick={() => setSelectedDifficulty(null)}
              >
                {selectedDifficulty}
                <X className="h-3 w-3" />
              </Badge>
            )}
            {selectedTopics.map((topic) => (
              <Badge 
                key={topic}
                variant="secondary" 
                className="gap-1 cursor-pointer bg-purple-600/20 border border-purple-500/30 hover:bg-purple-600/30 text-xs"
                onClick={() => toggleTopic(topic)}
              >
                {topic}
                <X className="h-3 w-3" />
              </Badge>
            ))}
            <button 
              onClick={clearFilters}
              className="text-xs text-gray-400 hover:text-white underline"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Filters Panel */}
        {showFilters && (
          <div className="space-y-4 rounded-lg border border-gray-800 bg-gray-900 p-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                Difficulty
              </p>
              <div className="flex gap-2">
                {difficulties.map((d) => (
                  <Button
                    key={d}
                    size="sm"
                    variant={selectedDifficulty === d ? "default" : "outline"}
                    onClick={() =>
                      setSelectedDifficulty(selectedDifficulty === d ? null : d)
                    }
                    className={`text-xs h-8 ${
                      selectedDifficulty === d
                        ? d === "Easy"
                          ? "bg-green-600 hover:bg-green-700"
                          : d === "Medium"
                          ? "bg-yellow-600 hover:bg-yellow-700"
                          : "bg-red-600 hover:bg-red-700"
                        : "bg-gray-800 border-gray-700 hover:bg-gray-700"
                    }`}
                  >
                    {d}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                Topics
              </p>
              <div className="flex flex-wrap gap-2">
                {topicsList.map((t) => (
                  <Badge
                    key={t}
                    variant={selectedTopics.includes(t) ? "default" : "outline"}
                    className={`cursor-pointer text-xs ${
                      selectedTopics.includes(t)
                        ? "bg-purple-600 hover:bg-purple-700 border-purple-500"
                        : "bg-gray-800 border-gray-700 hover:bg-gray-700"
                    }`}
                    onClick={() => toggleTopic(t)}
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ACCORDION UI */}
        <Accordion type="multiple" className="space-y-3">
          {topicsList.map((topic) => {
            const topicData = grouped[topic];

            const total =
              topicData.Easy.length +
              topicData.Medium.length +
              topicData.Hard.length;

            if (total === 0) return null;

            const solvedCount = [...topicData.Easy, ...topicData.Medium, ...topicData.Hard].filter(p => p.solved).length;
            const progressPercent = (solvedCount / total) * 100;

            return (
              <AccordionItem
                key={topic}
                value={topic}
                className="border border-gray-800 rounded-lg bg-gray-900 overflow-hidden"
              >
                <AccordionTrigger className="text-sm font-semibold hover:no-underline px-5 py-4 hover:bg-gray-800/50">
                  <div className="flex justify-between items-center w-full pr-3">
                    <div className="flex items-center gap-3">
                      <span className="text-base">{topic}</span>
                      <div className="flex gap-1.5">
                        {topicData.Easy.length > 0 && (
                          <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded border border-green-500/30">
                            E:{topicData.Easy.length}
                          </span>
                        )}
                        {topicData.Medium.length > 0 && (
                          <span className="text-[10px] bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded border border-yellow-500/30">
                            M:{topicData.Medium.length}
                          </span>
                        )}
                        {topicData.Hard.length > 0 && (
                          <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded border border-red-500/30">
                            H:{topicData.Hard.length}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-xs text-gray-400">
                        <span className="font-semibold text-white">{solvedCount}</span>/{total}
                      </div>
                      <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="px-5 pb-4 space-y-4">
                  {difficulties.map((level) => {
                    const list = topicData[level];
                    if (list.length === 0) return null;

                    const levelColor = 
                      level === "Easy" ? "green" : 
                      level === "Medium" ? "yellow" : "red";

                    return (
                      <div key={level}>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xs font-semibold text-gray-300">
                            {level} ({list.length})
                          </h3>
                          <Badge 
                            variant={difficultyVariant(level)}
                            className={`text-[10px] bg-${levelColor}-500/10 text-${levelColor}-400 border-${levelColor}-500/30`}
                          >
                            {level}
                          </Badge>
                        </div>

                        <div className="border border-gray-800 rounded-lg overflow-hidden bg-gray-950">
                          <table className="w-full text-xs">
                            <tbody>
                              {list.map((p: any) => (
                                <tr
                                  key={p.id}
                                  className="border-b border-gray-800 last:border-0 hover:bg-gray-900 transition-colors"
                                >
                                  <td className="py-3 px-3 w-8">
                                    {p.solved ? (
                                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    ) : (
                                      <Circle className="h-4 w-4 text-gray-700" />
                                    )}
                                  </td>

                                  <td className="py-3 px-3 text-gray-500 font-mono text-xs w-14">
                                    #{p.id}
                                  </td>

                                  <td className="py-3 px-3">
                                    <Link
                                      to={`/problem/${p.id}`}
                                      className="hover:text-purple-400 font-medium transition-colors"
                                    >
                                      {p.title}
                                    </Link>
                                  </td>

                                  <td className="py-3 px-3 text-right text-gray-500 w-20">
                                    <span className="text-xs">{p.acceptance}%</span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  })}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <div className="inline-block p-4 bg-gray-900 rounded-full mb-4">
              <Search className="h-8 w-8 text-gray-600" />
            </div>
            <p className="text-gray-400 text-sm">No problems match your filters.</p>
            <button 
              onClick={clearFilters}
              className="mt-3 text-xs text-purple-400 hover:text-purple-300 underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemsPage;
