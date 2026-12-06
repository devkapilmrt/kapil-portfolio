import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '@/config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn, copyText } from '@/lib/utils';

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error' | 'mailto';

const emptyForm: FormValues = { name: '', email: '', subject: '', message: '' };

const socialIcons: Record<string, ReactNode> = {
  github: <Github size={17} />,
  linkedin: <Linkedin size={17} />,
  portfolio: <Globe size={17} />,
};

export function Contact() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const updateValue =
    (field: keyof FormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
      if (status !== 'sending') {
        setStatus('idle');
        setStatusMessage('');
      }
    };

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (data.subject.trim().length < 3) next.subject = 'Add a short subject.';
    if (data.message.trim().length < 10) next.message = 'Tell me a little more — at least 10 characters.';
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${firstField}`)?.focus();
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

    if (endpoint) {
      setStatus('sending');
      setStatusMessage('Sending your message…');

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });

        if (!response.ok) throw new Error('Request failed');

        setStatus('success');
        setStatusMessage('Message sent. Thank you — I will get back to you soon.');
        setValues(emptyForm);
      } catch {
        setStatus('error');
        setStatusMessage(`Something went wrong. Please email me directly at ${personalInfo.email}.`);
      }
      return;
    }

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      '',
      values.message,
      '',
      `— Sent from ${personalInfo.name} portfolio`,
    ].join('\n');

    const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `[Portfolio] ${values.subject}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setStatus('mailto');
    setStatusMessage('Your email app should open with the message ready to send.');
  };

  const handleCopy = async () => {
    const success = await copyText(personalInfo.email);
    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact" aria-label="Contact" className="section-shell relative overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-wide relative">
        <SectionHeading
          eyebrow="07 · Contact"
          title={
            <>
              Have an interesting <span className="text-gradient">project</span> in mind?
            </>
          }
          description="Let's connect and build something amazing together. Whether it's a frontend role, a product idea or a tricky interface — I'd love to hear about it."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Contact details */}
          <Reveal>
            <div className="flex h-full flex-col">
              <Badge dot className="border-emerald-300/15 bg-emerald-400/[0.06] text-positive/90">
                {personalInfo.availability}
              </Badge>

              <p className="mt-6 max-w-md font-display text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-[1.7rem]">
                Currently contributing to {personalInfo.currentProjectShort} at {personalInfo.currentCompany}.
                Open to conversations about frontend engineering and React.js roles.
              </p>

              <div className="mt-8">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">Email</span>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="group inline-flex items-center gap-2 break-all font-display text-lg font-medium text-foreground transition-colors hover:text-accent-soft sm:text-xl"
                  >
                    <Mail size={17} className="shrink-0 text-accent" />
                    {personalInfo.email}
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/[0.04] px-2.5 text-[10px] font-medium text-secondary transition-colors hover:border-violet-300/30 hover:text-foreground"
                    aria-label={copied ? 'Email copied' : 'Copy email address'}
                  >
                    {copied ? <Check size={11} className="text-positive" /> : <Copy size={11} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="mt-7">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">Phone</span>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <a
                    href={personalInfo.phoneHref}
                    className="group inline-flex items-center gap-2 font-display text-lg font-medium text-foreground transition-colors hover:text-accent-soft sm:text-xl"
                  >
                    <Phone size={17} className="shrink-0 text-accent" />
                    {personalInfo.phone}
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </div>
              </div>

              <div className="mt-7 space-y-2">
                {personalInfo.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-foreground/[0.08] bg-foreground/[0.025] px-4 py-3 transition-all duration-300 hover:border-foreground/[0.16] hover:bg-foreground/[0.05]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid h-8 w-8 place-items-center rounded-lg border border-foreground/10 bg-foreground/[0.03] text-secondary transition-colors group-hover:text-accent-soft">
                        {socialIcons[social.id] ?? <Globe size={16} />}
                      </span>
                      <span>
                        <span className="block text-[11.5px] font-medium text-foreground">{social.label}</span>
                        <span className="mt-0.5 block font-mono text-[9px] text-subtle">{social.handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-2 text-[11px] text-muted">
                <MapPin size={12} className="text-accent/70" />
                {personalInfo.location}
                <span className="mx-1 h-3 w-px bg-foreground/10" />
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">IST · UTC+5:30</span>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-3xl border border-foreground/[0.09] bg-foreground/[0.025] p-5 shadow-[0_40px_100px_-50px_rgba(0,0,0,1)] backdrop-blur-xl sm:p-7">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">Send a message</h3>
                  <p className="mt-1 text-[11px] text-muted">Tell me about the role, product or problem.</p>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-foreground/10 bg-foreground/[0.03] text-accent">
                  <Send size={15} />
                </span>
              </div>

              <form className="relative mt-6 space-y-3.5" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <TextField
                    id="contact-name"
                    label="Your name"
                    value={values.name}
                    onChange={updateValue('name')}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <TextField
                    id="contact-email"
                    label="Email address"
                    type="email"
                    value={values.email}
                    onChange={updateValue('email')}
                    error={errors.email}
                    autoComplete="email"
                  />
                </div>

                <TextField
                  id="contact-subject"
                  label="Subject"
                  value={values.subject}
                  onChange={updateValue('subject')}
                  error={errors.subject}
                />

                <TextField
                  id="contact-message"
                  label="Message"
                  value={values.message}
                  onChange={updateValue('message')}
                  error={errors.message}
                  textarea
                />

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[260px] text-[9.5px] leading-relaxed text-subtle">
                    Submitting opens your email app with the message pre-filled. No data is stored on this site.
                  </p>
                  <Button
                    type="submit"
                    size="md"
                    disabled={status === 'sending'}
                    icon={
                      status === 'sending' ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Send size={14} />
                      )
                    }
                    className="w-full sm:w-auto"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </Button>
                </div>

                <AnimatePresence>
                  {status !== 'idle' && status !== 'sending' ? (
                    <motion.div
                      initial={{ opacity: 0, y: -6, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -4, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        role="status"
                        aria-live="polite"
                        className={cn(
                          'mt-1 flex items-start gap-2 rounded-xl border px-3.5 py-3 text-[11px] leading-relaxed',
                          status === 'error'
                            ? 'border-rose-400/20 bg-rose-400/[0.06] text-danger'
                            : 'border-emerald-400/20 bg-emerald-400/[0.06] text-positive',
                        )}
                      >
                        {status === 'error' ? (
                          <AlertCircle size={14} className="mt-px shrink-0" />
                        ) : (
                          <CheckCircle2 size={14} className="mt-px shrink-0" />
                        )}
                        {statusMessage}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  textarea?: boolean;
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  textarea = false,
}: TextFieldProps) {
  const fieldClasses = cn(
    'peer w-full rounded-xl border bg-background/70 px-3.5 pb-2.5 pt-6 text-[13px] text-foreground outline-none transition-all duration-300 placeholder:text-transparent',
    error
      ? 'border-rose-400/35 focus:border-rose-300/60 focus:shadow-[0_0_0_3px_rgba(251,113,133,0.08)]'
      : 'border-foreground/10 hover:border-foreground/20 focus:border-violet-400/60 focus:bg-[#090911] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.09)]',
    textarea && 'min-h-[120px] resize-none',
  );

  const labelClasses =
    'pointer-events-none absolute left-3.5 top-1.5 z-10 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[11px] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1.5 peer-focus:text-[8.5px] peer-focus:uppercase peer-focus:tracking-[0.16em] peer-focus:text-accent';

  return (
    <div>
      <div className="relative">
        {textarea ? (
          <textarea
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            placeholder=" "
            rows={5}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={fieldClasses}
          />
        ) : (
          <input
            id={id}
            name={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder=" "
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={fieldClasses}
          />
        )}
        <label htmlFor={id} className={labelClasses}>
          {label}
        </label>
      </div>
      <AnimatePresence>
        {error ? (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-1 text-[9.5px] text-danger"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
