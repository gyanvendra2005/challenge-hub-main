export type Difficulty = "Easy" | "Medium" | "Hard";
export type Topic = "Array" | "String" | "Linked List" | "Tree" | "Graph" | 
  "Dynamic Programming" | "Binary Search" | "Stack" | "Hash Table" | "Two Pointers" | "Sliding Window" | "Recursion" | "Greedy" | "Math";

export interface Problem {
  id: number;
  title: string;
  difficulty: Difficulty;
  topics: Topic[];
  acceptance: number;
  solved?: boolean;
}

export const topicsList: Topic[] = ["Array", "String", "Linked List", "Tree", "Graph",
  "Dynamic Programming", "Binary Search", "Stack", "Hash Table", "Two Pointers", "Sliding Window", "Recursion", "Greedy", "Math"];
