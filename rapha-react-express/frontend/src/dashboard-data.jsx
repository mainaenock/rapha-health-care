import { useEffect, useRef, useState } from 'react';

const amount = (value) => `KES ${Number(value || 0).toFixed(2)}`;
const appointmentTime = (item) => `${item.appointment_date} ${item.appointment_time?.slice(0, 5) ?? ''}`;
const statuses = ['pending', 'approved', 'rejected', 'completed', 'cancelled'];

export function Badge({ status }) {
  return <span className={`status-badge status-${status}`}>{status}</span>;
}

function Empty({ children, columns }) {
  if (columns) return <tr><td colSpan={columns} className="text-slate-500">{children}</td></tr>;
  return <p className="text-sm text-slate-500 py-4 text-center">{children}</p>;
}

function LinkButton({ children, onClick, tone = 'text-sky-700' }) {
  return <button type="button" className={`text-sm underline ${tone}`} onClick={onClick}>{children}</button>;
}

function PatientDetails({ appointment }) {
  return <><strong>{appointment.patient_name}</strong><br />
    <span className="text-xs text-slate-500">{appointment.patient_email}<br />{appointment.patient_phone || 'No phone provided'}</span>
  </>;
}

function AdminDecision({ item, decide }) {
  const [status, setStatus] = useState(item.status);
  useEffect(() => setStatus(item.status), [item.status]);
  return <><select aria-label="Appointment status" className="rounded border px-2 py-1" value={status} onChange={(event) => setStatus(event.target.value)}>
    {statuses.map((value) => <option key={value} value={value}>{value}</option>)}
  </select>{' '}<LinkButton onClick={() => decide(item.id, status)}>Save</LinkButton></>;
}

function AppointmentRows({ appointments, role, actions }) {
  if (!appointments.length) return <Empty columns={role === 'patient' ? 7 : 6}>
    {role === 'patient' ? 'No appointments yet.' : 'No appointments have been booked.'}
  </Empty>;
  return appointments.map((item) => {
    const pending = item.status === 'pending';
    const approved = item.status === 'approved';
    const status = <Badge status={item.status} />;
    if (role === 'admin') return <tr key={item.id}>
      <td>{appointmentTime(item)}</td><td><PatientDetails appointment={item} /></td><td>{item.doctor_name}</td>
      <td>{item.service_name}</td><td>{status}</td><td><AdminDecision item={item} decide={actions.decide} /></td>
    </tr>;
    if (role === 'doctor') return <tr key={item.id}>
      <td>{appointmentTime(item)}</td><td><PatientDetails appointment={item} /></td>
      <td>{item.service_name}</td><td>{item.reason_for_visit}</td><td>{status}</td>
      <td>{pending && <>
        <LinkButton tone="text-green-700" onClick={() => actions.decide(item.id, 'approved')}>Approve</LinkButton>{' '}
        <LinkButton tone="text-red-700" onClick={() => actions.decide(item.id, 'rejected')}>Reject</LinkButton>
      </>}{approved && <>
        <LinkButton tone="text-blue-700" onClick={() => actions.consult(item.id)}>Consult</LinkButton>{' '}
        <LinkButton tone="text-red-700" onClick={() => actions.decide(item.id, 'cancelled')}>Cancel</LinkButton>
      </>}</td>
    </tr>;
    return <tr key={item.id}>
      <td>{appointmentTime(item)}</td><td>{item.doctor_name}</td><td>{item.service_name}</td><td>{status}</td>
      <td>{amount(item.service_fee)}</td>
      <td>{item.payment_status === 'paid' ? <Badge status="paid" />
        : ['rejected', 'cancelled'].includes(item.status) || !(item.service_fee > 0)
        ? <span className="text-sm text-slate-500">Unavailable</span>
        : <>
          <LinkButton onClick={() => actions.pay('mpesa', item.id)}>M-Pesa</LinkButton>{' '}
          <LinkButton tone="text-indigo-700" onClick={() => actions.pay('paystack', item.id)}>Paystack</LinkButton>
        </>}</td>
      <td>{(pending || approved) && <LinkButton tone="text-red-700" onClick={() => {
        if (window.confirm('Cancel this appointment?')) actions.decide(item.id, 'cancelled');
      }}>Cancel</LinkButton>}</td>
    </tr>;
  });
}

function NotificationList({ notifications, markRead }) {
  if (!notifications.length) return <Empty>No notifications yet.</Empty>;
  return <>
    <div className="mb-2 text-right"><button type="button" className="text-sm font-semibold text-sky-700" onClick={() => markRead()}>
      Mark all read
    </button></div>
    {notifications.map((item) => <article key={item.id} className={`border-b border-slate-100 py-3 ${item.is_read ? '' : 'bg-sky-50'}`}>
      <div className="font-semibold text-slate-800">{item.title}</div><p className="text-sm text-slate-600">{item.message}</p>
      {!item.is_read && <button type="button" className="mt-1 text-xs text-sky-700 underline" onClick={() => markRead(item.id)}>Mark read</button>}
    </article>)}
  </>;
}

