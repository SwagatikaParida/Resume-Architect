import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, BarChart2, Save, CheckCircle2, ArrowRight, FileText } from "lucide-react";

export default function Landing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-background bg-hero-pattern relative overflow-hidden">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-2 rounded-xl">
            <FileText className="w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold text-foreground tracking-tight">ResumeForge</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="font-semibold">Log in</Button>
          </Link>
          <Link href="/signup">
            <Button className="font-semibold glowing-shadow bg-primary hover:bg-primary/90">Sign up</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" /> The #1 AI Resume Builder
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-display font-bold leading-tight">
              Build Your <span className="gradient-text">Dream Resume</span> in Minutes
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Create professional, ATS-friendly resumes that land interviews. Choose from premium templates and let our smart tools guide you.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground glowing-shadow">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/new">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-2 hover:bg-secondary">
                  See Templates
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-4000"></div>
            
            <div className="relative bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-6 aspect-[1/1.4] transform rotate-3 hover:rotate-0 transition-transform duration-500 max-w-md mx-auto">
              {/* Fake Resume Mockup */}
              <div className="w-full h-8 bg-gray-200 rounded mb-6 w-3/4"></div>
              <div className="flex gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-primary/20"></div>
                <div className="flex-1 space-y-2">
                  <div className="w-full h-4 bg-gray-100 rounded"></div>
                  <div className="w-5/6 h-4 bg-gray-100 rounded"></div>
                  <div className="w-4/6 h-4 bg-gray-100 rounded"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="w-1/3 h-5 bg-primary/20 rounded mb-2"></div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="w-1/2 h-4 bg-gray-200 rounded"></div>
                    <div className="w-full h-3 bg-gray-100 rounded"></div>
                    <div className="w-5/6 h-3 bg-gray-100 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Stats Bar */}
      <div className="border-y border-border/50 bg-card/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center divide-x divide-border/50">
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-1">10,000+</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Resumes Created</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold text-accent mb-1">95%</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">ATS Pass Rate</div>
            </div>
            <div className="col-span-2 md:col-span-1 hidden md:block">
              <div className="text-3xl md:text-4xl font-display font-bold text-purple-500 mb-1">50+</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Industries</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <section className="py-24 relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Everything you need to stand out</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Our builder provides all the tools required to craft a perfect resume without the headache.</p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            { icon: Sparkles, title: "Smart Templates", desc: "Professionally designed layouts that adapt to your content perfectly.", color: "text-primary", bg: "bg-primary/10" },
            { icon: BarChart2, title: "ATS Analyzer", desc: "Check your resume against job descriptions to ensure you pass the screening.", color: "text-accent", bg: "bg-accent/10" },
            { icon: Save, title: "Auto-Save", desc: "Never lose your progress. Everything saves automatically as you type.", color: "text-purple-500", bg: "bg-purple-500/10" },
          ].map((feature, i) => (
            <motion.div key={i} variants={itemVariants} className="bg-card p-8 rounded-3xl border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-card/30 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">How it works</h2>
          
          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border/50 -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid md:grid-cols-3 gap-12 relative">
              {[
                { step: "1", title: "Pick a Template", desc: "Select from our library of professional, ATS-friendly designs." },
                { step: "2", title: "Fill in Details", desc: "Use our easy forms to enter your experience, education, and skills." },
                { step: "3", title: "Download & Apply", desc: "Export as PDF and start applying to your dream jobs with confidence." },
              ].map((item, i) => (
                <div key={i} className="relative text-center">
                  <div className="w-16 h-16 mx-auto bg-background border-4 border-primary text-primary rounded-full flex items-center justify-center text-2xl font-bold font-display mb-6 relative z-10 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <span className="text-xl font-display font-bold">ResumeForge</span>
          </div>
          <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} ResumeForge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
