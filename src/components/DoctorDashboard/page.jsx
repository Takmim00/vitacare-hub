"use client";

import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { DeleteDoctorDialog } from "../DeleteDoctorModal/page";
import { DoctorTable } from "../DoctorTable/page";
import { EditDoctorDialog } from "../EditDoctorDialog/page";

export function DoctorDashboard() {
  const queryClient = useQueryClient();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleEdit = (doctor) => {
    setSelectedDoctor(doctor);
    setIsEditOpen(true);
  };

  const handleDelete = (doctor) => {
    setSelectedDoctor(doctor);
    setIsDeleteOpen(true);
  };

  const handleSaveDoctor = () => {
    queryClient.invalidateQueries({ queryKey: ["allDoctors"] });
    setIsEditOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!selectedDoctor?._id) return;
    try {
      await axios.delete(`/api/deleteDoctor?query=${selectedDoctor._id}`);
      toast.success(`${selectedDoctor.name} removed successfully.`);
      queryClient.invalidateQueries({ queryKey: ["allDoctors"] });
      setIsDeleteOpen(false);
    } catch {
      toast.error("Failed to delete doctor.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-[#5C6B70]">
            (Admin Directory)
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0D0D0D] mt-0.5">
            Doctor{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              Management
            </span>
          </h1>
          <p className="text-sm text-[#5C6B70] mt-1">
            Manage verified doctor profiles, specialties, and hospital listings.
          </p>
        </div>

        <Link
          href="/dashboard/admin/adddoctor"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-medium shadow-[0_8px_20px_rgba(36,59,66,0.2)] self-start sm:self-auto"
          style={{
            background:
              "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
          }}
        >
          <PlusCircle className="h-4 w-4" />
          Add Doctor
        </Link>
      </div>

      <DoctorTable onEdit={handleEdit} onDelete={handleDelete} />

      {selectedDoctor && (
        <>
          <EditDoctorDialog
            doctor={selectedDoctor}
            open={isEditOpen}
            onOpenChange={setIsEditOpen}
            onSave={handleSaveDoctor}
          />

          <DeleteDoctorDialog
            doctor={selectedDoctor}
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            onConfirmDelete={handleConfirmDelete}
          />
        </>
      )}
    </div>
  );
}
