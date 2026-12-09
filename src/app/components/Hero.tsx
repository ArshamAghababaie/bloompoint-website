"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { basePath } from "../../../lib/basePath";
import Typewriter from "typewriter-effect";
// import { Typewriter } from "react-simple-typewriter";

// const TypewriterEffect = () => {
//   return (
//     <div className="">
//       <h1 className="">
//         <span className="">
//           <Typewriter
//             words={["ommunity", "ommunication", "o-creation", "ollaboration"]}
//             loop={0}
//             cursor
//             cursorStyle="|"
//             typeSpeed={100}
//             deleteSpeed={90}
//             delaySpeed={1500}
//           />
//         </span>
//       </h1>
//     </div>
//   );
// };

const TypewriterEffect = () => {
  return (
    <Typewriter
      onInit={(typewriter) => {
        typewriter
          .typeString("ommunity")
          .pauseFor(1800)
          .deleteAll()
          .typeString("o-creation")
          .pauseFor(1800)
          .deleteAll()
          .typeString("ommunication")
          .pauseFor(1800)
          .deleteAll()
          .typeString("ollaboration")
          .pauseFor(1800)
          .deleteAll()
          .start();
      }}
      options={{
        loop: true,
        cursor: "|",
        delay: "natural",
        deleteSpeed: "natural",
      }}
    />
  );
};

type LogoItem = {
  file: string;
  name: string;
  ring: number;
  boxSize?: number;
  imgScale?: number;
};

// `ring` is the index into ORBIT_RINGS this logo orbits on. Assigning it
// explicitly (instead of inferring it from array position + ring.count)
// means adding/removing a logo never reshuffles the angle of any other logo.
const LOGOS: LogoItem[] = [
  { file: "Aseh-white.png", name: "Aseh", ring: 0 },
  { file: "AVH-white.png", name: "AVH", ring: 0, imgScale: 0.85 },
  { file: "Bahaman-white.png", name: "Bahaman", ring: 0 },
  { file: "Crouse-white.png", name: "Crouse", ring: 0 },
  { file: "Darasiab-white.png", name: "Darasiab", ring: 1 },
  { file: "DBST-white.png", name: "DBST", ring: 1 },
  { file: "Keune-care-white.png", name: "KeuneCare", ring: 1 },
  { file: "Mahram-white.png", name: "Mahram", ring: 2 },
  { file: "Mammut-white.png", name: "Mammut", ring: 2 },
  { file: "Raad-white.png", name: "Raad", ring: 2 },
  { file: "Ekbatana-white.png", name: "Ekbatana", ring: 0 },
  { file: "Palletabad-white.png", name: "Palletabad", ring: 1 },
  { file: "Nikan-white.png", name: "Nikan", ring: 2 },
];

type OrbitRing = {
  diameter: string;
  duration: number;
  direction: "cw" | "ccw";
  box: number;
};

// Each ring's logo count is derived from how many LOGOS entries reference it
// (see `ring` field on LogoItem) — there's nothing here to keep in sync.
const ORBIT_RINGS: OrbitRing[] = [
  {
    diameter: "clamp(360px, 52vw, 620px)",
    duration: 90,
    direction: "cw",
    box: 30,
  },
  {
    diameter: "clamp(440px, 64vw, 780px)",
    duration: 110,
    direction: "ccw",
    box: 30,
  },
  {
    diameter: "clamp(520px, 76vw, 940px)",
    duration: 110,
    direction: "cw",
    box: 30,
  },
];

