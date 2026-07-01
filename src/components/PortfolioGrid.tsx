import Reveal from "@/components/motion/Reveal";

const projects = [
  { title: 'The Modern Forest-Inspired Kitchen', location: 'Olympia, WA', img: '/images/project-forest-kitchen.jpg', alt: 'Forest kitchen dark cabinetry' },
  { title: 'University Place Kitchen & Baths', location: 'University Place, WA', img: '/images/project-university-place.png', alt: 'White shaker kitchen' },
  { title: 'Coastal Calm Kitchen', location: 'Steilacoom, WA', img: '/images/project-coastal-calm.jpg', alt: 'Light blue coastal kitchen' },
  { title: 'Heritage Woods Kitchen', location: 'DuPont, WA', img: '/images/project-heritage-woods.png', alt: 'Wood tone kitchen' },
  { title: 'Midnight Blue Kitchen', location: 'South Sound, WA', img: '/images/project-midnight-blue.jpg', alt: 'Navy blue kitchen' },
];

export default function PortfolioGrid() {
  return (
    <section id="portfolio" className="bg-[#EEF4EB] py-24 section-pad">
      <Reveal className="text-center mb-16" style={{ marginInline: "auto" }}>
        <p className="eyebrow">Our Work</p>
        <h2
          style={{
            fontSize: 'clamp(34px,3.5vw,52px)',
            color: '#111111',
            marginTop: '1rem',
            textAlign: 'center',
          }}
        >
          Recent Projects
        </h2>
        <p style={{ fontSize: '17px', color: '#777777', marginTop: '1rem', textAlign: 'center' }}>
          Every project is a collaboration — your vision, our expertise.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 container">
        {projects.map((p, index) => (
          <Reveal
            key={p.title}
            delay={(index % 3) * 90}
            className={`group relative rounded-2xl overflow-hidden cursor-pointer${index === 0 ? ' md:col-span-2' : ''}`}
          >
            <div className={`relative overflow-hidden ${index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
              <img
                src={p.img}
                alt={p.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white/60 text-xs uppercase tracking-widest mb-1.5">{p.location}</p>
                <h3 style={{ color: 'white', fontSize: '1.2rem' }}>
                  {p.title}
                </h3>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="text-center mt-12">
        <a href="/portfolio" className="link-arrow">
          View Full Portfolio <span className="arrow">→</span>
        </a>
      </div>
    </section>
  );
}
