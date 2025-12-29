
import { Divide, Anchor, Wrench, Settings, Activity, ShieldCheck, Ship, Battery, Zap, Factory } from 'lucide-react';

export const products = [
    {
        id: 1,
        name: "Marine Automation System X-200",
        category: "Automation",
        description: "Advanced PLC-based control system for main engines and auxiliary machinery. Features real-time monitoring and remote diagnostics.",
        image: "/marine-automation-x200.png",
        specs: ["Input Voltage: 24V DC", "Communication: Modbus TCP/IP", "Temp Range: -20°C to 70°C"]
    },
    {
        id: 2,
        name: "High-Pressure Hydraulic Pump",
        category: "Mechanical",
        description: "Heavy-duty hydraulic pump designed for steering gear and deck machinery applications.",
        image: "/hydraulic-pump.png",
        specs: ["Max Pressure: 350 bar", "Flow Rate: 120 L/min", "Material: Stainless Steel 316L"]
    },
    {
        id: 3,
        name: "Navigational Radar Unit",
        category: "Electronics",
        description: "X-band marine radar with ARPA capability and high-resolution display for safe navigation.",
        image: "/radar-unit.png",
        specs: ["Range: 96 NM", "Power Output: 12 kW", "Antenna Size: 6 ft"]
    },
    {
        id: 4,
        name: "Diesel Generator Set 500kVA",
        category: "Power",
        description: "Reliable auxiliary power generation for marine vessels. IMO Tier III compliant.",
        image: "/diesel-generator.png",
        specs: ["Power: 500 kVA", "Engine: V8 Diesel", "Frequency: 60Hz"]
    },
    {
        id: 5,
        name: "Pressure Transmitter PT-100",
        category: "Sensors",
        description: "High-precision pressure transmitter for monitoring fuel and oil systems.",
        image: "/pressure-transmitter.png",
        specs: ["Range: 0-100 bar", "Output: 4-20mA", "Accuracy: ±0.1%"]
    },
    {
        id: 6,
        name: "Main Switchboard Panel",
        category: "Electrical",
        description: "Custom-built main switchboard with power management system and synchronization.",
        image: "/switchboard-panel.png",
        specs: ["Voltage: 440V AC", "Busbar Rating: 4000A", "Protection: IP44"]
    }
];

export const services = [
    {
        id: 1,
        title: "Marine Spares Sourcing",
        description: "Global sourcing of hard-to-find OEM and aftermarket parts for all major marine engine brands.",
        icon: Anchor,
    },
    {
        id: 2,
        title: "Automation Troubleshooting",
        description: "Expert diagnostics and repair of alarm monitoring systems, PLCs, and bridge control systems.",
        icon: Settings,
    },
    {
        id: 3,
        title: "Emergency Port Delivery",
        description: "24/7 rapid delivery of critical components to ports worldwide to minimize vessel downtime.",
        icon: Ship,
    },
    {
        id: 4,
        title: "Electrical Repairs",
        description: "Motor rewinding, switchboard maintenance, and troubleshooting of electrical distribution systems.",
        icon: Zap,
    },
];

export const industries = [
    {
        name: "Commercial Shipping",
        description: "Supporting bulk carriers, tankers, and container ships with reliable spares.",
        image: "https://images.unsplash.com/photo-1542367503-66d2105cc51d?w=800&auto=format&fit=crop&q=80"
    },
    {
        name: "Offshore Oil & Gas",
        description: "Specialized equipment for rigs, FPSOs, and supply vessels operating in harsh environments.",
        image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&auto=format&fit=crop&q=80"
    },
    {
        name: "Ports & Terminals",
        description: "Automation solutions for quay cranes, gantry cranes, and port logistics.",
        image: "https://images.unsplash.com/photo-1574768406155-70e0a5cc084e?w=800&auto=format&fit=crop&q=80"
    },
    {
        name: "Shipyards",
        description: "Complete supply chain support for new buildings and dry-dock repairs.",
        image: "https://images.unsplash.com/photo-1559297434-fae8a1916a79?w=800&auto=format&fit=crop&q=80"
    }
];

export const blogPosts = [
    {
        id: 1,
        title: "The Future of Marine Automation: AI & Remote Monitoring",
        date: "Dec 15, 2024",
        excerpt: "How artificial intelligence is transforming vessel maintenance and reducing operational costs.",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        title: "Essential Spare Parts Checklist for Long Voyages",
        date: "Nov 28, 2024",
        excerpt: "A comprehensive guide for chief engineers to ensure vessel readiness for transoceanic crossings.",
        category: "Maintenance",
        image: "https://images.unsplash.com/photo-1494412651409-ae1e0954399e?w=800&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        title: "Understanding IMO Tier III Regulations for Aux Engines",
        date: "Nov 10, 2024",
        excerpt: "What fleet owners need to know about the latest emissions standards and compliance strategies.",
        category: "Regulations",
        image: "https://images.unsplash.com/photo-1620896068695-8a2ad8d39352?w=800&auto=format&fit=crop&q=80"
    }
];
