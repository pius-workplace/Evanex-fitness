import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowUp,
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  WhatsAppLink,
} from "./ui";
import { site, telUrl } from "../data/site";

const primaryNav = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Facilities", to: "/facilities" },
  { label: "Timetable", to: "/timetable" },
  { label: "Membership", to: "/membership" },
  { label: "Gallery", to: "/gallery" },
];

const moreNav = [
  { label: "Team", to: "/team" },
  { label: "Offers", to: "/offers" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

const allNav = [
  { label: "Home", to: "/" },
  ...primaryNav,
  ...moreNav,
];

function navClass({ isActive }) {
  return isActive ? "active" : undefined;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-inner page-wrap">
        <Link to="/" className="brand" aria-label="Evanex Fitness Centre home">
          <img src="/images/logo.webp" alt="" width="46" height="46" />
          <span>
            EVANEX<small>FITNESS CENTRE</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {primaryNav.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass}>
              {item.label}
            </NavLink>
          ))}
          <div className="more-menu">
            <button
              type="button"
              className="more-trigger"
              aria-expanded={moreOpen}
              aria-controls="more-navigation"
              onClick={() => setMoreOpen((value) => !value)}
            >
              More <ChevronDown size={16} aria-hidden="true" />
            </button>
            {moreOpen && (
              <nav id="more-navigation" className="more-dropdown" aria-label="More pages">
                {moreNav.map((item) => (
                  <NavLink key={item.to} to={item.to} className={navClass}>
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            )}
          </div>
        </nav>

        <WhatsAppLink className="header-cta" label="Chat with Evanex on WhatsApp">
          Get started
        </WhatsAppLink>

        <button
          type="button"
          className="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <div className="page-wrap">
            {allNav.map((item) => (
              <NavLink key={item.to} to={item.to} className={navClass}>
                {item.label}
              </NavLink>
            ))}
            <WhatsAppLink className="mobile-nav-cta" label="Chat with Evanex on WhatsApp">
              Chat with our team
            </WhatsAppLink>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-wrap footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand" aria-label="Evanex Fitness Centre home">
            <img src="/images/logo.webp" alt="" width="46" height="46" />
            <span>
              EVANEX<small>FITNESS CENTRE</small>
            </span>
          </Link>
          <p className="footer-tagline">Mind, Soul &amp; Heart Wellness</p>
          <p>
            Train with purpose at our Utawala, Nairobi home. Find a routine that fits
            your goals and a community that keeps you moving.
          </p>
        </div>

        <nav className="footer-links" aria-label="Explore">
          <h2>Explore</h2>
          {allNav.slice(0, 7).map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav className="footer-links" aria-label="More from Evanex">
          <h2>More from Evanex</h2>
          {moreNav.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="footer-contact">
          <h2>Come say hello</h2>
          <p className="footer-contact-line">
            <MapPin size={17} aria-hidden="true" />
            <a href={site.mapUrl} target="_blank" rel="noreferrer">
              {site.location}
            </a>
          </p>
          <p className="footer-contact-line">
            <Phone size={17} aria-hidden="true" />
            <a href={telUrl}>{site.phoneDisplay}</a>
          </p>
          {site.email && (
            <p className="footer-contact-line">
              <Mail size={17} aria-hidden="true" />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          )}
          <WhatsAppLink className="footer-wa" label="Chat with Evanex on WhatsApp">
            WhatsApp us
          </WhatsAppLink>
          <div className="footer-socials">
            {site.instagram && (
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Evanex on Instagram"
              >
                <FaInstagram aria-hidden="true" />
              </a>
            )}
            {site.facebook && (
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Evanex on Facebook"
              >
                <FaFacebookF aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="footer-legal page-wrap">
        <span>© {new Date().getFullYear()} Evanex Fitness Centre. All rights reserved.</span>
        <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      className="floating-wa"
      label="Chat with Evanex on WhatsApp"
      iconFirst={false}
    >
      <span className="sr-only">Chat with Evanex on WhatsApp</span>
    </WhatsAppLink>
  );
}

export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

export function Layout({ children }) {
  return (
    <>
      <ScrollManager />
      <Header />
      <main id="top">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export { allNav, moreNav, primaryNav, FaWhatsapp, Clock3 };
