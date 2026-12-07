"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { PwaProvider, usePwa } from "./context";
import { PwaShell } from "./components/PwaShell";
import { HomeView } from "./views/HomeView";
import { InboxView } from "./views/InboxView";
import { CalendarView } from "./views/CalendarView";
import { ContractsView } from "./views/ContractsView";
import { TeamTicketsView } from "./views/TeamTicketsView";

function PwaTabContent() {
  const { activeTab } = usePwa();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        {activeTab === "home" && <HomeView />}
        {activeTab === "inbox" && <InboxView />}
        {activeTab === "calendar" && <CalendarView />}
        {activeTab === "contracts" && <ContractsView />}
        {activeTab === "team" && <TeamTicketsView />}
      </motion.div>
    </AnimatePresence>
  );
}

export function PwaApp() {
  return (
    <PwaProvider>
      <PwaShell>
        <PwaTabContent />
      </PwaShell>
    </PwaProvider>
  );
}
