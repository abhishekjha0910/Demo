
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { products } from "@/data/mockData"
import { Calculator, Calendar, CreditCard, Settings, User, Box, Search, Anchor } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function CommandMenu() {
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }

        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    const runCommand = (command: () => void) => {
        setOpen(false)
        command()
    }

    return (
        <CommandDialog open={open} onOpenChange={setOpen}>
            <div className="bg-background/95 backdrop-blur-xl border border-border">
                <CommandInput placeholder="Type a command or search products..." />
                <CommandList className="bg-transparent">
                    <CommandEmpty>No results found.</CommandEmpty>

                    <CommandGroup heading="Suggestions">
                        <CommandItem onSelect={() => runCommand(() => navigate("/products"))}>
                            <Box className="mr-2 h-4 w-4" />
                            <span>Browse Products</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => navigate("/services"))}>
                            <Settings className="mr-2 h-4 w-4" />
                            <span>View Services</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => navigate("/contact"))}>
                            <User className="mr-2 h-4 w-4" />
                            <span>Contact Support</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => navigate("/tracking"))}>
                            <Box className="mr-2 h-4 w-4" />
                            <span>Track Shipment</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => navigate("/tools"))}>
                            <Calculator className="mr-2 h-4 w-4" />
                            <span>Engineering Tools</span>
                        </CommandItem>
                    </CommandGroup>

                    <CommandSeparator />

                    <CommandGroup heading="Products">
                        {products.map((product) => (
                            <CommandItem
                                key={product.id}
                                onSelect={() => runCommand(() => navigate(`/products/${product.id}`))}
                                className="flex items-center justify-between"
                            >
                                <div className="flex items-center">
                                    <Anchor className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>{product.name}</span>
                                </div>
                                <Badge variant="outline" className="ml-2 text-xs">{product.category}</Badge>
                            </CommandItem>
                        ))}
                    </CommandGroup>

                    <CommandSeparator />

                    <CommandGroup heading="Quick Links">
                        <CommandItem onSelect={() => runCommand(() => navigate("/about"))}>
                            <span>About Us</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => navigate("/blog"))}>
                            <span>Latest News</span>
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </div>
        </CommandDialog>
    )
}
