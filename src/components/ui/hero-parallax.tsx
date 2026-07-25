"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";

import { useTranslations } from 'next-intl';
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

export const HeroParallax = ({
  products,
  isLowPowerMode,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
  }[];
  isLowPowerMode?: boolean;
}) => {
  const isMobile = useIsMobile();
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Spring smooths ONLY the rotation to prevent aliasing jitter ("shaking")
  const rotateSpringConfig = { stiffness: 200, damping: 20 };

  const simplifiedMotion = isMobile || isLowPowerMode;
  const translateX = useTransform(scrollYProgress, [0, 1], [0, simplifiedMotion ? 120 : 800]);
  const translateXReverse = useTransform(scrollYProgress, [0, 1], [0, simplifiedMotion ? -120 : -800]);

  const rotateXRaw = useTransform(scrollYProgress, [0, 0.2], [simplifiedMotion ? 0 : 5, 0]);
  const rotateX = useSpring(rotateXRaw, rotateSpringConfig);

  const opacity = useTransform(scrollYProgress, [0, 0.2], [simplifiedMotion ? 0.82 : 0.2, 1]);

  const rotateZRaw = useTransform(scrollYProgress, [0, 0.2], [simplifiedMotion ? 0 : 5, 0]);
  const rotateZ = useSpring(rotateZRaw, rotateSpringConfig);
  const translateY = useTransform(
    scrollYProgress,
    [0, 0.2],
    isMobile ? [0, 120] : [isLowPowerMode ? -100 : -500, isLowPowerMode ? 100 : 500]
  );

  if (isMobile) {
    return (
      <section className="relative overflow-hidden bg-background px-4 pb-16 pt-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(var(--primary-rgb),0.14),transparent_35%)]" />
        <div className="relative z-10">
          <Header mobile />
          <div className="mt-9 grid grid-cols-2 gap-3">
            {products.slice(0, 4).map((product) => (
              <a
                key={product.title}
                href={product.link}
                className="group relative aspect-[0.9] min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950"
              >
                <Image
                  src={product.thumbnail}
                  fill
                  className="object-cover opacity-70 transition-transform duration-500 group-active:scale-105"
                  alt={product.title}
                  sizes="(max-width: 767px) 50vw, 0px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <p className="line-clamp-2 text-xs font-black leading-snug text-white">
                    {product.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-px flex-1 bg-foreground/10" />
            Scroll for the archive
            <span className="h-px flex-1 bg-foreground/10" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      ref={ref}
      className={cn(
        "pt-10 pb-20 sm:pb-40 overflow-hidden antialiased relative flex flex-col self-auto",
        isLowPowerMode
          ? "h-[100vh] sm:h-[120vh]"
          : "h-[145vh] sm:h-[200vh] lg:h-[250vh] [perspective:2000px] [transform-style:preserve-3d]"
      )}
    >
      <Header />
      <motion.div
        style={{
          translateY,
          opacity,
          backfaceVisibility: 'hidden',
        }}
        className=""
      >
        <motion.div className={cn("flex flex-row-reverse space-x-reverse space-x-20 mb-20", isLowPowerMode && "mb-10 space-x-10")}>
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
              isLowPowerMode={isLowPowerMode}
            />
          ))}
        </motion.div>
        <motion.div className={cn("flex flex-row mb-20 space-x-20", isLowPowerMode && "mb-10 space-x-10")}>
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title}
              isLowPowerMode={isLowPowerMode}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

import { Mouse } from "lucide-react";

export const Header = ({ mobile = false }: { mobile?: boolean }) => {
  const t = useTranslations('projectHeader');
  return (
    <div className={cn(
      "max-w-7xl relative z-20 mx-auto w-full left-0 top-0",
      mobile ? "px-1 pt-4 pb-0" : "pt-28 pb-10 sm:pt-32 sm:pb-0 md:pt-48 px-5 sm:px-4"
    )}>
      <p className={cn(
        "mb-3 font-mono text-[10px] font-black uppercase tracking-[0.22em] text-primary",
        !mobile && "hidden"
      )}>
        Selected engineering work
      </p>
      <h1 className={cn(
        "font-bold dark:text-white",
        mobile ? "max-w-xs text-[2.25rem] leading-[0.98] tracking-[-0.04em]" : "text-3xl leading-tight md:text-7xl"
      )}>
        {t('title')}
      </h1>
      <p
        className={cn(
          "max-w-2xl text-sm leading-relaxed text-neutral-700 dark:text-neutral-200",
          mobile ? "mt-4" : "sm:text-base md:text-xl mt-4 sm:mt-8"
        )}
        dangerouslySetInnerHTML={{ __html: t.raw('subtitle') }}
      />

      {/* Scroll Indicator */}
      {!mobile && <motion.div
        className="absolute left-5 sm:left-4 md:left-4 -bottom-24 sm:-bottom-32 md:-bottom-48 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <div className="w-[1px] h-10 md:h-16 bg-gradient-to-b from-transparent via-neutral-400 to-transparent relative overflow-hidden">
          <motion.div
            className="absolute top-0 w-full h-1/2 bg-white blur-[1px]"
            animate={{ y: [0, 40, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-medium">
          Scroll
        </span>
      </motion.div>}
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
  isLowPowerMode,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
  isLowPowerMode?: boolean;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={isLowPowerMode ? {} : {
        y: -20,
      }}
      key={product.title}
      className={cn(
        "group/product relative shrink-0",
        isLowPowerMode ? "h-48 w-[12rem] md:h-64 md:w-[20rem]" : "h-64 w-[16rem] md:h-96 md:w-[30rem]"
      )}
    >
      <a
        href={product.link}
        className="block group-hover/product:shadow-2xl "
      >
        <Image
          src={product.thumbnail}
          height={600}
          width={600}
          className="object-cover object-left-top absolute h-full w-full inset-0"
          alt={product.title}
          priority={true}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </a>
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none"></div>
      <h2 className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white">
        {product.title}
      </h2>
    </motion.div>
  );
};
