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
  Loader2,
  Bug,
  Sparkles,
  ActivitySquareIcon,
  LeafyGreenIcon,
  CheckCircle,
  Dot,
  DotIcon,
  History,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Difficulty } from "@/data/problems";
import CodeEditor from "@/components/Codeeditor";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useCallback, useEffect, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import axios from "axios";
import { Loader } from "lucide-react";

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
  const [problem, setProblem] = useState(null);
  const [flag, setFlag] = useState(true);
  const [code, setCode] = useState(`// Start coding here...`);
  const [aiOutput, setAiOutput] = useState(
    "AI explanation will appear here...",
  );
  const [isloading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("explain");
  const [testCases, setTestCases] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [active, setactive] = useState<number>();

  // range 0-10
  const randomActive = Math.floor(Math.random() * 10);
  // sample data of submissions
  const sampleSubmissions = [
    {
      status: "Accepted",
      time: "0.123s",
      memory: "12.3MB",
      language: "TypeScript",
      code: `function twoSum(nums: number[], target: number): number[] {`,
    },
    {
      status: "Wrong Answer",
      time: "0.456s",
      memory: "15.6MB",
      language: "Python",
      code: `def two_sum(nums, target):`,
    },
    {
      status: "Time Limit Exceeded",
      time: "1.234s",
      memory: "20.1MB",
      language: "Java",
      code: `public int[] twoSum(int[] nums, int target) {`,
    },
  ];

  const fetchProblem = async () => {
    try {
      const response = await axios(`http://localhost:5000/api/problems/${id}`);
      setProblem(response.data.data);
      setIsLoaded(true);
    } catch (error) {
      console.error("Error fetching problem:", error);
    }
  };

  const fetchTestCases = async () => {
    try {
      const response = await axios(
        `http://localhost:5000/api/problems/${id}/testcases`,
      );
      console.log(response.data.data);
      setTestCases(response.data.data);
    } catch (error) {
      console.error("Error fetching test cases:", error);
    }
  };

  // IsSolved check
  const checkIfSolved = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `http://localhost:5000/api/solved/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("Is problem solved:", response.data.isSolved);
      setIsSolved(response.data.isSolved);
    } catch (error) {
      console.error("Error checking if problem is solved:", error);
    }
  };

  useEffect(() => {
    fetchProblem();
    fetchTestCases();
    checkIfSolved();
  }, [id]);

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <Loader className="h-8 w-8 animate-spin" />
      </div>
    );
  }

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

  const desc = {
    description: problem.description || "No description available.",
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

  // for explanation
  const explainCode = async () => {
    try {
      setIsLoading(true);
      const res = await axios.post("http://localhost:5000/api/ai/explain", {
        code,
      });

      setAiOutput(res.data.explanation);
      console.log(res.data.explanation);
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  // for hint
  const getHint = async () => {
    try {
      setIsLoading(true);
      const res = await axios.post("http://localhost:5000/api/ai/hints", {
        code: problem.title,
      });
      setAiOutput(res.data.explanation);
      console.log(res.data.explanation);
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  // for finding bugs in code
  const findBugs = async () => {
    try {
      setIsLoading(true);
      const res = await axios.post("http://localhost:5000/api/ai/bugs", {
        code,
      });

      setAiOutput(res.data.explanation);
      console.log(res.data.explanation);
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  // get submission
  const getSubmission = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `http://localhost:5000/api/submissions/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("hi:", res.data.submission);

      setSubmissions(res.data.submission);
      console.log("Submissions:", res.data.submission);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ResizablePanelGroup direction="horizontal" className="h-[90vh]">
      <ResizablePanel defaultSize={20} minSize={15}>
        <ScrollArea className="h-[90vh] rounded-md">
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
                  value="submissions"
                  className="gap-1.5 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                  onClick={getSubmission}
                >
                  <History className="w-3.5 h-3.5" /> Submissions
                </TabsTrigger>
                <TabsTrigger
                  value="hints"
                  className="gap-1.5 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                >
                  <Lightbulb className="h-3.5 w-3.5" /> Hints
                </TabsTrigger>
                <div className="ml-auto flex items-center text-xs font-medium">
                  <span className="flex items-center rounded-full">
                    <DotIcon className="h-8 w-8  text-green-500" />
                    {randomActive}
                  </span>
                </div>
              </TabsList>

              <TabsContent value="description" className="p-6 space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground font-mono text-sm">
                        {problem.id}
                      </span>
                      <h1 className="text-md md:text-xl font-bold">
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
                    {isSolved ? (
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

                {testCases.map((ex, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-sm font-semibold">Example {i + 1}:</p>
                    <div className="rounded-md bg-muted p-4 space-y-1 font-mono text-xs">
                      <p>
                        <span className="text-muted-foreground">Input:</span>{" "}
                        <span className="text-primary">{ex.input}</span>
                      </p>
                      <p>
                        <span className="text-muted-foreground">Output:</span>{" "}
                        <span className="text-primary">{ex.output}</span>
                      </p>
                      {/* {ex.explanation && (
                          <p className="text-muted-foreground pt-1">
                            {ex.explanation}
                          </p>
                        )} */}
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

              {/* Submissions Tab */}

              <TabsContent value="submissions" className="p-6 min-h-screen">
                <div className="space-y-4">
                  {/* <div className="rounded-md bg-muted p-4 border-l-2 border-medium">
                    <p className="text-sm text-muted-foreground">
                       Your submissions will appear here. You can view the status of each submission, including whether it passed or failed the test cases.
                    </p>
                  </div> */}
                  {/* <div className="rounded-md bg-muted p-4 border-l-2 border-primary"> */}
                  {sampleSubmissions.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No submissions yet. Submit your code to see the results
                      here.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {submissions?.map((submission, index) => (
                        <button
                          key={submission.id}
                          onClick={() => {
                            setCode(submission.code);
                            setactive(index);
                          }}
                          className={`w-full rounded-lg border transition-all duration-200 text-left
      ${
        active === index
          ? "border-primary bg-primary/10 ring-2 ring-primary/40 shadow-md"
          : "border-border bg-card hover:bg-muted hover:border-primary/40"
      }`}
                        >
                          <div className="flex items-center justify-between p-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-3">
                                <span className="font-semibold text-sm">
                                  Submission #{submissions.length - index}
                                </span>

                                <span
                                  className={`text-xs font-semibold px-2 py-1 rounded-full
              ${
                submission.status.toLowerCase() === "accepted"
                  ? "bg-green-500/15 text-green-500"
                  : "bg-red-500/15 text-red-500"
              }`}
                                >
                                  {submission.status}
                                </span>
                              </div>

                              <div className="flex flex-wrap gap-5 text-xs text-muted-foreground">
                                <span>
                                  {" "}
                                  {new Date(
                                    submission.createdAt,
                                  ).toLocaleString("en-IN", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: true,
                                  })}
                                </span>

                                <span>{submission.memory ?? "--"} KB</span>

                                <span>{submission.time ?? "--"} ms</span>

                                <span>{submission.language}</span>
                              </div>
                            </div>

                            {active === index && (
                              <div className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                                Viewing
                              </div>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  {/* </div> */}
                </div>
              </TabsContent>

              <TabsContent value="hints" className="p-6 min-h-screen">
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
      <ResizablePanel defaultSize={30} minSize={20}>
        <ResizablePanelGroup
          direction="vertical"
          className="h-full rounded-lg border"
        >
          <ResizablePanel defaultSize={60} minSize={30}>
            <div className="gap-6">
              {/* Right: Code Editor placeholder */}
              <div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
                <CodeEditor
                  flag={flag}
                  setFlag={setFlag}
                  code={code}
                  setCode={setCode}
                />
              </div>
            </div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={40} minSize={30}>
            <div className="rounded-lg h-full  border border-border bg-card overflow-hidden">
              <div className="p-4">
                <p className="text-sm text-muted-foreground">
                  {testCases.map((tc, i) => (
                    <div key={i} className="mb-4">
                      <p className="text-xs text-muted-foreground">
                        Test Case {i + 1}:
                      </p>
                      <div className="rounded-md bg-muted p-3 font-mono text-xs">
                        <p>
                          <span className="text-muted-foreground">Input:</span>{" "}
                          <span className="text-primary">{tc.input}</span>
                        </p>
                        <p>
                          <span className="text-muted-foreground">
                            Expected Output:
                          </span>{" "}
                          <span className="text-primary">{tc.output}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </p>
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize={25}
        minSize={10}
        className={`${flag ? "hidden" : ""}`}
      >
        <div className="rounded-xl h-full min-h-[120px] border border-border bg-card shadow-sm overflow-hidden">
          {/* HEADER */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              AI Assistant
            </h2>

            <div className="flex gap-2">
              <Button
                variant={activeTab === "explain" ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setActiveTab("explain");
                  explainCode();
                }}
                className="gap-1"
              >
                <Sparkles className="w-4 h-4" />
                Explain
              </Button>

              <Button
                variant={activeTab === "hint" ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setActiveTab("hint");
                  getHint();
                }}
                className="gap-1"
              >
                <Lightbulb className="w-4 h-4" />
                Hint
              </Button>

              <Button
                variant={activeTab === "debug" ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setActiveTab("debug");
                  findBugs();
                }}
                className="gap-1"
              >
                <Bug className="w-4 h-4" />
                Debug
              </Button>
            </div>
          </div>

          {/*  CONTENT */}
          <div className="p-4 text-sm">
            {isloading ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>AI is thinking...</span>
              </div>
            ) : aiOutput ? (
              <div className="whitespace-pre-line leading-relaxed text-foreground">
                {aiOutput}
              </div>
            ) : (
              <div className="text-muted-foreground text-center py-6">
                Click a button to get AI help 
              </div>
            )}
          </div>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};

export default ProblemDetail;
