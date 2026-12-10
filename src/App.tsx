import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Droplets,
  Dumbbell,
  Handshake,
  House,
  Mail,
  MapPin,
  Navigation,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  UserRound,
  Wind,
  Wrench,
  X,
} from "lucide-react";
import { submitRequest, lookupOrder } from "./api";
import {
  faqs,
  gallery,
  galleryCategories,
  processByCategory,
  publishedReviews,
  reviewSamples,
} from "./contentData";
import { pricing, formatINR } from "./pricingData";
import { getService, serviceCategories, services } from "./serviceCatalog";
import type {
  OrderStatus,
  ProcessStep,
  Service,
  ServiceCategoryId,
} from "./types";
import { Button } from "./components/common/Button";
import { SectionHeading } from "./components/common/SectionHeading";
import { ScrollToTop } from "./components/common/ScrollToTop";
import { FloatingBookButton } from "./components/layout/FloatingBookButton";
import { ReviewCarousel } from "./components/reviews/ReviewCarousel";

const categoryLinks = serviceCategories.map(
  (category) => [category.name, `/services?category=${category.id}`] as const,
);
const processOptions = [
  { id: "automotive", name: "Car washing" },
  { id: "residential", name: "Residential cleaning" },
  { id: "office", name: "Office cleaning" },
  { id: "gym", name: "Gym cleaning" },
  { id: "commercial", name: "Commercial cleaning" },
] as const;
const serviceIcon: Record<ServiceCategoryId, typeof Activity> = {
  automotive: Truck,
  "residential-office": House,
  gym: Dumbbell,
  commercial: Building2,
};
const processIcon: Record<string, typeof Activity> = {
  clipboard: UserRound,
  search: Search,
  droplets: Droplets,
  brush: Wrench,
  wind: Wind,
  sparkles: Sparkles,
  check: CheckCircle2,
  handshake: Handshake,
};

function Brand({ iconOnly = false }: { iconOnly?: boolean }) {
  return (
    <Link
      to="/"
      className="brand CleanXcarshine-brand"
      aria-label="CleanXcarshine Carwash home"
    >
      <img
        className="brand-logo"
        src={iconOnly ? "/cleanxcarshine-icon.png" : "/cleanxcarshine-logo.png"}
        alt=""
      />
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname, location.search]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const links = (
    <>
      <NavLink to="/about">About</NavLink>
      <details className="nav-dropdown">
        <summary>
          Services <ChevronDown size={14} />
        </summary>
        <div>
          {categoryLinks.map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </div>
      </details>
      <NavLink to="/process">Our process</NavLink>
      <NavLink to="/gallery">Gallery</NavLink>
      <NavLink to="/pricing">Pricing</NavLink>
      <NavLink to="/franchise">Franchise</NavLink>
      <NavLink to="/track-order">Track order</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </>
  );
  return (
    <>
      <header className="header">
        <div className="nav-wrap">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links}
          </nav>
          <div className="nav-actions">
            <Button to="/booking">Book a service</Button>
            <button
              type="button"
              aria-label="Open navigation"
              aria-expanded={open}
              className="menu-button"
              onClick={() => setOpen(true)}
            >
              <span className="hamburger-glyph" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="drawer-layer">
          <button
            type="button"
            className="drawer-overlay"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          />
          <aside
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mobile-menu-top">
              <Brand iconOnly />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
              >
                <X />
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              <NavLink to="/" onClick={() => setOpen(false)}>
                Home
              </NavLink>
              <NavLink to="/about" onClick={() => setOpen(false)}>
                About us
              </NavLink>
              <details>
                <summary>
                  Services <ChevronDown size={16} />
                </summary>
                {categoryLinks.map(([label, to]) => (
                  <Link key={to} to={to} onClick={() => setOpen(false)}>
                    {label}
                  </Link>
                ))}
              </details>
              <NavLink to="/process" onClick={() => setOpen(false)}>
                Our process
              </NavLink>
              <NavLink to="/gallery" onClick={() => setOpen(false)}>
                Gallery
              </NavLink>
              <NavLink to="/pricing" onClick={() => setOpen(false)}>
                Pricing
              </NavLink>
              <NavLink to="/franchise" onClick={() => setOpen(false)}>
                Franchise
              </NavLink>
              <NavLink to="/track-order" onClick={() => setOpen(false)}>
                Track order
              </NavLink>
              <NavLink to="/contact" onClick={() => setOpen(false)}>
                Contact us
              </NavLink>
            </nav>
            <Button to="/booking">Book a service</Button>
          </aside>
        </div>
      )}
    </>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Brand />
          <p className="footer-copy">
            Founded in 2026 by Shakshi and Shubham
            Franchise, Car care, residential and workplace cleaning, gym hygiene and
            commercial cleaning, delivered with care.
          </p>
          <p className="footer-copy"></p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/about">About CleanXcarshine</Link>
          <Link to="/services">All services</Link>
          <Link to="/process">Our process</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/pricing">Pricing</Link>
        </div>
        <div>
          <h4>For business</h4>
          <Link to="/franchise">Become a franchise partner</Link>
          <Link to="/track-order">Track your service</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/faq">FAQs</Link>
        </div>
        <div className="footer-contact">
          <h4>Contact & location</h4>
          <a href="mailto:contact@cleanxcarshine.example" className="footer-contact-row">
            <Mail size={17} aria-hidden="true" />
            <span>contact@cleanxcarshine.com</span>
          </a>
          {/* <a href="https://maps.google.com/?q=New+Delhi+India" target="_blank" rel="noreferrer" className="footer-contact-row">
            <Navigation size={17} aria-hidden="true" />
            <span>New Delhi, India</span>
            </a> */}
          <Link to="/contact" className="footer-contact-row">
            <PhoneCall size={17} aria-hidden="true" />
            <span>+91 9876543210</span>
          </Link>
            <a href="https://maps.google.com/" target="_blank" rel="noreferrer" className="footer-contact-row">
              <MapPin size={17} aria-hidden="true" />
              <span>Raipur Chhattisgarh</span>
            </a>
        </div>
        <div>
          <h4>Appointments</h4>
          <p>
            Request a service and the team will follow up to confirm
            availability and scope.
          </p>
          {/* <Button to="/booking">Book a service</Button> */}
          <div className="footer-links">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} CleanXcarshine.   All rights reserved.</span>
        {/* <span>Care in every detail.</span> */}
      </div>
    </footer>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageMetadata />
      <ScrollToTop />
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingBookButton />
    </>
  );
}

