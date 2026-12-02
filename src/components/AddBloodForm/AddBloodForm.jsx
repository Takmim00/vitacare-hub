"use client";

import { Checkbox } from "@/components/ui/checkbox";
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
import { Clock } from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const AddBloodForm = () => {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [bloodTypeData, setBloodTypeData] = useState("A+");
  const [urgencyLevelData, setUrgencyLevelData] = useState("immediate");
  const [isConsentChecked, setIsConsentChecked] = useState(false);

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
  } = useForm();

  useEffect(() => {
    if (session?.user?.email) {
      setValue("contactEmail", session.user.email);
    }
    if (session?.user?.name) {
      setValue("contactName", session.user.name);
    }
  }, [session, setValue]);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (newBloodPost) => {
      const res = await axios.post("/api/addBloodPost", newBloodPost);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Blood request posted successfully!");
      queryClient.invalidateQueries({ queryKey: ["bloodPosts"] });
      reset({
        patientName: "",
        unitsNeeded: "",
        hospital: "",
        location: "",
        contactName: session?.user?.name || "",
        contactPhone: "",
        contactEmail: session?.user?.email || "",
        additionalInfo: "",
      });
      setBloodTypeData("A+");
      setUrgencyLevelData("immediate");
      setIsConsentChecked(false);
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to post blood request. Please try again."
      );
    },
  });

  const onSubmit = async (data) => {
    if (!isConsentChecked) {
      toast.error("Please confirm the emergency consent checkbox.");
      return;
    }

    const newBloodData = {
      patientName: data.patientName.trim(),
      bloodType: bloodTypeData,
      unitsNeeded: String(data.unitsNeeded),
      urgencyLevel: urgencyLevelData,
      hospital: data.hospital.trim(),
      location: data.location.trim(),
      contactName: data.contactName.trim(),
      contactPhone: data.contactPhone.trim(),
      contactEmail: (data.contactEmail || session?.user?.email || "")
        .trim()
        .toLowerCase(),
      additionalInfo: (data.additionalInfo || "").trim(),
      consent: isConsentChecked,
      postedAt: Date.now(),
      isDonate: false,
    };

    try {
      await mutateAsync(newBloodData);
    } catch {
      // handled by mutation onError
    }
  };

  return (
    <div className="rounded-[26px] bg-white border border-[#E6ECEE] p-6 sm:p-8 shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">
        {/* Patient Info */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-[#0D0D0D] pb-2 border-b border-[#F0F4F5]">
            Patient Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="patientName">
                Patient Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="patientName"
                className="h-11 rounded-xl"
                {...register("patientName", { required: true })}
                placeholder="Enter patient name"
              />
              {errors.patientName && (
                <p className="text-xs text-red-500">
                  Please enter the patient&apos;s name.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>
                Blood Type Required <span className="text-red-500">*</span>
              </Label>
              <Select value={bloodTypeData} onValueChange={setBloodTypeData}>
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue placeholder="Select required blood type" />
                </SelectTrigger>
                <SelectContent>
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                    (type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="unitsNeeded">
                Units Needed <span className="text-red-500">*</span>
              </Label>
              <Input
                id="unitsNeeded"
                type="number"
                min="1"
                className="h-11 rounded-xl"
                {...register("unitsNeeded", { required: true, min: 1 })}
                placeholder="e.g. 2"
              />
              {errors.unitsNeeded && (
                <p className="text-xs text-red-500">
                  Please specify how many units are needed.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>
                Urgency Level <span className="text-red-500">*</span>
              </Label>
              <Select
                value={urgencyLevelData}
                onValueChange={setUrgencyLevelData}
              >
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue placeholder="Select urgency level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">
                    Immediate (Within hours)
                  </SelectItem>
                  <SelectItem value="urgent">
                    Urgent (Within 24 hours)
                  </SelectItem>
                  <SelectItem value="high">High (Within 48 hours)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Hospital Info */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-[#0D0D0D] pb-2 border-b border-[#F0F4F5]">
            Hospital Information
          </h3>

          <div className="space-y-1.5">
            <Label htmlFor="hospital">
              Hospital Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="hospital"
              className="h-11 rounded-xl"
              {...register("hospital", { required: true })}
              placeholder="Enter hospital name"
            />
            {errors.hospital && (
              <p className="text-xs text-red-500">
                Please enter the hospital name.
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="location">
              Hospital Address / Location{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="location"
              {...register("location", { required: true })}
              placeholder="Enter complete hospital address, ward/floor, and city"
              className="min-h-[80px] rounded-xl"
            />
            {errors.location && (
              <p className="text-xs text-red-500">
                Please enter the hospital address/location.
              </p>
            )}
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-[#0D0D0D] pb-2 border-b border-[#F0F4F5]">
            Contact Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="contactName">
                Contact Person Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="contactName"
                className="h-11 rounded-xl"
                {...register("contactName", { required: true })}
                placeholder="Enter contact person name"
              />
              {errors.contactName && (
                <p className="text-xs text-red-500">
                  Please enter contact person name.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contactPhone">
                Contact Phone <span className="text-red-500">*</span>
              </Label>
              <Input
                id="contactPhone"
                className="h-11 rounded-xl"
                {...register("contactPhone", { required: true })}
                placeholder="+880 1XXX-XXXXXX"
              />
              {errors.contactPhone && (
                <p className="text-xs text-red-500">
                  Please enter a valid phone number.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contactEmail">
              Contact Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="contactEmail"
              type="email"
              className="h-11 rounded-xl"
              {...register("contactEmail", { required: true })}
              placeholder="you@example.com"
            />
            {errors.contactEmail && (
              <p className="text-xs text-red-500">
                Please enter a valid email address.
              </p>
            )}
          </div>
        </div>

        {/* Additional Info (Optional) */}
        <div className="space-y-1.5">
          <Label htmlFor="additionalInfo">
            Additional Information (Optional)
          </Label>
          <Textarea
            id="additionalInfo"
            {...register("additionalInfo")}
            placeholder="Any helpful details for donors (ward number, best time to call, etc.)"
            className="min-h-[90px] rounded-xl"
          />
        </div>

        {/* Consent */}
        <div className="rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] p-4 flex items-start space-x-3">
          <Checkbox
            id="consent"
            checked={isConsentChecked}
            onCheckedChange={(checked) => setIsConsentChecked(Boolean(checked))}
            className="mt-0.5"
          />
          <Label
            htmlFor="consent"
            className="text-xs sm:text-sm text-[#4A5A60] leading-relaxed font-normal cursor-pointer"
          >
            I confirm that this is a genuine emergency blood requirement and all
            provided information is accurate. I consent to making this request
            visible to potential donors.{" "}
            <span className="text-red-500">*</span>
          </Label>
        </div>

        {/* Submit Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex items-center text-amber-700 text-xs sm:text-sm font-medium">
            <Clock className="h-4 w-4 mr-2 shrink-0" />
            <span>Time is critical in emergencies</span>
          </div>

          <button
            type="submit"
            disabled={isPending || !isConsentChecked}
            className="px-7 h-11 rounded-full text-white text-sm font-medium shadow-[0_8px_20px_rgba(36,59,66,0.2)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            style={{
              background:
                "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
            }}
          >
            {isPending ? "Posting Request..." : "Post Blood Request"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBloodForm;
