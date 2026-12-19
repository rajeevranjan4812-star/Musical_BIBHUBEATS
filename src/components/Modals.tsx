import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Layers, Mail, Pause, Play, X } from 'lucide-react';
import { ARTIST_BIO_PARAGRAPHS, CAREER_MILESTONES } from '../data/catalog';
import { ShowEvent, SoundPack } from '../types';
import { synthPreview } from '../utils/audioPreview';
import { BespokeCoverSvg, ResilientImage } from './ArtworkCover';

const CONTACT_EMAIL = 'bibhumusic@gmail.com';

const INQUIRY_OPTIONS = [
  'Song Purchase & Beat Licensing',
  'Booking & Collaborations',
  'Press & Interviews',
  'Sound Pack Support',
] as const;

interface CloseableProps {
  onClose: () => void;
}

function ModalShell({
  onClose,
  title,
  maxWidth = 'max-w-lg',
  children,
}: CloseableProps & { title: string; maxWidth?: string; children: React.ReactNode }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`relative w-full ${maxWidth} bg-[#0d0d0d] border border-white/20 text-white p-5 sm:p-7 my-auto max-h-[92vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 text-white/70 hover:text-white w-10 h-10 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

function buildMailLinks(name: string, email: string, subject: string, message: string) {
  const emailSubject = `[BI₿HU BEATS] ${subject} — ${name.trim()}`;
  const emailBody = [
    `Name: ${name.trim()}`,
    `Reply-To Email: ${email.trim()}`,
    `Inquiry Type: ${subject}`,
    '',
    'Message:',
    message.trim(),
  ].join('\n');

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  return { gmailUrl, mailtoUrl };
}

export function ContactModal({ onClose }: CloseableProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<string>(INQUIRY_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const { gmailUrl, mailtoUrl } = buildMailLinks(name, email, subject, message);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    // Trigger Gmail compose in a new tab directly from the user gesture without window.open
    const link = document.createElement('a');
    link.href = gmailUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(CONTACT_EMAIL)
        .then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        })
        .catch(() => {});
    }
  };

  return (
    <ModalShell onClose={onClose} title="Contact BI₿HU BEATS">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.06em] pr-10">
        CONTACT
      </h2>
      <p className="text-xs sm:text-sm text-white/65 mt-1">
        Song purchases, beat licensing, booking, and collaborations — sent directly to{' '}
        <span className="text-white/90">{CONTACT_EMAIL}</span>.
      </p>

      {submitted ? (
        <div className="py-7 text-center">
          <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-4">
            <Check className="w-5 h-5" />
          </div>
          <h3 className="font-display text-xl tracking-[0.06em]">READY TO SEND IN GMAIL</h3>
          <p className="text-xs sm:text-sm text-white/70 mt-2 max-w-[38ch] mx-auto">
            Your message for <span className="text-white">{subject}</span> has been prepared for{' '}
            <span className="text-white">{CONTACT_EMAIL}</span>. Press send in Gmail to complete.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 transition-colors font-display text-xs sm:text-sm font-medium tracking-[0.1em] py-3.5 min-h-[44px]"
            >
              <span>OPEN IN GMAIL</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={mailtoUrl}
              className="w-full inline-flex items-center justify-center gap-2 border border-white/35 text-white hover:border-white hover:bg-white/10 transition-colors font-display text-xs sm:text-sm tracking-[0.1em] py-3 min-h-[44px]"
            >
              <Mail className="w-4 h-4" />
              <span>OPEN MAIL APP</span>
            </a>
          </div>

          <div className="mt-5 flex items-center justify-center gap-5 text-xs">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 text-white/65 hover:text-white transition-colors min-h-[36px]"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied email' : 'Copy email'}</span>
            </button>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-white/65 hover:text-white underline underline-offset-4 transition-colors min-h-[36px]"
            >
              Edit message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <label className="block">
            <span className="block font-display text-[11px] tracking-[0.12em] text-white/60 mb-1">
              NAME
            </span>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-black border border-white/25 focus:border-white px-3.5 py-2.5 text-base sm:text-sm outline-none"
            />
          </label>
          <label className="block">
            <span className="block font-display text-[11px] tracking-[0.12em] text-white/60 mb-1">
              EMAIL
            </span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-black border border-white/25 focus:border-white px-3.5 py-2.5 text-base sm:text-sm outline-none"
            />
          </label>
          <label className="block">
            <span className="block font-display text-[11px] tracking-[0.12em] text-white/60 mb-1">
              INQUIRY TYPE
            </span>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-black border border-white/25 focus:border-white px-3.5 py-2.5 text-base sm:text-sm outline-none"
            >
              {INQUIRY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="block font-display text-[11px] tracking-[0.12em] text-white/60 mb-1">
              MESSAGE
            </span>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Mention song/beat name, license type, or event details..."
              className="w-full bg-black border border-white/25 focus:border-white px-3.5 py-2.5 text-base sm:text-sm outline-none resize-none"
            />
          </label>

          <div className="pt-1 flex flex-col gap-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 transition-colors font-display text-sm font-medium tracking-[0.1em] py-3.5 min-h-[44px]"
            >
              <span>SEND VIA GMAIL</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

export function RsvpModal({
  show,
  alreadyRsvped,
  onConfirm,
  onClose,
}: CloseableProps & {
  show: ShowEvent;
  alreadyRsvped: boolean;
  onConfirm: (showId: string) => void;
}) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(alreadyRsvped);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onConfirm(show.id);
    setDone(true);
  };

  return (
    <ModalShell onClose={onClose} title={`RSVP for ${show.title}`}>
      <p className="font-display text-xs tracking-[0.14em] text-white/60 tabular-nums">
        {show.month} {show.day} · {show.weekday} · {show.location}
      </p>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] mt-1.5">
        {show.title}
      </h2>
      <p className="text-sm text-white/65 mt-1">{show.venue}</p>

      {done ? (
        <div className="mt-7 border-t border-white/15 pt-6 text-center">
          <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-3">
            <Check className="w-5 h-5" />
          </div>
          <p className="font-display text-lg tracking-[0.08em]">YOU&apos;RE ON THE LIST</p>
          <p className="text-xs text-white/65 mt-1.5">
            Set reminders and entry alerts are saved for this show.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 font-display text-xs tracking-[0.12em] border border-white/40 hover:bg-white hover:text-black transition-colors px-8 py-2.5"
          >
            DONE
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="block font-display text-[11px] tracking-[0.12em] text-white/60 mb-1.5">
              EMAIL FOR SHOW UPDATES
            </span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-black border border-white/25 focus:border-white px-3.5 py-2.5 text-sm outline-none"
            />
          </label>
          <button
            type="submit"
            className="w-full bg-white text-black hover:bg-neutral-200 transition-colors font-display text-sm font-medium tracking-[0.1em] py-3"
          >
            CONFIRM RSVP
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function TicketsModal({ show, onClose }: CloseableProps & { show: ShowEvent }) {
  const [qty, setQty] = useState(2);
  const [tier, setTier] = useState<'General Admission' | 'VIP Stage Deck'>('General Admission');
  const [reserved, setReserved] = useState(false);

  const unitPrice = parseInt((show.ticketPrice || '$65').replace(/[^0-9]/g, ''), 10) || 65;
  const total = qty * (tier === 'VIP Stage Deck' ? Math.round(unitPrice * 2.1) : unitPrice);

  return (
    <ModalShell onClose={onClose} title={`Tickets for ${show.title}`}>
      <p className="font-display text-xs tracking-[0.14em] text-white/60 tabular-nums">
        {show.month} {show.day} · {show.location}
      </p>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] mt-1.5">
        {show.venue}
      </h2>

      {reserved ? (
        <div className="mt-7 border-t border-white/15 pt-6 text-center">
          <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-3">
            <Check className="w-5 h-5" />
          </div>
          <p className="font-display text-lg tracking-[0.08em]">PASSES HELD</p>
          <p className="text-sm text-white/70 mt-1.5 tabular-nums">
            {qty} × {tier} · ${total}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 font-display text-xs tracking-[0.12em] border border-white/40 hover:bg-white hover:text-black transition-colors px-8 py-2.5"
          >
            CLOSE
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-2.5">
            {(['General Admission', 'VIP Stage Deck'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setTier(option)}
                className={`border px-4 py-3 flex items-center justify-between text-sm transition-colors ${
                  tier === option
                    ? 'border-white bg-white text-black'
                    : 'border-white/25 text-white hover:border-white/60'
                }`}
              >
                <span>{option}</span>
                <span className="font-display tabular-nums tracking-[0.06em]">
                  ${option === 'VIP Stage Deck' ? Math.round(unitPrice * 2.1) : unitPrice}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-4">
            <span className="font-display text-xs tracking-[0.12em] text-white/65">QUANTITY</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 border border-white/30 hover:border-white"
              >
                −
              </button>
              <span className="font-display text-lg tabular-nums w-6 text-center">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(8, q + 1))}
                className="w-8 h-8 border border-white/30 hover:border-white"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm border-t border-white/15 pt-4">
            <span className="text-white/70">Estimated Total</span>
            <span className="font-display text-2xl tabular-nums">${total}</span>
          </div>

          <button
            type="button"
            onClick={() => setReserved(true)}
            className="w-full bg-white text-black hover:bg-neutral-200 transition-colors font-display text-sm font-medium tracking-[0.1em] py-3.5"
          >
            RESERVE PASSES
          </button>
        </div>
      )}
    </ModalShell>
  );
}

export function BioModal({ onClose }: CloseableProps) {
  return (
    <ModalShell onClose={onClose} title="About BI₿HU BEATS" maxWidth="max-w-2xl">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.05em]">
        BI₿HU BEATS
      </h2>
      <div className="space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-white/80 mt-4">
        {ARTIST_BIO_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 border-t border-white/15">
        {CAREER_MILESTONES.map((item) => (
          <div
            key={item.year}
            className="grid grid-cols-[72px_1fr] gap-4 py-4 border-b border-white/15"
          >
            <span className="font-display text-base tracking-[0.08em] text-white/60 tabular-nums">
              {item.year}
            </span>
            <div>
              <h3 className="font-display text-base tracking-[0.04em] text-white">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 mt-1">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </ModalShell>
  );
}

export function SoundPackModal({
  pack,
  onClose,
  onOpenLayerStudio,
}: CloseableProps & {
  pack: SoundPack;
  onOpenLayerStudio: (templateId?: string) => void;
}) {
  const [playing, setPlaying] = useState(false);

  const handleClose = () => {
    synthPreview.stop();
    setPlaying(false);
    onClose();
  };

  const togglePreview = () => {
    const started = synthPreview.toggle(`pack-${pack.id}`, 128, pack.scale, () => {
      setPlaying(false);
    });
    setPlaying(started);
  };

  return (
    <ModalShell onClose={handleClose} title={pack.title} maxWidth="max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-center">
        <div className="aspect-square w-full overflow-hidden bg-black border border-white/15">
          {pack.image ? (
            <ResilientImage
              src={pack.image}
              alt={pack.title}
              className="w-full h-full object-cover"
              fallbackTitle={pack.title}
            />
          ) : (
            <BespokeCoverSvg
              variant={pack.variant || 'arch-emerald'}
              title={pack.title}
              subtitle={pack.subtitle}
            />
          )}
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-xs text-white/60 tracking-[0.14em] flex items-center gap-2">
            <span>{pack.subtitle}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{pack.year}</span>
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-[0.04em]">{pack.title}</h2>
          <p className="text-sm leading-relaxed text-white/75">{pack.description}</p>

          <div className="grid grid-cols-3 gap-3 border-y border-white/15 py-3.5 text-left">
            <div>
              <div className="text-[10px] text-white/50 tracking-[0.1em]">LIBRARY</div>
              <div className="font-display text-sm tabular-nums mt-0.5">{pack.samples}</div>
            </div>
            <div>
              <div className="text-[10px] text-white/50 tracking-[0.1em]">SIZE</div>
              <div className="font-display text-sm tabular-nums mt-0.5">{pack.size}</div>
            </div>
            <div>
              <div className="text-[10px] text-white/50 tracking-[0.1em]">TEMPO</div>
              <div className="font-display text-sm tabular-nums mt-0.5">{pack.bpmRange}</div>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-1.5 text-xs text-white/75">
            {pack.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="text-white/40">—</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={togglePreview}
              className="w-full py-3 bg-white text-black hover:bg-neutral-200 transition-colors font-display text-sm font-medium tracking-[0.1em] flex items-center justify-center gap-2"
            >
              {playing ? (
                <>
                  <Pause className="w-4 h-4 fill-black" />
                  STOP AUDIO PREVIEW
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-black" />
                  PLAY AUDIO PREVIEW
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                handleClose();
                onOpenLayerStudio('soundpack-arch');
              }}
              className="w-full py-3 border border-white/35 text-white hover:border-white hover:bg-white/10 transition-colors font-display text-sm font-medium tracking-[0.1em] flex items-center justify-center gap-2"
            >
              <Layers className="w-4 h-4" />
              OPEN COVER IN LAYER STUDIO
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
