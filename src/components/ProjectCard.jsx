import Icon from './Icon';

export default function ProjectCard({ project, index }) {
  const { name, description, href, image, bgImage, techstack } = project;
  const Tag = href ? 'a' : 'div';
  const pill = 'px-2 py-1 text-xs tracking-wider rounded-full md:px-3';
  return (
    <Tag {...(href && { href, target: '_blank', rel: 'noopener noreferrer' })} className="group relative block overflow-hidden h-[420px] bg-black rounded-2xl md:h-[480px] text-white">
      <img src={bgImage} alt="" width="900" height="900" loading="lazy" decoding="async" className="absolute inset-0 object-cover w-full h-full transition-transform duration-600 ease-out md:group-hover:scale-110" />
      <div className="absolute inset-0 transition-opacity duration-300 opacity-50 bg-linear-to-t from-black via-black/60 to-transparent md:group-hover:opacity-85" />
      <div className="absolute inset-0 flex items-center justify-center p-6 pt-8 pb-32">
        <img src={image} alt={`${name} screenshot`} width="1352" height="682" loading="lazy" decoding="async" className="object-contain w-auto h-auto max-w-[85%] max-h-[55%] rounded-lg shadow-2xl" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 pt-12 uppercase bg-linear-to-t from-black/95 via-black/80 to-transparent md:p-6">
        <span className="text-xs font-light tracking-widest text-gold">0{index + 1}</span>
        <div className="flex items-start justify-between gap-3 mt-1">
          <h2 className="text-xl font-light leading-tight md:text-2xl lg:text-3xl">{name}</h2>
          {href && <Icon name="upRight" className="shrink-0 size-5 text-gold transition-transform duration-300 group-hover:rotate-45 md:size-6" />}
        </div>
        <p className="mt-2 text-xs font-light normal-case text-white/70 line-clamp-2 md:text-sm">{description}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {techstack.slice(0, 3).map((t) => <span key={t.id} className={`${pill} text-white/90 bg-white/10`}>{t.name}</span>)}
          {techstack.length > 3 && <span className={`${pill} text-gold bg-gold/10`}>+{techstack.length - 3}</span>}
        </div>
      </div>
      <div className="absolute inset-0 transition-colors duration-300 border-2 border-transparent pointer-events-none rounded-2xl group-hover:border-gold/60" />
    </Tag>
  );
}
