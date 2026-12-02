import AddBloodForm from "@/components/AddBloodForm/AddBloodForm";

const Blood = () => {
  return (
    <div className="min-h-screen bg-slate-50/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Post a <span className="text-teal-700">Blood Request</span>
          </h1>
          <p className="text-slate-600 text-sm md:text-base mt-1">
            Submit patient and hospital details so nearby donors can respond quickly.
          </p>
        </div>
        <AddBloodForm />
      </div>
    </div>
  );
};

export default Blood;
