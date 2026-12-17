"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useIcons } from "@/lib/icon-context";

export function SegmentedControlDemo() {
  const [density, setDensity] = useState("default");
  return (
    <SegmentedControl
      label="Density"
      options={[
        { value: "compact", label: "Compact" },
        { value: "default", label: "Default" },
        { value: "spacious", label: "Spacious" },
      ]}
      value={density}
      onChange={setDensity}
    />
  );
}

export function SegmentedControlIconDemo() {
  const icons = useIcons();
  const HomeIcon = icons.home;
  const FileIcon = icons.file;
  const BellIcon = icons.bell;
  const [section, setSection] = useState("home");

  return (
    <SegmentedControl
      label="Section"
      options={[
        { value: "home", label: "Home", icon: <HomeIcon size={15} strokeWidth={2} /> },
        { value: "records", label: "Records", icon: <FileIcon size={15} strokeWidth={2} /> },
        { value: "alerts", label: "Alerts", icon: <BellIcon size={15} strokeWidth={2} /> },
      ]}
      value={section}
      onChange={setSection}
    />
  );
}
