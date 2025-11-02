import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  FieldSet,
  Field,
  FieldLabel,
  FieldContent,
} from "@/components/ui/field";
import { Mail, Lock, FileText, MapPin, Calendar } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error("Login failed. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-card">
      {/* Left Section - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Logo/Brand */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">TravelItinerary</h1>
          </div>

          {/* Welcome Text */}
          <div className="space-y-2">
            <h2 className="text-4xl font-bold text-gray-900">
              Welcome to<br />TravelItinerary
            </h2>
            <p className="text-gray-600">
              Create and manage your travel itineraries with ease. Plan your perfect journey in minutes.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <FieldSet>
              {/* Email Field */}
              <Field>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="hello@shatypo.studio"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-12 h-14 rounded-md border-gray-300 focus:border-primary focus:ring-primary"
                  />
                </div>
              </Field>

              {/* Password Field */}
              <Field>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-12 pr-12 h-14 rounded-md border-gray-300 focus:border-primary focus:ring-primary"
                  />

                </div>
              </Field>

              {/* Sign In Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-md bg-primary hover:bg-accent text-white font-semibold text-lg shadow-lg"
              >
                {loading ? "Logging in..." : "Sign in"}
              </Button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-gray-50 text-gray-500">or</span>
                </div>
              </div>

              {/* Google Sign In */}
              <Button
                type="button"
                variant="outline"
                className="w-full h-14 rounded-md border-gray-300 hover:bg-gray-50 font-semibold"
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Signup with Google
              </Button>

              {/* Register Link */}
              <p className="text-center text-sm text-gray-600">
                Haven't an account?{" "}
                <Link to="/register" className="text-primary hover:text-primary-foreground font-semibold">
                  Singup
                </Link>
              </p>
            </FieldSet>
          </form>


        </div>
      </div>

      {/* Right Section - Feature Showcase */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary/50 to-primary/70 p-12 items-center justify-center relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-md blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-black rounded-md blur-3xl"></div>
        </div>

        {/* Content Card */}
        <div className="relative z-10 bg-white/30 backdrop-blur-md rounded-3xl p-8 max-w-lg space-y-8 border border-white/20">
          <div className="space-y-4">
            <h3 className="text-4xl font-bold text-primary-foreground leading-tight">
              Travel Planning Made Simple
            </h3>
            <p className="text-primary-foreground text-lg">
              Create, manage, and share beautiful travel itineraries. Export to PDF and never lose track of your adventures.
            </p>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-white/30 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
              <FileText className="h-4 w-4 text-primary-foreground" />
              <span className="text-primary-foreground text-sm font-medium">Creating</span>
            </div>
            <div className="flex items-center gap-2 bg-white/30 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
              <MapPin className="h-4 w-4 text-primary-foreground" />
              <span className="text-primary-foreground text-sm font-medium">Planning</span>
            </div>
            <div className="flex items-center gap-2 bg-white/30 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
              <Calendar className="h-4 w-4 text-primary-foreground" />
              <span className="text-primary-foreground text-sm font-medium">Scheduling</span>
            </div>
          </div>

          {/* Feature List */}
          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 mt-1">
                <FileText className="h-4 w-4 text-primary-foreground" />
              </div>
              <p className="text-primary-foreground">
                Create detailed itineraries with daily activities, photos, and essential information
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 mt-1">
                <MapPin className="h-4 w-4 text-primary-foreground" />
              </div>
              <p className="text-primary-foreground/90">
                Organize trips by destination with pricing details and travel period
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 mt-1">
                <Calendar className="h-4 w-4 text-primary-foreground" />
              </div>
              <p className="text-primary-foreground/90">
                Export professional PDF documents ready to share with clients or travelers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
