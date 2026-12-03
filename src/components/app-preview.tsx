"use client";

import Image from "next/image";

export default function AppPreview() {
  return (
    <section id="how-it-works" className="px-6 py-20 md:py-32 bg-organic-cream">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-organic-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-organic-slate-600 max-w-2xl mx-auto">
            Simple steps to get fresh organic produce at your doorstep.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center text-center">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-organic-green-800 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {step}
              </div>
              <div className="relative w-48 h-64 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <Image
                  src={`https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=500&fit=crop`}
                  alt={
                    step === 1
                      ? "Mathira Organic Farming app — Browse certified organic products"
                      : step === 2
                        ? "Mathira Organic Farming app — Place your organic order"
                        : "Mathira Organic Farming app — Morning doorstep delivery"
                  }
                  width={400}
                  height={500}
                  priority
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>
              <h3 className="text-lg font-bold text-organic-slate-900">
                {step === 1 ? "Browse Products" : step === 2 ? "Place Order" : "Get Delivery"}
              </h3>
              <p className="text-organic-slate-600 text-sm max-w-xs mx-auto leading-relaxed">
                {step === 1
                  ? "Explore organic vegetables, fruits, dairy & more"
                  : step === 2
                    ? "Add to cart & checkout securely"
                    : "Fresh delivery to your doorstep"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}