function Conversation({ messages, userId }) {
  const end = useRef(null);
  useEffect(() => {
    const container = end.current?.parentElement;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages.at(-1)?.id]);
  if (!messages.length) return <Empty>No messages in this conversation yet.</Empty>;
  return <>
    {messages.map((item) => {
      const own = item.sender_id === userId;
      return <article key={item.id} className={`mb-3 flex ${own ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-[85%] rounded-lg px-3 py-2 ${own ? 'bg-sky-600 text-white' : 'bg-white text-slate-800'}`}>
          <p className="whitespace-pre-wrap break-words">{item.message}</p>
          <time className={`mt-1 block text-right text-xs ${own ? 'text-sky-100' : 'text-slate-500'}`}>{item.sent_at}</time>
        </div>
      </article>;
    })}
    <div ref={end} />
  </>;
}

function ContactList({ contacts, selected, select }) {
  if (!contacts.length) return <Empty>No contacts found.</Empty>;
  return contacts.map((item) => <button key={item.id} type="button"
    className={`w-full rounded-lg border px-3 py-2 text-left ${selected === item.id ? 'border-sky-500 bg-sky-50' : 'border-slate-200 bg-white'}`}
    onClick={() => select(item.id)}>
    <span className="font-semibold">{item.full_name}</span>
    <span className="block text-xs capitalize text-slate-500">{item.role}{item.unread_count ? ` · ${item.unread_count} unread` : ''}</span>
  </button>);
}

function AppointmentCards({ appointments, type }) {
  if (!appointments.length) return <Empty>{{
    upcoming: 'No upcoming appointments', recent: 'No recent appointments', today: 'No appointments scheduled for today',
  }[type]}</Empty>;
  return appointments.map((item) => <div key={item.id}
    className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 hover:shadow-md transition">
    {type === 'today' && <p className="font-bold text-teal-600 mr-4">{item.appointment_time?.slice(0, 5)}</p>}
    <div className="flex-1">
      <p className="font-semibold text-slate-900">{type === 'upcoming' ? item.service_name : item.patient_name}</p>
      <p className="text-sm text-slate-600 mt-1">{type === 'today' ? item.service_name : item.doctor_name}</p>
      <p className="text-xs text-slate-500 mt-1">{type === 'today' ? item.reason_for_visit : appointmentTime(item)}</p>
    </div>
    <Badge status={item.status} />
  </div>);
}

function DoctorToday({ appointments }) {
  if (!appointments.length) return <Empty>No appointments today.</Empty>;
  return appointments.map((item) => <article key={item.id} className="bg-white rounded-2xl border border-slate-200 p-6">
    <div className="flex items-start justify-between mb-4">
      <PatientDetails appointment={item} />
      <div className="text-right"><p className="text-2xl font-bold text-teal-600">{item.appointment_time?.slice(0, 5)}</p>
        <Badge status={item.status} /></div>
    </div>
    <div className="border-t border-slate-200 pt-4">
      <p>{item.service_name} · {amount(item.service_fee)}</p>
      <p className="text-sm text-slate-600 mt-2">{item.reason_for_visit}</p>
    </div>
  </article>);
}

