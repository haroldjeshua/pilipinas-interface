"use client";

/**
 * Logistics dashboard widgets — composed from Pilipinas Interface docs alone.
 *
 * Install (once per repo, then per item; @pilipinas/core arrives automatically):
 *   npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json
 *   npx shadcn@latest add @pilipinas/badge
 *   npx shadcn@latest add @pilipinas/table
 *   npx shadcn@latest add @pilipinas/dialog
 *   npx shadcn@latest add @pilipinas/button
 *   npx shadcn@latest add @pilipinas/field
 *   npx shadcn@latest add @pilipinas/input
 *   npx shadcn@latest add @pilipinas/switch
 *
 * Verify after each add (per SKILL.md): npx tsc --noEmit && npx next build
 */

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type ShipmentStatus = "Pending" | "In transit" | "Delivered" | "Delayed" | "Returned";

export interface Shipment {
  id: string;
  route: string;
  status: ShipmentStatus;
  updated: string;
}

/** Map our enum to Badge's fixed 18 colors deliberately (Badge docs: Colors). */
const STATUS_COLOR: Record<ShipmentStatus, "amber" | "blue" | "emerald" | "red" | "gray"> = {
  Pending: "amber",
  "In transit": "blue",
  Delivered: "emerald",
  Delayed: "red",
  Returned: "gray",
};

const DEFAULT_SHIPMENTS: Shipment[] = [
  { id: "SH-1042", route: "Manila → Cebu", status: "In transit", updated: "09:12" },
  { id: "SH-1041", route: "Quezon City → Davao", status: "Pending", updated: "08:47" },
  { id: "SH-1038", route: "Makati → Iloilo", status: "Delivered", updated: "Yesterday" },
  { id: "SH-1037", route: "Pasig → Bacolod", status: "Delayed", updated: "Yesterday" },
];

export function ShipmentStatusRow({ shipments }: { shipments: Shipment[] }) {
  const counts = shipments.reduce<Partial<Record<ShipmentStatus, number>>>((acc, s) => {
    acc[s.status] = (acc[s.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Shipment status summary">
      {(Object.keys(STATUS_COLOR) as ShipmentStatus[]).map((status) => (
        <Badge key={status} color={STATUS_COLOR[status]}>
          {status}
          {counts[status] ? ` · ${counts[status]}` : ""}
        </Badge>
      ))}
    </div>
  );
}

export function ShipmentTable({
  shipments,
  onCreate,
}: {
  shipments: Shipment[];
  onCreate?: () => void;
}) {
  return (
    <Table size="compact">
      <TableHeader>
        <TableRow>
          <TableHead>Shipment</TableHead>
          <TableHead>Route</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Updated</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {shipments.length === 0 ? (
          <TableEmpty
            columns={4}
            title="No shipments yet"
            description="Create your first shipment and it will appear here."
            action={
              <Button size="compact" onClick={onCreate}>
                Create shipment
              </Button>
            }
          />
        ) : (
          shipments.map((shipment, index) => (
            <TableRow key={shipment.id} index={index}>
              <TableCell>{shipment.id}</TableCell>
              <TableCell>{shipment.route}</TableCell>
              <TableCell>
                {/* Badge docs: keep a text label; `ghost` belongs in rows/tables. */}
                <Badge color={STATUS_COLOR[shipment.status]} variant="ghost">
                  {shipment.status}
                </Badge>
              </TableCell>
              <TableCell>{shipment.updated}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}

export function ShipmentSettingsDialog({
  depotName,
  onSave,
}: {
  depotName: string;
  onSave?: (next: { depotName: string; notifications: boolean }) => void;
}) {
  const [name, setName] = useState(depotName);
  const [notifications, setNotifications] = useState(true);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="compact">Settings</Button>} />
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Shipment settings</DialogTitle>
          <DialogDescription>Depot defaults for new shipments.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel htmlFor="depot-name">Depot name</FieldLabel>
            <Input
              id="depot-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Manila North Depot"
            />
            <FieldDescription>Shown on shipment summaries.</FieldDescription>
          </Field>

          <Switch
            checked={notifications}
            onToggle={() => setNotifications((v) => !v)}
            label="Notify me when a shipment is delayed"
          />
        </div>

        <DialogFooter>
          <DialogClose render={<Button variant="outline" size="compact">Cancel</Button>} />
          <DialogClose
            render={
              <Button
                size="compact"
                onClick={() => onSave?.({ depotName: name, notifications })}
              >
                Save settings
              </Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DashboardWidgets({
  shipments = DEFAULT_SHIPMENTS,
  depotName = "Manila North Depot",
  onSave,
}: {
  shipments?: Shipment[];
  depotName?: string;
  onSave?: (next: { depotName: string; notifications: boolean }) => void;
}) {
  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ShipmentStatusRow shipments={shipments} />
        <ShipmentSettingsDialog depotName={depotName} onSave={onSave} />
      </div>
      <ShipmentTable shipments={shipments} />
    </section>
  );
}
