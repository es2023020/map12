import { findWorkspaceProjects } from "@/lib/workspace-project-search";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { useDebounce } from "@/lib/useDebounce";
import { useState, useRef, useMemo } from "react";
import { compounds } from "@/data/compounds";
import mediaRegistry from "@/data/media-registry.json";
import {
  Target,
  Users,
  FileText,
  Compass,
  Plus,
  Search,
  Download,
  Calendar,
  Video,
  MessageSquare,
  Sparkles,
  X,
  FileVideo,
  Image as ImageIcon,
  ExternalLink,
  Share2,
  Eye,
  Star,
  PhoneCall,
  Heart,
} from "lucide-react";
import { buildFollowUpWatchlist } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardOverview,
});

// Default static documents
const defaultDocuments = [
  {
    name: "Fact Sheet V-Levels and V-Residence",
    type: "pdf",
    category: "Dunes (V-Levels)",
    file: "Fact Sheet V-Levels and V-Residence.pdf",
    path: "/profiles/Fact Sheet V-Levels and V-Residence.pdf",
  },
  {
    name: "Factsheet Commonhaus",
    type: "pdf",
    category: "Upwyde (Commonhaus)",
    file: "Factsheet Commonhaus.pdf",
    path: "/profiles/Factsheet Commonhaus.pdf",
  },
  {
    name: "Azha North Available Units",
    type: "pdf",
    category: "Madaar",
    file: "Azha North Available Units Data_1.pdf",
    path: "/profiles/Azha North Available Units Data_1_text.txt",
  },
  {
    name: "The Hillage Available Units",
    type: "pdf",
    category: "Madaar",
    file: "The Hillage Available Units by azha.pdf",
    path: "/profiles/The Hillage Available Units by azha_text.txt",
  },
  {
    name: "North Coast FACTSHEET sodic (June-2026)",
    type: "pdf",
    category: "SODIC",
    file: "North Coast FACTSHEET sodic (June-2026).pdf",
    path: "/profiles/sodic.pdf",
  },
  {
    name: "VYE Sodic unit 303 Offer Details",
    type: "pdf",
    category: "SODIC",
    file: "VYE-VYE02-B06-303-Offer by sodic.pdf",
    path: "/profiles/sodic.pdf",
  },
  {
    name: "Ora - Availability & Masterplans",
    type: "pdf",
    category: "Ora Developers",
    file: "Ora - Availability + Masterplans + Payment Plans.pdf",
    path: "/profiles/ora-developers.pdf",
  },
];

