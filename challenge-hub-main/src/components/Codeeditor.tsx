import Editor from "@monaco-editor/react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Bot, Loader, Pause, Play, Repeat, Sparkles, Timer } from "lucide-react";
import axios from "axios";

function CodeEditor({flag, setFlag, code, setCode}: {flag: boolean, setFlag: React.Dispatch<React.SetStateAction<boolean>>, code: string, setCode: React.Dispatch<React.SetStateAction<string>>}) {
  const [language, setLanguage] = useState("cpp");
  const [aiOutput, setAiOutput] = useState("");
 const [count, setCount] = useState(0);
 
  const [timer, setTimer] = useState(false);
  const [isloading, setIsLoading] = useState(false);

  useEffect(() => {
    let interval;

    if (timer) {
      interval = setInterval(() => {
        setCount((c) => c + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer]);


const togleFlag = () => {
  setFlag(!flag);
  console.log(flag);
}

const submitCode = async () => {
  setIsLoading(true);
  try {
    
  const res =await axios.post("http://localhost:4000/api/code/submit", {
  code,
  language: "cpp",
  problemId: "060bf691-4c84-49d5-a320-6e2caebe03f9" });
  setAiOutput(res.data.output);
console.log(res.data);
  } catch (error) {
    console.error("Error submitting code:", error);
  } finally {
    setIsLoading(false);
  }
  }

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
      <div className="flex items-center justify-between border-b border-border">
        <div className="flex items-center space-x-2">
          <select
            className="p-2 bg-muted text-sm text-foreground rounded-tl-lg rounded-tr-lg border-b border-border"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="cpp">C++</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="javascript">JavaScript</option>
          </select>
        </div>

        <div className="flex items-center space-x-0 ">
          <Button
            variant="outline"
            size="sm"
            className="rounded-l-md border-r-0 rounded-r-none bg-card"
          >
            <Play className="mr-1 h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-none bg-card text-green-600"
            onClick={submitCode}
            disabled={isloading}
          >
            {isloading ? ( <Loader className="mr-1 h-4 w-4 animate-spin" /> ) : ( "Submit" )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-l-none rounded-r-md bg-card text-blue-500"
            onClick={togleFlag}
          >
            {/* AI Assistant */}
            {/* <Bot/> */}
            <Sparkles className="mr-1 h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center space-x-0 ">
            {/* <div className="flex items-center "> */}
              <Button
                variant="outline"
                size="sm"
                className="bg-card hover:bg-blue-900"
                onClick={() => {
                  setTimer(!timer);
                  console.log(timer);
                }}
              >
                {timer ? (
                  <Pause className=" h-4 w-4 text-muted-foreground" />
                ) : (
                  <Play className=" h-4 w-4 text-muted-foreground" />
                )}
                {/* sec to hour conversion */}
                <p className=" flex  text-sm  text-white">
                   {Math.floor(count / 3600)}:
                  {Math.floor((count % 3600) / 60)
                    .toString()
                    .padStart(2, "0")}
                  :{(count % 60).toString().padStart(2, "0")}
                </p>
              </Button>
              <Button
               variant="outline"
                size="sm"
                className="ml-2 bg-card hover:bg-gray-700"
                onClick={() => setCount(0)}
              >
                <Repeat className="h-4 w-4 text-muted-foreground" />
              </Button>
            {/* </div> */}
          </div>
      </div>
      <Editor
        height="100vh"
        defaultLanguage={language}
        defaultValue={code}
        theme="hc-black"
        // className="rounded-lg border border-border bg-card overflow-hidden flex flex-col"
        onChange={(value) => setCode(value)}
      />
    </div>
  );
}

export default CodeEditor;
