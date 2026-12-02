import AppointmentForm from "./components/Appointment-from";

const page = async ({ params }) => {
    const { id } = await params;

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold mb-2 uppercase">Doctor <span className='text-[#00BDE0]'>Appointment</span></h1>
                <p className="text-slate-600">Fill out the details below to confirm your consultation</p>
            </div>
            <div className="mb-10 bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                <AppointmentForm id={id}></AppointmentForm>
            </div>
        </div>
    );
};

export default page;