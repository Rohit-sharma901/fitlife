const data = [
  { name: 'Asha', role: 'Product Manager', quote: 'FitLife helped me lose 8kg in 3 months with a plan that fits my schedule.' },
  { name: 'Rahul', role: 'Student', quote: 'Simple to use and the meal suggestions actually work for my picky diet.' },
  { name: 'Priya', role: 'Designer', quote: 'Love the progress graphs — they kept me motivated!' },
]

export default function Testimonials() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-900">What our users say</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {data.map((t) => (
          <blockquote key={t.name} className="p-6 rounded-2xl bg-white border shadow-sm">
            <p className="text-slate-700">“{t.quote}”</p>
            <footer className="mt-4 text-sm text-slate-500">— {t.name}, {t.role}</footer>
          </blockquote>
        ))}
      </div>
    </div>
  )
}