export function dashboardContent({ data, user, role, selection, search, userFilter, today, actions }) {
  const { appointments = [], contacts = [], notifications = [], summary = {}, profile, records = [], prescriptions = [],
    payments = [], users = [], services = [], doctors = [], bookingServices = [] } = data;
  const names = user.full_name.split(/\s+/).filter(Boolean);
  const todayAppointments = appointments.filter((item) => item.appointment_date === today)
    .sort((a, b) => (a.appointment_time ?? '').localeCompare(b.appointment_time ?? ''));
  const unread = contacts.reduce((total, item) => total + item.unread_count, 0);
  const patients = [...new Map(appointments.map((item) => [item.patient_id, item])).values()];
  const eligible = appointments.filter((item) => item.status === 'approved');
  const visibleUsers = users.filter((item) => userFilter === 'all' || item.role === userFilter);
  const visibleRecords = records.filter((item) => `${item.patient_name ?? ''} ${item.patient_id}`.toLowerCase().includes(search.records.toLowerCase()));
  const visibleContacts = contacts.filter((item) => item.full_name.toLowerCase().includes(search.messages.toLowerCase()));
  const dateLabel = new Intl.DateTimeFormat('en-KE', { timeZone: 'Africa/Nairobi', dateStyle: 'full' }).format(new Date());
  const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', hourCycle: 'h23' }).format(new Date()));
  const upcoming = appointments.filter((item) => item.status === 'approved' && item.appointment_date >= today).reverse().slice(0, 3);
  const recent = [...appointments].sort((a, b) => b.id - a.id).slice(0, 5);
  const appointmentRows = <AppointmentRows appointments={appointments} role={role} actions={actions} />;
  return {
    ...Object.fromEntries(Object.entries(summary).map(([key, value]) => [`summary:${key}`, key === 'paid_total' ? Number(value).toFixed(2) : value])),
    'summary:messages': unread, 'summary:patients': patients.length,
    'user-name': user.full_name, 'user-first-name': names[0], 'user-last-name': names.at(-1), 'user-title': 'Dr.',
    'user-id': user.id, 'user-initials': names.map((name) => name[0]).join('').slice(0, 2).toUpperCase(),
    'users-count': users.length, 'unread-count': unread,
    specialization: profile?.specialization || 'Physician',
    'greeting-time': hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening',
    'current-date': dateLabel, 'current-date-2': dateLabel,
    'today-count': todayAppointments.length, 'today-count-text': todayAppointments.length,
    notifications: <NotificationList notifications={notifications} markRead={actions.markRead} />,
    'message-contacts': <ContactList contacts={visibleContacts} selected={selection.id} select={actions.selectContact} />,
    'message-thread': <Conversation messages={selection.messages} userId={user.id} />,
    appointments: appointmentRows, 'doctor-appointments': appointmentRows, 'admin-appointments': appointmentRows,
    'upcoming-appointments': <AppointmentCards appointments={upcoming} type="upcoming" />,
    'recent-appointments': <AppointmentCards appointments={recent} type="recent" />,
    'today-schedule': <AppointmentCards appointments={todayAppointments} type="today" />,
    'today-appointments': <DoctorToday appointments={todayAppointments} />,
    'my-patients': patients.length ? patients.map((item) => <article key={item.patient_id} className="bg-white rounded-2xl border p-5">
      <PatientDetails appointment={item} />
    </article>) : <Empty>No assigned patients yet.</Empty>,
    'all-records': visibleRecords.length ? visibleRecords.map((item) => <article key={item.id} className="bg-white rounded-2xl border p-5">
      <p className="font-bold">{item.patient_name} · {item.diagnosis}</p><p className="whitespace-pre-wrap text-sm text-slate-600 mt-2">{item.notes}</p>
      <time className="text-xs text-slate-500">{item.recorded_at}</time>
    </article>) : <Empty>No medical records found.</Empty>,
    'medical-records': records.length ? records.map((item) => <tr key={item.id}><td>{item.recorded_at}</td>
      <td>{item.diagnosis}{item.notes && <p className="text-xs text-slate-500 whitespace-pre-wrap">{item.notes}</p>}</td><td>{item.doctor_name}</td>
    </tr>) : <Empty columns={3}>No medical records yet.</Empty>,
    prescriptions: prescriptions.length ? prescriptions.map((item) => <tr key={item.id}>
      <td>{item.medication}</td><td>{item.dosage}</td><td>{item.instructions}</td>
    </tr>) : <Empty columns={3}>No prescriptions yet.</Empty>,
    payments: payments.length ? payments.map((item) => <tr key={item.id}>
      <td>{item.created_at}</td><td>{item.reference}</td><td>{item.method}</td><td>{amount(item.amount)}</td><td><Badge status={item.status} /></td>
      <td>{item.method === 'paystack' && item.status === 'pending'
        ? <LinkButton onClick={() => actions.verifyPayment(item.reference)}>Verify</LinkButton> : '—'}</td>
    </tr>) : <Empty columns={6}>No payment history yet.</Empty>,
    'admin-users': visibleUsers.length ? visibleUsers.map((item) => <tr key={item.id}>
      <td>{item.full_name}</td><td>{item.email}</td><td>{item.role}</td><td><Badge status={item.status} /></td>
      <td>{item.id !== user.id && <LinkButton onClick={() => actions.manageUser(item)}>
        {item.status === 'active' ? 'Disable' : 'Enable'}
      </LinkButton>}</td>
    </tr>) : <Empty columns={5}>No matching users.</Empty>,
    'admin-services': services.length ? services.map((item) => <tr key={item.id}>
      <td>{item.name}</td><td>{item.description}</td><td>{amount(item.fee)}</td><td><Badge status={item.is_enabled ? 'active' : 'disabled'} /></td>
      <td><LinkButton onClick={() => actions.editService(item)}>Edit</LinkButton></td>
    </tr>) : <Empty columns={5}>No services yet.</Empty>,
    'admin-payments': payments.length ? payments.map((item) => <tr key={item.id}>
      <td>{item.created_at}</td><td>{item.patient_name}</td><td>{item.method}</td><td>{amount(item.amount)}</td>
      <td>{item.reference}</td><td><Badge status={item.status} /></td>
    </tr>) : <Empty columns={6}>No payments yet.</Empty>,
    'appointment-doctor': <><option value="">Choose a doctor</option>{doctors.map((item) =>
      <option key={item.id} value={item.id}>{item.full_name} - {item.specialization}</option>)}</>,
    'appointment-service': <><option value="">Choose a service</option>{bookingServices.map((item) =>
      <option key={item.id} value={item.id}>{item.name} ({amount(item.fee)})</option>)}</>,
    'consultation-appointment-options': <><option value="">Select an approved appointment</option>{eligible.map((item) =>
      <option key={item.id} value={item.id}>{item.patient_name} · {appointmentTime(item)}</option>)}</>,
  };
}
