import { useState } from 'react';
import { api, dashboardPath, formData } from './api.js';

export const noticeClass = (notice, base = '') => notice
  ? `${base.replace(/\bhidden\b/g, '')} notice ${notice.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`
  : `${base} hidden`;

function passwordStrength(value) {
  if (value.length < 8) return ['', 'Use at least 8 characters with a mix of letters and numbers.', 'text-slate-500'];
  const score = 1 + Number(/[a-z]/.test(value) && /[A-Z]/.test(value)) + Number(/\d/.test(value)) + Number(/[^a-z0-9]/i.test(value));
  if (score <= 2) return ['strength-weak', 'Weak password. Add uppercase, numbers, or symbols.', 'text-red-600 font-medium'];
  if (score === 3) return ['strength-medium', 'Good password. Add a symbol for better security.', 'text-orange-600 font-medium'];
  return ['strength-strong', 'Strong password! ✓', 'text-green-600 font-medium'];
}

export function PublicApplication({ page }) {
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [password, setPassword] = useState('');
  const [strength, strengthMessage, strengthColor] = passwordStrength(password);

  async function submit(event, path) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setNotice(null);
    setBusy(true);
    try {
      const result = await api(path, formData(form));
      if (result.user) {
        window.location.assign(dashboardPath(result.user.role));
        return;
      }
      form.reset();
      setNotice({ message: result.message, success: true });
    } catch (error) {
      setNotice({ message: error.message });
    } finally {
      setBusy(false);
    }
  }

  const content = {
    'auth-message': notice?.message,
    'contact-message': notice?.message,
    'strength-text': strengthMessage,
  };

  function props(key, className) {
    const base = className ? { className } : {};
    const selected = key.split(':')[1];
    if (key === 'notice') return { className: noticeClass(notice, className), role: 'status' };
    if (key === 'menu') return { className: menuOpen ? className.replace(/\bhidden\b/g, '') : className };
    if (key === 'menu-button') return { ...base, onClick: () => setMenuOpen(!menuOpen), 'aria-expanded': menuOpen };
    if (key.startsWith('doctor-tab:')) return {
      className: `${className.replace(/\bactive\b/g, '')}${filter === selected ? ' active' : ''}`,
      onClick: () => setFilter(selected), 'aria-pressed': filter === selected,
    };
    if (key.startsWith('doctor-card:')) return {
      ...base, style: filter === 'all' || filter === selected ? undefined : { display: 'none' },
    };
    if (key === 'strength-bar') return { className: `strength-bar ${strength}`, style: strength ? undefined : { width: 0 } };
    if (key === 'strength-text') return { className: `mt-1.5 text-xs ${strengthColor}` };
    if (key === 'field:register-form:password') return {
      ...base, value: password, onChange: (event) => setPassword(event.target.value),
    };
    const handlers = { 'login-form': 'auth?action=login', 'register-form': 'auth?action=register', 'contact-form': 'contact' };
    if (key.startsWith('form:') && handlers[selected]) {
      return { ...base, onSubmit: (event) => submit(event, handlers[selected]), 'aria-busy': busy };
    }
    return base;
  }

  return <page.Component ui={{ content, props }} />;
}
