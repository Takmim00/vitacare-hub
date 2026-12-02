"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function Adddoctor() {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm();
  const [category, setCategory] = useState("Cardiology");
  const [gender, setGender] = useState("Male");

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (doctorInfo) => {
      await axios.post("/api/addDoctor", doctorInfo);
    },
    onSuccess: () => {
      toast.success("Doctor added successfully!");
      queryClient.invalidateQueries({ queryKey: ["allDoctors"] });
      reset();
      setCategory("Cardiology");
      setGender("Male");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.msg ||
          "Failed to add doctor."
      );
    },
  });

  const onSubmit = async (data) => {
    try {
      await mutateAsync({
        ...data,
        category,
        gender,
      });
    } catch {
      // handled by onError
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <span className="text-xs font-medium text-[#5C6B70]">
          (Admin Management)
        </span>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#0D0D0D] tracking-[-0.02em] mt-0.5">
          Add New{" "}
          <span className="font-editorial text-[#243B42] text-[1.12em]">
            Specialist
          </span>
        </h1>
        <p className="text-sm text-[#5C6B70] mt-1">
          Register a verified doctor profile to the VitaCare Hub directory.
        </p>
      </div>

      <div className="rounded-[26px] bg-white border border-[#E6ECEE] p-6 sm:p-8 shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Doctor Name *</Label>
              <Input
                id="name"
                className="h-11 rounded-xl"
                placeholder="Dr. Jane Smith"
                {...register("name")}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label>Specialty *</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue placeholder="Select a specialty" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Cardiology",
                    "Dermatology",
                    "Neurology",
                    "Orthopedics",
                    "Pediatrics",
                    "Psychiatry",
                    "Oncology",
                    "General Medicine",
                  ].map((spec) => (
                    <SelectItem key={spec} value={spec}>
                      {spec}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="degree">Degree & Qualifications *</Label>
              <Input
                id="degree"
                className="h-11 rounded-xl"
                placeholder="MBBS, FCPS, MD"
                {...register("degree")}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label>Gender *</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger className="h-11 rounded-xl">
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
            <Label htmlFor="hospital">Hospital Name *</Label>
            <Input
              id="hospital"
              className="h-11 rounded-xl"
              placeholder="Enter hospital name"
              {...register("hospital")}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="imageLink">Profile Photo URL *</Label>
            <Input
              id="imageLink"
              type="url"
              className="h-11 rounded-xl"
              placeholder="https://images.unsplash.com/..."
              {...register("imageLink")}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="location">Chamber / Hospital Location *</Label>
            <Textarea
              id="location"
              className="min-h-[90px] rounded-xl"
              placeholder="Road, Area, Dhaka"
              {...register("location")}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full h-12 rounded-full text-white text-sm font-medium shadow-[0_8px_20px_rgba(36,59,66,0.2)] disabled:opacity-50 transition-all"
            style={{
              background:
                "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
            }}
          >
            {isPending ? "Saving Doctor..." : "Save Doctor Information"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Adddoctor;
