
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
    value: number;
    suffix?: string;
    duration?: number;
}

export const AnimatedCounter = ({ value, suffix = "", duration = 2 }: AnimatedCounterProps) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (inView) {
            let start = 0;
            const end = value;
            const totalDuration = duration * 1000;
            const incrementTime = totalDuration / end;

            // If the value is very large, increment by larger steps to keep animation smooth
            const step = end > 1000 ? Math.ceil(end / 100) : 1;
            const timerSpeed = end > 1000 ? totalDuration / 100 : incrementTime;

            const timer = setInterval(() => {
                start += step;
                if (start > end) start = end;
                setCount(start);
                if (start === end) clearInterval(timer);
            }, timerSpeed);

            return () => clearInterval(timer);
        }
    }, [inView, value, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
}
