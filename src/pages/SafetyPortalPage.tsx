import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Clock,
  History,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  Star,
  Video,
} from 'lucide-react';
import {
  APP_IMAGES,
  INITIAL_ARCHIVE_CLIPS,
  INITIAL_PRIVACY_EVENTS,
  INITIAL_SHIFT_TASKS,
  SAMPLE_SHIFT_VIDEOS,
} from '../data/aanganData';
import {
  ArchiveClip,
  BookingConfig,
  PageRoute,
  PrivacyEvent,
  ShiftTask,
  WorkerProfile,
} from '../types/aangan';
import { ResilientImage } from '../components/ResilientImage';

interface SafetyPortalPageProps {
  activeBooking: BookingConfig;
  workers: WorkerProfile[];
  onOpenRateModal: (
    worker: WorkerProfile,
    defaultReviewerName?: string,
    defaultCity?: string
  ) => void;
  onNavigate: (page: PageRoute, focusClause?: number) => void;
}

type PortalTab = 'live' | 'clips' | 'privacy';

export function SafetyPortalPage({
  activeBooking,
  workers,
  onOpenRateModal,
  onNavigate,
}: SafetyPortalPageProps) {
  const [activeTab, setActiveTab] = useState<PortalTab>('live');
  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    SAMPLE_SHIFT_VIDEOS[0].id
  );
  const [streamPaused, setStreamPaused] = useState(false);
  const [resolution, setResolution] = useState<'1080P' | '720P'>('1080P');
  const [snapshotNotice, setSnapshotNotice] = useState<string | null>(null);
  const [snapshotPreviewUrl, setSnapshotPreviewUrl] = useState<string | null>(
    null
  );
  const [liveClock, setLiveClock] = useState<string>('08:14:22 AM');
  const [tasks, setTasks] = useState<ShiftTask[]>(INITIAL_SHIFT_TASKS);
  const [clips, setClips] = useState<ArchiveClip[]>(INITIAL_ARCHIVE_CLIPS);
  const [clipsFilter, setClipsFilter] = useState<'all' | 'pinned'>('all');
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [privacyEvents, setPrivacyEvents] = useState<PrivacyEvent[]>(
    INITIAL_PRIVACY_EVENTS
  );
  const liveVideoRef = useRef<HTMLVideoElement | null>(null);

  const visibleClips =
    clipsFilter === 'pinned' ? clips.filter((c) => c.saved) : clips;

  const activeSampleVideo =
    SAMPLE_SHIFT_VIDEOS.find((v) => v.id === selectedVideoId) ||
    SAMPLE_SHIFT_VIDEOS[0];

  const workerProfile =
    workers.find((w) => w.name === activeBooking.workerName) || workers[0];

  const isPremium = activeBooking.edition === 'Premium';

  useEffect(() => {
    if (streamPaused) return;
    const formatIstTime = () =>
      new Date()
        .toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
        .toUpperCase();

    setLiveClock(formatIstTime());
    const timer = window.setInterval(() => {
      setLiveClock(formatIstTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [streamPaused]);

  useEffect(() => {
    const vid = liveVideoRef.current;
    if (!vid) return;
    if (streamPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {
        // Ignore autoplay promise rejections in strict browser environments
      });
    }
  }, [streamPaused, selectedVideoId]);

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const toggleSaveClip = (clipId: string) => {
    setClips((prev) =>
      prev.map((clip) =>
        clip.id === clipId ? { ...clip, saved: !clip.saved } : clip
      )
    );
  };

  const handleCaptureSnapshot = () => {
    const vid = liveVideoRef.current;
    if (vid && vid.videoWidth > 0 && vid.videoHeight > 0) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 480;
        canvas.height = Math.round((480 * vid.videoHeight) / vid.videoWidth);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
          setSnapshotPreviewUrl(canvas.toDataURL('image/jpeg', 0.8));
        }
      } catch {
        setSnapshotPreviewUrl(null);
      }
    }
    setSnapshotNotice(
      `Encrypted frame saved at ${liveClock} IST (${activeSampleVideo.deviceId})`
    );
    window.setTimeout(() => setSnapshotNotice(null), 5000);
  };

  const handleLogConsentCheck = () => {
    const nowStr = new Date()
      .toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
      .toUpperCase();
    setPrivacyEvents((prev) => [
      {
        id: `ev-${Date.now()}`,
        description: `Household safety portal audit & consent verified (${workerProfile.deviceId})`,
        timestamp: nowStr,
        type: 'consent',
      },
      ...prev,
    ]);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 md:px-gutter-xl py-6 md:py-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
      {/* Active Shift Header */}
      <section className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-md md:gap-gutter-lg border border-outline-variant/50">
        <div className="flex items-center gap-gutter-md">
          <ResilientImage
            src={workerProfile.avatarUrl}
            alt={workerProfile.name}
            className="w-16 h-16 rounded-full object-cover shrink-0"
            fallbackLabel={workerProfile.name.slice(0, 2)}
          />
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h1 className="font-headline text-headline-md text-on-surface">
                {workerProfile.name}
              </h1>
              <span className="font-mono text-mono-sm text-secondary tabular-nums">
                {workerProfile.averageRating.toFixed(1)} ★ ({workerProfile.totalReviews})
              </span>
              {isPremium ? (
                <span
                  role="status"
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container"
                >
                  <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-mono-sm">CAM-LIVE</span>
                </span>
              ) : (
                <span
                  role="status"
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-surface-variant px-3 py-1 text-on-surface-variant"
                >
                  <ShieldCheck
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-mono-sm">
                    CLASSICAL • OTP ONLY
                  </span>
                </span>
              )}
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              {activeBooking.edition} Edition •{' '}
              {activeBooking.locality.replace(' — ', ' (') + ')'} •{' '}
              {activeBooking.service} ({activeBooking.shift})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <div className="flex flex-col md:items-end">
            <span className="font-mono text-mono-sm text-secondary">
              {isPremium
                ? `DEVICE: ${workerProfile.deviceId}`
                : 'NO BODY-CAM ATTACHED'}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Checked in via OTP at {workerProfile.checkInTime}
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenRateModal(
                workerProfile,
                activeBooking.householdName || '',
                activeBooking.locality.split(' — ')[0]
              )
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-gutter-md min-h-[44px] py-2.5 text-on-primary font-label text-label-sm hover:bg-primary-container transition-colors whitespace-nowrap"
          >
            <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>Rate today&apos;s shift</span>
          </button>
        </div>
      </section>

      {!isPremium && (
        <div className="rounded-lg bg-surface-variant/60 border border-outline-variant p-4 sm:p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-gutter-md">
          <p className="font-body text-body-sm text-on-surface">
            Your active plan is Classical Edition (OTP check-in only). Below is
            a preview of how the Premium body-camera portal operates.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="w-full sm:w-auto rounded-full bg-primary px-gutter-md min-h-[44px] py-2 text-on-primary font-label text-label-sm hover:bg-primary-container transition-colors whitespace-nowrap shrink-0"
          >
            Upgrade to Premium
          </button>
        </div>
      )}

      {/* Portal Tabs */}
      <div className="flex flex-col gap-gutter-lg">
        <div
          role="tablist"
          aria-label="Camera portal views"
          className="grid grid-cols-3 sm:inline-flex sm:self-start rounded-full bg-surface-container p-1 gap-1 w-full sm:w-auto"
        >
          <button
            role="tab"
            type="button"
            id="tab-live"
            aria-selected={activeTab === 'live'}
            aria-controls="panel-live"
            onClick={() => setActiveTab('live')}
            className={`portal-tab inline-flex items-center justify-center gap-1 sm:gap-gutter-xs rounded-full px-2 sm:px-gutter-lg min-h-[44px] py-2 transition-colors duration-state-change ease-state-change whitespace-nowrap ${
              activeTab === 'live'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Video
              className={`w-4 h-4 shrink-0 ${
                activeTab === 'live' ? 'text-secondary' : ''
              }`}
              aria-hidden="true"
            />
            <span className="font-label text-xs sm:text-label-lg truncate">
              Live Shift
            </span>
          </button>

          <button
            role="tab"
            type="button"
            id="tab-clips"
            aria-selected={activeTab === 'clips'}
            aria-controls="panel-clips"
            onClick={() => setActiveTab('clips')}
            className={`portal-tab inline-flex items-center justify-center gap-1 sm:gap-gutter-xs rounded-full px-2 sm:px-gutter-lg min-h-[44px] py-2 transition-colors duration-state-change ease-state-change whitespace-nowrap ${
              activeTab === 'clips'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <History
              className={`w-4 h-4 shrink-0 ${
                activeTab === 'clips' ? 'text-secondary' : ''
              }`}
              aria-hidden="true"
            />
            <span className="font-label text-xs sm:text-label-lg truncate">
              7-Day Archive
            </span>
          </button>

          <button
            role="tab"
            type="button"
            id="tab-privacy"
            aria-selected={activeTab === 'privacy'}
            aria-controls="panel-privacy"
            onClick={() => setActiveTab('privacy')}
            className={`portal-tab inline-flex items-center justify-center gap-1 sm:gap-gutter-xs rounded-full px-2 sm:px-gutter-lg min-h-[44px] py-2 transition-colors duration-state-change ease-state-change whitespace-nowrap ${
              activeTab === 'privacy'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <ShieldCheck
              className={`w-4 h-4 shrink-0 ${
                activeTab === 'privacy' ? 'text-secondary' : ''
              }`}
              aria-hidden="true"
            />
            <span className="font-label text-xs sm:text-label-lg truncate">
              Privacy Log
            </span>
          </button>
        </div>

        {/* Panel 1: Live Shift */}
        {activeTab === 'live' && (
          <div
            role="tabpanel"
            id="panel-live"
            aria-labelledby="tab-live"
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start"
          >
            <div className="lg:col-span-8 rounded-lg bg-surface-container-lowest p-3.5 sm:p-gutter-md shadow-sm flex flex-col gap-gutter-md border border-outline-variant/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Sample Shift Feeds ({activeSampleVideo.cityHub})
                </span>
                <div className="flex sm:hidden overflow-x-auto no-scrollbar gap-1.5 pb-1">
                  {SAMPLE_SHIFT_VIDEOS.map((vid) => {
                    const active = vid.id === activeSampleVideo.id;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => {
                          setSelectedVideoId(vid.id);
                          setStreamPaused(false);
                        }}
                        className={`rounded-full px-3.5 min-h-[40px] font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-secondary text-on-secondary'
                            : 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {vid.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative rounded-md overflow-hidden bg-surface-container">
                <video
                  ref={liveVideoRef}
                  key={activeSampleVideo.videoUrl}
                  src={activeSampleVideo.videoUrl}
                  poster={activeSampleVideo.posterUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className={`w-full h-56 sm:h-80 md:h-96 lg:h-[420px] object-cover bg-surface-container-highest transition-opacity duration-state-change ${
                    streamPaused ? 'opacity-65' : 'opacity-100'
                  }`}
                />
                <div className="mt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-gutter-md px-3 pb-2.5">
                  <span className="font-mono text-mono-sm text-secondary tabular-nums">
                    {streamPaused ? 'PAUSED' : 'LIVE SAMPLE'} • {liveClock} IST
                    • {activeSampleVideo.deviceId}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      BATTERY 84%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setResolution((r) => (r === '1080P' ? '720P' : '1080P'))
                      }
                      className="rounded-full bg-surface-container-lowest border border-outline-variant px-3 min-h-[40px] font-mono text-mono-sm text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      {resolution}
                    </button>
                    <button
                      type="button"
                      onClick={handleCaptureSnapshot}
                      className="inline-flex items-center gap-1 rounded-full bg-surface-container-lowest border border-outline-variant px-3.5 min-h-[40px] font-label text-label-sm text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Snapshot</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStreamPaused((p) => !p)}
                      className="inline-flex items-center gap-1 rounded-full bg-surface-container-lowest border border-outline-variant px-3.5 min-h-[40px] font-label text-label-sm text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      {streamPaused ? (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Resume</span>
                        </>
                      ) : (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
              {snapshotNotice && (
                <div
                  role="status"
                  className="rounded-md bg-secondary-container px-gutter-md py-gutter-sm flex items-center gap-gutter-md text-on-secondary-container"
                >
                  {snapshotPreviewUrl && (
                    <img
                      src={snapshotPreviewUrl}
                      alt="Captured frame preview"
                      className="w-20 h-12 object-cover rounded-sm shrink-0"
                    />
                  )}
                  <span className="font-mono text-mono-sm">
                    {snapshotNotice}
                  </span>
                </div>
              )}

              {/* Desktop / Tablet 3x2 Multi-Feed Thumbnail Switcher */}
              <div className="hidden sm:grid sm:grid-cols-3 gap-2.5 pt-1">
                {SAMPLE_SHIFT_VIDEOS.map((vid) => {
                  const active = vid.id === activeSampleVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        setSelectedVideoId(vid.id);
                        setStreamPaused(false);
                      }}
                      className={`group rounded-md p-2 text-left flex items-center gap-2.5 border transition-colors ${
                        active
                          ? 'bg-secondary-container/70 border-secondary text-on-surface'
                          : 'bg-surface-container-low border-outline-variant/60 hover:bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      <img
                        src={vid.posterUrl}
                        alt={vid.label}
                        className="w-16 h-11 rounded-sm object-cover shrink-0 bg-surface-container-highest"
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-label-sm text-on-surface truncate">
                          {vid.label}
                        </span>
                        <span className="font-mono text-[11px] text-on-surface-variant truncate tabular-nums">
                          {vid.cityHub.split(' — ')[0]} · {vid.duration}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
              <div className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md border border-outline-variant/50">
                <h2 className="font-title text-title-lg text-on-surface">
                  Today&apos;s shift checklist
                </h2>
                <ul className="flex flex-col gap-2">
                  {tasks.map((task) => (
                    <li key={task.id}>
                      <button
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className="w-full text-left flex items-start gap-3 rounded-lg p-2.5 min-h-[48px] hover:bg-surface-container-low transition-colors"
                      >
                        {task.completed ? (
                          <CheckCircle2
                            className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Clock
                            className="w-5 h-5 text-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <div className="flex flex-col">
                          <span className="font-title text-title-md text-on-surface">
                            {task.title}
                          </span>
                          <span className="font-mono text-mono-sm text-on-surface-variant">
                            {task.completed
                              ? task.meta
                              : 'In progress • Est. 09:20 AM'}
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-surface-container-low p-4 sm:p-gutter-lg border border-outline-variant/60 flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-on-surface">
                  Shift telemetry &amp; hardware
                </h3>
                <div className="flex flex-col gap-2 font-body text-body-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-on-surface-variant">Active feed</span>
                    <span className="font-mono text-mono-sm text-on-surface">
                      {activeSampleVideo.deviceId}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-on-surface-variant">Locality</span>
                    <span className="text-on-surface text-right">
                      {activeSampleVideo.cityHub}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-on-surface-variant">Verification</span>
                    <span className="font-mono text-mono-sm text-secondary">
                      {workerProfile.verificationId}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-on-surface-variant">On-time score</span>
                    <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                      {workerProfile.onTimeRate}%
                    </span>
                  </div>
                </div>
                {snapshotPreviewUrl && (
                  <div className="pt-2 border-t border-outline-variant/50 flex flex-col gap-1.5">
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      Latest saved frame
                    </span>
                    <img
                      src={snapshotPreviewUrl}
                      alt="Latest captured shift snapshot"
                      className="w-full h-28 object-cover rounded-md border border-outline-variant"
                    />
                  </div>
                )}
              </div>
            </aside>
          </div>
        )}

        {/* Panel 2: 7-Day Archive */}
        {activeTab === 'clips' && (
          <div
            role="tabpanel"
            id="panel-clips"
            aria-labelledby="tab-clips"
            className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm border border-outline-variant/50"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-gutter-md">
              <h2 className="font-title text-title-lg text-on-surface">
                Recorded shift archive (7 days)
              </h2>
              <div className="inline-flex rounded-full bg-surface-container p-1 gap-1 self-start">
                <button
                  type="button"
                  onClick={() => setClipsFilter('all')}
                  className={`rounded-full px-3.5 min-h-[38px] font-label text-label-sm transition-colors whitespace-nowrap ${
                    clipsFilter === 'all'
                      ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  All Clips ({clips.length})
                </button>
                <button
                  type="button"
                  onClick={() => setClipsFilter('pinned')}
                  className={`rounded-full px-3.5 min-h-[38px] font-label text-label-sm transition-colors whitespace-nowrap ${
                    clipsFilter === 'pinned'
                      ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Pinned Only ({clips.filter((c) => c.saved).length})
                </button>
              </div>
            </div>
            {visibleClips.length === 0 ? (
              <div className="py-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                <p className="font-title text-title-md text-on-surface-variant">
                  No pinned clips yet
                </p>
                <button
                  type="button"
                  onClick={() => setClipsFilter('all')}
                  className="font-label text-label-sm text-primary hover:underline"
                >
                  Show all recorded clips
                </button>
              </div>
            ) : (
              <div className="divide-y divide-outline-variant">
                {visibleClips.map((clip) => {
                  const isExpanded = selectedClipId === clip.id;
                  return (
                    <div
                      key={clip.id}
                      className="py-gutter-md flex flex-col gap-gutter-md"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-gutter-md">
                        <div className="flex flex-col">
                          <span className="font-title text-title-md text-on-surface">
                            {clip.title}
                          </span>
                          <span className="font-mono text-mono-sm text-on-surface-variant">
                            {clip.meta}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-gutter-md">
                          <span className="font-label text-label-lg text-secondary">
                            {clip.status}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedClipId(isExpanded ? null : clip.id)
                            }
                            className="rounded-full border border-outline-variant bg-surface-container-low px-gutter-md min-h-[44px] py-1.5 font-label text-label-sm text-on-surface hover:bg-surface-container transition-colors"
                          >
                            {isExpanded ? 'Hide preview' : 'View clip'}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSaveClip(clip.id)}
                            className={`inline-flex items-center gap-1 rounded-full px-gutter-md min-h-[44px] py-1.5 font-label text-label-sm transition-colors ${
                              clip.saved
                                ? 'bg-secondary-container text-on-secondary-container'
                                : 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{clip.saved ? 'Pinned' : 'Pin clip'}</span>
                          </button>
                        </div>
                      </div>
                      {isExpanded && (
                        <div className="rounded-md bg-surface-container-low p-3.5 sm:p-gutter-md flex flex-col sm:flex-row items-center gap-gutter-md">
                          <video
                            src={clip.videoUrl || SAMPLE_SHIFT_VIDEOS[0].videoUrl}
                            poster={clip.posterUrl || APP_IMAGES.cameraPovKitchen}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full sm:w-72 aspect-video sm:h-40 object-cover rounded-sm shrink-0 bg-surface-container-highest"
                          />
                          <div className="flex flex-col gap-gutter-xs">
                            <span className="font-title text-title-md text-on-surface">
                              Encrypted Archive Playback Ready
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant">
                              Recorded on {clip.deviceId} ({clip.duration}).{' '}
                              {clip.saved
                                ? 'Pinned by family — protected from 7-day auto-deletion.'
                                : 'Scheduled for automatic deletion after 7 days unless pinned.'}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Panel 3: Privacy Log */}
        {activeTab === 'privacy' && (
          <div
            role="tabpanel"
            id="panel-privacy"
            aria-labelledby="tab-privacy"
            className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm border border-outline-variant/50"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mb-gutter-md">
              <div>
                <h2 className="font-title text-title-lg text-on-surface">
                  Camera activation &amp; consent audit
                </h2>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  Every body-camera activation and automatic shutoff is logged
                  with dual consent under our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="text-primary underline font-semibold"
                  >
                    Terms &amp; Conditions
                  </button>
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogConsentCheck}
                className="w-full sm:w-auto rounded-full border border-outline-variant bg-surface-container-low px-gutter-md min-h-[44px] py-2 font-label text-label-sm text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 self-start"
              >
                Verify consent log
              </button>
            </div>
            <div className="divide-y divide-outline-variant">
              {privacyEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="py-gutter-sm flex flex-col sm:flex-row sm:justify-between gap-gutter-sm"
                >
                  <span className="font-body text-body-md text-on-surface">
                    {ev.description}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
                    {ev.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
