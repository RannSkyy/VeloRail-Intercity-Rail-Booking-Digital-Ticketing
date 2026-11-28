import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { UI_COPY } from '../constants/translations';
import { ContactFormValues, Language } from '../types/rail';
import { validateContactForm } from '../utils/booking';
import { SplitTextHeading } from './SplitTextHeading';

interface ContactSectionProps {
  language: Language;
}

export function ContactSection({ language }: ContactSectionProps) {
  const t = UI_COPY[language].contact;

  const [form, setForm] = useState<ContactFormValues>({
    name: '',
    email: '',
    bookingRef: '',
    topic: t.topics[0],
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      topic: t.topics.includes(prev.topic) ? prev.topic : t.topics[0],
    }));
  }, [language, t.topics]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form, language);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const caseId = `SUP-${Math.floor(10000 + Math.random() * 90000)}`;
      setIsSubmitting(false);
      setSubmittedRef(caseId);
    }, 500);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      bookingRef: '',
      topic: t.topics[0],
      message: '',
      consent: false,
    });
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Support Context */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#1e6b3a] tracking-wide mb-2">
              {t.kicker}
            </p>
            <SplitTextHeading
              as="h2"
              text={t.heading}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f1712]"
            />
            <p className="mt-4 text-sm sm:text-base text-[#435248] leading-relaxed">
              {t.desc}
            </p>

            <div className="mt-8 space-y-4">
              <div className="p-4 rounded-2xl bg-white border border-[#0f1712]/10 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#e7ede5] text-[#1e6b3a] flex items-center justify-center shrink-0">
                  <i className="ri-customer-service-2-line text-lg" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#0f1712]">
                    {t.deskTitle}
                  </div>
                  <div className="text-xs text-[#55645a] mt-0.5">{t.deskDesc}</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#0f1712]/10 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#e7ede5] text-[#1e6b3a] flex items-center justify-center shrink-0">
                  <i className="ri-map-pin-2-line text-lg" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#0f1712]">
                    {t.loungeTitle}
                  </div>
                  <div className="text-xs text-[#55645a] mt-0.5">{t.loungeDesc}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white rounded-[28px] border border-[#0f1712]/10 p-6 sm:p-8"
          >
            {submittedRef ? (
              <div className="py-6 text-center max-w-md mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-[#5ce686]/25 text-[#1e6b3a] flex items-center justify-center mx-auto mb-4">
                  <i className="ri-checkbox-circle-line text-3xl" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#0f1712]">
                  {t.receivedTitle}
                </h3>
                <p className="text-sm text-[#435248] mt-2">
                  {t.receivedPrefix}{' '}
                  <span className="font-semibold text-[#0f1712]">{form.name}</span>.{' '}
                  {t.receivedMid}{' '}
                  <span className="font-mono font-bold text-[#1e6b3a]">{submittedRef}</span>{' '}
                  {t.receivedSuffix} {form.email}.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 px-6 py-3 rounded-xl bg-[#0f1712] hover:bg-[#1e6b3a] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0f1712] mb-1.5"
                    >
                      {t.nameLabel} <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Jasper Collins"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#f2f5f1] border text-sm text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a] ${
                        errors.name ? 'border-[#b91c1c]' : 'border-[#0f1712]/10'
                      }`}
                    />
                    {errors.name ? (
                      <p className="mt-1.5 text-xs text-[#b91c1c]" role="alert">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0f1712] mb-1.5"
                    >
                      {t.emailLabel} <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="jasper@velorail.eu"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#f2f5f1] border text-sm text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a] ${
                        errors.email ? 'border-[#b91c1c]' : 'border-[#0f1712]/10'
                      }`}
                    />
                    {errors.email ? (
                      <p className="mt-1.5 text-xs text-[#b91c1c]" role="alert">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-[#0f1712] mb-1.5"
                    >
                      {t.topicLabel} <span className="text-[#b91c1c]">*</span>
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => {
                        setForm({ ...form, topic: e.target.value });
                        if (errors.topic) setErrors({ ...errors, topic: undefined });
                      }}
                      aria-invalid={Boolean(errors.topic)}
                      className="w-full px-4 py-3 rounded-xl bg-[#f2f5f1] border border-[#0f1712]/10 text-sm text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a] cursor-pointer"
                    >
                      {t.topics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                    {errors.topic ? (
                      <p className="mt-1.5 text-xs text-[#b91c1c]" role="alert">
                        {errors.topic}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-ref"
                      className="block text-xs font-semibold text-[#0f1712] mb-1.5"
                    >
                      {t.refLabel}
                    </label>
                    <input
                      id="contact-ref"
                      type="text"
                      value={form.bookingRef}
                      onChange={(e) => setForm({ ...form, bookingRef: e.target.value })}
                      placeholder="TRN-2024-789456"
                      className="w-full px-4 py-3 rounded-xl bg-[#f2f5f1] border border-[#0f1712]/10 font-mono text-sm text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0f1712] mb-1.5"
                  >
                    {t.messageLabel} <span className="text-[#b91c1c]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder={t.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#f2f5f1] border text-sm text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a] ${
                      errors.message ? 'border-[#b91c1c]' : 'border-[#0f1712]/10'
                    }`}
                  />
                  {errors.message ? (
                    <p className="mt-1.5 text-xs text-[#b91c1c]" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => {
                        setForm({ ...form, consent: e.target.checked });
                        if (errors.consent) setErrors({ ...errors, consent: undefined });
                      }}
                      className="mt-0.5 w-4 h-4 rounded border-[#0f1712]/30 accent-[#1e6b3a] cursor-pointer"
                    />
                    <span className="text-xs text-[#435248]">{t.consentText}</span>
                  </label>
                  {errors.consent ? (
                    <p className="mt-1.5 text-xs text-[#b91c1c]" role="alert">
                      {errors.consent}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#0f1712] hover:bg-[#1e6b3a] disabled:opacity-60 disabled:cursor-not-allowed text-white font-display font-bold text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6b3a]"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line animate-spin text-base" aria-hidden="true" />
                      <span>{t.sending}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.sendBtn}</span>
                      <i className="ri-send-plane-line text-base" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
