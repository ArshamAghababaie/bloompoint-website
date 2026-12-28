import Image from "next/image";
import { basePath } from "../../../lib/basePath";

type Props = {
  number: string;
  holder: string;
};

export default function BankCard({ number, holder }: Props) {
  return (
    <div className="@container w-full max-w-110">
      <div className="relative flex aspect-[1.586] w-full flex-col justify-between overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 p-[7cqw] text-light-gray shadow-2xl shadow-neutral-400">
        <div
          aria-hidden="true"
          className="absolute -right-1/4 -top-1/2 h-[130%] w-[80%] rounded-full bg-yellow/25 blur-3xl"
        />

        <div className="relative flex items-center justify-between">
          {/* Chip */}
          <svg
            aria-hidden="true"
            viewBox="0 0 48 36"
            className="w-[13cqw]"
            fill="none"
          >
            <defs>
              <linearGradient id="card-chip" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f9e29a" />
                <stop offset="0.5" stopColor="#d4a53a" />
                <stop offset="1" stopColor="#f3d377" />
              </linearGradient>
            </defs>
            <rect width="48" height="36" rx="6" fill="url(#card-chip)" />
            <path
              d="M0 12h16M0 24h16M32 12h16M32 24h16M16 0v36M32 0v36M16 18h16"
              stroke="#7a5a14"
              strokeOpacity="0.65"
            />
          </svg>

          <Image
            src={`${basePath}/bp-logo-white.png`}
            alt="BloomPoint"
            width={70}
            height={50}
            className="h-auto w-[15cqw]"
          />
        </div>

        <div className="relative">
          <p className="whitespace-nowrap font-mono text-[6.2cqw] font-medium">
            {number}
          </p>
          <p className="mt-[4cqw] font-DMSans text-[3.6cqw] font-medium uppercase tracking-widest text-neutral-300">
            {holder}
          </p>
        </div>
      </div>
    </div>
  );
}
