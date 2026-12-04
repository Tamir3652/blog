import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CategoryBar } from "@/components/CategoryBar";
import { NewsCard } from "@/components/NewsCard";
import { About } from "@/components/About";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

const articles = [
  {
    id: 1,
    category: "Design",
    readTime: "5 min",
    title: "On Deliberate Slowness in Modern Craftsmanship",
    desc: "Why the return to handmade processes reveals deeper values in an age of speed.",
    author: "Elena Whitford",
    imgUrl: "https://picsum.photos/seed/craft/600/400?grayscale",
  },
  {
    id: 2,
    category: "Culture",
    readTime: "8 min",
    title: "The Ephemeral Nature of Digital Archives",
    desc: "Examining bit rot, ephemeral storage clouds, and our delicate collective memory.",
    author: "Marcus Chen",
    imgUrl: "https://picsum.photos/seed/archive/600/400?grayscale",
  },
  {
    id: 3,
    category: "Visuals",
    readTime: "4 min",
    title: "Typography as Ambient Atmosphere",
    desc: "How kerning, typeface weight, and leading construct the subconscious mood of a page.",
    author: "Aria Lambert",
    imgUrl: "https://picsum.photos/seed/letters/600/400?grayscale",
  },
  {
    id: 4,
    category: "Travel",
    readTime: "6 min",
    title: "Notes from a Hillside Studio in Kyoto",
    desc: "Reflections on timber joints, damp moss gardens, and the patience of wood.",
    author: "Julian Hart",
    imgUrl: "https://picsum.photos/seed/kyoto/600/400?grayscale",
  },
];

const categories = [
  "All",
  "Design Systems",
  "Architecture",
  "Philosophy",
  "Culture",
  "Observations",
];

export default function Home() {
  return (
    <div>
      <Header />

      <Hero
        issue="Volume IV — Issue 12 — Autumn Insights"
        category="Architecture & Thought"
        readTime="12 min read"
        title="The Quiet Architecture of Solitude: Designing Spaces for Contemplation"
        desc="An exploration of how intentional silence, daylight, and unadorned surfaces shape our capacity for deep reflection in an increasingly noisy world."
        author="Ida Nakamura"
        date="Oct 14, 2026"
        imgUrl="https://picsum.photos/seed/solitude/800/900?grayscale"
        imgCaption="Plate I — Sanctuary of Quiet Forms"
      />

      <CategoryBar categories={categories} active="All" />

      <section className="max-w-[1120px] mx-auto px-6 py-12 border-b border-black/10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-serif text-2xl">Curated Monographs</h2>
          <a
            href="#"
            className="text-[11px] uppercase tracking-widest hover:text-accent"
          >
            4 Readings
          </a>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {articles.map((article) => (
            <NewsCard
              key={article.id}
              category={article.category}
              readTime={article.readTime}
              title={article.title}
              desc={article.desc}
              author={article.author}
              imgUrl={article.imgUrl}
            />
          ))}
        </div>
      </section>

      <About />
      <Newsletter />
      <Footer />
    </div>
  );
}
