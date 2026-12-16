import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { projects } from '@meda/shared';
import { sendEnquiry } from '../api.js';

const blank = { name: '', email: '', phone: '', project: '', message: '', consent: false };

export default function EnquiryForm({ defaultProject = '', defaultMessage = '', subject = 'general', compact = false, dark = false }) {
  const initial = { ...blank, project: defaultProject, message: defaultMessage };
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: 'sending', message: '' });
    try {
      const res = await sendEnquiry({ ...form, subject });
      setStatus({ state: 'sent', message: res.message });
      setForm(initial);
    } catch (err) {
      setErrors(err.fields || {});
      setStatus({ state: 'error', message: err.message });
    }
  }

  if (status.state === 'sent') {
    return (
      <div className="form-success">
        <span className="form-success__icon">
          <Check size={28} strokeWidth={1.5} />
        </span>
        <h3>Thank you</h3>
        <p>{status.message}</p>
        <button type="button" className="link-arrow" onClick={() => setStatus({ state: 'idle', message: '' })}>
          Send another enquiry <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  const field = (k, label, props = {}) => (
    <label className={`field ${errors[k] ? 'field--error' : ''}`}>
      <input value={form[k]} onChange={set(k)} placeholder=" " {...props} />
      <span>{label}</span>
      {errors[k] && <small>{errors[k]}</small>}
    </label>
  );

  return (
    <form className={`form ${compact ? 'form--compact' : ''} ${dark ? 'form--dark' : ''}`} onSubmit={onSubmit} noValidate>
      {field('name', 'Full Name', { autoComplete: 'name' })}
      <div className="form__row">
        {field('email', 'Email Address', { type: 'email', autoComplete: 'email' })}
        {field('phone', 'Phone Number', { type: 'tel', autoComplete: 'tel' })}
      </div>
      <label className="field field--select">
        <select value={form.project} onChange={set('project')}>
          <option value="">General enquiry</option>
          {projects.map((p) => (
            <option key={p.slug} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
        <span>Interested In</span>
      </label>
      <label className="field">
        <textarea rows={compact ? 2 : 3} value={form.message} onChange={set('message')} placeholder=" " />
        <span>Message (optional)</span>
      </label>
      <label className={`check ${errors.consent ? 'field--error' : ''}`}>
        <input type="checkbox" checked={form.consent} onChange={set('consent')} />
        <span>
          I agree to be contacted by Meda Constructions via call, SMS, WhatsApp or email, overriding my DND registration.
        </span>
      </label>
      {status.state === 'error' && <p className="form__error">{status.message}</p>}
      <button className="btn btn--gold btn--block" disabled={status.state === 'sending'}>
        <span>{status.state === 'sending' ? 'Sending…' : 'Submit Enquiry'}</span>
        <ArrowRight size={18} strokeWidth={1.5} />
      </button>
    </form>
  );
}
