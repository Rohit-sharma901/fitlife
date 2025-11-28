export default function Contact() {
  return (
    <div id="contact">
      <h2 className="text-3xl font-bold text-slate-900">Contact Sales</h2>
      <p className="mt-2 text-slate-600">Want a demo or custom plan? Drop a message and we'll reach out.</p>

      <form className="mt-6 grid gap-4 md:grid-cols-2">
        <input className="p-3 rounded-lg border" placeholder="Full name" />
        <input className="p-3 rounded-lg border" placeholder="Email" />
        <input className="p-3 rounded-lg border md:col-span-2" placeholder="Company (optional)" />
        <textarea className="p-3 rounded-lg border md:col-span-2" rows={4} placeholder="Tell us what you need..."></textarea>
        <div className="md:col-span-2">
          <button type="button" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold">Send Message</button>
        </div>
      </form>

      <div className="mt-8 text-sm text-slate-500">
        Or email us at <a href="mailto:sales@fitlife.example" className="text-primary">sales@fitlife.example</a>
      </div>
    </div>
  )
}
