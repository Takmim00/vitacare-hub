"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Edit, MoreHorizontal, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

export function DoctorTable({ onEdit, onDelete }) {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: allDoctors = [], isLoading } = useQuery({
    queryKey: ["allDoctors"],
    queryFn: async () => {
      const res = await axios.get("/api/getAllDoctors");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const filteredDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allDoctors;
    return allDoctors.filter(
      (d) =>
        (d.name || "").toLowerCase().includes(q) ||
        (d.category || "").toLowerCase().includes(q) ||
        (d.hospital || "").toLowerCase().includes(q) ||
        (d.location || "").toLowerCase().includes(q)
    );
  }, [allDoctors, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5C6B70]" />
        <Input
          type="search"
          placeholder="Search doctors by name, specialty, or hospital..."
          className="pl-10 h-11 rounded-full bg-white border-[#E6ECEE]"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="rounded-[24px] bg-white border border-[#E6ECEE] overflow-x-auto shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#FAFAFA] hover:bg-[#FAFAFA]">
              <TableHead className="font-semibold text-[#0D0D0D]">
                Doctor
              </TableHead>
              <TableHead className="font-semibold text-[#0D0D0D]">
                Specialty
              </TableHead>
              <TableHead className="hidden md:table-cell font-semibold text-[#0D0D0D]">
                Degree
              </TableHead>
              <TableHead className="hidden md:table-cell font-semibold text-[#0D0D0D]">
                Hospital
              </TableHead>
              <TableHead className="hidden lg:table-cell font-semibold text-[#0D0D0D]">
                Location
              </TableHead>
              <TableHead className="text-right font-semibold text-[#0D0D0D]">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-24 text-center text-[#5C6B70]"
                >
                  Loading doctors...
                </TableCell>
              </TableRow>
            ) : filteredDoctors.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-24 text-center text-[#5C6B70]"
                >
                  No doctors found.
                </TableCell>
              </TableRow>
            ) : (
              filteredDoctors.map((doctor) => (
                <TableRow key={doctor._id} className="hover:bg-[#FAFAFA]/70">
                  <TableCell className="font-medium text-[#0D0D0D]">
                    <div className="flex items-center gap-3">
                      <img
                        src={doctor.imageLink || "/placeholder.svg"}
                        alt={doctor.name}
                        className="h-9 w-9 rounded-full object-cover bg-[#EAF3F6] shrink-0"
                      />
                      <span>{doctor.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full bg-[#EAF3F6] text-[#243B42] px-3 py-0.5 text-xs font-semibold capitalize">
                      {doctor.category || "Specialist"}
                    </span>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-[#4A5A60] text-sm">
                    {doctor.degree || "—"}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-[#4A5A60] text-sm">
                    {doctor.hospital || "—"}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-[#5C6B70] text-xs">
                    {doctor.location || "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4 text-[#243B42]" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEdit(doctor)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onDelete(doctor)}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
