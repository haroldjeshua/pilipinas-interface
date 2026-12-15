"use client";

// ---------------------------------------------------------------------------
// Keyline stroke glyphs for every slot the components look up (see icon-context).
// `icon-context.tsx` imports this map as its default, so the slots always
// resolve; the exported map can also be passed to IconProvider to swap slots.
// All 73 slots are resolved. Names describe roles, not the set's own glyph
// names, so a missing brand mark never becomes a fabricated icon.
// ---------------------------------------------------------------------------

import type { ComponentType } from "react";
import {
  ChevronRight, ChevronDown, X, Copy, Menu, Equal, Dot, Monitor, Sun,
  Moon, PanelTop, Circle, Square, LibraryBig, Clock, Star, Settings, Plus,
  ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Search, Loader, Users, Lock, Mail,
  Bell, Shield, Palette, Lightbulb, Rocket, Heart, Paintbrush, Brain, Globe,
  User, Image, Link, Check, RotateCcw, Play, Pause, Pipette, Home, Message,
  Inbox, PenLine, Scale, SkipForward, CornerDownRight, CornerDownLeft,
  PanelLeft, PanelRight, ChevronsUpDown, MoreHorizontal, MoreVertical,
  Calendar, Folder, SlidersHorizontal, Info, CircleAlert, File, Minus,
  Maximize, Minimize, GripVertical, Tag, Filter, GitBranch, ArrowUpRight, Eye, EyeOff,
  type IconProps,
} from "@keyline-icons/react";
import type { IconComponent, IconComponentProps, IconName } from "@/lib/icon-context";

// Keyline icons take the props our contract already promises. `strokeWidth`
// defaults to 2 so an omitted prop never falls back to the SVG's hairline;
// forwarding it also keeps hover treatments that animate stroke width working.
function keyline(Icon: ComponentType<IconProps>): IconComponent {
  return function KeylineAdapter({ size, strokeWidth = 2, className }: IconComponentProps) {
    return <Icon size={size} strokeWidth={strokeWidth} className={className} />;
  };
}

export const keylineIcons: Record<IconName, IconComponent> = {
  "chevron-right": keyline(ChevronRight),
  "chevron-down": keyline(ChevronDown),
  x: keyline(X),
  copy: keyline(Copy),
  menu: keyline(Menu),
  "menu-09": keyline(Equal),
  dot: keyline(Dot),
  monitor: keyline(Monitor),
  sun: keyline(Sun),
  moon: keyline(Moon),
  "rectangle-horizontal": keyline(PanelTop),
  circle: keyline(Circle),
  square: keyline(Square),
  "square-library": keyline(LibraryBig),
  clock: keyline(Clock),
  star: keyline(Star),
  settings: keyline(Settings),
  plus: keyline(Plus),
  "arrow-left": keyline(ArrowLeft),
  "arrow-right": keyline(ArrowRight),
  "arrow-up": keyline(ArrowUp),
  "arrow-down": keyline(ArrowDown),
  search: keyline(Search),
  loader: keyline(Loader),
  users: keyline(Users),
  lock: keyline(Lock),
  mail: keyline(Mail),
  bell: keyline(Bell),
  shield: keyline(Shield),
  palette: keyline(Palette),
  lightbulb: keyline(Lightbulb),
  rocket: keyline(Rocket),
  heart: keyline(Heart),
  paintbrush: keyline(Paintbrush),
  brain: keyline(Brain),
  globe: keyline(Globe),
  user: keyline(User),
  image: keyline(Image),
  link: keyline(Link),
  check: keyline(Check),
  "rotate-ccw": keyline(RotateCcw),
  play: keyline(Play),
  eye: keyline(Eye),
  "eye-off": keyline(EyeOff),
  pause: keyline(Pause),
  pipette: keyline(Pipette),
  home: keyline(Home),
  "message-circle": keyline(Message),
  inbox: keyline(Inbox),
  pencil: keyline(PenLine),
  scaling: keyline(Scale),
  "skip-forward": keyline(SkipForward),
  "corner-down-right": keyline(CornerDownRight),
  "corner-down-left": keyline(CornerDownLeft),
  "panel-left": keyline(PanelLeft),
  "panel-right": keyline(PanelRight),
  "chevrons-up-down": keyline(ChevronsUpDown),
  "more-horizontal": keyline(MoreHorizontal),
  "more-vertical": keyline(MoreVertical),
  calendar: keyline(Calendar),
  folder: keyline(Folder),
  "sliders-horizontal": keyline(SlidersHorizontal),
  info: keyline(Info),
  "circle-alert": keyline(CircleAlert),
  file: keyline(File),
  minus: keyline(Minus),
  maximize: keyline(Maximize),
  minimize: keyline(Minimize),
  "grip-vertical": keyline(GripVertical),
  tag: keyline(Tag),
  filter: keyline(Filter),
  // No brand mark in the set: a neutral source glyph fills the role.
  github: keyline(GitBranch),
  external: keyline(ArrowUpRight),
};