function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const pages: Record<string, [string, string]> = {
      "/": [
        "CleanXcarshine Carwash | Professional Cleaning Services",
        "Automobile care, residential and office cleaning, gym hygiene and commercial cleaning from CleanXcarshine Carwash.",
      ],
      "/about": [
        "About CleanXcarshine Carwash",
        "Learn about CleanXcarshine Carwash, founded in 2026 by Shakshi and Shubham.",
      ],
      "/services": [
        "Cleaning Services | CleanXcarshine Carwash",
        "Explore automobile care, home and office cleaning, gym cleaning and commercial cleaning services.",
      ],
      "/process": [
        "Our Cleaning Process | CleanXcarshine Carwash",
        "See how CleanXcarshine plans cleaning work across vehicles, homes, offices, gyms and commercial sites.",
      ],
      "/gallery": [
        "Service Gallery | CleanXcarshine Carwash",
        "Illustrative images showing the service categories offered by CleanXcarshine Carwash.",
      ],
      "/pricing": [
        "Service Pricing | CleanXcarshine Carwash",
        "Request current pricing for car washing, home cleaning, gym cleaning and commercial cleaning.",
      ],
      "/franchise": [
        "Become a Franchise Partner | CleanXcarshine Carwash",
        "Explore CleanXcarshine Carwash franchise models and submit an application for discussion.",
      ],
      "/track-order": [
        "Track Your Service | CleanXcarshine Carwash",
        "Check your CleanXcarshine Carwash service order status using your order ID.",
      ],
      "/booking": [
        "Book a Service | CleanXcarshine Carwash",
        "Request an appointment for CleanXcarshine Carwash cleaning services.",
      ],
      "/contact": [
        "Contact CleanXcarshine Carwash",
        "Contact CleanXcarshine Carwash with service questions and appointment enquiries.",
      ],
      "/faq": [
        "Frequently Asked Questions | CleanXcarshine Carwash",
        "Answers to common questions about CleanXcarshine Carwash services, booking and pricing.",
      ],
      "/privacy": [
        "Privacy Policy | CleanXcarshine Carwash",
        "Privacy information for the CleanXcarshine Carwash website.",
      ],
      "/terms": [
        "Terms and Conditions | CleanXcarshine Carwash",
        "Terms for using the CleanXcarshine Carwash website.",
      ],
    };
    const service = pathname.startsWith("/services/")
      ? getService(pathname.split("/").pop())
      : undefined;
    const [title, description] = service
      ? [`${service.name} | CleanXcarshine Carwash`, service.shortDescription]
      : pages[pathname] || [
          "CleanXcarshine Carwash | Professional Cleaning Services",
          "Professional cleaning services from CleanXcarshine Carwash.",
        ];
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute("content", title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", description);
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${pathname}`;
    document.querySelector("#CleanXcarshine-structured-data")?.remove();
    const schema = service
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          serviceType: service.category,
          description: service.description,
          provider: {
            "@type": "Organization",
            name: "CleanXcarshine Carwash",
            legalName: "",
          },
        }
      : {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "CleanXcarshine Carwash",
          legalName: "",
          url: `${window.location.origin}/`,
        };
    const script = document.createElement("script");
    script.id = "CleanXcarshine-structured-data";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }, [pathname]);
  return null;
}

function Intro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </section>
  );
}
function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <span className="eyebrow">A better clean starts here</span>
        <h2>
          Tell us what needs
          <br />
          <em>a little more care.</em>
        </h2>
        <div className="hero-buttons centered">
          <Button to="/booking">Request a service</Button>
          <Button to="/contact" outline>
            Talk to Us
          </Button>
        </div>
      </div>
    </section>
  );
}

function SmartImage({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return failed ? (
    <div className={`image-fallback ${className}`} role="img" aria-label={alt}>
      <Sparkles />
      <span>CleanXcarshine service imagery</span>
    </div>
  ) : (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function CategoryCard({
  category,
}: {
  category: (typeof serviceCategories)[number];
}) {
  const Icon = serviceIcon[category.id];
  return (
    <article className="category-card">
      <Link to={`/services?category=${category.id}`}>
        <SmartImage
          src={category.image}
          alt={`${category.name} illustrative service image`}
        />
        <div className="category-card-copy">
          <Icon size={21} />
          <h3>{category.name}</h3>
          <p>{category.summary}</p>
          <span>
            Explore category <ArrowRight size={15} />
          </span>
        </div>
      </Link>
    </article>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const category = serviceCategories.find(
    (item) => item.id === service.category,
  )!;
  return (
    <article className="service-card">
      <Link to={`/services/${service.slug}`}>
        <SmartImage
          src={service.image}
          alt={`${service.name} illustrative service image`}
        />
        <div className="service-card-body">
          <div className="service-meta">
            <span>{category.name}</span>
            {service.duration && <span>{service.duration}</span>}
          </div>
          <h3>{service.name}</h3>
          <p>{service.shortDescription}</p>
          <div className="card-bottom">
            <span>Pricing by enquiry</span>
            <span className="icon-link" aria-label={`Explore ${service.name}`}>
              <ArrowRight size={17} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const valueRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = valueRef.current;
    if (!element) return;
    const match = value.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const target = Number(match[1].replace(/,/g, ""));
    const suffix = match[2];
    const decimals = (match[1].split(".")[1] || "").length;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const started = performance.now();
      const duration = 950;
      const animate = (now: number) => {
        const progress = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const number = new Intl.NumberFormat("en-IN", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }).format(target * eased);
        element.textContent = progress === 1 ? value : `${number}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.5 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <div className="home-stat"><strong ref={valueRef}>{value}</strong><span>{label}</span></div>;
}

