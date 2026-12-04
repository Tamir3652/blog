export const Hero = (props) => {
  return (
    <section className="max-w-[1120px] mx-auto px-6">
      <div className="flex justify-between py-4 border-b border-black/10 text-[11px] uppercase tracking-widest text-black/50">
        <span>{props.issue}</span>
        <span className="hidden md:block italic normal-case tracking-normal font-serif text-sm">
          "Written with clarity, designed with restraint."
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-12 py-12">
        <div className="flex-1 flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-widest text-accent mb-6">
            {props.category} · {props.readTime}
          </p>

          <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
            {props.title}
          </h1>

          <p className="text-black/70 leading-relaxed max-w-[460px] mb-10">
            {props.desc}
          </p>

          <div className="flex justify-between items-center border-t border-black/10 pt-4 text-[11px] uppercase tracking-widest">
            <span className="text-black/50">
              {props.author} · {props.date}
            </span>
            <a href="#" className="font-semibold hover:text-accent">
              Read essay →
            </a>
          </div>
        </div>

        <div className="flex-1">
          <img
            src={props.imgUrl}
            alt={props.title}
            className="w-full h-[420px] object-cover"
          />
          <p className="text-[11px] text-black/50 mt-3">{props.imgCaption}</p>
        </div>
      </div>
    </section>
  );
};
