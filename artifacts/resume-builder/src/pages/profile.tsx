import React, { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, User, Mail, LogOut, Settings, Bell, Shield, BellRing } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { format } from "date-fns";

export default function Profile() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("resumeforge_user");
    if (!storedUser) {
      setLocation("/login");
      return;
    }
    const parsed = JSON.parse(storedUser);
    setUser(parsed);
    setName(parsed.name || "");
    setEmail(parsed.email || "");
  }, [setLocation]);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      const updatedUser = { ...user, name, email };
      localStorage.setItem("resumeforge_user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsSaving(false);
    }, 600);
  };

  const handleSignOut = () => {
    localStorage.removeItem("resumeforge_user");
    setLocation("/login");
  };

  if (!user) return null;

  const initials = name ? name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase() : 'U';
  const memberSince = user.createdAt ? format(new Date(user.createdAt), 'MMMM d, yyyy') : 'Recently';

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border/50 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Button variant="ghost" onClick={() => setLocation("/")} className="mr-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <h1 className="text-xl font-bold font-display tracking-tight text-foreground">Account Settings</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 bg-card p-8 rounded-3xl border border-border/50 shadow-sm">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-4xl font-display font-bold text-white shadow-xl shadow-primary/20 shrink-0">
              {initials}
            </div>
            <div className="flex-1 text-center sm:text-left space-y-2">
              <h2 className="text-3xl font-bold font-display">{user.name || 'User'}</h2>
              <p className="text-muted-foreground text-lg">{user.email}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-4">
                <div className="bg-secondary px-4 py-2 rounded-lg text-sm font-medium">
                  Member since {memberSince}
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              {/* General Settings */}
              <Card className="rounded-2xl border-border/50 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Personal Information</CardTitle>
                  <CardDescription>Update your personal details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Display Name</Label>
                    <Input id="name" value={name} onChange={e => setName(e.target.value)} className="bg-muted/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="bg-muted/50" />
                  </div>
                </CardContent>
                <CardFooter className="border-t border-border/50 bg-muted/20 py-4">
                  <Button onClick={handleSave} disabled={isSaving} className="ml-auto bg-primary">
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </CardFooter>
              </Card>

              {/* Preferences */}
              <Card className="rounded-2xl border-border/50 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><BellRing className="w-5 h-5 text-primary" /> Preferences</CardTitle>
                  <CardDescription>Manage your email notifications and preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Product Updates</Label>
                      <p className="text-sm text-muted-foreground">Receive news about new features and templates.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Weekly Tips</Label>
                      <p className="text-sm text-muted-foreground">Get weekly resume writing tips and career advice.</p>
                    </div>
                    <Switch defaultChecked={false} />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
               {/* Danger Zone */}
               <Card className="rounded-2xl border-destructive/20 shadow-sm bg-destructive/5">
                <CardHeader>
                  <CardTitle className="text-destructive flex items-center gap-2"><Shield className="w-5 h-5" /> Danger Zone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Sign out of your account on this device.</p>
                  <Button variant="destructive" className="w-full" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-2" /> Sign Out
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
