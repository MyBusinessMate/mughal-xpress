"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import {
  WOLFIES_EVENTS,
  WOLFIES_EVENT_CATEGORIES,
  type WolfiesEvent,
  type WolfiesEventCategory,
} from "@/data/wolfies-events";
import { isFirebaseConfigured } from "@/lib/firebase/client";
import { listBrandDocs } from "@/lib/storehouse/repositories/brand.repository";

export default function WolfiesDenEventsPage() {
  const [events, setEvents] = useState<WolfiesEvent[]>(WOLFIES_EVENTS);
  const [selectedTab, setSelectedTab] = useState<"upcoming" | "past">("upcoming");
  const [selectedCategory, setSelectedCategory] = useState<WolfiesEventCategory | "All">("All");

  useEffect(() => {
    if (!isFirebaseConfigured()) return;
    listBrandDocs<WolfiesEvent>("wolfies-den", "events")
      .then((docs) => {
        if (docs.length > 0) {
          setEvents(docs.map((d) => ({ ...d, slug: d.slug || d.id })));
        }
      })
      .catch(() => {
        // Fallback to static seed cleanly
      });
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesTab =
        selectedTab === "upcoming"
          ? event.status === "upcoming" || event.status === "sold-out"
          : event.status === "past";
      const matchesCategory =
        selectedCategory === "All" || event.category === selectedCategory;
      return matchesTab && matchesCategory;
    });
  }, [events, selectedTab, selectedCategory]);

  return (
    <div className="wolf-theme min-h-screen bg-black text-white selection:bg-[#8B0000] selection:text-white">
      <DevilsDenNavbar />

      <main className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-wolf-body text-[11px] font-bold tracking-[0.26em] text-[#8B0000] uppercase">
            Live Music · Open Mic · Community
          </p>
          <h1 className="mt-3 font-wolf-display text-4xl leading-tight text-white sm:text-6xl">
            Events at Wolfi&apos;s Den
          </h1>
          <p className="mt-4 font-wolf-body text-sm leading-relaxed text-[#808080] sm:text-base">
            From live acoustic sets and DJ nights to open mics, themed evenings, and creative
            workshops—discover what&apos;s happening on the rooftop.
          </p>
        </div>

        {/* Upcoming / Past Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-3 border-b border-[#262626] pb-4">
          {(["upcoming", "past"] as const).map((tab) => {
            const active = selectedTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full px-5 py-2 font-wolf-body text-xs font-extrabold tracking-wider uppercase transition ${
                  active
                    ? "bg-[#8B0000] text-white"
                    : "border border-[#262626] bg-[#0A0A0A] text-[#D7CDD0] hover:border-[#8B0000] hover:text-white"
                }`}
              >
                {tab === "upcoming" ? "Upcoming Events" : "Past Events"}
              </button>
            );
          })}
        </div>

        {/* Category Filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full px-4 py-1.5 font-wolf-body text-[11px] font-bold tracking-wider uppercase transition ${
              selectedCategory === "All"
                ? "bg-white text-black"
                : "border border-[#262626] bg-black text-[#808080] hover:border-[#8B0000] hover:text-white"
            }`}
          >
            All Categories
          </button>
          {WOLFIES_EVENT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 font-wolf-body text-[11px] font-bold tracking-wider uppercase transition ${
                  active
                    ? "bg-white text-black"
                    : "border border-[#262626] bg-black text-[#808080] hover:border-[#8B0000] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Events Grid or Empty State */}
        {filteredEvents.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <Link
                key={event.slug}
                href={`/wolfies-den/events/${event.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#0D0B0D] transition hover:border-[#8B0000]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={event.coverImage}
                    alt={event.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-wolf-body text-[10px] font-extrabold tracking-[0.2em] text-[#8B0000] uppercase">
                    {event.category}
                  </span>
                  <h2 className="mt-2 font-wolf-accent text-2xl text-white">
                    {event.name}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#808080]">
                    {event.description}
                  </p>
                  <div className="mt-5 space-y-1.5 border-t border-[#1F1F1F] pt-4 text-xs text-[#D7CDD0]">
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#8B0000]" />
                      {event.date}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-[#8B0000]" />
                      {event.startTime} – {event.endTime}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#8B0000]" />
                      {event.location}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-[#262626] bg-[#0D0B0D] p-10 text-center sm:p-14">
            <Sparkles className="mx-auto h-7 w-7 text-[#8B0000]" />
            <h2 className="mt-4 font-wolf-accent text-2xl text-white sm:text-3xl">
              {selectedTab === "upcoming"
                ? "New Rooftop Nights Are Being Announced Soon"
                : "Our Event Archive Is Just Getting Started"}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#808080]">
              We don&apos;t list placeholder schedules. Follow our social channels or reach out
              to host a live set, open mic, community meetup, or private celebration at
              Wolfi&apos;s Den.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact#private-events"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B0000] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-white hover:text-black"
              >
                Enquire About an Event <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-[#262626] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-[#D7CDD0] uppercase transition hover:border-white hover:text-white"
              >
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </main>

      <DevilsDenFooter />
    </div>
  );
}
