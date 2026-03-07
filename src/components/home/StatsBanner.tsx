const STATS = [
  { emoji: "🛍️", value: "10,000+", label: "Active Products" },
  { emoji: "👤", value: "500+", label: "Verified Sellers" },
  { emoji: "🤝", value: "50+", label: "Trusted Agents" },
  { emoji: "⭐", value: "4.8/5", label: "Average Rating" },
];

export default function StatsBanner() {
  return (
    <section className="bg-[#5f230c] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center text-white">
              <p className="text-3xl mb-1">{s.emoji}</p>
              <p className="text-3xl md:text-4xl font-extrabold text-amber-400">
                {s.value}
              </p>
              <p className="text-sm md:text-base text-white/70 mt-1 font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
