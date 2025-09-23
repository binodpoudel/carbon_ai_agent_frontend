import React from "react";

// --- ICONS for the summary cards (SVG as React components) ---
const DocumentIcon = () => (
  <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth="2"/>
    <path d="M8 8h8M8 12h4" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const CloudIcon = () => (
  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeWidth="2" d="M7 19a5 5 0 0 1 0-10 7 7 0 0 1 14 2 5 5 0 0 1-5 8H7z"/>
  </svg>
);
const CheckIcon = () => (
  <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="10" strokeWidth="2"/>
    <path d="M8 12l2 2 4-4" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const BulbIcon = () => (
  <svg className="w-8 h-8 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeWidth="2" d="M12 3v1m0 16v1m8.66-10.66l-.71.71M4.05 4.05l-.71.71M21 12h-1M3 12H2m16.24 7.76l-.71-.71M4.05 19.95l-.71-.71M12 7a5 5 0 0 1 5 5c0 2.2-1.5 4-3 5v1a2 2 0 1 1-4 0v-1c-1.5-1-3-2.8-3-5a5 5 0 0 1 5-5z"/>
  </svg>
);

// --- CARD COMPONENT for summary data ---
function SummaryCard({ title, value, icon, color = "bg-white" }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-xl shadow-md p-5 ${color} w-full sm:w-1/2 md:w-1/4 transition hover:scale-105 hover:shadow-lg duration-200`}>
      <div className="mb-2">{icon}</div>
      <div className="text-xl font-bold text-gray-800">{value}</div>
      <div className="text-sm text-gray-600 mt-1 text-center">{title}</div>
    </div>
  );
}

/**
 * DASHBOARD PAGE
 * - Fully responsive (mobile/tablet/desktop)
 * - Clean, modern, eco/AI-themed
 * - Hero SVG illustration at top
 * - 4 summary cards
 * - AI Assistant quick tip
 */
export default function Dashboard() {
  // --- EXAMPLE DATA for the 4 summary cards (replace with API data if needed) ---
  const cards = [
    {
      title: "Total Documents",
      value: 25,
      icon: <DocumentIcon />,
      color: "bg-blue-50"
    },
    {
      title: "CO₂ Emissions (this month)",
      value: "4,500 kg",
      icon: <CloudIcon />,
      color: "bg-green-50"
    },
    {
      title: "Compliance",
      value: "Good",
      icon: <CheckIcon />,
      color: "bg-emerald-50"
    },
    {
      title: "AI Recommendations",
      value: 3,
      icon: <BulbIcon />,
      color: "bg-yellow-50"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e8f5e9] to-[#f9fbe7] flex flex-col items-center justify-start py-6 px-2">

      {/* --- Eco/AI Hero SVG --- */}
      <div className="w-full flex justify-center mb-6">
        <svg width="200" height="120" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="160" cy="160" rx="120" ry="18" fill="#C8E6C9" />
          {/* AI face */}
          <circle cx="160" cy="85" r="45" fill="#fff" stroke="#43A047" strokeWidth="4"/>
          <ellipse cx="145" cy="80" rx="5" ry="8" fill="#43A047"/>
          <ellipse cx="175" cy="80" rx="5" ry="8" fill="#43A047"/>
          <path d="M150 100 Q160 115, 170 100" stroke="#43A047" strokeWidth="3" fill="none" />
          {/* Leaf */}
          <path d="M205 60 Q230 70, 220 100 Q210 120, 200 105 Q210 90, 205 60" fill="#A5D6A7" stroke="#43A047" strokeWidth="2"/>
          {/* Chip lines */}
          <rect x="130" y="40" width="5" height="20" rx="2" fill="#A5D6A7"/>
          <rect x="185" y="40" width="5" height="20" rx="2" fill="#A5D6A7"/>
          <rect x="110" y="110" width="20" height="5" rx="2" fill="#A5D6A7"/>
          <rect x="190" y="110" width="20" height="5" rx="2" fill="#A5D6A7"/>
          {/* Sparkle */}
          <circle cx="130" cy="55" r="2" fill="#43A047"/>
          <circle cx="190" cy="55" r="2" fill="#43A047"/>
          <ellipse cx="160" cy="50" rx="4" ry="2" fill="#A5D6A7" />
        </svg>
      </div>

      {/* --- PAGE HEADER --- */}
      <div className="w-full max-w-3xl flex flex-col items-center justify-center mb-8">
        <h1 className="text-3xl font-extrabold text-green-900 mb-2 text-center">Welcome to Carbon Agent AI</h1>
        <p className="text-lg text-gray-700 text-center">
          Empowering you to track, analyze, and reduce your carbon footprint using the power of AI.
        </p>
      </div>

      {/* --- SUMMARY CARDS --- */}
      <section className="w-full max-w-3xl flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center md:gap-6">
        {cards.map((card, idx) => (
          <SummaryCard key={idx} {...card} />
        ))}
      </section>

      {/* --- AI Assistant Quick Tip --- */}
      <section className="w-full max-w-2xl mt-8 flex items-center justify-center bg-green-50 rounded-lg p-4 shadow-sm">
        <span className="mr-3">
          <BulbIcon />
        </span>
        <div className="text-green-800 text-base font-medium">
          <span className="font-bold">AI Tip:</span> &quot;Reducing paper usage in your workflow can lower your carbon footprint and operating costs.&quot;
        </div>
      </section>
    </main>
  );
}