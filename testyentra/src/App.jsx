import './App.css';

import {
  useEffect,
  useMemo,
  useState,
} from 'react';

const slides = [
  {
    title: 'Turn your Manual Testers into Automation Testers',
    points: ['Easy to use', 'No code Natural Language Processing', 'Begin automating in hours'],
    image: 'https://www.testyantraglobal.com/images/banner1.png',
  },
  {
    title: 'Automate Across Multiple Test Applications and Platforms',
    points: ['Web automation', 'Android and iOS', "Step based API's"],
    image: 'https://www.testyantraglobal.com/images/banner2.png',
  },
  {
    title: 'Scalable On-Demand Test Management Platform',
    points: ['Execute across cloud services', 'Automated test distribution', 'Emulators, simulators, and real devices'],
    image: 'https://www.testyantraglobal.com/images/banner3.png',
  },
]

const services = [
  {
    title: 'Software Testing Services (TaaS)',
    text: 'We offer cost-effective, reliable and scalable software testing services.',
    icon: 'https://www.testyantraglobal.com/images/Taas.png',
  },
  {
    title: 'IT Software Skills Enhancement',
    text: 'Our customized and curated training models help organizations elevate their IT quotient.',
    icon: 'https://www.testyantraglobal.com/images/IT.png',
  },
  {
    title: 'Deployment & Support Services',
    text: 'Our team of experts help you craft a winning IT strategy for your organization.',
    icon: 'https://www.testyantraglobal.com/images/DSS.png',
  },
  {
    title: 'Software Design & Development',
    text: 'We deliver IT solutions in a wide variety of verticals and elevate businesses to the next level.',
    icon: 'https://www.testyantraglobal.com/images/SDD.png',
  },
  {
    title: 'Crowd Testing',
    text: 'We offer comprehensive crowd-testing services, leveraging a global network of skilled testers.',
    icon: 'https://www.testyantraglobal.com/images/icons/crowdTesting.png',
  },
]

const articleCards = [
  {
    title: 'Comprehensive Guide to Developing Test Scripts for Software Testing',
    tag: 'Software Testing',
    image: 'https://www.testyantraglobal.com/images/blog/blog16.jpg',
    text: 'Effective software testing is essential for the delivery of high-quality software products.',
  },
  {
    title: 'Guidelines for Writing Effective Unit Tests',
    tag: 'Categories of Tests',
    image: 'https://www.testyantraglobal.com/images/blog/blog15.jpg',
    text: 'Learn effective unit testing techniques to enhance code quality and development speed.',
  },
  {
    title: 'Automation Testing Tools: Selenium, Cypress, Playwright, Robot Framework vs. FireFlink',
    tag: 'Test Data',
    image: 'https://www.testyantraglobal.com/images/blog/blog14.jpg',
    text: 'Dive into the specifics of renowned automation tools and compare practical differences.',
  },
]

