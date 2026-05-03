import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Download, Mail, Users, Clock, RefreshCw } from "lucide-react";

interface Visitor {
  id: number;
  event: "page_view" | "resume_click" | "contact_submit";
  name: string | null;
  email: string | null;
  message: string | null;
  referrer: string | null;
  userAgent: string | null;
  ip: string | null;
  createdAt: string;
}

const EVENT_META = {
  page_view: { label: "Page View", icon: Eye, color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20" },
  resume_click: { label: "Resume Click", icon: Download, color: "text-violet-400 bg-violet-400/10 border-violet-400/20" },
  contact_submit: { label: "Contact", icon: Mail, color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
};

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function parseDevice(ua: string | null) {
  if (!ua) return "Unknown";
  if (/iPhone|iPad/.test(ua)) return "iOS";
  if (/Android/.test(ua)) return "Android";
  if (/Windows/.test(ua)) return "Windows";
  if (/Mac OS X/.test(ua)) return "macOS";
  if (/Linux/.test(ua)) return "Linux";
  return "Unknown";
}

function parseBrowser(ua: string | null) {
  if (!ua) return "Unknown";
  if (/Edg\//.test(ua)) return "Edge";
  if (/Chrome\//.test(ua) && !/Chromium/.test(ua)) return "Chrome";
  if (/Firefox\//.test(ua)) return "Firefox";
  if (/Safari\//.test(ua) && !/Chrome/.test(ua)) return "Safari";
  if (/curl/.test(ua)) return "cURL";
  return "Other";
}

export default function Analytics() {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<"all" | "page_view" | "resume_click" | "contact_submit">("all");

  async function load(isRefresh = false) {
    if (isRefresh) setRefreshing(true);
    try {
      const res = await fetch("/api/visitors");
      const data = await res.json();
      setVisitors(Array.isArray(data) ? data : []);
    } catch {
      setVisitors([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => { load(); }, []);

  const filtered = filter === "all" ? visitors : visitors.filter((v) => v.event === filter);
  const pageViews = visitors.filter((v) => v.event === "page_view").length;
  const resumeClicks = visitors.filter((v) => v.event === "resume_click").length;
  const contacts = visitors.filter((v) => v.event === "contact_submit").length;

  return (
    <div className="min-h-screen bg-[#050a10] text-foreground font-sans px-4 py-10 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Visitor Analytics</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Everyone who's visited your portfolio</p>
          </div>
          <button
            onClick={() => load(true)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Events", value: visitors.length, icon: Users, color: "text-white" },
            { label: "Page Views", value: pageViews, icon: Eye, color: "text-cyan-400" },
            { label: "Resume Clicks", value: resumeClicks, icon: Download, color: "text-violet-400" },
            { label: "Contacts", value: contacts, icon: Mail, color: "text-emerald-400" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-white/8 bg-white/3 p-4 space-y-2"
            >
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap">
          {(["all", "page_view", "resume_click", "contact_submit"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-xs rounded-full border transition-all duration-200 font-medium
                ${filter === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-white"
                }`}
            >
              {f === "all" ? "All" : EVENT_META[f].label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-xl border border-white/8 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-24 text-muted-foreground text-sm gap-2">
              <RefreshCw className="w-4 h-4 animate-spin" /> Loading…
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex items-center justify-center py-24 text-muted-foreground text-sm">
              No events yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/8 bg-white/3 text-muted-foreground text-xs uppercase tracking-wide">
                    <th className="text-left px-4 py-3 font-medium">Event</th>
                    <th className="text-left px-4 py-3 font-medium">Details</th>
                    <th className="text-left px-4 py-3 font-medium">Device</th>
                    <th className="text-left px-4 py-3 font-medium">IP</th>
                    <th className="text-left px-4 py-3 font-medium">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Time</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((v, i) => {
                    const meta = EVENT_META[v.event];
                    return (
                      <motion.tr
                        key={v.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: Math.min(i * 0.02, 0.3) }}
                        className="border-b border-white/5 hover:bg-white/3 transition-colors"
                      >
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full border ${meta.color}`}>
                            <meta.icon className="w-3 h-3" />
                            {meta.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 max-w-[220px]">
                          {v.event === "resume_click" && v.email ? (
                            <div>
                              <div className="font-medium text-white truncate">{v.email}</div>
                              <div className="text-muted-foreground text-xs">Resume download</div>
                            </div>
                          ) : v.event === "contact_submit" && v.name ? (
                            <div>
                              <div className="font-medium text-white truncate">{v.name}</div>
                              <div className="text-muted-foreground text-xs truncate">{v.email}</div>
                              {v.message && (
                                <div className="text-muted-foreground text-xs truncate mt-0.5 italic">"{v.message}"</div>
                              )}
                            </div>
                          ) : v.referrer ? (
                            <span className="text-muted-foreground text-xs truncate block" title={v.referrer}>
                              from {v.referrer || "direct"}
                            </span>
                          ) : (
                            <span className="text-muted-foreground text-xs">Direct visit</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground text-xs">
                          <div>{parseBrowser(v.userAgent)}</div>
                          <div>{parseDevice(v.userAgent)}</div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground text-xs font-mono">{v.ip ?? "—"}</td>
                        <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">{formatTime(v.createdAt)}</td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground text-center">
          Showing {filtered.length} of {visitors.length} total events · Auto-stored in your portfolio database
        </p>
      </div>
    </div>
  );
}
