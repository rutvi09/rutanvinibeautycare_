import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Instagram,
  MessageCircle,
  Menu,
  Sparkles,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ProductScene = lazy(() => import("./ProductScene.jsx"));

const assetPath = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const photos = {
  hero: assetPath("images/hero-bridal-veil.png"),
  about: assetPath("images/about-bridal-beauty.jpeg"),
};

const services = [
  { title: "Bridal makeup", category: "The wedding edit", image: assetPath("images/bride-01.jpg"), number: "01" },
  { title: "Engagement makeup", category: "The first celebration", image: assetPath("images/engagement-02.jpg"), number: "02" },
  { title: "Reception makeup", category: "One last dance", image: assetPath("images/reception-05.jpg"), number: "03" },
];

const bridalLooks = [
  { title: "The traditional", note: "A timeless bridal story", image: assetPath("images/bridal-01.jpg") },
  { title: "The modern muse", note: "A little colour, all your own", image: assetPath("images/collection-modern-muse.png") },
  { title: "The contemporary", note: "Your look, your language", image: assetPath("images/collection-green-bridal.jpeg") },
];

const bookingEmail = "rutanvini@gmail.com";
const instagramUrl = "https://www.instagram.com/rutanvini/";
const whatsappUrl = "https://wa.me/919662520800";

