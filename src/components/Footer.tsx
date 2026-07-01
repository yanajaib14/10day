import Link from "next/link";

const navColumns = [
  {
    heading: "Services",
    links: [
      { label: "Kitchen Remodel", href: "/kitchen-remodel" },
      { label: "Bath Remodel", href: "/bathroom-remodel" },
      { label: "Our Projects", href: "/portfolio" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "FAQs", href: "/faq" },
      { label: "Financing", href: "/financing" },
      { label: "Blog / Advice", href: "/blog" },
      { label: "Collections", href: "/collections" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Book a Consultation", href: "/appointments" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C]">
      <div className="max-w-screen-xl mx-auto px-16 py-16">
        <div className="flex justify-between items-start gap-12 flex-wrap">
          <div>
            <Link href="/">
              <img
                src="/images/logo.webp"
                alt="10 Day Kitchens"
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-white/40 text-sm mt-4 max-w-xs leading-relaxed">
              Beautiful, functional spaces built around your timeline.
            </p>
          </div>

          <div className="flex gap-16">
            {navColumns.map((col) => (
              <div key={col.heading}>
                <p className="text-white/30 text-xs uppercase tracking-widest font-semibold mb-4">
                  {col.heading}
                </p>
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block text-white/60 text-sm hover:text-white/90 transition-colors mb-2.5"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex justify-between items-center">
          <p className="text-white/40 text-sm">(360) 557-3444 · office@10daykitchens.com</p>
          <div className="flex gap-6">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/80 text-sm transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/80 text-sm transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex justify-between items-center">
          <p className="text-white/25 text-xs">
            &copy; 2025 10 Day Kitchens LLC · LIC #10DAYDK757O5 · Licensed &amp; Insured
          </p>
          <p className="text-white/25 text-xs">Lacey, WA · Kitchen &amp; Bath Remodeling</p>
        </div>
      </div>
    </footer>
  );
}
