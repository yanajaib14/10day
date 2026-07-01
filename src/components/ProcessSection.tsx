import Reveal from "@/components/motion/Reveal";

const steps = [
  { num: '01', title: 'Vision & Consultation', desc: 'In-home visit. We listen to your goals and must-haves.' },
  { num: '02', title: '3D Design & Fixed Quote', desc: 'Full rendering and binding contract before anything starts.' },
  { num: '03', title: 'Precision Pre-Staging', desc: 'Every material ordered and inspected before Day 1.' },
  { num: '04', title: 'The 10-Day Build', desc: 'Our crew on site every day. Clean progress, no delays.' },
  { num: '05', title: 'Final Walkthrough', desc: "We don't close until you've approved every detail." },
];

export default function ProcessSection() {
  return (
    <section id="process" className="bg-white border-y border-[rgba(17,17,17,0.08)] py-24 section-pad">
      <Reveal className="text-center mb-16">
        <p className="eyebrow">How We Work</p>
        <h2
          style={{
            fontSize: 'clamp(34px,3.5vw,52px)',
            color: '#111111',
            marginTop: '1rem',
            textAlign: 'center',
          }}
        >
          Our 5-Step Process
        </h2>
        <p style={{ fontSize: '17px', color: '#777777', maxWidth: '36rem', margin: '1rem auto 0' }}>
          We respect your time and investment. Our structured approach ensures a stress-free transformation — from the first call to the final walkthrough.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[rgba(17,17,17,0.08)] container">
        {steps.map((step, i) => (
          <Reveal key={step.num} delay={i * 90} as="div" className="p-8 flex flex-col">
            <span
              className="stat-num"
              style={{
                fontSize: '4.5rem',
                color: 'rgba(93,187,70,0.15)',
                display: 'block',
                marginBottom: '1.5rem',
              }}
            >
              {step.num}
            </span>
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#111111] mb-3 leading-snug">
              {step.title}
            </h3>
            <p className="text-sm text-[#777777] leading-relaxed">{step.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
