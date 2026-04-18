import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

const registerSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const recoverySchema = z.object({
  email: z.string().email('Invalid email address'),
});

export function AuthForms({ onSuccess }: { onSuccess: () => void }) {
  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const recoveryForm = useForm<z.infer<typeof recoverySchema>>({
    resolver: zodResolver(recoverySchema),
    defaultValues: { email: '' },
  });

  const onLogin = (data: z.infer<typeof loginSchema>) => {
    console.log('Login:', data);
    toast.success('Logged in successfully');
    onSuccess();
  };

  const onRegister = (data: z.infer<typeof registerSchema>) => {
    console.log('Register:', data);
    toast.success('Account created successfully');
    onSuccess();
  };

  const onRecovery = (data: z.infer<typeof recoverySchema>) => {
    console.log('Recovery:', data);
    toast.success('Reset link sent to your email');
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative group"
      >
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-blue-500/30 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/attachments/3cac1304-5e06-4072-a2b9-59620f64b94e/1776372845030_ab82c7c1-f64f-4908-a294-18b8867df333.jpeg" 
          alt="Strategy and Discipline" 
          className="relative w-full h-auto rounded-2xl border border-slate-800/50 shadow-2xl object-cover aspect-[16/9] hover:scale-[1.02] transition-transform duration-500"
        />
      </motion.div>

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Wealth Seeker</h1>
        <p className="text-slate-400">Master your trading with strategy and discipline</p>
      </div>

      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-slate-900/50 border border-slate-800">
          <TabsTrigger value="login" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">Login</TabsTrigger>
          <TabsTrigger value="register" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">Register</TabsTrigger>
        </TabsList>
        
        <TabsContent value="login">
          <Card className="bg-blue-950/40 border-blue-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-slate-100">Login</CardTitle>
              <CardDescription className="text-blue-200/60">Enter your credentials to access your account</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="name@example.com" 
                            className="bg-blue-950/50 border-blue-800/50 text-slate-200 placeholder:text-slate-600 focus:ring-primary/20" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center justify-between">
                          <FormLabel className="text-slate-300">Password</FormLabel>
                          <button
                            type="button"
                            className="text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                            onClick={() => (document.getElementById('recovery-trigger') as HTMLElement)?.click()}
                          >
                            Forgot password?
                          </button>
                        </div>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••" 
                            className="bg-blue-950/50 border-blue-800/50 text-slate-200 placeholder:text-slate-600 focus:ring-primary/20" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
                    Sign In
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="register">
          <Card className="bg-red-950/40 border-red-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-slate-100">Create Account</CardTitle>
              <CardDescription className="text-red-200/60">Start your trading journey today</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...registerForm}>
                <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                  <FormField
                    control={registerForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Full Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="John Doe" 
                            className="bg-red-950/50 border-red-800/50 text-slate-200 placeholder:text-slate-600 focus:ring-primary/20"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={registerForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="name@example.com" 
                            className="bg-red-950/50 border-red-800/50 text-slate-200 placeholder:text-slate-600 focus:ring-primary/20"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={registerForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Password</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••" 
                            className="bg-red-950/50 border-red-800/50 text-slate-200 placeholder:text-slate-600 focus:ring-primary/20"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={registerForm.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Confirm Password</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••" 
                            className="bg-red-950/50 border-red-800/50 text-slate-200 placeholder:text-slate-600 focus:ring-primary/20"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
                    Create Account
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="hidden">
        <button id="recovery-trigger" />
        <Tabs value="recovery">
          <TabsContent value="recovery">
             <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-slate-100">Reset Password</CardTitle>
                <CardDescription className="text-slate-400">Enter your email to receive a reset link</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...recoveryForm}>
                  <form onSubmit={recoveryForm.handleSubmit(onRecovery)} className="space-y-4">
                    <FormField
                      control={recoveryForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-300">Email</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="name@example.com" 
                              className="bg-slate-950/50 border-slate-800 text-slate-200 placeholder:text-slate-600 focus:ring-primary/20"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Send Reset Link
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
",path:"src/components/auth/auth-forms.tsx"}]}}call:default_api:validate_build{}function:default_api:write_files{args:{files:[{content: