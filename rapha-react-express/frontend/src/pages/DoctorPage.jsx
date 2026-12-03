import css from "./DoctorPage.css?raw";

export const metadata = { title: "Doctor Dashboard | Rapha Healthcare", bodyClass: "antialiased bg-slate-50 min-h-screen", bodyId: "doctor-dashboard", css };

export default function DoctorPage({ ui }) {
  return (
    <>
      <header className={"md:hidden bg-white border-b border-slate-200 px-4 py-4 flex items-center justify-between sticky top-0 z-30"}>
    <button id={"mobile-menu-btn"} {...ui.props("mobile-menu-btn", "text-slate-700")}>
      <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M4 6h16M4 12h16M4 18h16"}></path></svg>
    </button>
    <div className={"flex items-center gap-2"}>
      <img src={"/assets/images/logo.svg"} alt={"logo"} className={"h-7 w-7"} />
      <span className={"font-bold text-teal-700"}>Rapha</span>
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
            <p className={"text-xs text-teal-600 font-medium"}>Doctor Portal</p>
          </div>
        </div>
      </div>


      <div className={"p-6 border-b border-slate-200"}>
        <div className={"flex items-center gap-3"}>
          <div className={"h-12 w-12 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg"}>
            <span data-user-initials={""}>{ui.content["user-initials"]}</span>
          </div>
          <div className={"flex-1 min-w-0"}>
            <p data-user-name={""} className={"font-semibold text-slate-900 truncate"}>{ui.content["user-name"]}</p>
            <p className={"text-xs text-slate-500"}><span data-specialization={""}>{ui.content["specialization"]}</span></p>
          </div>
        </div>
      </div>


      <nav className={"flex-1 p-4 space-y-1 overflow-y-auto"}>
        <a href={"#overview"} {...ui.props("nav:overview", "nav-item active flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"}></path></svg>
          Overview
        </a>
        <a href={"#today"} {...ui.props("nav:today", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"}></path></svg>
          Today's Schedule
          <span data-today-count={""} className={"ml-auto bg-teal-100 text-teal-700 text-xs font-bold px-2 py-0.5 rounded-full"}>{ui.content["today-count"]}</span>
        </a>
        <a href={"#appointments"} {...ui.props("nav:appointments", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"}></path></svg>
          All Appointments
        </a>
        <a href={"#patients"} {...ui.props("nav:patients", "nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700")}>
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"}></path></svg>
          My Patients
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
          <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"}></path><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M15 12a3 3 0 11-6 0 3 3 0 016 0z"}></path></svg>
          Profile Settings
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
      <div id={"doctor-message"} {...ui.props("notice", "hidden mb-6")}>{ui.content["doctor-message"]}</div>


      <section id={"overview-section"} {...ui.props("section:overview", "fade-in")}>

        <div className={"mb-8"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Good <span id={"greeting-time"}>{ui.content["greeting-time"]}</span>, <span data-user-title={""}>{ui.content["user-title"]}</span> <span data-user-last-name={""}>{ui.content["user-last-name"]}</span>! 👨‍⚕️</h1>
          <p className={"text-slate-600 mt-1"}>Here's your practice overview for <span id={"current-date"}>{ui.content["current-date"]}</span></p>
        </div>


        <div className={"grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8"}>
          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Total Appointments</p>
                <p data-summary={"appointments"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:appointments"]}</p>
                <p className={"text-xs text-teal-600 mt-2"}>↑ All time</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-teal-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-teal-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Pending Review</p>
                <p data-summary={"pending"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:pending"]}</p>
                <p className={"text-xs text-orange-600 mt-2"}>Needs approval</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-orange-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>Completed</p>
                <p data-summary={"completed"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:completed"]}</p>
                <p className={"text-xs text-green-600 mt-2"}>This month</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-green-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"}></path></svg>
              </div>
            </div>
          </div>

          <div className={"stat-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"}>
            <div className={"flex items-center justify-between"}>
              <div>
                <p className={"text-sm font-medium text-slate-600"}>My Patients</p>
                <p data-summary={"patients"} className={"text-3xl font-bold text-slate-900 mt-2"}>{ui.content["summary:patients"]}</p>
                <p className={"text-xs text-blue-600 mt-2"}>Active patients</p>
              </div>
              <div className={"h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center"}>
                <svg className={"w-6 h-6 text-blue-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"}></path></svg>
              </div>
            </div>
          </div>
        </div>


        <div className={"grid gap-6 lg:grid-cols-3 mb-8"}>
          <div className={"lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6"}>
            <div className={"flex items-center justify-between mb-6"}>
              <h2 className={"text-xl font-bold text-slate-900"}>Today's Schedule</h2>
              <button className={"text-sm text-teal-600 hover:text-teal-700 font-medium"} onClick={ui.click("nav:today")}>View all →</button>
            </div>
            <div data-today-schedule={""} className={"space-y-3"}>{ui.content["today-schedule"]}</div>
          </div>

          <div className={"space-y-4"}>
            <button className={"w-full bg-gradient-to-br from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl p-6 text-left transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"} onClick={ui.click("showRecordModal")}>
              <div className={"h-12 w-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4"}>
                <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4v16m8-8H4"}></path></svg>
              </div>
              <p className={"font-bold text-lg"}>Add Medical Record</p>
              <p className={"text-teal-100 text-sm mt-1"}>Create diagnosis or prescription</p>
            </button>

            <div className={"bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200 p-6"}>
              <h3 className={"font-bold text-slate-900 mb-4 flex items-center gap-2"}>
                <svg className={"w-5 h-5 text-amber-600"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"}></path></svg>
                Notifications
              </h3>
              <div data-notifications={""} className={"space-y-2"}>{ui.content["notifications"]}</div>
            </div>
          </div>
        </div>
      </section>


      <section id={"today-section"} {...ui.props("section:today", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Today's Schedule</h1>
          <p className={"text-slate-600 mt-1"}><span id={"current-date-2"}>{ui.content["current-date-2"]}</span> - <span data-today-count-text={""}>{ui.content["today-count-text"]}</span> appointments</p>
        </div>

        <div data-today-appointments={""} className={"space-y-4"}>{ui.content["today-appointments"]}</div>
      </section>


      <section id={"appointments-section"} {...ui.props("section:appointments", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>All Appointments</h1>
          <p className={"text-slate-600 mt-1"}>View and manage patient appointments</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"}>
          <div className={"overflow-x-auto"}>
            <table className={"w-full"}>
              <thead className={"bg-slate-50 border-b border-slate-200"}>
                <tr>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Date &amp; Time</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Patient</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Service</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Reason</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Status</th>
                  <th className={"text-left px-6 py-4 text-xs font-semibold text-slate-700 uppercase"}>Actions</th>
                </tr>
              </thead>
              <tbody data-doctor-appointments={""} className={"divide-y divide-slate-200"}>{ui.content["doctor-appointments"]}</tbody>
            </table>
          </div>
        </div>
      </section>


      <section id={"patients-section"} {...ui.props("section:patients", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>My Patients</h1>
          <p className={"text-slate-600 mt-1"}>Patients assigned to you</p>
        </div>

        <div data-my-patients={""} className={"grid gap-4 md:grid-cols-2 lg:grid-cols-3"}>{ui.content["my-patients"]}</div>
      </section>


      <section id={"messages-section"} {...ui.props("section:messages", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Messages</h1>
          <p className={"text-slate-600 mt-1"}>Communicate with patients and admin</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 overflow-hidden"} style={{"height": "calc(100vh - 240px)"}}>
          <div className={"grid md:grid-cols-3 h-full"}>

            <div className={"border-r border-slate-200 overflow-y-auto"}>
              <div className={"p-4 border-b border-slate-200"}>
                <input type={"text"} placeholder={"Search messages..."} {...ui.props("search:messages", "w-full px-4 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500")} />
              </div>
              <div data-message-contacts={""} className={"divide-y divide-slate-200"}>{ui.content["message-contacts"]}</div>
            </div>


            <div className={"md:col-span-2 flex flex-col"}>
              <div data-message-thread={""} className={"flex-1 overflow-y-auto p-6 bg-slate-50 space-y-4"}>{ui.content["message-thread"]}</div>
              <form id={"message-form"} {...ui.props("form:message-form", "p-4 border-t border-slate-200 bg-white")}>
                <input name={"recipient_id"} type={"hidden"} {...ui.props("field:message-form:recipient_id")} />
                <div className={"flex gap-3"}>
                  <textarea name={"message"} rows={"1"} required maxLength={"4000"} placeholder={"Type your message..."} className={"flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"}></textarea>
                  <button type={"submit"} className={"bg-teal-600 hover:bg-teal-700 text-white px-6 rounded-xl font-semibold transition flex items-center gap-2"}>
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
        <div className={"mb-6 flex items-center justify-between"}>
          <div>
            <h1 className={"text-3xl font-bold text-slate-900"}>Medical Records</h1>
            <p className={"text-slate-600 mt-1"}>Search and manage patient records</p>
          </div>
          <button className={"bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition shadow-lg"} onClick={ui.click("showRecordModal")}>
            <svg className={"w-5 h-5"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M12 4v16m8-8H4"}></path></svg>
            New Record
          </button>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 p-6 mb-6"}>
          <input type={"text"} placeholder={"Search patient by name or ID..."} {...ui.props("search:records", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none")} />
        </div>

        <div data-all-records={""} className={"space-y-4"}>{ui.content["all-records"]}</div>
      </section>


      <section id={"profile-section"} {...ui.props("section:profile", "hidden")}>
        <div className={"mb-6"}>
          <h1 className={"text-3xl font-bold text-slate-900"}>Profile Settings</h1>
          <p className={"text-slate-600 mt-1"}>Manage your professional information</p>
        </div>

        <div className={"bg-white rounded-2xl border border-slate-200 p-8"}>
          <form id={"doctor-profile-form"} {...ui.props("form:doctor-profile-form", "space-y-6")}>
            <div className={"grid gap-6 md:grid-cols-2"}>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Full Name *</label>
                <input name={"full_name"} required placeholder={"Dr. John Doe"} {...ui.props("field:doctor-profile-form:full_name", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Phone Number</label>
                <input name={"phone"} placeholder={"+254 7xx xxx xxx"} {...ui.props("field:doctor-profile-form:phone", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Specialization</label>
                <input name={"specialization"} placeholder={"e.g. General Practitioner"} {...ui.props("field:doctor-profile-form:specialization", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Qualifications</label>
                <input name={"qualifications"} placeholder={"e.g. MBBS, MD"} {...ui.props("field:doctor-profile-form:qualifications", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Years of Experience</label>
                <input name={"experience_years"} type={"number"} min={"0"} placeholder={"e.g. 10"} {...ui.props("field:doctor-profile-form:experience_years", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")} />
              </div>
              <div>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Consultation Fee (KES)</label>
                <input name={"consultation_fee"} type={"number"} min={"0"} step={"0.01"} placeholder={"e.g. 2000"} {...ui.props("field:doctor-profile-form:consultation_fee", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")} />
              </div>
              <div className={"md:col-span-2"}>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Availability</label>
                <input name={"availability"} placeholder={"e.g. Mon-Fri 9AM-5PM"} {...ui.props("field:doctor-profile-form:availability", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")} />
              </div>
              <div className={"md:col-span-2"}>
                <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Professional Bio</label>
                <textarea name={"bio"} rows={"4"} placeholder={"Tell patients about your experience and approach to healthcare..."} {...ui.props("field:doctor-profile-form:bio", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")}></textarea>
              </div>
            </div>
            <button type={"submit"} className={"bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white px-8 py-3.5 rounded-xl font-bold transition shadow-lg"}>
              Save Changes
            </button>
          </form>
        </div>
      </section>
    </main>
  </div>


  <div id={"record-modal"} {...ui.props("modal:record-modal", "fixed inset-0 bg-black/50 z-50 hidden flex items-center justify-center p-4")}>
    <div className={"bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"}>
      <div className={"p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white"}>
        <h2 className={"text-2xl font-bold text-slate-900"}>Add Medical Record</h2>
        <button className={"text-slate-400 hover:text-slate-600"} onClick={ui.click("closeRecordModal")}>
          <svg className={"w-6 h-6"} fill={"none"} stroke={"currentColor"} viewBox={"0 0 24 24"}><path strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} d={"M6 18L18 6M6 6l12 12"}></path></svg>
        </button>
      </div>
      <div className={"p-6"}>
        <form id={"medical-record-form"} {...ui.props("form:medical-record-form", "space-y-5")}>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Patient *</label>
            <select name={"patient_id"} required {...ui.props("field:medical-record-form:patient_id", "w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition")}>{ui.content["consultation-appointment-options"]}</select>
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Diagnosis *</label>
            <input name={"diagnosis"} required placeholder={"e.g. Acute bronchitis"} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition"} />
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Clinical Notes *</label>
            <textarea name={"notes"} required rows={"4"} placeholder={"Detailed clinical notes..."} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition"}></textarea>
          </div>
          <div>
            <label className={"block text-sm font-semibold text-slate-700 mb-2"}>Prescription (optional)</label>
            <textarea name={"prescription"} rows={"3"} placeholder={"Medication, dosage, and instructions..."} className={"w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-teal-500 focus:outline-none transition"}></textarea>
          </div>
          <div className={"flex gap-3 pt-2"}>
            <button type={"button"} className={"flex-1 px-6 py-3 rounded-xl border-2 border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 transition"} onClick={ui.click("closeRecordModal")}>
              Cancel
            </button>
            <button type={"submit"} className={"flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg"}>
              Save Record
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
    </>
  );
}
