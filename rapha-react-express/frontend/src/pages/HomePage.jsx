import css from "./HomePage.css?raw";

export const metadata = { title: "Home | Rapha Healthcare Facility", bodyClass: "antialiased bg-white", bodyId: "", css };

export default function HomePage({ ui }) {
  return (
    <>
      <header className={"bg-white shadow-sm sticky top-0 z-50"}>
    <nav className={"mx-auto max-w-7xl px-4 py-3 flex items-center justify-between"}>
      <a href={"/pages/home.html"} className={"flex items-center gap-2 font-bold text-xl text-sky-700"}>
        <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-9 w-9"} />Rapha Healthcare
      </a>
      <button data-menu-button={""} {...ui.props("menu-button", "md:hidden border border-sky-200 rounded px-3 py-2 text-sky-800")}>☰ Menu</button>
      <div data-menu={""} {...ui.props("menu", "hidden md:flex gap-6 items-center absolute md:static left-0 right-0 top-full bg-white p-4 md:p-0 shadow md:shadow-none flex-col md:flex-row")}>
        <a href={"/pages/home.html"} className={"font-bold text-sky-700 border-b-2 border-sky-700 pb-0.5"}>Home</a>
        <a href={"/pages/about.html"} className={"text-slate-700 hover:text-sky-700 transition"}>About</a>
        <a href={"/pages/services.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Services</a>
        <a href={"/pages/doctors.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Doctors</a>
        <a href={"/pages/contact.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Contact</a>
        <a href={"/login.html"} className={"text-sky-700 font-semibold"}>Login</a>
        <a href={"/register.html"} className={"rounded-full bg-sky-600 px-5 py-2 text-white font-semibold hover:bg-sky-700 transition text-sm"}>Register Free</a>
      </div>
    </nav>
  </header>


  <section className={"hero-bg min-h-[600px] flex items-center"}>
    <div className={"hero-overlay w-full min-h-[600px] flex items-center"}>
      <div className={"mx-auto max-w-7xl px-4 py-28 text-white w-full grid md:grid-cols-2 gap-12 items-center"}>
        <div>
          <span className={"inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest"}>🏥 Westlands · Nairobi · Est. 2012</span>
          <h1 className={"text-5xl md:text-6xl font-extrabold leading-tight"}>Your health,<br />our priority.</h1>
          <p className={"mt-5 text-sky-100 text-lg max-w-lg leading-relaxed"}>Expert Kenyan doctors. Digital records. Instant M-Pesa payments. Everything your family needs — in one trusted platform.</p>
          <div className={"mt-8 flex flex-wrap gap-4"}>
            <a href={"/register.html"} className={"rounded-full bg-white px-8 py-3.5 font-bold text-sky-700 hover:bg-sky-50 shadow-xl transition text-base"}>Get Started Free</a>
            <a href={"/pages/services.html"} className={"rounded-full border-2 border-white/70 px-8 py-3.5 font-bold hover:bg-white/10 transition text-base"}>Our Services</a>
          </div>
        </div>

        <div className={"hidden md:grid grid-cols-2 gap-4"}>
          <div className={"bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20"}>
            <p className={"text-4xl font-black"}>12+</p><p className={"text-sky-200 mt-1 text-sm"}>Specialist Doctors</p>
          </div>
          <div className={"bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20"}>
            <p className={"text-4xl font-black"}>8,500+</p><p className={"text-sky-200 mt-1 text-sm"}>Patients Served</p>
          </div>
          <div className={"bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20"}>
            <p className={"text-4xl font-black"}>98%</p><p className={"text-sky-200 mt-1 text-sm"}>Satisfaction Rate</p>
          </div>
          <div className={"bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20"}>
            <p className={"text-4xl font-black"}>24/7</p><p className={"text-sky-200 mt-1 text-sm"}>Emergency Line</p>
          </div>
        </div>
      </div>
    </div>
  </section>


  <div className={"bg-sky-700 text-white py-3 ticker-wrap text-sm font-semibold"}>
    <div className={"ticker"}>
        ✅ NHIF Accepted  •  ✅ M-Pesa Payments  •  ✅ KMA Registered Physicians  •  ✅ MOH Licensed Facility  •  ✅ ISO Accredited Laboratory  •  ✅ Paystack Card Payments  •  ✅ Digital Health Records  •  🚨 24/7 Emergency Line: +254 700 999 999  •
        ✅ NHIF Accepted  •  ✅ M-Pesa Payments  •  ✅ KMA Registered Physicians  •  ✅ MOH Licensed Facility  •  ✅ ISO Accredited Laboratory  •  ✅ Paystack Card Payments  •  ✅ Digital Health Records  •  🚨 24/7 Emergency Line: +254 700 999 999  •
    </div>
  </div>

  <main>

    <section className={"mx-auto max-w-7xl px-4 py-20"}>
      <div className={"text-center mb-12"}>
        <span className={"text-sky-600 font-bold uppercase tracking-widest text-xs"}>Why choose us</span>
        <h2 className={"mt-2 text-4xl font-extrabold text-slate-900"}>Healthcare built around you</h2>
        <p className={"mt-3 text-slate-500 max-w-2xl mx-auto"}>We combine skilled doctors, modern facilities, and smart digital tools to deliver care that is compassionate, efficient, and affordable for every Kenyan family.</p>
      </div>
      <div className={"grid gap-6 md:grid-cols-3"}>
        <article className={"service-hover card p-8"}>
          <div className={"text-5xl mb-4"}>👩‍⚕️</div>
          <h3 className={"text-xl font-bold text-slate-900"}>Experienced clinicians</h3>
          <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Our team includes GPs, paediatricians, obstetricians, radiologists, and pathologists — all trained at accredited Kenyan and international universities. Each physician holds current KMA registration and practises evidence-based medicine.</p>
          <a href={"/pages/doctors.html"} className={"mt-4 inline-flex items-center gap-1 text-sky-600 font-semibold text-sm hover:underline"}>Meet our doctors →</a>
        </article>
        <article className={"service-hover card p-8"}>
          <div className={"text-5xl mb-4"}>🏥</div>
          <h3 className={"text-xl font-bold text-slate-900"}>Accessible services</h3>
          <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>From general care and maternal health to paediatrics, in-house diagnostics, and digital imaging — all five of our core services are available under one roof in Westlands, with transparent pricing starting from KES 1,800.</p>
          <a href={"/pages/services.html"} className={"mt-4 inline-flex items-center gap-1 text-sky-600 font-semibold text-sm hover:underline"}>View services &amp; pricing →</a>
        </article>
        <article className={"service-hover card p-8"}>
          <div className={"text-5xl mb-4"}>💳</div>
          <h3 className={"text-xl font-bold text-slate-900"}>Secure &amp; flexible payments</h3>
          <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Pay with M-Pesa (Daraja), Paystack card, or use your NHIF card at reception. Every transaction is verified server-side. Full payment history lives in your patient dashboard — no paper receipts to lose.</p>
          <a href={"/pages/services.html"} className={"mt-4 inline-flex items-center gap-1 text-sky-600 font-semibold text-sm hover:underline"}>View pricing →</a>
        </article>
        <article className={"service-hover card p-8"}>
          <div className={"text-5xl mb-4"}>🗂</div>
          <h3 className={"text-xl font-bold text-slate-900"}>Digital health records</h3>
          <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Your consultation notes, prescriptions, lab results, and imaging reports are stored securely in your personal patient portal. Access them from any phone or computer, any time — no more lost files or repeated tests.</p>
        </article>
        <article className={"service-hover card p-8"}>
          <div className={"text-5xl mb-4"}>💬</div>
          <h3 className={"text-xl font-bold text-slate-900"}>Secure patient messaging</h3>
          <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Follow up with your doctor through our encrypted in-app messaging system. Ask about your results, request prescription refills, or clarify your treatment plan — all without calling the front desk.</p>
        </article>
        <article className={"service-hover card p-8"}>
          <div className={"text-5xl mb-4"}>🔒</div>
          <h3 className={"text-xl font-bold text-slate-900"}>Privacy &amp; data protection</h3>
          <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>All personal and medical data is encrypted at rest and in transit. We comply fully with Kenya's Data Protection Act (2019) and international healthcare confidentiality standards. Your data is never sold or shared without your consent.</p>
        </article>
      </div>
    </section>


    <section className={"bg-gradient-to-r from-sky-900 to-sky-700 text-white py-20"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <div className={"text-center mb-12"}>
          <span className={"text-sky-300 font-bold uppercase tracking-widest text-xs"}>What we treat</span>
          <h2 className={"mt-2 text-4xl font-extrabold"}>Our 5 core services</h2>
          <p className={"mt-3 text-sky-200 max-w-xl mx-auto text-sm"}>Transparent pricing. Expert clinicians. Fast digital results. Book any service in minutes.</p>
        </div>
        <div className={"grid gap-5 sm:grid-cols-2 lg:grid-cols-5"}>
          <a href={"/pages/services.html#consultation"} className={"group bg-white/10 hover:bg-white/20 transition rounded-2xl p-7 text-center border border-white/10 hover:border-white/30"}>
            <div className={"text-5xl mb-3"}>🩺</div>
            <h3 className={"font-bold text-lg"}>General Consultation</h3>
            <p className={"mt-2 text-sky-300 text-sm"}>Assessment, diagnosis &amp; prescriptions</p>
            <p className={"mt-3 font-black text-2xl"}>KES 2,500</p>
          </a>
          <a href={"/pages/services.html#maternal"} className={"group bg-white/10 hover:bg-white/20 transition rounded-2xl p-7 text-center border border-white/10 hover:border-white/30"}>
            <div className={"text-5xl mb-3"}>🤰</div>
            <h3 className={"font-bold text-lg"}>Maternal Care</h3>
            <p className={"mt-2 text-sky-300 text-sm"}>Prenatal, delivery &amp; postnatal support</p>
            <p className={"mt-3 font-black text-2xl"}>KES 3,500</p>
          </a>
          <a href={"/pages/services.html#pediatrics"} className={"group bg-white/10 hover:bg-white/20 transition rounded-2xl p-7 text-center border border-white/10 hover:border-white/30"}>
            <div className={"text-5xl mb-3"}>👶</div>
            <h3 className={"font-bold text-lg"}>Pediatrics</h3>
            <p className={"mt-2 text-sky-300 text-sm"}>Infant to adolescent primary care</p>
            <p className={"mt-3 font-black text-2xl"}>KES 2,200</p>
          </a>
          <a href={"/pages/services.html#laboratory"} className={"group bg-white/10 hover:bg-white/20 transition rounded-2xl p-7 text-center border border-white/10 hover:border-white/30"}>
            <div className={"text-5xl mb-3"}>🧪</div>
            <h3 className={"font-bold text-lg"}>Laboratory Tests</h3>
            <p className={"mt-2 text-sky-300 text-sm"}>FBC, metabolic panels, cultures</p>
            <p className={"mt-3 font-black text-2xl"}>KES 1,800+</p>
          </a>
          <a href={"/pages/services.html#radiology"} className={"group bg-white/10 hover:bg-white/20 transition rounded-2xl p-7 text-center border border-white/10 hover:border-white/30"}>
            <div className={"text-5xl mb-3"}>📡</div>
            <h3 className={"font-bold text-lg"}>Radiology</h3>
            <p className={"mt-2 text-sky-300 text-sm"}>Ultrasound, X-ray &amp; Doppler</p>
            <p className={"mt-3 font-black text-2xl"}>KES 4,200+</p>
          </a>
        </div>
        <div className={"mt-10 text-center"}>
          <a href={"/pages/services.html"} className={"inline-block rounded-full border-2 border-white/60 px-10 py-3 font-bold hover:bg-white/10 transition"}>See full service details &amp; FAQs →</a>
        </div>
      </div>
    </section>


    <section className={"bg-sky-50 py-20"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <div className={"flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"}>
          <div>
            <span className={"text-sky-600 font-bold uppercase tracking-widest text-xs"}>Medical team</span>
            <h2 className={"mt-2 text-4xl font-extrabold text-slate-900"}>Doctors who truly care</h2>
            <p className={"mt-2 text-slate-500 max-w-lg"}>Our physicians trained at top Kenyan institutions and bring cultural empathy alongside clinical excellence.</p>
          </div>
          <a href={"/pages/doctors.html"} className={"rounded-full border border-sky-600 text-sky-600 px-6 py-2 font-semibold text-sm hover:bg-sky-600 hover:text-white transition whitespace-nowrap"}>View all 6 doctors →</a>
        </div>
        <div className={"grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          <article className={"card overflow-hidden service-hover"}>
            <img src={"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80"} alt={"Dr. Sarah Njeri"} className={"obj-top w-full h-60"} />
            <div className={"p-6"}>
              <span className={"text-xs font-bold bg-sky-100 text-sky-700 px-3 py-1 rounded-full"}>General Practice</span>
              <h3 className={"mt-3 font-bold text-lg text-slate-900"}>Dr. Sarah Njeri</h3>
              <p className={"text-slate-500 text-sm mt-1"}>MBChB, MMed (Family Medicine) · UoN · 12 yrs</p>
              <p className={"mt-3 text-slate-600 text-sm"}>Specialises in chronic disease management, hypertension, diabetes, and preventive care for all ages.</p>
              <a href={"/pages/doctors.html"} className={"mt-4 inline-block text-sky-600 font-semibold text-sm hover:underline"}>View profile &amp; book →</a>
            </div>
          </article>
          <article className={"card overflow-hidden service-hover"}>
            <img src={"https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&q=80"} alt={"Dr. Owen Mwangi"} className={"obj-top w-full h-60"} />
            <div className={"p-6"}>
              <span className={"text-xs font-bold bg-teal-100 text-teal-700 px-3 py-1 rounded-full"}>Pediatrics</span>
              <h3 className={"mt-3 font-bold text-lg text-slate-900"}>Dr. Owen Mwangi</h3>
              <p className={"text-slate-500 text-sm mt-1"}>MBChB, MMed (Pediatrics) · KU · 9 yrs</p>
              <p className={"mt-3 text-slate-600 text-sm"}>Expert in neonatal care, immunisation, child development milestones, and paediatric nutrition counselling.</p>
              <a href={"/pages/doctors.html"} className={"mt-4 inline-block text-sky-600 font-semibold text-sm hover:underline"}>View profile &amp; book →</a>
            </div>
          </article>
          <article className={"card overflow-hidden service-hover"}>
            <img src={"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80"} alt={"Dr. Anne Kamau"} className={"obj-top w-full h-60"} />
            <div className={"p-6"}>
              <span className={"text-xs font-bold bg-pink-100 text-pink-700 px-3 py-1 rounded-full"}>Maternal Health</span>
              <h3 className={"mt-3 font-bold text-lg text-slate-900"}>Dr. Anne Kamau</h3>
              <p className={"text-slate-500 text-sm mt-1"}>MBChB, MMed (Obs &amp; Gynae) · UoN · 14 yrs</p>
              <p className={"mt-3 text-slate-600 text-sm"}>WHO Maternal Health Champion. Leads our antenatal care programme for high-risk and routine pregnancies.</p>
              <a href={"/pages/doctors.html"} className={"mt-4 inline-block text-sky-600 font-semibold text-sm hover:underline"}>View profile &amp; book →</a>
            </div>
          </article>
        </div>
      </div>
    </section>


    <section className={"bg-white py-20 border-y border-slate-100"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <div className={"text-center mb-12"}>
          <span className={"text-sky-600 font-bold uppercase tracking-widest text-xs"}>Simple process</span>
          <h2 className={"mt-2 text-4xl font-extrabold text-slate-900"}>From registration to recovery in 4 steps</h2>
        </div>
        <div className={"grid gap-0 md:grid-cols-4 relative"}>

          <div className={"hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-sky-200 z-0"}></div>
          <div className={"text-center px-6 relative z-10"}>
            <div className={"mx-auto w-20 h-20 rounded-full bg-sky-600 text-white flex items-center justify-center text-2xl font-black mb-5 ring-4 ring-sky-100"}>1</div>
            <h3 className={"font-bold text-slate-800 text-lg"}>Register</h3>
            <p className={"mt-2 text-slate-500 text-sm leading-relaxed"}>Create your free patient account with your name, email and Kenyan phone number. Takes under 2 minutes — no paperwork.</p>
          </div>
          <div className={"text-center px-6 relative z-10"}>
            <div className={"mx-auto w-20 h-20 rounded-full bg-sky-600 text-white flex items-center justify-center text-2xl font-black mb-5 ring-4 ring-sky-100"}>2</div>
            <h3 className={"font-bold text-slate-800 text-lg"}>Book a service</h3>
            <p className={"mt-2 text-slate-500 text-sm leading-relaxed"}>Select your service, pick a trusted doctor, and choose a date and time that fits your schedule — 7 days a week.</p>
          </div>
          <div className={"text-center px-6 relative z-10"}>
            <div className={"mx-auto w-20 h-20 rounded-full bg-sky-600 text-white flex items-center justify-center text-2xl font-black mb-5 ring-4 ring-sky-100"}>3</div>
            <h3 className={"font-bold text-slate-800 text-lg"}>Pay securely</h3>
            <p className={"mt-2 text-slate-500 text-sm leading-relaxed"}>Pay by M-Pesa or card. Instant SMS and email confirmation. NHIF card accepted at reception for covered services.</p>
          </div>
          <div className={"text-center px-6 relative z-10"}>
            <div className={"mx-auto w-20 h-20 rounded-full bg-teal-600 text-white flex items-center justify-center text-2xl font-black mb-5 ring-4 ring-teal-100"}>4</div>
            <h3 className={"font-bold text-slate-800 text-lg"}>Get care</h3>
            <p className={"mt-2 text-slate-500 text-sm leading-relaxed"}>Attend your appointment. View your diagnosis, prescription, and results securely in your dashboard — usually within hours.</p>
          </div>
        </div>
        <div className={"mt-12 text-center"}>
          <a href={"/register.html"} className={"inline-block rounded-full bg-sky-600 text-white font-bold px-10 py-4 hover:bg-sky-700 transition shadow-lg text-base"}>Create Your Free Account →</a>
        </div>
      </div>
    </section>


    <section className={"bg-sky-50 py-20"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <div className={"text-center mb-12"}>
          <span className={"text-sky-600 font-bold uppercase tracking-widest text-xs"}>Patient voices</span>
          <h2 className={"mt-2 text-4xl font-extrabold text-slate-900"}>Real stories from our patients</h2>
        </div>
        <div className={"grid gap-6 md:grid-cols-3"}>
          <blockquote className={"card p-8"}>
            <div className={"text-yellow-400 text-xl mb-3"}>★★★★★</div>
            <p className={"text-slate-600 italic text-sm leading-relaxed"}>"I booked at midnight and was seen first thing in the morning. The doctor explained my condition in Swahili — which made all the difference. This is how healthcare should work."</p>
            <footer className={"mt-6 flex items-center gap-3 border-t border-slate-100 pt-4"}>
              <div className={"h-10 w-10 rounded-full bg-sky-100 flex items-center justify-center font-bold text-sky-700"}>NK</div>
              <div><p className={"font-semibold text-sm"}>Nancy Karimi</p><p className={"text-xs text-slate-400"}>Nairobi patient, 2025</p></div>
            </footer>
          </blockquote>
          <blockquote className={"card p-8"}>
            <div className={"text-yellow-400 text-xl mb-3"}>★★★★★</div>
            <p className={"text-slate-600 italic text-sm leading-relaxed"}>"M-Pesa payment was seamless. Got my M-Pesa confirmation and appointment receipt instantly. No queues, no paperwork. My wife's antenatal visits have been wonderful every time."</p>
            <footer className={"mt-6 flex items-center gap-3 border-t border-slate-100 pt-4"}>
              <div className={"h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center font-bold text-teal-700"}>JM</div>
              <div><p className={"font-semibold text-sm"}>James Mutua</p><p className={"text-xs text-slate-400"}>Nairobi patient, 2025</p></div>
            </footer>
          </blockquote>
          <blockquote className={"card p-8"}>
            <div className={"text-yellow-400 text-xl mb-3"}>★★★★★</div>
            <p className={"text-slate-600 italic text-sm leading-relaxed"}>"My son's lab results were ready within 3 hours and appeared in my portal. Dr. Mwangi messaged me through the app with his recommendation. Absolutely brilliant service!"</p>
            <footer className={"mt-6 flex items-center gap-3 border-t border-slate-100 pt-4"}>
              <div className={"h-10 w-10 rounded-full bg-pink-100 flex items-center justify-center font-bold text-pink-700"}>FO</div>
              <div><p className={"font-semibold text-sm"}>Faith Otieno</p><p className={"text-xs text-slate-400"}>Nairobi patient, 2025</p></div>
            </footer>
          </blockquote>
          <blockquote className={"card p-8"}>
            <div className={"text-yellow-400 text-xl mb-3"}>★★★★★</div>
            <p className={"text-slate-600 italic text-sm leading-relaxed"}>"Dr. Kamau guided me through a high-risk second pregnancy with patience and expertise. She answered every question, even the ones I was embarrassed to ask. I'll always be grateful."</p>
            <footer className={"mt-6 flex items-center gap-3 border-t border-slate-100 pt-4"}>
              <div className={"h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center font-bold text-purple-700"}>WN</div>
              <div><p className={"font-semibold text-sm"}>Wanjiru Ndegwa</p><p className={"text-xs text-slate-400"}>Nairobi patient, 2024</p></div>
            </footer>
          </blockquote>
          <blockquote className={"card p-8"}>
            <div className={"text-yellow-400 text-xl mb-3"}>★★★★★</div>
            <p className={"text-slate-600 italic text-sm leading-relaxed"}>"Used NHIF for the first time — the reception team processed it in minutes. And the consultation with Dr. Kariuki was thorough. No rushing. He genuinely listened."</p>
            <footer className={"mt-6 flex items-center gap-3 border-t border-slate-100 pt-4"}>
              <div className={"h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center font-bold text-orange-700"}>PM</div>
              <div><p className={"font-semibold text-sm"}>Peter Mwangi</p><p className={"text-xs text-slate-400"}>Nairobi patient, 2026</p></div>
            </footer>
          </blockquote>
          <blockquote className={"card p-8"}>
            <div className={"text-yellow-400 text-xl mb-3"}>★★★★★</div>
            <p className={"text-slate-600 italic text-sm leading-relaxed"}>"Radiology results posted to my patient dashboard overnight. Called me in the morning to explain the findings. That kind of personal service is rare and so appreciated."</p>
            <footer className={"mt-6 flex items-center gap-3 border-t border-slate-100 pt-4"}>
              <div className={"h-10 w-10 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-700"}>AO</div>
              <div><p className={"font-semibold text-sm"}>Agnes Oloo</p><p className={"text-xs text-slate-400"}>Nairobi patient, 2026</p></div>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>


    <section className={"bg-white py-16 border-y border-slate-100"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <div className={"text-center mb-10"}>
          <span className={"text-sky-600 font-bold uppercase tracking-widest text-xs"}>Health tips</span>
          <h2 className={"mt-2 text-3xl font-extrabold text-slate-900"}>Stay informed, stay healthy</h2>
        </div>
        <div className={"grid gap-6 md:grid-cols-3"}>
          <article className={"rounded-2xl bg-sky-50 border border-sky-100 p-6"}>
            <span className={"text-xs font-bold bg-sky-200 text-sky-800 px-3 py-1 rounded-full"}>Preventive Care</span>
            <h3 className={"mt-4 font-bold text-slate-800"}>Get your annual blood pressure check</h3>
            <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>Hypertension affects 1 in 3 Kenyan adults — most without symptoms. A simple 5-minute blood pressure reading at Rapha can detect it early. Book a General Consultation today.</p>
          </article>
          <article className={"rounded-2xl bg-teal-50 border border-teal-100 p-6"}>
            <span className={"text-xs font-bold bg-teal-200 text-teal-800 px-3 py-1 rounded-full"}>Maternal Health</span>
            <h3 className={"mt-4 font-bold text-slate-800"}>Start antenatal visits before 12 weeks</h3>
            <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>Early antenatal care reduces complications significantly. The Ministry of Health recommends at least 8 ANC visits. Dr. Kamau's team is ready to support you from day one.</p>
          </article>
          <article className={"rounded-2xl bg-pink-50 border border-pink-100 p-6"}>
            <span className={"text-xs font-bold bg-pink-200 text-pink-800 px-3 py-1 rounded-full"}>Child Health</span>
            <h3 className={"mt-4 font-bold text-slate-800"}>Keep your child's immunisation schedule</h3>
            <p className={"mt-2 text-slate-600 text-sm leading-relaxed"}>Kenya's KEPI schedule protects children from 13 vaccine-preventable diseases. Dr. Mwangi tracks your child's milestones and sends reminders when doses are due via the portal.</p>
          </article>
        </div>
      </div>
    </section>


    <section className={"bg-gradient-to-br from-sky-800 via-sky-700 to-teal-600 text-white py-20 text-center"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <h2 className={"text-4xl font-extrabold"}>Your health journey starts here</h2>
        <p className={"mt-4 text-sky-100 max-w-xl mx-auto text-lg"}>Join 8,500+ Nairobi families who trust Rapha for accessible, affordable, and compassionate care.</p>
        <div className={"mt-8 flex flex-wrap justify-center gap-4"}>
          <a href={"/register.html"} className={"rounded-full bg-white text-sky-700 font-bold px-10 py-4 hover:bg-sky-50 transition shadow-xl text-base"}>Create Free Account</a>
          <a href={"/pages/contact.html"} className={"rounded-full border-2 border-white/70 px-10 py-4 font-bold hover:bg-white/10 transition text-base"}>Contact Us</a>
        </div>
      </div>
    </section>
  </main>


  <footer className={"bg-sky-950 px-4 py-14 text-sky-200"}>
    <div className={"mx-auto max-w-7xl grid gap-10 md:grid-cols-4"}>
      <div>
        <div className={"flex items-center gap-2 mb-3"}><img src={"/assets/images/logo.svg"} alt={""} className={"h-8 w-8"} /><span className={"font-bold text-white text-lg"}>Rapha Healthcare</span></div>
        <p className={"text-sm leading-relaxed"}>Modern, affordable healthcare for Nairobi families. Compassionate care powered by digital innovation.</p>
        <p className={"mt-3 text-xs text-sky-400"}>MOH Licensed · KMA Registered · NHIF Accredited</p>
      </div>
      <div>
        <h3 className={"font-bold text-white mb-4"}>Pages</h3>
        <ul className={"space-y-2 text-sm"}>
          <li><a href={"/pages/home.html"} className={"hover:text-white transition"}>Home</a></li>
          <li><a href={"/pages/about.html"} className={"hover:text-white transition"}>About Us</a></li>
          <li><a href={"/pages/services.html"} className={"hover:text-white transition"}>Services</a></li>
          <li><a href={"/pages/doctors.html"} className={"hover:text-white transition"}>Our Doctors</a></li>
          <li><a href={"/pages/contact.html"} className={"hover:text-white transition"}>Contact</a></li>
        </ul>
      </div>
      <div>
        <h3 className={"font-bold text-white mb-4"}>Contact</h3>
        <ul className={"space-y-2 text-sm"}>
          <li>📍 Rapha House, Ring Road Westlands, Nairobi</li>
          <li>📞 +254 700 123 456</li>
          <li>✉️ care@raphahealth.local</li>
          <li className={"text-red-400 font-semibold"}>🚨 Emergency: +254 700 999 999</li>
        </ul>
      </div>
      <div>
        <h3 className={"font-bold text-white mb-4"}>Hours</h3>
        <ul className={"space-y-2 text-sm"}>
          <li>Mon – Fri: <span className={"text-white"}>8:00 AM – 5:00 PM</span></li>
          <li>Saturday: <span className={"text-white"}>9:00 AM – 2:00 PM</span></li>
          <li>Sunday: <span className={"text-white"}>Emergency line only</span></li>
        </ul>
        <div className={"mt-5 flex flex-wrap gap-2"}>
          <span className={"bg-sky-800 text-sky-200 text-xs px-3 py-1 rounded-full"}>M-Pesa</span>
          <span className={"bg-sky-800 text-sky-200 text-xs px-3 py-1 rounded-full"}>Paystack</span>
          <span className={"bg-sky-800 text-sky-200 text-xs px-3 py-1 rounded-full"}>NHIF</span>
        </div>
      </div>
    </div>
    <div className={"mt-10 border-t border-sky-800 pt-6 text-center text-xs text-sky-500"}>
      © 2026 Rapha Healthcare Facility. All rights reserved. | Westlands, Nairobi, Kenya
    </div>
  </footer>
    </>
  );
}
