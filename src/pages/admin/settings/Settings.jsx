import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

import Organization from "./Organization";
import RecentActivityContent from "./RecentActivityContent";
import Profile from "./Profile";
import Security from "./Security";
import APIKeys from "./APIKeys";
import Users from "./Users";

import {
  Building2,
  Activity,
  UserRound,
  LockKeyhole,
  KeyRound,
  UsersRound,
  X,
} from "lucide-react";

// =========================================================
// SETTINGS MENU
// =========================================================
const menuItems = [
  { id: "organization", label: "Organization", icon: Building2 },
  { id: "recent-activity", label: "Recent Activity", icon: Activity },
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "security", label: "Security", icon: LockKeyhole },
  { id: "api-keys", label: "API Keys", icon: KeyRound },
  { id: "users", label: "Users", icon: UsersRound },
];

export default function Settings() {
  const [searchParams] = useSearchParams();

  // =========================================================
  // ACTIVE SETTINGS SECTION
  // =========================================================
  const requested = searchParams.get("section");

  const [activeSection, setActiveSection] = useState(
    menuItems.some((item) => item.id === requested)
      ? requested
      : "organization"
  );

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]">
      <div
        className="
          relative flex h-[calc(100vh-120px)] w-full max-w-[1100px]
          overflow-hidden rounded-xl
          border border-white/[0.08]
          bg-[#0b0b0e]
          text-zinc-100
          shadow-2xl
        "
      >
        {/* =====================================================
            CLOSE BUTTON
        ===================================================== */}

        <button
          type="button"
          onClick={() => window.history.back()}
          className="
            absolute right-5 top-5 z-30
            flex h-8 w-8 items-center justify-center
            rounded-lg
            text-zinc-500
            transition
            hover:bg-white/[0.06]
            hover:text-zinc-200
          "
        >
          <X size={20} />
        </button>

        {/* =====================================================
            LEFT SETTINGS MENU
        ===================================================== */}

        <aside className="w-[240px] shrink-0 border-r border-white/[0.07] bg-[#101012]">
          <div className="border-b border-white/[0.07] px-4 py-4">
            <div className="flex items-center gap-2">
              <h1 className="text-[18px] font-bold text-zinc-100">
                Settings
              </h1>

              <span
                className="
                  flex h-5 w-5 items-center justify-center
                  rounded-full border border-zinc-600
                  text-[11px] text-zinc-500
                "
              >
                i
              </span>
            </div>
          </div>

          <nav className="py-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`
                    relative flex w-full items-center gap-3
                    px-5 py-3
                    text-left text-[14px]
                    transition
                    ${
                      active
                        ? "bg-white/[0.05] text-zinc-100"
                        : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200"
                    }
                  `}
                >
                  {active && (
                    <span className="absolute left-0 top-0 h-full w-[2px] bg-cyan-400" />
                  )}

                  <Icon size={17} />

                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* =====================================================
            RIGHT CONTENT
            (each section loads its own data from the API when opened)
        ===================================================== */}

        <section className="min-w-0 flex-1 overflow-y-auto">
          {activeSection === "organization" && <Organization />}

          {activeSection === "recent-activity" && (
            <RecentActivityContent />
          )}

          {activeSection === "profile" && <Profile />}

          {activeSection === "security" && <Security />}

          {activeSection === "api-keys" && <APIKeys />}

          {activeSection === "users" && <Users />}
        </section>
      </div>
    </div>
  );
}
