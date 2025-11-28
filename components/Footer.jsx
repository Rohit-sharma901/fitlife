export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <div className="font-bold">FitLife</div>
          <div className="text-sm text-slate-400">© {new Date().getFullYear()} FitLife Inc. All rights reserved.</div>
        </div>

        <nav className="flex gap-4 text-sm">
          <a href="#features" className="text-slate-300">Features</a>
          <a href="#pricing" className="text-slate-300">Pricing</a>
          <a href="#contact" className="text-slate-300">Contact</a>
        </nav>
      </div>
    </footer>
  )
}
