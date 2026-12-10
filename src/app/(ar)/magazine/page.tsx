import type { Metadata } from "next";
import { Navbar }           from "@/components/sites/mda/Navbar";
import { Footer }           from "@/components/sites/mda/Footer";
import { MagazineHero }     from "@/components/sites/mda/magazine/MagazineHero";
import { MagazineGrid }     from "@/components/sites/mda/magazine/MagazineGrid";
import { MagazineNewsletter } from "@/components/sites/mda/magazine/MagazineNewsletter";

export const metadata: Metadata = {
  title: "المجلة — MDA Football Club",
  description: "أخبار ومقالات نادي مدى لكرة القدم",
};

const news = [
  {
    href: "/post-breaking-news",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "قبل سنتين",
    excerpt: "لوريم ايبسوم دولار سيت أميت، كونسيكتيتور أدايبا يسكينج أليايت، سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا.",
  },
  {
    href: "/post-academy-2",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "قبل سنتين",
    excerpt: "لوريم ايبسوم دولار سيت أميت، كونسيكتيتور أدايبا يسكينج أليايت، سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا.",
  },
  {
    href: "/post-academy-3",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "قبل سنتين",
    excerpt: "لوريم ايبسوم دولار سيت أميت، كونسيكتيتور أدايبا يسكينج أليايت، سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا.",
  },
];

const articles = [
  {
    href: "/post-academy-5",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "قبل سنتين",
    excerpt: "لوريم ايبسوم دولار سيت أميت، كونسيكتيتور أدايبا يسكينج أليايت، سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا.",
  },
  {
    href: "/post-academy-4",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "قبل سنتين",
    excerpt: "لوريم ايبسوم دولار سيت أميت، كونسيكتيتور أدايبا يسكينج أليايت، سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا.",
  },
  {
    href: "/post-academy-3",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "yosefzidan97@gmail.com",
    date: "قبل سنتين",
    excerpt: "لوريم ايبسوم دولار سيت أميت، كونسيكتيتور أدايبا يسكينج أليايت، سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا.",
  },
];

export default function MagazinePage() {
  return (
    <>
      <Navbar />
      <main>
        <MagazineHero />
        <MagazineGrid title="أخبار ريكس"    posts={news}     />
        <MagazineGrid title="مقالات ريكس"   posts={articles} dark />
        <MagazineNewsletter />
      </main>
      <Footer />
    </>
  );
}
