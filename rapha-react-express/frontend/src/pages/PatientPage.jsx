import css from "./PatientPage.css?raw";

export const metadata = { title: "Patient Dashboard | Rapha Healthcare", bodyClass: "antialiased bg-slate-50 min-h-screen", bodyId: "patient-dashboard", css };

export default function PatientPage({ ui }) {
  return (
    <>
      <header className={"md:hidden bg-white border-b border-slate-200 px-4 py-4 flex items-center justify-between sticky top-0 z-30"}>
    <button id={"mobile-menu-btn"} {...ui.props("mobile-menu-btn", "text-slate-700")}>
      <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M4 6h16M4 12h16M4 18h16"}></path></svg>
    </button>
    <div className={"flex items-center gap-2"}>
      <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-7 w-7"} />
      <span className={"font-bold text-sky-700"}>Rapha</span>
    </div>
    <div className={"w-6"}></div>
  </header>

  <div className={"flex"}>

    <aside id={"sidebar"} {...ui.props("sidebar", "sidebar fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-40 transition-transform duration-300")}>

      <div className={"p-6 border-b border-slate-200"}>
        <div className={"flex items-center gap-3"}>
          <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-10 w-10"} />
          <div>
            <p className={"font-bold text-lg text-slate-900"}>Rapha Healthcare</p>
            <p className={"text-xs text-slate-500"}>Patient Portal</p>
          </div>
        </div>
      </div>


      <div className={"p-6 border-b border-slate-200"}>
        <div className={"flex items-center gap-3"}>
          <div className={"h-12 w-12 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg"}>
            <span data-user-initials={""}>{ui.content["user-initials"]}</span>
          </div>
          <div className={"flex-1 min-w-0"}>
            <p data-user-name={""} className={"font-semibold text-slate-900 truncate"}>{ui.content["user-name"]}</p>
            <p className={"text-xs text-slate-500"}>ID: <span data-user-id={""}>{ui.content["user-id"]}</span></p>
          </div>
        </div>
      </div>


      <nav className={"flex-1 p-4 space-y-1 overflow-y-auto"}>
        <a href={"#overview"} {...ui.props("nav:overview", "nav-item active flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"}></path></svg>
          Overview
        </a>
        <a href={"#appointments"} {...ui.props("nav:appointments", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"}></path></svg>
          Appointments
        </a>
        <a href={"#messages"} {...ui.props("nav:messages", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"}></path></svg>
          Messages
          <span data-unread-count={""} className={"ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full hidden"}>{ui.content["unread-count"]}</span>
        </a>
        <a href={"#records"} {...ui.props("nav:records", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"}></path></svg>
          Medical Records
        </a>
        <a href={"#profile"} {...ui.props("nav:profile", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"}></path></svg>
          My Profile
        </a>
        <a href={"#payments"} {...ui.props("nav:payments", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"}></path></svg>
          Payments
        </a>
      </nav>


      <div className={"p-4 border-t border-slate-200"}>
        <a href={"/api/logout"} {...ui.props("logout", "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"}></path></svg>
          Logout
        </a>
      </div>
    </aside>


    <div id={"sidebar-overlay"} {...ui.props("sidebar-overlay", "fixed inset-0 bg-black/50 z-30 md:hidden hidden")}></div>


    <main className={"flex-1 p-4 md:p-8 overflow-x-hidden"}>
      <div id={"patient-message"} {...ui.props("notice", "hidden mb-6")}>{ui.content["patient-message"]}</div>


      <section id={"overview-section"} {...ui.props("section:overview", "fade-in")}>

        <div className={"mb-8"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Welcome back, <span data-user-first-name={""}>{ui.content["user-first-name"]}</span>! 👋</h1>
          <p className={"text-slate-600 mt-1"}>Here's your health overview for today</p>
        </div>


        <div className={"grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8"}>
          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Total Appointments</p>
                <p data-summary={"appointments"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:appointments"]}</p>
                <p className={"text-xs text-green-600 mt-2"}>↑ All time</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-sky-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-sky-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Pending</p>
                <p data-summary={"pending"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:pending"]}</p>
                <p className={"text-xs text-orange-600 mt-2"}>Awaiting confirmation</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-orange-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Total Paid</p>
                <p data-summary={"payments"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:payments"]}</p>
                <p className={"text-xs text-slate-500 mt-2"}>KES</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-green-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Messages</p>
                <p data-summary={"messages"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:messages"]}</p>
                <p className={"text-xs text-blue-600 mt-2"}>Unread</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-blue-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"}></path></svg>
              </div>
            </div>
          </div>
        </div>


        <div className={"mb-8"}>
          <h2 className={"text-xl font-bold text-slate-900 mb-4"}>Quick Actions</h2>
          <div className={"grid gap-4 md:grid-cols-3"}>
            <button className={"bg-gradient-to-br from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white rounded-2xl p-6 text-left transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"} onClick={ui.click("showBookingModal")}>
              <div className={"h-12 w-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4"}>
                <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4v16m8-8H4"}></path></svg>
              </div>
              <p className={"font-bold text-lg"}>Book Appointment</p>
              <p className={"text-sky-100 text-sm mt-1"}>Schedule a visit with our doctors</p>
            </button>

            <button className={"bg-white hover:bg-slate-50 border-2 border-slate-200 rounded-2xl p-6 text-left transition-all transform hover:-translate-y-1"} onClick={ui.click("nav:messages")}>
              <div className={"h-12 w-12 rounded-xl bg-teal-100 flex items-center justify-center mb-4"}>
                <svg className={"w-6 h-6 text-teal-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"}></path></svg>
              </div>
              <p className={"font-bold text-lg text-slate-900"}>Message Doctor</p>
              <p className={"text-slate-600 text-sm mt-1"}>Chat with your care team</p>
            </button>

            <button className={"bg-white hover:bg-slate-50 border-2 border-slate-200 rounded-2xl p-6 text-left transition-all transform hover:-translate-y-1"} onClick={ui.click("nav:records")}>
              <div className={"h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-4"}>
                <svg className={"w-6 h-6 text-indigo-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"}></path></svg>
              </div>
              <p className={"font-bold text-lg text-slate-900"}>View Records</p>
              <p className={"text-slate-600 text-sm mt-1"}>Access your medical history</p>
            </button>
          </div>
        </div>


        <div className={"grid gap-6 lg:grid-cols-3 mb-8"}>
          <div className={"lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6"}>
            <div className={"flex items-center justify-between mb-4"}>
              <h2 className={"text-xl font-bold text-slate-900"}>Upcoming Appointments</h2>
              <button className={"text-sm text-sky-600 hover:text-sky-700 font-medium"} onClick={ui.click("nav:appointments")}>View all →</button>
            </div>
            <div data-upcoming-appointments={""} className={"space-y-3"}>{ui.content["upcoming-appointments"]}</div>
          </div>

          <div className={"bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-200 p-6"}>
            <h2 className={"text-xl font-bold text-slate-900 mb-4"}>Notifications</h2>
            <div data-notifications={""} className={"space-y-3"}>{ui.content["notifications"]}</div>
          </div>
        </div>
      </section>


      <section id={"appointments-section"} {...ui.props("section:appointments", "hidden")}>
        <div className={"mb-6 flex items-center justify-between"}>
          <div>
            <h1 className={"text-3xl font-bold text-slate-900"}>My Appointments</h1>
            <p className={"text-slate-600 mt-1"}>View and manage your appointments</p>
          </div>
          <button className={"bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition shadow-lg"} onClick={ui.click("showBookingModal")}>
            <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4v16m8-8H4"}></path></svg>
            New Appointment
          </button>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"}>
          <div className={"overflow-x-auto"}>
            <table className={"w-full"}>
              <thead className={"bg-slate-50 border-b border-slate-200"}>
                <tr>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Date &amp; Time</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Doctor</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Service</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Status</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Fee</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Payment</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Actions</th>
                </tr>
              </thead>
              <tbody data-appointments={""} className={"divide-y divide-slate-200"}>{ui.content["appointments"]}</tbody>
            </table>
          </div>
        </div>
      </section>


      <section id={"messages-section"} {...ui.props("section:messages", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Messages</h1>
          <p className={"text-slate-600 mt-1"}>Chat with your care team</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"} style={{"height": "calc(100vh - 240px)"}}>
          <div className={"grid md:grid-cols-3 h-full"}>

            <div className={"border-r border-slate-200 overflow-y-auto"}>
              <div className={"p-4 border-b border-slate-200"}>
                <input type={"text"} placeholder={"Search messages..."} {...ui.props("search:messages", "w-full px-4 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500")} />
              </div>
              <div data-message-contacts={""} className={"divide-y divide-slate-200"}>{ui.content["message-contacts"]}</div>
            </div>


            <div className={"md:col-span-2 flex flex-col"}>
              <div data-message-thread={""} className={"flex-1 overflow-y-auto p-6 bg-slate-50 space-y-4"}>{ui.content["message-thread"]}</div>
              <form id={"message-form"} {...ui.props("form:message-form", "p-4 border-t border-slate-200 bg-white")}>
                <input name={"recipient_id"} type={"hidden"} {...ui.props("field:message-form:recipient_id")} />
                <div className={"flex gap-3"}>
                  <textarea name={"message"} rows={"1"} required maxLength={"4000"} placeholder={"Type your message..."} className={"flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"}></textarea>
                  <button type={"submit"} className={"bg-sky-600 hover:bg-sky-700 text-white px-6 rounded-xl font-semibold transition flex items-center gap-2"}>
                    <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 19l9 2-9-18-9 18 9-2zm0 0v-8"}></path></svg>
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>


      <section id={"records-section"} {...ui.props("section:records", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Medical Records</h1>
          <p className={"text-slate-600 mt-1"}>Your complete health history</p>
        </div>

        <div className={"grid gap-6 lg:grid-cols-2 mb-6"}>
          <div className={"bg-white rounded-2xl border border-slate-200 p-6"}>
            <h2 className={"text-xl font-bold text-slate-900 mb-4"}>Diagnoses &amp; Notes</h2>
            <div className={"overflow-x-auto"}>
              <table className={"w-full text-sm"}>
                <thead className={"bg-slate-50"}>
                  <tr>
                    <th className={"text-left px-4 py-3 text-xs font-semibold text-slate-700 uppercase"}>Date</th>
                    <th className={"text-left px-4 py-3 text-xs font-semibold text-slate-700 uppercase"}>Diagnosis</th>
                    <th className={"text-left px-4 py-3 text-xs font-semibold text-slate-700 uppercase"}>Doctor</th>
                  </tr>
                </thead>
                <tbody data-medical-records={""} className={"divide-y divide-slate-200"}>{ui.content["medical-records"]}</tbody>
              </table>
            </div>
          </div>

          <div className={"bg-white rounded-2xl border border-slate-200 p-6"}>
            <h2 className={"text-xl font-bold text-slate-900 mb-4"}>Prescriptions</h2>
            <div className={"overflow-x-auto"}>
              <table className={"w-full text-sm"}>
                <thead className={"bg-slate-50"}>
                  <tr>
                    <th className={"text-left px-4 py-3 text-xs font-semibold text-slate-700 uppercase"}>Medication</th>
                    <th className={"text-left px-4 py-3 text-xs font-semibold text-slate-700 uppercase"}>Dosage</th>
                    <th className={"text-left px-4 py-3 text-xs font-semibold text-slate-700 uppercase"}>Instructions</th>
                  </tr>
                </thead>
                <tbody data-prescriptions={""} className={"divide-y divide-slate-200"}>{ui.content["prescriptions"]}</tbody>
              </table>
            </div>
          </div>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 p-6"}>
          <h2 className={"text-xl font-bold text-slate-900 mb-4"}>Lab Results</h2>
          <div data-lab-results={""} className={"space-y-3"}>
            <p className={"text-slate-500 text-sm py-8 text-center"}>No lab results available</p>
          </div>
        </div>
      </section>


      <section id={"profile-section"} {...ui.props("section:profile", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>My Profile</h1>
          <p className={"text-slate-600 mt-1"}>Manage your personal and health information</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 p-8"}>
          <form id={"patient-profile-form"} {...ui.props("form:patient-profile-form", "space-y-6")}>
            <div className={"grid gap-6 md:grid-cols-2"}>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Full Name *</label>
                <input name={"full_name"} required placeholder={"John Doe"} {...ui.props("field:patient-profile-form:full_name", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Phone Number</label>
                <input name={"phone"} placeholder={"+254 7xx xxx xxx"} {...ui.props("field:patient-profile-form:phone", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Date of Birth</label>
                <input name={"date_of_birth"} type={"date"} {...ui.props("field:patient-profile-form:date_of_birth", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Gender</label>
                <select name={"gender"} {...ui.props("field:patient-profile-form:gender", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")}>
                  <option value={""}>Select gender</option>
                  <option value={"female"}>Female</option>
                  <option value={"male"}>Male</option>
                  <option value={"other"}>Other</option>
                  <option value={"prefer_not_to_say"}>Prefer not to say</option>
                </select>
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Blood Group</label>
                <input name={"blood_group"} placeholder={"e.g. O+"} {...ui.props("field:patient-profile-form:blood_group", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Emergency Contact</label>
                <input name={"emergency_contact"} placeholder={"+254 7xx xxx xxx"} {...ui.props("field:patient-profile-form:emergency_contact", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")} />
              </div>
              <div className={"md:col-span-2"}>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Address</label>
                <input name={"address"} placeholder={"Nairobi, Kenya"} {...ui.props("field:patient-profile-form:address", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")} />
              </div>
              <div className={"md:col-span-2"}>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Known Allergies</label>
                <input name={"allergies"} placeholder={"e.g. Penicillin, peanuts"} {...ui.props("field:patient-profile-form:allergies", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")} />
              </div>
              <div className={"md:col-span-2"}>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Medical History</label>
                <textarea name={"medical_history"} rows={"4"} placeholder={"Previous conditions, surgeries, chronic illnesses..."} {...ui.props("field:patient-profile-form:medical_history", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")}></textarea>
              </div>
            </div>
            <button type={"submit"} className={"bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white px-8 py-3.5 rounded-xl font-bold transition shadow-lg"}>
              Save Changes
            </button>
          </form>
        </div>
      </section>


      <section id={"payments-section"} {...ui.props("section:payments", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Payment History</h1>
          <p className={"text-slate-600 mt-1"}>View all your invoices and payments</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"}>
          <div className={"overflow-x-auto"}>
            <table className={"w-full"}>
              <thead className={"bg-slate-50 border-b border-slate-200"}>
                <tr>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Date</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Reference</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Method</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Amount</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Status</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Actions</th>
                </tr>
              </thead>
              <tbody data-payments={""} className={"divide-y divide-slate-200"}>{ui.content["payments"]}</tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  </div>


  <div id={"booking-modal"} {...ui.props("modal:booking-modal", "fixed inset-0 bg-black/50 z-50 hidden flex items-center justify-center p-4")}>
    <div className={"bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"}>
      <div className={"p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white"}>
        <h2 className={"text-2xl font-bold text-slate-900"}>Book New Appointment</h2>
        <button className={"text-slate-400 hover:text-slate-600"} onClick={ui.click("closeBookingModal")}>
          <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M6 18L18 6M6 6l12 12"}></path></svg>
        </button>
      </div>
      <div className={"p-6"}>
        <form id={"appointment-form"} {...ui.props("form:appointment-form", "space-y-5")}>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Select Doctor *</label>
            <select id={"appointment-doctor"} name={"doctor_id"} required className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition"}>{ui.content["appointment-doctor"]}</select>
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Service Type *</label>
            <select id={"appointment-service"} name={"service_id"} required className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition"}>{ui.content["appointment-service"]}</select>
          </div>
          <div className={"grid md:grid-cols-2 gap-4"}>
            <div>
              <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Preferred Date *</label>
              <input name={"appointment_date"} type={"date"} required {...ui.props("field:appointment-form:appointment_date", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition")} />
            </div>
            <div>
              <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Preferred Time *</label>
              <input name={"appointment_time"} type={"time"} required className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition"} />
            </div>
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Reason for Visit *</label>
            <textarea name={"reason_for_visit"} required placeholder={"Please describe your symptoms or reason for visit..."} rows={"4"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none transition"}></textarea>
          </div>
          <div className={"flex gap-3 pt-2"}>
            <button type={"button"} className={"flex-1 px-6 py-3 rounded-xl border-2 border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 transition"} onClick={ui.click("closeBookingModal")}>
              Cancel
            </button>
            <button type={"submit"} className={"flex-1 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg"}>
              Book Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
    </>
  );
}
