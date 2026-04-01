import { useState } from "react";
import { Search, Database, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface Question {
  id: number;
  question: string;
  answer: string;
  category: string;
  difficulty: "Basic" | "Intermediate" | "Advanced";
}

const dbmsQuestions: Question[] = [
  {
    id: 1,
    question: "What is DBMS?",
    answer: "DBMS stands for Database Management System. It is a software system that allows users to create, manipulate, and manage databases. It provides an interface between the database and users or application programs, ensuring data is consistently organized and easily accessible.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 2,
    question: "What is the difference between DBMS and RDBMS?",
    answer: "DBMS stores data as files, while RDBMS stores data in tabular form (tables with rows and columns). RDBMS supports relationships between tables using foreign keys, follows ACID properties, and supports SQL. Examples: DBMS - File systems, XML; RDBMS - MySQL, PostgreSQL, Oracle.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 3,
    question: "What is a primary key?",
    answer: "A primary key is a column or set of columns that uniquely identifies each row in a table. It cannot contain NULL values and must contain unique values. A table can have only one primary key.",
    category: "Keys & Constraints",
    difficulty: "Basic"
  },
  {
    id: 4,
    question: "What is a foreign key?",
    answer: "A foreign key is a column or set of columns in one table that refers to the primary key in another table. It establishes a relationship between two tables and enforces referential integrity.",
    category: "Keys & Constraints",
    difficulty: "Basic"
  },
  {
    id: 5,
    question: "What are the ACID properties?",
    answer: "ACID stands for Atomicity (transaction is all or nothing), Consistency (database remains in consistent state), Isolation (concurrent transactions don't interfere), and Durability (committed changes are permanent even after system failure).",
    category: "Transactions",
    difficulty: "Intermediate"
  },
  {
    id: 6,
    question: "What is normalization?",
    answer: "Normalization is the process of organizing data in a database to reduce redundancy and improve data integrity. It involves dividing large tables into smaller tables and defining relationships between them. Common forms: 1NF, 2NF, 3NF, BCNF.",
    category: "Normalization",
    difficulty: "Intermediate"
  },
  {
    id: 7,
    question: "What is denormalization?",
    answer: "Denormalization is the process of adding redundant data to a normalized database to improve read performance. It's a trade-off between data redundancy and query performance, often used in data warehousing.",
    category: "Normalization",
    difficulty: "Advanced"
  },
  {
    id: 8,
    question: "What is a Join? Explain different types.",
    answer: "A Join is used to combine rows from two or more tables based on a related column. Types: INNER JOIN (matching rows), LEFT JOIN (all from left + matching from right), RIGHT JOIN (all from right + matching from left), FULL OUTER JOIN (all rows from both), CROSS JOIN (Cartesian product).",
    category: "SQL Queries",
    difficulty: "Intermediate"
  },
  {
    id: 9,
    question: "What is an index? Why is it used?",
    answer: "An index is a database structure that improves the speed of data retrieval operations on a table. It works like a book index - instead of scanning the entire table, the database can use the index to find data quickly. Trade-off: faster reads but slower writes and additional storage.",
    category: "Performance",
    difficulty: "Intermediate"
  },
  {
    id: 10,
    question: "What is the difference between DELETE and TRUNCATE?",
    answer: "DELETE removes rows one by one, can use WHERE clause, slower, can be rolled back, triggers are fired. TRUNCATE removes all rows at once, cannot use WHERE, faster, cannot be rolled back (in most DBMS), triggers are not fired. DELETE is DML, TRUNCATE is DDL.",
    category: "SQL Queries",
    difficulty: "Intermediate"
  },
  {
    id: 11,
    question: "What is a transaction?",
    answer: "A transaction is a sequence of one or more SQL operations treated as a single unit of work. It must satisfy ACID properties. A transaction begins with BEGIN TRANSACTION and ends with either COMMIT (save changes) or ROLLBACK (undo changes).",
    category: "Transactions",
    difficulty: "Basic"
  },
  {
    id: 12,
    question: "What is a deadlock?",
    answer: "A deadlock occurs when two or more transactions are waiting for each other to release locks, creating a circular dependency. None of the transactions can proceed. DBMS detects deadlocks and resolves them by aborting one transaction.",
    category: "Transactions",
    difficulty: "Advanced"
  },
  {
    id: 13,
    question: "What is a view?",
    answer: "A view is a virtual table based on the result of a SQL query. It contains rows and columns from one or more tables. Views don't store data themselves but display data stored in other tables. They provide security, simplify complex queries, and present data in different ways.",
    category: "Database Objects",
    difficulty: "Basic"
  },
  {
    id: 14,
    question: "What is a stored procedure?",
    answer: "A stored procedure is a prepared SQL code that you can save and reuse. It's stored in the database and can accept parameters, perform operations, and return results. Benefits: reusability, better performance, security, reduced network traffic.",
    category: "Database Objects",
    difficulty: "Intermediate"
  },
  {
    id: 15,
    question: "What is a trigger?",
    answer: "A trigger is a stored procedure that automatically executes when a specific event (INSERT, UPDATE, DELETE) occurs on a table. Triggers are used to maintain data integrity, enforce business rules, and audit changes. Types: BEFORE trigger, AFTER trigger.",
    category: "Database Objects",
    difficulty: "Advanced"
  },
  {
    id: 16,
    question: "What is the difference between WHERE and HAVING clause?",
    answer: "WHERE filters rows before grouping, works with individual rows, cannot use aggregate functions. HAVING filters groups after grouping, works with groups of rows, can use aggregate functions. Example: WHERE salary > 50000 vs HAVING AVG(salary) > 50000.",
    category: "SQL Queries",
    difficulty: "Intermediate"
  },
  {
    id: 17,
    question: "What are aggregate functions?",
    answer: "Aggregate functions perform calculations on a set of values and return a single value. Common functions: COUNT() - counts rows, SUM() - sum of values, AVG() - average, MAX() - maximum value, MIN() - minimum value. Used with GROUP BY clause.",
    category: "SQL Queries",
    difficulty: "Basic"
  },
  {
    id: 18,
    question: "What is 1NF, 2NF, and 3NF?",
    answer: "1NF: Each column contains atomic values, no repeating groups. 2NF: Satisfies 1NF + no partial dependency (non-key attributes fully depend on primary key). 3NF: Satisfies 2NF + no transitive dependency (non-key attributes don't depend on other non-key attributes).",
    category: "Normalization",
    difficulty: "Advanced"
  },
  {
    id: 19,
    question: "What is a candidate key?",
    answer: "A candidate key is a column or set of columns that can uniquely identify any row in a table. A table can have multiple candidate keys. The candidate key chosen as the main key becomes the primary key, others become alternate keys.",
    category: "Keys & Constraints",
    difficulty: "Intermediate"
  },
  {
    id: 20,
    question: "What is the difference between clustered and non-clustered index?",
    answer: "Clustered index: Determines physical order of data in table, only one per table, faster for range queries. Non-clustered index: Creates separate structure pointing to data, multiple allowed per table, faster for specific lookups. Primary key creates clustered index by default.",
    category: "Performance",
    difficulty: "Advanced"
  },
];

const QuestionCard = ({ question }: { question: Question }) => {
  const [isOpen, setIsOpen] = useState(false);

  const difficultyColor = {
    Basic: "bg-green-500/10 text-green-400 border-green-500/30",
    Intermediate: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    Advanced: "bg-red-500/10 text-red-400 border-red-500/30",
  };

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 overflow-hidden hover:border-blue-500/50 transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-start justify-between gap-4 text-left hover:bg-gray-800/50 transition-colors"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={`text-[10px] ${difficultyColor[question.difficulty]}`}>
              {question.difficulty}
            </Badge>
            <Badge className="text-[10px] bg-blue-500/10 text-blue-400 border-blue-500/30">
              {question.category}
            </Badge>
          </div>
          <h3 className="text-sm font-semibold text-white">{question.question}</h3>
        </div>
        <div className="flex-shrink-0">
          {isOpen ? (
            <ChevronUp className="h-5 w-5 text-gray-400" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-400" />
          )}
        </div>
      </button>
      
      {isOpen && (
        <div className="px-5 py-4 bg-gray-950 border-t border-gray-800">
          <p className="text-xs text-gray-300 leading-relaxed">{question.answer}</p>
        </div>
      )}
    </div>
  );
};

