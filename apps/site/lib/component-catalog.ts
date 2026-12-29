// Copyable examples and install commands for the component docs. Kept beside
// the docs shell so every page shares one snippet source and one right rail.

export interface ComponentDocEntry {
  title: string;
  /** Site-only examples have no registry item and therefore no install command. */
  install?: string;
  code: string;
  brief: string;
}

const install = (name: string) => `npx shadcn@latest add @pilipinas/${name}`;
const brief = (slug: string) =>
  `Read components/ui/${slug}.tsx and explain its props, states, composition, accessibility, and the Foundations it depends on. Do not invent variants.`;

export const COMPONENT_DOCS: Record<string, ComponentDocEntry> = {
  alert: {
    title: "Alert",
    install: install("alert"),
    code: `<Alert variant="default">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Schedules are posted at the barangay hall</AlertTitle>
    <AlertDescription>Most provinces finish the caravan round in two weekends.</AlertDescription>
  </AlertContent>
</Alert>`,
    brief: brief("alert"),
  },
  sheet: {
    title: "Sheet",
    install: install("sheet"),
    code: `<Sheet side="right">
  <SheetTrigger render={<Button>Open details</Button>} />
  <SheetContent size="sm">
    <SheetHeader>
      <SheetTitle>Reference details</SheetTitle>
      <SheetDescription>Shown in a panel from the side.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
    brief: brief("sheet"),
  },
  "file-upload": {
    title: "File Upload",
    install: install("file-upload"),
    code: `<FileUpload
  label="Supporting document"
  description="PDF or image, up to 5 MB."
  accept=".pdf,image/*"
  maxSize={5 * 1024 * 1024}
  value={files}
  onChange={setFiles}
/>
<FileUpload variant="dropzone" label="Add launch assets" accept="image/*" />`,
    brief: brief("file-upload"),
  },
  "date-picker": {
    title: "Date Picker",
    install: install("date-picker"),
    code: `<DatePicker
  aria-label="Petsa ng aplikasyon"
  value={date}
  onValueChange={setDate}
  locale="fil-PH"
/>
<DatePicker variant="ghost" aria-label="Date" locale="en-PH" numberOfMonths={2} />`,
    brief: brief("date-picker"),
  },
  "empty-state": {
    title: "Empty State",
    install: install("empty-state"),
    code: `<EmptyState
  variant="spot"
  title="No applications yet"
  description="Start an application and it will appear here."
  action={<Button size="compact">Start application</Button>}
/>`,
    brief: brief("empty-state"),
  },
  avatar: {
    title: "Avatar",
    install: install("avatar"),
    code: `<Avatar name="Juan dela Cruz">
  <AvatarImage src="/juan.jpg" alt="" />
  <AvatarFallback />
</Avatar>

<span data-accent="cobalt">
  <Avatar name="Maria Santos" status="online">
    <AvatarFallback variant="accent" />
  </Avatar>
</span>

<Avatar name="Harv Cooperative" shape="square">
  <AvatarFallback />
</Avatar>

<AvatarGroup max={4}>
  <Avatar name="Ana Reyes"><AvatarFallback /></Avatar>
  <Avatar name="Liza Torres"><AvatarFallback /></Avatar>
</AvatarGroup>`,
    brief: brief("avatar"),
  },
  accordion: {
    title: "Accordion",
    install: install("accordion"),
    code: `const icons = useIcons();

<Accordion type="single" defaultValue="schedules" className="w-full">
  <AccordionItem value="schedules">
    <AccordionTrigger leadingIcon={icons.calendar}>When is my barangay on the caravan?</AccordionTrigger>
    <AccordionContent>Schedules are posted at your barangay hall and on the barangay page. Most provinces finish the round in two weekends.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="requirements">
    <AccordionTrigger leadingIcon={icons.file}>Ano ang daladala ko?</AccordionTrigger>
    <AccordionContent>Any government-issued ID — UMID, PhilHealth, driver's license or passport — plus one copy of the project brief.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="forms">
    <AccordionTrigger leadingIcon={icons.folder}>Where do I get the form set?</AccordionTrigger>
    <AccordionContent>From the barangay Secretary, or print the PDFs linked under Services on this site.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    brief: brief("accordion"),
  },
  badge: {
    title: "Badge",
    install: install("badge"),
    code: `<Badge color="amber">For review</Badge>
<Badge color="emerald">Published</Badge>
<Badge color="blue">Budget approved</Badge>
<Badge color="red" variant="dot">Delinquent</Badge>
<Badge color="accent" variant="dot">Tracking</Badge>
<Badge color="gray" variant="ghost">Archived</Badge>`,
    brief: brief("badge"),
  },
  "document-meta": {
    title: "Document Meta",
    install: install("document-meta"),
    code: `<DocumentMeta
  title="Provenance"
  fields={[
    ["Type", "Memorandum Circular"],
    ["Number", "141"],
    ["Signed", "23 November 2026"],
    ["Office", "Office of the President"],
    ["Source", "Official Gazette"],
  ]}
/>`,
    brief: brief("document-meta"),
  },
  "provenance-note": {
    title: "Provenance Note",
    install: install("provenance-note"),
    code: `<ProvenanceNote
  kind="summary"
  sourceLabel="Official Gazette"
  sourceHref="https://www.officialgazette.gov.ph/"
/>`,
    brief: brief("provenance-note"),
  },
  banner: {
    title: "Banner",
    install: install("banner"),
    code: `<Banner status="info" variant="inline">
  <BannerTitle>Service advisory</BannerTitle>
  <BannerDescription>Barangay caravan rolls through NCR weekends 12–26. Bring any government-issued ID.</BannerDescription>
  <BannerActions>
    <BannerAction variant="primary">Full schedule</BannerAction>
  </BannerActions>
</Banner>`,
    brief: brief("banner"),
  },
  breadcrumb: {
    title: "Breadcrumb",
    install: install("breadcrumb"),
    code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/docs">Docs</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbItem><BreadcrumbPage>Button</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    brief: brief("breadcrumb"),
  },
  button: {
    title: "Button",
    install: install("button"),
    code: `<Button variant="primary">Primary</Button>
<Button variant="brand">Brand</Button>
<Button variant="brand-gradient">Brand Gradient</Button>
<Button variant="brand-raised">Brand Raised</Button>
<Button variant="brand-soft">Brand Soft</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="tertiary">Tertiary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="destructive">Destructive</Button>`,
    brief: brief("button"),
  },
  card: {
    title: "Card",
    install: install("card"),
    code: `<Card>
  <CardHeader>
    <CardTitle>Application</CardTitle>
    <CardDescription>Reference 2026-0271-8891</CardDescription>
  </CardHeader>
  <CardContent>For review</CardContent>
</Card>`,
    brief: brief("card"),
  },
  checkbox: {
    title: "Checkbox",
    install: install("checkbox"),
    code: `<Field orientation="horizontal">
  <Checkbox id="valid-id" checked={checked} onCheckedChange={setChecked} />
  <FieldContent>
    <FieldLabel htmlFor="valid-id">Valid ID submitted</FieldLabel>
    <FieldDescription>UMID, PhilHealth, driver's license, or passport.</FieldDescription>
  </FieldContent>
</Field>`,
    brief: brief("checkbox"),
  },
  "code-block": {
    title: "Code Block",
    install: install("code-block"),
    code: `<CodeBlock
  language="tsx"
  lineNumbers
  code={'<Button variant="primary">Save</Button>'}
/>`,
    brief: brief("code-block"),
  },
  combobox: {
    title: "Combobox",
    install: install("combobox"),
    code: `<Combobox items={regions} value={value} onValueChange={setValue}>
  <ComboboxInput placeholder="Choose a region" />
  <ComboboxContent>
    <ComboboxEmpty>No region found.</ComboboxEmpty>
    <ComboboxList />
  </ComboboxContent>
</Combobox>`,
    brief: brief("combobox"),
  },
  "command-menu": {
    title: "Command Menu",
    install: install("command-menu"),
    code: `<CommandMenuDialog open={open} onOpenChange={setOpen} shortcut="mod+k">
  <CommandMenu items={items} onSelect={(item) => router.push(item.value)}>
    <CommandMenuInput />
    <CommandMenuList />
    <CommandMenuEmpty>No match.</CommandMenuEmpty>
    <CommandMenuFooter />
  </CommandMenu>
</CommandMenuDialog>`,
    brief: brief("command-menu"),
  },
  "navigation-menu": {
    title: "Navigation Menu",
    install: install("navigation-menu"),
    code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem value="getting-started">
      <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuPanel className="w-96 p-2">
          <ul className="flex flex-col gap-0.5">
            <li>
              <NavigationMenuLink
                className="hover:no-underline"
                render={
                  <Link
                    href="/docs/introduction"
                    className="flex flex-col gap-1.5 rounded-lg p-3 text-sm transition-colors duration-150"
                  >
                    <span className="leading-none font-medium">Introduction</span>
                    <span className="line-clamp-2 leading-snug text-muted-foreground">
                      Reusable components built on PH-INT tokens and primitives.
                    </span>
                  </Link>
                }
              />
            </li>
          </ul>
        </NavigationMenuPanel>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem value="docs">
      <NavigationMenuLink render={<Link href="/docs">Docs</Link>} />
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`,
    brief: brief("navigation-menu"),
  },
  "not-found": {
    title: "Not Found",
    code: `<main className="flex min-h-svh items-center justify-center">
  <NotFoundPanel />
</main>`,
    brief:
      "Read components/not-found-panel.tsx and app/not-found.tsx and explain the composition, copy rules, accessibility, and the Foundations it depends on. It is site-only, not a registry item. Do not invent variants.",
  },
  "alert-dialog": {
    title: "Alert Dialog",
    install: install("alert-dialog"),
    code: `<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive">Delete record</Button>} />
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this record?</AlertDialogTitle>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel render={<Button variant="secondary">Cancel</Button>} />
      <AlertDialogAction render={<Button variant="destructive">Delete</Button>} />
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    brief: brief("alert-dialog"),
  },
  dialog: {
    title: "Dialog",
    install: install("dialog"),
    code: `<Dialog>
  <DialogTrigger render={<Button>Request a document</Button>} />
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Request a document</DialogTitle>
      <DialogDescription>Review the details before submitting.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
    brief: brief("dialog"),
  },
  field: {
    title: "Text Field",
    install: install("field"),
    code: `<Field>
  <FieldLabel htmlFor="reference">Reference number</FieldLabel>
  <Input id="reference" />
  <FieldDescription>Printed on your receipt.</FieldDescription>
  <FieldError>Enter 12 digits.</FieldError>
</Field>`,
    brief: brief("field"),
  },
  popover: {
    title: "Popover",
    install: install("popover"),
    code: `<Popover>
  <PopoverTrigger render={<Button variant="tertiary">Find a reference</Button>} />
  <PopoverContent side="bottom" align="start">
    <PopoverTitle>Find a reference</PopoverTitle>
    <PopoverDescription>Enter the number on your receipt.</PopoverDescription>
  </PopoverContent>
</Popover>`,
    brief: brief("popover"),
  },
  pagination: {
    title: "Pagination",
    install: install("pagination"),
    code: `<Pagination
  page={page}
  totalPages={12}
  onPageChange={setPage}
/>`,
    brief: brief("pagination"),
  },
  spinner: {
    title: "Spinner",
    install: install("spinner"),
    code: `<Spinner />
<Spinner size="sm" />
<Spinner size="lg" />
<Spinner label="Checking your application" />`,
    brief: brief("spinner"),
  },
  progress: {
    title: "Progress",
    install: install("progress"),
    code: `<Progress label="Documents reviewed" value={40} max={100} showValue />
<Progress label="Checking your reference" />`,
    brief: brief("progress"),
  },
  slider: {
    title: "Slider",
    install: install("slider"),
    code: `<Slider
  label="Household size"
  value={3}
  onChange={setHousehold}
  min={1}
  max={10}
  step={1}
/>
<Slider size="compact" track="bar" label="Age range" value={[20, 70]} onChange={setRange} />`,
    brief: brief("slider"),
  },
  "radio-group": {
    title: "Radio Group",
    install: install("radio-group"),
    code: `<RadioGroup value={value} onValueChange={setValue}>
  <RadioItem index={0} value="sms" label="SMS" />
  <RadioItem index={1} value="email" label="Email" />
</RadioGroup>`,
    brief: brief("radio-group"),
  },
  "scroll-area": {
    title: "Scroll Area",
    install: install("scroll-area"),
    code: `<ScrollArea className="h-64" viewportClassName="scroll-fade">
  <div>Long content goes here.</div>
</ScrollArea>`,
    brief: brief("scroll-area"),
  },
  "input-group": {
    title: "Input Group",
    install: install("input-group"),
    code: `<InputGroup>
  <InputGroupAddon>
    <SearchIcon />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search records" />
</InputGroup>`,
    brief: brief("input-group"),
  },
  "input-otp": {
    title: "Input OTP",
    install: install("input-otp"),
    code: `const [code, setCode] = useState("");

<InputOTP value={code} onChange={setCode} />`,
    brief: brief("input-otp"),
  },
  "segmented-control": {
    title: "Segmented Control",
    install: install("segmented-control"),
    code: `<SegmentedControl
  label="Density"
  options={[
    { value: "compact", label: "Compact" },
    { value: "default", label: "Default" },
    { value: "spacious", label: "Spacious" },
  ]}
  value={density}
  onChange={setDensity}
/>`,
    brief: brief("segmented-control"),
  },
  select: {
    title: "Select",
    install: install("select"),
    code: `<Select value={value} onValueChange={setValue}>
  <SelectTrigger placeholder="Choose a region" />
  <SelectContent>
    <SelectItem index={0} value="ncr">National Capital Region</SelectItem>
  </SelectContent>
</Select>`,
    brief: brief("select"),
  },
  skeleton: {
    title: "Skeleton",
    install: install("skeleton"),
    code: `<Skeleton className="h-4 w-40" />
<SkeletonText lines={3} />`,
    brief: brief("skeleton"),
  },
  "status-tracker": {
    title: "Status Tracker",
    install: install("status-tracker"),
    code: `<StatusTracker
  steps={[
    { id: "submitted", label: "Application submitted", timestamp: "Nov 28, 2026" },
    { id: "documents", label: "Documents verified", timestamp: "Dec 2, 2026" },
    { id: "decision", label: "Decision", timestamp: "To be announced" },
  ]}
  currentStep="documents"
/>`,
    brief: brief("status-tracker"),
  },
  stepper: {
    title: "Stepper",
    install: install("stepper"),
    code: `<Stepper
  steps={[
    { id: "eligibility", label: "Eligibility" },
    { id: "documents", label: "Documents" },
    { id: "confirmation", label: "Confirmation" },
  ]}
  currentStep="documents"
  onStepChange={setCurrent}
/>`,
    brief: brief("stepper"),
  },
  "on-this-page": {
    title: "On this page",
    install: install("on-this-page"),
    code: `<div data-toc-scope>
  <h2>Requirements</h2>
  <h2>How to apply</h2>
  <OnThisPage />
</div>`,
    brief: brief("on-this-page"),
  },
  switch: {
    title: "Switch",
    install: install("switch"),
    code: `<Switch
  label="Email notifications"
  description="Receive updates about important activity and announcements."
  checked={enabled}
  onToggle={() => setEnabled(!enabled)}
/>
<Switch
  aria-label="Dark mode"
  leadingLabel="Off"
  trailingLabel="On"
  checked={dark}
  onToggle={() => setDark(!dark)}
/>`,
    brief: brief("switch"),
  },
  table: {
    title: "Table",
    install: install("table"),
    code: `<Table size="compact" selectedIndices={selected}>
  <TableHeader><TableRow><TableHead>Applicant</TableHead></TableRow></TableHeader>
  <TableBody><TableRow index={0}><TableCell>Juan Dela Cruz</TableCell></TableRow></TableBody>
</Table>`,
    brief: brief("table"),
  },
  textarea: {
    title: "Textarea",
    install: install("textarea"),
    code: `<Field>
  <FieldLabel htmlFor="message">Message</FieldLabel>
  <Textarea id="message" placeholder="Tell us what you need" />
  <FieldDescription>Keep it short and specific.</FieldDescription>
</Field>`,
    brief: brief("textarea"),
  },
  tabs: {
    title: "Tabs",
    install: install("tabs"),
    code: `<Tabs selectedIndex={index} onSelect={setIndex} idPrefix="details">
  <TabsItem index={0} label="Details" />
  <TabsItem index={1} label="Requirements" />
</Tabs>
<TabsPanel index={0} selectedIndex={index} idPrefix="details">Details here.</TabsPanel>`,
    brief: brief("tabs"),
  },
  tooltip: {
    title: "Tooltip",
    install: install("tooltip"),
    code: `<Tooltip content="Copy reference" shortcut="⌘C">
  <Button variant="ghost" size="compact">Copy</Button>
</Tooltip>`,
    brief: brief("tooltip"),
  },
};
