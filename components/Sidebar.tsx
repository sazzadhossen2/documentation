"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  {
    label: "Overview",
    href: "/",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: "API Reference",
    href: "/api-docs",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    children: [
      { label: "Authentication", href: "/api-docs#authentication" },
      { label: "Profile", href: "/api-docs#profile" },
      { label: "Vehicles", href: "/api-docs#vehicles" },
      { label: "Stations", href: "/api-docs#stations" },
      { label: "Bookings", href: "/api-docs#bookings" },
      { label: "Payment", href: "/api-docs#payment" },
      { label: "Charging Session", href: "/api-docs#charging-session" },
      { label: "Admin APIs", href: "/api-docs#admin" },
    ],
  },
  {
    label: "Admin Panel",
    href: "/admin",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
    children: [
      { label: "Getting Started", href: "/admin#getting-started" },
      { label: "Dashboard", href: "/admin#dashboard" },
      { label: "Stations", href: "/admin#stations" },
      { label: "Brands & Models", href: "/admin#brands-models" },
      { label: "Bookings", href: "/admin#bookings" },
      { label: "Users", href: "/admin#users" },
    ],
  },
  {
    label: "Mobile App",
    href: "/app",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    children: [
      { label: "Tech Stack", href: "/app#tech-stack" },
      { label: "Architecture", href: "/app#architecture" },
      { label: "Features", href: "/app#features" },
      { label: "Project Structure", href: "/app#project-structure" },
    ],
  },
  {
    label: "Build & Deploy",
    href: "/build",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
      </svg>
    ),
    children: [
      { label: "Flutter Setup", href: "/build#flutter-setup" },
      { label: "Change Android Name", href: "/build#android-name" },
      { label: "Change iOS Name", href: "/build#ios-name" },
      { label: "Change App Icon", href: "/build#app-icon" },
      { label: "Build APK", href: "/build#build-apk" },
      { label: "Build iOS", href: "/build#build-ios" },
      { label: "Play Store Upload", href: "/build#play-store" },
      { label: "App Store Upload", href: "/build#app-store" },
    ],
  },
];

export default function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([pathname]);

  const toggleExpand = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href) ? prev.filter((h) => h !== href) : [...prev, href]
    );
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white border-r border-[var(--color-border)] transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-[var(--color-border)]">
          <div className="w-9 h-9 bg-[var(--color-accent)] rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="font-bold text-lg text-[var(--color-text)]">UV Charging</h1>
            <p className="text-xs text-[var(--color-text-muted)]">Documentation</p>
          </div>
          <button onClick={onClose} className="ml-auto lg:hidden p-1 hover:bg-gray-100 rounded">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 overflow-y-auto h-[calc(100%-80px)]">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={() => {
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full transition-all ${
                      isActive(item.href)
                        ? "bg-[var(--color-accent-light)] text-[var(--color-accent-hover)]"
                        : "text-[var(--color-text-muted)] hover:bg-gray-50 hover:text-[var(--color-text)]"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      onClick={() => toggleExpand(item.href)}
                      className="p-2 hover:bg-gray-100 rounded-lg ml-auto"
                    >
                      <svg
                        className={`w-4 h-4 transition-transform ${
                          expandedItems.includes(item.href) ? "rotate-90" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </div>
                {item.children && expandedItems.includes(item.href) && (
                  <ul className="ml-8 mt-1 space-y-0.5 border-l-2 border-[var(--color-border)]">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={() => {
                            if (window.innerWidth < 1024) onClose();
                          }}
                          className="block pl-4 py-1.5 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Version badge */}
          <div className="mt-8 px-3">
            <div className="bg-[var(--color-surface-dark)] rounded-lg p-3 text-center">
              <span className="text-xs text-[var(--color-text-muted)]">API Version</span>
              <p className="text-sm font-semibold text-[var(--color-text)]">v1.0.0</p>
              <span className="text-xs text-[var(--color-text-muted)]">Last updated: Mar 8, 2026</span>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}
