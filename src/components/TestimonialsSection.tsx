import Reveal from "@/components/motion/Reveal";

const reviews = [
  {
    quote: 'Highly recommend. Very happy with the outcome of our kitchen. Everyone was professional, friendly and accommodating. Responded immediately to phone calls.',
    author: 'Cathy Sorem',
    tag: 'Kitchen Remodel · Lacey, WA',
    rating: '★★★★★',
    label: 'Highly Recommended',
  },
  {
    quote: "What we really appreciated was how much they genuinely cared. It wasn't just about the job — they checked in, made sure we were comfortable, and seemed invested in our happiness.",
    author: 'Bennett',
    tag: 'Kitchen Remodel · South Sound, WA',
    rating: '★★★★★',
    label: 'Beyond Expectations',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#1C1C1C] py-24 section-pad">
      <Reveal className="text-center mb-16">
        <p className="eyebrow" style={{ color: 'rgba(93,187,70,0.7)' }}>
          What Clients Say
        </p>
        <h2
          style={{
            fontSize: 'clamp(34px,3.5vw,48px)',
            color: 'white',
            marginTop: '1rem',
            textAlign: 'center',
          }}
        >
          Customer Reviews
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 container">
        {reviews.map((r, i) => (
          <Reveal
            key={r.author}
            delay={i * 110}
            className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-10"
          >
            <p className="text-yellow-400 text-lg mb-2">{r.rating}</p>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-6">{r.label}</p>
            <blockquote
              style={{
                fontFamily: 'var(--font-sans)',
                color: 'white',
                fontSize: '1.25rem',
                fontWeight: 400,
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              &ldquo;{r.quote}&rdquo;
            </blockquote>
            <div className="border-t border-white/10 pt-6">
              <p className="text-white text-sm font-semibold">{r.author}</p>
              <p className="text-white/40 text-xs uppercase tracking-wider mt-1">{r.tag}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
