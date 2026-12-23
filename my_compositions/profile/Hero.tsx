'use client'
import Link from 'next/link';
import { ArrowUpRight, DownloadIcon } from 'lucide-react';

import SocialLinks from '@/atomic_components/socialMedia/socialMedia';
import profileData from '@/public/josn/heroSocial.json'
import GlyphRing from '@/components/GlyphRing';


export default function Hero() {


    return (
        <section className='relative px-(--adaptive-padding)  overflow-hidden h-full flex items-center justify-center'>

            <div
                aria-hidden="true"
                className="absolute z-20 top-0 left -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-linear-to-br from-beta to-beta blur-[180px] rounded-full pointer-events-none"
            />

            <section className="relative   overflow-hidden bg-alpha-3 py-20 text-beta-3">


                <div className="relative mx-auto max-w-5xl px-6 lg:px-8 ">


                    <div className="flex flex-col items-start gap-y-3">

                        {/* Availability Badge */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs md:text-2xs font-extralight text-emerald-400">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                            </span>
                            Will code for Food.
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-xl font-bold tracking-tight sm:text-2xl max-w-2xl">
                            Engineering robust systems & craft-driven interfaces.
                        </h1>

                        {/* Subtitle / Bio */}
                        <p className="text-md leading-8 text-beta-2 max-w-2xl">
                            Hi, I’m <span className="text-accent-alpha font-semibold">Prantik Roy</span>. I’m a full-stack engineer focused on performance, distributed architectures, and polished user interactions.
                        </p>

                        {/* Call to Actions */}
                        <div className="flex flex-wrap items-center gap-4">
                            {/* Primary Action: View Work */}
                            <Link
                                href="/MyProjects"
                                className="appearance-none inline-flex items-center justify-center align-middle touch-manipulation select-none gap-[0.6em] p-1.5 rounded-[4px] bg-alpha border-2 border-beta-1 text-beta-1 text-[12px] font-semibold tracking-[0.02em] whitespace-nowrap transition-all duration-150 ease-in-out cursor-pointer motion-reduce:transition-none shadow-[4px_4px_0_var(--color-beta-1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-beta-1)] hover:bg-beta-1 hover:text-alpha active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_var(--color-beta-1)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-beta-1"
                            >
                                View Work
                                <ArrowUpRight className="h-[1.2em] w-[1.2em] shrink-0" />
                            </Link>

                            {/* Secondary Action: Get in Touch */}
                            <Link
                                href="/contact"
                                className="appearance-none inline-flex items-center justify-center align-middle touch-manipulation select-none gap-[0.6em] p-1.5 rounded-[4px] bg-alpha border-2 border-beta-2 text-beta-2 text-[12px] font-semibold tracking-[0.02em] whitespace-nowrap transition-all duration-150 ease-in-out cursor-pointer motion-reduce:transition-none shadow-[4px_4px_0_var(--color-beta-2)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-beta-2)] hover:bg-beta-2 hover:text-alpha active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_var(--color-beta-2)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-beta-2"
                            >
                                Get in Touch
                                <ArrowUpRight className="h-[1.2em] w-[1.2em] shrink-0" />
                            </Link>

                            {/* Tertiary Action: Resume */}
                            <Link
                                href="/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="appearance-none inline-flex items-center justify-center align-middle touch-manipulation select-none gap-[0.6em] p-1.5 rounded-[4px] bg-alpha border-2 border-beta-3 text-beta-3 text-[12px] font-semibold tracking-[0.02em] whitespace-nowrap transition-all duration-150 ease-in-out cursor-pointer motion-reduce:transition-none shadow-[4px_4px_0_var(--color-beta-3)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-beta-3)] hover:bg-beta-3 hover:text-alpha active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_var(--color-beta-3)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-beta-3"
                            >
                                Resume
                                <DownloadIcon className="h-[1.2em] w-[1.2em] shrink-0" />
                                {/* <DownloadIcon */}
                            </Link>
                        </div>
                        {/* Social Proof / Links */}
                        <div className="flex items-start gap-6 pt-6 border-t border-beta-2 w-full text-beta-3 justify-start">
                            <span className="text-xs uppercase tracking-wider text-beta-3 font-mono text-nowrap items-center">Connect : </span>
                            <SocialLinks links={profileData.heroLinks} />
                        </div>
                    </div>

                </div>
            </section>
        </section>
    );
}