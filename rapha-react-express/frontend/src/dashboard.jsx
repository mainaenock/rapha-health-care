import { useCallback, useEffect, useRef, useState } from 'react';
import { api, dashboardPath, formData } from './api.js';
import { dashboardContent } from './dashboard-data.jsx';
import { noticeClass } from './public-app.jsx';

const blankService = { id: '', name: '', description: '', fee: '', is_enabled: true };
const dateForBooking = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Nairobi', dateStyle: 'short' });
const withoutClass = (value = '', name) => value.split(/\s+/).filter((token) => token !== name).join(' ');
const profileForm = { patient: 'patient-profile-form', doctor: 'doctor-profile-form' };
const modalToOpen = {
  showBookingModal: 'booking-modal', showRecordModal: 'record-modal',
  showCreateUserModal: 'user-modal', showServiceModal: 'service-modal',
};

function useDashboardData(role) {
  const [user, setUser] = useState(null);
  const [data, setData] = useState({});
  const [profile, setProfile] = useState({});
  const [notice, setNotice] = useState(null);
  const safeError = useCallback((error) => {
    if (error.status === 401) window.location.replace('/login.html');
    else setNotice({ message: error.message });
  }, []);

  const refresh = useCallback(async ({ full = false } = {}) => {
    const general = [
      api('dashboard?action=summary'),
      api('appointments?action=list'),
      api('messages?action=contacts'),
      api('notifications'),
    ];
    if (role === 'patient') {
      general.push(api('dashboard?action=patient-data'));
      if (full) general.push(api('appointments?action=options').then(({ doctors, services }) => ({ doctors, bookingServices: services })));
    } else if (role === 'doctor') {
      general.push(api('dashboard?action=doctor-data'));
    } else if (full) {
      general.push(api('dashboard?action=admin-users'), api('dashboard?action=admin-services'), api('dashboard?action=admin-payments'));
    }
    const results = await Promise.allSettled(general);
    setData((previous) => Object.assign({}, previous, ...results.filter(({ status }) => status === 'fulfilled')
      .map(({ value: { success, ...value } }) => value)));
    const failure = results.find(({ status }) => status === 'rejected');
    if (failure) safeError(failure.reason);
  }, [role, safeError]);

  useEffect(() => {
    let active = true;
    api('auth?action=me').then(async ({ user: loggedIn }) => {
      if (!active) return;
      if (loggedIn.role !== role) {
        window.location.replace(dashboardPath(loggedIn.role));
        return;
      }
      setUser(loggedIn);
      if (role !== 'admin') {
        api('dashboard?action=profile').then(({ profile: details }) => {
          if (!active) return;
          setProfile({ ...details, full_name: loggedIn.full_name, phone: loggedIn.phone ?? '' });
          setData((previous) => ({ ...previous, profile: details }));
        }).catch(safeError);
      }
      await refresh({ full: true });
    }).catch(safeError);
    return () => { active = false; };
  }, [role, refresh, safeError]);

  useEffect(() => {
    if (!user) return undefined;
    const timer = window.setInterval(refresh, 30_000);
    return () => window.clearInterval(timer);
  }, [user, refresh]);

  return { user, setUser, data, setData, profile, setProfile, notice, setNotice, safeError, refresh };
}

