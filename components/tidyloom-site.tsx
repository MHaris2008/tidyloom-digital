'use client'

import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Check, Menu, Workflow, X, Code2, Sparkles } from 'lucide-react'
import { useState } from 'react'

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Website design & development',
    description: 'A thoughtful, responsive website that gives your business a clear and confident online presence.',
    detail: 'Designed around your business and the people you want to reach.',
  },
  {
    number: '02',
    icon: BarChart3,
    title: 'Data analysis & reporting',
    description: 'Make sense of the numbers behind your business with organised data and clear reporting.',
    detail: 'Turn scattered information into useful, understandable insight.',
  },
  {
    number: '03',
    icon: Workflow,
    title: 'Business automation',
    description: 'Reduce repetitive manual work with practical digital solutions that simplify everyday tasks.',
    detail: 'Make more room for the work that needs your attention.',
  },
]

const steps = [
  { title: 'Start with a conversation', text: 'We learn about your business, what is getting in the way, and what a useful outcome looks like.' },
  { title: 'Shape the right solution', text: 'Together, we define a clear scope and a practical direction for the work.' },
  { title: 'Build, refine, hand over', text: 'We create the solution, refine it with your input, and make sure you can use it with confidence.' },
]

export function TidyloomSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent('New Tidyloom Digital Enquiry')
    const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\nSelected service: ${form.get('service')}\n\nMessage:\n${form.get('message')}`)
    window.location.href = `mailto:TidyloomDigital@outlook.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Tidyloom Digital Services home">
          <span className="loom-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>Tidyloom<span className="wordmark-light"> Digital</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />Digital support for small business</p>
          <h1>Make the digital<br />side of business <em>work better.</em></h1>
          <p className="hero-intro">Thoughtful websites, clearer data and practical automation—so you can spend less time wrestling with the details.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#contact">Tell us what you need <ArrowRight size={17} /></a>
            <a className="text-link" href="#services">Explore our services <ArrowDown size={15} /></a>
          </div>
          <div className="hero-note"><span className="note-line" />Clear thinking. Useful digital work.</div>
        </div>
        <div className="hero-visual">
          <div className="image-frame"><Image src="/tidyloom-workspace.png" alt="A calm creative workspace with a laptop displaying a business dashboard" fill priority sizes="(max-width: 800px) 100vw, 48vw" /></div>
          <div className="visual-caption"><span>GOOD WORK, MADE SIMPLER</span><span>01 — 03</span></div>
          <div className="floating-note"><span className="floating-symbol"><Sparkles size={20} strokeWidth={1.5} aria-hidden="true" /></span><span>Clarity in every<br />digital detail.</span></div>
        </div>
        <div className="hero-index" aria-hidden="true">T / D&nbsp;&nbsp; 2025</div>
      </section>

      <section className="intro-section section-wrap" id="about">
        <div className="section-label"><span>01</span><span>ABOUT TIDYLOOM</span></div>
        <div className="intro-body">
          <h2>Good digital work should feel <em>clear, considered,</em> and made for you.</h2>
          <div className="intro-text"><p>Tidyloom Digital Services helps small businesses make better use of the digital tools around them. We bring care and clarity to your website, your data, and the everyday processes that keep your business moving.</p><p>No unnecessary complexity. Just useful solutions, shaped around the way you work.</p></div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-wrap">
          <div className="services-heading"><div><div className="section-label"><span>02</span><span>WHAT WE DO</span></div><h2>Digital, made <em>practical.</em></h2></div><p>Three ways to make your online presence and day-to-day work feel more joined up.</p></div>
          <div className="service-grid">{services.map(({ number, icon: Icon, title, description, detail }) => <article className="service-card" key={number}><div className="card-top"><span className="card-number">{number} / 03</span><span className="service-icon"><Icon size={21} strokeWidth={1.5} /></span></div><h3>{title}</h3><p>{description}</p><div className="card-detail"><Check size={15} /><span>{detail}</span></div><a href="#contact" className="card-link" aria-label={`Enquire about ${title}`}><ArrowUpRight size={18} /></a></article>)}</div>
        </div>
      </section>

      <section className="difference-section section-wrap">
        <div className="difference-title"><div className="section-label"><span>03</span><span>WHY TIDYLOOM</span></div><h2>Small details.<br /><em>Meaningful difference.</em></h2></div>
        <div className="difference-list">
          <article><span className="list-mark">A</span><div><h3>Built around your business</h3><p>Your needs shape the solution—not the other way around.</p></div></article>
          <article><span className="list-mark">B</span><div><h3>Clear from the start</h3><p>Plain-language conversations and a considered approach at every step.</p></div></article>
          <article><span className="list-mark">C</span><div><h3>Useful beyond launch</h3><p>Practical work designed to make sense in your everyday business.</p></div></article>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-wrap"><div className="process-head"><div className="section-label"><span>04</span><span>HOW WE WORK</span></div><h2>A considered process,<br /><em>without the fuss.</em></h2></div><div className="process-grid">{steps.map((step, index) => <article className="process-step" key={step.title}><span className="process-index">{String(index + 1).padStart(2, '0')}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div>
      </section>

      <section className="contact-section" id="contact"><div className="contact-wrap"><div className="contact-copy"><div className="section-label"><span>05</span><span>GET IN TOUCH</span></div><h2>Let&apos;s make things<br /><em>work a little better.</em></h2><p>Tell us a little about your business and what you&apos;re looking to improve. We&apos;ll take it from there.</p><a className="contact-email" href="mailto:TidyloomDigital@outlook.com">TidyloomDigital@outlook.com</a><div className="contact-aside"><span className="aside-mark">↗</span><span>A good place to start is simply<br />with what&apos;s on your mind.</span></div></div><div className="enquiry-wrap"><form className="enquiry-form" onSubmit={submitEnquiry}><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required placeholder="How should we address you?" /><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /><label htmlFor="service">Service you&apos;re interested in</label><select id="service" name="service" defaultValue="" required><option value="" disabled>Select a service</option><option value="Website design & development">Website design &amp; development</option><option value="Data analysis & reporting">Data analysis &amp; reporting</option><option value="Business automation">Business automation</option></select><label htmlFor="message">What would you like help with?</label><textarea id="message" name="message" rows={4} required placeholder="A few details about your project or challenge..." /><button className="button button-light submit-button" type="submit">Prepare your enquiry <ArrowRight size={17} /></button><p className="form-note" role="status">{submitted ? 'A draft addressed to TidyloomDigital@outlook.com is ready for you to review and send.' : 'Your email app will prepare a draft for you to review and send.'}</p></form><p className="form-note privacy-note">This form prepares an email draft for you to review and send. Your information is not stored on this website.</p></div></div></section>

      <footer className="site-footer"><a className="wordmark footer-wordmark" href="#home"><span className="loom-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>Tidyloom<span className="wordmark-light"> Digital</span></span></a><a className="footer-note footer-email" href="mailto:TidyloomDigital@outlook.com">TidyloomDigital@outlook.com</a><a className="back-top" href="#home">Back to top <ArrowUpRight size={15} /></a><span className="copyright">© {new Date().getFullYear()} Tidyloom Digital Services</span></footer>
    </main>
  )
}
