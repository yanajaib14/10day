import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal from "@/components/motion/Reveal";

const trustItems = [
  { num: "35+", label: "Years Experience" },
  { num: "Family", label: "Owned & Operated" },
  { num: "5-Year", label: "Warranty" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col justify-end">
      <ParallaxImage src="/images/hero-bg.jpg" alt="" />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.15) 100%)",
        }}
      />

      <div className="relative z-10 section-pad pb-16 md:pb-20 max-w-screen-xl w-full">
        <Reveal as="span" className="eyebrow text-[#5DBB46]/80 mb-6 block">
          Local Kitchen &amp; Bath Remodeling · Pierce &amp; Thurston Counties
        </Reveal>

        <Reveal delay={90}>
          <h1
            className="display-xl"
            style={{
              color: "white",
              marginBottom: "2rem",
            }}
          >
            Your Dream
            <br />
            Kitchen &amp; Bath
            <br />
            Done in 10 Days.
          </h1>
        </Reveal>

        <Reveal
          as="p"
          delay={180}
          className="text-white/70 text-lg leading-relaxed max-w-lg mb-10"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          We help homeowners create beautiful, functional kitchens and baths with high-quality
          craftsmanship — completed in just 10 business days.
        </Reveal>

        <Reveal delay={270} className="flex gap-4 flex-wrap mb-12 md:mb-16">
          <a
            href="#contact"
            className="btn btn-solid"
            style={{ boxShadow: "0 4px 24px rgba(93,187,70,0.35)" }}
          >
            Schedule Free Consultation
          </a>
          <a href="#portfolio" className="btn btn-outline">
            View Our Work
          </a>
        </Reveal>

        <Reveal
          delay={360}
          className="flex gap-8 flex-wrap md:absolute md:bottom-0 md:right-0 md:gap-10 md:pb-20 md:pr-[var(--pad)]"
        >
          {trustItems.map((item) => (
            <div key={item.num} className="text-left md:text-right">
              <p className="stat-num text-white" style={{ fontSize: "1.85rem" }}>
                {item.num}
              </p>
              <p className="text-white/50 text-xs uppercase tracking-widest mt-1.5">{item.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
