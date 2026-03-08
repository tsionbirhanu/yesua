import { ShoppingBag, Store, Users } from "lucide-react";

const STEPS = [
  {
    icon: ShoppingBag,
    step: "01",
    title: "Browse & Buy",
    description:
      "Explore thousands of handcrafted and artisan products from verified Ethiopian sellers. Secure checkout with multiple payment options.",
    color: "bg-blue-100 text-blue-600",
    shadow: "shadow-blue-100",
    label: "For Buyers",
    labelColor: "bg-blue-50 text-blue-600",
  },
  {
    icon: Store,
    step: "02",
    title: "List & Sell",
    description:
      "Register as a seller, get verified by our admin team, and start listing your unique products to buyers across Ethiopia and beyond.",
    color: "bg-emerald-100 text-emerald-600",
    shadow: "shadow-emerald-100",
    label: "For Sellers",
    labelColor: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Users,
    step: "03",
    title: "Manage & Earn",
    description:
      "Join as an agent, manage multiple sellers, help them list products and handle orders — and earn commission on every successful sale.",
    color: "bg-purple-100 text-purple-600",
    shadow: "shadow-purple-100",
    label: "For Agents",
    labelColor: "bg-purple-50 text-purple-600",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-[#f7f3ee] relative overflow-hidden">
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#d8b08a]/20 blur-3xl" />
      <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#5f230c]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16 relative z-10">
          <p className="text-[11px] uppercase tracking-[0.28em] font-semibold text-[#7a4b30] mb-4">
            Crafted Journey
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-[#0f1b34] mb-4 tracking-tight">
            How YESUA Works
          </h2>
          <p className="text-[#4a6079] text-sm md:text-base leading-relaxed">
            Whether you&apos;re buying, selling, or managing — YESUA is built
            for everyone in the Ethiopian marketplace ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {STEPS.map(
            ({
              icon: Icon,
              step,
              title,
              description,
              color,
              shadow,
              label,
              labelColor,
            }) => (
              <div
                key={step}
                className="group bg-white/95 backdrop-blur-sm rounded-3xl p-7 md:p-8 shadow-[0_8px_30px_rgba(14,31,53,0.08)] ring-1 ring-[#e7ddd3] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(14,31,53,0.16)] transition-all duration-300">
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`h-14 w-14 rounded-2xl ${color} flex items-center justify-center shadow-md ${shadow} group-hover:scale-105 transition-transform`}>
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                  <span className="text-4xl md:text-5xl font-black text-[#e7e1db] select-none leading-none">
                    {step}
                  </span>
                </div>

                <span
                  className={`text-[11px] font-semibold px-3 py-1 rounded-full ${labelColor}`}>
                  {label}
                </span>

                <h3 className="text-xl font-bold text-[#0f1b34] mt-4 mb-2">
                  {title}
                </h3>
                <p className="text-[#536b85] text-sm leading-relaxed">
                  {description}
                </p>

                <div className="mt-5 h-[2px] w-12 bg-[#d7c1ac] group-hover:w-20 transition-all duration-300" />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
