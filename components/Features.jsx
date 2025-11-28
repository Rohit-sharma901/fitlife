const items = [
  {
    title: 'Intelligent Meal Plans',
    desc: 'AI-powered meal plans that match your calorie target and food preferences.',
  },
  {
    title: 'Workout Tracker',
    desc: 'Log workouts quickly, track progress, and get auto-adjusted routines.',
  },
  {
    title: 'Progress Insights',
    desc: 'Visualize trends for weight, strength and nutrition over time.',
  },
]

export default function Features() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-900">Features</h2>
      <p className="mt-2 text-slate-600">Everything you need to build healthy habits and stay on track.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-xl font-semibold text-slate-900">{it.title}</div>
            <p className="mt-2 text-slate-600">{it.desc}</p>
            <div className="mt-4 text-primary font-medium">Learn more →</div>
          </div>
        ))}
      </div>
    </div>
  )
}
