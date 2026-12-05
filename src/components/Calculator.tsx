'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Addon, Package } from '@/content/types';
import { formatNumber, formatRs, whatsappUrl } from '@/lib/format';
import { Chat, Check } from './Icons';
import { TierCards } from './TierCards';

type Props = { packages: Package[]; addons: Addon[]; whatsapp: string };

type Line = { key: string; name: string; sub?: string; amount: number; included?: boolean };

const MAX_POSTS = 30;
const MAX_MONTHS = 12;

// Rolls the displayed total towards the new value, like a calculator display.
function useCountUp(value: number, duration = 500) {
  const [shown, setShown] = useState(value);
  const current = useRef(value);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = value;
      setShown(value);
      return;
    }
    const from = current.current;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      current.current = Math.round(from + (value - from) * eased);
      setShown(current.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return shown;
}

function Stepper({ value, min, max, onChange, label }: { value: number; min: number; max: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label={`Fewer ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}

function Features({ pkg }: { pkg: Package }) {
  return (
    <div className="included">
      <h4>Included in {pkg.name}</h4>
      <ul>
        {pkg.featureGroups.flatMap((g) => g.items).map((item) => (
          <li key={item}>
            <Check /> {item}
          </li>
        ))}
      </ul>
      {pkg.freeItems.length > 0 && <p className="free">Free: {pkg.freeItems.join(' · ')}</p>}
    </div>
  );
}

export function Calculator({ packages, addons, whatsapp }: Props) {
  const logoPkgs = packages.filter((p) => p.category === 'logo');
  const socialPkgs = packages.filter((p) => p.category === 'social');
  const stationeryPkgs = packages.filter((p) => p.category === 'stationery');

  const [logoId, setLogoId] = useState<string | null>(null);
  const [socialId, setSocialId] = useState<string | null>(null);
  const [chosenAddons, setChosenAddons] = useState<string[]>([]);
  const [chosenStationery, setChosenStationery] = useState<string[]>([]);
  const [posts, setPosts] = useState(1);
  const [months, setMonths] = useState(1);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [ready, setReady] = useState(false);

  const logo = logoPkgs.find((p) => p._id === logoId) ?? null;
  const social = socialPkgs.find((p) => p._id === socialId) ?? null;

  // Pre-select from the URL, e.g. /packages?logo=gold&social=gold-monthly&months=3
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const l = logoPkgs.find((p) => p.slug === q.get('logo'));
    const s = socialPkgs.find((p) => p.slug === q.get('social'));
    if (l) setLogoId(l._id);
    if (s) setSocialId(s._id);
    if (!l) {
      const wanted = (q.get('stationery') || '').split(',');
      setChosenStationery(stationeryPkgs.filter((p) => wanted.includes(p.slug)).map((p) => p._id));
    }
    const m = Number(q.get('months'));
    if (m >= 1 && m <= MAX_MONTHS) setMonths(m);
    const n = Number(q.get('posts'));
    if (n >= 1 && n <= MAX_POSTS) setPosts(n);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the URL in sync so a quote can be shared as a link.
  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams();
    if (logo) q.set('logo', logo.slug);
    const stationery = stationeryPkgs.filter((p) => chosenStationery.includes(p._id));
    if (stationery.length) q.set('stationery', stationery.map((p) => p.slug).join(','));
    if (social) {
      q.set('social', social.slug);
      if (social.billing === 'monthly' && months > 1) q.set('months', String(months));
      if (social.billing === 'perPost' && posts > 1) q.set('posts', String(posts));
    }
    const qs = q.toString();
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, logo, social, months, posts, chosenStationery]);

  // With a logo package: its add-ons. Without one: stand-alone stationery packages instead,
  // so the same item can never be counted twice.
  const includedIds = logo?.includedAddons ?? [];
  const availableIds = logo?.availableAddons ?? [];

  useEffect(() => {
    setChosenAddons((prev) => prev.filter((id) => availableIds.includes(id) && !includedIds.includes(id)));
    if (logoId) setChosenStationery([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logoId]);

  const lines = useMemo<Line[]>(() => {
    const out: Line[] = [];
    if (logo) out.push({ key: 'logo', name: `Logo design: ${logo.name}`, amount: logo.price });
    for (const a of addons) {
      if (includedIds.includes(a._id)) out.push({ key: a._id, name: a.name, amount: 0, included: true });
      else if (chosenAddons.includes(a._id)) out.push({ key: a._id, name: a.name, amount: a.price });
    }
    for (const p of stationeryPkgs) {
      if (chosenStationery.includes(p._id)) out.push({ key: p._id, name: p.name, amount: p.price });
    }
    if (social) {
      if (social.billing === 'perPost') {
        out.push({
          key: 'social',
          name: `Social media: ${social.name}`,
          sub: `${posts} × ${formatRs(social.price)}`,
          amount: social.price * posts,
        });
      } else if (social.billing === 'monthly') {
        out.push({
          key: 'social',
          name: `Social media: ${social.name}`,
          sub: `${social.postsPerMonth ?? ''} posts/month × ${months} month${months > 1 ? 's' : ''}`,
          amount: social.price * months,
        });
      } else {
        out.push({ key: 'social', name: `Social media: ${social.name}`, amount: social.price });
      }
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logo, social, addons, includedIds, chosenAddons, chosenStationery, posts, months]);

  const total = lines.reduce((sum, l) => sum + l.amount, 0);
  const shownTotal = useCountUp(total);
  const monthly = social?.billing === 'monthly' ? social.price : 0;
  const hasSelection = lines.some((l) => !l.included);

  function message() {
    const out = ['Hello Graphic Oasis! I would like a quote for:', ''];
    for (const l of lines) {
      const sub = l.sub ? ` (${l.sub})` : '';
      out.push(`• ${l.name}${sub}: ${l.included ? 'included' : formatRs(l.amount)}`);
    }
    out.push('', `Estimated total: ${formatRs(total)}`);
    if (name.trim()) out.push('', `Name: ${name.trim()}`);
    if (notes.trim()) out.push(`Notes: ${notes.trim()}`);
    return out.join('\n');
  }

  function send() {
    if (!hasSelection) return;
    window.open(whatsappUrl(whatsapp, message()), '_blank', 'noopener');
  }

  function reset() {
    setLogoId(null);
    setSocialId(null);
    setChosenAddons([]);
    setChosenStationery([]);
    setPosts(1);
    setMonths(1);
  }

  function chooseLogo(id: string) {
    setLogoId(id);
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Mobile: show a floating total while the receipt is off screen.
  const receiptRef = useRef<HTMLElement>(null);
  const [receiptVisible, setReceiptVisible] = useState(true);
  useEffect(() => {
    const el = receiptRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setReceiptVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="wrap calc" id="calculator">
        <div>
          {/* 01 Logo */}
          <section className="calc-step" aria-labelledby="step-logo">
            <div className="step-head">
              <h2 className="h3" id="step-logo">
                <small>01</small> Logo design
              </h2>
              <span className="hint">One-time</span>
            </div>
            <div className="options" role="radiogroup" aria-labelledby="step-logo">
              {logoPkgs.map((p) => (
                <div className="opt" key={p._id}>
                  <input type="radio" name="logo" id={p._id} checked={logoId === p._id} onChange={() => setLogoId(p._id)} />
                  <label htmlFor={p._id}>
                    {p.badge && <span className="o-badge">{p.badge}</span>}
                    <span className="o-top">
                      <span className="o-name">{p.name}</span>
                      <span className="o-radio" />
                    </span>
                    <span className="o-note">{p.recommendedFor}</span>
                    <span className="o-price">{formatRs(p.price)}</span>
                  </label>
                </div>
              ))}
              <div className="opt opt--skip">
                <input type="radio" name="logo" id="logo-none" checked={logoId === null} onChange={() => setLogoId(null)} />
                <label htmlFor="logo-none">
                  <span className="o-top">
                    <span className="o-name">No logo</span>
                    <span className="o-radio" />
                  </span>
                  <span className="o-price">I already have one</span>
                </label>
              </div>
            </div>
            {logo && <Features key={logo._id} pkg={logo} />}
          </section>

          {/* 02 Add-ons (with a logo package) or stand-alone stationery (without one) */}
          {logo ? (
          <section className="calc-step pop-in" aria-labelledby="step-addons">
            <div className="step-head">
              <h2 className="h3" id="step-addons">
                <small>02</small> Add-ons for {logo.name}
              </h2>
              <span className="hint">Optional</span>
            </div>
            <div className="addons">
              {addons.map((a) => {
                const included = includedIds.includes(a._id);
                const available = availableIds.includes(a._id);
                if (included) {
                  return (
                    <div className="addon is-included" key={a._id}>
                      <span className="a-icon"><Check /></span>
                      <span>
                        <span className="a-name">{a.name}</span>
                        <span className="a-desc">Already part of {logo?.name}</span>
                      </span>
                      <span className="a-price">Included</span>
                    </div>
                  );
                }
                return (
                  <label className={`addon${available ? '' : ' is-unavailable'}`} key={a._id}>
                    <input
                      type="checkbox"
                      disabled={!available}
                      checked={chosenAddons.includes(a._id)}
                      onChange={(e) =>
                        setChosenAddons((prev) => (e.target.checked ? [...prev, a._id] : prev.filter((id) => id !== a._id)))
                      }
                    />
                    <span>
                      <span className="a-name">{a.name}</span>
                      <span className="a-desc">{available ? a.description : `Not offered with ${logo?.name}`}</span>
                    </span>
                    <span className="a-price">{formatRs(a.price)}</span>
                  </label>
                );
              })}
            </div>
          </section>
          ) : (
          <section className="calc-step pop-in" aria-labelledby="step-stationery">
            <div className="step-head">
              <h2 className="h3" id="step-stationery">
                <small>02</small> Stationery
              </h2>
              <span className="hint">On its own</span>
            </div>
            <div className="addons">
              {stationeryPkgs.map((p) => (
                <label className="addon" key={p._id}>
                  <input
                    type="checkbox"
                    checked={chosenStationery.includes(p._id)}
                    onChange={(e) =>
                      setChosenStationery((prev) => (e.target.checked ? [...prev, p._id] : prev.filter((id) => id !== p._id)))
                    }
                  />
                  <span>
                    <span className="a-name">{p.name}</span>
                    <span className="a-desc">{p.recommendedFor}</span>
                  </span>
                  <span className="a-price">{formatRs(p.price)}</span>
                </label>
              ))}
            </div>
            <p className="addon-msg">Already have a logo? Order these on their own. Choosing a logo package shows them as add-ons instead.</p>
          </section>
          )}

          {/* 03 Social */}
          <section className="calc-step" aria-labelledby="step-social">
            <div className="step-head">
              <h2 className="h3" id="step-social">
                <small>03</small> Social media posts
              </h2>
              <span className="hint">Per post or monthly</span>
            </div>
            <div className="options" role="radiogroup" aria-labelledby="step-social">
              {socialPkgs.map((p) => (
                <div className="opt" key={p._id}>
                  <input type="radio" name="social" id={p._id} checked={socialId === p._id} onChange={() => setSocialId(p._id)} />
                  <label htmlFor={p._id}>
                    {p.badge && <span className="o-badge">{p.badge}</span>}
                    <span className="o-top">
                      <span className="o-name">{p.name}</span>
                      <span className="o-radio" />
                    </span>
                    <span className="o-note">
                      {p.billing === 'monthly' ? `${p.postsPerMonth} posts every month` : p.featureGroups[0]?.items[0]}
                    </span>
                    <span className="o-price">
                      {formatRs(p.price)}
                      {p.previousPrice ? <s>{formatNumber(p.previousPrice)}</s> : null}
                    </span>
                  </label>
                </div>
              ))}
              <div className="opt opt--skip">
                <input type="radio" name="social" id="social-none" checked={socialId === null} onChange={() => setSocialId(null)} />
                <label htmlFor="social-none">
                  <span className="o-top">
                    <span className="o-name">No posts</span>
                    <span className="o-radio" />
                  </span>
                  <span className="o-price">Not right now</span>
                </label>
              </div>
            </div>

            {social?.billing === 'perPost' && (
              <div className="stepper-row">
                <span className="s-label">
                  How many posts? <b>{formatRs(social.price)}</b> each
                </span>
                <Stepper value={posts} min={1} max={MAX_POSTS} onChange={setPosts} label="posts" />
              </div>
            )}
            {social?.billing === 'monthly' && (
              <div className="stepper-row">
                <span className="s-label">
                  For how many months? <b>{formatRs(social.price)}</b> per month
                </span>
                <Stepper value={months} min={1} max={MAX_MONTHS} onChange={setMonths} label="months" />
              </div>
            )}
          </section>
        </div>

        {/* Receipt */}
        <aside className="receipt" ref={receiptRef} aria-label="Your quote">
          <div className="slip">
            <div className="slip-head">
              <img src="/brand/mark.svg" alt="" aria-hidden="true" width={28} height={28} />
              <span>
                <b>Graphic Oasis</b>
                Quote / LKR
              </span>
            </div>
            {lines.length ? (
              <ul className="r-lines">
                {lines.map((l) => (
                  <li key={l.key} className={l.included ? 'is-included' : undefined}>
                    <span>
                      <span className="l-name">{l.name}</span>
                      {l.sub && <span className="l-sub">{l.sub}</span>}
                    </span>
                    <span className="l-amt">{l.included ? 'Incl.' : formatNumber(l.amount)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="r-empty">Nothing selected yet. Choose a package on the left.</p>
            )}
            <div className="slip-total">
              <span>Total</span>
              <output aria-live="polite">Rs. {formatNumber(shownTotal)}</output>
            </div>
            <p className="split">
              {monthly > 0
                ? `Includes ${formatRs(monthly)} per month for ${months} month${months > 1 ? 's' : ''}`
                : hasSelection
                  ? 'One-time payment'
                  : '00a0'}
            </p>
          </div>
          <div className="r-body">
            <div className="r-fields">
              <label className="visually-hidden" htmlFor="q-name">Your name</label>
              <input id="q-name" placeholder="Your name (optional)" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              <label className="visually-hidden" htmlFor="q-notes">Notes</label>
              <textarea id="q-notes" placeholder="Business name, ideas, deadline… (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>

            <button className="btn btn--teal" type="button" onClick={send} disabled={!hasSelection}>
              <Chat /> Send on WhatsApp
            </button>
            <div className="r-actions">
              <span>Final price confirmed on chat.</span>
              {hasSelection && (
                <button type="button" onClick={reset}>
                  Clear
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>

      <div className={`calc-bar${hasSelection && !receiptVisible ? ' is-visible' : ''}`}>
        <span className="b-total">
          <small>Total</small>
          {formatRs(total)}
        </span>
        <button className="btn btn--teal" type="button" onClick={send}>
          <Chat /> Send
        </button>
      </div>

      {/* Logo packages in detail */}
      <section className="block block--navy">
        <div className="wrap">
          <header className="block-head">
            <p className="label">Logo packages / full specification</p>
            <h2 className="h2">Every file and item each logo package includes.</h2>
          </header>
          <TierCards
            packages={logoPkgs}
            action={(p, highlighted) => (
              <button className={`btn ${highlighted ? 'btn--teal' : 'btn--ghost'}`} type="button" onClick={() => chooseLogo(p._id)}>
                Choose {p.name}
              </button>
            )}
          />
        </div>
      </section>
    </>
  );
}
