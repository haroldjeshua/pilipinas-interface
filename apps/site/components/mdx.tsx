import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import TokenPalettePreview from "@/components/token-palette-preview";
import { PhAddressInputDemo, MultiStepFlowDemo, BilingualLabelsDemo } from "@/components/pattern-demos";
import {
  BarangayCard,
  BarangayDirectory,
  WeatherBulletin,
  WeatherBulletinFull,
  ServiceStatus,
  ServiceStatusDashboard,
  GovernmentIdInput,
  DisasterAlertBanner,
  DisasterAlertShowcase,
  ElectionResults,
  TransportationSchedule,
  ShowcaseWrapper,
  ThemePreview,
} from "./theme-showcase";

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    BarangayCard,
    BarangayDirectory,
    WeatherBulletin,
    WeatherBulletinFull,
    ServiceStatus,
    ServiceStatusDashboard,
    GovernmentIdInput,
    DisasterAlertBanner,
    DisasterAlertShowcase,
    ElectionResults,
    TransportationSchedule,
    ShowcaseWrapper,
    ThemePreview,
    TokenPalettePreview,
    PhAddressInputDemo,
    MultiStepFlowDemo,
    BilingualLabelsDemo,
    ...components,
  };
}
