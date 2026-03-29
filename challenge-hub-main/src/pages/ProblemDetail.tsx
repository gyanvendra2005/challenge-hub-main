import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  BookOpen,
  Lightbulb,
  Code2,
  PlayCircleIcon,
  Play,
  Pause,
  ListRestart,
  Repeat,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { problems } from "@/data/problems";
import type { Difficulty } from "@/data/problems";
import CodeEditor from "@/components/Codeeditor";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useCallback, useEffect, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

const difficultyVariant = (d: Difficulty) =>
  d === "Easy" ? "easy" : d === "Medium" ? "medium" : "hard";

const sampleDescriptions: Record<
  number,
  {
    description: string;
    examples: { input: string; output: string; explanation?: string }[];
    constraints: string[];
  }
> = {
  1: {
    description:
      "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10⁴",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
      "-10⁹ ≤ target ≤ 10⁹",
      "Only one valid answer exists.",
    ],
  },
};

const ProblemDetail = () => {
  const { id } = useParams();
  const problem = problems.find((p) => p.id === Number(id));
  

  if (!problem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-2xl font-bold">Problem not found</p>
          <Link to="/problems">
            <Button variant="outline">Back to Problems</Button>
          </Link>
        </div>
      </div>
    );
  }

  const desc = sampleDescriptions[problem.id] || {
    description: `Solve the "${problem.title}" problem.\n\nThis is a ${problem.difficulty.toLowerCase()} level problem involving ${problem.topics.join(", ").toLowerCase()}.\n\nImplement an efficient solution considering the time and space complexity trade-offs.`,
    examples: [
      {
        input: "See problem constraints",
        output: "Expected output based on the algorithm",
      },
    ],
    constraints: [
      "Input will be valid according to the problem statement",
      "Optimize for both time and space complexity",
    ],
  };

  return (
    <div className="">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel
           defaultSize={40}
                minSize={30}
          >
           <ScrollArea className="h-[90vh]  rounded-md">
             <div className="rounded-lg border border-border bg-card overflow-hidden">
              <Tabs defaultValue="description">
                <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent px-4 pt-2">
                  <TabsTrigger
                    value="description"
                    className="gap-1.5 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Description
                  </TabsTrigger>
                  <TabsTrigger
                    value="hints"
                    className="gap-1.5 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                  >
                    <Lightbulb className="h-3.5 w-3.5" /> Hints
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="description" className="p-6 space-y-6">

                   {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground font-mono text-sm">
                #{problem.id}
              </span>
              <h1 className="text-2xl md:text-3xl font-bold">
                {problem.title}
              </h1>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Badge variant={difficultyVariant(problem.difficulty)}>
                {problem.difficulty}
              </Badge>
              {problem.topics.map((t) => (
                <Badge key={t} variant="topic">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
           {/* solved//unsolved */}
              <div>
                {problem.solved ? (
              <div className="flex justify-end items-center gap-1.5 text-easy text-sm font-medium">
                <CheckCircle2 className="h-4 w-4" /> Solved
              </div>
            ) : (
              <div className="flex justify-end items-center gap-1.5 text-muted-foreground text-sm">
                <Circle className="h-4 w-4" /> Unsolved
              </div>
            )}
              </div>
          </div>
                  <div className="prose prose-invert prose-sm max-w-none">
                    {desc.description.split("\n").map((line, i) => (
                      <p
                        key={i}
                        className="text-sm text-foreground/90 leading-relaxed"
                      >
                        {line.split("`").map((part, j) =>
                          j % 2 === 1 ? (
                            <code
                              key={j}
                              className="bg-muted px-1.5 py-0.5 rounded text-primary font-mono text-xs"
                            >
                              {part}
                            </code>
                          ) : (
                            <span key={j}>{part}</span>
                          ),
                        )}
                      </p>
                    ))}
                  </div>

                  {desc.examples.map((ex, i) => (
                    <div key={i} className="space-y-2">
                      <p className="text-sm font-semibold">Example {i + 1}:</p>
                      <div className="rounded-md bg-muted p-4 space-y-1 font-mono text-xs">
                        <p>
                          <span className="text-muted-foreground">Input:</span>{" "}
                          <span className="text-foreground">{ex.input}</span>
                        </p>
                        <p>
                          <span className="text-muted-foreground">Output:</span>{" "}
                          <span className="text-primary">{ex.output}</span>
                        </p>
                        {ex.explanation && (
                          <p className="text-muted-foreground pt-1">
                            {ex.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="space-y-2">
                    <p className="text-sm font-semibold">Constraints:</p>
                    <ul className="space-y-1">
                      {desc.constraints.map((c, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary mt-1.5 text-[6px]">
                            ●
                          </span>{" "}
                          <code className="font-mono text-xs">{c}</code>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      Acceptance:{" "}
                      <span className="font-mono text-foreground">
                        {problem.acceptance}%
                      </span>
                    </span>
                  </div>
                </TabsContent>

                <TabsContent value="hints" className="p-6">
                  <div className="space-y-4">
                    <div className="rounded-md bg-muted p-4 border-l-2 border-medium">
                      <p className="text-sm text-muted-foreground">
                        💡 Think about what data structure allows O(1) lookups.
                        Can you trade space for time?
                      </p>
                    </div>
                    <div className="rounded-md bg-muted p-4 border-l-2 border-primary">
                      <p className="text-sm text-muted-foreground">
                        💡 Consider using a hash map to store values you've seen
                        and their indices.
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
           </ScrollArea>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel>
            <ResizablePanelGroup direction="vertical"
             className="min-h-[200px]  rounded-lg border"
            >
              <ResizablePanel
                defaultSize={60}
                minSize={30}
              >
                <div className=" gap-6">
                  {/* Right: Code Editor placeholder */}
                  <div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
                    <CodeEditor />
                  </div>
                </div>
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel
                defaultSize={40}
                minSize={30}
              >
                <div className="rounded-lg h-full min-h-[200px] border border-border bg-card overflow-hidden">
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground">
                      Console output and test case results will appear here.
                    </p>
                  </div>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    // </div>
  );
};

export default ProblemDetail;
