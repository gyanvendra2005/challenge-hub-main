import { useState } from "react";
import { Search, BookOpen, ChevronDown, ChevronUp, Code } from "lucide-react";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";

interface Question {
  id: number;
  question: string;
  answer: string;
  category: string;
  difficulty: "Basic" | "Intermediate" | "Advanced";
}

const oopsQuestions: Question[] = [
  {
    id: 1,
    question: "What is Object-Oriented Programming (OOP)?",
    answer: "Object-Oriented Programming (OOP) is a programming paradigm where software is designed using objects. An object contains both data (attributes) and methods (functions). It helps in modeling real-world entities and improves modularity, reusability, and maintainability of code.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 2,
    question: "Why do we use OOP?",
    answer: "OOP is used because it makes programs easier to understand, maintain, and reuse. It supports modular design, reduces redundancy through inheritance, ensures data security via encapsulation, and models real-world problems effectively.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 3,
    question: "What are the main features of OOP?",
    answer: "The main features of OOP are Encapsulation (data hiding), Abstraction (hiding implementation), Inheritance (code reuse), and Polymorphism (multiple behaviors). These help in writing flexible and reusable code.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 4,
    question: "What is a class?",
    answer: "A class is a blueprint or template used to create objects. It defines properties (variables) and behaviors (methods) that the objects created from it will have.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 5,
    question: "What is an object?",
    answer: "An object is an instance of a class. It represents a real-world entity and contains data and methods that operate on that data.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 6,
    question: "What is encapsulation?",
    answer: "Encapsulation is the process of binding data and methods into a single unit (class) and restricting direct access to some components. It is achieved using access modifiers like private, protected, and public.",
    category: "Encapsulation",
    difficulty: "Basic"
  },
  {
    id: 7,
    question: "What is abstraction?",
    answer: "Abstraction means hiding complex implementation details and showing only essential features to the user. It reduces complexity and improves efficiency.",
    category: "Abstraction",
    difficulty: "Basic"
  },
  {
    id: 8,
    question: "What is inheritance?",
    answer: "Inheritance is a mechanism where one class (child) inherits properties and behaviors from another class (parent). It promotes code reuse and establishes relationships between classes.",
    category: "Inheritance",
    difficulty: "Basic"
  },
  {
    id: 9,
    question: "What is polymorphism?",
    answer: "Polymorphism allows a method or function to behave differently based on the object that calls it. It enables flexibility and reuse of code.",
    category: "Polymorphism",
    difficulty: "Basic"
  },
  {
    id: 10,
    question: "What are types of polymorphism?",
    answer: "Polymorphism is of two types: Compile-time polymorphism (method overloading) and Runtime polymorphism (method overriding).",
    category: "Polymorphism",
    difficulty: "Basic"
  },

  {
    id: 11,
    question: "What is method overloading?",
    answer: "Method overloading allows multiple methods with the same name but different parameters in the same class. It is resolved at compile time.",
    category: "Polymorphism",
    difficulty: "Basic"
  },
  {
    id: 12,
    question: "What is method overriding?",
    answer: "Method overriding allows a subclass to provide a specific implementation of a method already defined in its parent class. It is resolved at runtime.",
    category: "Polymorphism",
    difficulty: "Basic"
  },
  {
    id: 13,
    question: "What are access specifiers?",
    answer: "Access specifiers define the visibility of class members. Common types are public, private, and protected.",
    category: "Access Modifiers",
    difficulty: "Basic"
  },
  {
    id: 14,
    question: "What is a constructor?",
    answer: "A constructor is a special method that is automatically called when an object is created. It is used to initialize object properties.",
    category: "Constructors",
    difficulty: "Basic"
  },
  {
    id: 15,
    question: "What is a destructor?",
    answer: "A destructor is a method that is automatically called when an object is destroyed. It is used to release resources.",
    category: "Constructors",
    difficulty: "Basic"
  },
  {
    id: 16,
    question: "What is a copy constructor?",
    answer: "A copy constructor creates a new object by copying an existing object of the same class.",
    category: "Constructors",
    difficulty: "Intermediate"
  },
  {
    id: 17,
    question: "What are types of inheritance?",
    answer: "Types of inheritance include Single, Multiple, Multilevel, Hierarchical, and Hybrid inheritance.",
    category: "Inheritance",
    difficulty: "Basic"
  },
  {
    id: 18,
    question: "What is multiple inheritance?",
    answer: "Multiple inheritance is when a class inherits properties from more than one parent class.",
    category: "Inheritance",
    difficulty: "Intermediate"
  },
  {
    id: 19,
    question: "What are limitations of inheritance?",
    answer: "Inheritance can lead to tight coupling, increased complexity, and difficulty in maintenance if not designed properly.",
    category: "Inheritance",
    difficulty: "Intermediate"
  },
  {
    id: 20,
    question: "What is a virtual function?",
    answer: "A virtual function is used to achieve runtime polymorphism by allowing a function to be overridden in derived classes.",
    category: "Polymorphism",
    difficulty: "Intermediate"
  },

  {
    id: 21,
    question: "What is a pure virtual function?",
    answer: "A pure virtual function is a function declared in a base class without implementation. It must be implemented by derived classes.",
    category: "Abstraction",
    difficulty: "Intermediate"
  },
  {
    id: 22,
    question: "What is an abstract class?",
    answer: "An abstract class cannot be instantiated and is used as a base class. It may contain abstract methods.",
    category: "Abstraction",
    difficulty: "Intermediate"
  },
  {
    id: 23,
    question: "What is an interface?",
    answer: "An interface is a collection of abstract methods that define a contract for implementing classes.",
    category: "Abstraction",
    difficulty: "Intermediate"
  },
  {
    id: 24,
    question: "Difference between abstract class and interface?",
    answer: "Abstract classes can have both implemented and unimplemented methods, while interfaces only have method declarations.",
    category: "Abstraction",
    difficulty: "Intermediate"
  },
  {
    id: 25,
    question: "What is the 'this' keyword?",
    answer: "The 'this' keyword refers to the current object of a class and helps distinguish between instance variables and parameters.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 26,
    question: "What is the 'super' keyword?",
    answer: "The 'super' keyword is used to access parent class methods and constructors.",
    category: "Inheritance",
    difficulty: "Basic"
  },
  {
    id: 27,
    question: "What is compile-time polymorphism?",
    answer: "Compile-time polymorphism is achieved using method overloading and is resolved during compilation.",
    category: "Polymorphism",
    difficulty: "Intermediate"
  },
  {
    id: 28,
    question: "What is runtime polymorphism?",
    answer: "Runtime polymorphism is achieved using method overriding and is resolved during execution.",
    category: "Polymorphism",
    difficulty: "Intermediate"
  },
  {
    id: 29,
    question: "What is data hiding?",
    answer: "Data hiding is the practice of restricting access to internal object data using access modifiers.",
    category: "Encapsulation",
    difficulty: "Basic"
  },
  {
    id: 30,
    question: "What is structured programming?",
    answer: "Structured programming is a paradigm that divides programs into smaller functions to improve clarity and maintainability.",
    category: "Fundamentals",
    difficulty: "Basic"
  },

  {
    id: 31,
    question: "Difference between OOP and structured programming?",
    answer: "OOP focuses on objects and data abstraction, while structured programming focuses on functions and step-by-step execution.",
    category: "Fundamentals",
    difficulty: "Intermediate"
  },
  {
    id: 32,
    question: "What are friend functions?",
    answer: "Friend functions can access private and protected members of a class even though they are not part of the class.",
    category: "Advanced Concepts",
    difficulty: "Advanced"
  },
  {
    id: 33,
    question: "What is a friend class?",
    answer: "A friend class can access private and protected members of another class.",
    category: "Advanced Concepts",
    difficulty: "Advanced"
  },
  {
    id: 34,
    question: "Can constructors be overloaded?",
    answer: "Yes, constructors can be overloaded by defining multiple constructors with different parameters.",
    category: "Constructors",
    difficulty: "Basic"
  },
  {
    id: 35,
    question: "Can destructors be overloaded?",
    answer: "No, a class can only have one destructor.",
    category: "Constructors",
    difficulty: "Basic"
  },
  {
    id: 36,
    question: "How much memory does a class occupy?",
    answer: "A class itself does not occupy memory. Memory is allocated when objects of the class are created.",
    category: "Memory",
    difficulty: "Basic"
  },
  {
    id: 37,
    question: "Is it necessary to create objects from a class?",
    answer: "No, static methods can be accessed without creating objects.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 38,
    question: "What is garbage collection?",
    answer: "Garbage collection is automatic memory management that frees unused memory.",
    category: "Memory",
    difficulty: "Intermediate"
  },
  {
    id: 39,
    question: "What are programming paradigms?",
    answer: "Programming paradigms are different approaches to programming such as OOP, procedural, and functional programming.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 40,
    question: "Name common OOP languages.",
    answer: "Common OOP languages include Java, C++, Python, C#, Ruby, and JavaScript.",
    category: "Fundamentals",
    difficulty: "Basic"
  },

  {
    id: 41,
    question: "What is multiple inheritance problem (diamond problem)?",
    answer: "The diamond problem occurs when a class inherits from two classes that have a common base class, leading to ambiguity.",
    category: "Inheritance",
    difficulty: "Advanced"
  },
  {
    id: 42,
    question: "What is tight coupling?",
    answer: "Tight coupling means classes are highly dependent on each other, making maintenance difficult.",
    category: "Design",
    difficulty: "Intermediate"
  },
  {
    id: 43,
    question: "What is loose coupling?",
    answer: "Loose coupling reduces dependency between classes, improving flexibility and maintainability.",
    category: "Design",
    difficulty: "Intermediate"
  },
  {
    id: 44,
    question: "What is composition?",
    answer: "Composition is a design principle where a class contains objects of other classes instead of inheriting them.",
    category: "Design",
    difficulty: "Intermediate"
  },
  {
    id: 45,
    question: "Difference between composition and inheritance?",
    answer: "Inheritance represents 'is-a' relationship, while composition represents 'has-a' relationship.",
    category: "Design",
    difficulty: "Intermediate"
  },
  {
    id: 46,
    question: "What is method hiding?",
    answer: "Method hiding occurs when a static method in a subclass hides a static method in the parent class.",
    category: "Polymorphism",
    difficulty: "Advanced"
  },
  {
    id: 47,
    question: "What is operator overloading?",
    answer: "Operator overloading allows operators to work differently for user-defined types.",
    category: "Polymorphism",
    difficulty: "Intermediate"
  },
  {
    id: 48,
    question: "What is function overriding vs overloading?",
    answer: "Overloading happens within same class (compile-time), overriding happens in inheritance (runtime).",
    category: "Polymorphism",
    difficulty: "Basic"
  },
  {
    id: 49,
    question: "What is static keyword?",
    answer: "Static keyword makes a member belong to class rather than instances.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 50,
    question: "What is final keyword?",
    answer: "Final keyword prevents modification (method override or inheritance).",
    category: "Fundamentals",
    difficulty: "Intermediate"
  },

  {
    id: 51,
    question: "What is late binding?",
    answer: "Late binding means method calls are resolved at runtime.",
    category: "Polymorphism",
    difficulty: "Intermediate"
  },
  {
    id: 52,
    question: "What is early binding?",
    answer: "Early binding means method calls are resolved at compile time.",
    category: "Polymorphism",
    difficulty: "Intermediate"
  },
  {
    id: 53,
    question: "What is message passing?",
    answer: "Objects communicate with each other using method calls, known as message passing.",
    category: "Fundamentals",
    difficulty: "Basic"
  },
  {
    id: 54,
    question: "What is dynamic dispatch?",
    answer: "Dynamic dispatch determines which method to call at runtime.",
    category: "Polymorphism",
    difficulty: "Advanced"
  },
  {
    id: 55,
    question: "What is object slicing?",
    answer: "Object slicing occurs when a derived class object is assigned to a base class object, losing derived properties.",
    category: "Advanced Concepts",
    difficulty: "Advanced"
  },
  {
    id: 56,
    question: "What is deep copy vs shallow copy?",
    answer: "Shallow copy copies references, deep copy duplicates actual data.",
    category: "Memory",
    difficulty: "Intermediate"
  },
  {
    id: 57,
    question: "What is singleton class?",
    answer: "A singleton class ensures only one instance of the class exists.",
    category: "Design",
    difficulty: "Advanced"
  },
  {
    id: 58,
    question: "What is SOLID principle?",
    answer: "SOLID principles are design guidelines for writing maintainable and scalable OOP code.",
    category: "Design",
    difficulty: "Advanced"
  },
  {
    id: 59,
    question: "What is dependency injection?",
    answer: "Dependency injection is a technique where dependencies are provided externally.",
    category: "Design",
    difficulty: "Advanced"
  },
  {
    id: 60,
    question: "What is interface segregation principle?",
    answer: "Clients should not be forced to depend on methods they do not use.",
    category: "Design",
    difficulty: "Advanced"
  }
];

