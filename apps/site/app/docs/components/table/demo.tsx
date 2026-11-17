"use client";

import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

export function TableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Control no.</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Barangay</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          ["2026-0271", "Dela Cruz, Andrea", "Poblacion", "For review"],
          ["2026-0270", "Santos, Miguel", "Zone 1", "For review"],
          ["2026-0264", "Reyes, Bea", "San Isidro", "Forwarded"],
          ["2026-0258", "Lim, Carlo", "Poblacion", "Approved"],
        ].map((row) => (
          <TableRow key={row[0]}>
            {row.map((cell) => (
              <TableCell key={cell}>{cell}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
