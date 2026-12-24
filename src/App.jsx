import React, { useState } from 'react';

const QUESTION_BANK = {
  'Frontend Developer': {
    Junior: 'ความแตกต่างระหว่าง useEffect และ useMemo ใน React คืออะไร และควรใช้ตอนไหน?',
    Mid: 'อธิบายแนวคิดเรื่อง Core Web Vitals และวิธีปรับปรุงค่า LCP/CLS ในเว็บแอปขนาดใหญ่',
    Senior: 'หากต้องออกแบบ Design System สำหรับทีม 20 คน คุณจะวางสถาปัตยกรรม Component และ Testing อย่างไร?',
  },
  'Backend Developer': {
    Junior: 'REST API กับ GraphQL แตกต่างกันอย่างไร และเมื่อไหร่ควรเลือกใช้อะไร?',
    Mid: 'หาก Database เริ่มช้าเมื่อมีคนใช้งานพร้อมกันจำนวนมาก คุณมีขั้นตอนการหาคอขวดและแก้ปัญหาอย่างไร?',
    Senior: 'ออกแบบระบบ Notification ที่รองรับการส่ง 1 ล้านข้อความ/นาที โดยไม่ให้ข้อความตกหล่น',
  },
  'Full-Stack Developer': {
    Junior: 'ขั้นตอนตั้งแต่ผู้ใช้พิมพ์ URL บนเบราว์เซอร์จนหน้าเว็บแสดงผลเกิดอะไรขึ้นบ้าง?',
    Mid: 'จะจัดการเรื่อง Authentication ด้วย JWT และ Refresh Token อย่างไรให้ปลอดภัยจาก XSS และ CSRF?',
    Senior: 'อธิบายกลยุทธ์ Zero-Downtime Deployment และการทำ Rollback ในระบบ CI/CD ที่คุณเคยดูแล',
  },
  'UX/UI Designer': {
    Junior: 'User Journey Map ช่วยอะไรในการออกแบบฟีเจอร์ใหม่?',
    Mid: 'เมื่อผลวิจัยผู้ใช้ขัดแย้งกับความต้องการของฝ่ายธุรกิจ คุณมีวิธีหาจุดกึ่งกลางอย่างไร?',
    Senior: 'คุณวัดผลความสำเร็จของการ Redesign หน้าเว็บหลังปล่อยใช้งานจริงด้วยตัวชี้วัดใดบ้าง?',
  },
};

