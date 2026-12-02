"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const BloodDonateForm = ({ open, post, setOpen, refetch }) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (donarInfo) => {
      await axios.post("/api/donateBlood", donarInfo);
    },
    onSuccess: () => {
      toast.success("Blood donation registered successfully!");
      refetch?.();
      reset();
      setOpen(false);
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Failed to register donation."
      );
    },
  });

  const onSubmit = async (data) => {
    if (!post?._id) return;
    try {
      await mutateAsync({
        donarName: data.donarName.trim(),
        donarEmail: data.donarEmail.trim(),
        donarContact: data.donarContact.trim(),
        bloodPostId: post._id,
      });
    } catch {
      // handled in onError
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[440px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-[#0D0D0D]">
            Blood Donation Registration
          </DialogTitle>
          <DialogDescription className="text-[#5C6B70]">
            Enter your contact details to pledge blood donation for{" "}
            <strong className="text-[#243B42]">
              {post?.patientName || "this patient"}
            </strong>{" "}
            ({post?.bloodType || ""}).
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="donarName">Donor Name *</Label>
            <Input
              id="donarName"
              className="h-11 rounded-xl"
              {...register("donarName", { required: true })}
              placeholder="Enter your full name"
            />
            {errors.donarName && (
              <p className="text-xs text-red-500">Please enter your name.</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="donarEmail">Donor Email *</Label>
            <Input
              id="donarEmail"
              type="email"
              className="h-11 rounded-xl"
              {...register("donarEmail", { required: true })}
              placeholder="you@example.com"
            />
            {errors.donarEmail && (
              <p className="text-xs text-red-500">Please enter your email.</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="donarContact">Contact Phone Number *</Label>
            <Input
              id="donarContact"
              type="tel"
              className="h-11 rounded-xl"
              {...register("donarContact", { required: true })}
              placeholder="+880 1XXX-XXXXXX"
            />
            {errors.donarContact && (
              <p className="text-xs text-red-500">
                Please enter your phone number.
              </p>
            )}
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="rounded-full"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white"
            >
              {isPending ? "Submitting..." : "Confirm Donation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BloodDonateForm;