const QuestionCard = ({ question }: { question: Question }) => {
  const [isOpen, setIsOpen] = useState(false);

  const difficultyColor = {
    Basic: "bg-green-500/10 text-green-400 border-green-500/30",
    Intermediate: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    Advanced: "bg-red-500/10 text-red-400 border-red-500/30",
  };

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 overflow-hidden hover:border-purple-500/50 transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-start justify-between gap-4 text-left hover:bg-gray-800/50 transition-colors"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={`text-[10px] ${difficultyColor[question.difficulty]}`}>
              {question.difficulty}
            </Badge>
            <Badge className="text-[10px] bg-purple-500/10 text-purple-400 border-purple-500/30">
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

const OOPSPage = () => {
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(oopsQuestions.map(q => q.category)));
  const difficulties = ["Basic", "Intermediate", "Advanced"];

  const filteredQuestions = oopsQuestions.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(search.toLowerCase()) ||
                         q.answer.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = !selectedDifficulty || q.difficulty === selectedDifficulty;
    const matchesCategory = !selectedCategory || q.category === selectedCategory;
    
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

  const stats = {
    total: oopsQuestions.length,
    basic: oopsQuestions.filter(q => q.difficulty === "Basic").length,
    intermediate: oopsQuestions.filter(q => q.difficulty === "Intermediate").length,
    advanced: oopsQuestions.filter(q => q.difficulty === "Advanced").length,
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto py-6 px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Object-Oriented Programming (OOP)</h1>
              <p className="text-xs text-gray-400">Master OOP concepts for technical interviews</p>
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
              className="pl-10 bg-gray-900 border-gray-800 text-sm h-10 focus:border-purple-500"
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
                      ? "bg-purple-600 text-white border-purple-500"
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
            Showing {filteredQuestions.length} of {oopsQuestions.length} questions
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

export default OOPSPage;
