"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="bg-zinc-50 dark:bg-black min-h-screen">
      <ul className="flex gap-5">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>

      <button
        onClick={() => router.push("/about")}
        className="mt-5 rounded bg-blue-500 px-4 py-2 text-white"
      >
        Go to About
      </button>
    </div>
  );
}