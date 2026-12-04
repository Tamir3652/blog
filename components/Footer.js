const tags = ["Architecture", "Slow Design", "Print Culture", "Typography", "Spatial Practice"];
const links = ["Colophon", "Index", "Syndication"];

export const Footer = () => {
  return (
    <footer className="bg-[#f1ede4] border-t border-black/10">
      <div className="max-w-[1120px] mx-auto px-6 py-12 flex flex-col md:flex-row gap-10 justify-between">
        <div className="max-w-[260px]">
          <p className="font-serif text-xl mb-3">The Monograph</p>
          <p className="text-sm text-black/60">
            An independent editorial practice exploring long-form architecture,
            print culture, and contemporary aesthetics.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 max-w-[300px] h-fit">
          {tags.map((tag) => (
            <span key={tag} className="text-[11px] border border-black/20 px-2 py-1">
              {tag}
            </span>
          ))}
        </div>

        <div className="max-w-[300px]">
          <p className="text-[11px] uppercase tracking-widest mb-3">Newsletter</p>
          <p className="text-sm text-black/60 mb-4">
            A weekly long-form letter delivered to your inbox.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 border border-black/20 bg-white px-3 py-2 text-sm outline-none"
            />
            <button className="bg-black text-white px-4 text-[11px] uppercase tracking-widest cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1120px] mx-auto px-6 py-6 border-t border-black/10 flex flex-col md:flex-row gap-3 justify-between text-[11px] text-black/50">
        <span>© 2026 The Monograph Publishing Group. All rights reserved.</span>
        <div className="flex gap-6">
          {links.map((link) => (
            <a key={link} href="#" className="hover:text-black">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
