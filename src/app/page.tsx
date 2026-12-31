'use client';

import { Lock, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BlueprintTrackView } from '@/components/guide/BlueprintTrackView';
import { GuideHeader } from '@/components/guide/GuideHeader';
import { GuideLicenseGateModal } from '@/components/guide/GuideLicenseGateModal';
import {
  GuideSidebar,
  type GuideSectionId,
} from '@/components/guide/GuideSidebar';
import { LaneMatrixOverview } from '@/components/guide/LaneMatrixOverview';
import { OriginalLaneView } from '@/components/guide/OriginalLaneView';
import { SurplusRoutingView } from '@/components/guide/SurplusRoutingView';
import {
  BLUEPRINT_TRACKS,
  ORIGINAL_LANES,
} from '@/data/xeloflowGuideData';

const TASKS_STORAGE_KEY = 'xeloflow_guide_tasks_v1';
const THEME_STORAGE_KEY = 'xeloflow_guide_theme_v1';
const GUIDE_UNLOCKED_STORAGE_KEY = 'xeloflow_guide_unlocked_v1';
const GUIDE_LICENSE_STORAGE_KEY = 'xeloflow_guide_license_v1';

export default function XeloFlowInteractiveGuidePage() {
  const [activeSection, setActiveSection] = useState<GuideSectionId>('overview');
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(TASKS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, boolean>;
        if (parsed && typeof parsed === 'object') setCompletedTasks(parsed);
      }
      const savedUnlocked = window.localStorage.getItem(GUIDE_UNLOCKED_STORAGE_KEY);
      if (savedUnlocked === 'true') {
        setIsUnlocked(true);
      } else {
        const hash = window.location.hash;
        const hashKeyMatch = hash.match(/(?:^#|&)xeloflow_key=([^&]+)/);
        if (hashKeyMatch?.[1]) {
          const handoffKey = decodeURIComponent(hashKeyMatch[1]).trim();
          window.history.replaceState(
            null,
            '',
            window.location.pathname + window.location.search
          );
          if (handoffKey) {
            void fetch('/api/gumroad/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ licenseKey: handoffKey }),
            })
              .then(async (res) => {
                const data = (await res.json()) as {
                  ok?: boolean;
                  verifiedAt?: string;
                };
                if (res.ok && data.ok) {
                  setIsUnlocked(true);
                  try {
                    window.localStorage.setItem(GUIDE_UNLOCKED_STORAGE_KEY, 'true');
                    window.localStorage.setItem(
                      GUIDE_LICENSE_STORAGE_KEY,
                      JSON.stringify({
                        key: handoffKey,
                        verifiedAt: data.verifiedAt || new Date().toISOString(),
                      })
                    );
                  } catch {
                    // Ignore
                  }
                }
              })
              .catch(() => {
                // Keep manual unlock gate if offline
              });
          }
        }
      }
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'dark') {
        setIsDark(true);
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(completedTasks));
    } catch {
      // Ignore
    }
  }, [completedTasks, hydrated]);

  const handleToggleTask = (taskId: string) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
      }
      return next;
    });
  };

  const handleToggleDevUnlock = () => {
    setIsUnlocked((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(GUIDE_UNLOCKED_STORAGE_KEY, String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const handleVerifyLicense = async (
    rawKey: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const licenseKey = rawKey.trim();
    if (!licenseKey) {
      return { ok: false, error: 'Please enter your Gumroad license key.' };
    }

    try {
      const res = await fetch('/api/gumroad/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licenseKey }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        verifiedAt?: string;
      };

      if (!res.ok || !data.ok) {
        return {
          ok: false,
          error:
            data.error ||
            'License key not found for XeloFlow Income & Wealth Playbook.',
        };
      }

      setIsUnlocked(true);
      try {
        window.localStorage.setItem(GUIDE_UNLOCKED_STORAGE_KEY, 'true');
        window.localStorage.setItem(
          GUIDE_LICENSE_STORAGE_KEY,
          JSON.stringify({
            key: licenseKey,
            verifiedAt: data.verifiedAt || new Date().toISOString(),
          })
        );
      } catch {
        // Ignore
      }
      return { ok: true };
    } catch {
      return {
        ok: false,
        error:
          'Could not reach Gumroad to verify your key. Check your internet connection and try again.',
      };
    }
  };

  const handleSelectSection = (id: GuideSectionId) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Compute live task progress across all 16 Blueprint Modules + 4 Operator Lanes
  const { totalTasks, completedCount, trackProgress } = useMemo(() => {
    const progress: Record<string, { done: number; total: number }> = {};
    let total = 0;
    let done = 0;

    for (const track of BLUEPRINT_TRACKS) {
      const ids = track.modules.flatMap((m) => m.tasks.map((t) => t.id));
      const trackDone = ids.filter((id) => completedTasks[id]).length;
      progress[track.id] = { done: trackDone, total: ids.length };
      total += ids.length;
      done += trackDone;
    }

    for (const lane of ORIGINAL_LANES) {
      const ids = lane.tasks.map((t) => t.id);
      const laneDone = ids.filter((id) => completedTasks[id]).length;
      progress[lane.id] = { done: laneDone, total: ids.length };
      total += ids.length;
      done += trackDoneOrZero(laneDone);
    }

    return { totalTasks: total, completedCount: done, trackProgress: progress };
  }, [completedTasks]);

  const activeBlueprintTrack = BLUEPRINT_TRACKS.find((t) => t.id === activeSection);
  const activeOriginalLane = ORIGINAL_LANES.find((l) => l.id === activeSection);
  const isLockedSection = activeSection !== 'overview' && !isUnlocked;

  return (
    <div className="min-h-screen w-full overflow-x-clip pb-16">
      <GuideHeader
        completedCount={completedCount}
        totalTasks={totalTasks}
        isDark={isDark}
        isUnlocked={isUnlocked}
        onOpenGate={() => setIsGateOpen(true)}
        onToggleDevUnlock={handleToggleDevUnlock}
        onToggleTheme={handleToggleTheme}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
      />

      <div className="mx-auto mt-5 flex w-full max-w-7xl items-start gap-6 px-3.5 sm:px-6">
        <GuideSidebar
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          isUnlocked={isUnlocked}
          trackProgress={trackProgress}
        />

        <main className="min-w-0 flex-1 space-y-6">
          {activeSection === 'overview' && (
            <LaneMatrixOverview onSelectSection={handleSelectSection} />
          )}

          {isLockedSection ? (
            <section className="glass-bento relative overflow-hidden p-6 sm:p-8">
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#141312] text-[#D4F268] shadow-lg">
                  <Lock className="h-6 w-6" />
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#D4F268] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#141312]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Gumroad License Required
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE] sm:text-3xl">
                  Unlock All 4 Tracks, Lanes A–D &amp; Calculators
                </h2>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8] sm:text-sm">
                  The Lane Matrix overview is free to preview. Enter your $39 Guide (or $49 Bundle) Gumroad license key to unlock every module, script vault, and interactive calculator.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsGateOpen(true)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#141312] px-6 text-xs font-bold text-[#D4F268] shadow-md transition hover:bg-[#2A2826] active:scale-95 dark:bg-[#D4F268] dark:text-[#141312]"
                  >
                    <Lock className="h-4 w-4" />
                    <span>Enter License Key or Buy ($39)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectSection('overview')}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-black/12 bg-white px-5 text-xs font-bold text-[#141312] transition hover:bg-black/5 dark:border-white/15 dark:bg-white/10 dark:text-white"
                  >
                    Back to Free Lane Matrix
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <>
              {activeBlueprintTrack && (
                <BlueprintTrackView
                  track={activeBlueprintTrack}
                  completedTasks={completedTasks}
                  onToggleTask={handleToggleTask}
                  onSelectSection={handleSelectSection}
                />
              )}

              {activeOriginalLane && (
                <OriginalLaneView
                  lane={activeOriginalLane}
                  completedTasks={completedTasks}
                  onToggleTask={handleToggleTask}
                  onSelectSection={handleSelectSection}
                />
              )}

              {activeSection === 'tools-routing' && <SurplusRoutingView />}
            </>
          )}

          <footer className="flex flex-col items-center justify-between gap-2 border-t border-black/8 pt-5 text-center text-xs text-[#8A847C] dark:border-white/10 sm:flex-row sm:text-left">
            <p>
              <strong className="font-display text-[#141312] dark:text-[#F6F3EE]">
                XeloFlow Income &amp; Wealth Playbook
              </strong>{' '}
              — $39 Interactive Guide
            </p>
            <p>Progress saved locally on your device · Zero server tracking</p>
          </footer>
        </main>
      </div>

      <GuideLicenseGateModal
        isOpen={isGateOpen}
        onVerifyLicense={handleVerifyLicense}
        onClose={() => setIsGateOpen(false)}
      />
    </div>
  );
}

function trackDoneOrZero(n: number): number {
  return Number.isFinite(n) ? n : 0;
}
