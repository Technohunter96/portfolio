"use client";

import { FaLocationArrow } from "react-icons/fa"
import { Spotlight } from "./ui/Spotlight"
import { TextGenerateEffect } from "./ui/TextGenerateEffect"
import MagicButton from "./MagicButton"

const Hero = () => {
  return (
    <div className="pb_20 pt-36">
        <div>
            <Spotlight className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen" fill="white"/>
            <Spotlight className="top-10 left-full h-[80vh] w-[50vw]" fill="purple"/>
            <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="blue"/>
        </div>
        
        <div className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black/[0.2] absolute top-0 left-0 flex items-center justify-center">
           <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"/>
        </div>

        <div className="flex justify-center relative my-20 z-10">
            <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
                <a
                    href="https://devstash.eu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/[0.15] bg-white/[0.05] px-4 py-2 text-sm backdrop-blur hover:bg-white/[0.1] hover:border-purple/60 transition"
                >
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"/>
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400"/>
                    </span>
                    <span>
                        <span className="font-semibold">DevStash</span>
                        <span className="text-white-200"> is live: devstash.eu</span>
                    </span>
                    <FaLocationArrow className="text-xs" color="#CBACF9" />
                </a>

                <h2 className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
                    Full-Stack &middot; Data &middot; AI Development
                </h2>

                
                <TextGenerateEffect className="text-center text-[40px] md:text-5xl lg:text-6xl" words="Transforming Concepts into Seamless User Experiences"/>
                <p className="text-center mb-4 text-small md:text-large lg:text-2xl">
                    Hi, I&apos;m Michal, a Software &amp; Data Engineer and Full-Stack AI Developer based in Czechia.
                </p>

                <a href="#projects">
                    <MagicButton
                    title="Show my work"
                    icon={<FaLocationArrow/>}
                    position="right"
                    otherClasses="hover:bg-slate-900"
                    />
                </a>
                

            </div>
        </div>
    </div>
  )
}
export default Hero