function DashboardOverview() {
  const leads = useStore((s) => s.leads);
  const salesTarget = useStore((s) => s.salesTarget);
  const user = useStore((s) => s.user);
  const isAdmin = user?.email?.toLowerCase() === "elsayedshoeip70@gmail.com";
  const analyticsEvents = useStore((s) => s.analyticsEvents);
  const compoundsList = useStore((s) => s.compoundsList);
  const trackEvent = useStore((s) => s.trackEvent);

  const setSalesTarget = useStore((s) => s.setSalesTarget);

  const customBrochures = useStore((s) => s.customBrochures) || [];
  const customProfiles = useStore((s) => s.customProfiles) || [];
  const addCustomBrochure = useStore((s) => s.addCustomBrochure);
  const addCustomProfile = useStore((s) => s.addCustomProfile);

  const router = useRouter();

  const [docSearch, setDocSearch] = useState("");
  const debouncedDocSearch = useDebounce(docSearch, 250);
  const [activeTab, setActiveTab] = useState("Documents");
  const [globalSearch, setGlobalSearch] = useState("");
  const debouncedGlobalSearch = useDebounce(globalSearch, 250);
  const searchResults = useMemo(() => findWorkspaceProjects(compounds, debouncedGlobalSearch), [debouncedGlobalSearch]);

  // Media search state
  const [selectedMediaProject, setSelectedMediaProject] = useState("");

  // Asset creation modals
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Brochure form states
  const [brochureName, setBrochureName] = useState("");
  const [brochureCategory, setBrochureCategory] = useState("");
  const [brochureFile, setBrochureFile] = useState<File | null>(null);

  // Profile form states
  const [profileName, setProfileName] = useState("");
  const [profileFile, setProfileFile] = useState<File | null>(null);

  const brochureInputRef = useRef<HTMLInputElement>(null);
  const profileInputRef = useRef<HTMLInputElement>(null);

  const handleBrochureFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBrochureFile(file);
      // Clean filename for prefill
      const clean = file.name
        .replace(/\.pdf$/i, "")
        .replace(/[\-_]/g, " ")
        .trim();
      setBrochureName(clean);
      // Try to guess a category from compounds
      const guessed = compounds.find(
        (c) =>
          clean.toLowerCase().includes(c.slug.replace("-", " ")) ||
          clean.toLowerCase().includes(c.name.toLowerCase()),
      );
      setBrochureCategory(guessed ? guessed.name : "");
      setShowBrochureModal(true);
    }
  };

  const handleProfileFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileFile(file);
      // Clean name for prefill
      const clean = file.name
        .replace(/\.pdf$/i, "")
        .replace(/Company Profile/i, "")
        .replace(/[\-_]/g, " ")
        .trim();
      setProfileName(clean);
      setShowProfileModal(true);
    }
  };

  // PDF Preview states
  const [previewPdfUrl, setPreviewPdfUrl] = useState<string | null>(null);
  const [previewPdfTitle, setPreviewPdfTitle] = useState("");

  const handlePreviewPdf = (pdfPath: string, title: string) => {
    setPreviewPdfTitle(title);
    if (pdfPath.startsWith("data:application/pdf;base64,")) {
      // Decode base64 to binary and create Blob URL
      try {
        const base64Data = pdfPath.replace(/^data:application\/pdf;base64,/, "");
        const sliceSize = 512;
        const byteCharacters = atob(base64Data);
        const byteArrays = [];
        for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
          const slice = byteCharacters.slice(offset, offset + sliceSize);
          const byteNumbers = new Array(slice.length);
          for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          byteArrays.push(byteArray);
        }
        const blob = new Blob(byteArrays, { type: "application/pdf" });
        const blobUrl = URL.createObjectURL(blob);
        setPreviewPdfUrl(blobUrl);
      } catch (err) {
        console.error("Failed to decode base64 PDF:", err);
        // Fallback directly
        setPreviewPdfUrl(pdfPath);
      }
    } else {
      setPreviewPdfUrl(pdfPath);
    }
  };

  // Calculate stats
  const openLeads = leads.filter((l) => l.stage !== "closed").length;
  const totalPipeline = leads.reduce((s, l) => s + l.budget, 0);
  const closedSalesVolume = leads
    .filter((l) => l.stage === "closed")
    .reduce((s, l) => s + l.budget, 0);

  // SVG Progress Ring calculations
  const targetVal = salesTarget || 50;
  const progressPercent = Math.min(100, Math.round((closedSalesVolume / targetVal) * 100));

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (progressPercent / 100) * circumference;

  const watchlist = useMemo(
    () => isAdmin ? buildFollowUpWatchlist(analyticsEvents, compoundsList.length ? compoundsList : compounds) : null,
    [isAdmin, analyticsEvents, compoundsList],
  );

  // Compile full document list: default docs + scanned brochures + custom brochures
  const scannedDocs = (mediaRegistry.brochures || []).map((b) => ({
    name: b.clean_name,
    type: "pdf",
    category: "Synced Brochure",
    file: b.filename,
    path: b.path,
  }));

  const allDocs = [...defaultDocuments, ...scannedDocs, ...customBrochures];

  const filteredDocs = allDocs.filter(
    (d) =>
      d.name.toLowerCase().includes(debouncedDocSearch.toLowerCase()) ||
      d.category.toLowerCase().includes(debouncedDocSearch.toLowerCase()),
  );

  const handleAddBrochureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brochureName || !brochureCategory || !brochureFile) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;

      // Call backend API to write to physical directory D:\map12\public\brochures
      try {
        const formData = new FormData();
        formData.append("file", brochureFile);
        formData.append("type", "brochure");
        formData.append("fileName", brochureFile.name);

        await fetch("/api/upload-asset", {
          method: "POST",
          body: formData,
        });
      } catch (err) {
        console.error("Backend file write failed:", err);
      }

      addCustomBrochure({
        name: brochureName,
        type: "pdf",
        category: brochureCategory,
        file: brochureFile.name,
        path: base64,
        size_mb: Number((brochureFile.size / (1024 * 1024)).toFixed(2)),
      });
      setBrochureName("");
      setBrochureCategory("");
      setBrochureFile(null);
      setShowBrochureModal(false);
    };
    reader.readAsDataURL(brochureFile);
  };

  const handleAddProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName || !profileFile) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;

      // Call backend API to write to physical directory D:\map12\public\profiles
      try {
        const formData = new FormData();
        formData.append("file", profileFile);
        formData.append("type", "profile");
        formData.append("fileName", profileFile.name);

        await fetch("/api/upload-asset", {
          method: "POST",
          body: formData,
        });
      } catch (err) {
        console.error("Backend file write failed:", err);
      }

      addCustomProfile({
        clean_name: profileName,
        filename: profileFile.name,
        path: base64,
        size_mb: Number((profileFile.size / (1024 * 1024)).toFixed(2)),
      });
      setProfileName("");
      setProfileFile(null);
      setShowProfileModal(false);
    };
    reader.readAsDataURL(profileFile);
  };

  // Selected media list from selected project folder
  const currentProjectMedia = selectedMediaProject
    ? (mediaRegistry.projects_media as any)[selectedMediaProject] || []
    : [];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-300">
      {/* Workspace Greeting & Subheader */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-primary flex items-center gap-2">
            <Compass className="h-7 w-7 text-accent" />{" "}
            {user?.role === "agent"
              ? "Agent Workspace"
              : user?.role === "admin"
                ? "Brokerage Admin Command Center"
                : "Broker Workspace"}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            A comprehensive, offline-ready central command center for real estate professionals.
          </p>
        </div>

        {/* External app shortcuts */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl bg-card border border-border/60 p-1.5 shadow-sm">
            <a
              href="https://calendar.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/25 transition-colors"
              title="Google Calendar"
            >
              <Calendar className="h-4 w-4" />
            </a>
            <a
              href="https://meet.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/25 transition-colors"
              title="Google Meet"
            >
              <Video className="h-4 w-4" />
            </a>
            <a
              href="https://web.whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/25 transition-colors"
              title="WhatsApp Web"
            >
              <MessageSquare className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Global Real Estate search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search projects, unit types, developers, or a maximum budget (e.g. Marassi chalet, SODIC, 12M)"
          value={globalSearch}
          onChange={(e) => {
            setGlobalSearch(e.target.value);
            // Track search for analytics (debounce-like: only emit if 3+ chars)
            if (e.target.value.length >= 3) {
              trackEvent({ type: "search", query: e.target.value });
            }
          }}
          className="w-full rounded-2xl border border-border/80 bg-card pl-12 pr-4 py-3.5 text-sm text-primary placeholder:text-muted-foreground focus:border-accent focus:outline-none shadow-sm transition-all"
        />
        {globalSearch.length > 0 && (
          <button
            onClick={() => setGlobalSearch("")}
            className="absolute right-4 top-3.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Global Search Results list */}
      {debouncedGlobalSearch.length > 0 && (
        <div className="rounded-2xl border border-accent/20 bg-accent/5 p-6 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-accent/15 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" /> Matched Compounds & Units
            </span>
            <span className="text-xs text-muted-foreground">Showing top matches</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {searchResults
              .map((match) => (
                <div
                  key={match.slug}
                  className="rounded-xl border border-border bg-card p-4 flex min-w-0 flex-col hover:border-accent/40 transition-colors"
                >
                  <div className="mb-3 min-w-0 break-words">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">
                        {match.developer}
                      </span>
                      <span className="text-[10px] font-bold text-accent uppercase">
                        {match.destination}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-primary text-sm mt-1">
                      {match.name}
                    </h4>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {match.types.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-secondary/50 px-1.5 py-0.5 text-[8px] font-bold text-muted-foreground uppercase"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-border/40 pt-2.5">
                    <span className="font-bold text-primary text-xs">{match.priceFrom > 0 ? `From EGP ${match.priceFrom}M` : "Price not stated"}</span>
                    <div className="flex gap-2">
                      <Link
                        to="/projects/$slug"
                        params={{ slug: match.slug }}
                        className="text-[10px] font-bold text-accent hover:underline"
                      >
                        Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            {searchResults.length === 0 && (
              <div className="col-span-full py-6 text-center text-xs text-muted-foreground italic">
                No matching projects or units found.
              </div>
            )}
          </div>
        </div>
      )}

      {watchlist && (
        <section className="space-y-4 rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-lg font-semibold text-primary">Project Follow-up Watchlist</h2>
          <p className="text-xs text-muted-foreground">Founder only. Uses interactions recorded in this workspace over the last 72 hours, not market-wide activity. Each view, save, share and call click contributes 1, 3, 5 and 7 engagement points respectively.</p>
          {!watchlist.projects.length && !watchlist.areas.length ? (
            <p className="text-sm text-muted-foreground">No recent project activity to follow up on.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              <div><h3 className="text-sm font-semibold">Projects to revisit</h3><ul className="mt-2 space-y-2">
                {watchlist.projects.map(({ project, views, engagement }) => <li key={project.slug} className="flex flex-wrap justify-between gap-2 rounded-lg bg-secondary/30 p-2.5 text-xs"><Link to="/projects/$slug" params={{ slug: project.slug }} className="font-semibold text-primary hover:underline">{project.name}</Link><span>{views} views · {engagement} engagement points</span></li>)}
              </ul></div>
              <div><h3 className="text-sm font-semibold">Areas to revisit</h3><ul className="mt-2 space-y-2">
                {watchlist.areas.map(({ area, views, engagement }) => <li key={area} className="flex flex-wrap justify-between gap-2 rounded-lg bg-secondary/30 p-2.5 text-xs"><Link to="/projects" search={{ destination: area, dev: "", q: "" }} className="font-semibold text-primary hover:underline">{area.replace(/-/g, " ")}</Link><span>{views} views · {engagement} engagement points</span></li>)}
              </ul></div>
            </div>
          )}
        </section>
      )}

      {/* Shared Document Library / Fact Sheet Previewer widget */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-accent" />
              <h2 className="font-display text-lg font-semibold text-primary">
                Marketing & Documents Library
              </h2>
            </span>

            {/* Library Category Tabs */}
            <div className="flex gap-1.5 rounded-lg bg-secondary/50 p-1 text-xs">
              {["Documents", "Developer Profiles", "Pictures & Videos"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-md px-2.5 py-1 font-semibold transition-all ${
                    activeTab === tab
                      ? "bg-background text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons + search controls */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            {activeTab === "Documents" && (
              <>
                <input
                  type="file"
                  ref={brochureInputRef}
                  accept="application/pdf"
                  onChange={handleBrochureFileSelect}
                  className="hidden"
                />
                <button
                  onClick={() => brochureInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 px-3 py-1.5 text-xs font-bold transition-all shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Brochure
                </button>
              </>
            )}

            {activeTab === "Developer Profiles" && (
              <>
                <input
                  type="file"
                  ref={profileInputRef}
                  accept="application/pdf"
                  onChange={handleProfileFileSelect}
                  className="hidden"
                />
                <button
                  onClick={() => profileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 px-3 py-1.5 text-xs font-bold transition-all shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Profile
                </button>
              </>
            )}

            {activeTab === "Documents" && (
              <div className="relative w-full max-w-xs">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search fact sheets/inventories..."
                  value={docSearch}
                  onChange={(e) => setDocSearch(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-transparent pl-9 pr-4 py-1.5 text-xs text-primary placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Tab 1: Documents list */}
        {activeTab === "Documents" && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-h-[360px] overflow-y-auto pr-1">
            {filteredDocs.map((doc, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/40 bg-secondary/15 p-3 hover:border-accent/40 transition-all group"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-primary">{doc.name}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="rounded bg-accent/10 px-1 py-0.5 text-[10px] font-medium text-accent">
                      {doc.category}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">
                      {doc.type}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handlePreviewPdf(doc.path, doc.name)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 hover:bg-blue-500 hover:text-white transition-all"
                    title="Preview PDF document inline"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={`https://web.whatsapp.com/send?text=${encodeURIComponent(`Check out this document: ${doc.name} (${doc.category}) — available in Property Atlas broker library.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white transition-all"
                    title="Share via WhatsApp"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={doc.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-background border border-border hover:border-accent hover:text-accent transition-all group-hover:scale-105"
                    title="Download File"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
            {filteredDocs.length === 0 && (
              <div className="col-span-full py-10 text-center text-sm text-muted-foreground">
                No documents found matching "{docSearch}"
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Developer Profiles (scanned from public/profiles) */}
        {activeTab === "Developer Profiles" && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-h-[360px] overflow-y-auto pr-1">
            {[...(mediaRegistry.profiles || []), ...customProfiles].map((dev, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border/40 bg-secondary/15 p-4 space-y-2 hover:border-accent/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary">{dev.clean_name}</span>
                  <span className="text-[10px] text-muted-foreground font-semibold">
                    {dev.size_mb} MB
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Official PDF Company Profile
                </p>
                <div className="flex justify-between items-center pt-1 border-t border-border/20 mt-2 gap-2">
                  <span className="text-[9px] text-muted-foreground font-mono truncate max-w-[120px]">
                    {dev.filename}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handlePreviewPdf(dev.path, dev.clean_name)}
                      className="inline-flex h-6 items-center gap-1 rounded-lg bg-blue-500/10 text-blue-600 hover:bg-blue-500 hover:text-white px-2 text-[9px] font-bold transition-all"
                      title="Preview PDF"
                    >
                      <Eye className="h-3 w-3" /> Preview
                    </button>
                    <a
                      href={`https://web.whatsapp.com/send?text=${encodeURIComponent(`Check out this developer company profile: ${dev.clean_name} — ${window?.location?.origin || "https://propertyatlas.eg"}${dev.path}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-6 items-center gap-1 rounded-lg bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white px-2 text-[9px] font-bold transition-all"
                      title="Share via WhatsApp"
                    >
                      <Share2 className="h-3 w-3" /> Share
                    </a>
                    <a
                      href={dev.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex h-6 items-center gap-1 rounded-lg border border-border text-accent hover:border-accent px-2 text-[9px] font-bold transition-all"
                    >
                      <Download className="h-3 w-3" /> PDF
                    </a>
                  </div>
                </div>
              </div>
            ))}
            {[...(mediaRegistry.profiles || []), ...customProfiles].length === 0 && (
              <div className="col-span-full py-10 text-center text-sm text-muted-foreground">
                No developer profiles found. Add profiles to "D:\map12\public\profiles" to see them
                here.
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Pictures & Videos (scanned from public/projects) */}
        {activeTab === "Pictures & Videos" && (
          <div className="space-y-6 mt-4">
            {/* Project Selection Dropdown */}
            <div className="flex items-center gap-3">
              <label className="text-xs font-bold text-primary shrink-0">
                Select Project Folder:
              </label>
              <select
                value={selectedMediaProject}
                onChange={(e) => setSelectedMediaProject(e.target.value)}
                className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs text-primary font-semibold focus:border-accent focus:outline-none max-w-xs"
              >
                <option value="">-- Choose project --</option>
                {Object.keys(mediaRegistry.projects_media || {})
                  .sort()
                  .map((slug) => {
                    const compObj = compounds.find((c) => c.slug === slug);
                    return (
                      <option key={slug} value={slug}>
                        {compObj ? compObj.name : slug}
                      </option>
                    );
                  })}
              </select>
            </div>

            {/* Media Gallery Grid */}
            {selectedMediaProject ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-h-[400px] overflow-y-auto pr-1">
                {currentProjectMedia.map((media: any, idx: number) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border bg-card overflow-hidden hover:border-accent/40 transition-all flex flex-col justify-between"
                  >
                    {/* Media Display Area */}
                    <div className="bg-secondary/40 h-32 flex items-center justify-center overflow-hidden border-b border-border/40">
                      {media.type === "image" ? (
                        <img
                          src={media.path}
                          alt={media.filename}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <video
                          src={media.path}
                          controls
                          className="w-full h-full object-contain bg-black"
                        />
                      )}
                    </div>

                    {/* Footer text */}
                    <div className="p-2.5">
                      <div className="text-[10px] font-bold text-primary truncate flex items-center gap-1">
                        {media.type === "image" ? (
                          <ImageIcon className="h-3 w-3 text-blue-500 shrink-0" />
                        ) : (
                          <FileVideo className="h-3 w-3 text-red-500 shrink-0" />
                        )}
                        <span className="truncate">{media.filename}</span>
                      </div>
                      <a
                        href={media.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 text-[9px] font-semibold text-accent hover:underline flex items-center gap-0.5 justify-end"
                      >
                        Open Full <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  </div>
                ))}
                {currentProjectMedia.length === 0 && (
                  <div className="col-span-full py-10 text-center text-xs text-muted-foreground italic">
                    No pictures or videos found in "public/projects/{selectedMediaProject}".
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border/60 p-10 text-center text-xs text-muted-foreground">
                Please select a project from the dropdown list to view all synchronized pictures and
                videos.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Brochure Modal */}
      {showBrochureModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-border/40 pb-3 mb-4">
              <h3 className="font-display font-bold text-primary">
                Confirm Custom Brochure Details
              </h3>
              <button
                onClick={() => setShowBrochureModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAddBrochureSubmit} className="space-y-4">
              <div className="bg-secondary/20 p-3.5 rounded-2xl border border-border/60">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">
                  Selected File
                </label>
                <div className="text-xs font-bold text-accent truncate mt-1">
                  {brochureFile ? brochureFile.name : "No file attached"}
                </div>
                {brochureFile && (
                  <div className="text-[9px] text-muted-foreground font-semibold mt-0.5">
                    {(brochureFile.size / (1024 * 1024)).toFixed(2)} MB PDF Document
                  </div>
                )}
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase">
                  Brochure Title / Display Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Marassi Summer 2026 Factsheet"
                  value={brochureName}
                  onChange={(e) => setBrochureName(e.target.value)}
                  className="w-full mt-1.5 rounded-xl border border-border/60 bg-transparent px-3 py-2 text-sm text-primary placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase">
                  Category / Project Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Emaar (Marassi)"
                  value={brochureCategory}
                  onChange={(e) => setBrochureCategory(e.target.value)}
                  className="w-full mt-1.5 rounded-xl border border-border/60 bg-transparent px-3 py-2 text-sm text-primary placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-border/40 mt-4">
                <Button type="button" variant="ghost" onClick={() => setShowBrochureModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl">
                  Add Brochure Asset
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-border/40 pb-3 mb-4">
              <h3 className="font-display font-bold text-primary">
                Confirm Developer Profile Details
              </h3>
              <button
                onClick={() => setShowProfileModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAddProfileSubmit} className="space-y-4">
              <div className="bg-secondary/20 p-3.5 rounded-2xl border border-border/60">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">
                  Selected File
                </label>
                <div className="text-xs font-bold text-accent truncate mt-1">
                  {profileFile ? profileFile.name : "No file attached"}
                </div>
                {profileFile && (
                  <div className="text-[9px] text-muted-foreground font-semibold mt-0.5">
                    {(profileFile.size / (1024 * 1024)).toFixed(2)} MB PDF Document
                  </div>
                )}
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase">
                  Company / Developer Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Al Ahly Sabbour Developments"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full mt-1.5 rounded-xl border border-border/60 bg-transparent px-3 py-2 text-sm text-primary placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-border/40 mt-4">
                <Button type="button" variant="ghost" onClick={() => setShowProfileModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl">
                  Add Profile Asset
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PDF Previewer Modal */}
      {previewPdfUrl && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-background/95 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-border pb-3 mb-3">
            <div>
              <span className="text-[10px] font-bold text-muted-foreground uppercase">
                Property Atlas PDF Document Viewer
              </span>
              <h3 className="font-display font-bold text-primary text-sm truncate max-w-md">
                {previewPdfTitle}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={previewPdfUrl}
                download={`${previewPdfTitle}.pdf`}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-accent text-accent-foreground px-4 text-xs font-bold hover:bg-accent/90 transition-all shadow-sm"
              >
                <Download className="h-4 w-4" /> Download
              </a>
              <button
                onClick={() => {
                  if (previewPdfUrl.startsWith("blob:")) {
                    URL.revokeObjectURL(previewPdfUrl);
                  }
                  setPreviewPdfUrl(null);
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary hover:bg-secondary/80 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="flex-1 w-full rounded-2xl overflow-hidden border border-border bg-card shadow-inner">
            <iframe
              src={`${previewPdfUrl}#toolbar=0&navpanes=0`}
              className="w-full h-full border-0"
              title="PDF Preview"
            />
          </div>
        </div>
      )}
    </div>
  );
}
