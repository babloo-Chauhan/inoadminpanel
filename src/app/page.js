"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();

  useEffect(() => {
    // Automatically redirect to /admin/login
    router.push("/admin/login");
  }, [router]);

  return (
    <div className="flex justify-center items-center h-screen  ">
      <p className="text-blue-700 text-2xl">Redirecting to login...</p>
    </div>
  );
};

export default Page;
