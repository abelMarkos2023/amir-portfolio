'use client'
import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#publications', label: 'Publications' },
  { href: '#research', label: 'Research' },
  { href: '#skills', label: 'Skills' },
  { href: '#awards', label: 'Awards' },
  { href: '#contact', label: 'Contact' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* NAV */}
      <nav style={{ boxShadow: scrolled ? '0 1px 16px rgba(0,0,0,0.07)' : 'none' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
          <a href="#about" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, color: 'var(--accent)', textDecoration: 'none', letterSpacing: '-0.01em' }}>
            Amir
          </a>
          {/* Desktop Nav */}
          <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} className="desktop-nav">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} style={{ fontSize: 13, fontWeight: 400, color: 'var(--text-secondary)', textDecoration: 'none', letterSpacing: '0.02em', transition: 'color 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--text-secondary)')}>
                {l.label}
              </a>
            ))}
          </div>
          {/* Mobile menu btn */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: 'var(--text-primary)' }} className="mobile-menu-btn" aria-label="Menu">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ borderTop: '1px solid var(--border)', padding: '12px 24px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{ fontSize: 15, color: 'var(--text-secondary)', textDecoration: 'none' }}>{l.label}</a>
            ))}
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>

        {/* HERO / ABOUT */}
        <section id="about" style={{ paddingTop: 120, paddingBottom: 80 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 48, alignItems: 'end' }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>Applied Chemistry</p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(52px, 8vw, 88px)', fontWeight: 300, lineHeight: 1.0, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 24 }}>
                Amir<br /><span style={{ fontStyle: 'italic' }}>Chemist &</span><br />Educator
              </h1>
              <div style={{ width: 48, height: 2, background: 'var(--accent)', marginBottom: 24 }} />
              <p style={{ fontSize: 16, color: 'var(--text-secondary)', maxWidth: 540, lineHeight: 1.8 }}>
                Applied chemistry professional with a passion for bridging rigorous science with real-world applications.
                Currently teaching chemistry at university level while actively pursuing research collaborations,
                scholarship opportunities, and positions in industry and academia.
              </p>
              <div style={{ display: 'flex', gap: 16, marginTop: 36, flexWrap: 'wrap' }}>
                <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--accent)', color: '#fff', padding: '12px 28px', textDecoration: 'none', fontSize: 14, fontWeight: 500, borderRadius: 2, transition: 'opacity 0.2s' }}
                  onMouseOver={e => (e.currentTarget.style.opacity = '0.85')} onMouseOut={e => (e.currentTarget.style.opacity = '1')}>
                  Get in Touch
                </a>
                <a href="#publications" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', color: 'var(--text-primary)', padding: '12px 28px', textDecoration: 'none', fontSize: 14, borderRadius: 2 }}>
                  View Publications
                </a>
              </div>
            </div>
            {/* Avatar placeholder */}
            <div style={{ width: 200, height: 200, borderRadius: '50%', background: 'var(--accent-light)', border: '3px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 64, color: 'var(--accent)', fontWeight: 300 }}>A</span>
            </div>
          </div>

          {/* Quick stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 1, marginTop: 72, background: 'var(--border)' }}>
            {[
              { n: '5+', label: 'Years Teaching' },
              { n: '12+', label: 'Publications' },
              { n: '3', label: 'Research Projects' },
              { n: '8+', label: 'Awards & Grants' },
            ].map(s => (
              <div key={s.label} style={{ background: 'var(--bg-card)', padding: '28px 24px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 300, color: 'var(--accent)', lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education">
          <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>Academic Background</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 300, marginTop: 6 }}>Education</h2>
          <div className="section-divider" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              {
                degree: 'M.Sc. Applied Chemistry',
                institution: 'University Name',
                year: '2019 – 2021',
                detail: 'Thesis: Synthesis and Characterization of Novel Catalytic Materials for Green Chemistry Applications. GPA: 3.9/4.0.',
                tags: ['Catalysis', 'Green Chemistry', 'Spectroscopy'],
              },
              {
                degree: 'B.Sc. Chemistry (Honours)',
                institution: 'University Name',
                year: '2015 – 2019',
                detail: 'Graduated with First Class Honours. Final year project focused on electrochemical analysis of heavy metals in water samples.',
                tags: ['Electrochemistry', 'Analytical Chemistry'],
              },
            ].map(e => (
              <div key={e.degree} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400 }}>{e.degree}</h3>
                    <p style={{ fontSize: 14, color: 'var(--accent)', fontWeight: 500, marginTop: 2 }}>{e.institution}</p>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{e.year}</span>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 14, lineHeight: 1.7 }}>{e.detail}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {e.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>Professional History</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 300, marginTop: 6 }}>Experience</h2>
          <div className="section-divider" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {[
              {
                title: 'Lecturer — Applied Chemistry',
                org: 'Institution Name',
                period: '2021 – Present',
                points: [
                  'Design and deliver undergraduate courses in organic, inorganic, and physical chemistry.',
                  'Supervise final-year student projects and laboratory practicals.',
                  'Develop curriculum materials and assessment frameworks aligned with national standards.',
                ],
              },
              {
                title: 'Research Assistant',
                org: 'Chemistry Department, University Name',
                period: '2019 – 2021',
                points: [
                  'Conducted synthesis of metal-organic framework catalysts for CO₂ reduction reactions.',
                  'Operated and maintained analytical instrumentation (FTIR, XRD, TGA, SEM).',
                  'Co-authored two peer-reviewed publications from research findings.',
                ],
              },
              {
                title: 'Laboratory Intern',
                org: 'Industry / Research Lab Name',
                period: 'Summer 2018',
                points: [
                  'Assisted in quality control and analytical testing of chemical products.',
                  'Gained hands-on experience with GC-MS, HPLC, and UV-Vis spectrophotometry.',
                ],
              },
            ].map((e, i) => (
              <div key={i} className="timeline-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400 }}>{e.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--accent)', fontWeight: 500 }}>{e.org}</p>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)', whiteSpace: 'nowrap', background: 'var(--accent-light)', padding: '3px 10px', borderRadius: 2 }}>{e.period}</span>
                </div>
                <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {e.points.map((p, j) => (
                    <li key={j} style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* PUBLICATIONS */}
        <section id="publications">
          <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>Scholarly Work</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 300, marginTop: 6 }}>Publications</h2>
          <div className="section-divider" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                type: 'Journal Article',
                title: 'Synthesis of Porous Metal-Organic Frameworks for Selective CO₂ Adsorption',
                authors: 'Amir [Last Name], Co-Author A, Co-Author B',
                journal: 'Journal of Materials Chemistry A',
                year: '2022',
                doi: 'https://doi.org',
              },
              {
                type: 'Journal Article',
                title: 'Electrochemical Detection of Heavy Metal Ions Using Modified Carbon Electrodes',
                authors: 'Co-Author A, Amir [Last Name], Co-Author C',
                journal: 'Analytica Chimica Acta',
                year: '2021',
                doi: 'https://doi.org',
              },
              {
                type: 'Conference Paper',
                title: 'Green Catalysis: Challenges and Opportunities in Applied Chemistry',
                authors: 'Amir [Last Name]',
                journal: 'Proceedings of the International Conference on Green Chemistry',
                year: '2022',
                doi: null,
              },
              {
                type: 'Review Article',
                title: 'Recent Advances in Heterogeneous Catalysis for Sustainable Chemistry',
                authors: 'Amir [Last Name], Co-Author D',
                journal: 'Chemical Society Reviews',
                year: '2023',
                doi: 'https://doi.org',
              },
            ].map((p, i) => (
              <div key={i} className="card" style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 300, color: 'var(--border)', lineHeight: 1, flexShrink: 0, width: 40, textAlign: 'right' }}>{String(i + 1).padStart(2, '0')}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                    <span className="tag">{p.type}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.year}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 400, lineHeight: 1.4, marginBottom: 6 }}>{p.title}</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>{p.authors}</p>
                  <p style={{ fontSize: 13, color: 'var(--accent)', fontStyle: 'italic' }}>{p.journal}</p>
                  {p.doi && (
                    <a href={p.doi} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: 'var(--accent)', marginTop: 6, display: 'inline-block' }}>
                      View DOI →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RESEARCH */}
        <section id="research">
          <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>Active & Past Projects</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 300, marginTop: 6 }}>Research</h2>
          <div className="section-divider" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {[
              {
                title: 'Green Catalysis for CO₂ Reduction',
                status: 'Ongoing',
                desc: 'Investigating novel porous materials as catalysts for the electrochemical reduction of CO₂ to value-added chemicals, with focus on selectivity and long-term stability.',
                tags: ['Catalysis', 'Electrochemistry', 'Sustainability'],
              },
              {
                title: 'Heavy Metal Sensing in Water',
                status: 'Completed',
                desc: 'Developed low-cost, sensitive electrochemical sensors for real-time detection of lead, mercury, and cadmium ions in environmental water samples.',
                tags: ['Analytical Chemistry', 'Environmental', 'Sensors'],
              },
              {
                title: 'MOF-Based Drug Delivery Systems',
                status: 'Ongoing',
                desc: 'Exploring the use of metal-organic frameworks as targeted drug carriers with controlled release properties for biomedical applications.',
                tags: ['Materials Chemistry', 'Biomedical', 'Drug Delivery'],
              },
            ].map((r, i) => (
              <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400 }}>{r.title}</h3>
                  <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.06em', padding: '3px 10px', borderRadius: 2, background: r.status === 'Ongoing' ? '#e8f2eb' : '#f0f0f0', color: r.status === 'Ongoing' ? 'var(--accent)' : 'var(--text-muted)', textTransform: 'uppercase' }}>
                    {r.status}
                  </span>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, flex: 1 }}>{r.desc}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {r.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>Competencies</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 300, marginTop: 6 }}>Skills</h2>
          <div className="section-divider" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {[
              {
                category: 'Laboratory Techniques',
                items: ['FTIR & UV-Vis Spectroscopy', 'XRD & TGA Analysis', 'SEM & TEM Imaging', 'HPLC & GC-MS', 'Electrochemical Methods', 'Wet Chemistry & Titration'],
              },
              {
                category: 'Research & Analysis',
                items: ['Materials Synthesis', 'Catalysis Studies', 'Data Analysis (Origin, Excel)', 'Scientific Writing', 'Literature Review', 'Grant Writing'],
              },
              {
                category: 'Teaching & Communication',
                items: ['Curriculum Design', 'Laboratory Supervision', 'Lecture Delivery', 'Student Assessment', 'Academic Mentoring', 'Conference Presentations'],
              },
              {
                category: 'Software & Tools',
                items: ['ChemDraw & Avogadro', 'VESTA (Crystal Structures)', 'OriginPro', 'MS Office Suite', 'LaTeX & Overleaf', 'Reference Management (Zotero)'],
              },
            ].map(s => (
              <div key={s.category} className="card">
                <h3 style={{ fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 16 }}>{s.category}</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {s.items.map(item => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--text-secondary)' }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* AWARDS */}
        <section id="awards">
          <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>Recognition</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 300, marginTop: 6 }}>Awards & Grants</h2>
          <div className="section-divider" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { title: 'Best Oral Presentation Award', org: 'International Green Chemistry Conference', year: '2022', icon: '🏆' },
              { title: 'Research Excellence Grant', org: 'National Science Foundation', year: '2022', icon: '🔬' },
              { title: 'Outstanding Teaching Assistant', org: 'Department of Chemistry', year: '2020', icon: '🎓' },
              { title: 'Graduate Research Fellowship', org: 'University Postgraduate Office', year: '2019', icon: '📜' },
              { title: 'Dean\'s List — Academic Excellence', org: 'Faculty of Science', year: '2017–2019', icon: '⭐' },
              { title: 'Chemistry Olympiad — National Finalist', org: 'National Chemistry Society', year: '2015', icon: '🥇' },
            ].map((a, i) => (
              <div key={i} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 28, flexShrink: 0 }}>{a.icon}</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 400, marginBottom: 4 }}>{a.title}</h3>
                  <p style={{ fontSize: 13, color: 'var(--accent)', marginBottom: 2 }}>{a.org}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{a.year}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LANGUAGES */}
        <section style={{ paddingTop: 0, paddingBottom: 80 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 300, marginBottom: 20 }}>Languages</h3>
              {[
                { lang: 'Arabic', level: 'Native', pct: 100 },
                { lang: 'English', level: 'Fluent', pct: 90 },
                { lang: 'French', level: 'Intermediate', pct: 55 },
              ].map(l => (
                <div key={l.lang} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}>
                    <span style={{ color: 'var(--text-primary)' }}>{l.lang}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{l.level}</span>
                  </div>
                  <div style={{ height: 2, background: 'var(--border)', borderRadius: 2 }}>
                    <div style={{ height: '100%', width: `${l.pct}%`, background: 'var(--accent)', borderRadius: 2 }} />
                  </div>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 300, marginBottom: 20 }}>Memberships</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  'American Chemical Society (ACS)',
                  'Royal Society of Chemistry (RSC)',
                  'International Union of Pure and Applied Chemistry (IUPAC)',
                  'National Chemistry Teachers Association',
                ].map(m => (
                  <li key={m} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent)', flexShrink: 0 }}>—</span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ paddingBottom: 100 }}>
          <div style={{ background: 'var(--accent)', borderRadius: 2, padding: '60px 48px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: 12 }}>Open to Opportunities</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.2, marginBottom: 16 }}>
                Let&apos;s Connect
              </h2>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.8 }}>
                I am actively seeking research positions, chemistry-related industry roles, and scholarship opportunities.
                Feel free to reach out for collaborations, speaking engagements, or academic inquiries.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'Email', value: 'amir@email.com', href: 'mailto:amir@email.com', icon: '✉' },
                { label: 'LinkedIn', value: 'linkedin.com/in/amir', href: 'https://linkedin.com', icon: '🔗' },
                { label: 'ResearchGate', value: 'researchgate.net/profile/amir', href: 'https://researchgate.net', icon: '📄' },
                { label: 'Location', value: 'Your City, Country', href: null, icon: '📍' },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <span style={{ fontSize: 18, width: 32, textAlign: 'center' }}>{c.icon}</span>
                  <div>
                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{c.label}</p>
                    {c.href ? (
                      <a href={c.href} style={{ fontSize: 14, color: '#fff', textDecoration: 'none' }}>{c.value}</a>
                    ) : (
                      <p style={{ fontSize: 14, color: '#fff' }}>{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '24px', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Amir — Applied Chemistry Portfolio
        </p>
      </footer>
    </>
  )
}
