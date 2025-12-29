
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Anchor, Lock, User, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

const Login = () => {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate auth
        setTimeout(() => {
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-background to-background" />
            </div>

            <div className="relative z-10 w-full max-w-md p-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(var(--accent),0.3)]">
                            <Anchor className="w-8 h-8 text-accent-foreground" />
                        </div>
                        <h1 className="font-display text-3xl font-bold">Client Portal</h1>
                        <p className="text-muted-foreground mt-2">Access your fleet dashboard and orders.</p>
                    </div>

                    <Card className="border-accent/20 bg-card/50 backdrop-blur-xl">
                        <form onSubmit={handleLogin}>
                            <CardHeader>
                                <CardTitle>Sign In</CardTitle>
                                <CardDescription>Enter your corporate credentials.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Work Email</Label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                        <Input id="email" placeholder="captain@vessel.com" className="pl-10" required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <Label htmlFor="password">Password</Label>
                                        <a href="#" className="text-xs text-accent hover:underline">Forgot?</a>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                        <Input id="password" type="password" placeholder="••••••••" className="pl-10" required />
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isLoading}>
                                    {isLoading ? 'Authenticating...' : (
                                        <span className="flex items-center gap-2">
                                            Access Dashboard <ArrowRight className="w-4 h-4" />
                                        </span>
                                    )}
                                </Button>
                            </CardFooter>
                        </form>
                    </Card>

                    <p className="text-center text-xs text-muted-foreground mt-8">
                        Protected by MarineTech SecureGuard™ • <a href="/" className="hover:text-accent">Back to Home</a>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
