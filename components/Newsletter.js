export const Newsletter = () => {
  return (
    <section className="max-w-[1120px] mx-auto px-6 py-20 text-center">
      <p className="text-[11px] uppercase tracking-widest text-black/50 mb-3">
        Correspondence
      </p>

      <h2 className="font-serif text-3xl mb-4">The Reading Dispatch</h2>

      <p className="text-sm text-black/60 max-w-[420px] mx-auto mb-8">
        Receive selected, unreleased essays, curated bibliographies, and
        typography notes directly into your mailbox.
      </p>

      <div className="flex max-w-[420px] mx-auto gap-2">
        <input
          type="email"
          placeholder="Enter your email address"
          className="flex-1 border-b border-black/30 bg-transparent px-1 py-2 text-sm outline-none focus:border-black"
        />
        <button className="border border-black px-4 text-[11px] uppercase tracking-widest cursor-pointer hover:bg-black hover:text-white transition">
          Subscribe
        </button>
      </div>

      <p className="text-[10px] uppercase tracking-widest text-black/40 mt-4">
        Dispatched fortnightly · No spam, ever
      </p>
    </section>
  );
};
