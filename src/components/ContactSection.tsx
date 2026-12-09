import { type FormEvent, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
} from 'lucide-react';
import { BOARD_PHONES, SITE_INFO } from '../data/siteInfo';
import { useChallenge } from '../hooks/useChallenge';
import { useI18n } from '../i18n/context';

export function ContactSection() {
  const { lang, t } = useI18n();
  const { contact } = t;
  const { form } = contact;
  const { challenge, refresh: refreshChallenge } = useChallenge();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<string>(form.subjectOptions[0].value);
  const [message, setMessage] = useState('');
  const [hpFieldCheck, setHpFieldCheck] = useState('');
  const [challengeAnswer, setChallengeAnswer] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<{ referenceCode: string } | null>(null);

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = form.errors.INVALID_NAME;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = form.errors.INVALID_EMAIL;
    }
    const cleanPhone = phone.replace(/[\s\-().]/g, '');
    if (!/^\+?\d{10,15}$/.test(cleanPhone)) {
      errors.phone = form.errors.INVALID_PHONE;
    }
    if (!subject.trim()) {
      errors.subject = form.errors.INVALID_SUBJECT;
    }
    if (message.trim().length < 10) {
      errors.message = form.errors.INVALID_MESSAGE;
    }
    if (!challengeAnswer.trim()) {
      errors.challenge = form.errors.INVALID_CHALLENGE;
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const payload = JSON.stringify({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: subject.trim(),
        message: message.trim(),
        hp_field_check: hpFieldCheck,
        challengeToken: challenge.token,
        challengeAnswer: challengeAnswer.trim(),
        language: lang,
      });

      let res!: Response;
      let rawBody = '';
      for (let attempt = 0; attempt < 3; attempt++) {
        res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
        });
        rawBody = await res.text();
        if (/Starting Server/i.test(rawBody) && attempt < 2) {
          await new Promise((r) => setTimeout(r, 2000));
          continue;
        }
        break;
      }

      let data: {
        ok?: boolean;
        referenceCode?: string;
        code?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      } = {};
      try {
        data = JSON.parse(rawBody);
      } catch {
        setErrorMsg(form.errors.UNEXPECTED_HTTP.replace('{status}', String(res.status)));
        return;
      }

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          const mapped: Record<string, string> = {};
          for (const [k, errCode] of Object.entries(data.fieldErrors)) {
            const entry = form.errors[errCode as keyof typeof form.errors];
            mapped[k] = entry || form.errors.GENERIC;
          }
          setFieldErrors(mapped);
        }
        if (data.code === 'INVALID_CHALLENGE') {
          setErrorMsg(form.errors.INVALID_CHALLENGE);
          setChallengeAnswer('');
          void refreshChallenge();
        } else if (data.code === 'RATE_LIMITED') {
          setErrorMsg(form.errors.RATE_LIMITED);
        } else if (!data.fieldErrors) {
          setErrorMsg(data.message || form.errors.GENERIC);
        }
        return;
      }

      setReceipt({ referenceCode: data.referenceCode || '' });
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setChallengeAnswer('');
      setFieldErrors({});
      void refreshChallenge();
    } catch {
      setErrorMsg(form.errors.GENERIC);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#D97706]">
            {contact.kicker}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#6D1D24] text-balance">
            {contact.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Management Board, Contact Info, WhatsApp & Location Map */}
          <div className="lg:col-span-6 space-y-6">
            {/* Management Board Table */}
            <div className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-6">
              <h3 className="font-display text-xl font-bold text-[#6D1D24] mb-4">
                {contact.boardTitle}
              </h3>
              <dl className="divide-y divide-[#D4AF37]/30">
                {contact.board.map((person, idx) => {
                  const phones = BOARD_PHONES[idx] ?? [];
                  return (
                    <div
                      key={idx}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                    >
                      <div>
                        <dt className="font-semibold text-[#6D1D24] text-sm sm:text-base">
                          {person.name}
                        </dt>
                        <dd className="text-xs text-[#35251D]/75">{person.role}</dd>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        {phones.map((ph, pIdx) => (
                          <span key={ph.tel} className="inline-flex items-center">
                            {pIdx > 0 && <span className="text-[#35251D]/50 mr-2">/</span>}
                            <a
                              href={`tel:${ph.tel}`}
                              className="text-sm font-semibold text-[#D97706] hover:text-[#B45309] tabular-nums whitespace-nowrap"
                            >
                              {ph.display}
                            </a>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Address, Phone (9075603718 Primary, 9420576080 Alternative), Email, WhatsApp */}
            <div className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-[#6D1D24]">
                {contact.detailsTitle}
              </h3>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#35251D]/70">
                    {contact.addressLabel}
                  </div>
                  <div className="text-sm font-medium text-[#35251D]">
                    {contact.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div className="space-y-2.5">
                  <div>
                    <div className="text-xs font-semibold text-[#35251D]/70">
                      {contact.primaryPhoneLabel}
                    </div>
                    <a
                      href={`tel:+91${SITE_INFO.phone}`}
                      className="text-sm font-semibold text-[#6D1D24] hover:underline tabular-nums whitespace-nowrap"
                    >
                      +91 {SITE_INFO.phone}
                    </a>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#35251D]/70">
                      {contact.alternativePhoneLabel}
                    </div>
                    <a
                      href={`tel:+91${SITE_INFO.secondaryPhone}`}
                      className="text-sm font-semibold text-[#6D1D24] hover:underline tabular-nums whitespace-nowrap"
                    >
                      +91 {SITE_INFO.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#35251D]/70">
                    {contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-sm font-semibold text-[#6D1D24] hover:underline break-all"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{contact.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Authentic Location Map from PDF Page 15 */}
            <div className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-display text-lg font-bold text-[#6D1D24]">
                  {contact.mapTitle}
                </h3>
                <a
                  href={SITE_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D97706] hover:text-[#B45309] whitespace-nowrap"
                >
                  <span>{contact.openMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <figure>
                <img
                  src="/images/org/location-map.jpg"
                  alt={contact.mapCaption}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/2] object-cover rounded-lg border border-[#D4AF37]/40"
                />
                <figcaption className="mt-2 text-xs text-[#35251D]/75">
                  {contact.mapCaption}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/55 p-6 sm:p-8 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-[#6D1D24]">
                {form.title}
              </h3>
              <p className="mt-2 text-sm text-[#35251D]/80 leading-relaxed">
                {form.subtitle}
              </p>

              {receipt ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl bg-white border border-emerald-700/30 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#6D1D24]">
                        {form.successTitle}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#35251D]/90 leading-relaxed">
                        {form.successBody}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#FFF8E7] border border-[#D4AF37]/40 px-4 py-3 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#35251D]/75">
                      {form.referenceLabel}
                    </span>
                    <span className="text-sm font-bold text-[#6D1D24] tabular-nums">
                      {receipt.referenceCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#6D1D24] hover:bg-[#52141A] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-hp-check">Leave blank</label>
                    <input
                      id="contact-hp-check"
                      name="hp_field_check"
                      type="text"
                      tabIndex={-1}
                      autoComplete="new-password"
                      value={hpFieldCheck}
                      onChange={(e) => setHpFieldCheck(e.target.value)}
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-50 border border-red-300 px-4 py-3 text-sm font-medium text-red-900"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-semibold text-[#35251D] mb-1.5"
                    >
                      {form.fullNameLabel} <span className="text-[#6D1D24]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (fieldErrors.fullName) {
                          setFieldErrors((prev) => ({ ...prev, fullName: '' }));
                        }
                      }}
                      placeholder={form.fullNamePlaceholder}
                      className="w-full rounded-lg bg-white border border-[#D4AF37]/60 px-4 py-2.5 text-sm text-[#35251D] placeholder:text-[#35251D]/45 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-800">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#35251D] mb-1.5"
                      >
                        {form.emailLabel} <span className="text-[#6D1D24]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email) {
                            setFieldErrors((prev) => ({ ...prev, email: '' }));
                          }
                        }}
                        placeholder={form.emailPlaceholder}
                        className="w-full rounded-lg bg-white border border-[#D4AF37]/60 px-4 py-2.5 text-sm text-[#35251D] placeholder:text-[#35251D]/45 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs font-medium text-red-800">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#35251D] mb-1.5"
                      >
                        {form.phoneLabel} <span className="text-[#6D1D24]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (fieldErrors.phone) {
                            setFieldErrors((prev) => ({ ...prev, phone: '' }));
                          }
                        }}
                        placeholder={form.phonePlaceholder}
                        className="w-full rounded-lg bg-white border border-[#D4AF37]/60 px-4 py-2.5 text-sm text-[#35251D] placeholder:text-[#35251D]/45 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-800">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#35251D] mb-1.5"
                    >
                      {form.subjectLabel} <span className="text-[#6D1D24]">*</span>
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-lg bg-white border border-[#D4AF37]/60 px-4 py-2.5 text-sm text-[#35251D] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    >
                      {form.subjectOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#35251D] mb-1.5"
                    >
                      {form.messageLabel} <span className="text-[#6D1D24]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (fieldErrors.message) {
                          setFieldErrors((prev) => ({ ...prev, message: '' }));
                        }
                      }}
                      placeholder={form.messagePlaceholder}
                      className="w-full rounded-lg bg-white border border-[#D4AF37]/60 px-4 py-2.5 text-sm text-[#35251D] placeholder:text-[#35251D]/45 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-xs font-medium text-red-800">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Anti-Spam Verification */}
                  <div className="rounded-lg bg-white border border-[#D4AF37]/45 p-4">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="contact-challenge"
                        className="text-xs font-semibold text-[#6D1D24]"
                      >
                        {form.verificationLabel}{' '}
                        <span className="text-[#6D1D24]">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setChallengeAnswer('');
                          void refreshChallenge();
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#D97706] hover:text-[#B45309] cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>{form.refreshChallenge}</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[#35251D] whitespace-nowrap tabular-nums">
                        {form.verificationHint}{' '}
                        <span className="inline-block px-2.5 py-1 rounded bg-[#FFF8E7] border border-[#D4AF37]/50 text-[#6D1D24]">
                          {challenge.loading ? '...' : `${challenge.question} = ?`}
                        </span>
                      </span>
                      <input
                        id="contact-challenge"
                        name="challengeAnswer"
                        type="text"
                        inputMode="numeric"
                        required
                        value={challengeAnswer}
                        onChange={(e) => {
                          setChallengeAnswer(e.target.value);
                          if (fieldErrors.challenge) {
                            setFieldErrors((prev) => ({ ...prev, challenge: '' }));
                          }
                        }}
                        className="w-24 rounded-lg bg-[#FFF8E7]/50 border border-[#D4AF37]/60 px-3 py-2 text-sm text-[#35251D] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                    {fieldErrors.challenge && (
                      <p className="mt-1.5 text-xs font-medium text-red-800">
                        {fieldErrors.challenge}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || challenge.loading}
                    className="w-full inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#6D1D24] hover:bg-[#52141A] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors duration-150 cursor-pointer"
                  >
                    {submitting ? form.submitting : form.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
