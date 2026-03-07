import { ShoppingBag, Store, Users } from "lucide-react";

const STEPS = [
  {
    icon: ShoppingBag,
    step: "01",
    title: "Browse & Buy",
    description:
      "Explore thousands of handcrafted and artisan products from verified Ethiopian sellers. Secure checkout with multiple payment options.",
    color: "bg-primary-100 text-primary-600",
    shadow: "shadow-primary-100",
    label: "For Buyers",
    labelColor: "bg-primary-50 text-primary-600",
  },
  {
    icon: Store,
    step: "02",
    title: "List & Sell",
    description:
      "Register as a seller, get verified by our admin team, and start listing your unique products to buyers across Ethiopia and beyond.",
    color: "bg-primary-100 text-primary-600",
    shadow: "shadow-primary-100",
    label: "For Sellers",
    labelColor: "bg-primary-50 text-primary-600",
  },
  {
    icon: Users,
    step: "03",
    title: "Manage & Earn",
    description:
      "Join as an agent, manage multiple sellers, help them list products and handle orders — and earn commission on every successful sale.",
    color: "primary-100 text-primary-600",
    shadow: "shadow-primary-100",
    label: "For Agents",
    labelColor: "bg-primary-50 text-primary-600",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            How YESUA Works
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Whether you&apos;re buying, selling, or managing — YESUA is built
            for everyone in the Ethiopian marketplace ecosystem.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                className="bg-white rounded-2xl p-8 shadow-sm ring-1 ring-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`h-14 w-14 rounded-2xl ${color} flex items-center justify-center shadow-md ${shadow}`}>
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                  <span className="text-5xl font-extrabold text-gray-100 select-none">
                    {step}
                  </span>
                </div>

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${labelColor}`}>
                  {label}
                </span>

                <h3 className="text-xl font-bold text-gray-900 mt-4 mb-3">
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
