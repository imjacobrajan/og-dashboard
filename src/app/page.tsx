import {
  campaignMeta,
  sentimentData,
  targetThreads,
  postPerformance,
  serpTracker,
  shareOfVoice,
  upcomingPosts,
} from "./data";

/* ─── tiny components ─── */

function SentimentBar({
  label,
  positive,
  neutral,
  negative,
}: {
  label: string;
  positive: number;
  neutral: number;
  negative: number;
}) {
  return (
    <div>
      <p className="text-[11px] font-medium text-gray-500 mb-2">{label}</p>
      <div className="flex h-8 rounded-lg overflow-hidden text-[11px] font-semibold shadow-sm">
        <div
          className="flex items-center justify-center bg-emerald-500 text-white transition-all"
          style={{ width: `${positive}%` }}
        >
          {positive}%
        </div>
        <div
          className="flex items-center justify-center bg-gray-300 text-gray-700"
          style={{ width: `${neutral}%` }}
        >
          {neutral}%
        </div>
        <div
          className="flex items-center justify-center bg-red-400 text-white"
          style={{ width: `${negative}%` }}
        >
          {negative}%
        </div>
      </div>
    </div>
  );
}

function TrendBadge({ trend }: { trend: string }) {
  if (trend === "up" || trend === "new") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
          <path d="M5 1L9 6H1L5 1Z" />
        </svg>
        {trend === "new" ? "New" : "Up"}
      </span>
    );
  }
  if (trend === "down") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
          <path d="M5 9L1 4H9L5 9Z" />
        </svg>
        Down
      </span>
    );
  }
  return (
    <span className="inline-flex items-center text-[11px] font-medium text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-200">
      &mdash; Flat
    </span>
  );
}

function ScoreCircle({ value, max = 100 }: { value: number; max?: number }) {
  const pct = Math.round((value / max) * 100);
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  return (
    <div className="relative w-11 h-11">
      <svg width="44" height="44" className="-rotate-90">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="3"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-800">
        {pct}
      </span>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`bg-white rounded-xl p-5 shadow-sm border transition-shadow hover:shadow-md ${
        accent ? "border-emerald-200" : "border-gray-200"
      }`}
    >
      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
        {label}
      </p>
      <p
        className={`text-3xl font-bold mt-1.5 tracking-tight ${
          accent ? "text-emerald-600" : "text-gray-900"
        }`}
      >
        {value}
      </p>
      {sub && (
        <p className="text-[11px] text-gray-400 mt-1 leading-snug">{sub}</p>
      )}
    </div>
  );
}

/* ─── sidebar icon helpers ─── */

function IconDashboard() {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function IconChart() {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path d="M3 20h18M5 20V10m4 10V4m4 16v-8m4 8V8" />
    </svg>
  );
}

