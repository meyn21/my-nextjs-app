    "use client";
    import { useRouter } from "next/navigation";
    import React from "react";

    export default function Profile() {
    const router = useRouter();
    return (
        <div className="flex-1 flex-col justify-center items-center bg-blue-700 flex">
        <div className="bg-gray-100 flex flex-col justify-center items-center py-4 px-6 rounded-2xl shadow-lg border border-gray-200 hover:shadow-blue-400/20 transition-all duration-300 ">
            <img
            src="hachiware.jpg"
            className="rounded-full w-24 h-24 object-cover border-2"
            ></img>
            <p className="text-xl font-bold text-gray-800 left-1">My Profile</p>
            <p className="font-bold text-gray-800 mt-2">Name: Heroyuki B. Ballos</p>
            <p className="font-bold text-gray-800 mt-2">Age: 19</p>
            <p className="font-bold text-gray-800 mt-2">
            School: Holy Cross of Davao College
            </p>
            <p className="font-italic text-gray-400 mt-2">
            "Just somehow work out"
            </p>
        </div>
        <button
            className="mt-2 bg-white py-2 px-4 rounded shadow hover:cursor-pointer"
            onClick={() => router.back()}
        >
            Back to Home
        </button>
        </div>
    );
    }
