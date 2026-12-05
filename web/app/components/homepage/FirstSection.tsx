"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight } from "lucide-react";
import {
    SiGithub,
    SiInstagram,
    SiLeetcode,
    SiMedium,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import Link from "next/link";

const links = [
    { name: "GitHub", Icon: SiGithub, url: "https://github.com/shubhambajetha" },
    { name: "LinkedIn", Icon: FaLinkedin, url: "https://linkedin.com/in/shubhambajetha" },
    { name: "Medium", Icon: SiMedium, url: "https://medium.com/@your-username" },
    { name: "LeetCode", Icon: SiLeetcode, url: "https://leetcode.com/u/Trifert/" },
    { name: "Instagram", Icon: SiInstagram, url: "https://www.instagram.com/shubham__bajetha/" },
];

export function FirstSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const blueOrbRef = useRef<HTMLDivElement>(null);
    const cyanOrbRef = useRef<HTMLDivElement>(null);
    const violetOrbRef = useRef<HTMLDivElement>(null);
    const cursorGlowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({ autoRaf: false, anchors: true, duration: 1.2 });
        lenis.on("scroll", ScrollTrigger.update);

        const update = (time: number) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);

        let refreshFrame = 0;
        const scheduleRefresh = () => {
            cancelAnimationFrame(refreshFrame);
            refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
        };
        const resizeObserver = new ResizeObserver(scheduleRefresh);
        resizeObserver.observe(document.body);
        scheduleRefresh();

        return () => {
            cancelAnimationFrame(refreshFrame);
            resizeObserver.disconnect();
            gsap.ticker.remove(update);
            lenis.destroy();
        };
    }, []);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let handlePointerMove: ((event: PointerEvent) => void) | null = null;
        let handlePointerLeave: (() => void) | null = null;

        const context = gsap.context(() => {
            gsap.fromTo(
                ".hero-title",
                { y: 24, opacity: 0, filter: "blur(6px)" },
                {
                    y: 0,
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 0.9,
                    stagger: 0.14,
                    ease: "power3.out",
                },
            );

            gsap.fromTo(
                ".hero-fade",
                { y: 16, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.75,
                    stagger: 0.1,
                    delay: 0.2,
                    ease: "power2.out",
                },
            );

            if (blueOrbRef.current) {
                gsap.to(blueOrbRef.current, {
                    xPercent: 18,
                    yPercent: 14,
                    scale: 1.18,
                    opacity: 0.85,
                    duration: 7.5,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            }

            if (cyanOrbRef.current) {
                gsap.to(cyanOrbRef.current, {
                    xPercent: -20,
                    yPercent: -16,
                    scale: 1.22,
                    opacity: 0.8,
                    duration: 8.5,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            }

            if (violetOrbRef.current) {
                gsap.to(violetOrbRef.current, {
                    xPercent: 12,
                    yPercent: -12,
                    scale: 1.15,
                    rotation: 25,
                    opacity: 0.7,
                    duration: 10,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            }

            gsap.to(".hero-glow-text", {
                filter: "drop-shadow(0 0 28px rgba(34,211,238,0.34)) drop-shadow(0 0 56px rgba(37,99,235,0.28))",
                duration: 3.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            const cursorGlow = cursorGlowRef.current;
            if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
                const moveX = gsap.quickTo(cursorGlow, "x", { duration: 0.65, ease: "power3.out" });
                const moveY = gsap.quickTo(cursorGlow, "y", { duration: 0.65, ease: "power3.out" });

                handlePointerMove = (event: PointerEvent) => {
                    const rect = section.getBoundingClientRect();
                    moveX(event.clientX - rect.left - cursorGlow.offsetWidth / 2);
                    moveY(event.clientY - rect.top - cursorGlow.offsetHeight / 2);
                    gsap.to(cursorGlow, { opacity: 0.9, duration: 0.4, overwrite: "auto" });
                };

                handlePointerLeave = () => {
                    gsap.to(cursorGlow, { opacity: 0.25, duration: 0.8, overwrite: "auto" });
                };

                section.addEventListener("pointermove", handlePointerMove);
                section.addEventListener("pointerleave", handlePointerLeave);
            }
        }, sectionRef);

        return () => {
            if (handlePointerMove) section.removeEventListener("pointermove", handlePointerMove);
            if (handlePointerLeave) section.removeEventListener("pointerleave", handlePointerLeave);
            context.revert();
        };
    }, []);

    return (
        <section ref={sectionRef} id="about" className="group/section relative isolate mx-auto flex min-h-[calc(100svh-5.25rem)] w-full max-w-7xl scroll-mt-24 flex-col justify-center overflow-hidden bg-black px-4 py-12 text-white sm:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <div
                    ref={blueOrbRef}
                    className="absolute -left-24 -top-24 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.42)_0%,rgba(59,130,246,0.16)_45%,transparent_72%)] opacity-60 blur-3xl mix-blend-screen sm:size-[36rem]"
                />
                <div
                    ref={cyanOrbRef}
                    className="absolute -bottom-24 -right-20 size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.36)_0%,rgba(56,189,248,0.14)_46%,transparent_72%)] opacity-55 blur-3xl mix-blend-screen sm:size-[34rem]"
                />
                <div
                    ref={violetOrbRef}
                    className="absolute left-1/2 top-1/2 size-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28)_0%,rgba(34,211,238,0.14)_42%,transparent_74%)] opacity-45 blur-3xl mix-blend-screen sm:size-[32rem]"
                />
                <div
                    ref={cursorGlowRef}
                    className="absolute left-0 top-0 size-80 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.28)_0%,rgba(99,102,241,0.18)_42%,transparent_72%)] opacity-25 blur-3xl mix-blend-screen"
                />
            </div>
            <div className="contents md:relative md:z-10 md:mt-8 md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:items-start md:gap-x-6 md:pt-9">
                <h1 className="hero-title hero-glow-text relative z-10 order-1 whitespace-nowrap bg-gradient-to-r from-[#60a5fa] via-[#22d3ee] to-[#bfdbfe] bg-clip-text font-rajdhani text-[clamp(2rem,9vw,3.25rem)] font-bold leading-[0.9] tracking-[0.01em] text-transparent md:order-none md:col-span-1 md:text-[clamp(3rem,6vw,7rem)]">
                    FULL-STACK
                </h1>
                <Link
                    href="/projects"
                    className="hero-fade group relative z-10 order-3 mt-5 flex w-fit items-center gap-3 justify-self-start transition-transform duration-300 ease-out hover:-translate-y-1 md:order-none md:col-span-1 md:mt-2 md:justify-self-end"
                >
                    <span className="rounded-full bg-white px-10 py-3 font-rajdhani font-semibold text-black shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-all duration-300 group-hover:scale-[1.03] group-hover:bg-gray-200 group-hover:shadow-[0_0_32px_rgba(34,211,238,0.45)]">
                        Projects
                    </span>
                    <span className="grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_0_20px_rgba(37,99,235,0.25)] transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight size={22} strokeWidth={1.8} />
                    </span>
                </Link>
            </div>

            <div className="contents md:relative md:z-10 md:mt-4 md:grid md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-x-6 md:gap-y-5">
                <p className="hero-fade relative z-10 order-4 mt-5 max-w-md font-rajdhani text-base leading-relaxed text-gray-400 md:order-none md:mt-4">
                    I believe code should be readable before it is logical — because code isn’t
                    written only to make products work, but so people can understand, maintain,
                    and build them.
                </p>
                <h2 className="hero-title hero-glow-text relative z-10 order-2 min-w-0 whitespace-nowrap bg-gradient-to-r from-[#60a5fa] via-[#22d3ee] to-[#bfdbfe] bg-clip-text font-rajdhani text-[clamp(2.4rem,10vw,3.75rem)] font-bold leading-[0.9] tracking-[0.01em] text-transparent md:order-none md:mt-0 md:justify-self-end md:text-[clamp(3rem,7vw,6rem)] lg:text-[clamp(3.5rem,7vw,8rem)]">
                    DEVEL<span className="relative inline-block">O<span aria-hidden="true" className="absolute inset-0 flex items-center justify-center font-share-tech-mono text-[0.16em] font-normal tracking-[-0.06em] text-[#22d3ee] md:text-[0.12em]">0101</span></span>PER
                </h2>
            </div>

            <div className="hero-fade relative z-10 order-5 mt-12 flex flex-row items-center justify-center py-10 md:order-none md:mt-16">
                <nav aria-label="Social links" className="flex flex-wrap items-center justify-center gap-3 px-2 sm:gap-5 sm:px-4 lg:gap-8">
                    {links.map(({ name, Icon, url }) => (
                        <a
                            key={name}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-gray-300 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:border-[#22d3ee]/70 hover:bg-[#2563eb]/20 hover:text-white hover:shadow-[0_8px_24px_rgba(37,99,235,0.3)]"
                        >
                            <Icon aria-hidden="true" className="text-base transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125" />
                            <span className="transition-transform duration-300 group-hover:translate-x-0.5">{name}</span>
                        </a>
                    ))}
                </nav>
            </div>

        </section>
    );
}
