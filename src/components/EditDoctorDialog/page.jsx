"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export function EditDoctorDialog({ doctor, open, onOpenChange, onSave }) {
  const [formData, setFormData] = useState({
    _id: doctor?._id || "",
    name: doctor?.name || "",
    category: doctor?.category || "",
    degree: doctor?.degree || "",
    gender: doctor?.gender || "Male",
    hospital: doctor?.hospital || "",
    location: doctor?.location || "",
    imageLink: doctor?.imageLink || "",
  });

  useEffect(() => {
    if (doctor) {
      setFormData({
        _id: doctor._id || "",
        name: doctor.name || "",
        category: doctor.category || "",
        degree: doctor.degree || "",
        gender: doctor.gender || "Male",
        hospital: doctor.hospital || "",
        location: doctor.location || "",
        imageLink: doctor.imageLink || "",
      });
    }
  }, [doctor]);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (payload) => {
      const res = await axios.patch("/api/addDoctor", payload);
      return res.data;
    },
    onSuccess: (data) => {
      toast.success("Doctor updated successfully!");
      onSave?.(data?.doctor || formData);
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "Failed to update doctor."
      );
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await mutateAsync(formData);
    } catch {
      // handled in onError
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-[#0D0D0D]">
            Edit Doctor Information
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="edit-name">Doctor Name *</Label>
              <Input
                id="edit-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="h-10 rounded-xl"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-category">Specialty *</Label>
              <Input
                id="edit-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="h-10 rounded-xl"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="edit-degree">Degree *</Label>
              <Input
                id="edit-degree"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                className="h-10 rounded-xl"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label>Gender *</Label>
              <Select
                value={formData.gender}
                onValueChange={(val) =>
                  setFormData((prev) => ({ ...prev, gender: val }))
                }
              >
                <SelectTrigger className="h-10 rounded-xl">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-hospital">Hospital *</Label>
            <Input
              id="edit-hospital"
              name="hospital"
              value={formData.hospital}
              onChange={handleChange}
              className="h-10 rounded-xl"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-location">Location *</Label>
            <Input
              id="edit-location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="h-10 rounded-xl"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-imageLink">Profile Photo URL *</Label>
            <Input
              id="edit-imageLink"
              name="imageLink"
              type="url"
              value={formData.imageLink}
              onChange={handleChange}
              className="h-10 rounded-xl"
              required
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-full"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white"
            >
              {isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
