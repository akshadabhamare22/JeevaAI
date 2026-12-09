
import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";
import ChatBot from "./chatbot/ChatBot";

// ============================================================
// TRUE WHEN THE VIEWPORT IS lg (1024px) OR WIDER
// ============================================================
function useIsDesktop() {
  const query = "(min-width: 1024px)";

  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setIsDesktop(e.matches);

    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

export default function Layout() {
  const location = useLocation();
  const isDesktop = useIsDesktop();

  // ============================================================
  // THEME STATE
  // ============================================================
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("JeevaAI-theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  // ============================================================
  // SIDEBAR STATE
  // - sidebarCollapsed: desktop collapse (72px / 260px)
  // - mobileOpen: mobile slide-in drawer
  // ============================================================
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // ============================================================
  // APPLY THEME TO <html>
  // ============================================================
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.style.colorScheme = isDark ? "dark" : "light";
    localStorage.setItem("JeevaAI-theme", isDark ? "dark" : "light");
  }, [isDark]);

  // ============================================================
  // SCROLL TO TOP + CLOSE MOBILE DRAWER ON ROUTE CHANGE
  // ============================================================
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const main = document.querySelector("main");
    if (main) {
      main.scrollTo({ top: 0, behavior: "instant" });
    }

    const scrollables = document.querySelectorAll(
      "[data-scroll-container], .page-scroll"
    );
    scrollables.forEach((el) => {
      el.scrollTo({ top: 0, behavior: "instant" });
    });

    setMobileOpen(false);
  }, [location.pathname]);

  // ============================================================
  // CLOSE DRAWER IF SCREEN GROWS TO DESKTOP SIZE
  // ============================================================
  useEffect(() => {
    if (isDesktop) setMobileOpen(false);
  }, [isDesktop]);

  // ============================================================
  // WHILE DRAWER IS OPEN: LOCK PAGE SCROLL, CLOSE ON ESCAPE
  // ============================================================
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // ============================================================
  // LISTEN FOR EXTERNAL THEME CHANGES
  // ============================================================
  useEffect(() => {
    const handler = (e) => setIsDark(e.detail === "dark");
    window.addEventListener("JeevaAI-theme-change", handler);
    return () =>
      window.removeEventListener("JeevaAI-theme-change", handler);
  }, []);

  // ============================================================
  // HANDLERS
  // ============================================================
  const handleThemeToggle = () => setIsDark((p) => !p);
  const handleSidebarToggle = () => setSidebarCollapsed((p) => !p);

  // ============================================================
  // LAYOUT
  // ============================================================
  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed && isDesktop}
        onToggle={handleSidebarToggle}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        theme={isDark ? "dark" : "light"}
        onThemeToggle={handleThemeToggle}
      />

      {/* Main content */}
      <div
        className={`
          flex min-h-dvh flex-col
          transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-[260px]"}
        `}
      >
        {/* Header */}
        <Header
          onThemeToggle={handleThemeToggle}
          theme={isDark ? "dark" : "light"}
          onMenuClick={() => setMobileOpen(true)}
        />

        {/* Page content */}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>

      {/* Floating chatbot, visible on every page */}
      <ChatBot userInitials="AB" />
    </div>
  );
}