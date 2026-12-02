import AddBloodForm from "@/components/AddBloodForm/AddBloodForm";

const DashboardAddBloodPage = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <span className="text-xs font-medium text-[#5C6B70]">
          (Urgent Community Network)
        </span>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#0D0D0D] tracking-[-0.02em] mt-0.5">
          Post a{" "}
          <span className="font-editorial text-[#243B42] text-[1.12em]">
            Blood Request
          </span>
        </h1>
        <p className="text-sm text-[#5C6B70] mt-1">
          Provide accurate patient and hospital details so nearby donors can
          respond quickly.
        </p>
      </div>

      <AddBloodForm />
    </div>
  );
};

export default DashboardAddBloodPage;
