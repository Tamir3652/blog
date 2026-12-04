export const NewsCard = (props) => {
  return (
    <a href="#" className="group block flex-1">
      <img
        src={props.imgUrl}
        alt={props.title}
        className="w-full h-[180px] object-cover mb-4 group-hover:opacity-80 transition"
      />

      <p className="text-[11px] uppercase tracking-widest text-black/50 mb-2">
        {props.category} · {props.readTime}
      </p>

      <h3 className="font-serif text-xl leading-snug mb-2 group-hover:underline">
        {props.title}
      </h3>

      <p className="text-sm text-black/60 leading-relaxed mb-3">{props.desc}</p>

      <p className="text-[11px] uppercase tracking-widest">{props.author}</p>
    </a>
  );
};
