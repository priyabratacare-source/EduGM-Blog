import { useEffect, useMemo, useState } from 'react'
import {
  Search, X, Menu, ChevronDown, ChevronRight, GraduationCap, BookOpen,
  BookMarked, Calculator, FlaskConical, Languages, Globe2, ArrowRight,
  CalendarDays, UserRound, Play, Smartphone, Sparkles, School, FileText,
  Bell, LibraryBig
} from 'lucide-react'

const classes = [
  { id: 5, bn: 'পঞ্চম শ্রেণি', en: 'Class Five', color: 'blue', subjects: [{ name: 'বাংলা', en: 'Bengali', icon: Languages }, { name: 'English', en: 'English', icon: BookOpen }, { name: 'গণিত', en: 'Mathematics', icon: Calculator }, { name: 'পরিবেশ', en: 'Environment', icon: Globe2 }] },
  { id: 6, bn: 'ষষ্ঠ শ্রেণি', en: 'Class Six', color: 'orange', subjects: [{ name: 'বাংলা', en: 'Bengali', icon: Languages }, { name: 'English', en: 'English', icon: BookOpen }, { name: 'গণিত', en: 'Mathematics', icon: Calculator }, { name: 'বিজ্ঞান', en: 'Science', icon: FlaskConical }] },
  { id: 7, bn: 'সপ্তম শ্রেণি', en: 'Class Seven', color: 'teal', subjects: [{ name: 'বাংলা', en: 'Bengali', icon: Languages }, { name: 'English', en: 'English', icon: BookOpen }, { name: 'গণিত', en: 'Mathematics', icon: Calculator }, { name: 'বিজ্ঞান', en: 'Science', icon: FlaskConical }] },
  { id: 8, bn: 'অষ্টম শ্রেণি', en: 'Class Eight', color: 'purple', subjects: [{ name: 'বাংলা', en: 'Bengali', icon: Languages }, { name: 'English', en: 'English', icon: BookOpen }, { name: 'গণিত', en: 'Mathematics', icon: Calculator }, { name: 'বিজ্ঞান', en: 'Science', icon: FlaskConical }] },
  { id: 9, bn: 'নবম শ্রেণি', en: 'Class Nine', color: 'orange', subjects: [{ name: 'বাংলা', en: 'Bengali', icon: Languages }, { name: 'English', en: 'English', icon: BookOpen }, { name: 'গণিত', en: 'Mathematics', icon: Calculator }, { name: 'ভৌত বিজ্ঞান', en: 'Physical Science', icon: FlaskConical }, { name: 'জীবন বিজ্ঞান', en: 'Life Science', icon: Sparkles }, { name: 'ভূগোল', en: 'Geography', icon: Globe2 }] },
  { id: 10, bn: 'দশম শ্রেণি', en: 'Class Ten', color: 'blue', subjects: [{ name: 'বাংলা', en: 'Bengali', icon: Languages }, { name: 'English', en: 'English', icon: BookOpen }, { name: 'গণিত', en: 'Mathematics', icon: Calculator }, { name: 'ভৌত বিজ্ঞান', en: 'Physical Science', icon: FlaskConical }, { name: 'জীবন বিজ্ঞান', en: 'Life Science', icon: Sparkles }, { name: 'ইতিহাস', en: 'History', icon: LibraryBig }] },
  { id: 11, bn: 'একাদশ শ্রেণি', en: 'Class Eleven', color: 'purple', subjects: [{ name: 'বাংলা', en: 'Bengali', icon: Languages }, { name: 'English', en: 'English', icon: BookOpen }, { name: 'গণিত', en: 'Mathematics', icon: Calculator }, { name: 'পদার্থবিদ্যা', en: 'Physics', icon: FlaskConical }, { name: 'রসায়ন', en: 'Chemistry', icon: Sparkles }, { name: 'জীববিদ্যা', en: 'Biology', icon: School }] },
  { id: 12, bn: 'দ্বাদশ শ্রেণি', en: 'Class Twelve', color: 'teal', subjects: [{ name: 'বাংলা', en: 'Bengali', icon: Languages }, { name: 'English', en: 'English', icon: BookOpen }, { name: 'গণিত', en: 'Mathematics', icon: Calculator }, { name: 'পদার্থবিদ্যা', en: 'Physics', icon: FlaskConical }, { name: 'রসায়ন', en: 'Chemistry', icon: Sparkles }, { name: 'জীববিদ্যা', en: 'Biology', icon: School }] },
]

