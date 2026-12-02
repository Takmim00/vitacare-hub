"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function AddAmbulance() {
  const { register, handleSubmit, reset } = useForm();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (ambulanceInfo) => {
      await axios.post("/api/addAmbulance", ambulanceInfo);
    },
    onSuccess: () => {
      toast.success("Ambulance added successfully!");
      reset();
    },
    onError: () => {
      toast.error("Failed to add ambulance. Please try again.");
    },
  });

  const onSubmit = async (data) => {
    try {
      await mutateAsync(data);
    } catch {
      // handled in onError
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <span className="text-xs font-medium text-[#5C6B70]">
          (Fleet Management)
        </span>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#0D0D0D] tracking-[-0.02em] mt-0.5">
          Add{" "}
          <span className="font-editorial text-[#243B42] text-[1.12em]">
            Ambulance
          </span>{" "}
          Unit
        </h1>
        <p className="text-sm text-[#5C6B70] mt-1">
          Register an ICU, AC, or life-support ambulance to the 24/7 dispatch
          fleet.
        </p>
      </div>

      <div className="rounded-[26px] bg-white border border-[#E6ECEE] p-6 sm:p-8 shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="ambulanceName">Ambulance Name *</Label>
            <Input
              id="ambulanceName"
              className="h-11 rounded-xl"
              placeholder="e.g. Dhaka Rapid ICU Ambulance"
              {...register("ambulanceName")}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ambulanceImage">Ambulance Image URL *</Label>
            <Input
              id="ambulanceImage"
              type="url"
              className="h-11 rounded-xl"
              placeholder="https://images.unsplash.com/..."
              {...register("ambulanceImage")}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="rentPrice">Rent Price (BDT) *</Label>
              <Input
                id="rentPrice"
                className="h-11 rounded-xl"
                placeholder="e.g. 3500 BDT"
                {...register("rentPrice")}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phoneNumber">Dispatch Phone *</Label>
              <Input
                id="phoneNumber"
                className="h-11 rounded-xl"
                placeholder="+880 1XXX-XXXXXX"
                {...register("phoneNumber")}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="location">Service Area / Location *</Label>
            <Input
              id="location"
              className="h-11 rounded-xl"
              placeholder="e.g. Dhanmondi, Dhaka"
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
            {isPending ? "Adding Ambulance..." : "Add Ambulance Unit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddAmbulance;
