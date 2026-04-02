"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  MOCK_BOOKINGS,
  TARGET_COMPANIES,
  type Booking,
  type TargetCompany,
} from "@/lib/data";

type Tab = "bookings" | "pipeline" | "analytics";

const STATUS_STYLES: Record<string, { variant: "success" | "warning" | "info" | "outline" | "destructive"; label: string }> = {
  pending: { variant: "warning", label: "Pending" },
  confirmed: { variant: "success", label: "Confirmed" },
  completed: { variant: "info", label: "Completed" },
  cancelled: { variant: "destructive", label: "Cancelled" },
};

const PIPELINE_STYLES: Record<string, { color: string; label: string }> = {
  prospect: { color: "bg-slate-100 text-slate-700", label: "Prospect" },
  contacted: { color: "bg-blue-100 text-blue-700", label: "Contacted" },
  proposal: { color: "bg-purple-100 text-purple-700", label: "Proposal" },
  won: { color: "bg-emerald-100 text-emerald-700", label: "Won" },
  lost: { color: "bg-red-100 text-red-700", label: "Lost" },
};

function DashboardNav({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <div className="border-b bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-base">🌿</span>
              </div>
              <span
                className="text-lg font-bold hidden sm:block"
                style={{ fontFamily: "var(--font-display)" }}
              >
                TerraCraft
              </span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <div className="flex gap-1">
              {(
                [
                  { id: "bookings", label: "Bookings" },
                  { id: "pipeline", label: "Target Companies" },
                  { id: "analytics", label: "Analytics" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    tab === t.id
                      ? "bg-primary text-white"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <Link href="/book">
            <Button size="sm">+ New Booking</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatsRow() {
  const stats = [
    {
      label: "Active Bookings",
      value: MOCK_BOOKINGS.filter((b) => b.status !== "completed" && b.status !== "cancelled").length,
      change: "+3 this week",
      icon: "📋",
    },
    {
      label: "Pipeline Value",
      value: "$334K/yr",
      change: "6 companies",
      icon: "💰",
    },
    {
      label: "Won Deals",
      value: TARGET_COMPANIES.filter((c) => c.status === "won").length,
      change: "$55K/yr closed",
      icon: "🏆",
    },
    {
      label: "Completion Rate",
      value: "96%",
      change: "+2% vs last month",
      icon: "📈",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground font-medium">
                {s.label}
              </span>
              <span className="text-xl">{s.icon}</span>
            </div>
            <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              {s.value}
            </div>
            <div className="text-xs text-muted-foreground mt-1">{s.change}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function BookingsTab() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = MOCK_BOOKINGS.filter((b) => {
    const matchesSearch =
      search === "" ||
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.companyName?.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <Input
          placeholder="Search bookings..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <div className="flex gap-2">
          {["all", "pending", "confirmed", "completed"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                statusFilter === s
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-muted-foreground hover:border-primary/30"
              }`}
            >
              {s === "all" ? "All" : STATUS_STYLES[s]?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-3">
        {filtered.map((booking) => (
          <BookingRow key={booking.id} booking={booking} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No bookings found matching your filters.
          </div>
        )}
      </div>
    </div>
  );
}

function BookingRow({ booking }: { booking: Booking }) {
  const [expanded, setExpanded] = useState(false);
  const style = STATUS_STYLES[booking.status];

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => setExpanded(!expanded)}
    >
      <CardContent className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl">{booking.service.icon}</div>
            <div>
              <div className="font-semibold text-sm flex items-center gap-2">
                {booking.customerName}
                {booking.companyName && (
                  <span className="text-muted-foreground font-normal text-xs">
                    — {booking.companyName}
                  </span>
                )}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {booking.service.name} · {booking.date} at {booking.time}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={style.variant}>{style.label}</Badge>
            <span className="text-xs text-muted-foreground font-mono">
              {booking.id}
            </span>
            <svg
              className={`w-4 h-4 text-muted-foreground transition-transform ${
                expanded ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        {expanded && (
          <div className="mt-4 pt-4 border-t grid sm:grid-cols-2 gap-4 text-sm animate-fade-in">
            <div>
              <span className="text-muted-foreground">Email: </span>
              <span>{booking.customerEmail}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Phone: </span>
              <span>{booking.customerPhone}</span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-muted-foreground">Address: </span>
              <span>{booking.address}</span>
            </div>
            {booking.propertySize && (
              <div>
                <span className="text-muted-foreground">Property: </span>
                <span className="capitalize">{booking.propertySize}</span>
              </div>
            )}
            {booking.notes && (
              <div className="sm:col-span-2">
                <span className="text-muted-foreground">Notes: </span>
                <span>{booking.notes}</span>
              </div>
            )}
            <div className="sm:col-span-2 flex gap-2 mt-2">
              <Button size="sm" variant="outline">
                Edit
              </Button>
              <Button size="sm" variant="outline">
                Reschedule
              </Button>
              {booking.status === "pending" && (
                <Button size="sm">Confirm</Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PipelineTab() {
  const [selectedCompany, setSelectedCompany] = useState<TargetCompany | null>(null);
  const stages = ["prospect", "contacted", "proposal", "won"];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2
            className="text-xl font-bold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Target Companies Pipeline
          </h2>
          <p className="text-sm text-muted-foreground">
            Track and manage your B2B prospects
          </p>
        </div>
        <Button size="sm" variant="outline">
          + Add Company
        </Button>
      </div>

      {/* Kanban-style pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stages.map((stage) => {
          const companies = TARGET_COMPANIES.filter(
            (c) => c.status === stage
          );
          const stageStyle = PIPELINE_STYLES[stage];
          return (
            <div key={stage}>
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${stageStyle.color}`}
                >
                  {stageStyle.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {companies.length}
                </span>
              </div>
              <div className="space-y-3">
                {companies.map((company) => (
                  <Card
                    key={company.id}
                    className="cursor-pointer hover:shadow-md transition-all hover:-translate-y-0.5"
                    onClick={() =>
                      setSelectedCompany(
                        selectedCompany?.id === company.id ? null : company
                      )
                    }
                  >
                    <CardContent className="py-3 px-4">
                      <div className="font-semibold text-sm">
                        {company.name}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {company.industry} · {company.properties} propert
                        {company.properties === 1 ? "y" : "ies"}
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm font-bold text-primary">
                          {company.estimatedValue}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {company.contactName}
                      </div>

                      {selectedCompany?.id === company.id && (
                        <div className="mt-3 pt-3 border-t text-xs space-y-2 animate-fade-in">
                          <div>
                            <span className="text-muted-foreground">
                              Email:{" "}
                            </span>
                            {company.contactEmail}
                          </div>
                          {company.notes && (
                            <div>
                              <span className="text-muted-foreground">
                                Notes:{" "}
                              </span>
                              {company.notes}
                            </div>
                          )}
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" variant="outline" className="h-7 text-xs">
                              Email
                            </Button>
                            <Button size="sm" className="h-7 text-xs">
                              Move Stage →
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
                {companies.length === 0 && (
                  <div className="text-center py-8 text-xs text-muted-foreground border-2 border-dashed rounded-lg">
                    No companies
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AnalyticsTab() {
  const months = ["Jan", "Feb", "Mar", "Apr"];
  const revenueData = [12400, 15800, 18200, 21500];
  const bookingData = [18, 24, 31, 28];
  const maxRevenue = Math.max(...revenueData);
  const maxBookings = Math.max(...bookingData);

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Monthly Revenue</CardTitle>
            <CardDescription>Q1 2026 performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-6 h-48">
              {months.map((month, i) => (
                <div key={month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-medium text-primary">
                    ${(revenueData[i] / 1000).toFixed(1)}K
                  </span>
                  <div
                    className="w-full bg-primary/80 rounded-t-md transition-all duration-500 hover:bg-primary"
                    style={{
                      height: `${(revenueData[i] / maxRevenue) * 140}px`,
                    }}
                  />
                  <span className="text-xs text-muted-foreground">{month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bookings Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Bookings Volume</CardTitle>
            <CardDescription>Monthly booking count</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-6 h-48">
              {months.map((month, i) => (
                <div key={month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-medium text-secondary">
                    {bookingData[i]}
                  </span>
                  <div
                    className="w-full bg-secondary/80 rounded-t-md transition-all duration-500 hover:bg-secondary"
                    style={{
                      height: `${(bookingData[i] / maxBookings) * 140}px`,
                    }}
                  />
                  <span className="text-xs text-muted-foreground">{month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Service breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Revenue by Service</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "Commercial Grounds", pct: 35, value: "$23,800" },
              { name: "Landscape Design", pct: 28, value: "$19,040" },
              { name: "Hardscaping", pct: 18, value: "$12,240" },
              { name: "Lawn Maintenance", pct: 12, value: "$8,160" },
              { name: "Tree Service", pct: 5, value: "$3,400" },
              { name: "Irrigation", pct: 2, value: "$1,360" },
            ].map((item) => (
              <div key={item.name} className="flex items-center gap-4">
                <div className="w-36 text-sm font-medium truncate">
                  {item.name}
                </div>
                <div className="flex-1 bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-700"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
                <div className="w-20 text-right text-sm font-medium">
                  {item.value}
                </div>
                <div className="w-10 text-right text-xs text-muted-foreground">
                  {item.pct}%
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  const [tab, setTab] = useState<Tab>("bookings");

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardNav tab={tab} setTab={setTab} />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <StatsRow />
        {tab === "bookings" && <BookingsTab />}
        {tab === "pipeline" && <PipelineTab />}
        {tab === "analytics" && <AnalyticsTab />}
      </div>
    </div>
  );
}
