import css from "./ServicesPage.css?raw";

export const metadata = { title: "Medical Services | Rapha Healthcare Facility", bodyClass: "antialiased bg-white", bodyId: "", css };

export default function ServicesPage({ ui }) {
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
        <a href={"/pages/about.html"} className={"text-slate-700 hover:text-sky-700 transition"}>About</a>
        <a href={"/pages/services.html"} className={"font-bold text-sky-700 border-b-2 border-sky-700 pb-0.5"}>Services</a>
        <a href={"/pages/doctors.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Doctors</a>
        <a href={"/pages/contact.html"} className={"text-slate-700 hover:text-sky-700 transition"}>Contact</a>
        <a href={"/login.html"} className={"text-sky-700 font-semibold"}>Login</a>
        <a href={"/register.html"} className={"rounded-full bg-sky-600 px-5 py-2 text-white font-semibold hover:bg-sky-700 transition text-sm"}>Register Free</a>
      </div>
    </nav>
  </header>


  <section className={"bg-gradient-to-br from-sky-900 via-sky-700 to-indigo-700 text-white py-20"}>
    <div className={"mx-auto max-w-7xl px-4 text-center"}>
      <span className={"inline-block bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest"}>What We Offer</span>
      <h1 className={"text-5xl font-extrabold"}>Comprehensive medical services<br />under one roof</h1>
      <p className={"mt-5 text-sky-100 max-w-2xl mx-auto text-lg"}>From routine consultations to specialised diagnostics and maternal care — Rapha brings modern, affordable medicine to Nairobi families. Book online in minutes.</p>
      <div className={"mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto text-center"}>
        <div className={"bg-white/15 rounded-2xl p-4 border border-white/20"}><p className={"text-2xl font-black"}>5</p><p className={"text-sky-200 text-xs mt-1"}>Core Services</p></div>
        <div className={"bg-white/15 rounded-2xl p-4 border border-white/20"}><p className={"text-2xl font-black"}>KES 1,800</p><p className={"text-sky-200 text-xs mt-1"}>Starting Price</p></div>
        <div className={"bg-white/15 rounded-2xl p-4 border border-white/20"}><p className={"text-2xl font-black"}>M-Pesa</p><p className={"text-sky-200 text-xs mt-1"}>&amp; Paystack</p></div>
        <div className={"bg-white/15 rounded-2xl p-4 border border-white/20"}><p className={"text-2xl font-black"}>24/7</p><p className={"text-sky-200 text-xs mt-1"}>Emergency line</p></div>
      </div>
    </div>
  </section>


  <div className={"bg-white border-b border-slate-100 sticky top-[57px] z-40 overflow-x-auto"}>
    <div className={"mx-auto max-w-7xl px-4 py-3 flex gap-2 anchor-nav whitespace-nowrap"}>
      <a href={"#consultation"} className={"rounded-full px-4 py-1.5 text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-sky-50 transition"}>🩺 Consultation</a>
      <a href={"#maternal"} className={"rounded-full px-4 py-1.5 text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-sky-50 transition"}>🤰 Maternal Care</a>
      <a href={"#pediatrics"} className={"rounded-full px-4 py-1.5 text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-sky-50 transition"}>👶 Pediatrics</a>
      <a href={"#laboratory"} className={"rounded-full px-4 py-1.5 text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-sky-50 transition"}>🧪 Laboratory</a>
      <a href={"#radiology"} className={"rounded-full px-4 py-1.5 text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-sky-50 transition"}>📡 Radiology</a>
      <a href={"#pricing"} className={"rounded-full px-4 py-1.5 text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700 transition ml-auto"}>View Pricing →</a>
    </div>
  </div>

  <main>

    <section id={"consultation"} className={"mx-auto max-w-7xl px-4 py-20"}>
      <div className={"grid md:grid-cols-2 gap-14 items-center"}>
        <div>
          <span className={"text-xs font-bold bg-sky-100 text-sky-700 px-3 py-1 rounded-full uppercase tracking-widest"}>Service 01</span>
          <h2 className={"mt-4 text-4xl font-extrabold text-slate-900"}>General Consultation</h2>
          <div className={"mt-2"}><span className={"price-badge"}>KES 2,500</span></div>
          <p className={"mt-5 text-slate-600 leading-relaxed"}>Our General Practitioners provide thorough assessment, diagnosis, and personalised treatment plans for a wide range of acute and chronic conditions. Each session begins with a detailed history and physical examination, followed by evidence-based management and counselling on lifestyle, nutrition, and preventive measures.</p>
          <p className={"mt-4 text-slate-600 leading-relaxed"}>Whether you have a persistent cough, need a blood pressure review, want to understand your diabetes better, or require a referral to a specialist — our GPs are your first and most reliable point of contact.</p>
          <ul className={"mt-6 space-y-2 text-sm text-slate-700"}>
            <li className={"flex gap-2 items-start"}><span className={"text-sky-600 font-bold mt-0.5"}>✓</span> Diagnosis of acute illnesses: fever, infections, respiratory conditions</li>
            <li className={"flex gap-2 items-start"}><span className={"text-sky-600 font-bold mt-0.5"}>✓</span> Chronic disease management: diabetes, hypertension, asthma, arthritis</li>
            <li className={"flex gap-2 items-start"}><span className={"text-sky-600 font-bold mt-0.5"}>✓</span> Prescription writing &amp; medication review / reconciliation</li>
            <li className={"flex gap-2 items-start"}><span className={"text-sky-600 font-bold mt-0.5"}>✓</span> Annual health screenings &amp; preventive care advice</li>
            <li className={"flex gap-2 items-start"}><span className={"text-sky-600 font-bold mt-0.5"}>✓</span> Specialist referrals with full clinical summary</li>
            <li className={"flex gap-2 items-start"}><span className={"text-sky-600 font-bold mt-0.5"}>✓</span> Sick certificates &amp; medical reports</li>
          </ul>
          <div className={"mt-6 flex flex-wrap gap-3 text-xs font-semibold"}>
            <span className={"bg-sky-50 border border-sky-200 text-sky-700 px-3 py-1.5 rounded-full"}>⏱ 30–45 min session</span>
            <span className={"bg-sky-50 border border-sky-200 text-sky-700 px-3 py-1.5 rounded-full"}>📄 Digital prescription</span>
            <span className={"bg-sky-50 border border-sky-200 text-sky-700 px-3 py-1.5 rounded-full"}>💚 NHIF accepted</span>
          </div>
          <a href={"/register.html"} className={"mt-6 inline-block rounded-full bg-sky-600 text-white font-bold px-8 py-3.5 hover:bg-sky-700 transition shadow-md"}>Book Consultation →</a>
        </div>
        <img src={"https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80"} alt={"Doctor-patient consultation"} className={"obj-cover rounded-3xl shadow-xl w-full h-96 hover-lift"} />
      </div>
    </section>


    <section id={"maternal"} className={"bg-pink-50 py-20"}>
      <div className={"mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-14 items-center"}>
        <img src={"https://images.unsplash.com/photo-1519689680058-324335c77eba?w=700&q=80"} alt={"Maternal care consultation"} className={"obj-cover rounded-3xl shadow-xl w-full h-96 hover-lift order-2 md:order-1"} />
        <div className={"order-1 md:order-2"}>
          <span className={"text-xs font-bold bg-pink-100 text-pink-700 px-3 py-1 rounded-full uppercase tracking-widest"}>Service 02</span>
          <h2 className={"mt-4 text-4xl font-extrabold text-slate-900"}>Maternal Care</h2>
          <div className={"mt-2"}><span className={"price-badge"}>KES 3,500</span></div>
          <p className={"mt-5 text-slate-600 leading-relaxed"}>Our dedicated women's health team supports mothers from the first trimester through postnatal recovery. Dr. Anne Kamau and her team combine evidence-based obstetric medicine with compassionate, culturally sensitive care for every stage of your pregnancy journey.</p>
          <p className={"mt-4 text-slate-600 leading-relaxed"}>We follow Ministry of Health Kenya ANC guidelines and the WHO's recommended 8+ antenatal contact model, ensuring no complication goes undetected. Our postnatal programme supports breastfeeding, infant nutrition, and maternal mental health.</p>
          <ul className={"mt-6 space-y-2 text-sm text-slate-700"}>
            <li className={"flex gap-2 items-start"}><span className={"text-pink-600 font-bold mt-0.5"}>✓</span> Antenatal visits: 1st, 2nd &amp; 3rd trimester — all 8 MOH contacts</li>
            <li className={"flex gap-2 items-start"}><span className={"text-pink-600 font-bold mt-0.5"}>✓</span> High-risk pregnancy monitoring, co-management &amp; referral</li>
            <li className={"flex gap-2 items-start"}><span className={"text-pink-600 font-bold mt-0.5"}>✓</span> Postnatal check-up at 6 hours, 6 days, 6 weeks &amp; 6 months</li>
            <li className={"flex gap-2 items-start"}><span className={"text-pink-600 font-bold mt-0.5"}>✓</span> Breastfeeding support &amp; infant nutrition counselling</li>
            <li className={"flex gap-2 items-start"}><span className={"text-pink-600 font-bold mt-0.5"}>✓</span> Family planning counselling &amp; full range of contraceptives</li>
            <li className={"flex gap-2 items-start"}><span className={"text-pink-600 font-bold mt-0.5"}>✓</span> Nutritional supplementation &amp; meal planning in pregnancy</li>
          </ul>
          <div className={"mt-6 flex flex-wrap gap-3 text-xs font-semibold"}>
            <span className={"bg-pink-50 border border-pink-200 text-pink-700 px-3 py-1.5 rounded-full"}>⏱ 45–60 min session</span>
            <span className={"bg-pink-50 border border-pink-200 text-pink-700 px-3 py-1.5 rounded-full"}>👶 Neonatal support</span>
            <span className={"bg-pink-50 border border-pink-200 text-pink-700 px-3 py-1.5 rounded-full"}>💚 NHIF accepted</span>
          </div>
          <a href={"/register.html"} className={"mt-6 inline-block rounded-full bg-pink-600 text-white font-bold px-8 py-3.5 hover:bg-pink-700 transition shadow-md"}>Book Maternal Care →</a>
        </div>
      </div>
    </section>


    <section id={"pediatrics"} className={"mx-auto max-w-7xl px-4 py-20"}>
      <div className={"grid md:grid-cols-2 gap-14 items-center"}>
        <div>
          <span className={"text-xs font-bold bg-teal-100 text-teal-700 px-3 py-1 rounded-full uppercase tracking-widest"}>Service 03</span>
          <h2 className={"mt-4 text-4xl font-extrabold text-slate-900"}>Pediatrics</h2>
          <div className={"mt-2"}><span className={"price-badge"}>KES 2,200</span></div>
          <p className={"mt-5 text-slate-600 leading-relaxed"}>From newborn checks to adolescent care, Dr. Owen Mwangi and our paediatric team provide expert, child-friendly clinical services. We work closely with families to ensure every child grows up healthy, well-nourished, and fully vaccinated according to Kenya's national immunisation schedule (KEPI).</p>
          <p className={"mt-4 text-slate-600 leading-relaxed"}>Our child-friendly clinic rooms are designed to reduce anxiety for young patients. We use age-appropriate communication and involve parents and guardians at every step of the consultation and care plan.</p>
          <ul className={"mt-6 space-y-2 text-sm text-slate-700"}>
            <li className={"flex gap-2 items-start"}><span className={"text-teal-600 font-bold mt-0.5"}>✓</span> Newborn &amp; neonatal assessments — birth to 28 days</li>
            <li className={"flex gap-2 items-start"}><span className={"text-teal-600 font-bold mt-0.5"}>✓</span> Growth, weight &amp; developmental milestone monitoring</li>
            <li className={"flex gap-2 items-start"}><span className={"text-teal-600 font-bold mt-0.5"}>✓</span> KEPI immunisation scheduling &amp; administration</li>
            <li className={"flex gap-2 items-start"}><span className={"text-teal-600 font-bold mt-0.5"}>✓</span> Nutritional assessment, supplementation &amp; feeding advice</li>
            <li className={"flex gap-2 items-start"}><span className={"text-teal-600 font-bold mt-0.5"}>✓</span> Sick child consultations: fever, diarrhoea, cough, rash</li>
            <li className={"flex gap-2 items-start"}><span className={"text-teal-600 font-bold mt-0.5"}>✓</span> School &amp; sports medicals, fitness-to-participate certificates</li>
          </ul>
          <div className={"mt-6 flex flex-wrap gap-3 text-xs font-semibold"}>
            <span className={"bg-teal-50 border border-teal-200 text-teal-700 px-3 py-1.5 rounded-full"}>⏱ 30–40 min session</span>
            <span className={"bg-teal-50 border border-teal-200 text-teal-700 px-3 py-1.5 rounded-full"}>📋 Digital growth charts</span>
            <span className={"bg-teal-50 border border-teal-200 text-teal-700 px-3 py-1.5 rounded-full"}>💚 NHIF accepted</span>
          </div>
          <a href={"/register.html"} className={"mt-6 inline-block rounded-full bg-teal-600 text-white font-bold px-8 py-3.5 hover:bg-teal-700 transition shadow-md"}>Book Paediatric Appointment →</a>
        </div>
        <img src={"https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=700&q=80"} alt={"Paediatric care"} className={"obj-cover rounded-3xl shadow-xl w-full h-96 hover-lift"} />
      </div>
    </section>


    <section id={"laboratory"} className={"bg-indigo-50 py-20"}>
      <div className={"mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-14 items-center"}>
        <img src={"https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&q=80"} alt={"Laboratory tests"} className={"obj-cover rounded-3xl shadow-xl w-full h-96 hover-lift order-2 md:order-1"} />
        <div className={"order-1 md:order-2"}>
          <span className={"text-xs font-bold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full uppercase tracking-widest"}>Service 04</span>
          <h2 className={"mt-4 text-4xl font-extrabold text-slate-900"}>Laboratory Tests</h2>
          <div className={"mt-2"}><span className={"price-badge"}>KES 1,800+</span></div>
          <p className={"mt-5 text-slate-600 leading-relaxed"}>Our on-site ISO 15189–accredited laboratory is staffed by certified medical laboratory scientists and equipped with modern automated analysers. Sample collection is fast and painless, and results for most routine tests are uploaded to your secure patient portal within 2–4 hours.</p>
          <p className={"mt-4 text-slate-600 leading-relaxed"}>When your results are ready, you receive an SMS notification and can view the report in your dashboard. Your doctor is automatically notified and can message you directly through the platform with their interpretation.</p>
          <ul className={"mt-6 space-y-2 text-sm text-slate-700"}>
            <li className={"flex gap-2 items-start"}><span className={"text-indigo-600 font-bold mt-0.5"}>✓</span> Full Blood Count (FBC) &amp; white cell differential</li>
            <li className={"flex gap-2 items-start"}><span className={"text-indigo-600 font-bold mt-0.5"}>✓</span> Comprehensive metabolic panel: LFTs, RFTs, fasting glucose, HbA1c</li>
            <li className={"flex gap-2 items-start"}><span className={"text-indigo-600 font-bold mt-0.5"}>✓</span> Urinalysis &amp; urine culture / sensitivity</li>
            <li className={"flex gap-2 items-start"}><span className={"text-indigo-600 font-bold mt-0.5"}>✓</span> Malaria rapid diagnostic test &amp; blood slide</li>
            <li className={"flex gap-2 items-start"}><span className={"text-indigo-600 font-bold mt-0.5"}>✓</span> Pregnancy test (serum &amp; urine) &amp; hormonal panels</li>
            <li className={"flex gap-2 items-start"}><span className={"text-indigo-600 font-bold mt-0.5"}>✓</span> HIV, Hepatitis B &amp; C rapid screening</li>
            <li className={"flex gap-2 items-start"}><span className={"text-indigo-600 font-bold mt-0.5"}>✓</span> Stool microscopy &amp; culture</li>
          </ul>
          <div className={"mt-6 flex flex-wrap gap-3 text-xs font-semibold"}>
            <span className={"bg-indigo-50 border border-indigo-200 text-indigo-700 px-3 py-1.5 rounded-full"}>⏱ Results in 2–4 hrs</span>
            <span className={"bg-indigo-50 border border-indigo-200 text-indigo-700 px-3 py-1.5 rounded-full"}>🔒 Secure portal access</span>
            <span className={"bg-indigo-50 border border-indigo-200 text-indigo-700 px-3 py-1.5 rounded-full"}>🏅 ISO 15189 accredited</span>
          </div>
          <a href={"/register.html"} className={"mt-6 inline-block rounded-full bg-indigo-600 text-white font-bold px-8 py-3.5 hover:bg-indigo-700 transition shadow-md"}>Book Lab Tests →</a>
        </div>
      </div>
    </section>


    <section id={"radiology"} className={"mx-auto max-w-7xl px-4 py-20"}>
      <div className={"grid md:grid-cols-2 gap-14 items-center"}>
        <div>
          <span className={"text-xs font-bold bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full uppercase tracking-widest"}>Service 05</span>
          <h2 className={"mt-4 text-4xl font-extrabold text-slate-900"}>Radiology &amp; Imaging</h2>
          <div className={"mt-2"}><span className={"price-badge"}>KES 4,200+</span></div>
          <p className={"mt-5 text-slate-600 leading-relaxed"}>Dr. Grace Wanjiku leads our digital imaging suite, offering real-time ultrasound, plain-film X-ray, and Doppler vascular studies. All images are captured digitally and stored in your patient record. Radiology reports are generated by our in-house consultant radiologist and available within 24 hours.</p>
          <p className={"mt-4 text-slate-600 leading-relaxed"}>Our equipment uses the latest low-dose digital technology, minimising radiation exposure while maintaining superior image quality. Obstetric scans are conducted with particular care for the comfort and privacy of expectant mothers.</p>
          <ul className={"mt-6 space-y-2 text-sm text-slate-700"}>
            <li className={"flex gap-2 items-start"}><span className={"text-cyan-700 font-bold mt-0.5"}>✓</span> Obstetric ultrasound: dating, anatomy scan, growth &amp; Doppler</li>
            <li className={"flex gap-2 items-start"}><span className={"text-cyan-700 font-bold mt-0.5"}>✓</span> Abdominal &amp; pelvic ultrasound (all organs)</li>
            <li className={"flex gap-2 items-start"}><span className={"text-cyan-700 font-bold mt-0.5"}>✓</span> Chest &amp; skeletal plain-film X-rays (digital, low-dose)</li>
            <li className={"flex gap-2 items-start"}><span className={"text-cyan-700 font-bold mt-0.5"}>✓</span> Soft-tissue, musculoskeletal &amp; neck ultrasound</li>
            <li className={"flex gap-2 items-start"}><span className={"text-cyan-700 font-bold mt-0.5"}>✓</span> Doppler vascular &amp; venous studies</li>
            <li className={"flex gap-2 items-start"}><span className={"text-cyan-700 font-bold mt-0.5"}>✓</span> Ultrasound-guided procedures (biopsies, drain placement)</li>
          </ul>
          <div className={"mt-6 flex flex-wrap gap-3 text-xs font-semibold"}>
            <span className={"bg-cyan-50 border border-cyan-200 text-cyan-700 px-3 py-1.5 rounded-full"}>⏱ Reports within 24 hrs</span>
            <span className={"bg-cyan-50 border border-cyan-200 text-cyan-700 px-3 py-1.5 rounded-full"}>📱 Digital images in portal</span>
            <span className={"bg-cyan-50 border border-cyan-200 text-cyan-700 px-3 py-1.5 rounded-full"}>🛡 Low-dose digital tech</span>
          </div>
          <a href={"/register.html"} className={"mt-6 inline-block rounded-full bg-cyan-700 text-white font-bold px-8 py-3.5 hover:bg-cyan-800 transition shadow-md"}>Book Radiology Appointment →</a>
        </div>
        <img src={"https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=700&q=80"} alt={"Radiology ultrasound imaging"} className={"obj-cover rounded-3xl shadow-xl w-full h-96 hover-lift"} />
      </div>
    </section>


    <section id={"pricing"} className={"bg-slate-50 border-y border-slate-100 py-16"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <div className={"text-center mb-10"}>
          <span className={"text-sky-600 font-bold uppercase tracking-widest text-xs"}>Transparent pricing</span>
          <h2 className={"mt-2 text-4xl font-extrabold text-slate-900"}>Service fees at a glance</h2>
          <p className={"mt-3 text-slate-500 max-w-xl mx-auto text-sm"}>All prices in Kenya Shillings (KES). NHIF accepted for covered services. Complex or multi-panel tests quoted in advance.</p>
        </div>
        <div className={"card overflow-hidden"}>
          <div className={"table-wrap"}>
            <table>
              <thead className={"bg-sky-700 text-white"}>
                <tr>
                  <th className={"py-4"}>Service</th>
                  <th>Duration</th>
                  <th>Price (KES)</th>
                  <th>Includes</th>
                  <th>NHIF</th>
                  <th>Book</th>
                </tr>
              </thead>
              <tbody className={"text-sm text-slate-700"}>
                <tr className={"hover:bg-sky-50 transition"}><td className={"font-semibold"}>General Consultation</td><td>30–45 min</td><td className={"font-bold text-sky-700 text-base"}>2,500</td><td>Exam, prescription, referral letter</td><td className={"text-green-600 font-bold"}>✓ Yes</td><td><a href={"/register.html"} className={"text-sky-600 font-bold hover:underline"}>Book →</a></td></tr>
                <tr className={"hover:bg-sky-50 transition"}><td className={"font-semibold"}>Maternal Care</td><td>45–60 min</td><td className={"font-bold text-sky-700 text-base"}>3,500</td><td>ANC/PNC visit, advice, supplements</td><td className={"text-green-600 font-bold"}>✓ Yes</td><td><a href={"/register.html"} className={"text-sky-600 font-bold hover:underline"}>Book →</a></td></tr>
                <tr className={"hover:bg-sky-50 transition"}><td className={"font-semibold"}>Pediatrics</td><td>30–40 min</td><td className={"font-bold text-sky-700 text-base"}>2,200</td><td>Growth chart, immunisation record</td><td className={"text-green-600 font-bold"}>✓ Yes</td><td><a href={"/register.html"} className={"text-sky-600 font-bold hover:underline"}>Book →</a></td></tr>
                <tr className={"hover:bg-sky-50 transition"}><td className={"font-semibold"}>Laboratory Tests</td><td>Sample ~15 min</td><td className={"font-bold text-sky-700 text-base"}>1,800+</td><td>Digital results via portal, SMS alert</td><td className={"text-green-600 font-bold"}>✓ Select</td><td><a href={"/register.html"} className={"text-sky-600 font-bold hover:underline"}>Book →</a></td></tr>
                <tr className={"hover:bg-sky-50 transition"}><td className={"font-semibold"}>Radiology &amp; Imaging</td><td>20–40 min</td><td className={"font-bold text-sky-700 text-base"}>4,200+</td><td>Digital images + radiologist report</td><td className={"text-yellow-600 font-bold"}>~ Partial</td><td><a href={"/register.html"} className={"text-sky-600 font-bold hover:underline"}>Book →</a></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>


    <section className={"bg-white py-16"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <div className={"text-center mb-10"}>
          <h2 className={"text-3xl font-extrabold text-slate-900"}>How to access our services</h2>
        </div>
        <div className={"grid gap-6 md:grid-cols-4"}>
          <div className={"card p-7 text-center"}><div className={"mx-auto w-14 h-14 rounded-full bg-sky-600 text-white font-black text-xl flex items-center justify-center mb-4"}>1</div><h3 className={"font-bold text-slate-800"}>Register</h3><p className={"mt-2 text-slate-500 text-sm"}>Create a free patient account. Under 2 minutes, no paperwork.</p></div>
          <div className={"card p-7 text-center"}><div className={"mx-auto w-14 h-14 rounded-full bg-sky-600 text-white font-black text-xl flex items-center justify-center mb-4"}>2</div><h3 className={"font-bold text-slate-800"}>Select a service</h3><p className={"mt-2 text-slate-500 text-sm"}>Choose your service and your preferred doctor and time slot.</p></div>
          <div className={"card p-7 text-center"}><div className={"mx-auto w-14 h-14 rounded-full bg-sky-600 text-white font-black text-xl flex items-center justify-center mb-4"}>3</div><h3 className={"font-bold text-slate-800"}>Pay securely</h3><p className={"mt-2 text-slate-500 text-sm"}>Pay via M-Pesa or Paystack card. Instant SMS confirmation sent.</p></div>
          <div className={"card p-7 text-center"}><div className={"mx-auto w-14 h-14 rounded-full bg-teal-600 text-white font-black text-xl flex items-center justify-center mb-4"}>4</div><h3 className={"font-bold text-slate-800"}>Get care</h3><p className={"mt-2 text-slate-500 text-sm"}>Attend your appointment and access results in your dashboard.</p></div>
        </div>
      </div>
    </section>


    <section className={"bg-sky-50 border-y border-sky-100 py-16"}>
      <div className={"mx-auto max-w-4xl px-4"}>
        <div className={"text-center mb-10"}><h2 className={"text-3xl font-extrabold text-slate-900"}>Frequently asked questions</h2></div>
        <div className={"space-y-4"}>
          <details className={"faq card p-5"}><summary className={"flex justify-between font-semibold text-slate-800"}>Do I pay before my appointment? <span className={"text-sky-600 font-bold text-xl ml-4"}>+</span></summary><p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Yes — payment is required at booking to confirm your time slot. You can pay via M-Pesa (Daraja Sandbox) or Paystack card. Full payment details and a reference number are sent to your email and phone immediately after payment.</p></details>
          <details className={"faq card p-5"}><summary className={"flex justify-between font-semibold text-slate-800"}>Can I cancel or reschedule? <span className={"text-sky-600 font-bold text-xl ml-4"}>+</span></summary><p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Yes. Cancellations made more than 24 hours before your appointment are eligible for a full credit to your account. Same-day cancellations may incur a 50% fee. Use the portal messaging system or call +254 700 123 456 to reschedule.</p></details>
          <details className={"faq card p-5"}><summary className={"flex justify-between font-semibold text-slate-800"}>Is NHIF accepted? <span className={"text-sky-600 font-bold text-xl ml-4"}>+</span></summary><p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Yes, we accept NHIF for outpatient consultations and select diagnostic services. Please bring your NHIF card and national ID. Claims are processed at reception and may significantly reduce your out-of-pocket cost.</p></details>
          <details className={"faq card p-5"}><summary className={"flex justify-between font-semibold text-slate-800"}>How long will I wait for lab results? <span className={"text-sky-600 font-bold text-xl ml-4"}>+</span></summary><p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Most routine tests (FBC, urinalysis, malaria RDT) are ready within 2–4 hours. Culture results and complex panels may take 24–48 hours. All results are posted to your secure patient dashboard and you receive an SMS notification the moment they are ready.</p></details>
          <details className={"faq card p-5"}><summary className={"flex justify-between font-semibold text-slate-800"}>Can I access my records online? <span className={"text-sky-600 font-bold text-xl ml-4"}>+</span></summary><p className={"mt-3 text-slate-600 text-sm leading-relaxed"}>Yes. Your patient dashboard gives you full access to consultation notes, prescriptions, lab results, imaging reports, and payment history — all encrypted and accessible from any device at any time.</p></details>
        </div>
      </div>
    </section>


    <section className={"bg-gradient-to-r from-sky-800 to-indigo-700 text-white py-16 text-center"}>
      <div className={"mx-auto max-w-7xl px-4"}>
        <h2 className={"text-4xl font-extrabold"}>Get the care you deserve today</h2>
        <p className={"mt-4 text-sky-100 max-w-xl mx-auto"}>Join thousands of Nairobi families who trust Rapha for quality, affordable medical care.</p>
        <div className={"mt-8 flex flex-wrap justify-center gap-4"}>
          <a href={"/register.html"} className={"rounded-full bg-white text-sky-700 font-bold px-10 py-4 hover:bg-sky-50 transition shadow-xl"}>Register as a Patient</a>
          <a href={"/pages/doctors.html"} className={"rounded-full border-2 border-white/70 px-10 py-4 font-bold hover:bg-white/10 transition"}>Meet Our Doctors</a>
        </div>
      </div>
    </section>
  </main>

  <footer className={"bg-sky-950 px-4 py-14 text-sky-200"}>
    <div className={"mx-auto max-w-7xl grid gap-10 md:grid-cols-4"}>
      <div><div className={"flex items-center gap-2 mb-3"}><img src={"/assets/images/logo.svg"} alt={""} className={"h-8 w-8"} /><span className={"font-bold text-white text-lg"}>Rapha Healthcare</span></div><p className={"text-sm"}>Compassionate care for every Kenyan family.</p></div>
      <div><h3 className={"font-bold text-white mb-4"}>Pages</h3><ul className={"space-y-2 text-sm"}><li><a href={"/pages/home.html"} className={"hover:text-white"}>Home</a></li><li><a href={"/pages/about.html"} className={"hover:text-white"}>About</a></li><li><a href={"/pages/services.html"} className={"hover:text-white"}>Services</a></li><li><a href={"/pages/doctors.html"} className={"hover:text-white"}>Doctors</a></li><li><a href={"/pages/contact.html"} className={"hover:text-white"}>Contact</a></li></ul></div>
      <div><h3 className={"font-bold text-white mb-4"}>Contact</h3><ul className={"space-y-2 text-sm"}><li>📍 Westlands, Nairobi</li><li>📞 +254 700 123 456</li><li>✉️ care@raphahealth.local</li><li className={"text-red-400"}>🚨 +254 700 999 999</li></ul></div>
      <div><h3 className={"font-bold text-white mb-4"}>Hours</h3><ul className={"space-y-2 text-sm"}><li>Mon–Fri: 8 AM – 5 PM</li><li>Sat: 9 AM – 2 PM</li><li>Sun: Emergency only</li></ul></div>
    </div>
    <div className={"mt-10 border-t border-sky-800 pt-6 text-center text-xs text-sky-500"}>© 2026 Rapha Healthcare Facility | MOH Licensed</div>
  </footer>
    </>
  );
}
