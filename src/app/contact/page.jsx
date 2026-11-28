"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function Contact() {
  const router = useRouter();
  return (
    <div className="flex-1 flex-col justify-center items-center bg-blue-700 flex">
      <div className="bg-gray-100 flex flex-col justify-center items-center py-4 px-6 rounded-2xl shadow-lg border border-gray-200 hover:shadow-blue-400/20 transition-all duration-300 ">
        <p className="text-xl font-bold text-gray-800">My Contact</p>
        <p className="font-bold text-gray-800 mt-2">
          Gmail: heroyuki.ballos@hcdc.edu.ph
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