export function Dashboard({ page, role }) {
  const { user, setUser, data, setData, profile, setProfile, notice, setNotice, safeError, refresh } = useDashboardData(role);
  const [section, setSection] = useState('overview');
  const [mobile, setMobile] = useState(false);
  const [modal, setModal] = useState(null);
  const [service, setService] = useState(blankService);
  const [accountRole, setAccountRole] = useState('doctor');
  const [consultationId, setConsultationId] = useState('');
  const [userFilter, setUserFilter] = useState('all');
  const [search, setSearch] = useState({ messages: '', records: '' });
  const [contactId, setContactId] = useState(null);
  const [thread, setThread] = useState({ id: null, messages: [] });
  const busyForms = useRef(new Set());
  const checkedReturn = useRef(false);
  const today = dateForBooking.format(new Date());
  const contacts = data.contacts ?? [];
  const selected = contacts.some((item) => item.id === contactId) ? contactId : contacts[0]?.id ?? null;
  const selection = { id: selected, messages: thread.id === selected ? thread.messages : [] };

  useEffect(() => {
    if (!modal) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const escape = (event) => { if (event.key === 'Escape') setModal(null); };
    window.addEventListener('keydown', escape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', escape);
    };
  }, [modal]);

  useEffect(() => {
    if (!selected || section !== 'messages') return undefined;
    let current = true;
    async function load() {
      try {
        const result = await api(`messages?action=thread&user_id=${selected}`);
        if (!current) return;
        setThread({ id: selected, messages: result.messages });
        setData((previous) => ({ ...previous, contacts: (previous.contacts ?? []).map((item) => item.id === selected
          ? { ...item, unread_count: 0 } : item) }));
      } catch (error) {
        if (current) safeError(error);
      }
    }
    load();
    const timer = window.setInterval(load, 30_000);
    return () => { current = false; window.clearInterval(timer); };
  }, [selected, section, safeError, setData]);

  const verifyPayment = useCallback(async (reference) => {
    try {
      const result = await api('paystack?action=verify', { reference });
      setNotice({ success: true, message: result.message });
      await refresh();
    } catch (error) { safeError(error); }
  }, [refresh, safeError, setNotice]);

  useEffect(() => {
    if (!user || role !== 'patient' || checkedReturn.current) return;
    checkedReturn.current = true;
    const url = new URL(window.location.href);
    const reference = url.searchParams.get('reference') || url.searchParams.get('trxref');
    if (reference) {
      url.searchParams.delete('reference');
      url.searchParams.delete('trxref');
      window.history.replaceState(null, '', url);
      setSection('payments');
      verifyPayment(reference);
    }
  }, [user, role, verifyPayment]);

  if (!user) return <main className="p-8" role="status">{notice?.message || 'Loading your dashboard…'}</main>;

  function navigate(name) {
    setSection(name);
    setMobile(false);
  }

  function openModal(name) {
    setNotice(null);
    setModal(name);
  }

  async function mutate(path, fields, options = {}) {
    setNotice(null);
    try {
      const result = await api(path, fields);
      if (result.message) setNotice({ success: true, message: result.message });
      await options.onSuccess?.(result);
      if (options.refresh !== false) await refresh({ full: options.full });
      return result;
    } catch (error) {
      safeError(error);
      return null;
    }
  }

  const actions = {
    decide: (id, status) => mutate('appointments?action=decision', { appointment_id: id, status }),
    consult: (id) => { setConsultationId(String(id)); openModal('record-modal'); },
    markRead: (id) => mutate('notifications?action=read', id ? { id } : {}),
    manageUser: (item) => mutate('dashboard?action=manage-user', {
      id: item.id, status: item.status === 'active' ? 'disabled' : 'active',
    }, { full: true }),
    editService: (item) => { setService({ ...item, is_enabled: Boolean(item.is_enabled) }); openModal('service-modal'); },
    selectContact: setContactId,
    verifyPayment,
    pay: (method, appointmentId) => {
      if (method === 'paystack') {
        return mutate('paystack?action=initialize', { appointment_id: appointmentId }, {
          refresh: false, onSuccess: ({ authorization_url }) => window.location.assign(authorization_url),
        });
      }
      const phone = window.prompt('Enter M-Pesa phone number:', user.phone || '2547XXXXXXXX');
      return phone && mutate('mpesa', { appointment_id: appointmentId, phone });
    },
  };

  async function submit(event, formId) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = formData(form);
    if (busyForms.current.has(formId)) return;
    busyForms.current.add(formId);
    const submitter = event.nativeEvent.submitter;
    if (submitter) submitter.disabled = true;
    try {
      if (formId === profileForm[role]) {
        await mutate('auth?action=profile', fields, {
          refresh: false, onSuccess: ({ user: updated }) => {
            setUser(updated);
            setData((previous) => ({ ...previous, profile: fields }));
          },
        });
      } else if (formId === 'message-form' && selected) {
        await mutate('messages?action=send', { ...fields, recipient_id: selected }, {
          onSuccess: async () => {
            form.reset();
            const result = await api(`messages?action=thread&user_id=${selected}`);
            setThread({ id: selected, messages: result.messages });
          },
        });
      } else if (formId === 'appointment-form') {
        await mutate('appointments?action=book', fields, { onSuccess: () => { form.reset(); setModal(null); } });
      } else if (formId === 'medical-record-form') {
        await mutate('appointments?action=consultation', {
          appointment_id: consultationId, diagnosis: fields.diagnosis, notes: fields.notes, medication: fields.prescription,
        }, { onSuccess: () => { form.reset(); setModal(null); setConsultationId(''); } });
      } else if (formId === 'create-doctor-form') {
        await mutate('dashboard?action=create-user', fields, {
          full: true, onSuccess: () => { form.reset(); setModal(null); setAccountRole('doctor'); },
        });
      } else if (formId === 'service-form') {
        await mutate('dashboard?action=save-service', { ...fields, is_enabled: service.is_enabled }, {
          full: true, onSuccess: () => { setModal(null); setService(blankService); },
        });
      }
    } finally {
      busyForms.current.delete(formId);
      if (submitter) submitter.disabled = false;
    }
  }

  function click(key) {
    return (event) => {
      event.preventDefault();
      if (key.startsWith('nav:')) navigate(key.split(':')[1]);
      else if (key.startsWith('close')) setModal(null);
      else if (modalToOpen[key]) {
        if (key === 'showServiceModal') setService(blankService);
        if (key === 'showRecordModal') setConsultationId('');
        if (key === 'showCreateUserModal') setAccountRole('doctor');
        openModal(modalToOpen[key]);
        if (key === 'showBookingModal') refresh({ full: true });
      }
    };
  }

  const content = dashboardContent({ data, user, role, selection, search, userFilter, today, actions });
  content[`${role}-message`] = notice?.message;

  function props(key, className = '') {
    const base = { className };
    const [kind, target, field] = key.split(':');
    if (kind === 'nav') return {
      className: `${withoutClass(className, 'active')}${section === target ? ' active' : ''}`,
      onClick: click(key), 'aria-current': section === target ? 'page' : undefined,
    };
    if (kind === 'section') return { className: `${withoutClass(className, 'hidden')}${section === target ? '' : ' hidden'}` };
    if (kind === 'modal') return {
      className: `${withoutClass(className, 'hidden')}${modal === target ? '' : ' hidden'}`,
      role: 'dialog', 'aria-modal': modal === target || undefined,
      onClick: (event) => { if (event.target === event.currentTarget) setModal(null); },
    };
    if (key === 'notice') return { className: noticeClass(notice, className), role: 'status' };
    if (key === 'sidebar') return { className: `${className}${mobile ? ' open' : ''}` };
    if (key === 'sidebar-overlay') return {
      className: `${withoutClass(className, 'hidden')}${mobile ? '' : ' hidden'}`,
      onClick: () => setMobile(false),
    };
    if (key === 'mobile-menu-btn') return { ...base, onClick: () => setMobile(true), 'aria-expanded': mobile };
    if (key === 'logout') return { ...base, onClick: async (event) => {
      event.preventDefault();
      try { await api('logout', {}); window.location.replace('/login.html'); }
      catch (error) { safeError(error); }
    } };
    if (kind === 'search') return {
      ...base, value: search[target], onChange: (event) => setSearch({ ...search, [target]: event.target.value }),
    };
    if (kind === 'filter-users') {
      const colors = ['active', 'bg-indigo-100', 'text-indigo-700', 'bg-slate-100', 'text-slate-700'];
      return {
        className: `${colors.reduce(withoutClass, className)} ${userFilter === target ? 'active bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'}`,
        onClick: () => setUserFilter(target), 'aria-pressed': userFilter === target,
      };
    }
    if (kind === 'form') {
      if (target === 'facility-settings') return { ...base, onSubmit: (event) => event.preventDefault() };
      return { ...base, onSubmit: (event) => submit(event, target) };
    }
    if (target === profileForm[role] && field) return {
      ...base, value: profile[field] ?? '', onChange: (event) => setProfile({ ...profile, [field]: event.target.value }),
    };
    if (target === 'service-form' && field) return {
      ...base, ...(field === 'is_enabled' ? { checked: service.is_enabled } : { value: service[field] ?? '' }),
      onChange: (event) => setService({ ...service, [field]: field === 'is_enabled' ? event.target.checked : event.target.value }),
    };
    if (key === 'field:appointment-form:appointment_date') return { ...base, min: today };
    if (key === 'field:message-form:recipient_id') return { ...base, value: selected ?? '' };
    if (key === 'field:medical-record-form:patient_id') return {
      ...base, value: consultationId, onChange: (event) => setConsultationId(event.target.value),
    };
    if (key === 'field:create-doctor-form:role') return { ...base, value: accountRole, onChange: (event) => setAccountRole(event.target.value) };
    if (key === 'field:create-doctor-form:password') return { ...base, required: true, minLength: 8 };
    if (key === 'field:create-doctor-form:license_number') return { ...base, required: accountRole === 'doctor' };
    if (key === 'doctor-fields') return { className: `${className}${accountRole === 'doctor' ? '' : ' hidden'}` };
    return base;
  }

  return <page.Component ui={{ content, props, click }} />;
}
