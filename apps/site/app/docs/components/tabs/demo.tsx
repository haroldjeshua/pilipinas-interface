"use client";

import { useState } from "react";
import { Tabs, TabsItem, TabsPanel } from "@/components/ui/tabs";
import { useIcons, type IconName } from "@/lib/icon-context";

const TABS: { label: string; icon: IconName; body: string }[] = [
  { label: "Details", icon: "file", body: "Applicant name, reference number and submission date." },
  { label: "Requirements", icon: "check", body: "One valid ID and a proof of address are required." },
  { label: "Status", icon: "clock", body: "We are checking your documents. This usually takes a few days." },
];

export function TabsDemo() {
  const [selected, setSelected] = useState(0);
  const icons = useIcons();

  return (
    <div className="not-typeset w-full max-w-lg">
      <Tabs selectedIndex={selected} onSelect={setSelected} idPrefix="docs-tabs">
        {TABS.map((tab, index) => (
          <TabsItem key={tab.label} index={index} label={tab.label} icon={icons[tab.icon]} />
        ))}
      </Tabs>
      {TABS.map((tab, index) => (
        <TabsPanel key={tab.label} index={index} selectedIndex={selected} idPrefix="docs-tabs">
          <p className="m-0 p-4 text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
            {tab.body}
          </p>
        </TabsPanel>
      ))}
    </div>
  );
}
