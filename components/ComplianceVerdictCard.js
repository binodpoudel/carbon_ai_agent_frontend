import React from "react";
import { CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";

/**
 * ComplianceVerdictCard
 * Displays the compliance verdict (status and message)
 * Props:
 *  - verdict: { status: string, message: string }
 */
export default function ComplianceVerdictCard({ verdict }) {
  if (!verdict) return null;
  const colors =
    verdict.status === "Compliant"
      ? "bg-emerald-100 border-emerald-400 text-emerald-900"
      : "bg-red-100 border-red-400 text-red-900";
  const icon =
    verdict.status === "Compliant"
      ? <CheckCircleIcon className="h-12 w-12 text-emerald-500" />
      : <ExclamationCircleIcon className="h-12 w-12 text-red-500" />;
  return (
    <section className={`border-l-8 rounded-xl shadow-xl flex items-center gap-6 p-6 mb-8 ${colors}`}>
      <div className="flex-shrink-0">{icon}</div>
      <div>
        <div className="font-extrabold text-2xl">{verdict.status}</div>
        <div className="text-md">{verdict.message}</div>
      </div>
    </section>
  );
}