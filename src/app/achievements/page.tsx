'use client'

import React, { useState } from 'react'
import { LogoLinkWithBadge } from '@/components/CustomLink'

export default function Achievements() {
    const [active, setActive] = useState<number | null>(null)

    const achievements = [
        { name: "400+ DSA Problems", detail: "Java across LeetCode and GeeksforGeeks", badge: "400+" },
        { name: "IBM Dev Day", detail: "Participant", badge: "2025" },
        { name: "Smart India Hackathon", detail: "Internal round participant", badge: "SIH" },
        { name: "Snapgram", detail: "Reduced media upload latency by 70%", badge: "-70%" },
        { name: "DevBrain", detail: "Indexed 10,000+ code chunks with 60% lower indexing latency", badge: "-60%" },
        { name: "VISION", detail: "25+ command voice assistant with 50% lower latency", badge: "-50%" },
    ]

    return (
        <main className="min-h-screen relative h-fit w-full bg-(--bg-color) flex flex-col items-center justify-start overflow-x-hidden">
            <section className="w-full h-auto lg:h-[25svh] flex flex-col items-start lg:items-end justify-between px-6 lg:px-0 py-10 lg:py-0">
                <p className="text-black leading-none tracking-tighter splineLight uppercase text-lg lg:text-xl lg:pr-[45%] mb-8 lg:mb-0">
                    My work is measured <br /> by
                    <span className="text-bold sofiaSemiBold text-xl lg:text-2xl leading-[0.80]">
                        &nbsp;real engineering <br /> outcomes
                    </span>
                </p>
                <p className="text-black leading-none tracking-[-0.08rem] splineLight uppercase text-lg lg:text-xl lg:pr-8">
                    <span className="text-bold sofiaSemiBold text-xl lg:text-2xl leading-[0.80] indent-1">
                        B.Tech Computer Science
                    </span> <br />
                    BBD University, Lucknow <br />
                    Graduating 2026.
                </p>
            </section>

            <section className="w-full h-auto lg:h-[90svh] flex flex-col lg:flex-row items-start lg:justify-center px-6 lg:px-12 py-10 mt-10">
                <div className="w-full lg:w-[55%] flex flex-col">
                    {achievements.map((item, index) => (
                        <div
                            key={item.name}
                            onMouseEnter={() => setActive(index)}
                            onMouseLeave={() => setActive(null)}
                            onClick={() => setActive(active === index ? null : index)}
                        >
                            <LogoLinkWithBadge
                                iconUrl="/logo-sqr.png"
                                badgeNumber={item.badge}
                                arrFrom="top right"
                                arrTo="center center"
                                className="text-black! splineRegular text-xl lg:text-2xl! w-full pb-1.5 pt-8"
                                gapIntensity={0.35}
                                name={item.name}
                                url="/achievements"
                            />
                            {active === index && (
                                <p className="text-black/60 splineLight text-sm uppercase py-3">
                                    {item.detail}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}
