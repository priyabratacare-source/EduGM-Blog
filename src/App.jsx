import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, Search, Menu, X, GraduationCap, Award, ClipboardList, BriefcaseBusiness, Laptop, FlaskConical, School, FileText, Lightbulb, CalendarDays, Newspaper, Compass, Star, Users, ChevronRight } from 'lucide-react'

const categories = [
  { title: 'School Studies', desc: 'Study support for Classes 9–12', icon: School, tone: 'blue', href: '#school' },
  { title: 'College Studies', desc: 'Resources for undergraduate learners', icon: GraduationCap, tone: 'violet', href: '#college' },
  { title: 'Scholarships', desc: 'Find financial support and opportunities', icon: Award, tone: 'gold', href: '#scholarships' },
  { title: 'Examinations', desc: 'Exam notices, preparation and updates', icon: ClipboardList, tone: 'green', href: '#exams' },
  { title: 'Jobs & Careers', desc: 'Explore career paths and opportunities', icon: BriefcaseBusiness, tone: 'orange', href: '#careers' },
  { title: 'Courses & Skills', desc: 'Build skills for your future', icon: Laptop, tone: 'pink', href: '#skills' },
  { title: 'Science & Technology', desc: 'Discover science, tech and innovation', icon: FlaskConical, tone: 'cyan', href: '#articles' },
  { title: 'Learning Guides', desc: 'Practical tips to learn more effectively', icon: Lightbulb, tone: 'indigo', href: '#articles' },
]

const resources = [
  { id: 'school', title: 'School learning', desc: 'Syllabus, chapter lists, notes and revision resources for school students.', icon: School, tags: 'class 9 class 10 class 11 class 12 wbbse cbse syllabus notes' },
  { id: 'college', title: 'College & university', desc: 'Academic resources, study guidance and useful information for college life.', icon: GraduationCap, tags: 'college university undergraduate engineering semester university' },
  { id: 'scholarships', title: 'Scholarships & financial aid', desc: 'Explore scholarship information, eligibility guidance and application resources.', icon: Award, tags: 'scholarship financial aid stipend government support' },
  { id: 'exams', title: 'Exams & admissions', desc: 'Stay informed about examinations, entrance tests and admission guidance.', icon: ClipboardList, tags: 'exam entrance admission application test' },
  { id: 'careers', title: 'Careers & opportunities', desc: 'Explore career options, internships, jobs and pathways after studies.', icon: BriefcaseBusiness, tags: 'career job internship opportunity future' },
  { id: 'skills', title: 'Courses & skill development', desc: 'Discover learning paths for digital, technical and professional skills.', icon: Laptop, tags: 'course skills coding technology digital free learning' },
]

