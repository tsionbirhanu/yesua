import Link from "next/link";
import { Button } from "@/components/ui/button";

const perks = [
  { label: "Grow your business" },
  { label: "Support local artisans" },
  { label: "Efficient routing" },
];

const DeliveryPartner = () => {
  return (
    <section className="bg-[#FFF4E6] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text side */}
          <div className="flex-1">
            <p className="text-xs uppercase tracking-widest text-gray-400 font-medium mb-3">
              Partner with us
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A3C34] font-serif mb-4">
              Become a Delivery Partner
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm">
              Join our mission to empower women creators. Help us bridge the gap between traditional crafts and happy customers by providing reliable delivery services.
            </p>

            <div className="flex flex-wrap gap-4 mb-7">
              {perks.map((p) => (
                <div key={p.label} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#5D2A12]/10 flex items-center justify-center">
                    <svg className="w-3 h-3 text-[#5D2A12]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-600 font-medium">{p.label}</span>
                </div>
              ))}
            </div>

            <Link href="/register?role=agent">
              <Button className="bg-[#5D2A12] hover:bg-[#4A210E] text-white rounded-full px-6 h-10 text-sm font-medium">
                Register as Partner
              </Button>
            </Link>
          </div>

          {/* Illustration side */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64">
              <div className="w-full h-full rounded-full bg-[#F4A44A]/20 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-[#F4A44A]/20 flex items-center justify-center">
                  <svg className="w-24 h-24 text-[#5D2A12]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute bottom-4 right-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#5D2A12] flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-700">Package Ready</p>
                  <p className="text-[9px] text-gray-400">Awaiting pickup</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryPartner;