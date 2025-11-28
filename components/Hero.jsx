export default function Hero() {
  return (
    <header className="bg-gradient-to-r from-emerald-50 to-white py-24">
      <div className="container flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            FitLife — Your Personal Fitness & Diet Coach
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Track workouts, log meals, and follow intelligent plans tailored for your goals. Stay consistent — get results.
          </p>

          <div className="mt-6 flex gap-3">
            <a href="#pricing" className="inline-block px-6 py-3 rounded-xl bg-primary text-white font-semibold shadow">
              Get Started
            </a>
            <a href="#contact" className="inline-block px-6 py-3 rounded-xl border border-slate-200 font-medium">
              Contact Sales
            </a>
          </div>

          <div className="mt-6 text-sm text-slate-500">Free 14-day trial • No credit card required</div>
        </div>

        <div className="flex-1">
          <div className="w-full h-64 md:h-80 rounded-2xl bg-slate-100 flex items-center justify-center">
            <div className="w-full h-full flex items-center justify-center">
             <img
                src="/assets/7547.jpg"
                 alt="FitLife App Dashboard"
                className="rounded-xl shadow-xl w-full h-full object-cover hover:scale-105 transition-transform duration-300"

              />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
