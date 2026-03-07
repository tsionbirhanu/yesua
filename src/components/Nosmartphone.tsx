const options = [
  {
    icon: (
      <svg className="w-6 h-6 text-[#F4A44A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Visit Our Center",
    description: "Bring photos or video of your work to our office.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#F4A44A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Meet an Agent",
    description: "Our dedicated agent will help you create a seller account and list your products.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#F4A44A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    title: "Get Notified",
    description: "We'll send you a direct notification whenever a customer makes a request.",
  },
];

const NoSmartphone = () => {
  return (
    <section className="bg-[#5D2A12] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white font-serif mb-3">
            No Smartphone? No Problem
          </h2>
          <p className="text-white/70 text-sm max-w-md mx-auto">
            We are committed to ensuring every talented artisan has a place in our market regardless of their access to technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {options.map((opt) => (
            <div key={opt.title} className="bg-white/10 rounded-2xl p-7 flex flex-col items-center text-center border border-white/10">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                {opt.icon}
              </div>
              <h3 className="font-bold text-white text-sm mb-2">{opt.title}</h3>
              <p className="text-white/60 text-xs leading-relaxed">{opt.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NoSmartphone;