const DBMSPage = () => {
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(dbmsQuestions.map(q => q.category)));
  const difficulties = ["Basic", "Intermediate", "Advanced"];

  const filteredQuestions = dbmsQuestions.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(search.toLowerCase()) ||
                         q.answer.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = !selectedDifficulty || q.difficulty === selectedDifficulty;
    const matchesCategory = !selectedCategory || q.category === selectedCategory;
    
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

  const stats = {
    total: dbmsQuestions.length,
    basic: dbmsQuestions.filter(q => q.difficulty === "Basic").length,
    intermediate: dbmsQuestions.filter(q => q.difficulty === "Intermediate").length,
    advanced: dbmsQuestions.filter(q => q.difficulty === "Advanced").length,
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto py-6 px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Database Management System (DBMS)</h1>
              <p className="text-xs text-gray-400">Master database concepts for technical interviews</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-3 mt-4">
            <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2">
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">Total</p>
              <p className="text-lg font-bold">{stats.total}</p>
            </div>
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-2">
              <p className="text-[10px] text-green-400 uppercase tracking-wide">Basic</p>
              <p className="text-lg font-bold text-green-400">{stats.basic}</p>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-2">
              <p className="text-[10px] text-yellow-400 uppercase tracking-wide">Intermediate</p>
              <p className="text-lg font-bold text-yellow-400">{stats.intermediate}</p>
            </div>
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2">
              <p className="text-[10px] text-red-400 uppercase tracking-wide">Advanced</p>
              <p className="text-lg font-bold text-red-400">{stats.advanced}</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-gray-900 border-gray-800 text-sm h-10 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-gray-300 uppercase tracking-wide mb-2">
              Difficulty
            </p>
            <div className="flex flex-wrap gap-2">
              {difficulties.map((d) => (
                <Badge
                  key={d}
                  onClick={() => setSelectedDifficulty(selectedDifficulty === d ? null : d)}
                  className={`cursor-pointer text-xs ${
                    selectedDifficulty === d
                      ? d === "Basic"
                        ? "bg-green-600 text-white border-green-500"
                        : d === "Intermediate"
                        ? "bg-yellow-600 text-white border-yellow-500"
                        : "bg-red-600 text-white border-red-500"
                      : "bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700"
                  }`}
                >
                  {d}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-300 uppercase tracking-wide mb-2">
              Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Badge
                  key={cat}
                  onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                  className={`cursor-pointer text-xs ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white border-blue-500"
                      : "bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700"
                  }`}
                >
                  {cat}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-xs text-gray-400">
            Showing {filteredQuestions.length} of {dbmsQuestions.length} questions
          </p>
        </div>

        {/* Questions List */}
        <div className="space-y-3">
          {filteredQuestions.map((question) => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </div>

        {filteredQuestions.length === 0 && (
          <div className="py-20 text-center">
            <div className="inline-block p-4 bg-gray-900 rounded-full mb-4">
              <Search className="h-8 w-8 text-gray-600" />
            </div>
            <p className="text-gray-400 text-sm">No questions found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DBMSPage;
