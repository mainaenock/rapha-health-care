import css from "./AboutPage.css?raw";

export const metadata = { title: "About Us | Rapha Healthcare Facility", bodyClass: "antialiased bg-white", bodyId: "", css };

export default function AboutPage({ ui }) {
  return (
    <>
      <header className={"bg-white shadow-sm sticky top-0 z-50"}>
    <nav className={"mx-auto max-w-7xl px-4 py-3 flex items-center justify-between"}>
      <a href={"/pages/home.html"} className={"flex items-center gap-2 font-bold text-xl text-sky-700"}>
        <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-9 w-9"} />Rapha Healthcare
      </a>
      <button data-menu-button={""} {...ui.props("menu-button", "md:hidden border border-sky-200 rounded px-3 py-2 text-sky-800")}>☰ Menu</button>
      <div data-menu={""} {...ui.props("menu", "hidden md:flex gap-6 items-center absolute md:static left-0 right-0 top-full bg-white p-4 md:p-0 shadow md:shadow-none flex-col md:flex-row")}>
        <a href={"/pages/home.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Home</a>
        <a href={"/pages/about.html"} className={"font-bold text-teal-700 border-b-2 border-teal-700 pb-0.5"}>About</a>
        <a href={"/pages/services.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Services</a>
        <a href={"/pages/doctors.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Doctors</a>
        <a href={"/pages/contact.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Contact</a>
        <a href={"/login.html"} className={"text-sky-700 font-semibold"}>Login</a>
        <a href={"/register.html"} className={"rounded-full bg-sky-600 px-5 py-2 text-white font-semibold hover:bg-sky-700 transition text-sm"}>Register Free</a>
      </div>
    </nav>
  </header>


  <section className={"bg-gradient-to-br from-teal-800 via-teal-700 to-sky-700 text-white py-20"}>
    <div className={"mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-12 items-center"}>
      <div>
        <span className={"inline-block bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest"}>About Rapha</span>
        <h1 className={"text-5xl font-extrabold leading-tight"}>Care guided by compassion<br />and expertise.</h1>
        <p className={"mt-5 text-teal-100 text-lg max-w-lg leading-relaxed"}>Since 2012, Rapha Healthcare Facility has served Nairobi families with dignity, clinical integrity, and a genuine commitment to improving health outcomes in our community.</p>
        <div className={"mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"}>
          <div className={"bg-white/15 rounded-2xl p-4 border border-white/20"}><p className={"text-3xl font-black"}>2012</p><p className={"text-teal-200 text-xs mt-1"}>Year Founded</p></div>
          <div className={"bg-white/15 rounded-2xl p-4 border border-white/20"}><p className={"text-3xl font-black"}>12+</p><p className={"text-teal-200 text-xs mt-1"}>Doctors</p></div>
          <div className={"bg-white/15 rounded-2xl p-4 border border-white/20"}><p className={"text-3xl font-black"}>8,500+</p><p className={"text-teal-200 text-xs mt-1"}>Patients</p></div>
          <div className={"bg-white/15 rounded-2xl p-4 border border-white/20"}><p className={"text-3xl font-black"}>5</p><p className={"text-teal-200 text-xs mt-1"}>Specialties</p></div>
        </div>
      </div>
      <div className={"hidden md:block"}>
        <img src={"https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=700&q=80"} alt={"Rapha Healthcare medical team"} className={"obj-cover rounded-3xl shadow-2xl w-full h-96 border-4 border-white/20"} />
      </div>
    </div>
  </section>

  <main>

    <section className={"mx-auto max-w-7xl px-4 py-20"}>
      <div className={"text-center mb-12"}>
        <span className={"text-teal-600 font-bold uppercase tracking-widest text-xs"}>Who we are</span>
        <h2 className={"mt-2 text-4xl font-extrabold text-slate-900"}>Our purpose, vision &amp; values</h2>
      </div>
      <div className={"grid gap-8 md:grid-cols-2"}>
        <article className={"hover-lift card p-10 border-t-4 border-teal-500"}>
          <div className={"text-5xl mb-5"}>🎯</div>
          <h2 className={"text-2xl font-bold text-slate-900"}>Our Mission</h2>
          <p className={"mt-4 text-slate-600 leading-relaxed"}>To provide accessible, respectful, and evidence-based healthcare that strengthens the bond between patients and their care teams. We believe every person — regardless of background, gender, tribe, or income — deserves attentive, high-quality medical care delivered with dignity and warmth.</p>
        </article>
        <article className={"hover-lift card p-10 border-t-4 border-sky-500"}>
          <div className={"text-5xl mb-5"}>🔭</div>
          <h2 className={"text-2xl font-bold text-slate-900"}>Our Vision</h2>
          <p className={"mt-4 text-slate-600 leading-relaxed"}>To be East Africa's most trusted community healthcare facility — one where technology enhances the human touch rather than replacing it. We envision a Kenya where every family has a trusted primary care team at their fingertips, available through a simple app or a short walk to our clinic.</p>
        </article>
      </div>
      <div className={"mt-8 hover-lift card p-10"}>
        <div className={"text-5xl mb-5"}>💎</div>
        <h2 className={"text-2xl font-bold text-slate-900 mb-6"}>Our Core Values</h2>
        <div className={"grid gap-5 sm:grid-cols-2 lg:grid-cols-4"}>
          <div className={"bg-teal-50 rounded-2xl p-6 border border-teal-100"}>
            <div className={"text-3xl mb-3"}>🫀</div>
            <h3 className={"font-bold text-teal-800 text-lg"}>Patient Dignity</h3>
            <p className={"mt-2 text-sm text-slate-600 leading-relaxed"}>Every patient is treated with empathy, respect, and cultural sensitivity — regardless of gender, age, tribe, or background. We listen first, diagnose second.</p>
          </div>
          <div className={"bg-sky-50 rounded-2xl p-6 border border-sky-100"}>
            <div className={"text-3xl mb-3"}>📋</div>
            <h3 className={"font-bold text-sky-800 text-lg"}>Clinical Integrity</h3>
            <p className={"mt-2 text-sm text-slate-600 leading-relaxed"}>Our decisions are grounded in current evidence and clinical best practices. We never cut corners when it comes to patient safety, accuracy, or transparency.</p>
          </div>
          <div className={"bg-indigo-50 rounded-2xl p-6 border border-indigo-100"}>
            <div className={"text-3xl mb-3"}>🔐</div>
            <h3 className={"font-bold text-indigo-800 text-lg"}>Privacy &amp; Trust</h3>
            <p className={"mt-2 text-sm text-slate-600 leading-relaxed"}>Medical data is confidential. We comply fully with Kenya's Data Protection Act (2019) and maintain strict information security standards across all systems.</p>
          </div>
          <div className={"bg-orange-50 rounded-2xl p-6 border border-orange-100"}>
            <div className={"text-3xl mb-3"}>⏱</div>
            <h3 className={"font-bold text-orange-800 text-lg"}>Timely, Coordinated Care</h3>
            <p className={"mt-2 text-sm text-slate-600 leading-relaxed"}>From booking to results, we design every step to minimise waiting times and ensure seamless coordination between departments, doctors, and patients.</p>
          </div>
        </div>
      </div>
    </section>


    <section className={"bg-slate-50 border-y border-slate-100 py-20"}>
      <div className={"mx-auto max-w-4xl px-4"}>
        <div className={"text-center mb-14"}>
          <span className={"text-teal-600 font-bold uppercase tracking-widest text-xs"}>Our journey</span>
          <h2 className={"mt-2 text-4xl font-extrabold text-slate-900"}>How Rapha grew</h2>
          <p className={"mt-3 text-slate-500 max-w-xl mx-auto"}>From a small two-room clinic to a fully digital, multi-specialty facility serving thousands.</p>
        </div>
        <div className={"tl-line pl-10 space-y-12"}>
          <div className={"relative"}>
            <div className={"absolute -left-[52px] top-1 w-7 h-7 rounded-full bg-teal-600 border-4 border-white shadow-md flex items-center justify-center text-white text-xs font-bold"}>1</div>
            <span className={"text-xs font-bold text-teal-600 uppercase tracking-widest"}>2012</span>
            <h3 className={"font-bold text-slate-800 text-xl mt-1"}>Founded in Westlands</h3>
            <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>Rapha Healthcare Facility opened its doors in Westlands, Nairobi, with two general practitioners, a reception desk, and a determination to deliver compassionate, affordable care. In the first month, we served 120 patients.</p>
          </div>
          <div className={"relative"}>
            <div className={"absolute -left-[52px] top-1 w-7 h-7 rounded-full bg-teal-600 border-4 border-white shadow-md flex items-center justify-center text-white text-xs font-bold"}>2</div>
            <span className={"text-xs font-bold text-teal-600 uppercase tracking-widest"}>2015</span>
            <h3 className={"font-bold text-slate-800 text-xl mt-1"}>Maternal &amp; Pediatric Wing Opened</h3>
            <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>We added a dedicated Women's Health and Paediatrics wing, bringing specialist care for mothers and children under one roof. Within twelve months, appointment numbers tripled. Dr. Kamau joined as Head of Maternal Health.</p>
          </div>
          <div className={"relative"}>
            <div className={"absolute -left-[52px] top-1 w-7 h-7 rounded-full bg-teal-600 border-4 border-white shadow-md flex items-center justify-center text-white text-xs font-bold"}>3</div>
            <span className={"text-xs font-bold text-teal-600 uppercase tracking-widest"}>2018</span>
            <h3 className={"font-bold text-slate-800 text-xl mt-1"}>In-House Laboratory &amp; Imaging Suite</h3>
            <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>We launched a full ISO-accredited diagnostic laboratory and digital radiology suite with ultrasound and X-ray capabilities. Same-day results became possible for most routine tests — transforming patient flow and reducing referrals.</p>
          </div>
          <div className={"relative"}>
            <div className={"absolute -left-[52px] top-1 w-7 h-7 rounded-full bg-teal-600 border-4 border-white shadow-md flex items-center justify-center text-white text-xs font-bold"}>4</div>
            <span className={"text-xs font-bold text-teal-600 uppercase tracking-widest"}>2022</span>
            <h3 className={"font-bold text-slate-800 text-xl mt-1"}>Digital Patient Platform Launched</h3>
            <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>We launched our fully digital booking, records, messaging, and payment platform — integrating M-Pesa (Daraja) and Paystack so patients can access and pay for care from anywhere in Kenya. 2,000 patients registered in the first 3 months.</p>
          </div>
          <div className={"relative"}>
            <div className={"absolute -left-[52px] top-1 w-7 h-7 rounded-full bg-sky-600 border-4 border-white shadow-md flex items-center justify-center text-white text-xs font-bold"}>✓</div>
            <span className={"text-xs font-bold text-sky-600 uppercase tracking-widest"}>Today</span>
            <h3 className={"font-bold text-slate-800 text-xl mt-1"}>Serving 8,500+ Nairobi Families</h3>
            <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>With 12 specialist doctors, 5 core services, an ISO-accredited lab, digital imaging, and a fully encrypted patient portal, Rapha continues to expand its reach across Nairobi. Our mission remains unchanged: compassionate, evidence-based care for every Kenyan family.</p>
          </div>
        </div>
      </div>
    </section>


    <section className={"mx-auto max-w-7xl px-4 py-20"}>
      <div className={"grid md:grid-cols-2 gap-14 items-center"}>
        <div>
          <span className={"text-teal-600 font-bold uppercase tracking-widest text-xs"}>Our facility</span>
          <h2 className={"mt-2 text-4xl font-extrabold text-slate-900"}>Modern equipment, warm environment</h2>
          <p className={"mt-4 text-slate-600 leading-relaxed"}>Our Westlands clinic is designed to put patients at ease from the moment they walk through the door. Quiet consultation rooms, a fully equipped diagnostic laboratory, digital imaging suite, and a welcoming waiting area make every visit as comfortable as possible.</p>
          <ul className={"mt-6 space-y-4 text-sm text-slate-700"}>
            <li className={"flex items-start gap-3"}><span className={"mt-0.5 w-6 h-6 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center flex-shrink-0 text-xs"}>✓</span><span><strong>10 private consultation rooms</strong> — soundproofed for complete patient privacy</span></li>
            <li className={"flex items-start gap-3"}><span className={"mt-0.5 w-6 h-6 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center flex-shrink-0 text-xs"}>✓</span><span><strong>ISO 15189 accredited diagnostic lab</strong> — results in 2–4 hours for most tests</span></li>
            <li className={"flex items-start gap-3"}><span className={"mt-0.5 w-6 h-6 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center flex-shrink-0 text-xs"}>✓</span><span><strong>Digital ultrasound &amp; X-ray imaging centre</strong> — reports within 24 hours</span></li>
            <li className={"flex items-start gap-3"}><span className={"mt-0.5 w-6 h-6 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center flex-shrink-0 text-xs"}>✓</span><span><strong>Dedicated Women's Health &amp; Paediatric wards</strong></span></li>
            <li className={"flex items-start gap-3"}><span className={"mt-0.5 w-6 h-6 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center flex-shrink-0 text-xs"}>✓</span><span><strong>Accessible parking &amp; wheelchair access</strong> throughout the facility</span></li>
            <li className={"flex items-start gap-3"}><span className={"mt-0.5 w-6 h-6 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center flex-shrink-0 text-xs"}>✓</span><span><strong>24-hour emergency response line</strong> — +254 700 999 999</span></li>
          </ul>
        </div>
        <div className={"grid grid-cols-2 gap-4"}>
          <img src={"https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=500&q=80"} alt={"Consultation room"} className={"obj-cover rounded-2xl shadow-lg w-full h-48"} />
          <img src={"https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=80"} alt={"Laboratory"} className={"obj-cover rounded-2xl shadow-lg w-full h-48"} />
          <img src={"https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=500&q=80"} alt={"Radiology"} className={"obj-cover rounded-2xl shadow-lg w-full h-48"} />
          <img src={"https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=500&q=80"} alt={"Medical team"} className={"obj-cover rounded-2xl shadow-lg w-full h-48"} />
        </div>
      </div>
    </section>


    <section className={"bg-gradient-to-r from-teal-800 to-sky-800 text-white py-16"}>
      <div className={"mx-auto max-w-7xl px-4 text-center"}>
        <h2 className={"text-3xl font-extrabold mb-10"}>Accreditations &amp; partnerships</h2>
        <div className={"grid gap-6 sm:grid-cols-2 lg:grid-cols-4"}>
          <div className={"bg-white/10 rounded-2xl p-7 border border-white/15"}><div className={"text-4xl mb-3"}>🏛</div><h3 className={"font-bold text-lg"}>Ministry of Health Kenya</h3><p className={"mt-2 text-teal-200 text-sm"}>Fully licensed and registered healthcare facility compliant with all MOH Kenya standards and regulations.</p></div>
          <div className={"bg-white/10 rounded-2xl p-7 border border-white/15"}><div className={"text-4xl mb-3"}>⚕️</div><h3 className={"font-bold text-lg"}>Kenya Medical Association</h3><p className={"mt-2 text-teal-200 text-sm"}>Every physician holds current KMA registration and an active annual practising certificate.</p></div>
          <div className={"bg-white/10 rounded-2xl p-7 border border-white/15"}><div className={"text-4xl mb-3"}>💚</div><h3 className={"font-bold text-lg"}>NHIF Accredited</h3><p className={"mt-2 text-teal-200 text-sm"}>We accept National Hospital Insurance Fund for outpatient consultations and select diagnostic services.</p></div>
          <div className={"bg-white/10 rounded-2xl p-7 border border-white/15"}><div className={"text-4xl mb-3"}>🔬</div><h3 className={"font-bold text-lg"}>ISO 15189 Lab Standards</h3><p className={"mt-2 text-teal-200 text-sm"}>Our diagnostic laboratory operates under ISO 15189 quality management standards for medical laboratories.</p></div>
        </div>
      </div>
    </section>


    <section className={"bg-white py-16 text-center border-t border-slate-100"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <h2 className={"text-4xl font-extrabold text-slate-900"}>Become part of the Rapha family</h2>
        <p className={"mt-4 text-slate-500 max-w-xl mx-auto"}>Register as a patient today and experience the difference that compassionate, evidence-based care makes.</p>
        <div className={"mt-8 flex flex-wrap justify-center gap-4"}>
          <a href={"/register.html"} className={"rounded-full bg-teal-600 text-white font-bold px-10 py-4 hover:bg-teal-700 transition shadow-lg"}>Create Patient Account</a>
          <a href={"/pages/contact.html"} className={"rounded-full border-2 border-teal-600 text-teal-600 px-10 py-4 font-bold hover:bg-teal-50 transition"}>Get in Touch</a>
        </div>
      </div>
    </section>
  </main>

  <footer className={"bg-sky-950 px-4 py-14 text-sky-200"}>
    <div className={"mx-auto max-w-7xl grid gap-10 md:grid-cols-4"}>
      <div><div className={"flex items-center gap-2 mb-3"}><img src={"/assets/images/logo.svg"} alt={""} className={"h-8 w-8"} /><span className={"font-bold text-white text-lg"}>Rapha Healthcare</span></div><p className={"text-sm"}>Compassionate care for every Kenyan family since 2012.</p></div>
      <div><h3 className={"font-bold text-white mb-4"}>Pages</h3><ul className={"space-y-2 text-sm"}><li><a href={"/pages/home.html"} className={"hover:text-white"}>Home</a></li><li><a href={"/pages/about.html"} className={"hover:text-white"}>About</a></li><li><a href={"/pages/services.html"} className={"hover:text-white"}>Services</a></li><li><a href={"/pages/doctors.html"} className={"hover:text-white"}>Doctors</a></li><li><a href={"/pages/contact.html"} className={"hover:text-white"}>Contact</a></li></ul></div>
      <div><h3 className={"font-bold text-white mb-4"}>Contact</h3><ul className={"space-y-2 text-sm"}><li>📍 Westlands, Nairobi</li><li>📞 +254 700 123 456</li><li>✉️ care@raphahealth.local</li><li className={"text-red-400"}>🚨 +254 700 999 999</li></ul></div>
      <div><h3 className={"font-bold text-white mb-4"}>Hours</h3><ul className={"space-y-2 text-sm"}><li>Mon–Fri: 8 AM – 5 PM</li><li>Sat: 9 AM – 2 PM</li><li>Sun: Emergency only</li></ul></div>
    </div>
    <div className={"mt-10 border-t border-sky-800 pt-6 text-center text-xs text-sky-500"}>© 2026 Rapha Healthcare Facility | MOH Licensed</div>
  </footer>
    </>
  );
}
