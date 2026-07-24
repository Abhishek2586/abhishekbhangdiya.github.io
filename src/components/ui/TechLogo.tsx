"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

interface TechLogoProps {
    name: string;
    src?: string;
    className?: string;
    imageClassName?: string;
}

export function TechLogo({ name, src, className, imageClassName }: TechLogoProps) {
    const [failed, setFailed] = useState(!src);

    useEffect(() => {
        setFailed(!src);
    }, [src]);

    const initials = useMemo(() => {
        const words = name
            .replace(/[()./+&-]/g, " ")
            .split(/\s+/)
            .filter(Boolean);

        if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
        return words.slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    }, [name]);

    return (
        <span
            className={cn(
                "relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm",
                className
            )}
            aria-hidden="true"
        >
            {failed ? (
                <span className="select-none text-[11px] font-black tracking-[-0.04em] text-zinc-800">
                    {initials}
                </span>
            ) : (
                // A native image lets us provide a reliable visual fallback for remote logo CDNs.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={src}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    onError={() => setFailed(true)}
                    className={cn("h-full w-full object-contain p-[18%]", imageClassName)}
                />
            )}
        </span>
    );
}
