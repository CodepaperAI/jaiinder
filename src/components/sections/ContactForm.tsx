'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { serviceOptions } from '@/data/services';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const initial: FormState = { name: '', email: '', phone: '', service: '', message: '' };

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email.';
  else if (!emailRe.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (values.phone && !/^[\d+()\-.\s]{7,}$/.test(values.phone))
    errors.phone = 'Please enter a valid phone number.';
  if (!values.message.trim() || values.message.trim().length < 10)
    errors.message = 'Please tell us a little more (at least 10 characters).';
  return errors;
}

const fieldBase =
  'w-full rounded border bg-bone px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30';

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const update =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = { ...values, [key]: e.target.value };
      setValues(next);
      if (touched[key]) setErrors(validate(next));
    };

  const blur = (key: keyof FormState) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, service: true, message: true });
    if (Object.keys(found).length > 0) return;

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setValues(initial);
      setTouched({});
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-start gap-4 rounded border border-hairline bg-greige px-6 py-12 sm:px-10"
        role="status"
      >
        <CheckCircle2 className="h-9 w-9 text-accent" strokeWidth={1.5} aria-hidden />
        <h3 className="font-display text-2xl font-medium tracking-tight text-ink">Message sent.</h3>
        <p className="max-w-md leading-relaxed text-muted">
          Thank you for reaching out. A SmartAura specialist will get back to you within one business
          day to schedule your free consultation.
        </p>
        <Button variant="outline" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={touched.name ? errors.name : undefined}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            onBlur={blur('name')}
            aria-invalid={!!(touched.name && errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            placeholder="Jane Doe"
            className={cn(fieldBase, touched.name && errors.name ? 'border-red-500' : 'border-hairline')}
          />
        </Field>

        <Field id="email" label="Email" error={touched.email ? errors.email : undefined}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            onBlur={blur('email')}
            aria-invalid={!!(touched.email && errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="jane@email.com"
            className={cn(fieldBase, touched.email && errors.email ? 'border-red-500' : 'border-hairline')}
          />
        </Field>

        <Field id="phone" label="Phone" optional error={touched.phone ? errors.phone : undefined}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update('phone')}
            onBlur={blur('phone')}
            aria-invalid={!!(touched.phone && errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            placeholder="+1 (647) 000-0000"
            className={cn(fieldBase, touched.phone && errors.phone ? 'border-red-500' : 'border-hairline')}
          />
        </Field>

        <Field id="service" label="Service of interest" optional>
          <select
            id="service"
            value={values.service}
            onChange={update('service')}
            className={cn(fieldBase, 'border-hairline appearance-none')}
          >
            <option value="">Select a service…</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="Message" error={touched.message ? errors.message : undefined}>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={update('message')}
          onBlur={blur('message')}
          aria-invalid={!!(touched.message && errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder="Tell us about your home and what you'd like to achieve…"
          className={cn(
            fieldBase,
            'resize-none',
            touched.message && errors.message ? 'border-red-500' : 'border-hairline',
          )}
        />
      </Field>

      <AnimatePresence>
        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded border border-red-500/40 bg-red-500/5 px-4 py-3 text-sm text-red-600"
            role="alert"
          >
            Something went wrong sending your message. Please try again or email us directly.
          </motion.p>
        )}
      </AnimatePresence>

      <Button type="submit" size="lg" disabled={status === 'submitting'} className="w-full sm:w-auto">
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <Send className="h-4 w-4" aria-hidden />
          </>
        )}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  children,
  error,
  optional,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  error?: string;
  optional?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {optional && <span className="ml-1 text-xs font-normal text-muted">(optional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-red-600"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
