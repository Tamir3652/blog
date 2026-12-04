export const CategoryBar = (props) => {
  return (
    <div className="max-w-[1120px] mx-auto px-6">
      <div className="flex flex-col md:flex-row md:justify-between gap-4 py-5 border-y border-black/10">
        <span className="text-[11px] uppercase tracking-widest text-black/50">
          Read categories
        </span>

        <div className="flex flex-wrap gap-6">
          {props.categories.map((category) => (
            <a
              key={category}
              href="#"
              className={
                category === props.active
                  ? "text-[11px] uppercase tracking-widest border border-black px-2"
                  : "text-[11px] uppercase tracking-widest text-black/50 hover:text-black"
              }
            >
              {category}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
