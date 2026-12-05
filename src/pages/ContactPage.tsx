import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, MapPin, Phone, Send } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/restaurant';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { LUXURY_EASE, Reveal } from '../components/MotionPrimitives';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    message: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedMessage) {
      setError('Please complete your Name, Phone Number, and Message before submitting.');
      setSubmittedData(null);
      return;
    }

    setError(null);
    setSubmittedData({
      name: trimmedName,
      phone: trimmedPhone,
      message: trimmedMessage,
    });
  };

  return (
    <div>
      {/* Opening Contact Section */}
      <section className="border-b border-white/10 bg-[#151515]/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="font-display text-xs font-bold tracking-[0.26em] text-[#ED202B]"
          >
            {BRAND.name} · {BRAND.tagline}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: LUXURY_EASE }}
            className="mt-3 font-display text-4xl font-extrabold text-[#F5C400] sm:text-5xl"
          >
            Get In Touch With Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8C8C8]"
          >
            Reach out to Pizza Vibes in Johar Town, Lahore by phone, WhatsApp, or visit us at our restaurant address below.
          </motion.p>
        </div>
      </section>

      {/* Contact Details + Contact Form */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Contact Info */}
          <Reveal direction="right" className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-white/10 bg-[#151515] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#F5C400]">
                {BRAND.displayName}
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-[#C8C8C8]">
                {BRAND.tagline}
              </p>

              <div className="mt-7 space-y-5 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#ED202B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C8C8C8]">
                      Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white">
                      {BRAND.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C400]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C8C8C8]">
                      Phone Numbers
                    </p>
                    <div className="mt-1.5 flex flex-col gap-1.5">
                      {BRAND.phones.map((item) => (
                        <a
                          key={item.display}
                          href={item.href}
                          className="inline-block font-mono text-sm font-semibold text-white tabular-nums transition-all duration-200 hover:translate-x-1 hover:text-[#F5C400]"
                        >
                          {item.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C400]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C8C8C8]">
                      Landline
                    </p>
                    <a
                      href={BRAND.landline.href}
                      className="mt-1.5 inline-block font-mono text-sm font-semibold text-white tabular-nums transition-all duration-200 hover:translate-x-1 hover:text-[#F5C400]"
                    >
                      {BRAND.landline.display}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <motion.a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: LUXURY_EASE }}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#20bd5a]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Chat &amp; Order on WhatsApp</span>
                </motion.a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal direction="left" delay={0.08} className="lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#151515] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#F5C400]">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-[#C8C8C8]">
                Have a question about menu items, bulk orders, or pickup? Fill out your details below.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-white"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080817] px-4 py-3 text-sm text-white placeholder:text-[#C8C8C8]/50 transition-colors focus:border-[#F5C400] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-white"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080817] px-4 py-3 text-sm text-white placeholder:text-[#C8C8C8]/50 transition-colors focus:border-[#F5C400] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-white"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your order inquiry or message..."
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080817] px-4 py-3 text-sm text-white placeholder:text-[#C8C8C8]/50 transition-colors focus:border-[#F5C400] focus:outline-none"
                  />
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.p
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: LUXURY_EASE }}
                      className="rounded-lg border border-[#ED202B]/50 bg-[#ED202B]/10 px-4 py-3 text-sm text-white"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16, ease: LUXURY_EASE }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#ED202B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d11923]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Inquiry</span>
                </motion.button>
              </form>

              <AnimatePresence>
                {submittedData && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    className="mt-6 rounded-xl border border-[#F5C400]/40 bg-[#080817] p-5"
                  >
                    <p className="text-sm font-semibold text-[#F5C400]">
                      Direct Email/Backend Submission Requires Server Configuration
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C8C8C8]">
                      This client demo does not transmit form entries to a mail server. You can send your prepared message directly to Pizza Vibes on WhatsApp right now:
                    </p>
                    <motion.a
                      href={getWhatsAppUrl(
                        `Hello Pizza Vibes! Name: ${submittedData.name} | Phone: ${submittedData.phone} | Message: ${submittedData.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.16, ease: LUXURY_EASE }}
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#20bd5a]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Send Prepared Message via WhatsApp</span>
                    </motion.a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Restaurant Location & Map Section */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
                  Visit Us
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F5C400] sm:text-3xl">
                  Restaurant Location
                </h2>
                <p className="mt-2 text-sm text-white">{BRAND.address}</p>
              </div>

              <motion.a
                href={BRAND.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#ED202B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d11923] whitespace-nowrap shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>

            <div className="mt-6 flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#080817] p-8 text-center">
              <motion.div
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.2, ease: LUXURY_EASE }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F5C400]/30 bg-[#151515] text-[#F5C400]"
              >
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </motion.div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {BRAND.address}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#C8C8C8]">
                Interactive embedded Google Map preview requires enabling a Google Maps Platform API key in project configuration. Use the button above to open the restaurant address directly in Google Maps.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
