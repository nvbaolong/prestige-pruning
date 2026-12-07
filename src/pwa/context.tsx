"use client";

import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import {
  ALL_WORKSPACE,
  INITIAL_BUSINESSES,
  buildInitialData,
  formatLocalISO,
} from "./data";
import {
  AgendaItem,
  AgendaItemStatus,
  AppNotification,
  BusinessId,
  BusinessOperationalMode,
  BusinessWorkspace,
  CalendarEventItem,
  ConnectedAccount,
  ContractAttachment,
  ContractRecord,
  ContractStatus,
  InboxThread,
  PwaTab,
  StaffMember,
  TicketItem,
  TicketStatus,
} from "./types";

export interface WorkspaceBadgeCounts {
  todoCount: number;
  unreadInbox: number;
  openTickets: number;
  pendingContracts: number;
  totalBadge: number;
}

interface PwaContextValue {
  businesses: BusinessWorkspace[];
  activeBusinessId: BusinessId;
  activeWorkspace: BusinessWorkspace;
  setActiveBusinessId: (id: BusinessId) => void;
  addBusinessWorkspace: (name: string, tagline: string, accentHex: string) => void;

  activeTab: PwaTab;
  setActiveTab: (tab: PwaTab) => void;

  todayISO: string;
  selectedDateISO: string;
  setSelectedDateISO: (iso: string) => void;

  leftDrawerOpen: boolean;
  setLeftDrawerOpen: (open: boolean) => void;
  notifDrawerOpen: boolean;
  setNotifDrawerOpen: (open: boolean) => void;

  operationalMode: BusinessOperationalMode;
  setOperationalMode: (mode: BusinessOperationalMode) => void;
  cycleBusinessStatusLabel: (bizId: string) => void;

  agenda: AgendaItem[];
  toggleAgendaStatus: (id: string) => void;
  setAgendaItemStatus: (id: string, status: AgendaItemStatus) => void;
  addAgendaItem: (item: Omit<AgendaItem, "id">) => void;

  inbox: InboxThread[];
  markThreadRead: (id: string) => void;
  replyToThread: (id: string, body: string) => void;
  convertThreadToJob: (thread: InboxThread) => void;
  convertThreadToTicket: (thread: InboxThread) => void;

  accounts: ConnectedAccount[];
  toggleAccountConnection: (id: string) => void;
  syncAllExternalSources: () => void;
  isSyncing: boolean;
  lastGlobalSyncLabel: string;

  calendarEvents: CalendarEventItem[];
  addCalendarEvent: (ev: Omit<CalendarEventItem, "id">) => void;
  updateCalendarEventStatus: (
    id: string,
    status: CalendarEventItem["status"]
  ) => void;

  contracts: ContractRecord[];
  addContract: (
    record: Omit<ContractRecord, "id" | "code">
  ) => void;
  updateContractStatus: (id: string, status: ContractStatus, signedBy?: string) => void;
  toggleContractMilestone: (contractId: string, milestoneId: string) => void;
  attachFilesToContract: (contractId: string, files: ContractAttachment[]) => void;

  staff: StaffMember[];
  updateStaffStatus: (id: string, status: StaffMember["status"]) => void;
  addStaffMember: (member: Omit<StaffMember, "id">) => void;

  tickets: TicketItem[];
  addTicket: (ticket: Omit<TicketItem, "id" | "code" | "createdAt" | "comments">) => void;
  updateTicketStatus: (id: string, status: TicketStatus) => void;
  addTicketComment: (id: string, author: string, text: string) => void;

  notifications: AppNotification[];
  unreadNotificationsCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  getWorkspaceCounts: (bizId: BusinessId) => WorkspaceBadgeCounts;
  getBusinessById: (bizId: string) => BusinessWorkspace;
}

const PwaContext = createContext<PwaContextValue | null>(null);

