import Image from 'next/image'
import { MotionEffects } from './motion-effects'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Headphones,
  Plane,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { EnquiryForm } from './enquiry-form'
import { SiteHeader } from './site-header'

const holidays = [
  {
    name: 'Italian Lakeside',
    detail: 'Venice · Lake Garda',
    imagePosition: '0%',
    label: 'ITALY',
  },
  {
    name: 'A Moroccan interlude',
    detail: 'Marrakech',
    imagePosition: '50%',
    label: 'MOROCCO',
  },
  {
    name: 'Southeast Asia, slowly',
    detail: 'Bangkok · Singapore · Bali',
    imagePosition: '100%',
    label: 'MULTI-STOP',
  },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3">
      <span className="eyebrow-rule" aria-hidden="true" />
      {children}
    </p>
  )
}

function Hero() {
  return (
    <section className="hero relative isolate overflow-hidden" aria-labelledby="hero-title">
      <video
        className="hero-image hero-video absolute inset-0 size-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src="/video/herosection.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade absolute inset-0" />
      <div className="hero-inner relative mx-auto flex min-h-[650px] max-w-[1440px] flex-col justify-center px-6 pb-20 pt-24 md:min-h-[750px] md:px-12 lg:px-20">
        <div className="max-w-3xl">
          <Eyebrow>INDEPENDENT TRAVEL, CONSIDERED</Eyebrow>
          <h1 id="hero-title" className="hero-title mt-7 max-w-3xl text-balance font-serif text-5xl leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[92px]">
            A better way
            <br />
            to <em>get there.</em>
          </h1>
          <p className="mt-7 max-w-lg text-pretty text-base leading-relaxed text-white/85 md:text-lg">
            Thoughtful fares, far-reaching connections and a real person to help make the journey yours.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link className="button button-light" href="#enquiry">
              Plan your journey <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a className="hero-phone" href="tel:+442038187475">Or speak with our team · 020 3818 7475</a>
          </div>
        </div>
        <a className="hero-scroll" href="#introduction" aria-label="Scroll to discover Bird Travel">
          <span>SCROLL TO DISCOVER</span><ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

function TrustBar() {
  const items = [
    { icon: Plane, title: '500+ airlines', sub: 'Global connections' },
    { icon: ShieldCheck, title: 'ATOL protected', sub: 'ATOL number 12132' },
    { icon: Headphones, title: 'Personal assistance', sub: 'Speak to our team' },
  ]

  return (
    <section className="trust-bar" aria-label="Bird Travel credentials">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 divide-y divide-white/15 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-12">
        {items.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="trust-item flex items-center gap-4 py-5 md:justify-center md:py-7">
            <Icon className="text-[var(--sand)]" size={21} strokeWidth={1.5} aria-hidden="true" />
            <div><p className="text-sm font-medium text-white">{title}</p><p className="mt-1 text-xs text-white/60">{sub}</p></div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Introduction() {
  return (
    <section id="introduction" className="section-pad bg-background">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 md:grid-cols-[0.8fr_1.2fr] md:items-stretch md:gap-20 md:px-12">

        {/* Left Image */}
        <div className="flex flex-col">
          <div className="flex-1 overflow-hidden rounded-sm">
            <img
              src="/images/introduction-travel.jpg"
              alt="London travel experience"
              className="h-full min-h-[420px] w-full object-cover object-left"
            />
          </div>

          <p className="intro-index mt-5">
            LONDON · WORLDWIDE
          </p>
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center">
          <h2 className="section-title text-balance font-serif">
            Good travel begins <em>before</em> you leave.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            From a well-priced seat to a thoughtfully assembled escape, Bird
            Travel helps you find a route that feels right. Choose from
            discounted economy and business-class fares across more than 500
            global airlines, or ask our team about selected holiday packages.
          </p>

          <a className="text-link mt-7 inline-flex" href="#enquiry">
            Tell us where you&apos;d like to go
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>

      </div>
    </section>
  )
}

function Holidays() {
  return (
    <section id="holidays" className="section-pad holiday-section">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="section-heading flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><Eyebrow>A FEW PLACES TO BEGIN</Eyebrow><h2 className="section-title mt-5 font-serif">Somewhere <em>elsewhere.</em></h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">A small selection of destinations featured by Bird Travel. Ask our team about current availability and package details.</p>
        </div>
        <div className="holiday-grid mt-10 grid gap-5 md:grid-cols-3">
          {holidays.map((holiday, index) => (
            <a href="#enquiry" key={holiday.name} className={`holiday-card holiday-card-${index + 1} group relative isolate overflow-hidden`} aria-label={`Ask about ${holiday.name} in ${holiday.detail}`}>
              <div className="triptych-photo" style={{ backgroundPosition: `${holiday.imagePosition} center` }} role="img" aria-label={`${holiday.detail} travel photography`} />
              <div className="holiday-overlay absolute inset-0" />
              <div className="holiday-card-content absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-7">
                <div><p className="holiday-label">{holiday.label}</p><h3 className="mt-2 font-serif text-2xl text-white md:text-3xl">{holiday.name}</h3><p className="mt-1 text-sm text-white/75">{holiday.detail}</p></div>
                <span className="holiday-arrow grid size-10 shrink-0 place-items-center rounded-full border border-white/50 text-white transition group-hover:bg-white group-hover:text-[var(--navy)]"><ArrowUpRight size={17} aria-hidden="true" /></span>
              </div>
            </a>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Package names are examples from Bird Travel&apos;s website. Dates, inclusions and prices may change; confirm details directly with Bird Travel.</p>
      </div>
    </section>
  )
}

function BusinessClass() {
  return (
    <section id="business-class" className="business-section">
      <div className="mx-auto grid max-w-[1240px] md:grid-cols-2">
        <div className="business-photo relative min-h-[360px] md:min-h-[570px]">
          <Image src="/images/business-class.png" alt="A calm business-class cabin at sunrise above the clouds" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          <span className="photo-note">THE QUIETER PART OF TRAVEL</span>
        </div>
        <div className="business-copy flex flex-col justify-center px-6 py-14 md:px-12 lg:px-20">
          <Eyebrow>ARRIVE A LITTLE DIFFERENT</Eyebrow>
          <h2 className="section-title mt-6 font-serif">Make room for <em>the journey.</em></h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">Explore discounted business-class fares with access to a wide choice of global airlines. Our team can help you compare routes and discuss the options available for your trip.</p>
          <ul className="mt-8 flex flex-col gap-4 text-sm text-white/85">
            {['Economy and business-class fares', 'More than 500 global airlines', 'Personal help from enquiry to booking'].map((item) => <li key={item} className="flex items-center gap-3"><Check size={16} className="text-[var(--sand)]" aria-hidden="true" />{item}</li>)}
          </ul>
          <Link href="#enquiry" className="button button-outline-light mt-9 w-fit">Ask about business class <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}

function Reasons() {
  const reasons = [
    { icon: Sparkles, title: 'Fares worth asking about', text: 'Discounted economy and business-class fares, with options across more than 500 global airlines.' },
    { icon: Headphones, title: 'A person, not just a search bar', text: 'Talk through your plans with Bird Travel by phone or email before you make a decision.' },
    { icon: BadgeCheck, title: 'Protection with the right details', text: 'Bird Travel states it holds ATOL number 12132. ATOL protection applies to eligible flight-inclusive package bookings; check your documents.' },
  ]

  return (
    <section id="about" className="section-pad bg-background">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="max-w-2xl"><Eyebrow>TRAVEL, WITH A HUMAN TOUCH</Eyebrow><h2 className="section-title mt-5 font-serif">The details matter. <em>So do you.</em></h2></div>
        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-12">
          {reasons.map(({ icon: Icon, title, text }) => <article key={title} className="reason-item border-t border-border pt-6"><Icon size={21} strokeWidth={1.5} className="text-[var(--navy)]" aria-hidden="true" /><h3 className="mt-5 text-lg font-medium">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></article>)}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="review-section section-pad">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-6 md:grid-cols-[0.7fr_1.3fr] md:items-center md:px-12">
        <div><Eyebrow>TRUST, WITHOUT THE GUESSWORK</Eyebrow><h2 className="section-title mt-5 font-serif">Good advice travels <em>far.</em></h2></div>
        <div className="review-note flex gap-5"><ShieldCheck className="mt-1 shrink-0 text-[var(--navy)]" size={24} strokeWidth={1.5} aria-hidden="true" /><div><h3 className="text-base font-medium">Reviews are being verified.</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">No customer testimonials are shown in this unofficial redesign concept because review wording and sources have not been independently confirmed here. Speak with Bird Travel directly to learn more about its service.</p></div></div>
      </div>
    </section>
  )
}

function EnquirySection() {
  return (
    <section id="enquiry" className="enquiry-section section-pad">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 md:grid-cols-[0.85fr_1.15fr] md:gap-20 md:px-12">
        <div className="enquiry-intro">
          <Eyebrow>LET&apos;S TALK TRAVEL</Eyebrow>
          <h2 className="section-title mt-5 font-serif">Where would you <em>like to go?</em></h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">Share a few details and your email app will open a draft addressed to Bird Travel. No booking is made and your details aren&apos;t stored by this concept.</p>
          <div className="mt-8 flex flex-col gap-3 text-sm"><a className="text-link" href="tel:+442038187475">020 3818 7475 <ArrowUpRight size={14} aria-hidden="true" /></a><a className="text-link" href="mailto:sales@birdtravel.co.uk">sales@birdtravel.co.uk <ArrowUpRight size={14} aria-hidden="true" /></a><p className="mt-2 text-xs leading-relaxed text-muted-foreground">124 City Road, London EC1V 2NX</p></div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-12">
        <div className="flex flex-col gap-8 border-b border-white/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div><Link href="#top" className="brand brand-footer" aria-label="Bird Travel home"><img className="brand-logo brand-logo-footer" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20design%20%2816%29-eFNriiSkz2gep2lff5YzXra5wEOqpm.png" alt="" /></Link><p className="mt-3 text-xs text-white/60">A more personal way to travel.</p></div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/75"><a href="#holidays">Selected holidays</a><a href="#business-class">Business class</a><a href="#about">Why Bird Travel</a><a href="#enquiry">Make an enquiry</a></nav>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[11px] leading-relaxed text-white/55 md:flex-row md:items-start md:justify-between">
          <p>Bird Travel states ATOL number 12132. ATOL protection applies to eligible flight-inclusive package bookings. Always check your ATOL Certificate and booking terms.</p>
          <p className="shrink-0">Independent, unofficial redesign concept · Not affiliated with Bird Travel</p>
        </div>
        <p className="mt-4 text-[11px] text-white/45">© {new Date().getFullYear()} · Concept design for Bird Travel</p>
      </div>
    </footer>
  )
}

export function BirdTravelHomepage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top"><SiteHeader /></div>
      <MotionEffects />
      <Hero />
      <TrustBar />
      <main id="main">
        <Introduction />
        <Holidays />
        <BusinessClass />
        <Reasons />
        <Reviews />
        <EnquirySection />
      </main>
      <Footer />
    </>
  )
}
