import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMail, HiPhone, HiCheckCircle, HiExclamationCircle } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { contactInfo } from '../../data/site';
import { sanitizeText, validateContactForm } from '../../utils/helpers';
import { SectionHeading, SectionWrapper } from '../ui/SectionHeading';
import AnimatedCard from '../ui/AnimatedCard';
import Button from '../ui/Button';

const INPUT_CLASS =
  'w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 transition-colors text-base sm:text-sm text-text placeholder:text-text/40';

const SUBMIT_COOLDOWN_MS = 30000;

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', botcheck: '' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const lastSubmitAtRef = useRef(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check: ignore automated bot submissions silently
    if (form.botcheck) {
      setForm({ name: '', phone: '', email: '', message: '', botcheck: '' });
      setSubmitted(true);
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAtRef.current < SUBMIT_COOLDOWN_MS) {
      setSubmitError('Please wait a few seconds before sending another message.');
      return;
    }

    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitError('');
    setSubmitted(false);
    setSending(true);

    const trimmedName = sanitizeText(form.name);
    const trimmedPhone = sanitizeText(form.phone);
    const trimmedEmail = sanitizeText(form.email);
    const trimmedMessage = sanitizeText(form.message);
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      if (web3FormsKey) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: web3FormsKey,
            botcheck: false,
            name: trimmedName,
            phone: trimmedPhone,
            email: trimmedEmail,
            replyto: trimmedEmail,
            subject: `New Portfolio Inquiry from ${trimmedName}`,
            message: `Mobile: ${trimmedPhone}\n\n${trimmedMessage}`,
          }),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to send message right now.');
        }
      } else {
        const response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(contactInfo.email)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            signal: controller.signal,
            body: JSON.stringify({
              name: trimmedName,
              phone: trimmedPhone,
              email: trimmedEmail,
              _replyto: trimmedEmail,
              _subject: `New Portfolio Inquiry from ${trimmedName}`,
              message: `Mobile: ${trimmedPhone}\n\n${trimmedMessage}`,
              _template: 'table',
            }),
          }
        );

        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || 'Email relay service temporarily unavailable.');
        }
      }

      lastSubmitAtRef.current = Date.now();
      setForm({ name: '', phone: '', email: '', message: '', botcheck: '' });
      setSubmitted(true);
    } catch {
      setSubmitError(
        `Email service could not deliver right now. Send directly via your email app or email ${contactInfo.email}.`
      );
    } finally {
      clearTimeout(timeoutId);
      setSending(false);
    }
  };

  const resetForm = () => {
    setForm({ name: '', phone: '', email: '', message: '', botcheck: '' });
    setErrors({});
    setSubmitted(false);
    setSubmitError('');
  };

  const mailtoHref = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${sanitizeText(form.name) || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${sanitizeText(form.name)}\nMobile: ${sanitizeText(form.phone)}\nEmail: ${sanitizeText(form.email)}\n\n${sanitizeText(form.message)}`
  )}`;

  return (
    <SectionWrapper
      id="contact"
      className="bg-white/[0.02] backdrop-blur-md border-y border-white/[0.06]"
    >
      <SectionHeading
        title="Contact Me"
        subtitle="Open to internships, freelance work, and collaboration. Send a message below."
      />

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
        <AnimatedCard>
          <form onSubmit={handleSubmit} className="glass-card p-5 sm:p-6 md:p-8 space-y-5" noValidate>
            {/* Hidden spam honeypot field */}
            <input
              type="text"
              name="botcheck"
              value={form.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                maxLength={80}
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={INPUT_CLASS}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">
                  Mobile Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  maxLength={20}
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  className={INPUT_CLASS}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  maxLength={120}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={2000}
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className={`${INPUT_CLASS} resize-none`}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button type="submit" variant="primary" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message'}
              </Button>
              <Button type="button" variant="secondary" onClick={resetForm} disabled={sending}>
                Reset
              </Button>
            </div>

            <AnimatePresence>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 text-emerald-400 text-sm"
                  role="status"
                >
                  <HiCheckCircle size={18} className="shrink-0" aria-hidden="true" />
                  <span>Message sent directly to my inbox! I&apos;ll get back to you soon.</span>
                </motion.p>
              )}
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-3 rounded-lg bg-red-500/10 text-red-400 text-sm space-y-2"
                  role="alert"
                >
                  <p className="flex items-center gap-2">
                    <HiExclamationCircle size={18} className="shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-primary text-slate-950 text-xs font-semibold hover:bg-accent transition-colors"
                  >
                    <HiMail size={14} aria-hidden="true" />
                    Send via Email App
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </AnimatedCard>

        <AnimatedCard delay={0.12}>
          <div className="glass-card p-5 sm:p-6 md:p-8 h-full">
            <h3 className="text-xl font-bold mb-6">Get In Touch</h3>
            <p className="text-text/60 mb-8 leading-relaxed">
              Reach out through any of the channels below. I typically respond within 24–48 hours.
            </p>

            <div className="space-y-4">
              <a
                href={`tel:+880${contactInfo.phone}`}
                className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-primary/5 transition-colors group"
              >
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                  <HiPhone className="text-primary" size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-text/50 text-xs">Phone</p>
                  <p className="font-medium">{contactInfo.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-primary/5 transition-colors group"
              >
                <div className="p-3 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors shrink-0">
                  <HiMail className="text-secondary" size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-text/50 text-xs">Email</p>
                  <p className="font-medium text-sm break-all">{contactInfo.email}</p>
                </div>
              </a>

              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-primary/5 transition-colors group"
              >
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                  <FaWhatsapp className="text-primary" size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-text/50 text-xs">WhatsApp (Direct Chat)</p>
                  <p className="font-medium">{contactInfo.whatsapp}</p>
                </div>
              </a>

              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-primary/5 transition-colors group"
              >
                <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors shrink-0">
                  <FaGithub className="text-accent" size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-text/50 text-xs">GitHub</p>
                  <p className="font-medium text-sm">@istewakhassantewak</p>
                </div>
              </a>

              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-primary/5 transition-colors group"
              >
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                  <FaLinkedin className="text-primary" size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-text/50 text-xs">LinkedIn</p>
                  <p className="font-medium text-sm">Istewak Hassan Tewak</p>
                </div>
              </a>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </SectionWrapper>
  );
}
