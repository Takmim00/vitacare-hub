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
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export function TableDemo() {
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getAllUsers = async () => {
      try {
        const res = await fetch(`/api/getAllUsers`);
        const users = await res.json();
        setAllUsers(Array.isArray(users) ? users : []);
      } finally {
        setLoading(false);
      }
    };

    getAllUsers();
  }, []);

  const handleStatusChange = async (userId, newStatus) => {
    const res = await fetch(`/api/updateUserRole`, {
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
  };

  if (loading) {
    return <LoadingSpinner label="Loading users..." />;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {allUsers.map((invoice) => (
          <TableRow key={invoice._id}>
            <TableCell className="font-medium">{invoice.displayName}</TableCell>
            <TableCell>{invoice.email}</TableCell>
            <TableCell>{invoice.userType}</TableCell>
            <TableCell className={"flex justify-end"}>
              <Select
                value={invoice.Status}
                onValueChange={(val) => handleStatusChange(invoice._id, val)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Status Update" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">Update</SelectItem>
                  <SelectItem value="doctor">Doctor</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