const STATUS_PRESETS: Record<string, { label: string; mode: BusinessOperationalMode }[]> = {
  pruning: [
    { label: "On-site · 2 crane & climbing crews", mode: "on_site_focus" },
    { label: "Storm response · Urgent call-outs", mode: "urgent_todo" },
    { label: "Quoting & client inspections", mode: "client_intake" },
    { label: "Standard operations · All items", mode: "all_activity" },
  ],
  "home-trees": [
    { label: "High demand · Seasonal hedge bookings", mode: "client_intake" },
    { label: "Field runs · Quiet battery fleet active", mode: "on_site_focus" },
    { label: "Action required · Quotes & reminders", mode: "urgent_todo" },
    { label: "Standard operations · All items", mode: "all_activity" },
  ],
  reports: [
    { label: "Deadline focus · 4 council submissions", mode: "urgent_todo" },
    { label: "Field survey · TPZ & TRAQ inspections", mode: "on_site_focus" },
    { label: "Architect & planner intake", mode: "client_intake" },
    { label: "Standard consulting · All items", mode: "all_activity" },
  ],
};

const STATIC_SEED_DATE = new Date(2026, 11, 7);

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const [anchorDate, setAnchorDate] = useState<Date>(STATIC_SEED_DATE);
  const todayISO = useMemo(() => formatLocalISO(anchorDate), [anchorDate]);
  const initialBundle = useMemo(() => buildInitialData(anchorDate), [anchorDate]);

  const [businesses, setBusinesses] = useState<BusinessWorkspace[]>(INITIAL_BUSINESSES);
  const [activeBusinessId, setActiveBusinessIdState] = useState<BusinessId>("all");
  const [activeTab, setActiveTab] = useState<PwaTab>("home");
  const [selectedDateISO, setSelectedDateISO] = useState<string>(
    formatLocalISO(STATIC_SEED_DATE)
  );

  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);

  const [modeByBiz, setModeByBiz] = useState<Record<string, BusinessOperationalMode>>({
    all: "all_activity",
    pruning: "all_activity",
    "home-trees": "all_activity",
    reports: "all_activity",
  });

  const [agenda, setAgenda] = useState<AgendaItem[]>(initialBundle.agenda);
  const [inbox, setInbox] = useState<InboxThread[]>(initialBundle.inbox);
  const [accounts, setAccounts] = useState<ConnectedAccount[]>(initialBundle.accounts);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEventItem[]>(
    initialBundle.calendarEvents
  );
  const [contracts, setContracts] = useState<ContractRecord[]>(initialBundle.contracts);
  const [staff, setStaff] = useState<StaffMember[]>(initialBundle.staff);
  const [tickets, setTickets] = useState<TicketItem[]>(initialBundle.tickets);
  const [notifications, setNotifications] = useState<AppNotification[]>(
    initialBundle.notifications
  );

  // Sync to client's real local date on mount without blocking Next.js 16 static prerender
  useEffect(() => {
    const now = new Date();
    const realToday = formatLocalISO(now);
    if (realToday !== formatLocalISO(STATIC_SEED_DATE)) {
      const fresh = buildInitialData(now);
      setAnchorDate(now);
      setSelectedDateISO(realToday);
      setAgenda(fresh.agenda);
      setInbox(fresh.inbox);
      setCalendarEvents(fresh.calendarEvents);
      setContracts(fresh.contracts);
    }
  }, []);

  const [isSyncing, setIsSyncing] = useState(false);
  const [lastGlobalSyncLabel, setLastGlobalSyncLabel] = useState("Synced just now");

  // Register Service Worker for PWA installability & push notifications
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch(() => undefined);
    }
  }, []);

  const activeWorkspace = useMemo(() => {
    if (activeBusinessId === "all") return ALL_WORKSPACE;
    return businesses.find((b) => b.id === activeBusinessId) || ALL_WORKSPACE;
  }, [activeBusinessId, businesses]);

  // Keep browser <meta name="theme-color"> in clean Light Mode
  useEffect(() => {
    if (typeof document === "undefined") return;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "#f6f5f0");
  }, [activeWorkspace]);

  const setActiveBusinessId = (id: BusinessId) => {
    setActiveBusinessIdState(id);
  };

  const operationalMode = modeByBiz[activeBusinessId] || "all_activity";
  const setOperationalMode = (mode: BusinessOperationalMode) => {
    setModeByBiz((prev) => ({ ...prev, [activeBusinessId]: mode }));
  };

  const cycleBusinessStatusLabel = (bizId: string) => {
    if (bizId === "all") {
      const order: BusinessOperationalMode[] = [
        "all_activity",
        "urgent_todo",
        "on_site_focus",
        "client_intake",
      ];
      const next = order[(order.indexOf(operationalMode) + 1) % order.length];
      setOperationalMode(next);
      return;
    }
    const presets = STATUS_PRESETS[bizId];
    if (!presets) return;
    setBusinesses((prev) =>
      prev.map((b) => {
        if (b.id !== bizId) return b;
        const idx = presets.findIndex((p) => p.label === b.operationalStatusLabel);
        const nextPreset = presets[(idx + 1) % presets.length];
        setModeByBiz((m) => ({ ...m, [bizId]: nextPreset.mode }));
        return {
          ...b,
          operationalStatusLabel: nextPreset.label,
          defaultFilterMode: nextPreset.mode,
        };
      })
    );
  };

  const addBusinessWorkspace = (name: string, tagline: string, accentHex: string) => {
    const slug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || `biz-${Date.now()}`;
    const newBiz: BusinessWorkspace = {
      id: slug,
      name,
      shortName: name.replace(/^Prestige\s+/i, ""),
      tagline: tagline || "Custom Business Workspace",
      handle: slug,
      websitePath: "/",
      logoSrc: "/assets/logo-double-p.svg",
      operationalStatusLabel: "Active workspace",
      defaultFilterMode: "all_activity",
      iconType: "tree",
      theme: {
        accent: accentHex,
        accentStrong: accentHex,
        accentOnDark: accentHex,
        onAccent: "#ffffff",
        onAccentOnDark: "#14271c",
        dark: "#18221d",
        darkSecondary: "#24332b",
        soft: `${accentHex}20`,
        softBorder: `${accentHex}55`,
        badgeText: "#17201a",
        auraTop: `${accentHex}40`,
        auraSecondary: `${accentHex}18`,
      },
    };
    setBusinesses((prev) => [...prev, newBiz]);
    setActiveBusinessIdState(newBiz.id);
  };

  const getBusinessById = (bizId: string): BusinessWorkspace => {
    if (bizId === "all") return ALL_WORKSPACE;
    return businesses.find((b) => b.id === bizId) || businesses[0] || ALL_WORKSPACE;
  };

  const getWorkspaceCounts = (bizId: BusinessId): WorkspaceBadgeCounts => {
    const match = (itemBiz: string) => bizId === "all" || itemBiz === bizId;
    const todoCount = agenda.filter(
      (a) => match(a.businessId) && (a.kind === "task" || a.kind === "email") && a.status !== "done"
    ).length;
    const unreadInbox = inbox.filter((t) => match(t.businessId) && t.unread).length;
    const openTickets = tickets.filter(
      (t) => match(t.businessId) && t.status !== "resolved"
    ).length;
    const pendingContracts = contracts.filter(
      (c) => match(c.businessId) && c.status === "awaiting_signature"
    ).length;

    return {
      todoCount,
      unreadInbox,
      openTickets,
      pendingContracts,
      totalBadge: todoCount + unreadInbox + openTickets,
    };
  };

  const toggleAgendaStatus = (id: string) => {
    setAgenda((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "done" ? "pending" : "done" }
          : item
      )
    );
  };

  const setAgendaItemStatus = (id: string, status: AgendaItemStatus) => {
    setAgenda((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const addAgendaItem = (item: Omit<AgendaItem, "id">) => {
    const newItem: AgendaItem = {
      ...item,
      id: `ag-${Date.now()}`,
    };
    setAgenda((prev) => [newItem, ...prev]);
    if (item.kind === "job") {
      setCalendarEvents((prev) => [
        {
          id: `cal-${Date.now()}`,
          businessId: item.businessId,
          dateISO: item.dateISO,
          startTime: item.time,
          endTime: item.endTime || "12:00",
          title: item.title,
          clientName: item.clientName || "Direct Booking",
          address: item.location || "Melbourne NE",
          suburb: item.location?.split(",")[1]?.trim() || "Eltham",
          source: "accepted_job",
          status: "confirmed",
          feeLabel: item.valueLabel,
          crewNames: ["Assigned Crew"],
          equipment: ["Standard Kit"],
          notes: item.notes || item.subtitle,
        },
        ...prev,
      ]);
    }
  };

  const markThreadRead = (id: string) => {
    setInbox((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unread: false } : t))
    );
  };

  const replyToThread = (id: string, body: string) => {
    if (!body.trim()) return;
    setInbox((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        return {
          ...t,
          unread: false,
          preview: `You: ${body.trim()}`,
          timestamp: "Just now",
          messages: [
            ...t.messages,
            {
              id: `msg-${Date.now()}`,
              sender: "team",
              authorName: "You (Prestige Hub)",
              timestamp: "Just now",
              body: body.trim(),
            },
          ],
        };
      })
    );
  };

  const convertThreadToJob = (thread: InboxThread) => {
    const newEvent: CalendarEventItem = {
      id: `cal-${Date.now()}`,
      businessId: thread.businessId,
      dateISO: selectedDateISO,
      startTime: "14:00",
      endTime: "15:30",
      title: thread.subject,
      clientName: thread.senderName,
      address: thread.suburb,
      suburb: thread.suburb,
      source: "accepted_job",
      status: "confirmed",
      feeLabel: thread.estimatedValue || "Quote Inspection",
      crewNames: ["Callum R."],
      equipment: ["Inspection & Quote Kit"],
      notes: `Converted from ${thread.accountLabel}: ${thread.preview}`,
    };
    setCalendarEvents((prev) => [newEvent, ...prev]);
    setAgenda((prev) => [
      {
        id: `ag-${Date.now()}`,
        businessId: thread.businessId,
        dateISO: selectedDateISO,
        time: "14:00",
        endTime: "15:30",
        kind: "job",
        title: thread.subject,
        subtitle: `${thread.senderName} · Converted from Inbox`,
        location: thread.suburb,
        clientName: thread.senderName,
        valueLabel: thread.estimatedValue,
        status: "pending",
        sourceLabel: "Inbox → Job",
      },
      ...prev,
    ]);
    markThreadRead(thread.id);
  };

  const convertThreadToTicket = (thread: InboxThread) => {
    const code = `TCK-${111 + tickets.length}`;
    const newTicket: TicketItem = {
      id: `tck-${Date.now()}`,
      code,
      businessId: thread.businessId,
      title: `${thread.senderName}: ${thread.subject}`,
      description: thread.messages[thread.messages.length - 1]?.body || thread.preview,
      category: "client_issue",
      priority: "high",
      status: "open",
      assigneeId: staff[0]?.id || "st-1",
      reporterName: "Inbox Auto-Desk",
      suburb: thread.suburb,
      createdAt: "Just now",
      comments: [],
    };
    setTickets((prev) => [newTicket, ...prev]);
    markThreadRead(thread.id);
  };

  const toggleAccountConnection = (id: string) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              connected: !a.connected,
              lastSynced: !a.connected ? "Just now" : "Paused",
            }
          : a
      )
    );
  };

  const syncAllExternalSources = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setTimeout(() => {
      setAccounts((prev) =>
        prev.map((a) => (a.connected ? { ...a, lastSynced: "Just now" } : a))
      );
      setLastGlobalSyncLabel("Google, iCal & Mail synced just now");
      setIsSyncing(false);
    }, 850);
  };

  const addCalendarEvent = (ev: Omit<CalendarEventItem, "id">) => {
    const created: CalendarEventItem = { ...ev, id: `cal-${Date.now()}` };
    setCalendarEvents((prev) => [created, ...prev]);
    setAgenda((prev) => [
      {
        id: `ag-${Date.now()}`,
        businessId: ev.businessId,
        dateISO: ev.dateISO,
        time: ev.startTime,
        endTime: ev.endTime,
        kind: "job",
        title: ev.title,
        subtitle: `${ev.clientName} · ${ev.crewNames.join(", ")}`,
        location: `${ev.address}, ${ev.suburb}`,
        clientName: ev.clientName,
        valueLabel: ev.feeLabel,
        status: ev.status === "completed" ? "done" : "pending",
        sourceLabel:
          ev.source === "google_calendar" ? "Google Calendar" : "Booked Job",
      },
      ...prev,
    ]);
  };

  const updateCalendarEventStatus = (
    id: string,
    status: CalendarEventItem["status"]
  ) => {
    setCalendarEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status } : ev))
    );
  };

  const addContract = (record: Omit<ContractRecord, "id" | "code">) => {
    const code = `CTR-${201 + contracts.length}`;
    setContracts((prev) => [
      {
        ...record,
        id: `ctr-${Date.now()}`,
        code,
      },
      ...prev,
    ]);
  };

  const updateContractStatus = (
    id: string,
    status: ContractStatus,
    signedBy?: string
  ) => {
    setContracts((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status,
              signedBy:
                status === "signed"
                  ? signedBy || `${c.clientName} (e-Signed)`
                  : c.signedBy,
            }
          : c
      )
    );
  };

  const toggleContractMilestone = (contractId: string, milestoneId: string) => {
    setContracts((prev) =>
      prev.map((c) => {
        if (c.id !== contractId) return c;
        return {
          ...c,
          milestones: c.milestones.map((m) =>
            m.id === milestoneId ? { ...m, done: !m.done } : m
          ),
        };
      })
    );
  };

  const attachFilesToContract = (
    contractId: string,
    files: ContractAttachment[]
  ) => {
    setContracts((prev) =>
      prev.map((c) =>
        c.id === contractId
          ? { ...c, attachments: [...files, ...c.attachments] }
          : c
      )
    );
  };

  const updateStaffStatus = (id: string, status: StaffMember["status"]) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  const addStaffMember = (member: Omit<StaffMember, "id">) => {
    setStaff((prev) => [{ ...member, id: `st-${Date.now()}` }, ...prev]);
  };

  const addTicket = (
    ticket: Omit<TicketItem, "id" | "code" | "createdAt" | "comments">
  ) => {
    const code = `TCK-${108 + tickets.length}`;
    setTickets((prev) => [
      {
        ...ticket,
        id: `tck-${Date.now()}`,
        code,
        createdAt: "Just now",
        comments: [],
      },
      ...prev,
    ]);
  };

  const updateTicketStatus = (id: string, status: TicketStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  const addTicketComment = (id: string, author: string, text: string) => {
    if (!text.trim()) return;
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              comments: [
                ...t.comments,
                {
                  id: `cm-${Date.now()}`,
                  author,
                  time: "Just now",
                  text: text.trim(),
                },
              ],
            }
          : t
      )
    );
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const unreadNotificationsCount = useMemo(() => {
    return notifications.filter(
      (n) =>
        n.unread &&
        (activeBusinessId === "all" || n.businessId === activeBusinessId)
    ).length;
  }, [notifications, activeBusinessId]);

  return (
    <PwaContext.Provider
      value={{
        businesses,
        activeBusinessId,
        activeWorkspace,
        setActiveBusinessId,
        addBusinessWorkspace,
        activeTab,
        setActiveTab,
        todayISO,
        selectedDateISO,
        setSelectedDateISO,
        leftDrawerOpen,
        setLeftDrawerOpen,
        notifDrawerOpen,
        setNotifDrawerOpen,
        operationalMode,
        setOperationalMode,
        cycleBusinessStatusLabel,
        agenda,
        toggleAgendaStatus,
        setAgendaItemStatus,
        addAgendaItem,
        inbox,
        markThreadRead,
        replyToThread,
        convertThreadToJob,
        convertThreadToTicket,
        accounts,
        toggleAccountConnection,
        syncAllExternalSources,
        isSyncing,
        lastGlobalSyncLabel,
        calendarEvents,
        addCalendarEvent,
        updateCalendarEventStatus,
        contracts,
        addContract,
        updateContractStatus,
        toggleContractMilestone,
        attachFilesToContract,
        staff,
        updateStaffStatus,
        addStaffMember,
        tickets,
        addTicket,
        updateTicketStatus,
        addTicketComment,
        notifications,
        unreadNotificationsCount,
        markNotificationRead,
        markAllNotificationsRead,
        getWorkspaceCounts,
        getBusinessById,
      }}
    >
      {children}
    </PwaContext.Provider>
  );
}

export function usePwa() {
  const ctx = useContext(PwaContext);
  if (!ctx) throw new Error("usePwa must be used inside PwaProvider");
  return ctx;
}
