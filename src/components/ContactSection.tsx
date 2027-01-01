import { useEffect, useState, type FormEvent } from 'react';
import { Check, MessageCircle, Phone } from 'lucide-react';
import { CORE_SERVICES, OWNERS } from '../data/portfolio';

interface SavedInquiry {
  id: string;
  name: string;
  brand: string;
  phone: string;
  service: string;
  budget: string;
  submittedAt: string;
}

const STORAGE_KEY = 'graphyxperts_inquiries_v1';

const BUDGET_OPTIONS = [
  'Under ₹15,000 / month',
  '₹15,000 – ₹35,000 / month',
  '₹35,000 – ₹75,000 / month',
  '₹75,000+ / month',
  'One-time project',
];

interface ContactSectionProps {
  selectedPackage?: string | null;
  onClearSelectedPackage?: () => void;
}

export function ContactSection({
  selectedPackage = null,
  onClearSelectedPackage,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(CORE_SERVICES[0].title);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [brief, setBrief] = useState(
    selectedPackage ? `Interested in package: ${selectedPackage}` : ''
  );
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    if (selectedPackage) {
      setBrief(`Interested in package: ${selectedPackage}`);
      setService('Meta Ads');
    }
  }, [selectedPackage]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry[];
        setSavedCount(Array.isArray(parsed) ? parsed.length : 0);
      }
    } catch {
      setSavedCount(0);
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setError('');
    const record: SavedInquiry = {
      id: `${Date.now()}`,
      name: cleanName,
      brand: brand.trim() || 'Not specified',
      phone: cleanPhone,
      service,
      budget,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list = raw ? (JSON.parse(raw) as SavedInquiry[]) : [];
      const updated = [record, ...list].slice(0, 20);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedCount(updated.length);
    } catch {
      // ignore storage errors
    }

    setSubmitted(record);
    setName('');
    setBrand('');
    setPhone('');
    setBrief('');
    onClearSelectedPackage?.();
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Owners Contact Directory */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <p className="text-xs font-medium text-blue-700">Contact Graphyxperts</p>
            <h1
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Speak directly with our co-founders.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
              Reach out by phone or WhatsApp for video editing, AI video reels, post designing,
              website development, SEO/AEO/GEO, or paid advertising campaigns.
            </p>
          </div>

          <div className="space-y-4">
            {OWNERS.map((owner) => (
              <div
                key={owner.name}
                className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-4"
              >
                <div>
                  <h2 className="font-display text-xl font-bold text-zinc-950">
                    {owner.name}
                  </h2>
                  <p className="mt-0.5 text-sm text-zinc-600">{owner.role}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={owner.telHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-[#FAFAFA] px-4 py-2.5 text-sm font-mono font-medium text-zinc-950 tabular-nums hover:border-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-blue-700" />
                    {owner.displayPhone}
                  </a>
                  <a
                    href={owner.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Validated Project Brief Form */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-8">
            {submitted ? (
              <div className="space-y-5 py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-zinc-950">
                    Inquiry saved, {submitted.name}.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    Your brief for <strong className="text-zinc-950">{submitted.service}</strong> (
                    {submitted.budget}) is saved locally. For the fastest reply, call or WhatsApp
                    Prakash or Hiren directly.
                  </p>
                </div>
                <div className="border-t border-zinc-200 pt-4 text-xs text-zinc-600 space-y-1">
                  <p>Brand: {submitted.brand}</p>
                  <p className="font-mono tabular-nums">Phone: {submitted.phone}</p>
                  <p>Date: {submitted.submittedAt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-5 py-2.5 text-xs font-medium text-zinc-900 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  Send Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold text-zinc-950">
                    Send a Project Brief
                  </h2>
                  {savedCount > 0 && (
                    <span className="text-xs text-zinc-500 font-mono tabular-nums">
                      {savedCount} saved
                    </span>
                  )}
                </div>

                {selectedPackage && (
                  <div className="flex items-center justify-between gap-3 border-b border-zinc-200 pb-3 text-xs text-zinc-700">
                    <span className="truncate">
                      Selected plan:{' '}
                      <strong className="font-semibold text-zinc-950">{selectedPackage}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setBrief('');
                        onClearSelectedPackage?.();
                      }}
                      className="shrink-0 font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-700"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="inq-name" className="text-xs font-medium text-zinc-700">
                      Your Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Patel"
                      className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="inq-brand" className="text-xs font-medium text-zinc-700">
                      Business / Brand
                    </label>
                    <input
                      id="inq-brand"
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      placeholder="e.g. Shreeji Interiors"
                      className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inq-phone" className="text-xs font-medium text-zinc-700">
                    Phone or WhatsApp Number *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm font-mono text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="inq-service" className="text-xs font-medium text-zinc-700">
                      Service Needed
                    </label>
                    <select
                      id="inq-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 focus:border-blue-600 focus:bg-white focus:outline-none"
                    >
                      {CORE_SERVICES.map((svc) => (
                        <option key={svc.index} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="inq-budget" className="text-xs font-medium text-zinc-700">
                      Estimated Budget
                    </label>
                    <select
                      id="inq-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 focus:border-blue-600 focus:bg-white focus:outline-none"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inq-brief" className="text-xs font-medium text-zinc-700">
                    Project Notes
                  </label>
                  <textarea
                    id="inq-brief"
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your target city, timeline, or campaign goals..."
                    className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Submit Project Brief
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
