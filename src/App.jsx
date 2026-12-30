import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, Search, Menu, X, Clock3, Sparkles, GraduationCap, Lightbulb, Laptop, FlaskConical, PenLine } from 'lucide-react'

const articles = [
  { id: 1, category: 'STUDENT LIFE', title: 'How to build a study routine that actually works', excerpt: 'A practical approach to planning your day, staying consistent and making room for the things you enjoy.', author: 'EduGM Editorial', date: 'Coming soon', read: '5 min read', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=85', featured: true },
  { id: 2, category: 'TECHNOLOGY', title: 'The digital skills every student should explore', excerpt: 'From the web to creative tools, discover skills that can open new doors.', author: 'EduGM Team', date: 'Coming soon', read: '4 min read', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85' },
  { id: 3, category: 'LEARNING', title: 'Study smarter: make your notes work for you', excerpt: 'Simple note-making methods to understand, revise and remember more.', author: 'EduGM Team', date: 'Coming soon', read: '6 min read', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=85' },
  { id: 4, category: 'CAREER', title: 'Small projects, meaningful experience', excerpt: 'Why building and sharing small projects can be a powerful way to learn.', author: 'EduGM Editorial', date: 'Coming soon', read: '5 min read', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85' },
]
const topics = [
  { name: 'All stories', icon: BookOpen },
  { name: 'Learning', icon: Lightbulb },
  { name: 'Technology', icon: Laptop },
  { name: 'Student life', icon: GraduationCap },
  { name: 'Science', icon: FlaskConical },
  { name: 'Career', icon: PenLine },
]

function App() {
  const [activeTopic, setActiveTopic] = useState('All stories')
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const filtered = useMemo(() => articles.filter((article) => {
    const topicMatch = activeTopic === 'All stories' || article.category.toLowerCase() === activeTopic.toLowerCase()
    const queryMatch = (article.title + article.excerpt + article.category).toLowerCase().includes(query.toLowerCase())
    return topicMatch && queryMatch
  }), [activeTopic, query])

  return (
    <div className="site-shell">
      <div className="topline"><span>AN OPEN SPACE FOR CURIOUS MINDS</span><span>IDEAS • KNOWLEDGE • GROWTH</span></div>
      <header className="header wrap">
        <a className="brand" href="#" aria-label="EduGM Blog home"><span className="brand-mark">E</span><span>EduGM<span className="brand-blog">BLOG</span></span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#stories" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="#topics" onClick={() => setMenuOpen(false)}>Topics</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="mailto:hello@edugm.in?subject=Write%20for%20EduGM">Write for us <ArrowUpRight size={15}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> THE EDUGM JOURNAL</div>
            <h1>Curiosity is where <em>everything</em> begins.</h1>
            <p className="hero-text">A place for students and lifelong learners to discover ideas, explore technology and see the world from a new perspective.</p>
            <div className="hero-actions"><a className="primary-btn" href="#stories">Explore stories <ArrowRight size={17}/></a><a className="text-link" href="#about">Discover EduGM</a></div>
            <div className="hero-note"><Sparkles size={15}/> Learn something new. Every day.</div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=90" alt="Books and a warm study space"/>
            <div className="image-caption"><span>01 / A SPACE TO EXPLORE</span><span>Ideas worth sharing</span></div>
            <div className="floating-note"><span className="note-icon"><BookOpen size={19}/></span><span><b>Read. Reflect. Repeat.</b><small>Your next idea starts here.</small></span></div>
          </div>
        </section>

        <section className="topic-section" id="topics">
          <div className="wrap topic-inner"><div className="section-kicker">FIND YOUR INTEREST</div><div className="topic-list">{topics.map(({name, icon: Icon}) => <button key={name} className={activeTopic === name ? 'topic active' : 'topic'} onClick={() => {setActiveTopic(name); document.getElementById('stories')?.scrollIntoView({behavior:'smooth'})}}><Icon size={17}/>{name}</button>)}</div></div>
        </section>

        <section className="stories wrap" id="stories">
          <div className="section-heading"><div><div className="section-kicker">THE READING ROOM</div><h2>Ideas to take <em>with you.</em></h2><p>Thoughtful reads for your learning journey.</p></div><label className="search-box"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search stories..." aria-label="Search stories"/></label></div>
          <div className="article-grid">
            {filtered.map((article) => <article className={article.featured && activeTopic === 'All stories' && !query ? 'article-card featured-card' : 'article-card'} key={article.id}>
              <a className="article-image" href="mailto:hello@edugm.in?subject=Article%20updates"><img src={article.image} alt="" loading="lazy"/><span className="image-arrow"><ArrowUpRight size={19}/></span></a>
              <div className="article-content"><span className="article-category">{article.category}</span><h3>{article.title}</h3><p>{article.excerpt}</p><div className="article-meta"><span>{article.author}</span><span><Clock3 size={13}/> {article.read}</span></div></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state">No stories found. Try another search or topic.</div>}
          <div className="coming-note"><span className="coming-dot"/> More stories are on the way. This is just the beginning.</div>
        </section>

        <section className="manifesto" id="about"><div className="wrap manifesto-inner"><div className="manifesto-symbol">E<span>.</span></div><div className="manifesto-copy"><div className="section-kicker">A LITTLE ABOUT US</div><h2>Knowledge grows<br/>when it is <em>shared.</em></h2><p>EduGM is an independent learning initiative built around a simple belief: useful knowledge should be approachable, inspiring and open to everyone. Our blog is a home for ideas, experiences and perspectives from the learning community.</p><a className="light-link" href="mailto:hello@edugm.in">Get in touch <ArrowUpRight size={16}/></a></div><div className="manifesto-side">THINK<br/>CREATE<br/>SHARE<span>— EDUGM</span></div></div></section>

        <section className="contribute wrap"><div><div className="section-kicker">HAVE SOMETHING TO SHARE?</div><h2>Your ideas deserve<br/>a <em>place here.</em></h2><p>We welcome thoughtful contributions from students, educators and curious minds.</p></div><a className="primary-btn" href="mailto:hello@edugm.in?subject=Write%20for%20EduGM">Become a contributor <ArrowRight size={17}/></a></section>
      </main>
      <footer className="footer"><div className="wrap footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark">E</span><span>EduGM<span className="brand-blog">BLOG</span></span></a><span>Learn. Think. Grow.</span><span>© {new Date().getFullYear()} EduGM. All rights reserved.</span></div></footer>
    </div>
  )
}
export default App
