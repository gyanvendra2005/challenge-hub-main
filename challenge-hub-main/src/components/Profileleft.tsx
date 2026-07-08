import { User, Mail, MapPin, Calendar, Award, Zap } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState } from "react";
import axios from "axios";

const Profileleft = ({
  username,
  email,
  currentStreak,
  longestStreak,
}: {
  username: string;
  email: string;
  currentStreak: number;
  longestStreak: number;
}) => {
  const [skills, setSkills] = useState([
    "JavaScript",
    "React",
    "Python",
    "DSA",
  ]);
  const [newSkill, setNewSkill] = useState("");

  const addSkill = async () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.post(
          "http://localhost:5000/api/skills",
          { skills: [newSkill] }, 
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setSkills([...skills, newSkill.trim()]);
        setNewSkill("");
      } catch (error) {
        // console.error("Error adding skill:", error);
        console.log("Failed to add skill. Please try again.", error);
      }
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };

  return (
    <div className="flex flex-col space-y-4">
      {/* Profile Section */}
      <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
        {/* Profile Picture */}
        <div className="flex flex-col items-center mb-4">
          <div className="h-20 w-20 rounded-full border-2 border-purple-500 flex items-center justify-center bg-gradient-to-br from-purple-600 to-purple-800 mb-3">
            <User className="w-10 h-10 text-white" />
          </div>
          <h3 className="font-bold text-base">{username}</h3>
          <p className="text-xs text-purple-400">{email}</p>
        </div>

        {/* User Stats */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2 text-gray-400">
            <Award className="w-3.5 h-3.5" />
            <span>
              Rank: <span className="text-white font-semibold">#1,234</span>
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Zap className="w-3.5 h-3.5" />
            <span>
              Level: <span className="text-white font-semibold">12</span>
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>
              Joined: <span className="text-white">Jan 2025</span>
            </span>
          </div>
        </div>
      </div>

      {/* Level Progress */}
      <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold">Level Progress</span>
          <span className="text-xs text-gray-400">75%</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
            style={{ width: "75%" }}
          ></div>
        </div>
        <p className="text-xs text-gray-400 mt-2">250 XP to Level 13</p>
      </div>

      {/* Skills Section */}
      <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
        <h4 className="text-sm font-bold mb-3">Skills</h4>

        {/* Skills Display */}
        <div className="flex flex-wrap gap-2 mb-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-purple-600/20 border border-purple-500/50 text-purple-300 px-2 py-1 rounded text-xs flex items-center gap-1 cursor-pointer hover:bg-purple-600/30 transition-colors"
              onClick={() => removeSkill(skill)}
            >
              {skill}
              <span className="text-[10px] opacity-70">×</span>
            </span>
          ))}
        </div>

        {/* Add Skill */}
        <div className="flex gap-2">
          <Input
            placeholder="Add skill"
            className="bg-gray-800 border-gray-700 h-8 text-xs"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addSkill()}
          />
          <Button
            className="bg-purple-600 hover:bg-purple-700 h-8 px-3 text-xs"
            onClick={addSkill}
          >
            Add
          </Button>
        </div>
      </div>

      {/* Streak Counter */}
      <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl p-4 border border-orange-500/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">Current Streak</p>
            <p className="text-2xl font-bold">🔥 {currentStreak}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Best</p>
            <p className="text-sm font-bold text-orange-400">
              {longestStreak} days
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profileleft;
