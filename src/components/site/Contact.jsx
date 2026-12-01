import { useEffect, useState } from 'react';
import { Check, ChevronDown, MapPin, Navigation, Phone } from 'lucide-react';
import WhatsAppIcon from '@/components/brand/WhatsAppIcon';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import { SERVICE_EVENT } from '@/lib/booking';
import { site, waLink } from '@/lib/site';
import { useLang } from '@/lib/i18n';

const EMPTY = { name: '', phone: '', email: '', service: '', message: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState(
    /** @type {Partial<Record<'name' | 'phone' | 'email' | 'service', string | undefined>>} */ ({}),
  );
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onService = (event) => {
      setForm((prev) => ({ ...prev, service: event.detail }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    };
    window.addEventListener(SERVICE_EVENT, onService);
    return () => window.removeEventListener(SERVICE_EVENT, onService);
  }, []);

  const update = (key) => (event) => {
    const { value } = event.target;
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = c.form.required;
    if (!form.phone.trim()) next.phone = c.form.required;
    if (form.email.trim() && !EMAIL.test(form.email.trim())) next.email = c.form.emailInvalid;
    if (!form.service) next.service = c.form.required;

    setErrors(next);
    if (Object.keys(next).length) return;

    const serviceLabel =
      c.options.find((option) => option.value === form.service)?.label ?? form.service;

    const message = [
      'Bonjour LAVOITURE,',
      '',
      'Je souhaite prendre rendez-vous.',
      '',
      `Nom : ${form.name.trim()}`,
      `Téléphone : ${form.phone.trim()}`,
      ...(form.email.trim() ? [`Email : ${form.email.trim()}`] : []),
      `Service demandé : ${serviceLabel}`,
      `Message : ${form.message.trim() || '—'}`,
      '',
      'Merci.',
    ].join('\n');

    window.open(
      `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
    setSent(true);
  };

  const field =
    'mt-2 w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-stone/70 focus:border-racing focus:ring-2 focus:ring-racing/15';
  const labelCls = 'font-mono text-[13px] uppercase tracking-[0.18em] text-ink';

  return (
    <section id="contact" className="relative overflow-hidden bg-paper py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-etch-dark opacity-40" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading label={c.label} title={c.title} intro={c.intro} />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-ink/10 bg-mist/40 p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelCls}>
                    {c.form.name} *
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={update('name')}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className={`${field} ${errors.name ? 'border-racing' : ''}`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[11px] text-racing">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className={labelCls}>
                    {c.form.phone} *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={update('phone')}
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${field} ${errors.phone ? 'border-racing' : ''}`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-[11px] text-racing">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className={labelCls}>
                    {c.form.email}{' '}
                    <span className="normal-case tracking-normal">{c.form.optional}</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    dir="ltr"
                    value={form.email}
                    onChange={update('email')}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={`${field} ${errors.email ? 'border-racing' : ''}`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[11px] text-racing">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="service" className={labelCls}>
                    {c.form.service} *
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={update('service')}
                      aria-invalid={Boolean(errors.service)}
                      className={`${field} appearance-none pe-10 ${errors.service ? 'border-racing' : ''} ${
                        form.service ? 'text-ink' : 'text-stone/70'
                      }`}
                    >
                      <option value="">{c.form.choose}</option>
                      {c.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
                  </div>
                  {errors.service && (
                    <p className="mt-1.5 text-[11px] text-racing">{errors.service}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelCls}>
                    {c.form.message} <span className="normal-case tracking-normal">{c.form.optional}</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={update('message')}
                    className={`${field} resize-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-racing px-7 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-racing/90 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {c.form.submit}
              </button>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70">
                  {c.form.note}
                </p>
                {sent && (
                  <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-racing">
                    <Check className="h-3.5 w-3.5" />
                    WhatsApp
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-3xl border border-ink/10 bg-gradient-to-br from-white to-mist p-6 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-ink/70">
                  {c.info.title}
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-racing" />
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/70">
                        {c.info.addressLabel}
                      </p>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-ink">
                        {site.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-racing" />
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/70">
                        {c.info.phoneLabel}
                      </p>
                      <a
                        href={`tel:${site.phoneRaw}`}
                        dir="ltr"
                        className="mt-1 block text-[14.5px] text-ink transition-colors hover:text-racing"
                      >
                        {site.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/70">
                        {c.info.waLabel}
                      </p>
                      <a
                        href={waLink(t.waMessage)}
                        target="_blank"
                        rel="noreferrer"
                        dir="ltr"
                        className="mt-1 block text-[14.5px] text-ink transition-colors hover:text-racing"
                      >
                        {site.whatsappIntl}
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href={site.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-racing hover:bg-racing hover:text-white"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  {c.info.maps}
                </a>
              </div>

              <div className="relative h-[280px] overflow-hidden rounded-3xl border border-ink/10 sm:h-[320px]">
                <iframe
                  title={c.info.mapTitle}
                  src={site.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}