const finalCounts = {
  countries: 7,
  clients: 60,
  members: 5000,
  engineers: 1200,
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)
  const [counts, setCounts] = useState({ countries: 0, clients: 0, members: 0, engineers: 0 })

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((value) => (value + 1) % slides.length)
    }, 4500)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const duration = 1600
    const frames = 60
    const stepTime = Math.floor(duration / frames)
    let frame = 0

    const timer = setInterval(() => {
      frame += 1
      const progress = Math.min(frame / frames, 1)
      setCounts({
        countries: Math.floor(finalCounts.countries * progress),
        clients: Math.floor(finalCounts.clients * progress),
        members: Math.floor(finalCounts.members * progress),
        engineers: Math.floor(finalCounts.engineers * progress),
      })

      if (frame >= frames) {
        clearInterval(timer)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [])

  const activeSlide = useMemo(() => slides[slideIndex], [slideIndex])

  return (
    <div className="page">
      <header className="navbar-area">
        <div className="navbar-row">
          <a className="brand" href="#home">
            <img src="https://www.testyantraglobal.com/images/logo.svg" alt="Test Yantra Global" />
          </a>

          <button
            className="menu-button"
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#partners">Partners</a>
            <a href="#articles">Articles</a>
            <a className="primary-btn" href="#contact">
              Get In Touch
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <h1>With Test Yantra Global</h1>
            <h2>Quality Engineering, Development, and IT Consulting</h2>
            <p>
              Test Yantra Global&apos;s 5,000+ employees provide a range of innovative technology
              solutions to digitally transform your organization.
            </p>
            <p>
              From IT consulting and application development to AI-enabled test management, we have
              the expertise, technology, and tools to help transform your business.
            </p>
            <a className="cta-btn" href="#contact">
              Get Started Free
            </a>
          </div>

          <div className="hero-slider" style={{ backgroundImage: `url(${activeSlide.image})` }}>
            <div className="overlay" />
            <div className="slide-content">
              <h3>{activeSlide.title}</h3>
              <ul>
                {activeSlide.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="dots" role="tablist" aria-label="Slides">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  className={index === slideIndex ? 'dot active' : 'dot'}
                  onClick={() => setSlideIndex(index)}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <h2>Leverage Test Yantra Global&apos;s range of Professional Services</h2>
          <div className="cards">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <img src={service.icon} alt={service.title} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}

            
          </div>

          {/* <div className="video-player-image"></div>
          <div className="video-content"></div>
          <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noreferrer" className="video-btn" aria-label="Play video"></a>
           <IoPlayCircleOutline /> */}

        </section>
        {/* <section>
           <div className="video-player-image"></div>
          <div className="video-content"></div>
          <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noreferrer" className="video-btn" aria-label="Play video"></a>
           <IoPlayCircleOutline />
        </section> */}

        <section className="numbers" id="partners">
          <h2>The numbers speak for themselves</h2>
          <div className="count-grid">
            <article className="count-box">
              <img src="https://www.testyantraglobal.com/images/location.png" alt="Countries" />
              <strong>{counts.countries}+</strong>
              <span>Countries & Growing</span>
            </article>
            <article className="count-box">
              <img src="https://www.testyantraglobal.com/images/ClientAcrossGlobe.png" alt="Clients" />
              <strong>{counts.clients}+</strong>
              <span>Clients Across Globe</span>
            </article>
            <article className="count-box">
              <img src="https://www.testyantraglobal.com/images/TeamMembers.png" alt="Team members" />
              <strong>{counts.members}+</strong>
              <span>Total Team Members</span>
            </article>
            <article className="count-box">
              <img
                src="https://www.testyantraglobal.com/images/OnDemandEngineers.png"
                alt="On demand engineers"
              />
              <strong>{counts.engineers}+</strong>
              <span>On Demand Test Engineers</span>
            </article>
          </div>
        </section>

        <section className="articles" id="articles">
          <h2>Our Recent Articles</h2>
          <div className="article-grid">
            {articleCards.map((article) => (
              <article key={article.title} className="article-card">
                <img src={article.image} alt={article.title} />
                <div className="article-body">
                  <p className="meta">Blog • {article.tag}</p>
                  <h3>{article.title}</h3>
                  <p>{article.text}</p>
                  <button type="button">Read More</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <section className="newsletter">
          <h2>Subscribe to our Newsletter!</h2>
          <form>
            <input type="email" placeholder="Enter Your Business Email" aria-label="Email" />
            <button type="submit">Subscribe</button>
          </form>
        </section>

        <section className="footer-main">
          <div className="brand-col">
            <img
              src="https://www.testyantraglobal.com/images/partnerlogo2.svg"
              alt="Platinum Partner"
            />
            <p>
              Test Yantra Global is an Exclusive Platinum Partner of FireFlink. Let&apos;s get socially
              connected.
            </p>
          </div>

          <div>
            <h3>Services</h3>
            <ul>
              <li>Software Testing (TaaS)</li>
              <li>Software Development</li>
              <li>Skills Enhancement</li>
              <li>IT Consulting</li>
              <li>Crowd Testing</li>
            </ul>
          </div>

          <div>
            <h3>Quick Links</h3>
            <ul>
              <li>About Us</li>
              <li>Fireflink</li>
              <li>Articles</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3>Contacts</h3>
            <p>
              <strong>USA:</strong>
              <br />
              5055 West Park Blvd. Suite 400, Plano, Texas TX 75093
            </p>
            <p>
              <strong>CANADA:</strong>
              <br />
              120 Adelaide Street West, Suite 2500, Toronto, ON, M5H 1T1
            </p>
            <p>hello@testyantraglobal.com</p>
            <p>1888 980 7010</p>
          </div>
        </section>

        <p className="copyright">Copyright 2025 Test Yantra Global. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App