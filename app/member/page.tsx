"use client";

import { PageHeader, Card, Stat } from "@/components/PortalLayout";
import { MiniLine, Bars, Ring } from "@/components/charts";
import { GoldButton } from "@/components/ui";
import {
  memberWeeklySleep, memberWeekDays, memberProtocol,
} from "@/lib/mock/member-dashboard";

export default function MemberDashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Good evening, Amara"
        title="Your rhythm today"
        sub="A balanced Eagle day. Your recovery is trending upward — protect your 10am focus peak."
        action={<GoldButton to="/member/blueprint">View Blueprint</GoldButton>}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-ivory/40">Tonight's projected energy</p>
              <p className="mt-2 font-serif text-2xl">Steady wind-down from 8pm</p>
            </div>
            <span className="rounded-full bg-gold/15 px-3 py-1 text-xs text-gold">Optimal</span>
          </div>
          <div className="mt-6"><MiniLine data={[40, 55, 78, 82, 70, 60, 75, 68, 50, 35, 28]} h={120} /></div>
        </Card>
        <Card className="flex flex-col items-center justify-center text-center">
          <Ring value={86} label="Sleep" color="#f4b54d" size={150} />
          <p className="mt-4 text-sm text-ivory/55">Last night's score</p>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Avg Cycles" value="5.2" delta="↑ 0.4 vs last week" />
        <Stat label="Deep Sleep" value="22%" delta="Within optimal range" color="text-champagne" />
        <Stat label="Consistency" value="91%" delta="↑ 6% this month" color="text-elegant" />
        <Stat label="Recovery" value="High" delta="3 strong nights" color="text-sunrise" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <p className="mb-4 font-serif text-2xl">Weekly sleep duration</p>
          <Bars data={memberWeeklySleep} h={120} color="#354a82" />
          <div className="mt-2 flex justify-between text-xs text-ivory/40">{memberWeekDays.map((d, i) => <span key={i}>{d}</span>)}</div>
        </Card>
        <Card>
          <p className="mb-4 font-serif text-2xl">Today's protocol</p>
          <ul className="space-y-3">
            {memberProtocol.map(([t, l, done], i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${done ? "bg-gold text-midnight" : "border border-ivory/20"}`}>{done ? "✓" : ""}</span>
                <span className="font-mono text-xs text-amber w-12">{t}</span>
                <span className={done ? "text-ivory/45 line-through" : "text-ivory/80"}>{l}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
