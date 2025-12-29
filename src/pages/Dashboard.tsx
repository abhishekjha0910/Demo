
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ship, Package, AlertTriangle, FileText, Settings, Search, Bell, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

// Mock Data
const fleet = [
    { id: 1, name: 'MV Pacific Star', type: 'Container Ship', status: 'At Sea', nextPort: 'Rotterdam (Nov 05)' },
    { id: 2, name: 'MT Voyager', type: 'Oil Tanker', status: 'In Port', nextPort: 'Singapore (Current)' },
    { id: 3, name: 'MV Atlantic Spirit', type: 'Bulk Carrier', status: 'At Sea', nextPort: 'Houston (Nov 12)' },
];

const activeOrders = [
    { id: 'PO-8821', vessel: 'MV Pacific Star', items: 'Main Engine Spares', status: 'In Transit', eta: 'Nov 03' },
    { id: 'PO-8824', vessel: 'MT Voyager', items: 'Hydraulic Pumps', status: 'Processing', eta: 'Nov 08' },
];

export const Dashboard = () => {
    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar */}
            <aside className="w-64 bg-card border-r border-border hidden lg:flex flex-col">
                <div className="p-6 border-b border-border">
                    <div className="flex items-center gap-2 font-display font-bold text-xl">
                        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                            <Ship className="w-5 h-5 text-accent-foreground" />
                        </div>
                        FleetManager
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Button variant="ghost" className="w-full justify-start bg-accent/10 text-accent">
                        <Ship className="w-4 h-4 mr-3" /> Dashboard
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
                        <Package className="w-4 h-4 mr-3" /> My Orders
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
                        <FileText className="w-4 h-4 mr-3" /> Invoices
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
                        <Settings className="w-4 h-4 mr-3" /> Vessel Settings
                    </Button>
                </nav>

                <div className="p-4 border-t border-border">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                            CP
                        </div>
                        <div>
                            <div className="font-bold text-sm">Capt. Philips</div>
                            <div className="text-xs text-muted-foreground">Fleet Manager</div>
                        </div>
                    </div>
                    <Link to="/">
                        <Button variant="outline" className="w-full justify-start text-red-400 hover:text-red-500 hover:bg-red-950/20 border-red-900/20">
                            <LogOut className="w-4 h-4 mr-3" /> Sign Out
                        </Button>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="h-16 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-8">
                    <h1 className="font-display font-bold text-lg">Dashboard Overview</h1>
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon">
                            <Search className="w-5 h-5 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="w-5 h-5 text-muted-foreground" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                        </Button>
                    </div>
                </header>

                <div className="p-8 space-y-8">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Active Vessels</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold">12</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Open Orders</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-accent">5</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Total Spend (YTD)</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold">$1.2M</div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Fleet Status */}
                        <Card className="h-full">
                            <CardHeader>
                                <CardTitle>My Fleet Status</CardTitle>
                                <CardDescription>Real-time vessel locations and status.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {fleet.map((vessel) => (
                                        <div key={vessel.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border/50">
                                            <div className="flex items-center gap-4">
                                                <div className="p-2 bg-background rounded-md border border-border">
                                                    <Ship className="w-8 h-8 text-muted-foreground" />
                                                </div>
                                                <div>
                                                    <div className="font-bold">{vessel.name}</div>
                                                    <div className="text-xs text-muted-foreground">{vessel.type}</div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <Badge variant={vessel.status === 'At Sea' ? 'default' : 'secondary'} className="mb-1">
                                                    {vessel.status}
                                                </Badge>
                                                <div className="text-xs text-muted-foreground">To: {vessel.nextPort}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Recent Orders */}
                        <Card className="h-full">
                            <CardHeader>
                                <CardTitle>Recent Orders</CardTitle>
                                <CardDescription>Track your active procurements.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {activeOrders.map((order) => (
                                        <div key={order.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border/50">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-mono text-xs bg-accent/10 text-accent px-2 py-0.5 rounded">{order.id}</span>
                                                    <span className="text-sm font-bold">{order.vessel}</span>
                                                </div>
                                                <div className="text-sm text-muted-foreground">{order.items}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm font-bold text-foreground">{order.status}</div>
                                                <div className="text-xs text-muted-foreground">ETA: {order.eta}</div>
                                            </div>
                                        </div>
                                    ))}

                                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-3">
                                        <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0" />
                                        <div>
                                            <h4 className="text-sm font-bold text-yellow-500">Pending Approval</h4>
                                            <p className="text-xs text-yellow-500/80">Quote #Q-9931 for MV Atlantic Spirit requires your review.</p>
                                        </div>
                                        <Button size="sm" variant="outline" className="ml-auto border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10">Review</Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