function IconTarget() {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

/* ─── page ─── */

export default function Home() {
  const sentimentShift =
    sentimentData.after.positive - sentimentData.before.positive;
  const negativeShift =
    sentimentData.before.negative - sentimentData.after.negative;

  const navItems = [
    { icon: <IconDashboard />, label: "Overview", active: true },
    { icon: <IconChart />, label: "Sentiment", active: false },
    { icon: <IconSearch />, label: "SERP Tracker", active: false },
    { icon: <IconTarget />, label: "Threads", active: false },
    { icon: <IconCalendar />, label: "Schedule", active: false },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className="w-[220px] bg-[#1b2e1b] flex flex-col shrink-0">
        {/* Logo */}
        <div className="px-5 pt-6 pb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-900/30">
              <span className="text-white font-bold text-sm">OG</span>
            </div>
            <span className="text-white font-bold text-[15px] tracking-tight">
              OGTool
            </span>
          </div>
        </div>

        {/* Client */}
        <div className="px-4 mb-5">
          <div className="bg-white/5 backdrop-blur rounded-xl px-3.5 py-3 border border-white/10">
            <p className="text-emerald-400 text-[9px] font-bold uppercase tracking-[0.1em]">
              Client
            </p>
            <p className="text-white text-sm font-semibold mt-0.5">
              FoodieClub
            </p>
            <p className="text-emerald-300/50 text-[11px] mt-0.5">
              1-Month Pilot
            </p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3">
          <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-gray-500 px-3 mb-2">
            Reports
          </p>
          <ul className="space-y-0.5">
            {navItems.map((item) => (
              <li key={item.label}>
                <div
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] cursor-default transition-all ${
                    item.active
                      ? "bg-emerald-500/15 text-emerald-400 font-semibold"
                      : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </div>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="px-4 pb-5">
          <div className="border-t border-white/10 pt-4">
            <div className="flex items-center gap-2.5 px-1">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center shadow-md">
                <span className="text-white text-[11px] font-bold">JS</span>
              </div>
              <div>
                <p className="text-white text-xs font-semibold">
                  Jacob Samuel
                </p>
                <p className="text-gray-500 text-[10px]">
                  Solutions Engineer
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-7 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-[17px] font-bold text-gray-900">
              Campaign Report
            </h1>
            <span className="bg-emerald-50 text-emerald-700 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200">
              Week {campaignMeta.week}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2 flex items-center gap-2 text-[12px]">
              <IconCalendar />
              {campaignMeta.campaignStart} &ndash; {campaignMeta.reportDate}
            </span>
            <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-[12px] font-semibold hover:bg-emerald-700 transition-colors shadow-sm">
              Refresh
            </button>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto bg-[#f5f6f8] p-7">
          <div className="max-w-[1100px] mx-auto space-y-6">
            {/* Summary Cards */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                label="Positive Sentiment"
                value={`+${sentimentShift}%`}
                sub="Up from 12% to 34%"
                accent
              />
              <StatCard
                label="Negative Sentiment"
                value={`-${negativeShift}%`}
                sub="Down from 60% to 28%"
              />
              <StatCard
                label="Google Position"
                value={`#${postPerformance.googleRanking.position}`}
                sub={`Page 1 for ${postPerformance.googleRanking.query}`}
                accent
              />
              <StatCard
                label="Posts Live"
                value={`${campaignMeta.postsLive} / ${campaignMeta.totalPostsPlanned}`}
                sub="3 more scheduled through EOM"
              />
            </section>

            {/* Sentiment Shift */}
            <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-[15px] font-bold text-gray-900">
                    Sentiment Shift
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Across top Reddit threads mentioning FoodieClub
                  </p>
                </div>
                <div className="flex gap-4 text-[11px] text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block" />
                    Positive
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-gray-300 inline-block" />
                    Neutral
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-red-400 inline-block" />
                    Negative
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <SentimentBar
                  label="Baseline &mdash; Apr 2"
                  positive={sentimentData.before.positive}
                  neutral={sentimentData.before.neutral}
                  negative={sentimentData.before.negative}
                />
                <SentimentBar
                  label="Week 1 &mdash; Apr 9"
                  positive={sentimentData.after.positive}
                  neutral={sentimentData.after.neutral}
                  negative={sentimentData.after.negative}
                />
              </div>
            </section>

            {/* Two columns: Post Performance + Share of Voice */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Post Performance */}
              <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h2 className="text-[15px] font-bold text-gray-900 mb-0.5">
                  Post #1 Performance
                </h2>
                <p className="text-xs text-gray-400 mb-4">
                  {postPerformance.subreddit} &middot; Live since{" "}
                  {postPerformance.postedDate}
                </p>
                <div className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 mb-5">
                  <p className="text-[13px] font-medium text-gray-700 leading-snug">
                    &ldquo;{postPerformance.title}&rdquo;
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3.5 border border-gray-100">
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                      Upvotes
                    </p>
                    <p className="text-xl font-bold text-gray-900 mt-0.5">
                      {postPerformance.upvotes}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3.5 border border-gray-100">
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                      Comments
                    </p>
                    <p className="text-xl font-bold text-gray-900 mt-0.5">
                      {postPerformance.comments}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3.5 border border-gray-100">
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                      Upvote Ratio
                    </p>
                    <p className="text-xl font-bold text-gray-900 mt-0.5">
                      {postPerformance.upvoteRatio}%
                    </p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-3.5 border border-emerald-200">
                    <p className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">
                      Google Position
                    </p>
                    <p className="text-xl font-bold text-emerald-700 mt-0.5">
                      #{postPerformance.googleRanking.position}
                    </p>
                  </div>
                </div>
              </section>

              {/* Share of Voice */}
              <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h2 className="text-[15px] font-bold text-gray-900 mb-0.5">
                  Share of Voice
                </h2>
                <p className="text-xs text-gray-400 mb-4">
                  Visible comment sentiment on target threads
                </p>
                <div className="space-y-3 mb-5">
                  <div className="bg-gray-50 border border-gray-100 rounded-lg p-4">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.1em] mb-2.5">
                      Before
                    </p>
                    <div className="flex gap-4 text-[13px]">
                      <span className="text-red-500 font-bold">
                        {shareOfVoice.before.skeptical}%{" "}
                        <span className="font-medium text-[11px]">
                          skeptical
                        </span>
                      </span>
                      <span className="text-gray-400">
                        {shareOfVoice.before.neutral}%{" "}
                        <span className="text-[11px]">neutral</span>
                      </span>
                      <span className="text-emerald-600">
                        {shareOfVoice.before.positive}%{" "}
                        <span className="text-[11px]">positive</span>
                      </span>
                    </div>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                    <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-[0.1em] mb-2.5">
                      After (Week 1)
                    </p>
                    <div className="flex gap-4 text-[13px]">
                      <span className="text-red-400">
                        {shareOfVoice.after.skeptical}%{" "}
                        <span className="text-[11px]">skeptical</span>
                      </span>
                      <span className="text-gray-400">
                        {shareOfVoice.after.neutral}%{" "}
                        <span className="text-[11px]">neutral</span>
                      </span>
                      <span className="text-emerald-700 font-bold">
                        {shareOfVoice.after.positive}%{" "}
                        <span className="font-semibold text-[11px]">
                          positive
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-gray-500 bg-gray-50 rounded-lg p-3 border border-gray-100 leading-relaxed">
                  Positive share of voice grew from 8% to 32% in 7 days &mdash;
                  a <span className="font-bold text-emerald-600">4x improvement</span> on the trust conversation.
                </div>
              </section>
            </div>

            {/* SERP Table */}
            <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-[15px] font-bold text-gray-900">
                    Google Search Rankings
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Target queries &mdash; tracking position on Google
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Search Query
                      </th>
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Before
                      </th>
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Current
                      </th>
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Score
                      </th>
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Trend
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {serpTracker.map((row, i) => {
                      const score =
                        row.trend === "new"
                          ? 85
                          : row.trend === "up"
                          ? row.query.includes("legit")
                            ? 72
                            : 58
                          : 20;
                      return (
                        <tr
                          key={i}
                          className={`border-b border-gray-100 hover:bg-gray-50/80 transition-colors ${
                            i % 2 === 1 ? "bg-gray-50/40" : ""
                          }`}
                        >
                          <td className="py-3.5 text-[13px] text-gray-800 font-medium">
                            &ldquo;{row.query}&rdquo;
                          </td>
                          <td className="py-3.5 text-[12px] text-gray-400">
                            {row.beforePosition}
                          </td>
                          <td className="py-3.5 text-[12px] text-gray-900 font-semibold">
                            {row.currentPosition}
                          </td>
                          <td className="py-3.5">
                            <ScoreCircle value={score} />
                          </td>
                          <td className="py-3.5">
                            <TrendBadge trend={row.trend} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Target Threads */}
            <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-0.5">
                Target Threads
              </h2>
              <p className="text-xs text-gray-400 mb-4">
                Threads people land on when searching about FoodieClub
              </p>
              <div className="space-y-2.5">
                {targetThreads.map((thread, i) => (
                  <div
                    key={i}
                    className="flex flex-col md:flex-row md:items-center justify-between bg-gray-50 rounded-lg px-4 py-3.5 border border-gray-100 gap-3 hover:border-gray-200 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-gray-800 truncate">
                        {thread.title}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {thread.subreddit} &middot; {thread.beforeSentiment}{" "}
                        &rarr; {thread.afterSentiment}
                      </p>
                    </div>
                    <div className="flex gap-2 items-center shrink-0">
                      <span
                        className={`text-[11px] px-2.5 py-1 rounded-full font-semibold border ${
                          thread.topCommentFlipped
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {thread.topCommentFlipped ? "Flipped" : "In Progress"}
                      </span>
                      <span className="text-[11px] text-gray-400 bg-white px-2.5 py-1 rounded-full border border-gray-200">
                        {thread.ourCommentsPresent} comments
                      </span>
                      <span
                        className={`text-[11px] px-2.5 py-1 rounded-full font-semibold border ${
                          thread.status === "Engaged"
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                            : "bg-gray-100 text-gray-500 border-gray-200"
                        }`}
                      >
                        {thread.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Upcoming Schedule */}
            <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-[15px] font-bold text-gray-900">
                    Upcoming Posts
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    3 more posts through end of month
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
                  {campaignMeta.postsScheduled} scheduled
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Post
                      </th>
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Subreddit
                      </th>
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Target Date
                      </th>
                      <th className="pb-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-[0.08em]">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingPosts.map((post, i) => (
                      <tr
                        key={i}
                        className={`border-b border-gray-100 hover:bg-gray-50/80 transition-colors ${
                          i % 2 === 1 ? "bg-gray-50/40" : ""
                        }`}
                      >
                        <td className="py-3.5">
                          <p className="text-[13px] font-medium text-gray-800">
                            &ldquo;{post.title}&rdquo;
                          </p>
                          <p className="text-[10px] text-gray-400 mt-0.5">
                            {post.angle}
                          </p>
                        </td>
                        <td className="py-3.5 text-[12px] text-gray-500">
                          {post.subreddit}
                        </td>
                        <td className="py-3.5 text-[12px] text-gray-500">
                          {post.targetDate}
                        </td>
                        <td className="py-3.5">
                          <span className="bg-amber-50 text-amber-600 border border-amber-200 px-2.5 py-1 rounded-full text-[11px] font-semibold">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}
