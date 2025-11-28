import Head from 'next/head'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>FitLife — Smart Fitness & Diet Tracking</title>
        <meta name="description" content="FitLife helps you track workouts, meals, and progress with smart plans." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-white">
        <Hero />

        <section className="py-20 bg-white">
          <div className="container">
            <Features />
          </div>
        </section>

        <section className="py-20 bg-slate-50">
          <div className="container">
            <Testimonials />
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container">
            <Pricing />
          </div>
        </section>

        <section className="py-20 bg-slate-50">
          <div className="container">
            <Contact />
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
