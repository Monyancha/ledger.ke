'use client';

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import Image from 'next/image';
import { IconCalculator } from "@tabler/icons-react";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const role = session?.user?.role || "Guest";

  useEffect(() => {
    console.log("Session Data:", session, status);
    if (status === "loading") return;

    if (status === "authenticated") {
      // Redirect all authenticated users to dashboard
      router.push("/dashboard");
    } else {
      router.push("/auth/signin");
    }
  }, [status, router]);

  return (
    <section className="flex items-center justify-center min-h-screen px-4 bg-gray-100">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center space-y-4">
          
          {/* Logo */}
          <div className="flex justify-center items-center space-x-3">
            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
              <IconCalculator size={32} className="text-white" />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-800">Ledger.ke Accounting</h1>
              <p className="text-sm text-gray-600">Complete Accounting System</p>
            </div>
          </div>

          {/* Message */}
          <header className="text-center space-y-1 mt-4">
            <h2 className="text-lg font-semibold text-gray-800">Getting things ready for you</h2>
            <p className="text-gray-600 text-sm">Please wait...</p>
          </header>
        </div>
      </div>
    </section>
  );
}
