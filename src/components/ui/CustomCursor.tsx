
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hidden, setHidden] = useState(false);
    const [clicked, setClicked] = useState(false);
    const [linkHovered, setLinkHovered] = useState(false);

    useEffect(() => {
        const addEventListeners = () => {
            document.addEventListener("mousemove", mMove);
            document.addEventListener("mouseenter", mEnter);
            document.addEventListener("mouseleave", mLeave);
            document.addEventListener("mousedown", mDown);
            document.addEventListener("mouseup", mUp);
        };

        const removeEventListeners = () => {
            document.removeEventListener("mousemove", mMove);
            document.removeEventListener("mouseenter", mEnter);
            document.removeEventListener("mouseleave", mLeave);
            document.removeEventListener("mousedown", mDown);
            document.removeEventListener("mouseup", mUp);
        };

        const mMove = (el: MouseEvent) => {
            setPosition({ x: el.clientX, y: el.clientY });

            // Check if hovering over a clickable element
            const target = el.target as HTMLElement;
            const isClickable =
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.classList.contains('clickable');

            setLinkHovered(!!isClickable);
        };

        const mEnter = () => { setHidden(false); };
        const mLeave = () => { setHidden(true); };
        const mDown = () => { setClicked(true); };
        const mUp = () => { setClicked(false); };

        addEventListeners();
        return () => removeEventListeners();
    }, []);

    // Only show on desktop
    if (typeof window !== 'undefined' && window.matchMedia("(pointer: coarse)").matches) {
        return null;
    }

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[100] transition-opacity duration-300"
            style={{ opacity: hidden ? 0 : 1 }}>

            {/* Main Dot */}
            <motion.div
                className="absolute w-2 h-2 bg-accent rounded-full"
                animate={{
                    x: position.x - 4,
                    y: position.y - 4,
                    scale: clicked ? 0.8 : 1
                }}
                transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
            />

            {/* Follower Ring */}
            <motion.div
                className="absolute w-8 h-8 border border-accent/50 rounded-full"
                animate={{
                    x: position.x - 16,
                    y: position.y - 16,
                    scale: linkHovered ? 1.5 : (clicked ? 0.9 : 1),
                    backgroundColor: linkHovered ? 'rgba(var(--accent), 0.1)' : 'transparent',
                    borderColor: linkHovered ? 'transparent' : 'rgba(var(--accent), 0.5)'
                }}
                transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
            />

            {/* Crosshair lines (Precision aesthetic) */}
            <motion.div
                className="absolute w-full h-[1px] bg-accent/20"
                animate={{ top: position.y }}
                style={{ left: 0 }}
                transition={{ duration: 0 }}
            />
            <motion.div
                className="absolute h-full w-[1px] bg-accent/20"
                animate={{ left: position.x }}
                style={{ top: 0 }}
                transition={{ duration: 0 }}
            />

        </div>
    );
};
