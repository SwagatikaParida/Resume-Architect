import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FileText, Loader2 } from "lucide-react";

export default function Signup() {
  const [, setLocation] = useLocation();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [strength, setStrength] = useState(0);

  useEffect(() => {
    let s = 0;
    if (password.length > 5) s += 1;
    if (password.length > 8) s += 1;
    if (/[A-Z]/.test(password)) s += 1;
    if (/[0-9!@#\$%\^&\*]/.test(password)) s += 1;
    setStrength(s);
  }, [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !email || !password) return;
    
    setIsLoading(true);
    setTimeout(() => {
      // Mock auth
      localStorage.setItem("resumeforge_user", JSON.stringify({ 
        name: `${firstName} ${lastName}`.trim(), 
        email, 
        createdAt: new Date().toISOString() 
      }));
      setLocation("/");
    }, 1000);
  };

  const strengthColors = ["bg-muted", "bg-destructive", "bg-orange-500", "bg-primary", "bg-accent"];

  return (
    <div className="min-h-screen flex flex-row-reverse">
      {/* Right Panel - Illustrated */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-bl from-accent via-teal-600 to-primary p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
        
        <div className="relative z-10 flex justify-end">
          <Link href="/landing" className="flex items-center gap-2 w-max">
            <span className="text-2xl font-display font-bold tracking-tight">ResumeForge</span>
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </Link>
        </div>

        <div className="relative z-10 max-w-md mx-auto text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-48 h-64 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 mx-auto mb-8 shadow-2xl flex flex-col p-4 gap-2 transform -rotate-6 hover:rotate-0 transition-transform"
          >
            <div className="w-1/2 h-3 bg-white/40 rounded-full mb-2"></div>
            <div className="w-full h-2 bg-white/20 rounded-full"></div>
            <div className="w-5/6 h-2 bg-white/20 rounded-full"></div>
            <div className="w-full h-2 bg-white/20 rounded-full mt-4"></div>
            <div className="w-4/6 h-2 bg-white/20 rounded-full"></div>
            <div className="flex-1"></div>
            <div className="w-full h-8 bg-white/30 rounded-lg"></div>
          </motion.div>

          <h2 className="text-4xl font-display font-bold mb-4">Start your journey</h2>
          <p className="text-lg text-white/80">
            Join thousands of professionals who have successfully landed their dream roles using our platform.
          </p>
        </div>

        <div className="relative z-10 text-white/50 text-sm text-right">
          © {new Date().getFullYear()} ResumeForge
        </div>
      </div>

      {/* Left Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 bg-background">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md space-y-8"
        >
          <div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">Create your account</h2>
            <p className="text-muted-foreground">Join us and start building your future today.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80 ml-1">First Name</label>
                <Input 
                  value={firstName} 
                  onChange={e => setFirstName(e.target.value)} 
                  className="h-12 bg-muted/50 border-transparent focus:border-primary focus:bg-background" 
                  placeholder="Jane"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80 ml-1">Last Name</label>
                <Input 
                  value={lastName} 
                  onChange={e => setLastName(e.target.value)} 
                  className="h-12 bg-muted/50 border-transparent focus:border-primary focus:bg-background" 
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80 ml-1">Email Address</label>
              <Input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                className="h-12 bg-muted/50 border-transparent focus:border-primary focus:bg-background" 
                placeholder="name@example.com"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80 ml-1">Password</label>
              <Input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                className="h-12 bg-muted/50 border-transparent focus:border-primary focus:bg-background" 
                placeholder="Create a strong password"
                required
              />
              <div className="flex gap-1 mt-2 px-1">
                {[1, 2, 3, 4].map(level => (
                  <div 
                    key={level} 
                    className={`h-1.5 w-1/4 rounded-full transition-colors duration-300 ${level <= strength ? strengthColors[strength] : 'bg-muted'}`} 
                  />
                ))}
              </div>
            </div>

            <div className="flex items-start space-x-2 pt-2">
              <Checkbox id="terms" required className="mt-1" />
              <label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed">
                I agree to the <a href="#" className="text-primary hover:underline">Terms of Service</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>
              </label>
            </div>

            <Button type="submit" className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20" disabled={isLoading}>
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
