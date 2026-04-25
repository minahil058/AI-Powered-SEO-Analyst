import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import { Redirect } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { SiGoogle } from "react-icons/si";

export default function AuthPage() {
  const { user, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (user) {
    return <Redirect to="/dashboard" />;
  }

  return (
    <div className="min-h-screen bg-black text-slate-300 flex flex-col items-center justify-center p-4 selection:bg-blue-500/30" style={{ fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif" }}>
      {/* Header Branding */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl font-semibold text-blue-500 tracking-tight mb-2">Rankora</h1>
        <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">AI Visibility Engine for SEO + AEO + GEO</p>
      </motion.div>

      {/* Sign In Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-[420px]"
      >
        <Card className="bg-[#0a0a0a] border-slate-800/50 shadow-2xl rounded-xl">
          <CardContent className="p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-white mb-2">Sign in</h2>
              <p className="text-sm text-slate-400">Enter your email and password to access your dashboard</p>
            </div>

            <div className="space-y-6">
              {/* Social Login */}
              <a href="/api/login" className="block">
                <Button 
                  variant="outline" 
                  className="w-full h-12 bg-[#111111] hover:bg-[#1a1a1a] border-slate-800 text-white gap-3 rounded-lg font-medium transition-all"
                >
                  <SiGoogle className="w-5 h-5" />
                  Continue with Google
                </Button>
              </a>

              {/* Separator */}
              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-slate-800"></div>
                <span className="flex-shrink mx-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">OR CONTINUE WITH EMAIL</span>
                <div className="flex-grow border-t border-slate-800"></div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-slate-300">Email</Label>
                  <Input 
                    type="email" 
                    placeholder="you@company.com" 
                    className="h-11 bg-black border-slate-800 focus-visible:ring-blue-500/50 text-white transition-all rounded-lg"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label className="text-sm font-medium text-slate-300">Password</Label>
                  </div>
                  <Input 
                    type="password" 
                    className="h-11 bg-black border-slate-800 focus-visible:ring-blue-500/50 text-white transition-all rounded-lg"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Action Button */}
              <a href="/api/login" className="block pt-2">
                <Button className="w-full h-12 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base rounded-lg shadow-lg shadow-blue-900/10 transition-all">
                  Sign in
                </Button>
              </a>
            </div>

            {/* Footer Links */}
            <div className="mt-8 text-center border-t border-slate-800 pt-6">
              <p className="text-sm text-slate-400">
                Don't have an account?{" "}
                <a href="/api/login" className="text-blue-500 hover:text-blue-400 font-semibold transition-colors decoration-2 underline-offset-4">
                  Sign up
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

