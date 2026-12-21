import { useEffect, useRef, useState, type FormEvent } from 'react'

const navigation = [
  { href: '/about', label: 'About Kanso' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/what-we-leave-out', label: 'What we leave out' },
]

function ArrowIcon() {
  return (
    <svg
      className="arrow-icon"
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M3.25 12.75 12.5 3.5M5 3.5h7.5V11" />
    </svg>
  )
}

function Wordmark({ children = 'kanso' }: { children?: string }) {
  return <span className="wordmark-inline">{children}</span>
}

function Header({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <header className={home ? 'paper-top' : 'site-header'}>
      <a className={home ? 'logo' : 'site-logo'} href="/" aria-label="Kanso home">
        kanso<span>.</span>
      </a>
      <div className="nav-wrap" ref={navRef}>
        <button
          className="menu-toggle"
          ref={buttonRef}
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="barcode" aria-hidden="true" />
        </button>
        <nav
          className={`site-menu${open ? ' is-open' : ''}`}
          id="site-menu"
          aria-label="Main navigation"
          hidden={!open}
        >
          <div className="menu-heading">Explore Kanso</div>
          {!home && (
            <a href="/">
              Home <span><ArrowIcon /></span>
            </a>
          )}
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label} <span><ArrowIcon /></span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Footer({ home = false }: { home?: boolean }) {
  if (home) {
    return (
      <footer className="paper-foot">
        <span>Your people, all here</span>
        <span>
          Less noise · <Wordmark />
        </span>
      </footer>
    )
  }

  return (
    <footer className="site-footer">
      <strong>
        kanso<span>.</span>
      </strong>
      <span>簡素 · simple &amp; plain</span>
    </footer>
  )
}

function PaperPlane() {
  const planeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const plane = planeRef.current
    const landing = plane?.closest('.landing') as HTMLElement | null
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!plane || !landing || reducedMotion.matches) return

    let nextTimer = 0
    let animation: Animation | undefined
    let disposed = false

    const fly = () => {
      if (disposed || reducedMotion.matches) return
      const width = landing.clientWidth
      const planeWidth = plane.getBoundingClientRect().width
      const direction = Math.random() < 0.5 ? 1 : -1
      const startX = direction === 1 ? -planeWidth - 12 : width + 12
      const endX = direction === 1 ? width + 12 : -planeWidth - 12
      plane.style.top = `${19 + Math.random() * 62}%`
      const swing = 18 + Math.random() * 44
      const baseAngle = direction === 1 ? 0 : 180
      const points = [0, 0.24, 0.5, 0.76, 1].map((fraction, index) => {
        const x = startX + (endX - startX) * fraction
        const y = index === 0 || index === 4 ? 0 : (Math.random() - 0.5) * swing * 2
        const angle = baseAngle + (Math.random() - 0.5) * 12
        return { transform: `translate(${x}px, ${y}px) rotate(${angle}deg)` }
      })
      animation = plane.animate(points, {
        duration: 11000 + Math.random() * 9000,
        easing: 'ease-in-out',
        fill: 'forwards',
      })
      animation.onfinish = () => {
        nextTimer = window.setTimeout(fly, 900 + Math.random() * 3200)
      }
    }

    nextTimer = window.setTimeout(fly, 1200 + Math.random() * 1800)
    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.clearTimeout(nextTimer)
        animation?.cancel()
      } else {
        fly()
      }
    }
    reducedMotion.addEventListener('change', handleMotionChange)

    return () => {
      disposed = true
      window.clearTimeout(nextTimer)
      animation?.cancel()
      reducedMotion.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return (
    <div className="paper-plane" aria-hidden="true" ref={planeRef}>
      <svg viewBox="0 0 64 48">
        <path
          d="M4 20.2 59.2 3.8 43.1 44.1 30.4 28.3 18.8 37l2-13.3L4 20.2Z"
          fill="currentColor"
          stroke="#393b37"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="m20.8 23.7 38.4-19.9M30.4 28.3l12.7 15.8-1.4-23.2"
          fill="none"
          stroke="#f3efe7"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m20.8 23.7 20.9-2.8"
          fill="none"
          stroke="#393b37"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

function HomePage() {
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')?.toString().trim()
    if (!email) return

    const subject = encodeURIComponent('Kanso waitlist')
    const body = encodeURIComponent(`Please add ${email} to the Kanso waitlist.`)
    setMessage('Your email app will open so you can send the invite request.')
    window.location.href = `mailto:hello@kanso.chat?subject=${subject}&body=${body}`
  }

  return (
    <main>
      <section className="landing" id="top">
        <PaperPlane />
        <div className="paper">
          <Header home />
          <div className="paper-main">
            <h1>
              A quiet place for <em>your friends.</em>
            </h1>
            <form className="signup" id="waitlist-form" onSubmit={handleSubmit}>
              <div className="signup-people" aria-hidden="true">
                <img src="/images/openpeeps-mix-2.svg" alt="" />
                <img src="/images/openpeeps-mix-1.svg" alt="" />
                <img src="/images/openpeeps-mix-4.svg" alt="" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Your email address"
                autoComplete="email"
                aria-label="Your email address"
                required
              />
              <button type="submit">Join the waitlist&nbsp; <ArrowIcon /></button>
            </form>
            <div className="message" aria-live="polite">
              {message}
            </div>
          </div>
          <img
            className="friends-art"
            src="/images/open-peeps-friends.svg"
            alt="Hand-drawn friends standing and sitting together"
          />
          <Footer home />
        </div>
      </section>
    </main>
  )
}

function ContentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-wrap">
      <Header />
      {children}
      <Footer />
    </div>
  )
}

