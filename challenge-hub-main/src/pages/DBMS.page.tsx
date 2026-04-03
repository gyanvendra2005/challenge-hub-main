import { useState } from "react";
import { Search, Database, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";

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
    question: "What is Object Oriented Programming (OOPs)?",
    answer: `Object Oriented Programming is a programming paradigm where the complete software operates as a bunch of objects talking to each other. An object is a collection of data and the methods which operate on that data.`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 2,
    question: "Why OOPs?",
    answer: `The main advantage of OOP is better manageable code that covers the following:

The overall understanding of the software is increased as the distance between the language spoken by developers and that spoken by users.
Object orientation eases maintenance by the use of encapsulation.  One can easily change the underlying representation by keeping the methods the same.
The OOPs paradigm is mainly useful for relatively big software.`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 3,
    question: "What other paradigms of programming exist besides OOPs?",
    answer: `The programming paradigm is referred to the technique or approach of writing a program. The programming paradigms can be classified into the following types:

1. Imperative Programming Paradigm

It is a programming paradigm that works by changing the program state through assignment statements. The main focus in this paradigm is on how to achieve the goal.

Procedural Programming Paradigm: Based on procedure calls.
Object-Oriented Programming: Uses objects.
Parallel Programming: Executes tasks concurrently.

2. Declarative Programming Paradigm

Logical Programming: Based on formal logic.
Functional Programming: Uses functions.
Database Programming Paradigm: Manages structured data.`,
    category: "OOP",
    difficulty: "Intermediate"
  },
  {
    id: 4,
    question: "What is the difference between Structured Programming and OOP?",
    answer: `OOP is based on objects and follows bottom-up approach.
Structured programming is based on functions and follows top-down approach.

OOP restricts data access and improves security.
Structured programming allows free data flow.`,
    category: "OOP",
    difficulty: "Intermediate"
  },
  {
    id: 5,
    question: "What are some commonly used OOP languages?",
    answer: `C++
Java
Python
JavaScript
C#
Ruby`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 6,
    question: "What is a Class?",
    answer: `A class is a building block of Object-Oriented Programs. It is a user-defined data type that contains the data members and member functions that operate on the data members.`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 7,
    question: "What is an Object?",
    answer: `An object is an instance of a class.

#include <iostream>
using namespace std;

class Student {
public:
    string name;
};

int main()
{
    Student student1;
    student1.name = "Rahul";

    cout << "student1.name: " << student1.name;

    return 0;
}

Output
student1.name: Rahul`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 8,
    question: "What are the main features of OOPs?",
    answer: `Encapsulation
Data Abstraction
Polymorphism
Inheritance`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 9,
    question: "What is Encapsulation?",
    answer: `Encapsulation is the binding of data and methods that manipulate them into a single unit such that the sensitive data is hidden from the users.`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 10,
    question: "What is Abstraction?",
    answer: `Abstraction means showing only necessary information and hiding implementation details.`,
    category: "OOP",
    difficulty: "Basic"
  },

  {
    id: 11,
    question: "What is Inheritance?",
    answer: `A class is derived from another class and inherits its properties.`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 12,
    question: "What is Polymorphism?",
    answer: `Polymorphism means having multiple forms and behavior based on context.`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 13,
    question: "What is method overloading?",
    answer: `Multiple methods with same name but different parameters.`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 14,
    question: "What is method overriding?",
    answer: `Redefining parent method in child class.`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 15,
    question: "What is constructor?",
    answer: `class base {
public:
    base() { cout << "This is a constructor"; }
};`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 16,
    question: "What is destructor?",
    answer: `class base {
public:
    ~base() { cout << "This is a destructor"; }
};`,
    category: "OOP",
    difficulty: "Basic"
  },
  {
    id: 17,
    question: "What is DBMS?",
    answer: `A Database Management System (DBMS) is software that is used to manage and organize databases.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 18,
    question: "What are advantages of DBMS?",
    answer: `Data Integrity
Data Security
Reduced Redundancy
Backup and Recovery
Concurrent Access`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 19,
    question: "What is Primary Key?",
    answer: `Unique identifier for each record.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 20,
    question: "What is Foreign Key?",
    answer: `Used to link tables.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 21,
    question: "What is denormalization? How does it differ from normalization?",
    answer: `Denormalization is the process of combining tables to improve query performance, often by introducing redundancy. While normalization minimizes redundancy, denormalization sacrifices some of it to improve speed for read-heavy operations.

Difference:

Normalization: Focuses on minimizing redundancy and improving data integrity.
Denormalization: Adds redundancy for performance optimization in some cases.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 22,
    question: "What is a candidate key in DBMS?",
    answer: `A Candidate Key is a set of one or more attributes that can uniquely identify a tuple in a relation. A relation can have multiple candidate keys, and one of them is chosen as the primary key.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 23,
    question: "What is the use of the SQL SELECT statement?",
    answer: `The SELECT statement is used to query data from one or more tables. It allows you to retrieve specific columns or all columns, optionally applying filters (WHERE), sorting (ORDER BY), and joining multiple tables.

Example:

SELECT NAME, AGE FROM STUDENT WHERE AGE > 18;`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 24,
    question: "What is a view in DBMS? How does it differ from a table?",
    answer: `A View is a virtual table created by querying one or more base tables. It does not store data physically but dynamically retrieves it when queried. Unlike a table, a view does not store its own data but presents data from other tables.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 25,
    question: "What are the different types of relationships in DBMS?",
    answer: `The three main types of relationships in DBMS are:

One-to-One (1:1): A record in one table is associated with a single record in another table.
One-to-Many (1:M): A record in one table is associated with multiple records in another table.
Many-to-Many (M:M): Multiple records in one table are associated with multiple records in another table.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 26,
    question: "Explain the concept of a schema in DBMS.",
    answer: `A schema in DBMS is the structure that defines the organization of data in a database. It includes tables, views, relationships, and other elements.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 27,
    question: "What are constraints in DBMS?",
    answer: `Constraints in DBMS are rules that limit the type of data that can be inserted into a table to ensure data integrity and consistency.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 28,
    question: "What are the different types of constraints in DBMS?",
    answer: `NOT NULL
PRIMARY KEY
FOREIGN KEY
UNIQUE
CHECK
DEFAULT`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 29,
    question: "What is the difference between DELETE and TRUNCATE?",
    answer: `DELETE removes specific rows and can be rolled back.
TRUNCATE removes all rows and cannot be rolled back.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 30,
    question: "What is an index in DBMS?",
    answer: `An index is a data structure that improves the speed of data retrieval operations on a database table.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },

  {
    id: 31,
    question: "What is the role of DBA?",
    answer: `Database Administrator manages database design, security, backup, recovery, and performance tuning.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 32,
    question: "What is ER Diagram?",
    answer: `An Entity-Relationship Diagram (ERD) is a visual representation of entities and relationships in a database.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 33,
    question: "What is JOIN in SQL?",
    answer: `SELECT * FROM Student
INNER JOIN Course ON Student.ID = Course.StudentID;

SELECT * FROM Student
LEFT JOIN Course ON Student.ID = Course.StudentID;

SELECT * FROM Student
RIGHT JOIN Course ON Student.ID = Course.StudentID;

SELECT * FROM Student
FULL JOIN Course ON Student.ID = Course.StudentID;

SELECT * FROM Student
CROSS JOIN Course;`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 34,
    question: "What is subquery?",
    answer: `SELECT Name FROM Student
WHERE Age > (SELECT AVG(Age) FROM Student);`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 35,
    question: "What are aggregate functions?",
    answer: `SELECT COUNT(*) FROM Student;
SELECT SUM(Amount) FROM Orders;
SELECT AVG(Salary) FROM Employees;
SELECT MAX(Age) FROM Student;
SELECT MIN(Salary) FROM Employees;`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 36,
    question: "What is transaction in DBMS?",
    answer: `A transaction is a sequence of operations executed as a single unit of work.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 37,
    question: "What is ACID property?",
    answer: `Atomicity
Consistency
Isolation
Durability`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 38,
    question: "What is stored procedure?",
    answer: `CREATE PROCEDURE GetStudentDetails(IN student_id INT)
BEGIN
   SELECT * FROM Student WHERE ID = student_id;
END;`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 39,
    question: "What is trigger?",
    answer: `CREATE TRIGGER after_student_insert
AFTER INSERT ON Student
FOR EACH ROW
BEGIN
   INSERT INTO AuditLog (Action, StudentID, ActionTime)
   VALUES ('INSERT', NEW.ID, NOW());
END;`,
    category: "DBMS",
    difficulty: "Advanced"
  },
  {
    id: 40,
    question: "Difference between trigger and stored procedure?",
    answer: `Trigger executes automatically.
Stored procedure is manually executed.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 41,
    question: "What is the difference between UNION and UNION ALL?",
    answer: `UNION removes duplicates.
UNION ALL does not remove duplicates and is faster.

Example:

SELECT Name FROM Students
UNION
SELECT Name FROM Teachers;

SELECT Name FROM Students
UNION ALL
SELECT Name FROM Teachers;`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 42,
    question: "Explain indexing in DBMS.",
    answer: `Indexing is used to speed up data retrieval by creating a data structure for quick lookup.

Types:
Single-column index
Composite index
Unique index`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 43,
    question: "Explain normalization with forms.",
    answer: `Normalization reduces redundancy and improves data integrity.

1NF: Atomic values
2NF: Remove partial dependency
3NF: Remove transitive dependency
BCNF: Every determinant is candidate key`,
    category: "DBMS",
    difficulty: "Advanced"
  },
  {
    id: 44,
    question: "Difference between INNER JOIN and OUTER JOIN?",
    answer: `INNER JOIN returns only matching rows.
OUTER JOIN returns all rows including non-matching with NULL values.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 45,
    question: "What is data redundancy?",
    answer: `Data redundancy is duplication of data which can cause inconsistency.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 46,
    question: "What is deadlock?",
    answer: `Deadlock occurs when two transactions wait for each other to release resources.`,
    category: "DBMS",
    difficulty: "Advanced"
  },
  {
    id: 47,
    question: "What is cursor?",
    answer: `DECLARE cursor_example CURSOR FOR
SELECT * FROM Employee;`,
    category: "DBMS",
    difficulty: "Advanced"
  },
  {
    id: 48,
    question: "Types of locks in DBMS?",
    answer: `Shared Lock
Exclusive Lock
Intent Lock
Update Lock`,
    category: "DBMS",
    difficulty: "Advanced"
  },
  {
    id: 49,
    question: "Clustered vs Non-clustered index?",
    answer: `Clustered index sorts data physically.
Non-clustered index stores pointers.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 50,
    question: "What is COMMIT and ROLLBACK?",
    answer: `COMMIT saves changes permanently.
ROLLBACK undoes changes.`,
    category: "DBMS",
    difficulty: "Basic"
  },

  {
    id: 51,
    question: "Difference between super key and candidate key?",
    answer: `Super key may contain extra attributes.
Candidate key is minimal super key.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 52,
    question: "Primary key vs Unique key?",
    answer: `Primary key cannot have NULL.
Unique key can have NULL.`,
    category: "DBMS",
    difficulty: "Basic"
  },
  {
    id: 53,
    question: "What is referential integrity?",
    answer: `Ensures foreign key matches primary key.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 54,
    question: "How DBMS handles concurrency?",
    answer: `Using locking, timestamp, optimistic control, and two-phase locking.`,
    category: "DBMS",
    difficulty: "Advanced"
  },
  {
    id: 55,
    question: "Advantages of foreign keys?",
    answer: `Maintains integrity, prevents orphan records, supports cascading.`,
    category: "DBMS",
    difficulty: "Intermediate"
  },
  {
    id: 56,
    question: "What is transaction log?",
    answer: `Records all database transactions for recovery.`,
    category: "DBMS",
    difficulty: "Advanced"
  },
  {
    id: 57,
    question: "What is materialized view?",
    answer: `CREATE MATERIALIZED VIEW SalesSummary AS
SELECT Product, SUM(Quantity) FROM Sales GROUP BY Product;`,
    category: "DBMS",
    difficulty: "Advanced"
  },
  {
    id: 58,
    question: "What is GROUP BY?",
    answer: `SELECT Department, COUNT(*) FROM Employees
GROUP BY Department;`,
    category: "DBMS",
    difficulty: "Basic"
  }
]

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
