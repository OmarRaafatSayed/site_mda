import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { MagazineGrid } from "@/components/sites/mda/magazine/MagazineGrid";
import { MagazineNewsletter } from "@/components/sites/mda/magazine/MagazineNewsletter";

export const metadata: Metadata = {
  title: "Magazine — MDA Football Club",
  description: "MDA news and blogs",
};

const posts = [
  {
    href: "/en/post-1",
    title: "Breaking News: Mda Academy Players Shine at the Regional Championships",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "2 years ago",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    href: "/en/post-2",
    title: "Breaking News: Mda Academy Players Shine at the Regional Championships",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "2 years ago",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    href: "/en/post-3",
    title: "Breaking News: Mda Academy Players Shine at the Regional Championships",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "2 years ago",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

export default function EnglishMagazinePage() {
  return (
    <>
      <Navbar lang="en" />
      <main>
        {/* Hero */}
        <section className="bg-[#0C0C0F] pt-36 pb-20 px-6 md:px-11 relative overflow-hidden">
          <div
            className="absolute bottom-0 left-0 h-full w-1/3 opacity-10 pointer-events-none hidden md:block"
            style={{
              backgroundImage: `url("/wp/wp-content/uploads/2024/11/football-player-rixawy-prim.svg")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "bottom left",
              backgroundSize: "contain",
            }}
          />
          <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-8 items-end">
            <div>
              <span className="text-white/40 font-[Shubbak] text-sm tracking-widest">
                [ Blogs & News ]
              </span>
              <h1 className="mt-4 font-[Shubbak] font-black text-5xl md:text-7xl text-white leading-tight">
                MDA
                <br />
                <span className="text-[#AFFE3D]">MAGAZINE</span>
              </h1>
            </div>
            <p className="font-[Shubbak] text-white/60 text-base leading-relaxed max-w-sm md:self-end pb-2">
              Stay up to date with the latest football trends, discover training
              routines, and gain insights from expert coaches.
            </p>
          </div>
        </section>

        <MagazineGrid title="Mda NEWS" posts={posts} />
        <MagazineGrid title="Mda Blogs" posts={posts} dark />
        <MagazineNewsletter />
      </main>
      <Footer lang="en" />
    </>
  );
}
