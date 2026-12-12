import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, MapPin, Phone, Mail, Camera, BriefcaseBusiness, Users, ChevronDown, Check, Star, Search } from 'lucide-react'
import { divisions, businesses, stats, values, blogPosts, testimonials, jobs, pageDetails, imageUrl } from './data/site'

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } } }
const stagger = { hidden: {}, visible: { transition: { staggerChildren: .12 } } }

function Reveal({ children, className = '' }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .14 }} transition={reduced ? { duration: 0 } : undefined}>{children}</motion.div>
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileGroup, setMobileGroup] = useState('')
  const [hovered, setHovered] = useState('')
  const [sent, setSent] = useState(false);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

  const location = useLocation()
  useEffect(() => { setMenuOpen(false); setHovered('') }, [location.pathname])
  useEffect(() => {
    let previous = window.scrollY
    const onScroll = () => { const current = window.scrollY; setScrolled(current > 36); setVisible(current < 80 || current < previous || menuOpen); previous = current }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])
  const groups = [
    { label: 'Construction', to: '/construction', children: [{ name: 'BricknBar', to: '/construction/bricknbar' }, { name: 'BricknBath', to: '/construction/bricknbath' }] },
    { label: 'Real Estate', to: '/real-estate', children: [{ name: 'Margam Nirman', to: '/real-estate/margam-nirman' }, { name: 'Sai Annex', to: '/real-estate/sai-annex' }] },
  ]
  const simple = [{ label: 'Education', to: '/education' }, { label: 'Agriculture', to: '/agriculture' }, { label: 'About', to: '/about' }, { label: 'Insights', to: '/blog' }, { label: 'Careers', to: '/career' }]

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  const form = e.currentTarget;
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // Read response as text first
    const responseText = await response.text();

    let result = {};

    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch {
      throw new Error(
        `Server returned an invalid response. Status: ${response.status}`
      );
    }

    if (!response.ok) {
      throw new Error(result.error || 'Email could not be sent.');
    }

    setSent(true);
    form.reset();

  } catch (err) {
    console.error('Contact form error:', err);
    setError(err.message || 'Something went wrong.');
  } finally {
    setLoading(false);
  }
};


  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${visible ? '' : 'is-hidden'}`} onMouseLeave={() => setHovered('')}>
    <div className="header-inner"><Link className="brand" to="/" aria-label="Margam Group home"><img src="/margam_logo.png" alt="Margam Group"  className="h-12 w-auto max-w-[220px] object-contain sm:h-14 sm:max-w-[260px]"/></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <NavLink to="/" end className="nav-link">Home</NavLink>
        {groups.map((group) => <button key={group.label} className={`nav-link nav-trigger ${hovered === group.label ? 'active' : ''}`} onMouseEnter={() => setHovered(group.label)} onFocus={() => setHovered(group.label)} onClick={() => setHovered(hovered === group.label ? '' : group.label)} aria-expanded={hovered === group.label}>{group.label}<ChevronDown size={13}/></button>)}
        {simple.map((item) => <NavLink className="nav-link" to={item.to} key={item.to}>{item.label}</NavLink>)}
        <Link className="nav-contact" to="/contact">Let&apos;s talk <ArrowUpRight size={15}/></Link>
      </nav>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </div>
    <AnimatePresence>{hovered && <motion.div className="mega-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }} onMouseEnter={() => setHovered(hovered)}><div className="mega-kicker">Explore {hovered}</div><div className="mega-links"><Link to={groups.find(g => g.label === hovered)?.to} className="mega-parent">{hovered}<ArrowUpRight size={16}/></Link>{groups.find(g => g.label === hovered)?.children.map(link => <Link key={link.to} to={link.to}>{link.name}<ArrowRight size={15}/></Link>)}</div><p>Good work begins with a better way to get there.</p></motion.div>}</AnimatePresence>
    <AnimatePresence>{menuOpen && <motion.nav className="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 240 }} aria-label="Mobile navigation">
      <NavLink to="/" end>Home</NavLink>
      {groups.map(g => <div className="mobile-group" key={g.label}><button onClick={() => setMobileGroup(mobileGroup === g.label ? '' : g.label)} aria-expanded={mobileGroup === g.label}>{g.label}<ChevronDown size={17}/></button><AnimatePresence>{mobileGroup === g.label && <motion.div className="mobile-submenu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{g.children.map(c => <Link key={c.to} to={c.to}>{c.name}<ArrowUpRight size={14}/></Link>)}</motion.div>}</AnimatePresence></div>)}
      {simple.map(i => <NavLink key={i.to} to={i.to}>{i.label}</NavLink>)}<Link to="/testimonials">Testimonials</Link><Link className="mobile-contact" to="/contact">Talk to our team <ArrowUpRight size={16}/></Link>
    </motion.nav>}</AnimatePresence>
  </header>
}

function SectionHeading({ eyebrow, title, text, light = false }) { return <div className={`section-heading ${light ? 'light' : ''}`}><span className="eyebrow"><i></i>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div> }
function Trail({ children, className = '' }) { return <div className={`trail ${className}`}><span className="trail-line"></span>{children}</div> }
function Image({ photo, alt = '', className = '', width = 1100 }) { return <img className={className} src={imageUrl(photo, width)} alt={alt} loading="lazy" /> }
function ArrowLink({ children, to = '/contact', light = false }) { return <Link className={`arrow-link ${light ? 'on-dark' : ''}`} to={to}>{children}<span><ArrowUpRight size={16}/></span></Link> }
function DivisionCard({ item }) { return <Link to={`/${item.slug}`} className="division-card"><Image photo={item.image} alt={`${item.name} at Margam Group`} /><span className="card-wash"></span><div className="division-card-content"><span className="division-index">{item.number} <i>{item.icon}</i></span><h3>{item.name}</h3><p>{item.summary}</p><span className="card-arrow"><ArrowUpRight size={18}/></span></div></Link> }
function BusinessCard({ item, index = 0 }) { return <motion.article className={`business-card business-${index % 3}`} variants={fadeUp}><Link to={item.link} className="business-image"><Image photo={item.image} alt={item.name} /><span className="image-tag">{item.tag}</span></Link><div className="business-meta"><span>{item.category}</span><ArrowUpRight size={15}/></div><h3><Link to={item.link}>{item.name}</Link></h3><p>{item.summary}</p></motion.article> }
function Counter({ value, suffix }) { const [count, setCount] = useState(0); useEffect(() => { let start; let frame; const run = (time) => { if (!start) start = time; const progress = Math.min((time - start) / 1400, 1); setCount(Math.floor(progress * value)); if (progress < 1) frame = requestAnimationFrame(run) }; frame = requestAnimationFrame(run); return () => cancelAnimationFrame(frame) }, [value]); return <>{count}{suffix}</> }
function Stats() { return <section className="stats-section"><div className="stats-wrap">{stats.map((s, i) => <Reveal key={s.label} className="stat-cell"><span className="stat-number"><Counter value={s.value} suffix={s.suffix}/></span><span className="stat-label">{s.label}</span><i className="stat-dot" style={{ '--delay': `${i * .13}s` }}></i></Reveal>)}</div></section> }
function TestimonialSlider({ compact = false }) { const [active, setActive] = useState(0); const item = testimonials[active]; return <div className={`testimonial-feature ${compact ? 'compact' : ''}`}><div className="quote-symbol">“</div><div className="stars" aria-label={`${item.rating} out of 5 stars`}>{Array.from({ length: item.rating }).map((_, i) => <Star key={i} size={14} fill="currentColor"/>)}</div><blockquote>{item.quote}</blockquote><div className="quote-person"><span className="avatar-initial">{item.name.split(' ').map(n => n[0]).join('')}</span><div><strong>{item.name}</strong><span>{item.location} · {item.division}</span></div></div><div className="quote-controls"><span>0{active + 1} <i>/</i> 0{testimonials.length}</span><button aria-label="Previous review" onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}>←</button><button aria-label="Next review" onClick={() => setActive((active + 1) % testimonials.length)}>→</button></div></div> }
function BlogCard({ post }) { return <article className="blog-card"><Link to={`/blog/${post.slug}`} className="blog-image"><Image photo={post.image} alt=""/><span><ArrowUpRight size={17}/></span></Link><div className="blog-meta"><span>{post.category}</span><time>{post.date}</time></div><h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p><Link className="text-link" to={`/blog/${post.slug}`}>Read story <ArrowRight size={15}/></Link></article> }
function CTA
({ title = 'A better future is built together.', text = 'Tell us what you have in mind. We will help you find the right place to start.', button = 'Start a conversation' }) { return <section className="cta-section"><div className="cta-inner"><div><span className="eyebrow"><i></i> The next step</span><h2>{title}</h2><p>{text}</p></div><Link to="/contact" className="button button-amber">{button}<ArrowUpRight size={16}/></Link></div></section> }
function Footer() {
   return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"> <Link className="brand brand-light" to="/">
    <img
      src="/margam_logo.png"
      alt="Margam Group - The Way"
      className="h-12 w-auto max-w-[220px] object-contain sm:h-14 sm:max-w-[260px]"
    />
  </Link>
   <p>Building what matters, with people at the heart of every step.</p><div className="socials"><a href="https://www.instagram.com/margamgroup/" aria-label="Instagram"><Camera size={17}/></a><a href="https://in.linkedin.com/company/margamgroup" aria-label="LinkedIn"><BriefcaseBusiness size={17}/></a><a href="https://www.facebook.com/margamgroup/" aria-label="Facebook"><Users size={17}/></a></div></div><div className="footer-col"><h4>Explore</h4><Link to="/about">Our story</Link><Link to="/blog">Ideas & insights</Link><Link to="/career">Careers</Link><Link to="/testimonials">Testimonials</Link></div><div className="footer-col"><h4>Our divisions</h4>{divisions.map(d => <Link key={d.slug} to={`/${d.slug}`}>{d.name}</Link>)}</div><div className="footer-col footer-contact"><h4>Say hello</h4><span><MapPin size={15}/> Bhubaneswar, Odisha, India</span><a href="tel:+916742355600"><Phone size={15}/> +91 7749950999</a><a href="mailto:margamgroup2025@gmail.com "><Mail size={15}/> margamgroup2025gmail.com</a><form className="newsletter" onSubmit={e => { e.preventDefault(); e.currentTarget.reset(); alert('Thank you for subscribing.') }}><label htmlFor="newsletter-email">A thoughtful note, occasionally.</label><div><input id="newsletter-email" type="email" placeholder="Your email address" required/><button aria-label="Subscribe"><ArrowRight size={16}/></button></div></form></div></div><div className="footer-bottom"><span>© 2025 Margam Group. All rights reserved.</span><div><Link to="/contact">Privacy</Link><Link to="/contact">Terms</Link><span>Made for a better tomorrow.</span></div></div></footer> }
function WhatsApp() { return <a className="whatsapp" href="https://wa.me/917749950999" target="_blank" rel="noreferrer" aria-label="Chat with Margam Group on WhatsApp"><span>Let&apos;s chat</span><i>W</i></a> }
function Layout({ children }) { return <><Header/><AnimatePresence mode="wait"><motion.main key={useLocation().pathname} className="page-transition" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .24 }}>{children}</motion.main></AnimatePresence><Footer/><WhatsApp/></> }

function Home() {
  const [slide, setSlide] = useState(0)
  const heroImages = ['photo-1600607687939-ce8a6c25118c', 'photo-1504307651254-35680f356dfd', 'photo-1523050854058-8df90110c9f1']
  useEffect(() => { const timer = setInterval(() => setSlide(s => (s + 1) % heroImages.length), 6500); return () => clearInterval(timer) }, [])
  return <>
    <section className="hero"><AnimatePresence mode="wait"><motion.div className="hero-background" key={slide} style={{ backgroundImage: `url(${imageUrl(heroImages[slide], 1900)})` }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}/></AnimatePresence><div className="hero-scrim"></div><div className="hero-route"><span></span><span></span><span></span></div><div className="hero-content"><motion.span className="hero-kicker" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>ROOTED IN ODISHA · REACHING FOR MORE</motion.span><motion.h1 key={`title-${slide}`} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .09 } } }}>{['Building', 'what', 'matters.'].map((word, i) => <motion.span key={i} variants={{ hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22, 1, .36, 1] } } }}>{word}</motion.span>)}</motion.h1><motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }}>One group. Four industries. A shared belief in moving life forward.</motion.p><motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8 }}><Link to="/about" className="button button-amber">Discover Margam <ArrowUpRight size={16}/></Link><Link to="/contact" className="button button-outline">Talk to our team <ArrowRight size={16}/></Link></motion.div></div><div className="hero-bottom"><span>01 — 03 &nbsp; / &nbsp; BHUBANESWAR, ODISHA</span><div className="hero-dots">{heroImages.map((_, i) => <button key={i} aria-label={`Go to slide ${i + 1}`} className={slide === i ? 'active' : ''} onClick={() => setSlide(i)} />)}</div><a href="#intro">SCROLL TO EXPLORE <ArrowDown size={13}/></a></div></section>
    <section className="intro-strip" id="intro"><div className="intro-top"><span className="eyebrow"><i></i>A connected group</span><span className="intro-location"><MapPin size={14}/> Bhubaneswar, Odisha</span></div><h2>One Group. Four Industries.<br/><em>One vision.</em></h2><p>We bring ambitious ideas, committed people and businesses together to create meaningful progress—right here in Odisha and beyond.</p><Trail className="intro-trail"><span className="waypoint"></span><span className="waypoint"></span><span className="waypoint"></span><span className="waypoint"></span></Trail></section>
    <section className="divisions-section section-pad"><div className="content-wrap"><SectionHeading eyebrow="Many paths, one purpose" title="A group built around possibility." text="Each division brings its own expertise. Together, they open up new ways to help people and places thrive."/><motion.div className="division-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .1 }}>{divisions.map(d => <motion.div key={d.slug} variants={fadeUp}><DivisionCard item={d}/></motion.div>)}</motion.div><div className="section-bottom-link"><span>Four businesses. One shared standard.</span><ArrowLink to="/about">Meet the group</ArrowLink></div></div></section>
    <section className="businesses-section section-pad"><div className="content-wrap"><div className="business-head"><SectionHeading eyebrow="The work behind the name" title="Different businesses. Shared belief." text="Meet the teams turning our group vision into everyday value."/><ArrowLink to="/about">How we work</ArrowLink></div><motion.div className="business-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .08 }}>{businesses.map((b, i) => <BusinessCard key={b.slug} item={b} index={i}/>)}</motion.div></div></section>
    <Stats/>
    <section className="values-section section-pad"><div className="content-wrap values-layout"><div className="values-intro"><SectionHeading eyebrow="Why Margam" title="Progress should feel personal." text="A group is only as strong as the way it shows up—for its customers, its people and its community."/><ArrowLink to="/about">What we believe</ArrowLink></div><div className="values-list">{values.map((v,i)=><Reveal key={v.title} className="value-row"><span className="value-number">0{i+1}</span><div><h3>{v.title}</h3><p>{v.text}</p></div><ArrowUpRight size={17}/></Reveal>)}</div></div></section>
    <section className="project-feature"><div className="project-image"><Image photo="photo-1600566753086-00f18fb6b3ea" alt="Contemporary residential project"/></div><div className="project-content"><span className="eyebrow"><i></i> A Margam Nirman project</span><span className="project-status">NOW BUILDING · BHUBANESWAR</span><h2>Make a little more room for life.</h2><p>Margam Sai Annex brings considered design, everyday amenities and a place to belong to one of Bhubaneswar’s growing neighbourhoods.</p><ArrowLink to="/real-estate/sai-annex">Discover Sai Annex</ArrowLink><span className="project-index">01 <i>/</i> 04</span></div></section>
    <section className="testimonial-section section-pad"><div className="content-wrap testimonial-layout"><div><SectionHeading eyebrow="The measure of our work" title="Good things grow through trust."/><ArrowLink to="/testimonials">Read their stories</ArrowLink></div><TestimonialSlider/></div></section>
    <section className="blog-section section-pad"><div className="content-wrap"><div className="blog-head"><SectionHeading eyebrow="Notes from the group" title="Ideas worth sharing."/><ArrowLink to="/blog">All stories</ArrowLink></div><div className="blog-grid">{blogPosts.map(post=><BlogCard key={post.slug} post={post}/>)}</div></div></section>
    <CTA/>
  </>
}

function PageHero({ details }) {
  return (
    <section
      className={`page-hero ${details.image ? '' : 'no-image'}`}
      style={details.image ? { '--hero-image': `url(${imageUrl(details.image, 1800)})` } : {}}
    >
      <div className="page-hero-inner">
        <span className="eyebrow">
          <i></i>
          {details.eyebrow}
        </span>
        <h1>{details.title}</h1>
        <p>{details.description}</p>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{details.eyebrow.split('/').pop().trim()}</span>
        </div>
      </div>
      <div className="page-hero-side">
        <span>THE MARGAM GROUP</span>
      </div>
    </section>
  );
}


function ContactForm({ title = 'Tell us a little about it.', type = 'contact' }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  const form = e.currentTarget;
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  }
);
    // Read response as text first
    const responseText = await response.text();

    let result = {};

    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch {
      throw new Error(
        `Server returned an invalid response. Status: ${response.status}`
      );
    }

    if (!response.ok) {
      throw new Error(result.error || 'Email could not be sent.');
    }

    setSent(true);
    form.reset();

  } catch (err) {
    console.error('Contact form error:', err);
    setError(err.message || 'Something went wrong.');
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="form-panel">
      <div className="form-title">
        <span className="eyebrow">
          <i></i>
          {type === 'career' ? 'Your next chapter' : 'We’re listening'}
        </span>
        <h3>{sent ? 'Thank you for reaching out.' : title}</h3>
        <p>
          {sent
            ? 'Your message is with our team. We’ll be in touch soon.'
            : 'Share a few details and the right person will get back to you.'}
        </p>
      </div>
      {sent ? (
        <div className="success-state">
          <span>
            <Check size={21} />
          </span>
          <strong>Message received</strong>
          <p>We appreciate you getting in touch with Margam Group.</p>
          <button className="text-link" onClick={() => setSent(false)}>
            Send another message <ArrowRight size={15} />
          </button>
        </div>
      ) : (
        <form
           onSubmit={handleSubmit} className="contact-form"
        >
          <div className="form-row">
            <label>
              Your name
              <input
                name="name"
                required
                minLength="2"
                placeholder="Full name"
                autoComplete="name"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Phone number
              <input
                name="phone"
                type="tel"
                required
                pattern="[+0-9 ()-]{8,}"
                placeholder="+91"
                autoComplete="tel"
              />
            </label>
            <label>
              What can we help with?
              <select name="division" defaultValue="" required>
                <option value="" disabled>
                  Select a division
                </option>
                {divisions.map((d) => (
                  <option key={d.slug}>{d.name}</option>
                ))}
                <option>Careers</option>
                <option>Something else</option>
              </select>
            </label>
          </div>
          <label>
            Your message
            <textarea
              name="message"
              rows="4"
              required
              minLength="10"
              placeholder="A little context helps us connect you with the right team."
            />
          </label>
          <button
           className="button button-green"
           type="submit"
           disabled={loading}
           >
          {loading ? 'Sending...' : 'Send your message'}
          {!loading && <ArrowUpRight size={16} />}
          </button>
         {error && <p className="text-red-600">{error}</p>}
          <span className="form-privacy">
            By submitting, you agree to be contacted about your enquiry.
          </span>
        </form>
      )}
    </div>
  );
}

function BusinessCollection({ category }) {
  const list = businesses.filter((b) => b.category === category);

  return (
    <motion.div
      className="business-grid collection-grid"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {list.map((item, i) => (
        <BusinessCard item={item} index={i} key={item.slug} />
      ))}
    </motion.div>
  );
}

function AboutPage() {
  const timelineItems = [
    {
      year: '2011',
      title: 'A beginning in Bhubaneswar',
      text: 'Margam takes its first steps, grounded in the belief that local knowledge makes a difference.',
    },
    {
      year: '2024',
      title: 'Building new places',
      text: 'The group expands into real estate development and begins creating homes for growing families.',
    },
    {
      year: '2025',
      title: 'A new way to grow',
      text: 'BricknBar and BricknBath launch, bringing better construction materials to the region.',
    },
    {
      year: '2026',
      title: 'New skills, new futures',
      text: 'INSD Bhubaneswar joins the group, bringing practical design education to the city.',
    },
    {
      year: 'Today',
      title: 'Growing with our community',
      text: 'Four connected industries continue to create new opportunities across Odisha.',
    },
  ];

  return (
    <>
      <PageHero details={pageDetails['/about']} />
      <section className="about-story section-pad">
        <div className="content-wrap about-story-grid">
          <div>
            <SectionHeading
              eyebrow="Our beginning"
              title="A local point of view. A wider horizon."
            />
          </div>
          <div>
            <p className="lead-copy">
              Margam Group began with a simple idea: when good people come together around a clear
              purpose, they can make progress that reaches further.
            </p>
            <p>
              From our home in Bhubaneswar, we have grown across construction, real estate,
              education and agriculture. Each business has its own character, but all share a
              commitment to thoughtful work, enduring relationships and a better tomorrow.
            </p>
            <ArrowLink to="/contact">Get to know us</ArrowLink>
          </div>
        </div>
      </section>

      <Stats />

      <section className="timeline-section section-pad">
        <div className="content-wrap">
          <SectionHeading eyebrow="Our journey" title="Built one thoughtful step at a time." />
          <div className="timeline">
            <div className="timeline-line"></div>
            {timelineItems.map((item) => (
              <Reveal key={item.year} className="timeline-item">
                <span className="timeline-dot"></span>
                <time>{item.year}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="values-section section-pad">
        <div className="content-wrap">
          <SectionHeading eyebrow="What guides us" title="A few things we hold close." />
          <div className="values-grid">
            {values.map((v, i) => (
              <Reveal key={v.title} className="value-card">
                <span>0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="structure-section section-pad">
        <div className="content-wrap">
          <SectionHeading
            eyebrow="One group, connected"
            title="Different expertise. A common direction."
          />
          <div className="structure-diagram">
            <div className="structure-root">
              <span className="brand-mark">
                <span></span>
                <span></span>
                <span></span>
              </span>
              <strong>Margam Group</strong>
            </div>
            <div className="structure-branches">
              {divisions.map((d) => (
                <Link to={`/${d.slug}`} key={d.slug}>
                  <span>{d.icon}</span>
                  <strong>{d.name}</strong>
                  <small>{d.businesses.join(' · ')}</small>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA title="Let’s build something meaningful." />
    </>
  );
}

function DivisionPage({ path }) {
  const details = pageDetails[path];
  const category = path === '/construction' ? 'Construction' : 'Real Estate';
  const specific =
    path === '/construction/bricknbar' ||
    path === '/construction/bricknbath' ||
    path === '/real-estate/margam-nirman' ||
    path === '/real-estate/sai-annex';

  const selected = businesses.find((b) => path.endsWith(b.slug));
  const isBrickBar = path.endsWith('bricknbar');
  const isBrickBath = path.endsWith('bricknbath');
  const isSai = path.endsWith('sai-annex');
  const isNirman = path.endsWith('margam-nirman');

  return (
    <>
      <PageHero details={details} />
      {!specific ? (
        <>
          <section className="division-intro section-pad">
            <div className="content-wrap two-col">
              <SectionHeading
                eyebrow="A better way to build"
                title={
                  category === 'Construction'
                    ? 'From the first idea to the finishing touch.'
                    : 'A place for life to take shape.'
                }
              />
              <p className="lead-copy">
                {category === 'Construction'
                  ? 'Good construction starts with trust. Our businesses make it easier to find quality materials, skilled support and the right finishing touches.'
                  : 'A home is more than a set of walls. It is a place to grow into, a neighbourhood to know and a future to look forward to.'}
              </p>
            </div>
          </section>

          <section className="section-pad">
            <div className="content-wrap">
              <SectionHeading
                eyebrow="Our businesses"
                title={
                  category === 'Construction'
                    ? 'A good build has good partners.'
                    : 'Places with purpose.'
                }
              />
              <BusinessCollection category={category} />
            </div>
          </section>

          <Stats />
          <CTA />
        </>
      ) : (
        <>
          <section className="detail-intro section-pad">
            <div className="content-wrap detail-layout">
              <div>
                <span className="eyebrow">
                  <i></i>
                  {selected?.tag}
                </span>
                <h2>
                  {isBrickBar
                    ? 'Quality materials, without the guesswork.'
                    : isBrickBath
                    ? 'A thoughtful renovation, from start to finish.'
                    : isSai
                    ? 'Everyday living, considered.'
                    : 'Homes made for the way life moves.'}
                </h2>
                <p className="lead-copy">
                  {selected?.summary} Our team brings practical expertise and clear communication to
                  every step, so good decisions feel easy to make.
                </p>
                <div className="detail-checks">
                  {['People-first guidance', 'Reliable quality', 'Clear, considered process'].map(
                    (x) => (
                      <span key={x}>
                        <Check size={16} />
                        {x}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div className="detail-image">
                <Image photo={selected?.image} alt={selected?.name} />
                <span className="image-caption">
                  {selected?.name} <i>— A Margam Group business</i>
                </span>
              </div>
            </div>
          </section>

          {isBrickBar && (
            <section className="section-pad pale-section">
              <div className="content-wrap">
                <SectionHeading
                  eyebrow="Find what you need"
                  title="Everything for your next build."
                />
                <div className="icon-grid">
                  {[
                    'Cement & concrete',
                    'Steel & roofing',
                    'Tiles & finishes',
                    'Plumbing & electrical',
                    'Tools & equipment',
                    'Professional services',
                  ].map((x, i) => (
                    <div key={x}>
                      <span>0{i + 1}</span>
                      <h3>{x}</h3>
                      <ArrowUpRight size={17} />
                    </div>
                  ))}
                </div>
                <p className="small-note">
                  Product catalogues and availability can be confirmed with our BricknBar team.
                </p>
              </div>
            </section>
          )}

          {isBrickBath && (
            <>
              <section className="section-pad pale-section">
                <div className="content-wrap">
                  <SectionHeading eyebrow="The process" title="A smoother way to renovate." />
                  <div className="steps-grid">
                    {[
                      'Listen & measure',
                      'Plan & select',
                      'Build with care',
                      'Walk through together',
                    ].map((x, i) => (
                      <div key={x}>
                        <span>0{i + 1}</span>
                        <h3>{x}</h3>
                        <p>
                          We keep you informed at each step, from the first conversation to the
                          final details.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="section-pad">
                <div className="content-wrap">
                  <SectionHeading
                    eyebrow="Renovation ideas"
                    title="Make everyday feel considered."
                  />
                  <div className="gallery-grid">
                    <Image
                      photo="photo-1600607687920-4e2a09cf159d"
                      alt="Calm bathroom with natural textures"
                    />
                    <Image
                      photo="photo-1620626011761-996317b8d101"
                      alt="Modern bathroom renovation"
                    />
                    <Image
                      photo="photo-1600566753086-00f18fb6b3ea"
                      alt="Bright bathroom with refined finishes"
                    />
                  </div>
                </div>
              </section>
            </>
          )}

          {isSai && (
            <>
              <section className="section-pad pale-section">
                <div className="content-wrap">
                  <SectionHeading
                    eyebrow="The details"
                    title="A little more room for the things that matter."
                  />
                  <div className="amenities-grid">
                    {[
                      'Everyday conveniences',
                      'Thoughtful shared spaces',
                      'Easy city connections',
                      'A welcoming neighbourhood',
                    ].map((x, i) => (
                      <div key={x}>
                        <span>0{i + 1}</span>
                        <strong>{x}</strong>
                        <ArrowUpRight size={16} />
                      </div>
                    ))}
                  </div>
                  <p className="small-note">
                    Project details, availability and specifications are subject to confirmation
                    with the Margam Nirman team.
                  </p>
                </div>
              </section>

              <section className="location-band">
                <div className="content-wrap">
                  <MapPin size={22} />
                  <div>
                    <span className="eyebrow">Find your place</span>
                    <h3>Bhubaneswar, Odisha</h3>
                    <p>Talk with our team about project details, location and availability.</p>
                  </div>
                  <ArrowLink to="/contact">Ask about Sai Annex</ArrowLink>
                </div>
              </section>
            </>
          )}

          {isNirman && (
            <section className="section-pad pale-section">
              <div className="content-wrap">
                <SectionHeading
                  eyebrow="Places we are shaping"
                  title="A considered approach to every project."
                />
                <div className="nirman-project">
                  <Image photo="photo-1600566753086-00f18fb6b3ea" alt="Margam Sai Annex" />
                  <div>
                    <span className="project-status">ONGOING · BHUBANESWAR</span>
                    <h3>Margam Sai Annex</h3>
                    <p>
                      A residential project designed to bring everyday comfort and considered
                      details together.
                    </p>
                    <ArrowLink to="/real-estate/sai-annex">Explore the project</ArrowLink>
                  </div>
                </div>
              </div>
            </section>
          )}

          <section className="section-pad">
            <div className="content-wrap form-layout">
              <div>
                <SectionHeading
                  eyebrow="Let’s make a start"
                  title={
                    isBrickBath
                      ? 'Tell us about your renovation.'
                      : isSai
                      ? 'Ask us about Sai Annex.'
                      : 'Talk to a Margam specialist.'
                  }
                />
                <p>
                  Our team can help with current details, next steps and the questions that matter
                  to you.
                </p>
              </div>
              <ContactForm
                title={isBrickBath ? 'Request a renovation quote.' : 'How can we help?'}
              />
            </div>
          </section>
        </>
      )}
    </>
  );
}

function EducationPage() {
  return (
    <>
      <PageHero details={pageDetails['/education']} />
      <section className="education-intro section-pad">
        <div className="content-wrap two-col">
          <SectionHeading eyebrow="INSD Bhubaneswar" title="Make your imagination a career." />
          <div>
            <p className="lead-copy">
              A place to explore, experiment and learn the craft of design. INSD Bhubaneswar
              combines practical projects with industry-aware teaching.
            </p>
            <ArrowLink to="/contact">Ask about admissions</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section-pad pale-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="Find your field" title="Courses for creative careers." />
          <div className="course-grid">
            {['Fashion design', 'Interior design', 'Graphic design', 'UI/UX design'].map(
              (x, i) => (
                <article key={x}>
                  <span>0{i + 1} / DESIGN</span>
                  <h3>{x}</h3>
                  <p>
                    Build creative confidence through studio practice, project work and a strong
                    portfolio.
                  </p>
                  <ArrowUpRight size={17} />
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <section className="education-feature section-pad">
        <div className="content-wrap">
          <div className="education-image">
            <Image
              photo="photo-1523050854058-8df90110c9f1"
              alt="Students learning together at INSD Bhubaneswar"
            />
            <div className="image-note">Curiosity is where good design begins.</div>
          </div>
          <div className="education-copy">
            <SectionHeading eyebrow="Learning by doing" title="Build skills you can take anywhere." />
            <p>
              Studio-based learning, supportive faculty and real project briefs help students build
              the skills to move into the design industry with confidence.
            </p>
            <div className="detail-checks">
              <span>
                <Check size={16} />
                Project-led learning
              </span>
              <span>
                <Check size={16} />
                Portfolio development
              </span>
              <span>
                <Check size={16} />
                Industry-aware faculty
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="content-wrap steps-layout">
          <SectionHeading eyebrow="Admissions" title="Your next chapter starts here." />
          <div className="steps-grid">
            {[
              'Start a conversation',
              'Explore your course',
              'Meet our team',
              'Begin your journey',
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                <h3>{x}</h3>
                <p>
                  We will guide you through the available courses and help you understand the
                  application steps.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pale-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="Campus life" title="A place to learn, share and make." />
          <div className="gallery-grid">
            <Image photo="photo-1523050854058-8df90110c9f1" alt="Campus community" />
            <Image photo="photo-1509062522246-3755977927d7" alt="Creative classroom" />
            <Image photo="photo-1517486808906-6ca8b3f04846" alt="Students collaborating" />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="content-wrap form-layout">
          <div>
            <SectionHeading
              eyebrow="Admissions enquiry"
              title="Find out where design can take you."
            />
            <p>Tell us what you are curious about and our admissions team will reach out.</p>
          </div>
          <ContactForm title="Let’s talk about your future." />
        </div>
      </section>
    </>
  );
}

function AgriculturePage() {
  const agroServices = [
    {
      title: 'Farm inputs',
      text: 'A considered selection of products to support healthy crops and productive fields.',
    },
    {
      title: 'Local guidance',
      text: 'Practical information shaped by the questions farmers face on the ground.',
    },
    {
      title: 'A reliable partner',
      text: 'A relationship built on listening, consistency and shared progress.',
    },
  ];

  return (
    <>
      <PageHero details={pageDetails['/agriculture']} />
      <section className="agro-intro section-pad">
        <div className="content-wrap agro-layout">
          <div>
            <span className="eyebrow">
              <i></i>Margam Agro
            </span>
            <h2>Better farming starts with a stronger partnership.</h2>
          </div>
          <p className="lead-copy">
            Farming is shaped by local conditions and the knowledge of the people closest to the
            land. Margam Agro brings practical support, dependable inputs and a long-term
            perspective to that work.
          </p>
        </div>
      </section>

      <section className="agro-image-band">
        <Image photo="photo-1500382017468-9049fed747ef" alt="Fields in the Odisha countryside" />
        <div>
          <span className="eyebrow">
            <i></i>Rooted in the land
          </span>
          <h2>Growing with care for what comes next.</h2>
        </div>
      </section>

      <section className="section-pad">
        <div className="content-wrap">
          <SectionHeading eyebrow="Our work" title="Practical support for every season." />
          <div className="agro-services">
            {agroServices.map((v, i) => (
              <Reveal key={v.title} className="agro-service">
                <span>0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pale-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="Close to the land" title="A view from our growing community." />
          <div className="gallery-grid">
            <Image photo="photo-1500382017468-9049fed747ef" alt="Green agricultural fields" />
            <Image photo="photo-1499529112087-3cb3b73cec95" alt="Harvested grain" />
            <Image photo="photo-1472396961693-142e6e269027" alt="Farmland at sunrise" />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="content-wrap form-layout">
          <div>
            <SectionHeading eyebrow="Talk to Margam Agro" title="Let’s grow something good." />
            <p>
              Ask about our products, services or farmer support. We’ll connect you with the right
              person.
            </p>
          </div>
          <ContactForm title="How can our team help?" />
        </div>
      </section>
    </>
  );
}

function BlogPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', 'Construction', 'Real Estate', 'Education', 'Agriculture'];

  const filtered = blogPosts.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      `${p.title} ${p.excerpt}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageHero details={pageDetails['/blog']} />
      <section className="section-pad">
        <div className="content-wrap">
          <div className="blog-filters">
            <div className="filter-tabs">
              {categories.map((c) => (
                <button
                  key={c}
                  className={c === category ? 'selected' : ''}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="search-field">
              <Search size={16} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stories"
                aria-label="Search stories"
              />
            </label>
          </div>
          {filtered.length ? (
            <div className="blog-grid blog-list-grid">
              {filtered.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No stories match that search. Try a different phrase.
            </div>
          )}
        </div>
      </section>
      <CTA
        title="Have a story worth sharing?"
        text="We are always interested in the ideas shaping our communities."
        button="Get in touch"
      />
    </>
  );
}

function BlogDetail({ slug }) {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;

  return (
    <>
      <PageHero
        details={{
          eyebrow: `${post.category} / ${post.date}`,
          title: post.title,
          description: post.excerpt,
          image: post.image,
        }}
      />
      <article className="article-body">
        <div className="article-meta">
          <span>{post.category}</span>
          <span>{post.date}</span>
          <span>Margam Group</span>
        </div>
        <p className="lead-copy">{post.excerpt}</p>
        <p>
          Good decisions rarely happen all at once. They come from asking the right questions,
          understanding what matters most and finding a team that will help you move forward with
          confidence.
        </p>
        <p>
          At Margam Group, our work begins by listening. Every project and partnership is different,
          but a thoughtful approach makes each next step a little clearer. We believe practical
          guidance, local knowledge and an honest conversation can make a meaningful difference.
        </p>
        <h2>Start with what matters to you.</h2>
        <p>
          Take the time to understand your options, bring your questions and stay curious about the
          possibilities. Progress is not only about the destination—it is about the care you bring
          to every decision along the way.
        </p>
        <div className="article-end">
          <span>Share this story</span>
          <a href="" aria-label="Share on LinkedIn">
            <BriefcaseBusiness size={16} />
          </a>
          <a href="https://www.facebook.com/margamgroup/" aria-label="Share on Facebook">
            <Users size={16} />
          </a>
        </div>
      </article>

      <section className="section-pad pale-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="Keep exploring" title="More from the group" />
          <div className="blog-grid">
            {blogPosts
              .filter((p) => p.slug !== slug)
              .slice(0, 2)
              .map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

function TestimonialsPage() {
  const [filter, setFilter] = useState('All');
  const options = ['All', ...divisions.map((d) => d.name)];
  const items = testimonials.filter((t) => filter === 'All' || t.division === filter);

  return (
    <>
      <PageHero details={pageDetails['/testimonials']} />
      <section className="section-pad">
        <div className="content-wrap">
          <div className="filter-tabs review-tabs">
            {options.map((x) => (
              <button
                key={x}
                className={filter === x ? 'selected' : ''}
                onClick={() => setFilter(x)}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="review-grid">
            {items.map((t) => (
              <Reveal key={t.name} className="review-card">
                <div className="stars">
                  {Array.from({ length: t.rating }).map((_, n) => (
                    <Star key={n} size={13} fill="currentColor" />
                  ))}
                </div>
                <blockquote>“{t.quote}”</blockquote>
                <div className="quote-person">
                  <span className="avatar-initial">
                    {t.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                  <div>
                    <strong>{t.name}</strong>
                    <span>
                      {t.location} · {t.division}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Let’s make your experience a good one." />
    </>
  );
}

function CareerPage() {
  const [filter, setFilter] = useState('All');
  const [sent, setSent] = useState(false);
  const options = ['All', ...divisions.map((d) => d.name)];
  const filtered = jobs.filter((j) => filter === 'All' || j.division === filter);

  return (
    <>
      <PageHero details={pageDetails['/career']} />
      <section className="career-intro section-pad">
        <div className="content-wrap career-intro-grid">
          <SectionHeading
            eyebrow="A place to do your best work"
            title="Bring your whole self to work."
          />
          <div>
            <p className="lead-copy">
              We are a growing group with a wide range of ideas, experiences and opportunities.
              Good work here is built on curiosity, collaboration and the confidence to make a
              difference.
            </p>
            <div className="career-values">
              <span>
                <Check size={15} /> A supportive team
              </span>
              <span>
                <Check size={15} /> Room to learn
              </span>
              <span>
                <Check size={15} /> Work with purpose
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad pale-section">
        <div className="content-wrap">
          <div className="jobs-head">
            <SectionHeading eyebrow="Find your next step" title="Open positions" />
            <div className="filter-tabs">
              {options.map((x) => (
                <button
                  className={filter === x ? 'selected' : ''}
                  key={x}
                  onClick={() => setFilter(x)}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>
          <div className="jobs-list">
            {filtered.map((j) => (
              <div className="job-row" key={j.title}>
                <div>
                  <span>
                    {j.division} · {j.type}
                  </span>
                  <h3>{j.title}</h3>
                </div>
                <span className="job-location">
                  <MapPin size={14} />
                  {j.location}
                </span>
                <a
                  href="#application"
                  aria-label={`Apply for ${j.title}`}
                  onClick={() => {
                    const selectEl = document.querySelector('#position-select');
                    if (selectEl) selectEl.value = j.title;
                  }}
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="empty-state">No roles in this division right now. Check back soon.</p>
            )}
          </div>
        </div>
      </section>

      <section className="career-gallery">
        <Image
          photo="photo-1521737711867-e3b97375f902"
          alt="Colleagues collaborating at work"
        />
        <Image photo="photo-1522071820081-009f0129c71c" alt="Team working together" />
        <Image photo="photo-1521737604893-d14cc237f11d" alt="A team sharing ideas" />
      </section>

      <section className="section-pad" id="application">
        <div className="content-wrap form-layout">
          <div>
            <SectionHeading
              eyebrow="Your application"
              title="Let’s find out what you could bring."
            />
            <p>
              Tell us a little about yourself. Our people team will reach out if there’s a good
              next step.
            </p>
          </div>
          <div className="form-panel">
            <div className="form-title">
              <span className="eyebrow">
                <i></i>Join Margam
              </span>
              <h3>{sent ? 'Application received.' : 'Apply to join our team.'}</h3>
              <p>
                {sent
                  ? 'Thank you for your interest. We’ll be in touch.'
                  : 'Share your details and a little about the work you are looking for.'}
              </p>
            </div>
            {sent ? (
              <div className="success-state">
                <span>
                  <Check size={21} />
                </span>
                <strong>Thank you for applying</strong>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="form-row">
                  <label>
                    Full name
                    <input required minLength="2" placeholder="Your name" />
                  </label>
                  <label>
                    Email
                    <input required type="email" placeholder="you@example.com" />
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    Phone
                    <input required type="tel" pattern="[+0-9 ()-]{8,}" placeholder="+91" />
                  </label>
                  <label>
                    Division
                    <select required defaultValue="">
                      <option value="" disabled>
                        Select a division
                      </option>
                      {divisions.map((d) => (
                        <option key={d.slug}>{d.name}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  Position of interest
                  <select required id="position-select" defaultValue="">
                    <option value="" disabled>
                      Select a position
                    </option>
                    {jobs.map((j) => (
                      <option key={j.title}>{j.title}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Resume
                  <input type="file" accept=".pdf,.doc,.docx" required />
                </label>
                <label>
                  Message
                  <textarea
                    rows="3"
                    required
                    minLength="10"
                    placeholder="What would you like us to know?"
                  />
                </label>
                <button className="button button-green">
                  Send application <ArrowUpRight size={16} />
                </button>
                <span className="form-privacy">
                  This demo form does not upload or store personal data.
                </span>
              </form>
            )}
          </div>
        </div>
      </section>

      <CTA
        title="Not seeing the right role?"
        text="We would still love to hear from people who want to do good work with us."
        button="Send us a note"
      />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero details={pageDetails['/contact']} />
      <section className="section-pad">
        <div className="content-wrap contact-page-grid">
          <div className="contact-info">
            <SectionHeading
              eyebrow="We are here to help"
              title="Good conversations start here."
            />
            <p>
              Whether you are planning a project, exploring a course or simply have a question, our
              team can point you in the right direction.
            </p>
            <div className="contact-details">
              <a href="tel:+91 7749950999">
                <span>
                  <Phone size={17} />
                </span>
                <div>
                  <small>Give us a call</small>
                  <strong>+91 77499 50999</strong>
                </div>
              </a>
              <a href="mailto:margamgroup2025@gmail.com">
                <span>
                  <Mail size={17} />
                </span>
                <div>
                  <small>Send an email</small>
                  <strong>margamgroup2025@gmail.com</strong>
                </div>
              </a>
              <div>
                <span>
                  <MapPin size={17} />
                </span>
                <div>
                  <small>Find us</small>
                  <strong>Bhubaneswar, Odisha, India</strong>
                </div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="map-section">
        <div className="map-art">
          <div className="map-roads"></div>
          <div className="map-pin">
            <MapPin size={21} />
          </div>
          <div className="map-label">
            MARGAM GROUP <span>Bhubaneswar, Odisha</span>
          </div>
          <span className="map-area">BHUBANESWAR</span>
          <span className="map-coordinate">20.2961° N &nbsp; 85.8245° E</span>
        </div>
      </section>

      <section className="section-pad">
        <div className="content-wrap">
          <SectionHeading eyebrow="Find the right people" title="Connect with a division." />
          <div className="division-contact-grid">
            {divisions.map((d, i) => (
              <Link to={`/${d.slug}`} key={d.slug}>
                <span>
                  0{i + 1} / {d.name.toUpperCase()}
                </span>
                <h3>{d.businesses[0]}</h3>
                <p>Talk to the team about projects, products and opportunities.</p>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="not-found">
      <span className="eyebrow">
        <i></i>404 / Page not found
      </span>
      <h1>
        Looks like this path
        <br />
        <em>ends somewhere else.</em>
      </h1>
      <p>The page you are looking for may have moved. Let’s get you back on a good path.</p>
      <Link className="button button-green" to="/">
        Back to Margam Group <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}

function ScrollTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const pageTitleSuffix = pageDetails[pathname]?.eyebrow?.split('/').pop().trim() || 'Margam Group';
    document.title = pathname === '/' ? 'Margam Group' : `${pageTitleSuffix} | Margam Group`;

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        pageDetails[pathname]?.description ||
          'Margam Group — building better futures across construction, real estate, education and agriculture.'
      );
  }, [pathname]);

  return null;
}

function BlogRoute() {
  const { pathname } = useLocation();
  return <BlogDetail slug={pathname.split('/').pop()} />;
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/construction" element={<DivisionPage path="/construction" />} />
          <Route
            path="/construction/bricknbar"
            element={<DivisionPage path="/construction/bricknbar" />}
          />
          <Route
            path="/construction/bricknbath"
            element={<DivisionPage path="/construction/bricknbath" />}
          />
          <Route path="/real-estate" element={<DivisionPage path="/real-estate" />} />
          <Route
            path="/real-estate/margam-nirman"
            element={<DivisionPage path="/real-estate/margam-nirman" />}
          />
          <Route
            path="/real-estate/sai-annex"
            element={<DivisionPage path="/real-estate/sai-annex" />}
          />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/agriculture" element={<AgriculturePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogRoute />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  );
}