function Home() {
  return (
    <>
      <section className="hero home-hero">
        <div className="hero-image" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">
              Professional cleaning and franchise
            </span>
            <h1>
              A perfect care for every
              <br />
              <em>kind of clean.</em>
            </h1>
            <p>
              Franchise opportunities, car care, home and office cleaning, gym hygiene and
              commercial services, thoughtfully planned for your space.
            </p>
            <div className="hero-buttons">
              <Button  to="/booking" >Book a service</Button>
              <Button to="/services" outline>
                Franchise Partner
              </Button>
            </div>
            {/* <div className="hero-proof">
              <ShieldCheck size={18} />
              <span>Founded in 2026 by Shakshi and Shubham</span>
            </div> */}
          </div>
          {/* <a className="hero-scroll" href="#service-lines">
            <span>Explore our services</span>
            <ArrowDown size={15} />
          </a> */}
        </div>
      </section>
      <section className="home-stats" aria-label="CleanXcarshine at a glance">
        <div className="home-stats-grid">
          <AnimatedStat value="8,00+" label="Services Completed" />
          <AnimatedStat value="1,000+" label="Happy Customers" />
          <AnimatedStat value="15+" label="Franchises" />
          <AnimatedStat value="4.9/5" label="Average rating" />
        </div>
      </section>
      <section id="service-lines" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="One service partner"
            title="Cleaning solutions for every setting"
            link="See all services"
            to="/services"
          />
          <div className="category-grid">
            {serviceCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
      <ProcessSection compact />
      <section className="section soft">
        <div className="container">
          <SectionHeading
            eyebrow="From the gallery"
            title="A look at the work we do"
            link="Explore service imagery"
            to="/gallery"
          />
          <GalleryGrid compact />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Pricing, clearly scoped"
            title="A quote that fits your service"
            link="View pricing approach"
            to="/pricing"
          />
          <PricingPreview />
        </div>
      </section>
      <section className="franchise-banner">
        <div className="container franchise-banner-inner">
          <div>
            <span className="eyebrow eyebrow-light">
              Grow with CleanXcarshine
            </span>
            <h2>
              Build a cleaning business
              <br />
              <em>with a partner beside you.</em>
            </h2>
            <p>
              Explore franchise models across automobile, residential, gym and
              commercial cleaning.
            </p>
          </div>
          <Button to="/franchise" outline>
            Become a franchise partner
          </Button>
        </div>
      </section>
      <section className="section review-section">
        <div className="container">
          <SectionHeading
            eyebrow="Customer feedback"
            title="Care worth sharing"
          />
          <ReviewCarousel reviews={[...publishedReviews, ...reviewSamples]} />
        </div>
      </section>
      <FAQPreview />
      <CTA />
    </>
  );
}

function About() {
  return (
    <>
      <Intro
        eyebrow="Our story"
        title="A passion for cleaning, handled with care."
        copy="CleanXcarshine Carwash was founded in 2026 by Shakshi and Shubham. The company serves vehicles, homes, workplaces, gyms and commercial spaces."
      />
      <section className="section">
        <div className="container editorial-grid">
          <SmartImage
            className="editorial-photo"
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=82"
            alt="Illustrative clean modern workspace"
          />
          <div className="editorial-copy">
            <span className="eyebrow">
              
            </span>
            <h2>One thoughtful standard across different spaces.</h2>
            <p>
              CleanXcarshine brings professional car care and cleaning services
              together under one company. We focus on understanding each
              customerâ€™s needs, agreeing a clear scope and checking the work
              before handover.
            </p>
            <p>
              Our approach adapts to the service. A vehicle wash, a home
              upholstery clean, gym maintenance and a commercial site each need
              their own process.
            </p>
            <Button to="/services">Explore our services</Button>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <SectionHeading
            eyebrow="How we work"
            title="The same care, with a process for each setting"
          />
          <div className="feature-grid">
            {[
              [
                "01",
                "Understand the need",
                "Start with the vehicle, material, facility or site requirements.",
              ],
              [
                "02",
                "Agree the scope",
                "Confirm suitable methods, inclusions, access and quotation before work.",
              ],
              [
                "03",
                "Check the result",
                "Review completed work against the agreed service before handover.",
              ],
            ].map(([n, title, copy]) => (
              <article className="feature" key={n}>
                <span>{n}</span>
                <CheckCircle2 />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

function ServicesPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const categoryTabsRef = useRef<HTMLDivElement>(null);
  const initial = new URLSearchParams(location.search).get("category") || "all";
  const active = serviceCategories.some((item) => item.id === initial)
    ? initial
    : "all";
  useEffect(() => {
    const tabs = categoryTabsRef.current;
    const selected = tabs?.querySelector<HTMLButtonElement>(
      'button[aria-pressed="true"]',
    );
    if (!tabs || !selected) return;
    const tabsRect = tabs.getBoundingClientRect();
    const selectedRect = selected.getBoundingClientRect();
    const desiredLeft =
      tabs.scrollLeft +
      selectedRect.left -
      tabsRect.left -
      (tabs.clientWidth - selected.clientWidth) / 2;
    const left = Math.max(
      0,
      Math.min(desiredLeft, tabs.scrollWidth - tabs.clientWidth),
    );
    tabs.scrollTo({ left, behavior: "smooth" });
  }, [active]);
  const visible =
    active === "all"
      ? services
      : services.filter((service) => service.category === active);
  const setCategory = (value: string) =>
    navigate(value === "all" ? "/services" : `/services?category=${value}`, {
      replace: true,
    });
  return (
    <>
      <Intro
        eyebrow="Our services"
        title="The right clean for the job."
        copy="Choose a service family to explore. Scope, schedule and price are confirmed with CleanXcarshine before any work is booked."
      />
      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div
              ref={categoryTabsRef}
              className="filter-tabs service-category-filters"
              aria-label="Filter services"
            >
              <button
                className={active === "all" ? "active" : ""}
                aria-pressed={active === "all"}
                onClick={() => setCategory("all")}
              >
                All services
              </button>
              {serviceCategories.map((category) => (
                <button
                  key={category.id}
                  className={active === category.id ? "active" : ""}
                  aria-pressed={active === category.id}
                  onClick={() => setCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
          {active !== "all" && (
            <CategoryIntro
              category={serviceCategories.find((item) => item.id === active)!}
            />
          )}
          <div className="service-grid all-services">
            {visible.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          {active === "automotive" && (
            <div className="fleet-note">
              <Truck />
              <div>
                <h2>Fleet and commercial vehicle care</h2>
                <p>
                  Container, bus, truck and other heavy vehicle cleaning can be
                  scoped for single visits or fleet schedules. Request a site
                  and volume quote.
                </p>
                <Button to="/booking?service=container-cleaning">
                  Request a fleet quote
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}
function CategoryIntro({
  category,
}: {
  category: (typeof serviceCategories)[number];
}) {
  return (
    <div className="category-intro">
      <SmartImage
        src={category.image}
        alt={`${category.name} illustrative image`}
      />
      <div>
        <span className="eyebrow">Service family</span>
        <h2>{category.name}</h2>
        <p>{category.summary}</p>
        {category.id === "commercial" && (
          <p>
            One-time cleaning, scheduled maintenance and customized commercial
            service packages are available by quotation.
          </p>
        )}
        {category.id === "gym" && (
          <p>
            Ask about regular maintenance plans for equipment, floors, mirrors,
            locker rooms and washrooms.
          </p>
        )}
        {category.id === "residential-office" && (
          <p>
            Home and office requirements can be scoped as a single visit or
            scheduled service.
          </p>
        )}
      </div>
    </div>
  );
}

function ServiceDetails() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;
  const category = serviceCategories.find(
    (item) => item.id === service.category,
  )!;
  const pricingItem = pricing.find(
    (item) => item.serviceSlug === service.slug,
  )!;
  const processKey =
    service.category === "residential-office"
      ? service.slug.includes("office") ||
        service.slug === "workstation-cleaning"
        ? "office"
        : "residential"
      : service.category;
  return (
    <>
      <Intro
        eyebrow={category.name}
        title={service.name}
        copy={service.shortDescription}
      />
      <section className="section">
        <div className="container detail-grid">
          <div className="detail-media">
            <SmartImage
              className="detail-image"
              src={service.image}
              alt={`${service.name} illustrative service image`}
            />
            <span>Illustrative service image</span>
          </div>
          <div className="detail-copy">
            <div className="detail-meta">
              <span>
                <Sparkles size={16} />
                Service tailored to scope
              </span>
              {service.duration && (
                <span>
                  <Clock3 size={16} />
                  {service.duration} estimate
                </span>
              )}
            </div>
            <h2>Care shaped around your requirements.</h2>
            <p>{service.description}</p>
            <h3>Benefits</h3>
            <ul className="check-list">
              {service.benefits.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <h3>Typical inclusions</h3>
            <ul className="check-list">
              {service.inclusions.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="price-note">
              {pricingItem.amount === null
                ? "Rate to be configured. Request a quote for current pricing."
                : `${formatINR(pricingItem.amount)} ${pricingItem.unit}`}
            </p>
            <Button to={`/booking?service=${service.slug}`}>
              Request this service
            </Button>
          </div>
        </div>
      </section>
      <ProcessSection category={processKey} />
      <CTA />
    </>
  );
}

function ProcessSection({
  compact = false,
  category: initial = "automotive",
}: {
  compact?: boolean;
  category?: string;
}) {
  const [category, setCategory] = useState<string>(initial);
  useEffect(() => setCategory(initial), [initial]);
  const steps = processByCategory[category] || processByCategory.automotive;
  return (
    <section
      id={compact ? "process-preview" : undefined}
      className={`section process-section ${compact ? "soft" : ""}`}
    >
      <div className="container">
        <SectionHeading
          eyebrow="Our professional cleaning process"
          title={
            compact
              ? "Planned around the work."
              : "A clear process from start to handover."
          }
          link={compact ? "See every process" : "Explore services"}
          to={compact ? "/process" : "/services"}
        />
        {!compact && (
          <div className="process-tabs">
            {processOptions.map((item) => (
              <button
                aria-pressed={category === item.id}
                className={category === item.id ? "active" : ""}
                key={item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
        <div className={`process-timeline ${compact ? "process-compact" : ""}`}>
          {steps.slice(0, compact ? 4 : undefined).map((step, index) => (
            <ProcessCard
              key={`${category}-${step.title}`}
              step={step}
              index={index}
            />
          ))}
        </div>
        {compact && (
          <div className="process-variants">
            {processOptions
              .filter((item) => item.id !== "automotive")
              .map((item) => (
                <button
                  key={item.id}
                  aria-pressed={category === item.id}
                  onClick={() => {
                    setCategory(item.id);
                    document
                      .getElementById("process-preview")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                >
                  {item.name}
                  <ArrowRight size={14} />
                </button>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
function ProcessCard({ step, index }: { step: ProcessStep; index: number }) {
  const Icon = processIcon[step.icon] || Check;
  return (
    <article className="process-step">
      <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="step-icon">
        <Icon size={20} />
      </div>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
    </article>
  );
}
function ProcessPage() {
  return (
    <>
      <Intro
        eyebrow="Our professional cleaning process"
        title="A process designed around each service."
        copy="Cleaning a vehicle, home, office, gym or commercial site calls for different preparation and checks. Choose a workflow to see the steps CleanXcarshine plans around."
      />
      <ProcessSection category="automotive" />
      <section className="section soft">
        <div className="container">
          <SectionHeading
            eyebrow="Service-specific workflows"
            title="Different settings, different care"
          />
          <div className="process-family-grid">
            {processOptions.map((category) => (
              <article key={category.id}>
                <span className="eyebrow">{category.name}</span>
                <h3>{processByCategory[category.id].length} planned steps</h3>
                <p>{processByCategory[category.id][0].description}</p>
                <Link
                  to={`/services?category=${category.id === "residential" || category.id === "office" ? "residential-office" : category.id}`}
                >
                  View services <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

function GalleryGrid({ compact = false }: { compact?: boolean }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const categories = galleryCategories;
  const featuredCategories = [
    "Car Washing",
    "Residential Cleaning",
    "Gym Cleaning",
    "Commercial Cleaning",
  ];
  const featured = featuredCategories
    .map((category) => gallery.find((item) => item.category === category))
    .filter((item): item is (typeof gallery)[number] => Boolean(item));
  const selected =
    activeCategory === "All"
      ? featured
      : gallery.filter((item) => item.category === activeCategory);
  const visible = compact ? selected.slice(0, 4) : selected;
  const close = () => setActive(null);
  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight")
        setActive((i) => (i! + 1) % visible.length);
      if (event.key === "ArrowLeft")
        setActive((i) => (i! - 1 + visible.length) % visible.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, visible.length]);
  return (
    <>
      <div className="filter-bar gallery-filters">
        <div className="filter-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="gallery-grid">
        {visible.map((item, index) => (
          <button
            className="gallery-item"
            key={item.title}
            onClick={() => setActive(index)}
            aria-label={`View illustrative image: ${item.title}`}
          >
            <SmartImage src={item.image} alt={item.alt} />
            <span>
              {item.title}
              <small>{item.category} Â· illustrative image</small>
            </span>
          </button>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="empty-message">
          There are no images in this category yet.
        </p>
      )}
      {active !== null && visible[active] && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${visible[active].title} image`}
          onClick={close}
        >
          <button
            className="lightbox-close"
            aria-label="Close image"
            onClick={close}
          >
            <X />
          </button>
          {visible.length > 1 && (
            <button
              className="lightbox-prev"
              aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              setActive((i) => (i! - 1 + visible.length) % visible.length);
            }}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          )}
          <figure onClick={(event) => event.stopPropagation()}>
            <SmartImage src={visible[active].image} alt={visible[active].alt} />
            <figcaption>
              <strong>{visible[active].title}</strong>
              <span>{visible[active].description}</span>
              <small>
                Illustrative image, not a verified CleanXcarshine project
              </small>
            </figcaption>
          </figure>
          {visible.length > 1 && (
            <button
              className="lightbox-next"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                setActive((i) => (i! + 1) % visible.length);
              }}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
function PricingPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>(serviceCategories[0].id);
  const category = serviceCategories.find((item) => item.id === activeCategory)!;
  return (
    <>
      <Intro
        eyebrow="Pricing"
        title="Straightforward starting rates."
        copy="Browse services by category to compare starting rates and choose the right option for your vehicle, home or workplace."
      />
      <section className="section">
        <div className="container pricing-disclaimer">
          <ShieldCheck />
          <div>
            <strong>Rates tailored to your service</strong>
            <p>
              Listed rates are starting prices. The final amount depends on the
              service scope, size, condition, access and quantity.
            </p>
          </div>
        </div>
        <div className="container">
          <div className="filter-bar pricing-filters" aria-label="Pricing categories">
            {serviceCategories.map((item) => (
              <button
                key={item.id}
                aria-pressed={activeCategory === item.id}
                className={activeCategory === item.id ? "active" : ""}
                onClick={() => setActiveCategory(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <PricingCategory category={activeCategory} title={category.name} />
        </div>
      </section>
      <CTA />
    </>
  );
}
function PricingCategory({
  category,
  title,
}: {
  category: ServiceCategoryId;
  title: string;
}) {
  const items = pricing.filter((item) => item.category === category);
  return (
    <section className="pricing-category">
      <div className="pricing-category-head">
        <span className="eyebrow">Pricing category</span>
        <h2>{title}</h2>
      </div>
      <PricingCarousel category={category} items={items} />
    </section>
  );
}

function PricingCarousel({ category, items }: { category: ServiceCategoryId; items: typeof pricing }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    carouselRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [category]);
  const scroll = (direction: -1 | 1) => {
    carouselRef.current?.scrollBy({
      left: direction * carouselRef.current.clientWidth,
      behavior: "smooth",
    });
  };
  return (
    <div className="pricing-carousel-shell">
      {/* <div className="pricing-carousel-controls" aria-label="Pricing carousel controls">
        <button type="button" aria-label="Previous services" onClick={() => scroll(-1)} disabled={items.length <= 1}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next services" onClick={() => scroll(1)} disabled={items.length <= 1}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div> */}
      <div className="pricing-card-grid" ref={carouselRef}>
        {items.map((item) => {
          const service = getService(item.serviceSlug);
          if (!service) return null;
          return (
            <article className="pricing-service-card" key={item.serviceSlug}>
              <div className="pricing-card-image">
                <SmartImage src={service.image} alt={`${service.name} service`} />
                <span className="pricing-card-category">{serviceCategories.find((entry) => entry.id === category)?.name}</span>
                <h3><span aria-hidden="true"><Sparkles size={17} /></span>{service.name}</h3>
              </div>
              <div className="pricing-card-body">
                <p className="pricing-card-description">{service.shortDescription}</p>
                <ul>
                  {service.inclusions.slice(0, 3).map((inclusion) => (
                    <li key={inclusion}><Check size={15} aria-hidden="true" />{inclusion}</li>
                  ))}
                </ul>
                <div className="pricing-card-rate">
                  <span>Starting rate</span>
                  <strong>{item.amount === null ? "Custom quote" : formatINR(item.amount)}</strong>
                </div>
                <Button to={`/booking?service=${item.serviceSlug}`}>
                  {item.quoteOnly ? "Request a quote" : "Book this service"}<ArrowRight size={16} />
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function PricingPreview() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>(serviceCategories[0].id);
  const category = serviceCategories.find((item) => item.id === activeCategory)!;
  const items = pricing.filter((item) => item.category === activeCategory);
  return (
    <>
      <div className="filter-bar pricing-filters" aria-label="Pricing categories">
        {serviceCategories.map((item) => (
          <button key={item.id} type="button" aria-pressed={activeCategory === item.id} className={activeCategory === item.id ? "active" : ""} onClick={() => setActiveCategory(item.id)}>
            {item.name}
          </button>
        ))}
      </div>
      <div className="pricing-category-head pricing-preview-heading"><span className="eyebrow">Starting rates</span><h2>{category.name}</h2></div>
      <PricingCarousel category={activeCategory} items={items} />
    </>
  );
}

function FranchisePage() {
  return (
    <>
      <section className="franchise-hero">
        <div className="container franchise-hero-grid">
          <div>
            <span className="eyebrow eyebrow-light">Franchise opportunity</span>
            <h1>Build your own cleaning business with CleanXcarshine.</h1>
            <p>
              Explore a franchise opportunity across professional automobile
              care, residential and office cleaning, gym cleaning and commercial
              services.
            </p>
            <a className="button" href="#franchise-application">
              Apply for franchise <ArrowRight size={16} />
            </a>
          </div>
          <SmartImage
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=82"
            alt="Illustrative professional workplace"
            eager
          />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why explore CleanXcarshine"
            title="Multiple service lines, one operating partner"
          />
          <div className="feature-grid franchise-benefits">
            {[
              [
                "01",
                "Multiple service categories",
                "Build around automobile, residential, gym or commercial cleaning services.",
              ],
              [
                "02",
                "Business guidance",
                "Discuss operating routines, customer handling and service setup.",
              ],
              [
                "03",
                "Training and work processes",
                "Learn service workflows and quality checks suited to each category.",
              ],
              [
                "04",
                "Brand and marketing support",
                "Explore brand identity and marketing support as part of the franchise discussion.",
              ],
            ].map(([n, title, copy]) => (
              <article className="feature" key={n}>
                <span>{n}</span>
                <CheckCircle2 />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <SectionHeading
            eyebrow="Possible models"
            title="Find a model to discuss"
          />
          <div className="model-grid">
            {[
              [
                "Automobile care",
                "Car washing, detailing, bike and commercial vehicle care",
              ],
              [
                "Home and workplace",
                "Residential and office cleaning services",
              ],
              [
                "Gym and commercial",
                "Facility hygiene and commercial cleaning",
              ],
              [
                "Multi-service",
                "A combination of CleanXcarshine service categories",
              ],
            ].map(([title, copy]) => (
              <article key={title}>
                <span className="eyebrow">Franchise model</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <span className="model-note">
                  Terms, investment and territory are to be discussed.
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Franchise process"
            title="A considered path from enquiry to launch"
          />
          <div className="franchise-steps">
            {[
              "Submit franchise application",
              "Initial discussion",
              "Location and market evaluation",
              "Business model and investment discussion",
              "Agreement and documentation",
              "Training and operational setup",
              "Equipment and team preparation",
              "Launch and ongoing support",
            ].map((step, index) => (
              <article key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container franchise-guide">
          <div>
            <span className="eyebrow">Franchise work guide</span>
            <h2>Run consistent service operations.</h2>
            <p>
              Workflows cover enquiry management, scheduling, customer intake,
              scope and quotation, team allocation, service delivery, quality
              inspection, customer handover, payment, feedback and follow-up.
            </p>
          </div>
          <ProcessCard
            step={{
              title: "Customer to completion",
              description:
                "Use the workflow relevant to the selected service line, with inspection and handover at each site.",
              icon: "check",
            }}
            index={0}
          />
        </div>
      </section>
      <section id="franchise-application" className="section">
        <div className="container franchise-form-layout">
          <div>
            <span className="eyebrow">Start a conversation</span>
            <h2>Apply to become a franchise partner.</h2>
            <p>
              Share a few details. CleanXcarshine will review your enquiry and
              follow up for an initial discussion.
            </p>
          </div>
          <FranchiseForm />
        </div>
      </section>
    </>
  );
}

function FranchiseForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
    state: "",
    category: "",
    investmentRange: "",
    preferredLocation: "",
    existingBusiness: "",
    experience: "",
    message: "",
  });
  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!validIndiaMobile(form.mobile)) {
      setError(
        "Enter a valid 10-digit Indian mobile number, optionally with +91.",
      );
      return;
    }
    setLoading(true);
    try {
      await submitRequest("franchise", form);
      setSent(true);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "The application could not be sent. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  if (sent)
    return (
      <div className="form-confirmation" role="status">
        <CheckCircle2 />
        <h3>Application sent</h3>
        <p>
          Thank you. CleanXcarshine has received your franchise enquiry and will
          follow up.
        </p>
      </div>
    );
  return (
    <form className="simple-form franchise-form" onSubmit={submit}>
      <div className="form-grid">
        <Field
          label="Full name"
          value={form.name}
          onChange={(v) => update("name", v)}
          required
        />
        <Field
          label="Mobile number"
          value={form.mobile}
          onChange={(v) => update("mobile", v)}
          type="tel"
          required
          placeholder="10-digit Indian number"
        />
        <Field
          label="Email address"
          value={form.email}
          onChange={(v) => update("email", v)}
          type="email"
          required
        />
        <Field
          label="City"
          value={form.city}
          onChange={(v) => update("city", v)}
          required
        />
        <Field
          label="State"
          value={form.state}
          onChange={(v) => update("state", v)}
          required
        />
        <SelectField
          label="Preferred franchise category"
          value={form.category}
          onChange={(v) => update("category", v)}
          required
          options={[
            "Automobile care",
            "Residential and office cleaning",
            "Gym cleaning",
            "Commercial cleaning",
            "Multi-service cleaning",
          ]}
        />
        <Field
          label="Available investment range"
          value={form.investmentRange}
          onChange={(v) => update("investmentRange", v)}
          required
          placeholder="Share a range or enter 'to discuss'"
        />
        <Field
          label="Preferred location"
          value={form.preferredLocation}
          onChange={(v) => update("preferredLocation", v)}
          required
        />
        <SelectField
          label="Existing business?"
          value={form.existingBusiness}
          onChange={(v) => update("existingBusiness", v)}
          required
          options={["Yes", "No"]}
        />
      </div>
      <label className="field">
        <span>Relevant experience</span>
        <textarea
          rows={3}
          value={form.experience}
          onChange={(event) => update("experience", event.target.value)}
        />
      </label>
      <label className="field">
        <span>Additional message</span>
        <textarea
          rows={4}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
        />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button" disabled={loading}>
        {loading ? "Sending applicationâ€¦" : "Submit franchise application"}{" "}
        <ArrowRight size={16} />
      </button>
      <p className="form-note">
        No investment amount, return, territory or eligibility term is promised
        on this page.
      </p>
    </form>
  );
}

function BookingPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialService = getService(params.get("service"));
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    vehicleBrand: "",
    vehicleModel: "",
    service: initialService?.slug || "",
    category: initialService?.category || params.get("category") || "",
    date: "",
    time: "",
    requirements: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!validIndiaMobile(form.mobile)) {
      setError(
        "Enter a valid 10-digit Indian mobile number, optionally with +91.",
      );
      return;
    }
    if (
      form.date &&
      new Date(`${form.date}T00:00:00`) < new Date(new Date().toDateString())
    ) {
      setError("Choose today or a future date.");
      return;
    }
    setLoading(true);
    try {
      await submitRequest("booking", form);
      setSent(true);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "The appointment request could not be sent. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  if (sent)
    return (
      <section className="confirmation">
        <div className="confirmation-mark">
          <Check />
        </div>
        <span className="eyebrow">Request received</span>
        <h1>Thank you, {form.name}.</h1>
        <p>
          Your service request was submitted. The CleanXcarshine team will
          follow up to confirm scope, price and availability.
        </p>
        <Button to="/track-order">Track your service</Button>
      </section>
    );
  return (
    <>
      <Intro
        eyebrow="Book a service"
        title="Tell us what needs attention."
        copy="Send an appointment request. CleanXcarshine will follow up to confirm the service scope, current price and availability."
      />
      <section className="section">
        <div className="container booking-layout">
          <form className="booking-form" onSubmit={submit}>
            <div className="form-section">
              <span className="step-number">01</span>
              <div>
                <h2>Your details</h2>
                <p>Share a way for the team to get back to you.</p>
              </div>
            </div>
            <div className="form-grid">
              <Field
                label="Full name"
                value={form.name}
                onChange={(v) => update("name", v)}
                required
              />
              <Field
                label="Mobile number"
                value={form.mobile}
                onChange={(v) => update("mobile", v)}
                type="tel"
                required
              />
              <Field
                label="Email address"
                value={form.email}
                onChange={(v) => update("email", v)}
                type="email"
              />
              <SelectField
                label="Service category"
                value={form.category}
                onChange={(v) => {
                  update("category", v);
                  update("service", "");
                }}
                options={serviceCategories.map((item) => item.id)}
                labels={serviceCategories.map((item) => item.name)}
              />
              <SelectField
                label="Service"
                value={form.service}
                onChange={(v) => update("service", v)}
                options={services
                  .filter(
                    (item) => !form.category || item.category === form.category,
                  )
                  .map((item) => item.slug)}
                labels={services
                  .filter(
                    (item) => !form.category || item.category === form.category,
                  )
                  .map((item) => item.name)}
              />
              <Field
                label="Vehicle brand (if applicable)"
                value={form.vehicleBrand}
                onChange={(v) => update("vehicleBrand", v)}
              />
              <Field
                label="Vehicle model (if applicable)"
                value={form.vehicleModel}
                onChange={(v) => update("vehicleModel", v)}
              />
              <Field
                label="Preferred date"
                value={form.date}
                onChange={(v) => update("date", v)}
                type="date"
                min={todayLocal()}
                required
              />
              <Field
                label="Preferred time"
                value={form.time}
                onChange={(v) => update("time", v)}
                type="time"
                required
              />
            </div>
            <label className="field">
              <span>Additional requirements</span>
              <textarea
                rows={4}
                value={form.requirements}
                onChange={(event) => update("requirements", event.target.value)}
                placeholder="Vehicle, property or site details that will help us prepare"
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button className="button" disabled={loading}>
              {loading ? "Sending requestâ€¦" : "Send appointment request"}{" "}
              <ArrowRight size={16} />
            </button>
            <p className="form-note">
              The request is sent only when an appointment endpoint is
              configured. Submission does not itself confirm a booking.
            </p>
          </form>
          <aside className="booking-summary">
            <span className="eyebrow eyebrow-light">What happens next</span>
            <h2>
              Scope first.
              <br />
              Then confirm.
            </h2>
            <p>
              CleanXcarshine will confirm the requested service, final quote and
              appointment availability with you.
            </p>
            <div className="summary-note">
              <ShieldCheck size={17} />
              <span>
                No appointment is confirmed until CleanXcarshine responds.
              </span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await submitRequest("contact", form);
      setSent(true);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Your message could not be sent. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Intro
        eyebrow="Contact CleanXcarshine"
        title="We're ready to understand the work."
        copy="Send a service enquiry. CleanXcarshine will follow up to discuss requirements and next steps."
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            {sent ? (
              <div className="form-confirmation">
                <CheckCircle2 />
                <h2>Message received</h2>
                <p>Thank you. CleanXcarshine received your enquiry.</p>
              </div>
            ) : (
              <form className="simple-form" onSubmit={submit}>
                <h2>Send an enquiry</h2>
                <Field
                  label="Name"
                  value={form.name}
                  onChange={(v) => update("name", v)}
                  required
                />
                <Field
                  label="Email"
                  value={form.email}
                  onChange={(v) => update("email", v)}
                  type="email"
                  required
                />
                <Field
                  label="Mobile number"
                  value={form.mobile}
                  onChange={(v) => update("mobile", v)}
                  type="tel"
                />
                <label className="field">
                  <span>
                    Message <b>*</b>
                  </span>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    required
                  />
                </label>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <button className="button" disabled={loading}>
                  {loading ? "Sendingâ€¦" : "Send enquiry"}{" "}
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
          <div className="contact-info">
            <div className="info-row">
              <Building2 size={20} />
              <div>
                <strong>Company</strong>
                <p>
                  
                  <br />
                  CleanXcarshine Carwash
                </p>
              </div>
            </div>
            <div className="map-placeholder">
              <MapPinIcon />
              <span>
                Business address and contact details
                <br />
                will be added when confirmed by CleanXcarshine.
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function MapPinIcon() {
  return <Building2 size={24} />;
}

const orderStages: OrderStatus[] = [
  "Order Received",
  "Booking Confirmed",
  "Customer Intake",
  "Service in Progress",
  "Quality Inspection",
  "Ready for Handover",
  "Completed",
];
function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] =
    useState<Awaited<ReturnType<typeof lookupOrder>>>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setOrder(null);
    setSearched(false);
    setError("");
    if (!orderId.trim()) {
      setError("Enter your order ID.");
      return;
    }
    setLoading(true);
    try {
      setOrder(await lookupOrder(orderId));
      setSearched(true);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "The order status could not be retrieved.",
      );
    } finally {
      setLoading(false);
    }
  };
  const statusIndex = order ? orderStages.indexOf(order.currentStatus) : -1;
  return (
    <>
      <Intro
        eyebrow="Track your order"
        title="Track your service."
        copy="Enter your order ID to check your service status. Tracking is available when the CleanXcarshine order API is connected."
      />
      <section className="section">
        <div className="container tracking-layout">
          <form className="track-search" onSubmit={submit}>
            <span className="eyebrow">Order status</span>
            <h2>Find your service</h2>
            <label className="field">
              <span>Order ID</span>
              <input
                value={orderId}
                onChange={(event) => setOrderId(event.target.value)}
                placeholder="Enter your order ID"
                required
                autoComplete="off"
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button className="button" disabled={loading}>
              {loading ? "Checkingâ€¦" : "Track order"} <Search size={16} />
            </button>
            <p className="form-note">
              Order ID only. The result displays service status and no customer
              contact details.
            </p>
          </form>
          <div className="tracking-result" aria-live="polite">
            {order ? (
              <>
                <div className="tracking-top">
                  <div>
                    <span className="eyebrow">Order {order.orderId}</span>
                    <h2>{order.selectedService}</h2>
                    <p>
                      {order.serviceCategory} Â· Scheduled{" "}
                      {order.scheduledServiceDate}
                    </p>
                  </div>
                  <span
                    className={`status-pill ${["Cancelled", "On Hold"].includes(order.currentStatus) ? "status-alert" : ""}`}
                  >
                    {order.currentStatus}
                  </span>
                </div>
                <div className="order-facts">
                  <div>
                    <small>Booking date</small>
                    <strong>{order.bookingDate}</strong>
                  </div>
                  <div>
                    <small>Service date</small>
                    <strong>{order.scheduledServiceDate}</strong>
                  </div>
                </div>
                {["Cancelled", "On Hold"].includes(order.currentStatus) ? (
                  <div className="order-alert">
                    <Activity />
                    <div>
                      <strong>{order.currentStatus}</strong>
                      <p>
                        {order.customerMessage ||
                          "Contact CleanXcarshine for an update on this service."}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="timeline">
                    {orderStages.map((stage, index) => (
                      <div
                        className={`timeline-item ${index < statusIndex ? "done" : ""} ${index === statusIndex ? "current" : ""}`}
                        key={stage}
                      >
                        <span>
                          {index < statusIndex ? (
                            <Check size={14} />
                          ) : (
                            index + 1
                          )}
                        </span>
                        <div>
                          <strong>{stage}</strong>
                          {index === statusIndex && (
                            <small>
                              Current status
                              {order.customerMessage
                                ? ` Â· ${order.customerMessage}`
                                : ""}
                            </small>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : searched ? (
              <div className="empty-state">
                <Search />
                <h3>Order not found</h3>
                <p>
                  Check your order ID or contact CleanXcarshine for assistance.
                </p>
              </div>
            ) : (
              <div className="empty-state">
                <Activity />
                <h3>Your status will appear here</h3>
                <p>Submit an order ID to look up a current service update.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function GalleryPage() {
  return (
    <>
      <Intro
        eyebrow="Illustrative service gallery"
        title="See the kinds of cleaning we offer."
        copy="Photographs are illustrative stock imagery for service categories. They do not represent completed CleanXcarshine customer projects."
      />
      <section className="section">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>
      <CTA />
    </>
  );
}

function FAQList({ preview = false }: { preview?: boolean }) {
  const [open, setOpen] = useState<number | null>(preview ? 0 : null);
  const items = preview ? faqs.slice(0, 4) : faqs;
  return (
    <div className="faq-list">
      {items.map(([question, answer], index) => (
        <div className={`faq ${open === index ? "open" : ""}`} key={question}>
          <button
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? null : index)}
          >
            <span>{question}</span>
            {open === index ? <X size={17} /> : <ChevronDown size={17} />}
          </button>
          {open === index && <p>{answer}</p>}
        </div>
      ))}
    </div>
  );
}
function FAQPreview() {
  return (
    <section className="section">
      <div className="container faq-preview-layout">
        <div>
          <span className="eyebrow">Common questions</span>
          <h2>Useful details before you book.</h2>
          {/* <Link to="/faq" className="text-link">
            Visit all FAQs <ArrowRight size={15} />
          </Link> */}
        </div>
        <FAQList preview />
      </div>
    </section>
  );
}
function FAQPage() {
  return (
    <>
      <Intro
        eyebrow="Helpful details"
        title="Frequently asked questions."
        copy="Answers about CleanXcarshine services, pricing, appointments and tracking."
      />
      <section className="section">
        <div className="container faq-list">
          <FAQList />
        </div>
      </section>
      <CTA />
    </>
  );
}

function TermsPage({ title }: { title: string }) {
  const privacy = title.toLowerCase().includes("privacy");
  return (
    <>
      <Intro
        eyebrow="CleanXcarshine Carwash"
        title={title}
        copy={
          privacy
            ? "How information entered on this website is handled."
            : "Information about using this website and requesting services."
        }
      />
      <section className="section legal">
        <div className="container">
          {privacy ? (
            <>
              <h2>Information you submit</h2>
              <p>
                Booking, contact and franchise forms collect the details you
                enter so CleanXcarshine can respond to the request. Those
                details are sent only when the matching endpoint is configured.
                Form handling, storage, access and deletion are controlled by
                the connected endpoint operator.
              </p>
              <h2>Order tracking</h2>
              <p>
                Order tracking sends the order ID to the configured tracking
                endpoint. The website displays only service and status
                information returned by that endpoint. The endpoint should not
                return personal customer information.
              </p>
              <h2>Questions</h2>
              <p>
                Contact details have not been supplied for publication. Use the
                website contact form when it is connected.
              </p>
            </>
          ) : (
            <>
              <h2>Service requests</h2>
              <p>
                Appointment and franchise forms are enquiries, not confirmed
                bookings or franchise agreements. CleanXcarshine will confirm
                service scope, availability and any applicable terms directly.
              </p>
              <h2>Pricing</h2>
              <p>
                Pricing shown as â€œto be configuredâ€ is not a price offer.
                CleanXcarshine will provide a service quote before confirming
                work.
              </p>
              <h2>Website content</h2>
              <p>
                Gallery images are illustrative stock imagery and are not
                represented as completed CleanXcarshine projects.
              </p>
              <h2>Company</h2>
              <p>
                CleanXcarshine Carwash is operated by SNTCleanXcarshine GROUP
                PRIVATE LIMITED.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
function NotFound() {
  return (
    <section className="not-found">
      <span className="eyebrow">404</span>
      <h1>That page is not here.</h1>
      <p>Explore CleanXcarshine services or return to the home page.</p>
      <div className="hero-buttons">
        <Button to="/">Back home</Button>
        <Button to="/services" outline>
          Browse services
        </Button>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  required = false,
  type = "text",
  placeholder = "",
  min,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
  placeholder?: string;
  min?: string;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && (
          <>
            {" "}
            <b>*</b>
          </>
        )}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        placeholder={placeholder}
        min={min}
      />
    </label>
  );
}
function SelectField({
  label,
  value,
  onChange,
  options,
  labels,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  labels?: string[];
  required?: boolean;
}) {
  const mustChoose =
    required || label === "Service" || label === "Service category";
  return (
    <label className="field">
      <span>
        {label}
        {mustChoose && (
          <>
            {" "}
            <b>*</b>
          </>
        )}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={mustChoose}
      >
        <option value="">Select an option</option>
        {options.map((option, index) => (
          <option key={option} value={option}>
            {labels?.[index] || option}
          </option>
        ))}
      </select>
    </label>
  );
}
function validIndiaMobile(value: string) {
  const digits = value.replace(/\D/g, "");
  return (
    (digits.length === 10 && /^[6-9]/.test(digits)) ||
    (digits.length === 12 &&
      digits.startsWith("91") &&
      /^[6-9]/.test(digits.slice(2)))
  );
}
function todayLocal() {
  return new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/franchise" element={<FranchisePage />} />
        <Route path="/track-order" element={<TrackOrderPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route
          path="/terms"
          element={<TermsPage title="Terms and conditions" />}
        />
        <Route
          path="/privacy"
          element={<TermsPage title="Privacy information" />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
