"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Plus, Trash2 } from "lucide-react";
import {
  WOLFIES_EVENTS,
  WOLFIES_EVENT_CATEGORIES,
  type WolfiesEvent,
  type WolfiesEventCategory,
  type WolfiesEventStatus,
} from "@/data/wolfies-events";

export default function StorehouseEventsPage() {
  const [events, setEvents] = useState<WolfiesEvent[]>(WOLFIES_EVENTS);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<WolfiesEventCategory>("Live Music");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("19:00");
  const [endTime, setEndTime] = useState("22:00");
  const [location, setLocation] = useState("Wolfi's Den Rooftop");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<WolfiesEventStatus>("upcoming");
  const [formError, setFormError] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const trimmedName = name.trim();
    if (!trimmedName || !date) {
      setFormError("Event name and date are required.");
      return;
    }
    if (startTime && endTime && endTime <= startTime) {
      setFormError("End time must be after start time.");
      return;
    }
    const rawSlug = trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const safeSlug = rawSlug || "event";
    const next: WolfiesEvent = {
      slug: `${safeSlug}-${Date.now()}`,
      name: trimmedName,
      category,
      coverImage: "/images/sections/section-restaurant-atmosphere.webp",
      description: description.trim(),
      date,
      startTime,
      endTime,
      location: location.trim() || "Wolfi's Den Rooftop",
      status,
    };
    setEvents((prev) => [next, ...prev]);
    setName("");
    setDescription("");
    setDate("");
    setFormError(null);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">Events Manager</h1>
          <p className="mt-1 text-xs text-[#787774]">
            Manage Wolfi&apos;s Den live music, DJ nights, open mics, themed evenings, and
            community gatherings. Prototype state (in-memory only).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/wolfies-den/events"
            target="_blank"
            className="rounded-md border border-[#EAEAEA] bg-white px-3.5 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
          >
            Preview Events ↗
          </Link>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#8B0000] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#6B0000]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Event
          </button>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="grid gap-4 rounded-lg border border-[#EAEAEA] bg-white p-5 sm:grid-cols-2"
        >
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#2F3437]">Event Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Friday Acoustic Night"
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as WolfiesEventCategory)}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            >
              {WOLFIES_EVENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as WolfiesEventStatus)}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            >
              <option value="upcoming">Upcoming</option>
              <option value="sold-out">Sold Out</option>
              <option value="past">Past</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Start</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">End</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#2F3437]">Location</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#2F3437]">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          {formError && (
            <p className="rounded-md bg-[#FDEBEC] px-3 py-2 text-xs text-[#9F2F2D] sm:col-span-2">
              {formError}
            </p>
          )}
          <div className="flex items-center gap-2 sm:col-span-2">
            <button
              type="submit"
              className="rounded-md bg-[#8B0000] px-4 py-2 text-xs font-medium text-white hover:bg-[#6B0000]"
            >
              Save Event
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-md border border-[#EAEAEA] px-4 py-2 text-xs font-medium text-[#2F3437]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {events.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#EAEAEA] bg-white p-10 text-center">
          <Calendar className="mx-auto h-6 w-6 text-[#787774]" />
          <p className="mt-3 text-sm font-medium text-[#111111]">No events configured yet</p>
          <p className="mt-1 text-xs text-[#787774]">
            No fake schedules are seeded. Click &quot;Add Event&quot; to create a prototype
            event entry for Wolfi&apos;s Den.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#EAEAEA] rounded-lg border border-[#EAEAEA] bg-white">
          {events.map((event) => (
            <div
              key={event.slug}
              className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#111111]">{event.name}</span>
                  <span className="rounded bg-[#F7F6F3] px-2 py-0.5 text-[10px] font-semibold text-[#8B0000] uppercase">
                    {event.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#787774]">
                  {event.category} · {event.date} · {event.startTime}–{event.endTime} ·{" "}
                  {event.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEvents((prev) => prev.filter((e) => e.slug !== event.slug))}
                className="inline-flex items-center gap-1 self-start rounded border border-[#EAEAEA] px-2.5 py-1 text-xs text-[#9F2F2D] hover:bg-[#FDEBEC] sm:self-center"
              >
                <Trash2 className="h-3 w-3" /> Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