const updates = [
  { tag: 'STUDY SMARTER', title: 'Build a study routine that works for you', excerpt: 'A simple, realistic approach to planning study time, taking breaks and staying consistent throughout the school year.', date: '30 Dec 2026', author: 'EduGM Editorial', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=85' },
  { tag: 'LEARNING GUIDE', title: 'How to make revision notes that you remember', excerpt: 'Turn long chapters into clear, useful revision notes with headings, keywords, diagrams and quick self-tests.', date: '30 Dec 2026', author: 'EduGM Editorial', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=85' },
  { tag: 'STUDENT SKILLS', title: 'Digital skills every student can start exploring', excerpt: 'Discover beginner-friendly ways to build confidence with digital tools, research and creative problem-solving.', date: '30 Dec 2026', author: 'EduGM Editorial', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85' },
  { tag: 'EXAM PREPARATION', title: 'A practical checklist for exam preparation', excerpt: 'Organise your syllabus, practise regularly and make a revision plan that leaves room for rest.', date: '30 Dec 2026', author: 'EduGM Editorial', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85' },
  { tag: 'STUDENT LIFE', title: 'Small habits that make learning easier', excerpt: 'A few manageable habits can make it easier to focus, understand new ideas and keep track of progress.', date: '30 Dec 2026', author: 'EduGM Editorial', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85' },
  { tag: 'CAREER AWARENESS', title: 'Explore your interests before choosing a path', excerpt: 'Reflect on the subjects and activities you enjoy, then explore the skills and opportunities connected to them.', date: '30 Dec 2026', author: 'EduGM Editorial', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85' },
]

function EducationArt() {
  return <svg className="hero-doodle" viewBox="0 0 620 360" fill="none" aria-hidden="true">
    <circle cx="490" cy="88" r="72" stroke="currentColor" strokeWidth="2" opacity=".22"/>
    <path d="M70 280c70-60 115-54 165-12s94 44 145-3 100-47 170-8" stroke="currentColor" strokeWidth="2" opacity=".22" strokeLinecap="round"/>
    <path d="M390 70l62-22 62 22-62 23-62-23Z" fill="currentColor" opacity=".13"/>
    <path d="M412 82v39c23 19 58 19 81 0V82" stroke="currentColor" strokeWidth="3" opacity=".35"/>
    <path d="M452 94v37" stroke="currentColor" strokeWidth="3" opacity=".35"/>
    <rect x="90" y="105" width="120" height="92" rx="12" stroke="currentColor" strokeWidth="2" opacity=".18"/>
    <path d="M111 133h77M111 151h60M111 169h70" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".18"/>
    <path d="M260 215l30-55 30 55h-60Z" stroke="currentColor" strokeWidth="2" opacity=".2"/>
    <path d="M290 160v-35m-14 18h28" stroke="currentColor" strokeWidth="2" opacity=".2"/>
    <circle cx="540" cy="250" r="22" fill="currentColor" opacity=".1"/>
    <path d="M525 250h30m-15-15v30" stroke="currentColor" strokeWidth="2" opacity=".25"/>
  </svg>
}

function App() {
  const [openClass, setOpenClass] = useState(5)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [page, setPage] = useState(1)
  const filteredClasses = useMemo(() => classes.filter(c => (c.en + ' ' + c.bn + ' ' + c.subjects.map(s => s.name + ' ' + s.en).join(' ')).toLowerCase().includes(query.toLowerCase())), [query])
  const pageSize = 3
  const pageCount = Math.ceil(updates.length / pageSize)
  const visibleUpdates = updates.slice((page - 1) * pageSize, page * pageSize)

  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setSearchOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const jumpToClass = (id) => {
    setOpenClass(id)
    setMobileMenu(false)
    document.getElementById('study-materials')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="edugm-site">
      <div className="announcement"><span>AN OPEN LEARNING SPACE FOR EVERY STUDENT</span><span>শিখি • জানি • এগিয়ে যাই</span></div>
      <header className="site-header">
        <a className="logo" href="#home" aria-label="EduGM home"><span className="logo-symbol">E</span><span className="logo-name">EduGM<small>LEARNING FOR EVERYONE</small></span></a>
        <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button>
        <nav className={mobileMenu ? 'main-nav nav-open' : 'main-nav'}>
          <div className="class-menu"><button className="nav-link" type="button">Classes <ChevronDown size={15}/></button><div className="class-dropdown">{classes.map(c => <button key={c.id} onClick={() => jumpToClass(c.id)}>Class {c.id} <span>{c.bn}</span></button>)}</div></div>
          <a className="nav-link" href="#study-materials" onClick={() => setMobileMenu(false)}>Study Materials</a>
          <a className="nav-link" href="#updates" onClick={() => setMobileMenu(false)}>Latest Updates</a>
          <a className="nav-link" href="#about" onClick={() => setMobileMenu(false)}>About</a>
          <button className="header-search" onClick={() => { setSearchOpen(true); setMobileMenu(false) }} aria-label="Open search"><Search size={19}/></button>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <EducationArt/>
          <div className="hero-inner">
            <span className="hero-pill"><Sparkles size={14}/> YOUR LEARNING COMPANION</span>
            <p className="hero-bengali">জ্ঞান হোক সবার জন্য, শিক্ষা হোক আনন্দময়</p>
            <h1>শেখার পথে <span>এগিয়ে চলো</span></h1>
            <p className="hero-description">Study resources, class-wise materials and helpful learning guides — all in one place for students.</p>
            <a className="hero-button" href="#study-materials">Explore Study Materials <ArrowRight size={17}/></a>
          </div>
        </section>

        <section className="stats-wrap" aria-label="EduGM learning highlights">
          <div className="stats-card">
            <div className="stat"><span className="stat-icon stat-blue"><School size={20}/></span><strong>5–12</strong><small>Classes covered</small></div>
            <div className="stat"><span className="stat-icon stat-orange"><BookOpen size={20}/></span><strong>8</strong><small>Learning levels</small></div>
            <div className="stat"><span className="stat-icon stat-teal"><GraduationCap size={20}/></span><strong>Subject-wise</strong><small>Study organisation</small></div>
            <div className="stat"><span className="stat-icon stat-purple"><Sparkles size={20}/></span><strong>Student-first</strong><small>Learning experience</small></div>
          </div>
        </section>

        <section className="study-section section-wrap" id="study-materials">
          <div className="section-title-row"><div><span className="section-eyebrow">LEARN BY CLASS</span><h2>Study <em>Materials</em></h2><p>Choose your class to explore subjects and learning resources.</p></div><span className="section-side-note"><BookMarked size={17}/> Classes 5 to 12</span></div>
          <div className="class-grid">
            {classes.map(c => <article className={'class-item ' + c.color + (openClass === c.id ? ' is-open' : '')} key={c.id}>
              <button className="class-bar" onClick={() => setOpenClass(openClass === c.id ? null : c.id)} aria-expanded={openClass === c.id}>
                <span className="class-number">{c.id}</span><span className="class-cap"><GraduationCap size={21}/></span><span className="class-title"><strong>Class {c.id}</strong><small>{c.bn} · {c.en}</small></span><ChevronDown className="class-chevron" size={19}/>
              </button>
              {openClass === c.id && <div className="subject-panel"><div className="subject-panel-heading">Explore subjects <span>{c.subjects.length} subjects</span></div><div className="subject-grid">{c.subjects.map(s => { const Icon = s.icon; return <a className="subject-card" href={'mailto:hello@edugm.in?subject=' + encodeURIComponent('Request for ' + s.en + ' - Class ' + c.id)} key={s.en}><span><Icon size={18}/></span><b>{s.name}</b><small>{s.en}</small><ChevronRight size={15}/></a> })}</div></div>}
            </article>)}
          </div>
          <p className="content-note">Subject lists are an initial learning structure. Specific notes, chapters and downloads will be added as EduGM content is published.</p>
        </section>

        <section className="updates-section" id="updates"><div className="section-wrap">
          <div className="section-title-row"><div><span className="section-eyebrow">FROM THE EDUGM DESK</span><h2>Latest <em>Updates</em></h2><p>Study ideas, practical guides and helpful reads for students.</p></div><a className="view-all" href="mailto:hello@edugm.in?subject=EduGM%20Content%20Suggestion">Suggest a topic <ArrowRight size={16}/></a></div>
          <div className="updates-grid">{visibleUpdates.map((item, i) => <article className="update-card" key={item.title}><div className="update-image"><img src={item.image} alt="" loading="lazy"/><span>{item.tag}</span></div><div className="update-body"><h3>{item.title}</h3><p>{item.excerpt}</p><div className="update-meta"><span><CalendarDays size={13}/>{item.date}</span><span><UserRound size={13}/>{item.author}</span></div></div></article>)}</div>
          <div className="pagination"><button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>Previous</button><span>Page {page} of {pageCount}</span><button onClick={() => setPage(Math.min(pageCount, page + 1))} disabled={page === pageCount}>Next <ChevronRight size={15}/></button></div>
        </div></section>

        <section className="app-promo section-wrap">
          <div className="promo-copy"><span className="section-eyebrow">LEARN ON THE GO</span><h2>Your learning space,<br/><em>wherever you are.</em></h2><p>EduGM is being built to make learning resources easier to access on every screen. The web experience works on mobile, tablet and desktop.</p><span className="play-coming"><Play size={17} fill="currentColor"/><span><b>EduGM App</b><small>Coming soon</small></span></span></div>
          <div className="phone-scene"><div className="phone-orbit orbit-one"/><div className="phone-orbit orbit-two"/><div className="phone"><div className="phone-speaker"/><div className="phone-screen"><div className="phone-brand">EduGM<span>.</span></div><div className="phone-welcome">Hello, learner!<small>What would you like to study?</small></div><div className="phone-mini-card"><GraduationCap size={20}/><span>Study Materials<small>Classes 5–12</small></span></div><div className="phone-mini-card orange-mini"><BookOpen size={20}/><span>Learning Guides<small>Explore and grow</small></span></div><div className="phone-bottom"><i/><i/><i/><i/></div></div></div><span className="promo-spark spark-a">✦</span><span className="promo-spark spark-b">✧</span></div>
        </section>
      </main>

      <footer className="site-footer" id="about"><div className="footer-grid section-wrap">
        <div className="footer-about"><a className="logo footer-logo" href="#home"><span className="logo-symbol">E</span><span className="logo-name">EduGM<small>LEARNING FOR EVERYONE</small></span></a><p>An independent student-focused learning initiative. Discover, understand and move forward with EduGM.</p></div>
        <div className="footer-column"><h3>Explore</h3><a href="#study-materials">Study Materials</a><a href="#updates">Latest Updates</a><a href="#home">Home</a></div>
        <div className="footer-column"><h3>Classes</h3><a href="#study-materials" onClick={() => setOpenClass(5)}>Classes 5–8</a><a href="#study-materials" onClick={() => setOpenClass(9)}>Classes 9–10</a><a href="#study-materials" onClick={() => setOpenClass(11)}>Classes 11–12</a></div>
        <div className="footer-column"><h3>Connect</h3><a href="mailto:hello@edugm.in">Contact EduGM</a><a href="mailto:hello@edugm.in?subject=Write%20for%20EduGM">Contribute</a><a href="mailto:hello@edugm.in?subject=Privacy%20Policy">Privacy & support</a></div>
      </div><div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} EduGM. All rights reserved.</span><span>Made for curious learners. <b>Learn. Think. Grow.</b></span></div></footer>

      {searchOpen && <div className="search-overlay" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setSearchOpen(false) }}><div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search EduGM"><div className="search-dialog-head"><div><span className="section-eyebrow">FIND YOUR STUDY MATERIAL</span><h2>Search EduGM</h2></div><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X/></button></div><div className="modal-search-input"><Search size={20}/><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search classes, subjects or topics..."/></div><div className="modal-results">{query ? filteredClasses.map(c => <button key={c.id} onClick={() => { setSearchOpen(false); jumpToClass(c.id) }}><span className="result-class">Class {c.id}</span><span>{c.bn} · {c.subjects.map(s => s.en).join(', ')}</span><ChevronRight size={17}/></button>) : <p>Try searching for a class, Bengali, English, Mathematics or Science.</p>}{query && filteredClasses.length === 0 && <p>No matching classes or subjects found.</p>}</div></div></div>}
    </div>
  )
}

export default App
