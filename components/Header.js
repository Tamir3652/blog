const menus = ["Essays", "Archive", "About", "Newsletter", "Search"];

export const Header = () => {
  return (
    <header className="border-b border-black/10">
      <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-serif text-xl font-medium">
          The Monograph
        </a>

        <nav className="hidden md:flex gap-8">
          {menus.map((menu) => (
            <a
              key={menu}
              href="#"
              className={
                menu === "Essays"
                  ? "text-xs uppercase tracking-widest border-b border-black pb-1"
                  : "text-xs uppercase tracking-widest text-black/60 hover:text-black"
              }
            >
              {menu}
            </a>
          ))}
        </nav>

        <a href="#" className="text-xs uppercase tracking-widest text-black/60 hover:text-black">
          Account
        </a>
      </div>
    </header>
  );
};
