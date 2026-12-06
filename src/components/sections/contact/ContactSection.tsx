import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Github,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '@/config/personal.config';
import { contactPageContent } from '@/config/content.config';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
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
  github: <Github size={15} />,
  linkedin: <Linkedin size={15} />,
  portfolio: <Globe size={15} />,
};

export function ContactSection() {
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
    if (data.message.trim().length < 10) {
      next.message = 'Tell me a little more — at least 10 characters.';
    }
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
    <Section id="contact" label="Contact" className="border-t border-line/10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel index="01" label="Contact details" />
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-5 max-w-[38ch] font-display text-[clamp(1.35rem,2.4vw,1.8rem)] font-medium leading-[1.25] tracking-[-0.03em] text-foreground">
                {contactPageContent.intro}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <dl className="mt-8 border-t border-line/15">
                <div className="border-b border-line/10 py-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                    {contactPageContent.emailLabel}
                  </dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="group inline-flex items-center gap-2 break-all text-[14px] font-medium text-foreground transition-colors hover:text-accent"
                    >
                      <Mail size={14} className="shrink-0 text-accent" />
                      {personalInfo.email}
                      <ArrowUpRight
                        size={12}
                        className="shrink-0 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      className="inline-flex h-7 items-center gap-1.5 border border-line/12 px-2 text-[9px] font-medium text-muted transition-colors hover:border-line/25 hover:text-foreground"
                    >
                      {copied ? <Check size={10} className="text-success" /> : <Copy size={10} />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </dd>
                </div>

                <div className="border-b border-line/10 py-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                    {contactPageContent.phoneLabel}
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={personalInfo.phoneHref}
                      className="group inline-flex items-center gap-2 text-[14px] font-medium text-foreground transition-colors hover:text-accent"
                    >
                      <Phone size={14} className="shrink-0 text-accent" />
                      {personalInfo.phone}
                      <ArrowUpRight
                        size={12}
                        className="shrink-0 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </a>
                  </dd>
                </div>

                <div className="border-b border-line/10 py-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                    Location
                  </dt>
                  <dd className="mt-2 flex items-center gap-2 text-[13px] text-secondary">
                    <MapPin size={14} className="text-accent" />
                    {personalInfo.location} · IST · UTC+5:30
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                {contactPageContent.socialsLabel}
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {personalInfo.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 border border-line/12 px-4 py-3 transition-colors duration-300 hover:border-line/25 hover:bg-foreground/[0.02]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-muted transition-colors group-hover:text-accent">
                        {socialIcons[social.id] ?? <Globe size={15} />}
                      </span>
                      <span>
                        <span className="block text-[11.5px] font-medium text-foreground">
                          {social.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-[9px] text-subtle">
                          {social.handle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <a
                href={personalInfo.resumeUrl}
                download
                className="group mt-6 inline-flex items-center gap-2 text-[11px] font-medium text-muted transition-colors hover:text-foreground"
              >
                <FileDown size={13} />
                Download resume
                <ArrowUpRight
                  size={11}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="border border-line/12 bg-surface/35 p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-line/10 pb-5">
                <div>
                  <h2 className="font-display text-lg font-medium tracking-[-0.02em] text-foreground">
                    {contactPageContent.formTitle}
                  </h2>
                  <p className="mt-1 text-[11px] text-muted">{contactPageContent.formDescription}</p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center border border-line/12 text-accent">
                  <Send size={14} />
                </span>
              </div>

              <form className="mt-5 space-y-3.5" onSubmit={handleSubmit} noValidate>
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
                  <p className="max-w-[280px] text-[9.5px] leading-relaxed text-subtle">
                    {contactPageContent.formNote}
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
                    className="w-full shrink-0 sm:w-auto"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </Button>
                </div>

                <div aria-live="polite">
                  <AnimatePresence>
                    {status !== 'idle' && status !== 'sending' ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className={cn(
                            'mt-1 flex items-start gap-2 border px-3.5 py-3 text-[11px] leading-relaxed',
                            status === 'error'
                              ? 'border-danger/25 bg-danger/[0.04] text-danger'
                              : 'border-success/25 bg-success/[0.04] text-success',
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
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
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
    'peer w-full border bg-background px-3.5 pb-2.5 pt-6 text-[13px] text-foreground outline-none transition-colors duration-300 placeholder:text-transparent',
    error
      ? 'border-danger/40 focus:border-danger/70'
      : 'border-line/12 hover:border-line/25 focus:border-accent/60',
    textarea && 'min-h-[120px] resize-none',
  );

  const labelClasses =
    'pointer-events-none absolute left-3.5 top-1.5 z-10 font-mono text-[8px] uppercase tracking-[0.16em] text-subtle transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[11px] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1.5 peer-focus:text-[8px] peer-focus:uppercase peer-focus:tracking-[0.16em] peer-focus:text-accent';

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
