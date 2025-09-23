import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import HomeIcon from "@mui/icons-material/Home";

const nav = [
  { name: "Dashboard", icon: <HomeIcon fontSize="small" />, href: "/dashboard" },
  { name: "Documents", href: "/documents" },
  { name: "Emissions", href: "/emissions" },
  { name: "Compliance", href: "/compliance" },
  { name: "Recommendations", href: "/recommendations" },
  { name: "Reports", href: "/reports" },
];

export default function Sidebar() {
  const router = useRouter();
  return (
    <aside
      className="fixed top-0 left-0 h-screen w-64 flex flex-col justify-between shadow-xl z-40"
      style={{
        background: "linear-gradient(160deg, #184B34 80%, #21b358 100%)",
        color: "#F5FFF5",
        borderRight: "1px solid #11402D",
      }}
    >
      <nav className="px-7 py-7 flex flex-col gap-5">
        <div className="font-extrabold text-2xl mb-7 tracking-wide flex items-center gap-2">
          {/* (Optional) Logo/Icon here */}
          <span>Carbon Agent</span>
        </div>
        <ul className="space-y-2">
          {nav.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 font-semibold px-3 py-2 rounded transition 
                  ${router.pathname === item.href
                    ? "bg-[#21b358] text-[#184B34] shadow"
                    : "hover:bg-[#184B34] hover:text-[#21b358]"
                  }`}
                style={{
                  fontWeight: router.pathname === item.href ? 800 : 600,
                  letterSpacing: ".5px",
                }}
              >
                {item.icon}
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="px-7 pb-7 text-xs opacity-80">
        &copy; {new Date().getFullYear()} Omdena Carbon Agents.
      </div>
    </aside>
  );
}