const articles = [
  { category: 'STUDENT LIFE', title: 'How to build a study routine that actually works', desc: 'A practical approach to planning your day, staying consistent and making room for the things you enjoy.', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=85', read: '5 min read' },
  { category: 'TECHNOLOGY', title: 'The digital skills every student should explore', desc: 'From the web to creative tools, discover skills that can open new doors.', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85', read: '4 min read' },
  { category: 'LEARNING', title: 'Study smarter: make your notes work for you', desc: 'Simple note-making methods to understand, revise and remember more.', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=85', read: '6 min read' },
]

function App() {
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const searchable = useMemo(() => [...categories, ...resources.map(r => ({ title: r.title, desc: r.desc, href: '#' + r.id, tags: r.tags }))], [])
  const matches = query.trim() ? searchable.filter(item => (item.title + ' ' + item.desc + ' ' + (item.tags || '')).toLowerCase().includes(query.toLowerCase())) : []
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="topline"><span>AN OPEN LEARNING SPACE FOR EVERY STUDENT</span><span>DISCOVER • LEARN • GROW</span></div>
      <header className="header wrap">
        <a className="brand" href="#" aria-label="EduGM home"><span className="brand-mark">E</span><span>EduGM<span className="brand-blog">LEARNING HUB</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a className="nav-current" href="#explore" onClick={closeMenu}>Explore</a>
          <a href="#resources" onClick={closeMenu}>Resources</a>
          <a href="#articles" onClick={closeMenu}>Articles</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-cta" href="mailto:hello@edugm.in?subject=Write%20for%20EduGM" onClick={closeMenu}>Contribute <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="explore-hero" id="explore">
          <div className="wrap explore-hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line"/> YOUR STUDENT DISCOVERY HUB</div>
              <h1>Find what you need.<br/><em>Explore what’s next.</em></h1>
              <p className="hero-text">Your learning journey, made easier. Discover study resources, scholarships, exam updates, career guidance and ideas to help you move forward.</p>
              <div className="explore-search">
                <Search size={19}/>
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search scholarships, exams, study resources..." aria-label="Search EduGM"/>
                {query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={17}/></button>}
              </div>
              {query && <div className="search-results"><strong>{matches.length ? 'Suggested for you' : 'No matching topics found'}</strong>{matches.slice(0,5).map((item,i) => <a key={i} href={item.href} onClick={() => setQuery('')}><Search size={14}/><span>{item.title}</span><ChevronRight size={15}/></a>)}</div>}
              <div className="hero-trust"><span><Star size={14}/> Student-first resources</span><span><Compass size={14}/> Easy to explore</span></div>
            </div>
            <div className="hero-art">
              <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=90" alt="Books and a welcoming study space"/>
              <div className="hero-art-label"><BookOpen size={18}/><span><b>A world of learning</b><small>One place to begin</small></span></div>
              <div className="hero-art-stamp">LEARN<br/>EVERY DAY<span>EDUGM</span></div>
            </div>
          </div>
        </section>

        <section className="quick-strip"><div className="wrap quick-strip-inner"><span>START EXPLORING</span><a href="#categories"><GraduationCap size={16}/> For students</a><a href="#scholarships"><Award size={16}/> Scholarships</a><a href="#exams"><CalendarDays size={16}/> Exam updates</a><a href="#careers"><BriefcaseBusiness size={16}/> Career paths</a></div></section>

        <section className="wrap categories-section" id="categories">
          <div className="section-heading"><div><div className="section-kicker">EXPLORE EDUGM</div><h2>What are you looking <em>for?</em></h2><p>Choose an area and start discovering useful information.</p></div><span className="section-count">08 AREAS TO EXPLORE</span></div>
          <div className="category-grid">{categories.map(({title,desc,icon:Icon,tone,href}) => <a className="category-card" href={href} key={title}><span className={'category-icon '+tone}><Icon size={22}/></span><span className="category-card-copy"><b>{title}</b><small>{desc}</small></span><ArrowUpRight className="category-arrow" size={17}/></a>)}</div>
        </section>

        <section className="resource-section" id="resources"><div className="wrap">
          <div className="section-heading"><div><div className="section-kicker">LEARNING STARTS HERE</div><h2>Explore our <em>resources.</em></h2><p>Useful starting points for different stages of your learning journey.</p></div><span className="section-count">STUDENT RESOURCES</span></div>
          <div className="resource-list">{resources.map(({id,title,desc,icon:Icon},i) => <article className="resource-row" id={id} key={id}><span className="resource-number">0{i+1}</span><span className="resource-icon"><Icon size={22}/></span><div className="resource-copy"><h3>{title}</h3><p>{desc}</p></div><a href="mailto:hello@edugm.in?subject=EduGM%20Resource%20Request" aria-label={'Ask about '+title}><ArrowUpRight size={20}/></a></article>)}</div>
        </div></section>

        <section className="wrap articles-section" id="articles">
          <div className="section-heading"><div><div className="section-kicker">THE EDUGM JOURNAL</div><h2>Ideas worth <em>sharing.</em></h2><p>Thoughtful reads, practical guides and fresh perspectives.</p></div><a className="section-link" href="mailto:hello@edugm.in?subject=EduGM%20Article%20Updates">Suggest an article <ArrowRight size={16}/></a></div>
          <div className="article-grid">{articles.map(article => <article className="article-card" key={article.title}><div className="article-image"><img src={article.image} alt="" loading="lazy"/></div><div className="article-content"><span className="article-category">{article.category}</span><h3>{article.title}</h3><p>{article.desc}</p><div className="article-meta"><span>EduGM Editorial</span><span>{article.read}</span></div></div></article>)}</div>
          <p className="coming-note"><span className="coming-dot"/> More learning stories and guides are on the way.</p>
        </section>

        <section className="about-band" id="about"><div className="wrap about-band-inner"><div className="about-mark">E<span>.</span></div><div className="about-copy"><div className="section-kicker">WHY EDUGM?</div><h2>Learning should feel <em>within reach.</em></h2><p>EduGM is an independent student-focused learning initiative. We aim to make useful educational information easier to discover, understand and share—helping learners take their next step with confidence.</p><a href="mailto:hello@edugm.in" className="about-link">Get in touch <ArrowUpRight size={16}/></a></div><div className="about-values">DISCOVER<br/>UNDERSTAND<br/>MOVE FORWARD</div></div></section>

        <section className="contribute wrap"><div><div className="section-kicker">GROW WITH EDUGM</div><h2>Have knowledge to <em>share?</em></h2><p>Students, educators and curious minds are welcome to contribute.</p></div><a className="primary-btn" href="mailto:hello@edugm.in?subject=Write%20for%20EduGM">Write for EduGM <ArrowRight size={17}/></a></section>
      </main>
      <footer className="footer"><div className="wrap footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark">E</span><span>EduGM<span className="brand-blog">LEARNING HUB</span></span></a><span>Learn. Think. Grow.</span><span>© {new Date().getFullYear()} EduGM. All rights reserved.</span></div></footer>
    </div>
  )
}
export default App
