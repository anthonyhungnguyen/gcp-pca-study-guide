// Memory hooks for the few lists that must be recalled whole or in order.
// Shown on the matching cheat sheet (sheet = CHEAT_SHEETS key) and added to the Daily Review deck.
export const MEMORY_HOOKS = [
  {
    id: "waf-pillars",
    sheet: "requirements",
    title: "The six Well-Architected Framework pillars",
    hook: "CROPSS: farmers grow CROPSS",
    items: [
      "Cost optimization",
      "Reliability",
      "Operational excellence",
      "Performance optimization",
      "Security, privacy, and compliance",
      "Sustainability"
    ]
  },
  {
    id: "finops-order",
    sheet: "finops",
    title: "Rightsizing playbook, in order",
    hook: "AERO-C: get aerodynamic first, Commit last",
    items: [
      "Attribute spend",
      "Eliminate idle waste",
      "Rightsize compute and schedules",
      "Optimize storage and egress",
      "Commit (buy CUDs) last"
    ]
  },
  {
    id: "dr-tiers",
    sheet: "resilience",
    title: "DR tiers, cheapest to fastest",
    hook: "Turn up the oven: the hotter the standby, the faster the recovery and the bigger the bill",
    items: [
      "Cold: hours of RTO, lowest cost",
      "Warm (pilot light): minutes",
      "Hot (active-passive): seconds to minutes",
      "Active-active: near-zero RTO and RPO, highest cost"
    ]
  },
  {
    id: "migration-phases",
    sheet: "migration",
    title: "The four migration phases",
    hook: "A Plane Departs On time",
    items: ["Assess", "Plan", "Deploy", "Optimize"]
  },
  {
    id: "firewall-order",
    sheet: "cloudnet",
    title: "Default firewall evaluation order",
    hook: "Happy Seals Visit Greenland's Rocky Islands",
    items: [
      "Hierarchical firewall policies (organization, then folders)",
      "System (regional) firewall policies, Google-managed",
      "VPC firewall rules",
      "Global network firewall policies",
      "Regional network firewall policies",
      "Implied rules (allow egress, deny ingress)"
    ]
  },
  {
    id: "ai-ladder",
    sheet: "ai",
    title: "The AI decision ladder, cheapest rung first",
    hook: "A Penguin Goes To Tahiti",
    items: [
      "API: a prebuilt AI API",
      "Prompt a Gemini model",
      "Ground it on your data (RAG)",
      "Tune the model",
      "Train your own model"
    ]
  },
  {
    id: "audit-logs",
    sheet: "governance",
    title: "The four Cloud Audit Log streams and defaults",
    hook: "ASPD: Always Save Policy, Data costs extra",
    items: [
      "Admin Activity: always ON, free, 400 days",
      "System Event: always ON, free, 400 days",
      "Policy Denied: ON by default, 30 days",
      "Data Access: OFF by default (except BigQuery), paid, 30 days"
    ]
  },
  {
    id: "support-tiers",
    sheet: "operations",
    title: "Google Cloud Customer Care tiers, lowest to highest",
    hook: "B-S-E-P: Billing, Standard 4h, Enhanced 1h, Premium 15m + TAM",
    items: [
      "Basic: billing and account cases only",
      "Standard: P2 within 4 hours during business hours",
      "Enhanced: P1 within 1 hour, 24/7 coverage",
      "Premium: P1 within 15 minutes, dedicated TAM and Event Management"
    ]
  }
];