function AboutPage() {
  return (
    <ContentLayout>
      <main className="content">
        <div className="eyebrow">A little about us</div>
        <h1>
          A quiet place for <em>your friends.</em>
        </h1>
        <p className="lede">
          <Wordmark /> is a break from WhatsApp, for the few friends you actually talk to.
        </p>
        <div className="body-copy">
          <p>
            Most of us have thought about leaving WhatsApp. What stops us is the fear of missing
            something: a plan made without us, a message from the one friend who only texts there.
          </p>
          <p>
            So we stay, for the few people who matter. <Wordmark>Kanso</Wordmark> gives those
            conversations a quieter place to live, with the chats and none of the noise around them.
          </p>
          <p>
            <strong>
              <Wordmark /> (簡素)
            </strong>{' '}
            is a Japanese word for simple and plain. We borrowed it because much of the work here
            was deciding which features fracture your attention, then leaving them out.
          </p>
        </div>
        <p className="closing-note">
          If you’re going to text your friends anyway, you should feel at peace doing it.
        </p>
        <a className="back-link" href="/">
          Back to the waitlist <span><ArrowIcon /></span>
        </a>
      </main>
    </ContentLayout>
  )
}

const groups = [
  { title: 'Trio', description: 'Three friends, including you.', people: [1, 2, 3] },
  { title: 'Circle', description: 'Five friends, close by.', people: [4, 5, 6, 7, 1] },
  { title: 'Crew', description: 'Eight friends, all together.', people: [1, 2, 3, 4, 5, 6, 7, 2] },
]

function HowItWorksPage() {
  return (
    <ContentLayout>
      <main className="content">
        <div className="eyebrow">Bring your friends</div>
        <h1>
          Start small.
          <br />
          <em>Stay close.</em>
        </h1>
        <p className="lede">
          Start a Trio, a Circle or a Crew. You start; everyone else is invited.
        </p>
        <div className="body-copy">
          <p>
            Choose the size that feels like your people. Once you’re in, you can message anyone on{' '}
            <Wordmark /> by their username.
          </p>
          <p>
            It’s a messenger like WhatsApp, with the chats and none of the noisy extras. Make space
            for the few conversations you want to keep close.
          </p>
        </div>
        <div className="group-list">
          {groups.map((group) => (
            <article
              className={`group${group.title === 'Crew' ? ' group-crew' : ''}`}
              key={group.title}
            >
              <div
                className="group-figures"
                role="img"
                aria-label={`${group.title} friends together`}
              >
                {group.people.map((person, index) => (
                  <img
                    src={`/images/openpeeps-mix-${person}.svg`}
                    alt=""
                    key={`${person}-${index}`}
                  />
                ))}
              </div>
              <h2>{group.title}</h2>
              <p>{group.description}</p>
            </article>
          ))}
        </div>
        <a className="back-link" href="/#waitlist-form">
          Bring your friends <span><ArrowIcon /></span>
        </a>
      </main>
    </ContentLayout>
  )
}

function WhatWeLeaveOutPage() {
  return (
    <ContentLayout>
      <main className="content">
        <div className="eyebrow">What we won’t do</div>
        <h1>
          Quiet is the whole <em>point.</em>
        </h1>
        <p className="lede">
          If you’re going to text your friends anyway, you should feel at peace doing it.
        </p>
        <ul className="pledges">
          <li>No ads and no tracking.</li>
          <li>No feed.</li>
          <li>Nothing that asks you to come back.</li>
        </ul>
        <div className="body-copy">
          <p>
            No Channels or Communities sending notifications you never open. No anxiety about
            counting who viewed your Status, or who liked it.
          </p>
          <p>
            Just the conversations you came for, with room to put your phone down when you’re done.
          </p>
        </div>
        <a className="back-link" href="/">
          Back to the waitlist <span><ArrowIcon /></span>
        </a>
      </main>
    </ContentLayout>
  )
}

export default function App() {
  const route = window.location.pathname.replace(/\/+$/, '') || '/'

  if (route === '/about') return <AboutPage />
  if (route === '/how-it-works') return <HowItWorksPage />
  if (route === '/what-we-leave-out') return <WhatWeLeaveOutPage />
  return <HomePage />
}
