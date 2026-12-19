"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { IconButton } from "./Button";
import { ThemeToggle } from "./ThemeProvider";
import { Avatar } from "./Feedback";
import { cn } from "@/lib/cn";

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: string;
}

export interface AppShellProps {
  appName: string;
  appSubtitle?: string;
  navItems: NavItem[];
  primaryAction?: {
    label: string;
    icon: string;
    onClick: () => void;
  };
  topBarSlot?: React.ReactNode;
  userInitials?: string;
  userName?: string;
  children: React.ReactNode;
}

/**
 * Gemini-inspired Material 3 Application Shell:
 * - Soft tonal collapsible navigation rail/drawer (#F0F4F9 light / #1E1F20 dark)
 * - Active pill indicator (primary-container) with filled Material Symbol
 * - Minimalist top bar with clean content canvas
 */
export function AppShell({
  appName,
  appSubtitle = "Material 3 Studio",
  navItems,
  primaryAction,
  topBarSlot,
  userInitials = "AS",
  userName = "Aman Sharma",
  children,
}: AppShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderNavLinks = (isCompact: boolean, onNavigate?: () => void) => (
    <nav className="flex flex-col gap-1 px-3" aria-label="Primary navigation">
      {navItems.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            title={isCompact ? item.label : undefined}
            className={cn(
              "md-focus-ring flex items-center gap-3 rounded-full transition-colors duration-150",
              isCompact ? "h-11 w-11 justify-center mx-auto" : "h-11 px-4",
              active
                ? "bg-primary-container text-on-primary-container font-medium"
                : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
            )}
          >
            <Icon name={item.icon} size="md" filled={active} />
            {!isCompact && (
              <>
                <span className="md-label-large flex-1 truncate">
                  {item.label}
                </span>
                {item.badge && (
                  <span className="rounded-full bg-secondary-container text-on-secondary-container px-2 py-0.5 text-[11px] font-medium">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex bg-background text-on-surface">
      {/* ── Desktop Gemini-Style Collapsible Navigation Rail / Drawer ── */}
      <aside
        className={cn(
          "hidden lg:flex flex-col shrink-0 bg-surface-container-low transition-all duration-200 sticky top-0 h-screen",
          collapsed ? "w-20" : "w-68"
        )}
      >
        <div
          className={cn(
            "flex items-center h-16 px-4",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <IconButton
              icon="menu"
              label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed((c) => !c)}
            />
            {!collapsed && (
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-7 w-7 rounded-sm bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
                  <Icon name="auto_awesome" size="sm" filled />
                </span>
                <div className="min-w-0">
                  <p className="md-title-small text-on-surface truncate">
                    {appName}
                  </p>
                  <p className="text-[11px] text-on-surface-variant truncate">
                    {appSubtitle}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Optional Gemini-style New Action Pill */}
        {primaryAction && (
          <div className="px-3 mb-3">
            <button
              type="button"
              onClick={primaryAction.onClick}
              title={collapsed ? primaryAction.label : undefined}
              className={cn(
                "md-focus-ring inline-flex items-center justify-center gap-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors duration-150 cursor-pointer",
                collapsed ? "h-11 w-11 mx-auto flex" : "h-11 px-4 w-full justify-start"
              )}
            >
              <Icon name={primaryAction.icon} size="md" tone="primary" />
              {!collapsed && (
                <span className="md-label-large truncate">
                  {primaryAction.label}
                </span>
              )}
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto py-1">
          {renderNavLinks(collapsed)}
        </div>

        {/* Bottom Workspace Identity */}
        <div className="p-3 mt-auto border-t border-outline-variant/40">
          <div
            className={cn(
              "flex items-center gap-3 rounded-full p-1.5",
              collapsed ? "justify-center" : "px-2"
            )}
          >
            <Avatar initials={userInitials} tone="secondary" size="sm" />
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="md-label-large text-on-surface truncate">
                  {userName}
                </p>
                <p className="text-[11px] text-on-surface-variant truncate">
                  M3 Enterprise Kit
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ── Mobile Navigation Drawer ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-scrim"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-72 flex-col bg-surface-container-low shadow-m3-3">
            <div className="flex items-center justify-between h-16 px-4">
              <div className="flex items-center gap-2">
                <span className="h-7 w-7 rounded-sm bg-primary text-on-primary inline-flex items-center justify-center">
                  <Icon name="auto_awesome" size="sm" filled />
                </span>
                <span className="md-title-medium">{appName}</span>
              </div>
              <IconButton
                icon="close"
                label="Close navigation"
                onClick={() => setMobileOpen(false)}
              />
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              {renderNavLinks(false, () => setMobileOpen(false))}
            </div>
          </aside>
        </div>
      )}

      {/* ── Main Viewport ── */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 bg-background/90 backdrop-blur-md">
          <div className="flex items-center gap-2 min-w-0">
            <IconButton
              icon="menu"
              label="Open navigation"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
            />
            <span className="lg:hidden md-title-medium truncate">{appName}</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {topBarSlot}
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-10 pb-14 pt-2 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
