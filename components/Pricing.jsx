export default function Pricing() {
  return (
    <div id="pricing">
      <h2 className="text-3xl font-bold text-slate-900">Pricing</h2>
      <p className="mt-2 text-slate-600">Simple, transparent pricing. Cancel anytime.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="p-6 rounded-2xl border bg-white text-center">
          <div className="text-sm font-medium text-slate-500">Starter</div>
          <div className="mt-2 text-3xl font-extrabold">Free</div>
          <div className="mt-4 text-slate-600">Basic tracking, limited plans</div>
          <button className="mt-6 w-full py-2 rounded-lg border">Get Started</button>
        </div>

        <div className="p-6 rounded-2xl border bg-gradient-to-br from-white to-slate-50 shadow-lg text-center transform scale-100">
          <div className="text-sm font-medium text-slate-500">Pro</div>
          <div className="mt-2 text-3xl font-extrabold">₹499 / mo</div>
          <div className="mt-4 text-slate-600">Personalized meal plans & advanced analytics</div>
          <button className="mt-6 w-full py-2 rounded-lg bg-primary text-white font-semibold">Start Free Trial</button>
        </div>

        <div className="p-6 rounded-2xl border bg-white text-center">
          <div className="text-sm font-medium text-slate-500">Team</div>
          <div className="mt-2 text-3xl font-extrabold">Contact</div>
          <div className="mt-4 text-slate-600">Enterprise features and priority support</div>
          <a href="#contact" className="mt-6 inline-block py-2 px-4 rounded-lg border">Contact Sales</a>
        </div>
      </div>
    </div>
  )
}
