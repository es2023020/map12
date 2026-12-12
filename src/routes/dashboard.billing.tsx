import { createFileRoute } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { useState } from "react";
import { CreditCard, Check, Building2, Users, Briefcase } from "lucide-react";

export const Route = createFileRoute("/dashboard/billing")({
  component: BillingPage,
});

const brokerPlans = [
  {
    name: "Free",
    price: "EGP 0",
    period: "forever",
    description: "Ideal for individual starting brokers",
    features: [
      "Up to 10 CRM Client Leads",
      "Live Interactive map (17 areas)",
      "Daily Brief (Standard)",
      "Payment plan calculator (10 runs/mo)",
      "Commission calculator (10 runs/mo)",
      "Compound comparison tool (3 comps, 5/mo)",
    ],
    tier: "Starter" as const,
  },
  {
    name: "Power Broker",
    price: "EGP 299",
    period: "per month",
    description: "For active real estate professionals",
    features: [
      "Up to 200 CRM Client Leads",
      "Live Interactive map (17 areas)",
      "Daily Brief (Personalized)",
      "Unlimited calculators (Payment & Commission)",
      "Unlimited compound comparison",
      "WhatsApp Campaign Sender Engine",
      "Client-share pages (5 active links)",
    ],
    tier: "Pro" as const,
  },
  {
    name: "Power Broker+",
    price: "EGP 599",
    period: "per month",
    description: "For elite agents and team leaders",
    features: [
      "Unlimited CRM Client Leads",
      "Google Calendar & Meet connectors",
      "WhatsApp integration (Priority response)",
      "AI compound / client matching engine",
      "Client-share pages (Unlimited links)",
      "Up to 5 seats / team members",
    ],
    tier: "Agency" as const,
  },
];

const agencyPlans = [
  {
    name: "Agency Pilot",
    price: "EGP 0",
    period: "30 days trial",
    description: "Multi-seat sandbox trial for brokerages",
    features: [
      "Up to 3 broker seats / team members",
      "Shared CRM lead pool & pipeline board",
      "Standard interactive map features",
      "Shared client-share documents folder",
      "Basic admin dashboard & team reports",
    ],
    tier: "Starter" as const,
  },
  {
    name: "Agency Standard",
    price: "EGP 100",
    period: "per agent / month",
    description: "Power tools for growing brokerages",
    features: [
      "EGP 100 per month for every active seat",
      "Unlimited CRM Client Leads",
      "Custom agency branding on share links",
      "Bulk lead assignment & ownership routing",
      "Google Calendar & Meet connectors for all",
      "Priority brokerage support line",
    ],
    tier: "Pro" as const,
  },
  {
    name: "Agency Enterprise",
    price: "EGP 80",
    period: "per agent / month (100+ seats)",
    description: "Property Atlas API & full customization suite",
    features: [
      "EGP 80-90 per seat for major broker groups",
      "Dedicated account manager & support SLA",
      "Custom API integration & lead webhooks",
      "White-label client-facing comparison page",
      "Advanced brokerage activity audits",
    ],
    tier: "Agency" as const,
  },
];

const developerPlans = [
  {
    name: "Standard Project Slot",
    price: "EGP 35,000",
    period: "per day",
    description: "Exclusivity spot for showcasing project",
    features: [
      "Standard interactive map placement pin",
      "Showcase project brochure & documents",
      "Basic page traffic & link-click statistics",
    ],
    tier: "Pro" as const,
  },
  {
    name: "Premium Project Slot",
    price: "EGP 45,000",
    period: "per day",
    description: "Top-tier prominence on Property Atlas map",
    features: [
      "Animated featured pin style on 17 areas map",
      "Include project video brochures & gallery assets",
      "Direct broker recommendation highlight",
      "Detailed lead feedback reports",
    ],
    tier: "Agency" as const,
  },
  {
    name: "Multi-day Package",
    price: "EGP 90,000",
    period: "for 3 consecutive days",
    description: "High-impact launch week package",
    features: [
      "3-day featured placement at a discount",
      "Broker push notification broadcast to 10K+ users",
      "Dedicated listing review in AI Assistant",
      "Co-marketing email feature to active broker list",
    ],
    tier: "Agency" as const,
  },
];

function BillingPage() {
  const user = useStore((s) => s.user);

  const [activeTab, setActiveTab] = useState<"broker" | "agency" | "developer">("broker");
  const [selectedPlan, setSelectedPlan] = useState<any>(brokerPlans[1]);
  const currentPlans =
    activeTab === "broker" ? brokerPlans : activeTab === "agency" ? agencyPlans : developerPlans;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-300">
      {/* Header */}
      <div className="border-b border-border/40 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-primary flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-accent" /> Premium Upgrades &amp; Billing
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse plan information. Payments and upgrades are not available here.
          </p>
        </div>

        {/* Billing Plan Category Tabs */}
        <div className="flex gap-1 rounded-xl bg-secondary/50 p-1 text-xs">
          {[
            { id: "broker", label: "Broker plans", icon: Briefcase },
            { id: "agency", label: "Agency subscriptions", icon: Users },
            { id: "developer", label: "Developer listing", icon: Building2 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                if (tab.id === "broker") setSelectedPlan(brokerPlans[1]);
                else if (tab.id === "agency") setSelectedPlan(agencyPlans[1]);
                else setSelectedPlan(developerPlans[0]);
              }}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-background text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {currentPlans.map((plan) => {
          const isCurrent = activeTab === "broker" && user?.tier === plan.tier;
          const isSelected = selectedPlan.name === plan.name;

          return (
            <div
              key={plan.name}
              className={`rounded-3xl border p-6 flex flex-col justify-between transition-all ${
                isCurrent
                  ? "border-accent bg-accent/5 ring-1 ring-accent"
                  : isSelected
                    ? "border-primary bg-card/80 scale-[1.01] shadow"
                    : "border-border/80 bg-card hover:border-border"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                    {plan.name}
                  </span>
                  {isCurrent && (
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-[9px] font-bold text-accent-foreground uppercase tracking-wider">
                      Current Plan
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold text-primary">
                    {plan.price}
                  </span>
                  <span className="text-xs text-muted-foreground">/ {plan.period}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{plan.description}</p>

                <ul className="mt-5 space-y-2.5 text-xs text-foreground/80">
                  {plan.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-sm text-muted-foreground">
        Payments and billing history are not available here.
      </p>
    </div>
  );
}
