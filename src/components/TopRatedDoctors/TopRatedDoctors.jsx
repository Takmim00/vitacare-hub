'use client'

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import TopRatedDoctorsCard from "../TopRatedDoctorsCard/TopRatedDoctorsCard";

const TopRatedDoctors = () => {
    const [topDoctors, setTopDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data } = await axios.get("/api/getAllDoctors");
                const mapped = (Array.isArray(data) ? data : []).slice(0, 8).map((doc) => ({
                    id: doc._id,
                    image: doc.imageLink,
                    rating: "4.9",
                    name: doc.name,
                    designation: doc.degree,
                    location: doc.location,
                    specialists: doc.category,
                }));
                setTopDoctors(mapped);
            } catch (err) {
                console.error("Failed to load top doctors:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    return (
        <div className="container mx-auto">
            <div className="bg-white px-5 md:px-10 lg:px-4 py-12 gap-5">
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold uppercase text-slate-900">
                        Meet The Top <span className="text-[#00BDE0]">Rated Doctors</span>
                    </h2>
                    <p className="text-slate-600 mt-2">Consult verified specialists across top hospitals</p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-80 rounded-2xl bg-slate-100 animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
                        {topDoctors.map((doctor) => (
                            <TopRatedDoctorsCard key={doctor.id} doctor={doctor} />
                        ))}
                    </div>
                )}

                <div className="flex flex-col justify-center items-center mt-10">
                    <Link href="/alldoctor">
                        <button className="bg-[#00BDE0] text-white px-10 py-2.5 rounded-full border-2 border-[#00BDE0] cursor-pointer transition-all hover:bg-transparent hover:text-[#00BDE0] font-semibold">
                            View All Doctors
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TopRatedDoctors;
// Pathologist Cardiologist Neurologist Gynocologist Dermatologist Physiologist ENT Surgeon Epidemiologist