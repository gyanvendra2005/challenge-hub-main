// import { useState, useMemo } from "react";
// import { Link, useSearchParams } from "react-router-dom";
// import { CheckCircle2, Circle, Search, Filter } from "lucide-react";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   problems,
//   topicsList,
//   type Difficulty,
//   type Topic,
// } from "@/data/problems";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";

// const difficultyVariant = (d: Difficulty) =>
//   d === "Easy" ? "easy" : d === "Medium" ? "medium" : "hard";

// const ProblemsPage = () => {
//   const [searchParams] = useSearchParams();
//   const initialTopic = searchParams.get("topic") as Topic | null;

//   const [search, setSearch] = useState("");
//   const [selectedDifficulty, setSelectedDifficulty] =
//     useState<Difficulty | null>(null);
//   const [selectedTopics, setSelectedTopics] = useState<Topic[]>(
//     initialTopic ? [initialTopic] : [],
//   );
//   const [showFilters, setShowFilters] = useState(!!initialTopic);

//   const toggleTopic = (t: Topic) =>
//     setSelectedTopics((prev) =>
//       prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
//     );

//   const filtered = useMemo(() => {
//     return problems.filter((p) => {
//       if (search && !p.title.toLowerCase().includes(search.toLowerCase()))
//         return false;
//       if (selectedDifficulty && p.difficulty !== selectedDifficulty)
//         return false;
//       if (
//         selectedTopics.length &&
//         !selectedTopics.some((t) => p.topics.includes(t))
//       )
//         return false;
//       return true;
//     });
//   }, [search, selectedDifficulty, selectedTopics]);

//   const topics = [
//    "Array",
//    "String",
//    "Dynamic Programming",
//    "Graph",
//    "Tree",
//    "Math",
//    "Greedy",
//    "Backtracking",
//    "Two Pointers",
//    "Sliding Window",
//    "Heap",
//    "Hash Table",
//    "Linked List",
//    "Stack",
//    "Queue",
//    "Recursion",
//    "Bit Manipulation",

//   ]

//   return (
//     <div className="min-h-screen">
//       <div className="container py-8 space-y-6">
//         {/* Header */}
//         <div className="space-y-1">
//           <h1 className="text-3xl font-bold">Problem Set</h1>
//           <p className="text-muted-foreground">
//             {filtered.length} of {problems.length} problems
//           </p>
//         </div>

//         {/* Search & Filter Toggle */}
//         <div className="flex gap-3">
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search problems..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="pl-10 bg-card border-border"
//             />
//           </div>
//           <Button
//             variant={showFilters ? "default" : "outline"}
//             onClick={() => setShowFilters(!showFilters)}
//             className="gap-2"
//           >
//             <Filter className="h-4 w-4" /> Filters
//           </Button>
//         </div>

//         {/* Filters */}
//         {showFilters && (
//           <div className="space-y-4 rounded-lg border border-border bg-card p-4 animate-fade-in">
//             <div className="space-y-2">
//               <p className="text-sm font-medium text-muted-foreground">
//                 Difficulty
//               </p>
//               <div className="flex gap-2">
//                 {(["Easy", "Medium", "Hard"] as Difficulty[]).map((d) => (
//                   <Button
//                     key={d}
//                     size="sm"
//                     variant={selectedDifficulty === d ? "default" : "outline"}
//                     onClick={() =>
//                       setSelectedDifficulty(selectedDifficulty === d ? null : d)
//                     }
//                     className={selectedDifficulty === d ? "" : "border-border"}
//                   >
//                     {d}
//                   </Button>
//                 ))}
//               </div>
//             </div>
//             <div className="space-y-2">
//               <p className="text-sm font-medium text-muted-foreground">
//                 Topics
//               </p>
//               <div className="flex flex-wrap gap-2">
//                 {topicsList.map((t) => (
//                   <Badge
//                     key={t}
//                     variant={selectedTopics.includes(t) ? "default" : "topic"}
//                     className="cursor-pointer"
//                     onClick={() => toggleTopic(t)}
//                   >
//                     {t}
//                   </Badge>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}

       

