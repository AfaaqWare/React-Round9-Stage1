import React from "react";
import PublicLayout from "@/components/Layouts/PublicLayout";
export default function page() {
  return (
    <PublicLayout>
      <div className="bg-amber-700 p-5 text-center  text-white text-3xl">
        testmoional
      </div>

      <div className="bg-violet-700 p-5 text-center text-white text-3xl">
        pricing
      </div>

      <div className="bg-yellow-400 p-5 text-center text-white text-3xl">
        aside
      </div>

      <div className="bg-pink-500 p-5 text-center text-white text-3xl">
        contact
      </div>

      <div className="bg-green-700 p-5 mt-5px text-center text-white text-3xl fixed bottom-0 w-full">
        Footer
      </div>
    </PublicLayout>
  );
}
