export type BusinessId = string; // "all" | "pruning" | "home-trees" | "reports" | custom

export type PwaTab = "home" | "inbox" | "calendar" | "contracts" | "team";

export type BusinessOperationalMode =
  | "all_activity"
  | "on_site_focus"
  | "client_intake"
  | "urgent_todo";

export interface BusinessTheme {
  accent: string;
  accentStrong: string;
  accentOnDark: string;
  onAccent: string;
  onAccentOnDark: string;
  dark: string;
  darkSecondary: string;
  soft: string;
  softBorder: string;
  badgeText: string;
  auraTop: string;
  auraSecondary: string;
}

export interface BusinessWorkspace {
  id: BusinessId;
  name: string;
  shortName: string;
  tagline: string;
  handle: string;
  websitePath: string;
  logoSrc: string;
  operationalStatusLabel: string;
  defaultFilterMode: BusinessOperationalMode;
  iconType: "tree" | "hedge" | "report" | "grid";
  theme: BusinessTheme;
}

export type AgendaItemKind = "task" | "job" | "meeting" | "email";
export type AgendaItemStatus = "pending" | "in_progress" | "done";

export interface AgendaItem {
  id: string;
  businessId: string;
  dateISO: string; // YYYY-MM-DD
  time: string;
  endTime?: string;
  kind: AgendaItemKind;
  title: string;
  subtitle: string;
  location?: string;
  clientName?: string;
  valueLabel?: string;
  priority?: "urgent" | "high" | "normal";
  status: AgendaItemStatus;
  sourceLabel?: string;
  assigneeIds?: string[];
  notes?: string;
}

export type InboxChannel =
  | "website_chat"
  | "website_quote"
  | "email"
  | "google_business"
  | "sms";

export interface InboxReply {
  id: string;
  sender: "client" | "team";
  authorName: string;
  timestamp: string;
  body: string;
}

export interface InboxThread {
  id: string;
  businessId: string;
  channel: InboxChannel;
  accountLabel: string;
  senderName: string;
  senderContact: string;
  suburb: string;
  subject: string;
  preview: string;
  timestamp: string;
  dateISO: string;
  unread: boolean;
  starred?: boolean;
  estimatedValue?: string;
  attachments?: string[];
  messages: InboxReply[];
}

export interface ConnectedAccount {
  id: string;
  provider: "gmail" | "outlook" | "website" | "google_cal" | "ical" | "gmb";
  label: string;
  handle: string;
  businessScope: "all" | string;
  connected: boolean;
  lastSynced: string;
}

export type CalendarSyncSource =
  | "accepted_job"
  | "google_calendar"
  | "apple_ical"
  | "council_portal";

export interface CalendarEventItem {
  id: string;
  businessId: string;
  dateISO: string;
  startTime: string;
  endTime: string;
  title: string;
  clientName: string;
  address: string;
  suburb: string;
  source: CalendarSyncSource;
  status: "confirmed" | "on_site" | "completed" | "tentative";
  feeLabel?: string;
  crewNames: string[];
  equipment: string[];
  notes: string;
}

export type ContractStatus =
  | "draft"
  | "awaiting_signature"
  | "signed"
  | "completed";

export type ContractCategory =
  | "service_agreement"
  | "council_permit"
  | "strata_retainer"
  | "swms_compliance";

export interface ContractAttachment {
  id: string;
  name: string;
  sizeLabel: string;
  uploadedAt: string;
  type: "pdf" | "image" | "doc";
}

export interface ContractMilestone {
  id: string;
  label: string;
  amountLabel: string;
  done: boolean;
}

export interface ContractRecord {
  id: string;
  code: string;
  businessId: string;
  title: string;
  clientName: string;
  clientEmail: string;
  suburb: string;
  category: ContractCategory;
  status: ContractStatus;
  valueAud: number;
  createdDate: string;
  dueDate: string;
  signedBy?: string;
  complianceChecks: {
    swmsReady: boolean;
    insuranceAttached: boolean;
    permitVerified: boolean;
  };
  milestones: ContractMilestone[];
  attachments: ContractAttachment[];
  notes: string;
}

export interface StaffMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  businessIds: string[];
  status: "on_site" | "available" | "in_transit" | "off_duty";
  phone: string;
  email: string;
  currentLocation: string;
  vehicleLabel: string;
  certifications: string[];
  completedJobsWeek: number;
  avatarBg: string;
}

export type TicketPriority = "urgent" | "high" | "normal";
export type TicketStatus = "open" | "in_progress" | "resolved";
export type TicketCategory =
  | "equipment"
  | "safety_hazard"
  | "client_issue"
  | "permit_rfi";

export interface TicketComment {
  id: string;
  author: string;
  time: string;
  text: string;
}

export interface TicketItem {
  id: string;
  code: string;
  businessId: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  assigneeId: string;
  reporterName: string;
  suburb?: string;
  createdAt: string;
  comments: TicketComment[];
}

export interface AppNotification {
  id: string;
  businessId: string;
  title: string;
  body: string;
  timeLabel: string;
  unread: boolean;
  targetTab: PwaTab;
  detailHref?: string;
  kind: "quote" | "sync" | "contract" | "ticket" | "task";
}