//           {filtered.length === 0 && (
//             <div className="py-16 text-center text-muted-foreground">
//               No problems match your filters.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProblemsPage;


import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Circle, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  problems,
  topicsList,
  type Difficulty,
  type Topic,
} from "@/data/problems";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";

const difficultyVariant = (d: Difficulty) =>
  d === "Easy" ? "easy" : d === "Medium" ? "medium" : "hard";

const difficulties: Difficulty[] = ["Easy", "Medium", "Hard"];

const ProblemsPage = () => {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get("topic") as Topic | null;

  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty | null>(null);
  const [selectedTopics, setSelectedTopics] = useState<Topic[]>(
    initialTopic ? [initialTopic] : [],
  );
  const [showFilters, setShowFilters] = useState(!!initialTopic);

  const toggleTopic = (t: Topic) =>
    setSelectedTopics((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );

  //FILTERED DATA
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
  }, [search, selectedDifficulty, selectedTopics]);

  //GROUP BY TOPIC + DIFFICULTY
  const grouped = useMemo(() => {
    const map: Record<
      string,
      { Easy: any[]; Medium: any[]; Hard: any[] }
    > = {};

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

  return (
    <div className="min-h-screen">
      <div className="container py-8 space-y-6">

        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">Problem Set</h1>
          <p className="text-muted-foreground">
            {filtered.length} of {problems.length} problems
          </p>
        </div>

        {/* Search + Filters */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search problems..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>

          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="h-4 w-4" /> Filters
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="space-y-4 rounded-lg border border-border bg-card p-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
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
                  >
                    {d}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                Topics
              </p>
              <div className="flex flex-wrap gap-2">
                {topicsList.map((t) => (
                  <Badge
                    key={t}
                    variant={selectedTopics.includes(t) ? "default" : "topic"}
                    className="cursor-pointer"
                    onClick={() => toggleTopic(t)}
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}

        {/*ACCORDION UI */}
        <Accordion type="multiple" className="space-y-4">
          {topicsList.map((topic) => {
            const topicData = grouped[topic];

            const total =
              topicData.Easy.length +
              topicData.Medium.length +
              topicData.Hard.length;

            if (total === 0) return null;

            return (
              <AccordionItem
                key={topic}
                value={topic}
                className="border rounded-lg px-4"
              >
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex justify-between items-center w-full">
                    <div>
                      {topic}
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center space-x-4">
                      <Progress className="w-[20vh] " value={total > 0 ? (topicData.Easy.length / total) * 100 : 0} />
                      <div>
                        {topicData.Easy.length} /
                      {total}
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="space-y-6">

                  {difficulties.map((level) => {
                    const list = topicData[level];
                    if (list.length === 0) return null;

                    return (
                      <div key={level}>
                        <div className="flex justify-between mb-2">
                          <h3 className="text-sm font-medium">
                            {level} ({list.length})
                          </h3>

                          <Badge variant={difficultyVariant(level)}>
                            {level}
                          </Badge>
                        </div>

                        <div className="border rounded-md overflow-hidden">
                          <table className="w-full text-sm">
                            <tbody>
                              {list.map((p) => (
                                <tr
                                  key={p.id}
                                  className="border-b last:border-0 hover:bg-accent/50"
                                >
                                  <td className="py-2 px-3 w-8">
                                    {p.solved ? (
                                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    ) : (
                                      <Circle className="h-4 w-4 text-muted-foreground/40" />
                                    )}
                                  </td>

                                  <td className="py-2 px-3 text-muted-foreground font-mono w-12">
                                    {p.id}
                                  </td>

                                  <td className="py-2 px-3">
                                    <Link
                                      to={`/problem/${p.id}`}
                                      className="hover:text-primary font-medium"
                                    >
                                      {p.title}
                                    </Link>
                                  </td>

                                  <td className="py-2 px-3 text-right text-muted-foreground w-20">
                                    {p.acceptance}%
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
          <div className="py-16 text-center text-muted-foreground">
            No problems match your filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemsPage;