"use client";

import { useState } from "react";

const programs = [
  { code: "KG1", age: "بحسب شروط القبول المعتمدة", title: "البدايات", desc: "تهيئة الطفل للبيئة التعليمية، وتنمية التواصل والاستقلالية والفضول من خلال اللعب والاستكشاف.", color: "mint" },
  { code: "KG2", age: "بحسب شروط القبول المعتمدة", title: "الاكتشاف", desc: "توسيع المهارات اللغوية والعددية والاجتماعية، وإثراء التجارب العملية والإبداعية.", color: "pink" },
  { code: "KG3", age: "بحسب شروط القبول المعتمدة", title: "الاستعداد", desc: "تعزيز مهارات الاستعداد للتعلم والاعتماد على الذات والتفكير والتواصل.", color: "yellow" }
];

const approaches = [
  { name: "Montessori", ar: "مونتيسوري", text: "نستلهم منها الاستقلالية والتعلم الحسي والعملي، وإتاحة فرص الاختيار والتجربة." },
  { name: "HighScope", ar: "هاي سكوب", text: "نستلهم التعلم النشط ومشاركة الطفل في التخطيط والتنفيذ ومراجعة الخبرات." },
  { name: "Reggio Emilia", ar: "ريجيو إميليا", text: "نستلهم احترام فضول الطفل والتعبير والإبداع والمشروعات الاستكشافية." },
  { name: "EYFS", ar: "الإطار البريطاني للسنوات المبكرة", text: "نسترشد بمجالات النمو والتعلم الشامل والملاحظة المستمرة لتقدم الطفل." }
];

function Icon({ name }: { name: string }) {
  const common = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, React.ReactNode> = {
    heart: <><path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z"/></>,
    brain: <><path d="M12 5a3 3 0 0 0-5.8-1A3.5 3.5 0 0 0 4 10a3.5 3.5 0 0 0 2 6.3A3.5 3.5 0 0 0 12 19Z"/><path d="M12 5a3 3 0 0 1 5.8-1A3.5 3.5 0 0 1 20 10a3.5 3.5 0 0 1-2 6.3A3.5 3.5 0 0 1 12 19Z"/><path d="M12 5v14M8 9h4m4 4h-4"/></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1h1.4A3.7 3.7 0 0 0 21 10.8C21 6.5 17 3 12 3Z"/><path d="M7.5 10h.01M10 7.5h.01M14 7.5h.01M16.5 10h.01"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22Z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20M8 7h8M8 10h7"/></>,
    leaf: <><path d="M20 4C9 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-7 11-16Z"/><path d="M4 20c3-5 7-8 12-11"/></>,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>
  };
  return <svg {...common} aria-hidden="true">{paths[name] || paths.star}</svg>;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ parent_name: "", phone: "", email: "", child_name: "", birth_date: "", program: "KG1", notes: "" });

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966563170206";
  const phone = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "056 317 0206";
  const location = process.env.NEXT_PUBLIC_LOCATION || "القطيف – حي المدني";

  async function submitForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/admissions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "تعذر إرسال الطلب. يرجى المحاولة لاحقًا.");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع.");
    } finally { setLoading(false); }
  }

  const nav = [
    ["الرئيسية", "#home"], ["عن الروضة", "#about"], ["برامجنا", "#programs"],
    ["منهجيتنا", "#approach"], ["رحلة الطفل", "#day"], ["القبول والتسجيل", "#admissions"], ["تواصل معنا", "#contact"]
  ];

  return (
    <main>
      <div className="topline"><span>روضة صباحية</span><span>القطيف – حي المدني</span><span>للاستفسار: {phone}</span></div>
      <header className="header">
        <a className="brand" href="#home" aria-label="روضة علّمني Kids">
          <img src="/images/teach-me-kids-logo.jpeg" alt="الشعار الرسمي لمركز علّمني وروضة علّمني Kids" />
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="فتح القائمة">☰</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <button className="nav-cta" onClick={() => { setFormOpen(true); setMenuOpen(false); }}>ابدأ التسجيل</button>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="sparkle">✦</span> عالم صغير… وإمكانات كبيرة</div>
          <h1>بداية طفلك<br/><em>تستحق أن تكون مميزة</em></h1>
          <p>في روضة علّمني Kids نهيّئ بيئة صباحية دافئة تشجّع الطفل على الاكتشاف والتعلّم والتعبير، وترافق خطواته الأولى بثقة واهتمام.</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => setFormOpen(true)}>قدّم طلب الالتحاق <span>←</span></button>
            <a className="btn secondary" href="#about">اكتشف عالم علّمني</a>
          </div>
          <div className="hero-note"><span className="note-icon">✿</span><span>نتعلّم باللعب، وننمو بالاكتشاف، ونحتفي بكل خطوة.</span></div>
        </div>
        <div className="hero-art">
          <div className="art-blob"></div>
          <div className="floating-shape shape-star">✦</div><div className="floating-shape shape-circle"></div><div className="floating-shape shape-flower">✿</div>
          <div className="hero-photo"><img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1100&q=85" alt="طفلة سعيدة في أجواء طفولية مرحة" /></div>
          <div className="photo-tag"><span>♡</span> نكتشف… نتعلّم… ننمو</div>
          <div className="abc-blocks"><b>A</b><b>B</b><b>C</b></div>
        </div>
        <div className="hero-bottom"><span>تعلم</span><i></i><span>اكتشاف</span><i></i><span>إبداع</span><i></i><span>نمو</span></div>
      </section>

      <section className="trust-strip">
        <div><strong>بيئة محفّزة</strong><span>تراعي احتياجات الطفل</span></div>
        <div><strong>تعلم نشط</strong><span>بالتجربة واللعب</span></div>
        <div><strong>شراكة أسرية</strong><span>تواصل ومتابعة</span></div>
        <div><strong>نمو متوازن</strong><span>مهارات متعددة</span></div>
      </section>

      <section className="section about" id="about">
        <div className="section-intro">
          <span className="kicker">WELCOME TO TEACH ME KIDS</span>
          <h2>أكثر من مجرد روضة…<br/><em>إنها بداية حكاية</em></h2>
          <p>روضة علّمني Kids امتداد لعائلة مركز علّمني التعليمي، بهوية مخصصة لمرحلة الطفولة المبكرة. نؤمن أن لكل طفل طريقته في التعلم، وأن البيئة المحفزة والعلاقة الداعمة تساعدانه على اكتشاف إمكاناته.</p>
          <a className="text-link" href="#approach">اكتشفي فلسفتنا <span>←</span></a>
        </div>
        <div className="about-cards">
          <article className="mini-card peach"><div className="mini-icon">♡</div><h3>الأمان والانتماء</h3><p>علاقة دافئة تساعد الطفل على الشعور بالراحة والثقة.</p></article>
          <article className="mini-card mint"><div className="mini-icon">✿</div><h3>الفضول والاكتشاف</h3><p>مساحات للتجربة وطرح الأسئلة والتعلم النشط.</p></article>
          <article className="mini-card blue"><div className="mini-icon">✦</div><h3>التعبير والإبداع</h3><p>فرص للفن والحركة واللغة والتعبير عن الأفكار.</p></article>
          <article className="mini-card yellow"><div className="mini-icon">☼</div><h3>النمو المتوازن</h3><p>اهتمام بجوانب النمو المختلفة وفق عمر الطفل واحتياجه.</p></article>
        </div>
      </section>

      <section className="section programs-section" id="programs">
        <div className="center-heading"><span className="kicker">OUR PROGRAMS</span><h2>لكل مرحلة… <em>رحلتها الخاصة</em></h2><p>برامج الطفولة المبكرة مصممة لتراعي التدرج في التعلم والنمو.</p></div>
        <div className="program-grid">
          {programs.map((p) => <article className={`program-card ${p.color}`} key={p.code}>
            <div className="program-top"><span className="program-code">{p.code}</span><span className="program-spark">✦</span></div>
            <h3>{p.title}</h3><p>{p.desc}</p><div className="program-age">{p.age}</div>
            <button className="small-link" onClick={() => setFormOpen(true)}>استفسري عن المرحلة <span>←</span></button>
          </article>)}
        </div>
        <p className="fine-print">تُحدد أهلية القبول والفئة العمرية وفق ضوابط الترخيص وسياسة القبول المعتمدة للروضة.</p>
      </section>

      <section className="section approach-section" id="approach">
        <div className="center-heading"><span className="kicker">OUR EDUCATIONAL APPROACH</span><h2>نتعلم من العالم… <em>ونصنع تجربة علّمني</em></h2><p>نستلهم مبادئ تربوية عالمية ونكيّف الأنشطة بما يناسب أهداف البرنامج واحتياجات الأطفال.</p></div>
        <div className="approach-grid">
          {approaches.map((a, i) => <article className="approach-card" key={a.name}><div className={`approach-number n${i+1}`}>0{i+1}</div><h3>{a.name}</h3><span>{a.ar}</span><p>{a.text}</p></article>)}
        </div>
        <div className="approach-note">توضيح مهني: عرض هذه التوجهات يعني الاستلهام من مبادئها، ولا يعني اعتمادًا رسميًا أو تطبيقًا حصريًا كاملًا لأي منها.</div>
      </section>

      <section className="section skills-section">
        <div className="center-heading"><span className="kicker">WHOLE CHILD DEVELOPMENT</span><h2>نعتني بجوانب النمو <em>كلّها</em></h2><p>تجربة تعلم متوازنة تضع الطفل في قلب الاهتمام.</p></div>
        <div className="skills-grid">
          {[["brain","التطور المعرفي","التفكير، الملاحظة، حل المشكلات"],["book","اللغة والتواصل","الاستماع، التعبير، المفردات"],["palette","الإبداع والفنون","الرسم، التشكيل، الخيال"],["heart","النمو الاجتماعي والعاطفي","الثقة، التعاون، التعبير عن المشاعر"],["leaf","الحركة والاستقلالية","المهارات الحركية والعناية بالذات"],["star","الاستكشاف العلمي","التجربة، التساؤل، الاكتشاف"]].map(([icon,title,desc]) => <article className="skill" key={title}><div className="skill-icon"><Icon name={icon}/></div><div><h3>{title}</h3><p>{desc}</p></div></article>)}
        </div>
      </section>

      <section className="day-section" id="day">
        <div className="day-image"><img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1100&q=85" alt="أطفال يلعبون في مساحة خارجية" /></div>
        <div className="day-copy"><span className="kicker">A DAY AT TEACH ME KIDS</span><h2>كل يوم يحمل<br/><em>اكتشافًا جديدًا</em></h2><p>نخطط لخبرات يومية متنوعة تجمع بين التهيئة واللعب والتعلم والأنشطة الإبداعية، وفق الجدول المعتمد لكل مرحلة.</p>
          <ul><li>استقبال وتهيئة صباحية</li><li>حلقة تواصل وأنشطة لغوية</li><li>تجارب تعلم واستكشاف</li><li>فنون وحركة ولعب هادف</li><li>ختام اليوم والتواصل مع الأسرة</li></ul>
          <a className="text-link" href="#contact">تواصلي لمعرفة تفاصيل اليوم الدراسي <span>←</span></a>
        </div>
      </section>

      <section className="section family-section">
        <div className="family-panel"><div><span className="kicker">FAMILY PARTNERSHIP</span><h2>أنتم شركاؤنا في<br/><em>رحلة النمو</em></h2><p>نؤمن أن التواصل الواضح مع الأسرة يصنع فرقًا في تجربة الطفل. نعمل على مشاركة المعلومات والإرشادات وملاحظات التقدم عبر قنوات التواصل المعتمدة.</p><a className="btn light" href="#contact">تواصلي معنا</a></div><div className="family-doodle">♡<span>✦</span><b>✿</b></div></div>
      </section>

      <section className="section admissions-section" id="admissions">
        <div className="admissions-copy"><span className="kicker">ADMISSIONS</span><h2>خطوتكم الأولى<br/><em>تبدأ من هنا</em></h2><p>أرسلي طلب اهتمام بالالتحاق، وسيتواصل فريق الروضة معك لتوضيح الإجراءات والمواعيد المتاحة.</p><div className="admission-steps"><span><b>01</b> إرسال الطلب</span><span><b>02</b> مراجعة البيانات</span><span><b>03</b> التواصل واستكمال الإجراءات</span></div></div>
        <div className="admissions-box"><div className="box-icon">✿</div><h3>هل ترغبين بالتسجيل؟</h3><p>ابدئي بإرسال بيانات التواصل الأساسية.</p><button className="btn primary full" onClick={() => setFormOpen(true)}>ابدئي طلب الالتحاق</button><small>إرسال الطلب لا يعني تأكيد القبول أو حجز مقعد.</small></div>
      </section>

      <section className="contact-section" id="contact">
        <div><span className="kicker">LET’S CONNECT</span><h2>يسعدنا أن نكون<br/><em>جزءًا من بداية طفلك</em></h2><p>تواصلي معنا للتعرف على الروضة والبرامج وإجراءات القبول.</p></div>
        <div className="contact-details"><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"><span>واتساب</span><b>{phone}</b></a><div><span>الموقع</span><b>{location}</b></div><button className="btn white" onClick={() => setFormOpen(true)}>أرسلي استفسارك</button></div>
      </section>

      <footer className="footer">
        <img src="/images/teach-me-kids-logo.jpeg" alt="شعار روضة علّمني Kids" />
        <div><b>روضة علّمني Kids</b><span>بدايات صغيرة… لمستقبل كبير.</span></div>
        <span className="copyright">© {new Date().getFullYear()} Teach Me Kids. جميع الحقوق محفوظة.</span>
      </footer>

      {formOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setFormOpen(false); }}>
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
          <button className="modal-close" onClick={() => { setFormOpen(false); setSubmitted(false); }} aria-label="إغلاق">×</button>
          {submitted ? <div className="success-state"><div>✓</div><h2>تم استلام طلبك</h2><p>شكرًا لاهتمامك بروضة علّمني Kids. سيتواصل الفريق معك بعد مراجعة الطلب.</p><button className="btn primary" onClick={() => { setFormOpen(false); setSubmitted(false); }}>إغلاق</button></div> :
          <><span className="kicker">ADMISSION REQUEST</span><h2 id="form-title">طلب اهتمام بالالتحاق</h2><p className="modal-intro">يرجى إدخال بيانات التواصل والطفل. لا ترسلي مستندات حساسة عبر هذا النموذج.</p>
            <form onSubmit={submitForm} className="admission-form">
              <label>اسم ولي الأمر<input required value={form.parent_name} onChange={e => setForm({...form,parent_name:e.target.value})} /></label>
              <label>رقم الجوال<input required inputMode="tel" value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} /></label>
              <label>البريد الإلكتروني (اختياري)<input type="email" value={form.email} onChange={e => setForm({...form,email:e.target.value})} /></label>
              <label>اسم الطفل<input required value={form.child_name} onChange={e => setForm({...form,child_name:e.target.value})} /></label>
              <label>تاريخ الميلاد<input type="date" value={form.birth_date} onChange={e => setForm({...form,birth_date:e.target.value})} /></label>
              <label>المرحلة المطلوبة<select value={form.program} onChange={e => setForm({...form,program:e.target.value})}><option>KG1</option><option>KG2</option><option>KG3</option></select></label>
              <label className="wide">ملاحظات (اختياري)<textarea rows={3} value={form.notes} onChange={e => setForm({...form,notes:e.target.value})}/></label>
              <label className="consent wide"><input type="checkbox" required /> أوافق على استخدام بياناتي للتواصل بشأن هذا الطلب وفق سياسة الخصوصية.</label>
              {error && <p className="form-error wide">{error}</p>}
              <button className="btn primary full wide" disabled={loading}>{loading ? "جارٍ الإرسال…" : "إرسال الطلب"}</button>
            </form>
          </>}
        </div>
      </div>}
      <a className="whatsapp-float" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" aria-label="تواصل عبر واتساب">☏</a>
    </main>
  );
}
