"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export function TableDemo() {
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const getAllUsers = async () => {
      try {
        const res = await fetch("/api/getAllUsers");
        const users = await res.json();
        setAllUsers(Array.isArray(users) ? users : []);
      } finally {
        setLoading(false);
      }
    };

    getAllUsers();
  }, []);

  const handleStatusChange = async (userId, newStatus) => {
    setUpdatingId(userId);
    try {
      const res = await fetch("/api/updateUserRole", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: userId, userType: newStatus }),
      });
      if (res.ok) {
        setAllUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, userType: newStatus } : u))
        );
        toast.success(`Role updated to ${newStatus}`);
      } else {
        toast.error("Failed to update user role");
      }
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="rounded-[24px] bg-white border border-[#E6ECEE] p-8 animate-pulse space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-10 rounded-xl bg-[#FAFAFA]" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-medium text-[#5C6B70]">
          (Access Control)
        </span>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#0D0D0D] tracking-[-0.02em] mt-0.5">
          Manage{" "}
          <span className="font-editorial text-[#243B42] text-[1.12em]">
            Users
          </span>
        </h1>
        <p className="text-sm text-[#5C6B70] mt-1">
          View registered accounts and assign patient, doctor, or admin roles.
        </p>
      </div>

      <div className="rounded-[24px] bg-white border border-[#E6ECEE] overflow-x-auto shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#FAFAFA] hover:bg-[#FAFAFA]">
              <TableHead className="font-semibold text-[#0D0D0D]">
                Name
              </TableHead>
              <TableHead className="font-semibold text-[#0D0D0D]">
                Email
              </TableHead>
              <TableHead className="font-semibold text-[#0D0D0D]">
                Current Role
              </TableHead>
              <TableHead className="text-right font-semibold text-[#0D0D0D]">
                Change Role
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allUsers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center py-10 text-[#5C6B70]"
                >
                  No users found.
                </TableCell>
              </TableRow>
            ) : (
              allUsers.map((user) => (
                <TableRow key={user._id} className="hover:bg-[#FAFAFA]/70">
                  <TableCell className="font-medium text-[#0D0D0D]">
                    {user.displayName || "Member"}
                  </TableCell>
                  <TableCell className="text-[#4A5A60]">{user.email}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full bg-[#EAF3F6] text-[#243B42] px-3 py-0.5 text-xs font-semibold capitalize">
                      {user.userType || "general"}
                    </span>
                  </TableCell>
                  <TableCell className="flex justify-end">
                    <Select
                      value={user.userType || "general"}
                      disabled={updatingId === user._id}
                      onValueChange={(val) => handleStatusChange(user._id, val)}
                    >
                      <SelectTrigger className="w-[140px] h-9 rounded-full border-[#E6ECEE] bg-[#FAFAFA]">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">Patient</SelectItem>
                        <SelectItem value="doctor">Doctor</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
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
