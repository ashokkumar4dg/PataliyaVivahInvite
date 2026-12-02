'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import content from '../content/content.json';
import { audioManager } from '../lib/audio';
import { triggerHaptic } from '../lib/haptics';

interface Stage3RsvpProps {
  guestName?: string;
}

export function Stage3Rsvp({ guestName }: Stage3RsvpProps) {
  const [name, setName] = useState(guestName || '');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<'हाँ' | 'संभवतः' | 'नहीं'>('हाँ');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [arrivalTime, setArrivalTime] = useState('18:00');
  const [departureTime, setDepartureTime] = useState('22:00');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['baraat', 'hastmilap']);
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const toggleEvent = (id: string) => {
    triggerHaptic(10);
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const cleanPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setErrorMsg('कृपया अपना नाम लिखें।');
      return;
    }
    if (cleanPhone.length !== 10) {
      setErrorMsg('कृपया 10 अंकों का सही मोबाइल नंबर लिखें।');
      return;
    }

    setErrorMsg('');
    setStatus('submitting');

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '';
    const istTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const payload = {
      access_key: accessKey,
      subject: `नया RSVP - ${name.trim()} - ${attending}`,
      botcheck,
      नाम: name.trim(),
      मोबाइल: cleanPhone,
      उपस्थिति: attending,
      वयस्क: adults,
      बच्चे: children,
      आगमन_समय: arrivalTime,
      प्रस्थान_समय: departureTime,
      कार्यक्रम: selectedEvents.join(', ') || 'कोई नहीं',
      संदेश: message.trim() || '-',
      आमंत्रित_नाम: guestName || '-',
      समय_IST: istTime,
    };

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        audioManager.playSfx('successChime');
        triggerHaptic([20, 40, 20]);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="pattern-ivory px-5 py-12">
      <div className="mx-auto max-w-md rounded-xl border border-gold bg-maroon p-6 text-ivory shadow-royal-lg">
        {status === 'success' ? (
          <div className="py-10 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-maroon-deep">
              <Check size={32} strokeWidth={2} className="text-gold-light" />
            </div>
            <img
              src="/assets/icons/kalash.webp"
              alt=""
              className="mx-auto mb-4 h-12 w-12 object-contain"
            />
            <p className="font-hi-heading text-xl leading-relaxed text-ivory">
              {content.rsvp.thankYou}
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="btn-royal mt-7 bg-ivory/10 px-5 py-2.5 font-hi-body text-sm text-gold-light hover:bg-ivory/20"
            >
              {content.rsvp.editResponse}
            </button>
          </div>
        ) : (
          <>
            <div className="text-center">
              <h2 className="font-hi-display text-[clamp(26px,7vw,32px)] leading-[1.25] text-gold-light">
                {content.rsvp.heading}
              </h2>
              <p className="mt-1.5 font-hi-body text-sm text-rose-sand">{content.rsvp.sub}</p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label className="mb-1 block font-hi-body text-sm text-gold-light">
                  {content.rsvp.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-gold/70 bg-ivory px-3.5 py-2.5 font-hi-body text-maroon focus:outline-none focus:ring-2 focus:ring-gold min-h-[48px]"
                />
              </div>

              <div>
                <label className="mb-1 block font-hi-body text-sm text-gold-light">
                  {content.rsvp.phoneLabel} *
                </label>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="w-full rounded-md border border-gold/70 bg-ivory px-3.5 py-2.5 font-hi-body text-maroon focus:outline-none focus:ring-2 focus:ring-gold min-h-[48px]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-hi-body text-sm text-gold-light">
                  {content.rsvp.attendingLabel} *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { val: 'हाँ', label: content.rsvp.yes },
                      { val: 'संभवतः', label: content.rsvp.maybe },
                      { val: 'नहीं', label: content.rsvp.no },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        setAttending(opt.val);
                      }}
                      className={`flex items-center justify-center rounded-md border px-2 pt-[10px] pb-[8px] font-hi-body text-sm leading-snug text-center transition-colors min-h-[48px] ${
                        attending === opt.val
                          ? 'border-gold bg-gold font-semibold text-maroon-deep'
                          : 'border-gold/50 bg-maroon-deep/60 text-ivory'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: content.rsvp.adults, val: adults, set: setAdults, min: 1 },
                  { label: content.rsvp.children, val: children, set: setChildren, min: 0 },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between rounded-md border border-gold/50 bg-maroon-deep/60 px-3 py-2"
                  >
                    <span className="font-hi-body text-sm leading-none pt-[2px] text-ivory">{s.label}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => s.set(Math.max(s.min, s.val - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded border border-gold/60 text-gold-light leading-none"
                      >
                        -
                      </button>
                      <span className="w-4 text-center text-sm font-semibold leading-none">{s.val}</span>
                      <button
                        type="button"
                        onClick={() => s.set(s.val + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded border border-gold/60 text-gold-light leading-none"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-hi-body text-sm text-gold-light">
                    {content.rsvp.arrivalLabel}
                  </label>
                  <input
                    type="time"
                    value={arrivalTime}
                    onChange={(e) => setArrivalTime(e.target.value)}
                    className="w-full rounded-md border border-gold/70 bg-ivory px-2.5 py-2 text-sm text-maroon min-h-[44px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-hi-body text-sm text-gold-light">
                    {content.rsvp.departureLabel}
                  </label>
                  <input
                    type="time"
                    value={departureTime}
                    onChange={(e) => setDepartureTime(e.target.value)}
                    className="w-full rounded-md border border-gold/70 bg-ivory px-2.5 py-2 text-sm text-maroon min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-hi-body text-sm text-gold-light">
                  {content.rsvp.eventsLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {content.events.items.map((ev) => {
                    const active = selectedEvents.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => toggleEvent(ev.id)}
                        className={`flex items-center justify-center rounded-md border px-3 pt-[9px] pb-[7px] font-hi-body text-sm leading-snug text-center transition-colors min-h-[44px] ${
                          active
                            ? 'border-gold bg-gold font-semibold text-maroon-deep'
                            : 'border-gold/50 bg-maroon-deep/50 text-ivory'
                        }`}
                      >
                        {ev.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1 block font-hi-body text-sm text-gold-light">
                  {content.rsvp.messageLabel}
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-md border border-gold/70 bg-ivory px-3 py-2 font-hi-body text-sm text-maroon focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>

              {errorMsg && <p className="font-hi-body text-sm text-event-haldi">{errorMsg}</p>}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-royal w-full bg-gold font-hi-heading text-base font-semibold text-maroon-deep hover:bg-gold-light disabled:opacity-60"
              >
                {status === 'submitting' ? content.rsvp.submitting : content.rsvp.submit}
              </button>

              {status === 'error' && (
                <p className="mt-2 font-hi-body text-xs text-event-haldi text-center">
                  उत्तर भेजने में तकनीकी समस्या आई, कृपया पुनः प्रयास करें।
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </section>
  );
}
