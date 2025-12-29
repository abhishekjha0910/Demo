
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowRightLeft, Wind, Droplets, Gauge } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const Tools = () => {
    const [pressure, setPressure] = useState({ bar: '', psi: '' });
    const [power, setPower] = useState({ kw: '', hp: '' });
    const [flow, setFlow] = useState({ m3: '', gpm: '' });

    const handlePressure = (val: string, type: 'bar' | 'psi') => {
        if (type === 'bar') {
            setPressure({ bar: val, psi: (Number(val) * 14.5038).toFixed(2) });
        } else {
            setPressure({ psi: val, bar: (Number(val) / 14.5038).toFixed(2) });
        }
    };

    const handlePower = (val: string, type: 'kw' | 'hp') => {
        if (type === 'kw') {
            setPower({ kw: val, hp: (Number(val) * 1.34102).toFixed(2) });
        } else {
            setPower({ hp: val, kw: (Number(val) / 1.34102).toFixed(2) });
        }
    };

    const handleFlow = (val: string, type: 'm3' | 'gpm') => {
        if (type === 'm3') {
            setFlow({ m3: val, gpm: (Number(val) * 4.40287).toFixed(2) });
        } else {
            setFlow({ gpm: val, m3: (Number(val) / 4.40287).toFixed(2) });
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navigation />

            <main className="pt-32 pb-24">
                <div className="container-custom max-w-4xl">
                    <div className="text-center mb-16">
                        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Engineering Tools</h1>
                        <p className="text-xl text-muted-foreground">
                            Instant unit conversions for marine engineers.
                        </p>
                    </div>

                    <Tabs defaultValue="pressure" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 h-14 bg-muted/50 p-1 mb-8">
                            <TabsTrigger value="pressure" className="text-lg"><Gauge className="w-4 h-4 mr-2" /> Pressure</TabsTrigger>
                            <TabsTrigger value="power" className="text-lg"><Wind className="w-4 h-4 mr-2" /> Power</TabsTrigger>
                            <TabsTrigger value="flow" className="text-lg"><Droplets className="w-4 h-4 mr-2" /> Flow</TabsTrigger>
                        </TabsList>

                        <TabsContent value="pressure">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Pressure Converter</CardTitle>
                                    <CardDescription>Convert between Bar and PSI.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Bar</label>
                                            <Input
                                                type="number"
                                                value={pressure.bar}
                                                onChange={(e) => handlePressure(e.target.value, 'bar')}
                                                placeholder="Enter Bar"
                                                className="text-lg h-12"
                                            />
                                        </div>
                                        <ArrowRightLeft className="w-6 h-6 mx-auto text-muted-foreground hidden md:block" />
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">PSI</label>
                                            <Input
                                                type="number"
                                                value={pressure.psi}
                                                onChange={(e) => handlePressure(e.target.value, 'psi')}
                                                placeholder="Enter PSI"
                                                className="text-lg h-12"
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="power">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Power Converter</CardTitle>
                                    <CardDescription>Convert between Kilowatts (kW) and Horsepower (HP).</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Kilowatts (kW)</label>
                                            <Input
                                                type="number"
                                                value={power.kw}
                                                onChange={(e) => handlePower(e.target.value, 'kw')}
                                                placeholder="Enter kW"
                                                className="text-lg h-12"
                                            />
                                        </div>
                                        <ArrowRightLeft className="w-6 h-6 mx-auto text-muted-foreground hidden md:block" />
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Horsepower (HP)</label>
                                            <Input
                                                type="number"
                                                value={power.hp}
                                                onChange={(e) => handlePower(e.target.value, 'hp')}
                                                placeholder="Enter HP"
                                                className="text-lg h-12"
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="flow">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Flow Rate Converter</CardTitle>
                                    <CardDescription>Convert between Cubic Meters per Hour (m³/h) and Gallons Per Minute (GPM).</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Cubic Meters (m³/h)</label>
                                            <Input
                                                type="number"
                                                value={flow.m3}
                                                onChange={(e) => handleFlow(e.target.value, 'm3')}
                                                placeholder="Enter m³/h"
                                                className="text-lg h-12"
                                            />
                                        </div>
                                        <ArrowRightLeft className="w-6 h-6 mx-auto text-muted-foreground hidden md:block" />
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">GPM</label>
                                            <Input
                                                type="number"
                                                value={flow.gpm}
                                                onChange={(e) => handleFlow(e.target.value, 'gpm')}
                                                placeholder="Enter GPM"
                                                className="text-lg h-12"
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Tools;
