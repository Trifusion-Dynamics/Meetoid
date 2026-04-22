"use client";

import { z } from "zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { OctagonAlertIcon } from "lucide-react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertTitle } from "@/components/ui/alert";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email(),
  password: z.string().min(1, { message: "Password is required" }),
  confirmPassword: z.string().min(1, { message: "Password is required" }),
})
.refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const SignUpView = () => {
  const router = useRouter();

  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    setError(null);
    setPending(true);

    authClient.signUp.email(
      {
        name: data.name,
        email: data.email,
        password: data.password,
        callbackURL: "/",
      },
      {
        onSuccess: () => {
          setPending(false);
          router.push("/");
        },
        onError: ({ error }) => {
          setPending(false);
          setError(error.message)
        },
      }
    );

  };

  const onSocial = (provider: "github" | "google") => {
    setError(null);
    setPending(true);

    authClient.signIn.social(
      {
        provider: provider,
        callbackURL: "/",
      },
      {
        onSuccess: () => {
          setPending(false);
        },
        onError: ({ error }) => {
          setPending(false);
          setError(error.message)
        },
      }
    );
  };

  return (

    <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto py-10 animate-in fade-in zoom-in duration-500">
      <Card className="overflow-hidden p-0 border-white/10 glass-dark shadow-2xl rounded-2xl">
        <CardContent className="grid p-0 md:grid-cols-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="p-8 md:p-12 bg-background/40 backdrop-blur-sm">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col items-center text-center gap-2">
                  <h1 className="text-3xl font-extrabold tracking-tight text-glow">
                    Get Started
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    Create your Meetoid account today
                  </p>
                </div>
                <div className="grid gap-3">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest font-bold opacity-70">Full Name</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="John Doe"
                            className="h-11 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50 transition-all"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid gap-3">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest font-bold opacity-70">Email Address</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="name@example.com"
                            className="h-11 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50 transition-all"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid gap-3">
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest font-bold opacity-70">Password</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="••••••••"
                            className="h-11 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50 transition-all"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid gap-3">
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest font-bold opacity-70">Confirm Password</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="••••••••"
                            className="h-11 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50 transition-all"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {!!error && (
                  <Alert className="bg-destructive/10 border border-destructive/20 rounded-xl">
                    <OctagonAlertIcon className="h-4 w-4 !text-destructive" />
                    <AlertTitle className="text-xs font-semibold">{error}</AlertTitle>
                  </Alert>
                )}
                <Button
                  disabled={pending}
                  type="submit"
                  className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base shadow-lg shadow-primary/20 transition-all neon-glow mt-2"
                >
                  {pending ? "Creating Account..." : "Create Account"}
                </Button>
                <div className="after:border-white/5 relative text-center text-xs uppercase tracking-tighter after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                  <span className="bg-transparent text-muted-foreground relative z-10 px-4">
                    Or join with
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    disabled={pending}
                    onClick={() => onSocial("google")}
                    variant="outline"
                    type="button"
                    className="w-full h-11 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 transition-all font-semibold"
                  >
                    <FaGoogle className="mr-2 h-4 w-4 text-red-500" />
                    Google
                  </Button>
                  <Button
                    onClick={() => onSocial("github")}
                    disabled={pending}
                    variant="outline"
                    type="button"
                    className="w-full h-11 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 transition-all font-semibold"
                  >
                    <FaGithub className="mr-2 h-4 w-4 text-white" />
                    GitHub
                  </Button>
                </div>
                <div className="text-center text-sm">
                  Already have an account?{" "}
                  <Link href="/sign-in" className="text-primary font-bold hover:underline underline-offset-4 tracking-tight">
                    Sign in
                  </Link>
                </div>
              </div>
            </form>
          </Form>

          <div className="bg-linear-to-br from-primary/20 via-sidebar/40 to-background/60 relative hidden md:flex flex-col gap-y-6 items-center justify-center p-12 border-l border-white/5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_70%)] opacity-10" />
            <div className="relative size-24 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center neon-glow animate-pulse">
              <img src="/logo.svg" alt="Meetoid Logo" className="size-16 drop-shadow-[0_0_15px_oklch(var(--primary))]" />
            </div>
            <div className="z-10 text-center space-y-2">
              <h2 className="text-4xl font-black tracking-tighter text-white">
                Meetoid
              </h2>
              <p className="text-sm text-balance text-muted-foreground font-medium">
                Unlock the power of AI in your meetings. Streamline your workflow effortlessly.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-muted-foreground *:[a]:text-primary *:[a]:font-bold text-center text-[10px] uppercase tracking-widest opacity-50 px-12">
        By joining, you agree to our <a href="#">Terms</a> & <a href="#">Privacy</a>
      </div>
    </div>
  );
 
};
