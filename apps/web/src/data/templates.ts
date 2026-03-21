export type TemplateCategory =
  | "newsletter"
  | "promo"
  | "onboarding"
  | "transactional"
  | "announcement"
  | "minimal";

export interface TemplateDesignDetails {
  layout: "single-column" | "multi-column" | "hybrid";
  blocks: string[];
  primaryColor: string;
  bestFor: string[];
  sections: number;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  tags: string[];
  design: TemplateDesignDetails;
  /** Optional preview image URL; placeholder used if missing */
  previewUrl?: string;
}

export const TEMPLATE_CATEGORIES: { value: TemplateCategory; label: string }[] = [
  { value: "newsletter", label: "Newsletter" },
  { value: "promo", label: "Promo" },
  { value: "onboarding", label: "Onboarding" },
  { value: "transactional", label: "Transactional" },
  { value: "announcement", label: "Announcement" },
  { value: "minimal", label: "Minimal" },
];

export const templates: Template[] = [
  {
    id: "welcome-series",
    name: "Welcome series",
    description: "Clean welcome email with hero, CTA, and footer. Perfect for new signups.",
    category: "onboarding",
    tags: ["welcome", "onboarding", "single-cta"],
    design: {
      layout: "single-column",
      blocks: ["Header", "Hero image", "Heading + body", "Button", "Footer"],
      primaryColor: "#d4a574",
      bestFor: ["New user onboarding", "SaaS welcome", "Product intro"],
      sections: 5,
    },
  },
  {
    id: "weekly-digest",
    name: "Weekly digest",
    description: "Multi-section newsletter layout with featured content and links.",
    category: "newsletter",
    tags: ["newsletter", "digest", "links"],
    design: {
      layout: "multi-column",
      blocks: ["Logo header", "Featured block", "2-column links", "Social", "Unsubscribe"],
      primaryColor: "#0ea5e9",
      bestFor: ["Weekly updates", "Content roundups", "Community digests"],
      sections: 6,
    },
  },
  {
    id: "flash-sale",
    name: "Flash sale",
    description: "High-contrast promo with urgency. Built for limited-time offers.",
    category: "promo",
    tags: ["sale", "promo", "urgency", "cta"],
    design: {
      layout: "single-column",
      blocks: ["Badge", "Headline", "Countdown", "Product grid", "Button", "Footer"],
      primaryColor: "#dc2626",
      bestFor: ["Sales", "Product launches", "Limited offers"],
      sections: 6,
    },
  },
  {
    id: "order-confirmation",
    name: "Order confirmation",
    description: "Transactional layout with order summary and next steps.",
    category: "transactional",
    tags: ["order", "receipt", "transactional"],
    design: {
      layout: "single-column",
      blocks: ["Header", "Order summary", "Line items", "Support CTA", "Footer"],
      primaryColor: "#059669",
      bestFor: ["E-commerce", "Order receipts", "Confirmations"],
      sections: 5,
    },
  },
  {
    id: "product-launch",
    name: "Product launch",
    description: "Announcement-style email with big hero and clear CTA.",
    category: "announcement",
    tags: ["launch", "announcement", "product"],
    design: {
      layout: "single-column",
      blocks: ["Preheader", "Hero image", "Headline", "Body", "Primary CTA", "Footer"],
      primaryColor: "#7c3aed",
      bestFor: ["Product launches", "Feature announcements", "Company news"],
      sections: 6,
    },
  },
  {
    id: "simple-text",
    name: "Simple text",
    description: "Minimal, text-first email. No images, maximum readability.",
    category: "minimal",
    tags: ["minimal", "text", "plain"],
    design: {
      layout: "single-column",
      blocks: ["Header", "Body text", "Link", "Footer"],
      primaryColor: "#171717",
      bestFor: ["Updates", "Plain text feel", "High deliverability"],
      sections: 4,
    },
  },
  {
    id: "event-invite",
    name: "Event invite",
    description: "Event or webinar invite with date, place, and register CTA.",
    category: "announcement",
    tags: ["event", "webinar", "invite"],
    design: {
      layout: "hybrid",
      blocks: ["Header", "Event image", "Date & venue", "Agenda", "Register button", "Footer"],
      primaryColor: "#ea580c",
      bestFor: ["Webinars", "Events", "Registrations"],
      sections: 6,
    },
  },
  {
    id: "re-engagement",
    name: "Re-engagement",
    description: "Friendly win-back email with incentive and single CTA.",
    category: "promo",
    tags: ["win-back", "re-engagement", "offer"],
    design: {
      layout: "single-column",
      blocks: ["Header", "Personalized copy", "Offer block", "CTA", "Footer"],
      primaryColor: "#d4a574",
      bestFor: ["Win-back", "Dormant users", "Special offers"],
      sections: 5,
    },
  },
];
