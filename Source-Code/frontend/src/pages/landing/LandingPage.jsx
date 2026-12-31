import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Camera,
  MapPin,
  Map,
  Brain,
  Video,
  ScanSearch,
  BarChart3,
  ShieldCheck,
  Zap,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Menu,
  X
} from "lucide-react";

import About from "./About";
import Footer from "../../components/Footer";
import BrandLogo from "../../components/BrandLogo";

import "./LandingPage.css";

import road1 from "../../assets/road1.webp";
import road2 from "../../assets/road2.jpg";
import road3 from "../../assets/road3.avif";
import road4 from "../../assets/road4.jpg";

const slides = [
  { src: road1, label: "Damaged road surface inspection" },
  { src: road2, label: "AI pothole detection preview" },
  { src: road3, label: "Close-up pothole road defect" },
  { src: road4, label: "Rural highway road condition" }
];

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#benefits" }
];

function LandingPage() {

  const location = useLocation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTopButton, setShowTopButton] = useState(false);

  // Automatic Image Slider (resets interval on manual change & pauses on hover)
  useEffect(() => {
    if (isPaused) return undefined;

    const slider = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(slider);
  }, [currentSlide, isPaused]);

  // Sticky navbar background & Back-to-Top visibility
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      setShowTopButton(y > 400);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to hash section when navigated with a hash (e.g. /#about)
  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (location.pathname === "/" && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.hash]);

  // Close mobile menu when pressing Escape
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  // Features
  const features = [
    {
      icon: Camera,
      title: "Detect Road Defects",
      description:
        "Identify potholes, cracks and other road damages using YOLO AI.",
      href: "#how-it-works"
    },
    {
      icon: MapPin,
      title: "Track Locations",
      description:
        "Get accurate GPS coordinates of detected road defects.",
      href: "#how-it-works"
    },
    {
      icon: Map,
      title: "View on Map",
      description:
        "Explore detected road issues on an interactive map.",
      href: "#about"
    },
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description:
        "Analyze road conditions with advanced AI models.",
      href: "#about"
    }
  ];

  // How It Works
  const workflow = [
    {
      icon: Video,
      title: "Capture Video",
      description:
        "Record road videos using our mobile application."
    },
    {
      icon: ScanSearch,
      title: "AI Detection",
      description:
        "Our AI model detects potholes and road defects."
    },
    {
      icon: MapPin,
      title: "Map & Locate",
      description:
        "View exact geographical locations on the map."
    },
    {
      icon: BarChart3,
      title: "Analyze & Plan",
      description:
        "View inspection results for better road maintenance."
    }
  ];

  // Benefits
  const benefits = [
    {
      icon: ShieldCheck,
      title: "AI-Powered Accuracy",
      description: "Automated road defect identification."
    },
    {
      icon: Zap,
      title: "Real-Time Updates",
      description: "Efficient road inspection information."
    },
    {
      icon: MapPin,
      title: "Interactive Mapping",
      description: "Accurate geographical visualization."
    },
    {
      icon: Smartphone,
      title: "Public Safety First",
      description: "Supporting safer and better roads."
    }
  ];

  // Previous Slide
  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  // Next Slide
  const nextSlide = () => {
    setCurrentSlide(
      (prev) => (prev + 1) % slides.length
    );
  };

  // Keyboard support for Hero slider
  const handleHeroKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      previousSlide();
    } else if (e.key === "ArrowRight") {
      nextSlide();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="landing-page" id="home">

      {/* TOP NAVIGATION BAR */}

      <header
        className={`landing-navbar ${isScrolled ? "scrolled" : ""}`}
      >
        <a
          href="#home"
          className="nav-brand"
          onClick={() => setMenuOpen(false)}
        >
          <BrandLogo size={34} textSize="md" variant="light" />
        </a>

        <nav
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Primary navigation"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="hero-login">
            <span>Login</span>
            <ArrowRight size={17} />
          </Link>

          <button
            type="button"
            className="nav-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>

        {/* HERO SECTION */}

        <section
          className="hero-section"
          role="region"
          aria-label="PotholeGuard AI road inspection showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          onKeyDown={handleHeroKeyDown}
        >

          {slides.map((slide, index) => (
            <div
              key={slide.label}
              role="img"
              aria-label={slide.label}
              aria-hidden={currentSlide !== index}
              className={`hero-slide ${
                currentSlide === index ? "active" : ""
              }`}
              style={{
                backgroundImage: `url("${slide.src}")`
              }}
            />
          ))}

          <div className="hero-overlay"></div>

          <button
            type="button"
            className="slider-arrow prev"
            onClick={previousSlide}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>

          <div className="hero-content">

            <div className="hero-logo">
              <BrandLogo size={64} showText={false} variant="light" />
            </div>

            <h1>
              PotholeGuard <span>AI</span>
            </h1>

            <h2>
              AI-Based Road Inspection &amp; Pothole Mapping System
            </h2>

            <p>
              Detect <span>•</span> Map <span>•</span> Plan for Safer Roads
            </p>

            <Link to="/login" className="hero-button">
              Get Started <ArrowRight size={19} />
            </Link>

          </div>

          <button
            type="button"
            className="slider-arrow next"
            onClick={nextSlide}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>

          <div className="slider-dots" role="group" aria-label="Slide selector">

            {slides.map((slide, index) => (
              <button
                key={slide.label}
                type="button"
                className={
                  currentSlide === index
                    ? "slider-dot active-dot"
                    : "slider-dot"
                }
                onClick={() => setCurrentSlide(index)}
                aria-label={`Slide ${index + 1}: ${slide.label}`}
                aria-current={currentSlide === index ? "true" : undefined}
              />
            ))}

          </div>

        </section>

        {/* FEATURES SECTION */}

        <section className="features-section" id="features">

          <div className="section-title">
            <span></span>
            <h2>Powerful Features</h2>
            <span></span>
          </div>

          <p className="section-subtitle">
            Smart Tools for Smarter Road Management
          </p>

          <div className="features-grid">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="feature-card" key={feature.title}>

                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <a
                    href={feature.href}
                    className="feature-arrow"
                    aria-label={`Explore ${feature.title}`}
                  >
                    <ArrowRight size={18} />
                  </a>

                </div>
              );
            })}

          </div>

        </section>

        {/* HOW IT WORKS */}

        <section className="workflow-section" id="how-it-works">

          <div className="section-title light-title">
            <span></span>
            <h2>How It Works</h2>
            <span></span>
          </div>

          <p className="section-subtitle light-subtitle">
            A Simple 4-Step Process
          </p>

          <div className="workflow-grid">

            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="workflow-card" key={step.title}>

                  <div className="workflow-number">
                    {index + 1}
                  </div>

                  <div className="workflow-icon">
                    <Icon size={34} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </div>
              );
            })}

          </div>

        </section>

        {/* ABOUT SECTION */}

        <About />

        {/* BENEFITS SECTION */}

        <section className="benefits-section" id="benefits">

          <h2>
            Why Choose PotholeGuard <span>AI?</span>
          </h2>

          <p className="benefits-subtitle">
            Because Safer Roads Build a Stronger Tomorrow
          </p>

          <div className="benefits-grid">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div className="benefit-card" key={benefit.title}>

                  <Icon size={42} />

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>

                </div>
              );
            })}

          </div>

        </section>

        {/* CALL TO ACTION */}

        <section className="cta-section" id="cta">

          <div className="cta-content">

            <h2>Let&apos;s Build Safer Roads Together</h2>

            <p>
              Join hands with PotholeGuard AI for smarter,
              safer and smoother journeys.
            </p>

            <Link to="/login" className="cta-button">
              Get Started <ArrowRight size={19} />
            </Link>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <Footer />

      {/* BACK TO TOP BUTTON */}

      {showTopButton && (
        <button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}

    </div>
  );
}

export default LandingPage;
