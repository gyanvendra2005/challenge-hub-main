export type Difficulty = "Easy" | "Medium" | "Hard";
export type Topic = "Array" | "String" | "Linked List" | "Tree" | "Graph" | "DP" | "Binary Search" | "Stack" | "Hash Table" | "Two Pointers" | "Sliding Window" | "Recursion" | "Greedy" | "Math";

export interface Problem {
  id: number;
  title: string;
  difficulty: Difficulty;
  topics: Topic[];
  acceptance: number;
  solved?: boolean;
}

export const problems: Problem[] = [
  { id: 1, title: "Two Sum", difficulty: "Easy", topics: ["Array", "Hash Table"], acceptance: 52.4, solved: true },
  { id: 2, title: "Add Two Numbers", difficulty: "Medium", topics: ["Linked List", "Math", "Recursion"], acceptance: 42.1, solved: true },
  { id: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", topics: ["String", "Sliding Window", "Hash Table"], acceptance: 34.8 },
  { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", topics: ["Array", "Binary Search"], acceptance: 38.9 },
  { id: 5, title: "Longest Palindromic Substring", difficulty: "Medium", topics: ["String", "DP"], acceptance: 33.6, solved: true },
  { id: 6, title: "Reverse Linked List", difficulty: "Easy", topics: ["Linked List", "Recursion"], acceptance: 73.8, solved: true },
  { id: 7, title: "Valid Parentheses", difficulty: "Easy", topics: ["String", "Stack"], acceptance: 41.2, solved: true },
  { id: 8, title: "Merge Two Sorted Lists", difficulty: "Easy", topics: ["Linked List", "Recursion"], acceptance: 63.4 },
  { id: 9, title: "Maximum Subarray", difficulty: "Medium", topics: ["Array", "DP", "Greedy"], acceptance: 50.7 },
  { id: 10, title: "Binary Tree Inorder Traversal", difficulty: "Easy", topics: ["Tree", "Stack", "Recursion"], acceptance: 74.5, solved: true },
  { id: 11, title: "Climbing Stairs", difficulty: "Easy", topics: ["DP", "Math", "Recursion"], acceptance: 52.1 },
  { id: 12, title: "Best Time to Buy and Sell Stock", difficulty: "Easy", topics: ["Array", "DP", "Greedy"], acceptance: 54.3, solved: true },
  { id: 13, title: "Container With Most Water", difficulty: "Medium", topics: ["Array", "Two Pointers", "Greedy"], acceptance: 55.0 },
  { id: 14, title: "3Sum", difficulty: "Medium", topics: ["Array", "Two Pointers"], acceptance: 33.5 },
  { id: 15, title: "Word Search", difficulty: "Medium", topics: ["Array", "Recursion"], acceptance: 41.8 },
  { id: 16, title: "Trapping Rain Water", difficulty: "Hard", topics: ["Array", "Two Pointers", "Stack", "DP"], acceptance: 60.2 },
  { id: 17, title: "Merge Intervals", difficulty: "Medium", topics: ["Array", "Greedy"], acceptance: 47.2, solved: true },
  { id: 18, title: "Course Schedule", difficulty: "Medium", topics: ["Graph", "DP", "Recursion"], acceptance: 46.3 },
  { id: 19, title: "Number of Islands", difficulty: "Medium", topics: ["Array", "Graph", "Recursion"], acceptance: 58.1 },
  { id: 20, title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", topics: ["Tree", "String", "Recursion"], acceptance: 55.8 },
  { id: 21, title: "LRU Cache", difficulty: "Medium", topics: ["Hash Table", "Linked List"], acceptance: 42.0 },
  { id: 22, title: "Coin Change", difficulty: "Medium", topics: ["Array", "DP"], acceptance: 43.1 },
  { id: 23, title: "Longest Common Subsequence", difficulty: "Medium", topics: ["String", "DP"], acceptance: 58.7 },
  { id: 24, title: "Edit Distance", difficulty: "Medium", topics: ["String", "DP"], acceptance: 54.5 },
  { id: 25, title: "Find Median from Data Stream", difficulty: "Hard", topics: ["Two Pointers", "Greedy"], acceptance: 52.3 },
];

export const topicsList: Topic[] = ["Array", "String", "Linked List", "Tree", "Graph", "DP", "Binary Search", "Stack", "Hash Table", "Two Pointers", "Sliding Window", "Recursion", "Greedy", "Math"];
