import css from "./DoctorsPage.css?raw";

export const metadata = { title: "Our Doctors | Rapha Healthcare Facility", bodyClass: "antialiased bg-sky-50", bodyId: "", css };

export default function DoctorsPage({ ui }) {
  return (
    <>
      <header className={"bg-white shadow-sm sticky top-0 z-50"}>
    <nav className={"mx-auto max-w-7xl px-4 py-4 flex items-center justify-between"}>
      <a href={"/"} className={"flex items-center gap-2 font-bold text-xl text-sky-700"}>
        <img src={"/assets/images/logo.svg"} alt={"Rapha Healthcare logo"} className={"h-8 w-8"} />
        Rapha Healthcare
      </a>
      <button data-menu-button={""} {...ui.props("menu-button", "md:hidden border border-sky-200 rounded px-3 py-2 text-sky-800")}>Menu</button>
      <div data-menu={""} {...ui.props("menu", "hidden md:flex flex-col md:flex-row gap-4 absolute md:static left-0 right-0 top-full bg-white p-4 md:p-0 shadow md:shadow-none")}>
        <a href={"/pages/home.html"} className={"hover:text-sky-700"}>Home</a>
        <a href={"/pages/about.html"} className={"hover:text-sky-700"}>About</a>
        <a href={"/pages/services.html"} className={"hover:text-sky-700"}>Services</a>
        <a href={"/pages/doctors.html"} className={"font-semibold text-sky-700"}>Doctors</a>
        <a href={"/pages/contact.html"} className={"hover:text-sky-700"}>Contact</a>
        <a href={"/login.html"} className={"text-sky-700 font-semibold"}>Login</a>
        <a href={"/register.html"} className={"rounded-lg bg-sky-600 px-4 py-2 text-white"}>Register</a>
      </div>
    </nav>
  </header>

  <main>


    <section className={"bg-gradient-to-r from-sky-800 to-sky-500 text-white py-16"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <p className={"text-sky-200 font-semibold text-sm uppercase tracking-widest mb-2"}>Our Medical Team</p>
        <h1 className={"text-4xl md:text-5xl font-bold max-w-2xl leading-tight"}>World-class doctors, Kenyan roots</h1>
        <p className={"mt-4 text-sky-100 max-w-2xl text-lg"}>Our physicians trained at top East African and international institutions. Each brings deep clinical expertise, cultural empathy, and a genuine commitment to patient wellbeing.</p>
        <div className={"mt-8 flex flex-wrap gap-6"}>
          <div className={"text-center"}><p className={"text-3xl font-bold"}>12+</p><p className={"text-sky-200 text-sm"}>Specialist Doctors</p></div>
          <div className={"w-px bg-sky-600"}></div>
          <div className={"text-center"}><p className={"text-3xl font-bold"}>98%</p><p className={"text-sky-200 text-sm"}>Patient Satisfaction</p></div>
          <div className={"w-px bg-sky-600"}></div>
          <div className={"text-center"}><p className={"text-3xl font-bold"}>8,500+</p><p className={"text-sky-200 text-sm"}>Patients Served</p></div>
          <div className={"w-px bg-sky-600"}></div>
          <div className={"text-center"}><p className={"text-3xl font-bold"}>24 / 7</p><p className={"text-sky-200 text-sm"}>Emergency Cover</p></div>
        </div>
      </div>
    </section>


    <section className={"bg-white border-b border-slate-200 sticky top-[65px] z-40"}>
      <div className={"mx-auto max-w-7xl px-4 py-3 flex flex-wrap gap-2"}>
        <button data-filter={"all"} {...ui.props("doctor-tab:all", "tab-btn active rounded-full px-4 py-1.5 text-sm font-semibold border border-sky-200")}>All Specialties</button>
        <button data-filter={"general"} {...ui.props("doctor-tab:general", "tab-btn rounded-full px-4 py-1.5 text-sm font-semibold border border-sky-200 text-slate-700")}>General Practice</button>
        <button data-filter={"pediatrics"} {...ui.props("doctor-tab:pediatrics", "tab-btn rounded-full px-4 py-1.5 text-sm font-semibold border border-sky-200 text-slate-700")}>Pediatrics</button>
        <button data-filter={"maternal"} {...ui.props("doctor-tab:maternal", "tab-btn rounded-full px-4 py-1.5 text-sm font-semibold border border-sky-200 text-slate-700")}>Maternal Health</button>
        <button data-filter={"laboratory"} {...ui.props("doctor-tab:laboratory", "tab-btn rounded-full px-4 py-1.5 text-sm font-semibold border border-sky-200 text-slate-700")}>Laboratory</button>
        <button data-filter={"radiology"} {...ui.props("doctor-tab:radiology", "tab-btn rounded-full px-4 py-1.5 text-sm font-semibold border border-sky-200 text-slate-700")}>Radiology</button>
      </div>
    </section>


    <section className={"mx-auto max-w-7xl px-4 py-14"}>
      <h2 className={"text-2xl font-bold text-slate-800 mb-8"}>Meet our physicians</h2>
      <div className={"grid gap-8 sm:grid-cols-2 lg:grid-cols-3"} id={"doctorGrid"}>


        <article data-specialty={"general"} {...ui.props("doctor-card:general", "card doctor-card overflow-hidden")}>
          <div className={"relative"}>
            <img src={"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80"} alt={"Dr. Sarah Njeri – General Practitioner"} className={"doctor-img w-full h-64"} loading={"lazy"} />
            <span className={"absolute top-3 left-3 specialty-badge bg-sky-600 text-white px-3 py-1 rounded-full"}>General Practice</span>
            <span className={"absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full"}>Available</span>
          </div>
          <div className={"p-6"}>
            <h3 className={"text-xl font-bold text-slate-900"}>Dr. Sarah Njeri</h3>
            <p className={"text-sky-700 font-semibold text-sm mt-0.5"}>MBChB, MMed (Family Medicine) · UoN</p>
            <div className={"stars mt-2"}>★★★★★ <span className={"text-slate-500 text-sm font-normal ml-1"}>4.9 (214 reviews)</span></div>
            <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Dr. Njeri is a University of Nairobi graduate with 12 years of experience in evidence-based family medicine. She specialises in chronic disease management, hypertension, diabetes, and preventive care for all ages.</p>
            <div className={"mt-4 flex flex-wrap gap-2"}>
              <span className={"stat-pill"}>🕐 12 yrs experience</span>
              <span className={"stat-pill"}>📍 Westlands Clinic</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"award-chip"}>🏅 KMA Excellence Award 2022</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"lang-chip"}>Swahili</span>
              <span className={"lang-chip"}>English</span>
              <span className={"lang-chip"}>Kikuyu</span>
            </div>
            <ul className={"mt-4 text-sm text-slate-600 space-y-1"}>
              <li>✔ Chronic disease management (DM, HTN)</li>
              <li>✔ Preventive screenings &amp; vaccinations</li>
              <li>✔ Paediatric &amp; adult consultations</li>
              <li>✔ Referral coordination</li>
            </ul>
            <a href={"/register.html"} className={"mt-5 inline-block w-full text-center rounded-lg bg-sky-600 py-2.5 text-white font-semibold hover:bg-sky-700 transition"}>Book Appointment</a>
          </div>
        </article>


        <article data-specialty={"pediatrics"} {...ui.props("doctor-card:pediatrics", "card doctor-card overflow-hidden")}>
          <div className={"relative"}>
            <img src={"https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&q=80"} alt={"Dr. Owen Mwangi – Pediatrician"} className={"doctor-img w-full h-64"} loading={"lazy"} />
            <span className={"absolute top-3 left-3 specialty-badge bg-teal-600 text-white px-3 py-1 rounded-full"}>Pediatrics</span>
            <span className={"absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full"}>Available</span>
          </div>
          <div className={"p-6"}>
            <h3 className={"text-xl font-bold text-slate-900"}>Dr. Owen Mwangi</h3>
            <p className={"text-sky-700 font-semibold text-sm mt-0.5"}>MBChB, MMed (Pediatrics) · Kenyatta University</p>
            <div className={"stars mt-2"}>★★★★★ <span className={"text-slate-500 text-sm font-normal ml-1"}>4.8 (187 reviews)</span></div>
            <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Dr. Mwangi trained at Kenyatta University and completed subspecialty training in neonatal care. He is passionate about family-centred care, nutrition counselling, and child development milestones.</p>
            <div className={"mt-4 flex flex-wrap gap-2"}>
              <span className={"stat-pill"}>🕐 9 yrs experience</span>
              <span className={"stat-pill"}>📍 Main Campus</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"award-chip"}>🏅 Best Pediatrician – Nairobi 2023</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"lang-chip"}>Swahili</span>
              <span className={"lang-chip"}>English</span>
              <span className={"lang-chip"}>Gikuyu</span>
            </div>
            <ul className={"mt-4 text-sm text-slate-600 space-y-1"}>
              <li>✔ Neonatal &amp; infant care</li>
              <li>✔ Child development assessments</li>
              <li>✔ Immunisation programmes</li>
              <li>✔ Paediatric nutrition counselling</li>
            </ul>
            <a href={"/register.html"} className={"mt-5 inline-block w-full text-center rounded-lg bg-sky-600 py-2.5 text-white font-semibold hover:bg-sky-700 transition"}>Book Appointment</a>
          </div>
        </article>


        <article data-specialty={"maternal"} {...ui.props("doctor-card:maternal", "card doctor-card overflow-hidden")}>
          <div className={"relative"}>
            <img src={"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80"} alt={"Dr. Anne Kamau – Maternal Health Specialist"} className={"doctor-img w-full h-64"} loading={"lazy"} />
            <span className={"absolute top-3 left-3 specialty-badge bg-pink-600 text-white px-3 py-1 rounded-full"}>Maternal Health</span>
            <span className={"absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full"}>Available</span>
          </div>
          <div className={"p-6"}>
            <h3 className={"text-xl font-bold text-slate-900"}>Dr. Anne Kamau</h3>
            <p className={"text-sky-700 font-semibold text-sm mt-0.5"}>MBChB, MMed (Obstetrics &amp; Gynaecology) · UoN</p>
            <div className={"stars mt-2"}>★★★★★ <span className={"text-slate-500 text-sm font-normal ml-1"}>4.9 (256 reviews)</span></div>
            <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Dr. Kamau has dedicated 14 years to maternal and reproductive health across Nairobi and Kisumu. She leads the antenatal care programme and advocates for safe, respectful birth practices in underserved communities.</p>
            <div className={"mt-4 flex flex-wrap gap-2"}>
              <span className={"stat-pill"}>🕐 14 yrs experience</span>
              <span className={"stat-pill"}>📍 Women's Health Wing</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"award-chip"}>🏅 WHO Maternal Health Champion 2021</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"lang-chip"}>Swahili</span>
              <span className={"lang-chip"}>English</span>
              <span className={"lang-chip"}>Dholuo</span>
            </div>
            <ul className={"mt-4 text-sm text-slate-600 space-y-1"}>
              <li>✔ Antenatal &amp; postnatal care</li>
              <li>✔ High-risk pregnancy management</li>
              <li>✔ Gynaecological screenings</li>
              <li>✔ Family planning counselling</li>
            </ul>
            <a href={"/register.html"} className={"mt-5 inline-block w-full text-center rounded-lg bg-sky-600 py-2.5 text-white font-semibold hover:bg-sky-700 transition"}>Book Appointment</a>
          </div>
        </article>


        <article data-specialty={"laboratory"} {...ui.props("doctor-card:laboratory", "card doctor-card overflow-hidden")}>
          <div className={"relative"}>
            <img src={"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80"} alt={"Dr. James Otieno – Clinical Pathologist"} className={"doctor-img w-full h-64"} loading={"lazy"} />
            <span className={"absolute top-3 left-3 specialty-badge bg-indigo-600 text-white px-3 py-1 rounded-full"}>Laboratory</span>
            <span className={"absolute top-3 right-3 bg-yellow-400 text-slate-900 text-xs font-bold px-2.5 py-1 rounded-full"}>By Appointment</span>
          </div>
          <div className={"p-6"}>
            <h3 className={"text-xl font-bold text-slate-900"}>Dr. James Otieno</h3>
            <p className={"text-sky-700 font-semibold text-sm mt-0.5"}>MBChB, MMed (Pathology) · Moi University</p>
            <div className={"stars mt-2"}>★★★★☆ <span className={"text-slate-500 text-sm font-normal ml-1"}>4.7 (132 reviews)</span></div>
            <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Dr. Otieno oversees all diagnostic laboratory services at Rapha. With a background in clinical and anatomical pathology from Moi University, he ensures rapid, accurate test results to support clinical decision-making.</p>
            <div className={"mt-4 flex flex-wrap gap-2"}>
              <span className={"stat-pill"}>🕐 10 yrs experience</span>
              <span className={"stat-pill"}>📍 Lab Wing</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"lang-chip"}>Swahili</span>
              <span className={"lang-chip"}>English</span>
              <span className={"lang-chip"}>Dholuo</span>
            </div>
            <ul className={"mt-4 text-sm text-slate-600 space-y-1"}>
              <li>✔ Full blood count &amp; metabolic panels</li>
              <li>✔ Histopathology &amp; cytology</li>
              <li>✔ Microbiology &amp; culture</li>
              <li>✔ Point-of-care rapid diagnostics</li>
            </ul>
            <a href={"/register.html"} className={"mt-5 inline-block w-full text-center rounded-lg bg-sky-600 py-2.5 text-white font-semibold hover:bg-sky-700 transition"}>Book Appointment</a>
          </div>
        </article>


        <article data-specialty={"radiology"} {...ui.props("doctor-card:radiology", "card doctor-card overflow-hidden")}>
          <div className={"relative"}>
            <img src={"https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80"} alt={"Dr. Grace Wanjiku – Radiologist"} className={"doctor-img w-full h-64"} loading={"lazy"} />
            <span className={"absolute top-3 left-3 specialty-badge bg-cyan-700 text-white px-3 py-1 rounded-full"}>Radiology</span>
            <span className={"absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full"}>Available</span>
          </div>
          <div className={"p-6"}>
            <h3 className={"text-xl font-bold text-slate-900"}>Dr. Grace Wanjiku</h3>
            <p className={"text-sky-700 font-semibold text-sm mt-0.5"}>MBChB, MMed (Radiology) · Aga Khan University</p>
            <div className={"stars mt-2"}>★★★★★ <span className={"text-slate-500 text-sm font-normal ml-1"}>4.8 (98 reviews)</span></div>
            <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Dr. Wanjiku is a diagnostic radiologist trained at Aga Khan University Hospital. She specialises in obstetric ultrasound, musculoskeletal imaging, and fluoroscopy-guided procedures with a focus on minimising radiation exposure.</p>
            <div className={"mt-4 flex flex-wrap gap-2"}>
              <span className={"stat-pill"}>🕐 8 yrs experience</span>
              <span className={"stat-pill"}>📍 Imaging Centre</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"award-chip"}>🏅 RASK Emerging Radiologist 2022</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"lang-chip"}>Swahili</span>
              <span className={"lang-chip"}>English</span>
            </div>
            <ul className={"mt-4 text-sm text-slate-600 space-y-1"}>
              <li>✔ Obstetric &amp; abdominal ultrasound</li>
              <li>✔ Chest &amp; skeletal X-ray reporting</li>
              <li>✔ Doppler vascular studies</li>
              <li>✔ Procedure guidance (biopsies, drains)</li>
            </ul>
            <a href={"/register.html"} className={"mt-5 inline-block w-full text-center rounded-lg bg-sky-600 py-2.5 text-white font-semibold hover:bg-sky-700 transition"}>Book Appointment</a>
          </div>
        </article>


        <article data-specialty={"general"} {...ui.props("doctor-card:general", "card doctor-card overflow-hidden")}>
          <div className={"relative"}>
            <img src={"https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&q=80"} alt={"Dr. Peter Kariuki – Internal Medicine"} className={"doctor-img w-full h-64"} loading={"lazy"} />
            <span className={"absolute top-3 left-3 specialty-badge bg-sky-700 text-white px-3 py-1 rounded-full"}>Internal Medicine</span>
            <span className={"absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full"}>Available</span>
          </div>
          <div className={"p-6"}>
            <h3 className={"text-xl font-bold text-slate-900"}>Dr. Peter Kariuki</h3>
            <p className={"text-sky-700 font-semibold text-sm mt-0.5"}>MBChB, MMed (Internal Medicine) · UoN</p>
            <div className={"stars mt-2"}>★★★★★ <span className={"text-slate-500 text-sm font-normal ml-1"}>4.9 (301 reviews)</span></div>
            <p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Dr. Kariuki is a senior internist with over 16 years of practice at Kenyatta National Hospital and private facilities in Nairobi. He handles complex multi-system diseases including cardiac, renal, and respiratory conditions.</p>
            <div className={"mt-4 flex flex-wrap gap-2"}>
              <span className={"stat-pill"}>🕐 16 yrs experience</span>
              <span className={"stat-pill"}>📍 Specialist Clinic</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"award-chip"}>🏅 KMA Distinguished Service 2020</span>
            </div>
            <div className={"mt-3 flex flex-wrap gap-2"}>
              <span className={"lang-chip"}>Swahili</span>
              <span className={"lang-chip"}>English</span>
              <span className={"lang-chip"}>Kikuyu</span>
            </div>
            <ul className={"mt-4 text-sm text-slate-600 space-y-1"}>
              <li>✔ Complex multi-system disease</li>
              <li>✔ Cardiac &amp; respiratory care</li>
              <li>✔ Renal and metabolic disorders</li>
              <li>✔ Inpatient specialist consultations</li>
            </ul>
            <a href={"/register.html"} className={"mt-5 inline-block w-full text-center rounded-lg bg-sky-600 py-2.5 text-white font-semibold hover:bg-sky-700 transition"}>Book Appointment</a>
          </div>
        </article>

      </div>
    </section>


    <section className={"bg-sky-800 text-white py-16"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <h2 className={"text-3xl font-bold text-center mb-10"}>Why patients trust our team</h2>
        <div className={"grid gap-8 md:grid-cols-4 text-center"}>
          <div className={"bg-sky-700/50 rounded-2xl p-6"}>
            <div className={"text-4xl mb-3"}>🎓</div>
            <h3 className={"font-bold text-lg"}>Top-tier training</h3>
            <p className={"mt-2 text-sky-200 text-sm"}>Every physician trained at accredited Kenyan or international medical schools — UoN, AKU, Moi, KU and beyond.</p>
          </div>
          <div className={"bg-sky-700/50 rounded-2xl p-6"}>
            <div className={"text-4xl mb-3"}>🤝</div>
            <h3 className={"font-bold text-lg"}>Cultural empathy</h3>
            <p className={"mt-2 text-sky-200 text-sm"}>Our doctors reflect Kenya's rich diversity and communicate in Swahili, English and local languages for truly personal care.</p>
          </div>
          <div className={"bg-sky-700/50 rounded-2xl p-6"}>
            <div className={"text-4xl mb-3"}>📋</div>
            <h3 className={"font-bold text-lg"}>Evidence-based</h3>
            <p className={"mt-2 text-sky-200 text-sm"}>All clinical decisions are guided by current clinical guidelines and peer-reviewed evidence — no guesswork.</p>
          </div>
          <div className={"bg-sky-700/50 rounded-2xl p-6"}>
            <div className={"text-4xl mb-3"}>⏱</div>
            <h3 className={"font-bold text-lg"}>Punctual care</h3>
            <p className={"mt-2 text-sky-200 text-sm"}>Our digital booking system minimises waiting times so you spend your day living, not sitting in a queue.</p>
          </div>
        </div>
      </div>
    </section>


    <section className={"mx-auto max-w-7xl px-4 py-16"}>
      <h2 className={"text-3xl font-bold text-slate-800 text-center mb-10"}>What our patients say</h2>
      <div className={"grid gap-6 md:grid-cols-3"}>
        <blockquote className={"card p-6"}>
          <div className={"stars mb-3"}>★★★★★</div>
          <p className={"text-slate-600 italic text-sm leading-relaxed"}>"Dr. Njeri took her time to explain my diabetes management plan. I left feeling confident and cared for — not just another patient number."</p>
          <footer className={"mt-4 flex items-center gap-3"}>
            <div className={"h-10 w-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold"}>MK</div>
            <div><p className={"font-semibold text-slate-800 text-sm"}>Mary Kimani</p><p className={"text-slate-500 text-xs"}>Patient since 2021</p></div>
          </footer>
        </blockquote>
        <blockquote className={"card p-6"}>
          <div className={"stars mb-3"}>★★★★★</div>
          <p className={"text-slate-600 italic text-sm leading-relaxed"}>"Dr. Mwangi is amazing with my toddler. He explains everything clearly to us as parents and makes the kids feel completely at ease."</p>
          <footer className={"mt-4 flex items-center gap-3"}>
            <div className={"h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold"}>JO</div>
            <div><p className={"font-semibold text-slate-800 text-sm"}>John &amp; Faith Ombati</p><p className={"text-slate-500 text-xs"}>Patient since 2022</p></div>
          </footer>
        </blockquote>
        <blockquote className={"card p-6"}>
          <div className={"stars mb-3"}>★★★★★</div>
          <p className={"text-slate-600 italic text-sm leading-relaxed"}>"Dr. Kamau guided me through a high-risk pregnancy with compassion and expertise. I could not have asked for a better doctor."</p>
          <footer className={"mt-4 flex items-center gap-3"}>
            <div className={"h-10 w-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-700 font-bold"}>WN</div>
            <div><p className={"font-semibold text-slate-800 text-sm"}>Wanjiru Ndegwa</p><p className={"text-slate-500 text-xs"}>Patient since 2020</p></div>
          </footer>
        </blockquote>
      </div>
    </section>


    <section className={"bg-gradient-to-r from-teal-600 to-sky-700 text-white py-14"}>
      <div className={"mx-auto max-w-7xl px-4 text-center"}>
        <h2 className={"text-3xl font-bold"}>Ready to meet your doctor?</h2>
        <p className={"mt-3 text-sky-100 max-w-xl mx-auto"}>Create a free patient account to browse availability and book your appointment in under two minutes.</p>
        <div className={"mt-8 flex flex-wrap justify-center gap-4"}>
          <a href={"/register.html"} className={"rounded-lg bg-white text-sky-700 font-bold px-7 py-3 hover:bg-sky-50 transition"}>Create Account</a>
          <a href={"/pages/contact.html"} className={"rounded-lg border border-white px-7 py-3 font-bold hover:bg-sky-700 transition"}>Contact Us</a>
        </div>
      </div>
    </section>

  </main>

  <footer className={"bg-sky-950 px-4 py-10 text-sky-100"}>
    <div className={"mx-auto max-w-7xl grid gap-6 md:grid-cols-3"}>
      <div><h2 className={"font-bold text-white"}>Rapha Healthcare Facility</h2><p className={"mt-2"}>Westlands, Nairobi, Kenya</p></div>
      <div><p>+254 700 123 456</p><p>care@raphahealth.local</p></div>
      <div><p>Mon–Fri: 8:00 AM – 5:00 PM</p><p>Emergency: +254 700 999 999</p></div>
    </div>
  </footer>
    </>
  );
}
