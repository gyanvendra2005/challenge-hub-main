
import Profileleft from "@/components/Profileleft";
import Profilerighttop from "@/components/Profilerighttop";
import RecentActivity from "@/components/RecentActivity";
import  BadgesSection from "@/components/BadgesSection";

import { TrendingUp, Award, Coins, Target, BookOpen, FileText, MessageSquare } from "lucide-react";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";

export default function profile() {

  const [currentstreak, setCurrentStreak] = useState(0);
  const [longeststreak, setLongestStreak] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const token = localStorage.getItem("token");
 

  const fetchProfileData = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5000/api/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Profile data:", response.data);
        setCurrentStreak(response.data.currentStreak);
        setLongestStreak(response.data.longestStreak);
        setUsername(response.data.name);
        setEmail(response.data.email);
    } catch (error) {
      console.error("Error fetching profile data:", error);
    }
};

     useEffect(() => {
        fetchProfileData();
    }, []);

    useEffect(() => {
        if (!token) {
            window.location.href = "/signin"; // Redirect to signin page if token doesn't exist
        }
    }, [token]);
  
  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-6">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-[300px]">
            <Profileleft username={username} email={email} currentStreak={currentstreak} longestStreak={longeststreak} />
          </div>

          {/* RIGHT SECTION */}
          <div className="flex-1 space-y-5">
            {/* TOP STATS ROW */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Problems Solved Chart */}
              <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 flex justify-center items-center">
                <Profilerighttop />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                {/* Points Card */}
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-4 border border-purple-500/30 hover:border-purple-500/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Coins className="w-4 h-4 text-purple-400" />
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">Points</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-400">1,000</p>
                  <p className="text-[10px] text-gray-400 mt-1">Redeem rewards</p>
                </div>

                {/* Challenges Card */}
                <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-4 border border-green-500/30 hover:border-green-500/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-green-400" />
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">Solved</span>
                  </div>
                  <p className="text-2xl font-bold text-green-400">100</p>
                  <p className="text-[10px] text-gray-400 mt-1">Keep going!</p>
                </div>

                {/* Ranking Card */}
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30 hover:border-blue-500/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-blue-400" />
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">Ranking</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-400">#1,234</p>
                  <p className="text-[10px] text-green-400 mt-1">↑ 23 this week</p>
                </div>

                {/* Accuracy Card */}
                <div className="bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-xl p-4 border border-orange-500/30 hover:border-orange-500/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-orange-400" />
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">Accuracy</span>
                  </div>
                  <p className="text-2xl font-bold text-orange-400">87%</p>
                  <p className="text-[10px] text-gray-400 mt-1">Success rate</p>
                </div>
              </div>
            </div>

            {/* MIDDLE ROW - Recent Activity & Badges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <RecentActivity />
              <BadgesSection />
            </div>

            {/* BOTTOM SECTION - Resources */}
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h3 className="text-sm font-bold mb-4">Learning Resources</h3>
              <p className="text-xs text-gray-400 mb-5">
                Enhance your skills with our comprehensive learning materials
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button className="flex items-center gap-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-purple-500/50 rounded-lg p-4 transition-all text-left group">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                    <FileText className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Resume Builder</p>
                    <p className="text-[10px] text-gray-500">Create professional CV</p>
                  </div>
                </button>

                <button className="flex items-center gap-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-blue-500/50 rounded-lg p-4 transition-all text-left group">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                    <BookOpen className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">CSE Questions</p>
                    <p className="text-[10px] text-gray-500">Core concepts guide</p>
                  </div>
                </button>

                <button className="flex items-center gap-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-green-500/50 rounded-lg p-4 transition-all text-left group">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                    <MessageSquare className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Interview Prep</p>
                    <p className="text-[10px] text-gray-500">Fullstack questions</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}