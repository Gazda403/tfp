'use client';

import {
  ArrowUpRight,
  Check,
  KeyRound,
  Loader2,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const GUMROAD_GUIDE_URL =
  process.env.NEXT_PUBLIC_GUMROAD_GUIDE_URL ||
  'https://gumroad.com/l/xeloflow-income-playbook';

interface GuideLicenseGateModalProps {
  isOpen: boolean;
  onVerifyLicense: (key: string) => Promise<{ ok: boolean; error?: string }>;
  onClose: () => void;
}

export function GuideLicenseGateModal({
  isOpen,
  onVerifyLicense,
  onClose,
}: GuideLicenseGateModalProps) {
  const [licenseInput, setLicenseInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    setIsVerifying(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isVerifying) return;
    setIsVerifying(true);
    setErrorMsg('');

    const result = await onVerifyLicense(licenseInput.trim());
    setIsVerifying(false);

    if (result.ok) {
      setLicenseInput('');
      onClose();
    } else {
      setErrorMsg(
        result.error || 'Invalid license key. Check your Gumroad receipt.'
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-gate-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#141312]/50 p-0 backdrop-blur-md sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-t-[32px] border border-white/85 bg-[#FAF8F5] p-6 shadow-2xl dark:border-white/15 dark:bg-[#1C1B19] sm:rounded-[32px] sm:p-7"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4F268] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#141312]">
            <Sparkles className="h-3.5 w-3.5" />
            $39 Interactive Guide
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close license modal"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/6 text-[#141312] transition hover:bg-black/12 dark:bg-white/10 dark:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="guide-gate-title"
          className="font-display mt-4 text-2xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE]"
        >
          Unlock XeloFlow Income &amp; Wealth Playbook
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8] sm:text-sm">
          Get instant access to all 4 Tracks (16 Modules), Lanes A–D, the Income Goal Reverse-Calculator, and the Copy-Paste Script Vault.
        </p>

        <div className="mt-4 rounded-2xl border border-black/8 bg-white/80 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#141312] dark:text-[#D4F268]">
            <Lock className="h-3.5 w-3.5" />
            <span>Lifetime Browser Access · No Account Needed</span>
          </div>
          <p className="mt-1 text-[11px] text-[#5C5852] dark:text-[#B9B2A8]">
            Works with your <strong>$39 Guide</strong> key or your <strong>$49 Complete Reset Bundle</strong> key.
          </p>
        </div>

        <a
          href={GUMROAD_GUIDE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#141312] px-5 text-sm font-bold text-[#D4F268] shadow-md transition hover:bg-[#2A2826] active:scale-[0.98] dark:bg-[#D4F268] dark:text-[#141312]"
        >
          <span>Get Access on Gumroad ($39)</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <form
          onSubmit={handleSubmit}
          className="mt-5 border-t border-black/8 pt-4 dark:border-white/10"
        >
          <label
            htmlFor="guide-license-input"
            className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8A847C]"
          >
            <KeyRound className="h-3 w-3" />
            <span>Already bought on Gumroad? Paste your license key:</span>
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="guide-license-input"
              type="text"
              value={licenseInput}
              disabled={isVerifying}
              onChange={(e) => setLicenseInput(e.target.value)}
              placeholder="Enter Gumroad license key"
              className="h-10 flex-1 rounded-full border border-black/12 bg-white px-3.5 text-xs font-semibold text-[#141312] outline-none disabled:opacity-60 dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
            <button
              type="submit"
              disabled={isVerifying}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#D4F268] px-4 text-xs font-bold text-[#141312] transition hover:brightness-95 disabled:opacity-60"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Unlock</span>
                </>
              )}
            </button>
          </div>
          {errorMsg && (
            <p
              role="alert"
              className="mt-1.5 text-[11px] font-semibold text-red-600 dark:text-red-400"
            >
              {errorMsg}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
