import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Hand } from "lucide-react";
import bg from "@/assets/bg.png";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Signup = () => {
   const navigate = useNavigate();
   const [userName, setUserName] = React.useState("");
   const [email, setEmail] = React.useState("");
   const [password, setPassword] = React.useState("");
   const [isSubmitting,setisSubmitting] = React.useState(false);

    const haddleSubmit = async () => {
        try {
            setisSubmitting(true);
            const response = await axios.post("http://localhost:4000/api/signup", {
                name: userName,
                email: email,
                password: password
            });
            console.log(response.data);
            navigate("/signin");
        } catch (error) {
            console.error("Error signing up:", error);
        }
        finally{
            setisSubmitting(false);
        }
    };



  return (
    <div
      className="relative min-h-[90vh] flex items-center justify-center bg-background"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Glow effect */}
      <div className="absolute w-[400px] h-[400px] bg-primary/20 blur-3xl rounded-full top-10 left-10"></div>

      <Card className="z-10 w-full max-w-sm border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl rounded-2xl">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold tracking-wide">
            DEV CODE
          </CardTitle>

          <CardDescription className="flex items-center justify-center text-gray-400">
            Welcome
            <Hand className="ml-2 h-5 w-5 text-primary animate-bounce" />
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-4">
            <Input
              id="name"
              type="text"
              placeholder="Full name"
              className="bg-white/5 border-white/10 focus:border-primary focus:ring-primary/40 transition-all"
              required
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            <Input
              id="email"
              type="email"
              placeholder="Email address"
              className="bg-white/5 border-white/10 focus:border-primary focus:ring-primary/40 transition-all"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="space-y-2">
              <Input
                id="password"
                type="password"
                placeholder="Password"
                className="bg-white/5 border-white/10 focus:border-primary focus:ring-primary/40 transition-all"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {/* <div className="flex justify-end">
                <a
                  href="#"
                  className="text-xs text-muted-foreground hover:text-primary transition"
                >
                  Forgot password?
                </a>
              </div> */}
            </div>

          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button className="w-full bg-primary hover:bg-primary/90 transition-all shadow-lg" 
            onClick={haddleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing Up..." : "Sign Up"}    
          </Button>

          <Button
            variant="outline"
            className="w-full border-white/10 hover:bg-white/10 transition"
          >
            Continue with Google
          </Button>

          <p className="text-xs text-muted-foreground">
            Don’t have an account?{" "}
            <span className="text-primary cursor-pointer hover:underline">
              Sign in
            </span>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Signup;