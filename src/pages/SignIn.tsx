import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Code2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Form { email: string; password: string }

export default function SignIn() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>();

  const onSubmit = async (data: Form) => {
    const res = signIn(data.email, data.password);
    if (!res.ok) { setServerError(res.error ?? "Failed to sign in"); return; }
    toast.success("Welcome back!");
    const dest = (location.state as any)?.from || "/dashboard";
    navigate(dest, { replace: true });
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 font-display text-xl font-bold">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-primary shadow-glow">
            <Code2 className="h-5 w-5 text-primary-foreground" />
          </span>
          Code<span className="text-gradient">loom</span>
        </Link>

        <div className="rounded-2xl border border-border bg-gradient-card p-8 shadow-card">
          <h1 className="mb-1 font-display text-2xl font-bold">Welcome back</h1>
          <p className="mb-6 text-sm text-muted-foreground">Sign in to continue your learning journey.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email"
                {...register("email", { required: "Email is required", pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" } })} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password"
                {...register("password", { required: "Password is required", minLength: { value: 4, message: "Min 4 characters" } })} />
              {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </div>
            {serverError && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{serverError}</p>}
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/sign-up" className="font-medium text-primary-glow hover:underline">Create an account</Link>
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-border/70 bg-card/50 p-4 font-mono text-xs text-muted-foreground">
          <div>demo: demo@codeloom.dev / demo123</div>
          <div>admin: admin@codeloom.dev / admin123</div>
        </div>
      </div>
    </div>
  );
}