export default function App() {
  const [role, setRole] = useState('Frontend Developer');
  const [level, setLevel] = useState('Mid');
  const [started, setStarted] = useState(false);

  const currentQuestion = QUESTION_BANK[role][level];

  return (
    <div style={styles.page}>
      {/* Background Ambient Glows & Grid */}
      <div style={styles.gridOverlay} />
      <div style={styles.glowBlue} />
      <div style={styles.glowPurple} />

      {/* Navbar */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.brand}>
            <div style={styles.brandIcon}>IX</div>
            <span style={styles.brandText}>
              Interview<span style={styles.gradientText}>X</span>
            </span>
          </div>

          <nav style={styles.navLinks}>
            <span style={styles.navItem}>โหมดฝึกซ้อม</span>
            <span style={styles.navItem}>คลังคำถาม</span>
            <span style={styles.navItem}>วิเคราะห์ผล</span>
          </nav>

          <div style={styles.liveBadge}>
            <span style={styles.liveDot} />
            v1.0 • Live CI/CD
          </div>
        </div>
      </header>

      {/* Main Hero */}
      <main style={styles.main}>
        <div style={styles.heroBadge}>
          <span>✨ AI-Powered Mock Interview Studio</span>
        </div>

        <h1 style={styles.heroTitle}>
          ซ้อมสัมภาษณ์งานสายเทค <br />
          <span style={styles.gradientText}>แบบเสมือนจริงก่อนลงสนาม</span>
        </h1>

        <p style={styles.heroSubtitle}>
          เลือกตำแหน่งงานและระดับประสบการณ์ เพื่อจำลองคำถามจากบริษัทไอทีชั้นนำ
          พร้อมประเมินโครงสร้างคำตอบและคำแนะนำแบบเรียลไทม์
        </p>

        {/* Interactive Studio Card (Glassmorphism) */}
        <section style={styles.studioCard}>
          <div style={styles.studioTopBar}>
            <div style={styles.windowDots}>
              <span style={{ ...styles.dot, backgroundColor: '#ef4444' }} />
              <span style={{ ...styles.dot, backgroundColor: '#f59e0b' }} />
              <span style={{ ...styles.dot, backgroundColor: '#22c55e' }} />
            </div>
            <span style={styles.studioPath}>studio.interviewx.app / session</span>
            <span style={styles.studioStatus}>
              {started ? '● กำลังจำลอง' : '○ พร้อมเริ่ม'}
            </span>
          </div>

          <div style={styles.studioBody}>
            {/* Left Controls */}
            <div style={styles.controlPanel}>
              <label style={styles.label}>ตำแหน่งงาน (Role)</label>
              <div style={styles.roleGrid}>
                {Object.keys(QUESTION_BANK).map((item) => {
                  const active = role === item;
                  return (
                    <button
                      key={item}
                      onClick={() => {
                        setRole(item);
                        setStarted(false);
                      }}
                      style={{
                        ...styles.chipBtn,
                        ...(active ? styles.chipBtnActive : {}),
                      }}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <label style={{ ...styles.label, marginTop: '20px' }}>
                ระดับความยาก (Experience Level)
              </label>
              <div style={styles.levelRow}>
                {['Junior', 'Mid', 'Senior'].map((lvl) => {
                  const active = level === lvl;
                  return (
                    <button
                      key={lvl}
                      onClick={() => {
                        setLevel(lvl);
                        setStarted(false);
                      }}
                      style={{
                        ...styles.levelBtn,
                        ...(active ? styles.levelBtnActive : {}),
                      }}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>

              <button
                className="primary-btn"
                style={styles.ctaButton}
                onClick={() => setStarted(true)}
              >
                {started ? '🔄 สุ่ม/รีเฟรชคำถามปัจจุบัน' : '🚀 เริ่มจำลองการสัมภาษณ์'}
              </button>
            </div>

            {/* Right Preview Panel */}
            <div style={styles.previewPanel}>
              <div style={styles.previewHeader}>
                <span style={styles.aiTag}>AI Interviewer</span>
                <span style={styles.levelTag}>
                  {role} • {level}
                </span>
              </div>

              <div style={styles.questionBox}>
                <p style={styles.questionLabel}>
                  {started ? 'คำถามจำลองรอบที่ 1 / 5' : 'ตัวอย่างคำถามที่จะได้รับ'}
                </p>
                <p style={styles.questionText}>“{currentQuestion}”</p>
              </div>

              <div style={styles.metricsRow}>
                <div style={styles.metricMini}>
                  <span style={styles.metricVal}>02:00</span>
                  <span style={styles.metricKey}>เวลาแนะนำ</span>
                </div>
                <div style={styles.metricMini}>
                  <span style={styles.metricVal}>STAR</span>
                  <span style={styles.metricKey}>โครงสร้างคำตอบ</span>
                </div>
                <div style={styles.metricMini}>
                  <span style={styles.metricVal}>92%</span>
                  <span style={styles.metricKey}>ความแม่นยำ</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section style={styles.statsStrip}>
          <div style={styles.statBox}>
            <div style={styles.statNumber}>1,200+</div>
            <div style={styles.statLabel}>คำถามสายเทคอัปเดตใหม่</div>
          </div>
          <div style={styles.statDivider} />
          <div style={styles.statBox}>
            <div style={styles.statNumber}>4 สายงาน</div>
            <div style={styles.statLabel}>ครอบคลุมทุกบทบาทหลัก</div>
          </div>
          <div style={styles.statDivider} />
          <div style={styles.statBox}>
            <div style={styles.statNumber}>100%</div>
            <div style={styles.statLabel}>Automated Deploy ด้วย CI/CD</div>
          </div>
        </section>

        {/* Feature Grid */}
        <section style={styles.featuresGrid}>
          <div className="hover-card" style={styles.featureCard}>
            <div style={styles.featureIcon}>🎯</div>
            <h3 style={styles.featureTitle}>คำถามตรงสายงานจริง</h3>
            <p style={styles.featureDesc}>
              คัดสรรคำถาม Technical และ Behavioral ที่ถูกใช้จริงในการสัมภาษณ์ตำแหน่ง{' '}
              <strong>{role}</strong>
            </p>
          </div>
          <div className="hover-card" style={styles.featureCard}>
            <div style={styles.featureIcon}>⚡</div>
            <h3 style={styles.featureTitle}>Interactive Preview</h3>
            <p style={styles.featureDesc}>
              ทดลองสลับระดับความยากและตำแหน่งงานได้ทันทีบนหน้าเดียว พร้อมตอบสนองรวดเร็ว
            </p>
          </div>
          <div className="hover-card" style={styles.featureCard}>
            <div style={styles.featureIcon}>🛡️</div>
            <h3 style={styles.featureTitle}>CI/CD Ready Pipeline</h3>
            <p style={styles.featureDesc}>
              ทุกการแก้ไขโค้ดจะถูก Build และ Deploy ขึ้น GitHub Pages อัตโนมัติผ่าน GitHub Actions
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        Built with React + Vite • Deployed automatically via GitHub Actions
      </footer>
    </div>
  );
}

const styles = {
  page: {
    position: 'relative',
    minHeight: '100vh',
    width: '100%',
    backgroundColor: '#050811',
    color: '#f8fafc',
    overflow: 'hidden',
  },
  gridOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundImage:
      'linear-gradient(rgba(148, 163, 184, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1px, transparent 1px)',
    backgroundSize: '48px 48px',
    pointerEvents: 'none',
    zIndex: 0,
  },
  glowBlue: {
    position: 'fixed',
    top: '-160px',
    left: '15%',
    width: '520px',
    height: '520px',
    background: 'radial-gradient(circle, rgba(14, 165, 233, 0.28) 0%, transparent 70%)',
    filter: 'blur(60px)',
    animation: 'pulse-glow 8s ease-in-out infinite',
    pointerEvents: 'none',
    zIndex: 0,
  },
  glowPurple: {
    position: 'fixed',
    bottom: '-180px',
    right: '10%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, transparent 70%)',
    filter: 'blur(70px)',
    animation: 'pulse-glow 10s ease-in-out infinite',
    pointerEvents: 'none',
    zIndex: 0,
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 20,
    backdropFilter: 'blur(16px)',
    backgroundColor: 'rgba(5, 8, 17, 0.65)',
    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
  },
  headerInner: {
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  brandIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '800',
    fontSize: '14px',
    color: '#fff',
    boxShadow: '0 4px 16px rgba(14, 165, 233, 0.4)',
  },
  brandText: {
    fontSize: '21px',
    fontWeight: '800',
    letterSpacing: '-0.5px',
  },
  gradientText: {
    background: 'linear-gradient(90deg, #38bdf8, #818cf8, #c084fc)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  navLinks: {
    display: 'flex',
    gap: '28px',
    color: '#94a3b8',
    fontSize: '14px',
    fontWeight: '500',
  },
  navItem: {
    cursor: 'pointer',
  },
  liveBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#bae6fd',
    backgroundColor: 'rgba(14, 165, 233, 0.12)',
    border: '1px solid rgba(56, 189, 248, 0.3)',
    padding: '6px 14px',
    borderRadius: '999px',
  },
  liveDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#22c55e',
    boxShadow: '0 0 10px #22c55e',
    animation: 'blink 1.8s infinite',
  },
  main: {
    position: 'relative',
    zIndex: 10,
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '56px 24px 64px',
    textAlign: 'center',
  },
  heroBadge: {
    display: 'inline-block',
    padding: '7px 16px',
    borderRadius: '999px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#e0e7ff',
    backgroundColor: 'rgba(99, 102, 241, 0.14)',
    border: '1px solid rgba(129, 140, 248, 0.35)',
    marginBottom: '22px',
  },
  heroTitle: {
    fontSize: 'clamp(34px, 5vw, 56px)',
    fontWeight: '800',
    lineHeight: '1.18',
    letterSpacing: '-1px',
    marginBottom: '18px',
  },
  heroSubtitle: {
    maxWidth: '640px',
    margin: '0 auto 44px',
    fontSize: '17px',
    lineHeight: '1.65',
    color: '#94a3b8',
  },
  studioCard: {
    background: 'rgba(15, 23, 42, 0.7)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(148, 163, 184, 0.18)',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 30px 70px -20px rgba(0, 0, 0, 0.75)',
    marginBottom: '48px',
    textAlign: 'left',
  },
  studioTopBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 20px',
    backgroundColor: 'rgba(2, 6, 23, 0.6)',
    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
    fontSize: '12px',
    color: '#64748b',
  },
  windowDots: {
    display: 'flex',
    gap: '7px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
  },
  studioPath: {
    fontFamily: 'monospace',
    color: '#94a3b8',
  },
  studioStatus: {
    color: '#38bdf8',
    fontWeight: '600',
  },
  studioBody: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '28px',
    padding: '32px',
  },
  controlPanel: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#cbd5e1',
    marginBottom: '10px',
    letterSpacing: '0.2px',
  },
  roleGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '10px',
  },
  chipBtn: {
    padding: '11px 12px',
    borderRadius: '12px',
    border: '1px solid rgba(148, 163, 184, 0.18)',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    color: '#cbd5e1',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    textAlign: 'left',
  },
  chipBtnActive: {
    border: '1px solid #38bdf8',
    backgroundColor: 'rgba(14, 165, 233, 0.16)',
    color: '#ffffff',
    boxShadow: '0 0 0 1px rgba(56, 189, 248, 0.35)',
  },
  levelRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '26px',
  },
  levelBtn: {
    flex: 1,
    padding: '10px',
    borderRadius: '10px',
    border: '1px solid rgba(148, 163, 184, 0.18)',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    color: '#94a3b8',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  levelBtnActive: {
    border: '1px solid #818cf8',
    backgroundColor: 'rgba(99, 102, 241, 0.22)',
    color: '#ffffff',
  },
  ctaButton: {
    width: '100%',
    padding: '15px 20px',
    borderRadius: '14px',
    border: 'none',
    background: 'linear-gradient(135deg, #0284c7, #6366f1)',
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 10px 24px -6px rgba(14, 165, 233, 0.45)',
    marginTop: 'auto',
  },
  previewPanel: {
    background: 'linear-gradient(160deg, rgba(30, 41, 59, 0.65), rgba(15, 23, 42, 0.85))',
    border: '1px solid rgba(148, 163, 184, 0.16)',
    borderRadius: '18px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '20px',
  },
  previewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
  },
  aiTag: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#a5b4fc',
    backgroundColor: 'rgba(99, 102, 241, 0.18)',
    padding: '4px 10px',
    borderRadius: '8px',
  },
  levelTag: {
    fontSize: '12px',
    color: '#94a3b8',
  },
  questionBox: {
    padding: '18px',
    borderRadius: '14px',
    backgroundColor: 'rgba(2, 6, 23, 0.55)',
    border: '1px solid rgba(56, 189, 248, 0.18)',
  },
  questionLabel: {
    fontSize: '12px',
    color: '#38bdf8',
    fontWeight: '600',
    marginBottom: '8px',
  },
  questionText: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#f1f5f9',
    fontWeight: '500',
  },
  metricsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
  },
  metricMini: {
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    border: '1px solid rgba(148, 163, 184, 0.12)',
    borderRadius: '12px',
    padding: '12px 10px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  metricVal: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#e2e8f0',
  },
  metricKey: {
    fontSize: '11px',
    color: '#64748b',
  },
  statsStrip: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    padding: '28px 24px',
    borderRadius: '20px',
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    border: '1px solid rgba(148, 163, 184, 0.12)',
    marginBottom: '44px',
  },
  statBox: {
    textAlign: 'center',
    minWidth: '160px',
  },
  statNumber: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#f8fafc',
  },
  statLabel: {
    fontSize: '13px',
    color: '#94a3b8',
    marginTop: '4px',
  },
  statDivider: {
    width: '1px',
    height: '40px',
    backgroundColor: 'rgba(148, 163, 184, 0.15)',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '20px',
    textAlign: 'left',
  },
  featureCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    border: '1px solid rgba(148, 163, 184, 0.14)',
    borderRadius: '18px',
    padding: '26px',
  },
  featureIcon: {
    fontSize: '26px',
    marginBottom: '12px',
  },
  featureTitle: {
    fontSize: '17px',
    fontWeight: '700',
    marginBottom: '8px',
    color: '#f1f5f9',
  },
  featureDesc: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#94a3b8',
  },
  footer: {
    position: 'relative',
    zIndex: 10,
    textAlign: 'center',
    padding: '24px',
    fontSize: '13px',
    color: '#64748b',
    borderTop: '1px solid rgba(148, 163, 184, 0.1)',
  },
};