function OrbitRingLayer({
  ring,
  logos,
  onHoverChange,
  allHighlighted,
}: {
  ring: OrbitRing;
  logos: LogoItem[];
  onHoverChange: (hovered: boolean) => void;
  allHighlighted: boolean;
}) {
  const spinAnim = ring.direction === "cw" ? "orbit-cw" : "orbit-ccw";
  const counterAnim = ring.direction === "cw" ? "orbit-ccw" : "orbit-cw";

  return (
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-neutral-600 dashed pointer-events-none"
      style={{ width: ring.diameter, height: ring.diameter }}
    >
      <div
        className="orbit-anim absolute inset-0"
        style={{ animation: `${spinAnim} ${ring.duration}s linear infinite` }}
      >
        {logos.map((logo, i) => {
          const angle = (360 / logos.length) * i;
          const box = logo.boxSize ?? ring.box;
          const imgSize = box - 6;
          return (
            <div
              key={logo.file}
              className="absolute inset-0"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <div
                className="orbit-anim absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
                style={{
                  animation: `${counterAnim} ${ring.duration}s linear infinite`,
                }}
              >
                <div
                  className="group/logo relative pointer-events-none lg:pointer-fine:pointer-events-auto"
                  style={{ transform: `rotate(-${angle}deg)` }}
                  onMouseEnter={() => onHoverChange(true)}
                  onMouseLeave={() => onHoverChange(false)}
                >
                  <div
                    style={{ width: box, height: box }}
                    className={`rounded-full border border-neutral-600/30 bg-neutral-600/90 overflow-hidden flex items-center justify-center cursor-none transition-all duration-300 lg:pointer-fine:group-hover/logo:scale-[2] lg:pointer-fine:group-hover/logo:shadow-[0_0_18px_4px_rgba(255,255,255,0.15)] ${allHighlighted ? "scale-[2] shadow-[0_0_18px_4px_rgba(255,255,255,0.15)]" : ""}`} // Without border - white shadow
                  >
                    <Image
                      src={`${basePath}/logo-hero-new/mains/${logo.file}`}
                      width={imgSize}
                      height={imgSize}
                      alt={logo.name}
                      className={`object-cover rounded-full w-full h-full transition-opacity duration-300 ${allHighlighted ? "opacity-100" : "opacity-0"} lg:pointer-fine:group-hover/logo:opacity-100`}
                      style={
                        logo.imgScale
                          ? { transform: `scale(${logo.imgScale})` }
                          : undefined
                      }
                    />
                  </div>
                  <span
                    className={`absolute uppercase top-full left-1/2 -translate-x-1/2 mt-5.5 px-2.5 py-1 text-[11px] font-DMSans text-neutral-300 bg-neutral-800/80 backdrop-blur-sm rounded-lg whitespace-nowrap transition-opacity duration-300 pointer-events-none ${allHighlighted ? "opacity-100" : "opacity-0"} lg:pointer-fine:group-hover/logo:opacity-100`}
                  >
                    {logo.name}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const [logoHovered, setLogoHovered] = useState(false);
  const [exploreHovered, setExploreHovered] = useState(false);
  const anyHighlight = logoHovered || exploreHovered;
  // const segments = ["MEDIUM-SIZED BUSINESSES", "LARGE ENTERPRISES", "CITIES"];
  const segments = ["MICRO ENTERPRISES"];

  return (
    <div
      id="hero"
      className="sticky top-0 z-0 h-screen flex justify-center items-center bg-neutral-950 text-neutral-100 overflow-hidden"
    >
      <div
        className="orbit-mask hidden md:flex absolute inset-0 items-center justify-center transition-opacity duration-500 md:scale-125 lg:pointer-fine:scale-100"
        style={{ opacity: anyHighlight ? 0.75 : 0.35 }}
      >
        {ORBIT_RINGS.map((ring, i) => (
          <OrbitRingLayer
            key={i}
            ring={ring}
            logos={LOGOS.filter((logo) => logo.ring === i)}
            onHoverChange={setLogoHovered}
            allHighlighted={exploreHovered}
          />
        ))}
      </div>

      <div
        className="relative z-10 mt-2 flex-col px-6 py-6 sm:px-10 md:p-20 lg:p-32 text-center justify-center items-center flex transition-opacity duration-500 pointer-events-none"
        style={{ opacity: anyHighlight ? 0.15 : 1 }}
      >
        <div className="font-bebas flex items-center justify-center flex-col">
          <h1 className="flex flex-col items-center">
            <span className="hero-reveal block text-[clamp(2.6rem,13vw,4.4rem)] md:text-[clamp(2.6rem,8vw,4.4rem)] leading-[0.7]">
              Make More
            </span>
            <span className="hero-reveal block text-[clamp(3.35rem,17vw,5.6rem)] md:text-[clamp(3.35rem,10vw,5.6rem)] leading-[0.9]">
              Communities
            </span>
            <span className="hero-reveal block text-[clamp(2.6rem,13vw,4.4rem)] md:text-[clamp(2.6rem,8vw,4.4rem)] leading-[0.7]">
              Through
            </span>
            <span className="hero-reveal block text-[clamp(3.35rem,17vw,5.6rem)] md:text-[clamp(3.35rem,10vw,5.6rem)] leading-[0.9] text-yellow">
              Collaboration
            </span>
          </h1>
          <div className="hero-reveal hero-reveal-delay-1">
            <div className="flex items-center justify-center pt-4">
              <div className="relative max-[359px]:hidden mr-2 w-6 sm:w-8 rounded-full h-px overflow-hidden bg-neutral-600">
                <div className="absolute inset-0 bg-yellow animate-underline-ltr"></div>
              </div>
              <p className="whitespace-nowrap text-base sm:text-lg md:text-xl lg:pointer-fine:text-lg text-lihght-gray font-DMSans font-light">
                {/* <span className="animate-text-sweep font-semibold text-xl text-transparent bg-clip-text"> */}
                <span className="font-semibold text-base sm:text-xl md:text-2xl lg:pointer-fine:text-xl">
                  Community Engagement Platform
                </span>
              </p>
              <div className="relative max-[359px]:hidden ml-2 w-6 sm:w-8 rounded-full h-px overflow-hidden bg-neutral-600">
                <div className="absolute inset-0 bg-yellow animate-underline-rtl"></div>
              </div>
            </div>
            <p className="-mt-4 text-sm sm:text-lg md:text-xl lg:pointer-fine:text-lg text-neutral-500 font-DMSans font-light">
              <br />
              Collaborations and Shared Community{" "}
              {/* <span className="font-semibold">problems</span>/
              <span className="font-semibold">needs</span> of */}
            </p>
          </div>
        </div>
        <div className="hero-reveal hero-reveal-delay-2 mt-2 mb-4 sm:mb-5 font-DMSans flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-neutral-500">
          {segments.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 xl:w-3 xl:h-3 rounded-full bg-yellow" />
              <span className="text-sm sm:text-[16px] md:text-lg lg:pointer-fine:text-[16px] font-medium text-light-gray/70">
                {s}
              </span>
            </div>
          ))}
          <span className="text-yellow font-DMSans text-lg sm:text-xl md:text-[18px] font-medium leading-none">
            [ME<span className="lowercase">s</span>]
          </span>
        </div>
        <div className="hero-reveal hero-reveal-delay-3 mt-0 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto font-DMSans pointer-events-auto">
          {/* <Link
            href={"/projects"}
            onMouseEnter={() => setExploreHovered(true)}
            onMouseLeave={() => setExploreHovered(false)}
            className="w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto text-sm md:text-base lg:pointer-fine:text-sm px-6 py-3 sm:px-9 sm:py-4 md:px-11 md:py-5 lg:pointer-fine:px-9 lg:pointer-fine:py-4 border backdrop-blur-[1px] border-neutral-700 text-neutral-800 rounded-xl bg-white md:hover:bg-white/90 md:hover:-translate-y-1 transition duration-300 cursor-none">
              Explore Projects
            </button>
          </Link> */}
          <button
            onClick={() =>
              document
                .getElementById("problem-need")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="w-full sm:w-auto font-medium text-sm md:text-base lg:pointer-fine:text-sm px-6 py-3 sm:px-9 sm:py-4 md:px-11 md:py-5 lg:pointer-fine:px-9 lg:pointer-fine:py-4 bg-light-gray text-gray-800 rounded-xl md:hover:bg-yellow md:hover:-translate-y-1 transition duration-300 cursor-none"
          >
            Join the community!
          </button>
        </div>
      </div>

      {/* VERTICAL SCROLL SCHEMA */}
      {/* <div className="z-10 flex items-end absolute bottom-7 left-1/2 w-fit">
        <div className="relative mt-2 w-[0.1rem] rounded-full h-8 overflow-hidden bg-neutral-600">
          <div className="absolute inset-0 bg-yellow animate-scroll-line"></div>
        </div>
      </div> */}
    </div>
  );
}
