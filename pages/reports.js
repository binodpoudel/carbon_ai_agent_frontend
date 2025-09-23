import React from "react";
export default function ReportsPage() {
  // When user clicks download, call the API route above
  const handleDownload = async (type) => {
    const res = await fetch(`/api/reports/download?type=${type}`);
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = type === "pdf" ? "report.pdf" : "report.xlsx";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full min-h-screen bg-[#F6FFF6]">
      <main className="flex-1 flex flex-col items-center py-10 px-2 md:px-6">
        <div className="w-full max-w-xl bg-white shadow rounded-lg p-6 border border-green-200">
          <h2 className="text-2xl font-bold text-[#1B5E20] mb-4">
            Download Emissions Report
          </h2>
          <div className="flex flex-col md:flex-row gap-4">
            <button
              onClick={() => handleDownload("pdf")}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded shadow"
            >
              Download PDF
            </button>
            <button
              onClick={() => handleDownload("excel")}
              className="bg-green-500 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded shadow"
            >
              Download Excel
            </button>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Get the latest emission and compliance data in your preferred format.
          </p>
        </div>
      </main>
    </div>
  );
}