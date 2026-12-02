"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { ArrowUpRight, CalendarIcon, Clock, Lock } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import axios from "axios";
import toast from "react-hot-toast";

const formSchema = z.object({
  firstName: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  lastName: z.string().min(2, {
    message: "Last name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Please enter a valid phone number.",
  }),
  date: z.date({
    required_error: "Please select a date for your appointment.",
  }),
  time: z.string().min(1, {
    message: "Please select a time slot.",
  }),
  department: z.string().min(1, {
    message: "Please select a department.",
  }),
  doctor: z.string().optional(),
  reason: z.string().min(10, {
    message: "Please provide at least 10 characters about your visit.",
  }),
  isNewPatient: z.boolean().default(false),
});

const timeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
];

const baseDepartments = [
  "General Medicine",
  "Cardiology",
  "Dermatology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Psychiatry",
  "Gynecology",
];

export default function AppointmentForm({ id, doctor }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { data: session, status } = useSession();

  const departmentOptions = doctor?.category && !baseDepartments.includes(doctor.category)
    ? [doctor.category, ...baseDepartments]
    : baseDepartments;

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: session?.user?.email || "",
      phone: "",
      time: "",
      department: doctor?.category || "",
      doctor: doctor?.name || "",
      reason: "",
      isNewPatient: false,
    },
  });

  useEffect(() => {
    if (session?.user?.email && !form.getValues("email")) {
      form.setValue("email", session.user.email);
    }
    if (session?.user?.name && !form.getValues("firstName")) {
      const parts = session.user.name.trim().split(" ");
      form.setValue("firstName", parts[0] || "");
      if (parts.length > 1) {
        form.setValue("lastName", parts.slice(1).join(" "));
      }
    }
  }, [session, form]);

  async function onSubmit(values) {
    setIsSubmitting(true);
    try {
      const payload = {
        patientName: `${values.firstName} ${values.lastName}`.trim(),
        email: (session?.user?.email || values.email || "").trim().toLowerCase(),
        phone: values.phone,
        date: values.date ? format(values.date, "yyyy-MM-dd") : "",
        time: values.time,
        department: values.department,
        doctorId: id || doctor?.id || "",
        doctorName: values.doctor || doctor?.name || "",
        reason: values.reason,
        isNewPatient: values.isNewPatient,
      };
      await axios.post("/api/appointments", payload);
      toast.success("Appointment booked successfully!");
      form.reset({
        firstName: "",
        lastName: "",
        email: session?.user?.email || "",
        phone: "",
        time: "",
        department: doctor?.category || "",
        doctor: doctor?.name || "",
        reason: "",
        isNewPatient: false,
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to book appointment. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {status === "unauthenticated" && (
          <div className="rounded-2xl bg-[#EEF6F9] border border-[#C5DEE6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#243B42] text-white">
                <Lock className="w-4 h-4" />
              </div>
              <p className="text-xs sm:text-sm text-[#243B42] font-medium">
                Please log in to confirm and track your appointment in your
                dashboard.
              </p>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#243B42] text-white text-xs font-medium shrink-0 self-start sm:self-auto"
            >
              Log in
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your first name"
                    className="h-11 rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your last name"
                    className="h-11 rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    className="h-11 rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input
                    placeholder="+880 1XXX-XXXXXX"
                    className="h-11 rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Appointment Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          "h-11 rounded-xl pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-60" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        return date < today;
                      }}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Appointment Time</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11 rounded-xl">
                      <SelectValue placeholder="Select a time slot" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        <div className="flex items-center">
                          <Clock className="mr-2 h-4 w-4 text-[#243B42]" />
                          <span>{time}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="department"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Department</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11 rounded-xl">
                      <SelectValue placeholder="Select a department" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {departmentOptions.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="doctor"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Doctor Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Specialist name"
                    className="h-11 rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Reason for Visit</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe your symptoms or consultation needs..."
                  className="min-h-[110px] rounded-xl"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isNewPatient"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>I am a new patient</FormLabel>
                <FormDescription>
                  Check this box if this is your first visit with this specialist.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        <button
          type="submit"
          disabled={isSubmitting || !session?.user}
          className="w-full h-12 rounded-full text-white text-sm font-medium shadow-[0_8px_22px_rgba(36,59,66,0.2)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          style={{
            background:
              "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
          }}
        >
          {isSubmitting ? "Scheduling Appointment..." : "Confirm Appointment"}
        </button>
      </form>
    </Form>
  );
}