function Wordmark({ inverse = false }) {
  const [logoAvailable, setLogoAvailable] = useState(true);
  const logoUrl = import.meta.env.VITE_LOGO_URL || assetPath("rutanvini-logo.png");

  return (
    <a className={`wordmark ${inverse ? "wordmark-inverse" : ""} ${logoAvailable ? "wordmark-with-logo" : ""}`} href="#top" aria-label="Rutanvini Beauty Care home">
      {logoAvailable ? (
        <img className="wordmark-logo" src={logoUrl} alt="" onError={() => setLogoAvailable(false)} />
      ) : (
        <span className="wordmark-symbol">R</span>
      )}
      <span className="wordmark-name">RUTANVINI <i>BEAUTY CARE</i></span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const context = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        opacity: 0,
        y: 28,
        duration: 1.05,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.18,
      });
      gsap.from(".hero-visual", { opacity: 0, scale: 1.04, duration: 1.3, ease: "power2.out", delay: 0.2 });
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 32,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    }, heroRef);
    return () => context.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={heroRef} className="min-h-screen">
      <header className="site-header">
        <Wordmark />
        <nav className={`main-nav ${menuOpen ? "main-nav-open" : ""}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>Our story</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#bridal" onClick={closeMenu}>Bridal edit</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="header-book" href={`mailto:${bookingEmail}?subject=Appointment%20consultation`}>Book a consultation <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="hero-kicker"><span /> BEAUTY, WITH A POINT OF VIEW</span>
          <h1>Beauty is<br />an <i>art.</i> Let us create<br />your masterpiece.</h1>
          <p>Enhancing your beauty, creating unforgettable moments.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#services">Explore our services <ArrowRight size={16} /></a>
            <a className="button button-outline" href={`mailto:${bookingEmail}?subject=Appointment%20enquiry`}>Book your appointment <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-footnote"><span>01 / 04</span><span className="footnote-line" /><span>THE ART OF FEELING LIKE YOU</span></div>
        </div>
        <div className="hero-visual">
          <img src={photos.hero} alt="Indian bride seeing her traditional look in a mirror as she gets ready" />
          <div className="hero-image-wash" />
          <div className="hero-image-caption"><span>FOR YOUR MOST<br />MEANINGFUL MOMENTS</span><ArrowDownRight size={22} /></div>
          <div className="floating-orbit"><div className="product-canvas" aria-hidden="true"><Suspense fallback={null}><ProductScene /></Suspense></div><span className="orbit-note">A LITTLE<br />LUXURY</span></div>
          <div className="hero-stamp"><img src={assetPath("rutanvini-logo.png")} alt="Rutanvini Beauty Care logo" /></div>
        </div>
        <a href="#about" className="scroll-cue"><ArrowDown size={16} /><span>SCROLL TO DISCOVER</span></a>
      </section>

      <div className="ticker" aria-label="Beauty for your most meaningful moments">
        <div className="ticker-track">{Array.from({ length: 4 }, (_, i) => <span key={i}>BEAUTY IS AN ART <i>✳</i> MADE FOR YOUR MOMENT <i>✳</i> FEEL LIKE YOURSELF, ONLY MORE <i>✳</i></span>)}</div>
      </div>

      <section className="about section-pad" id="about">
        <div className="about-visual reveal">
          <img src={photos.about} alt="Close-up of Indian bridal makeup with traditional jewelry" loading="lazy" />
          <div className="photo-note"><Sparkles size={14} /><span>Thoughtful beauty.<br />Unmistakably you.</span></div>
          <span className="about-index">RB / 01</span>
        </div>
        <div className="about-copy reveal">
          <span className="eyebrow">A LITTLE ABOUT US <span>—</span> EST. WITH LOVE</span>
          <h2>Where beauty<br />meets <i>artistry.</i></h2>
          <p className="about-lead">At Rutanvini Beauty Care, getting ready is more than a final touch. It’s a moment to slow down, feel seen and step into your own kind of beautiful.</p>
          <p>From the first brushstroke to the last look in the mirror, we bring care, creativity and a thoughtful eye to every appointment. Your features, your feeling, your occasion — always the starting point.</p>
          <a href={`mailto:${bookingEmail}?subject=Beauty%20appointment%20enquiry`} className="text-link">Come as you are <ArrowUpRight size={16} /></a>
          <span className="about-signature">Beauty, with intention.</span>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="services-top reveal">
          <SectionHeading eyebrow="THE SERVICE MENU —" title={<>A little something<br /><i>for every occasion.</i></>} description="Considered beauty, made personal. Find your moment in the menu." />
          <span className="services-count">01 — 03<br />THE BEAUTY EDIT</span>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <a className="service-card reveal" href={`mailto:${bookingEmail}?subject=${encodeURIComponent(`${service.title} enquiry`)}`} key={service.number}>
              <div className="service-photo"><img src={service.image} alt={`${service.title} inspiration`} loading="lazy" /><span className="service-number">{service.number}</span><span className="service-arrow"><ArrowUpRight size={17} /></span></div>
              <div className="service-meta"><span>{service.category}</span><h3>{service.title}</h3></div>
            </a>
          ))}
        </div>
        <div className="service-bottom"><span>Bridal · Engagement · Reception</span><a href={`mailto:${bookingEmail}?subject=Service%20enquiry`} className="text-link">Find your service <ArrowRight size={16} /></a></div>
      </section>

      <section className="bridal" id="bridal">
        <div className="bridal-heading reveal">
          <span className="eyebrow">THE BRIDAL COLLECTION <span>—</span> MADE FOR YOU</span>
          <h2>Your big day.<br />Your <i>dream look.</i></h2>
          <p>Not a version of someone else. The most beautiful, most unforgettable version of you.</p>
        </div>
        <div className="bridal-gallery">
          {bridalLooks.map((look, index) => (
            <a className={`bridal-look bridal-look-${index + 1} reveal`} href={`mailto:${bookingEmail}?subject=${encodeURIComponent(`${look.title} bridal enquiry`)}`} key={look.title}>
              <img src={look.image} alt={`${look.title} bridal makeup inspiration`} loading="lazy" />
              <div className="bridal-look-overlay"><span>LOOK 0{index + 1}</span><h3>{look.title}</h3><p>{look.note}</p></div>
            </a>
          ))}
          <div className="bridal-aside">
            <span className="bridal-aside-mark"></span>
            <p>Traditional, HD, engagement, reception or contemporary — let’s make a look that feels like your story.</p>
            <a className="button button-light" href={`mailto:${bookingEmail}?subject=Bridal%20date%20enquiry`}>Book your bridal date <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="testimonial section-pad">
        <div className="testimonial-mark">“</div>
        <div className="testimonial-content reveal">
          <span className="eyebrow">A NOTE ON KIND WORDS</span>
          <h2>Every client’s story deserves<br />to be told <i>in their own words.</i></h2>
          <p>We’re making room for verified client reviews from the studio. Until then, we’d love to hear what your experience feels like.</p>
          <a className="text-link" href={`mailto:${bookingEmail}?subject=Client%20feedback`}>Share your experience <ArrowUpRight size={16} /></a>
        </div>
        <div className="review-placeholder"><span>✳</span><p>Real words.<br />Real people.<br /><i>Coming soon.</i></p></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-heading reveal">
          <span className="eyebrow">HERE WHEN YOU’RE READY</span>
          <h2>Let’s get<br /><i>beautiful.</i></h2>
        </div>
        <div className="contact-details reveal">
          <div className="contact-row">
            <span>EMAIL</span>
            <p><a className="contact-email" href={`mailto:${bookingEmail}`}>{bookingEmail}</a></p>
          </div>
          <div className="contact-links">
            <a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={16} /> @rutanvini <ArrowUpRight size={14} /></a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp +91 96625 20800 <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <a className="contact-circle" href={`mailto:${bookingEmail}?subject=Appointment%20enquiry`} aria-label="Email Rutanvini Beauty Care"><span>LET’S<br />TALK</span><ArrowUpRight size={22} /></a>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div><Wordmark inverse /><p>Making every moment beautiful.</p></div>
          <div className="footer-nav"><a href="#about">Our story</a><a href="#services">Services</a><a href="#bridal">Bridal edit</a><a href={`mailto:${bookingEmail}?subject=Appointment%20enquiry`}>Appointments</a></div>
          <a className="back-top" href="#top">BACK TO TOP <ChevronDown size={14} /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Rutanvini Beauty Care</span><span>MADE WITH CARE, FOR EVERY KIND OF BEAUTIFUL</span><a href="#contact">CONTACT <ArrowUpRight size={12} /></a></div>
      </footer>

    </main>
  );
}

export default App;
