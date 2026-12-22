import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin, Mic2 } from "lucide-react";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import {
  WOLFIES_EVENTS,
  getEventBySlug,
  getUpcomingEvents,
} from "@/data/wolfies-events";

export function generateStaticParams() {
  return WOLFIES_EVENTS.map((event) => ({ slug: event.slug }));
}

export default async function WolfiesDenEventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const related = getUpcomingEvents()
    .filter((e) => e.slug !== event.slug)
    .slice(0, 3);

  return (
    <div className="wolf-theme min-h-screen bg-black text-white selection:bg-[#8B0000] selection:text-white">
      <DevilsDenNavbar />

      <main className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/wolfies-den/events"
          className="inline-flex items-center gap-2 font-wolf-body text-xs font-bold tracking-wider text-[#808080] uppercase transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Events
        </Link>

        <div className="mt-6 overflow-hidden rounded-3xl border border-[#262626] bg-[#0D0B0D]">
          <div className="aspect-[16/8] overflow-hidden bg-black">
            <img
              src={event.coverImage}
              alt={event.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10">
            <span className="font-wolf-body text-[11px] font-extrabold tracking-[0.22em] text-[#8B0000] uppercase">
              {event.category}
            </span>
            <h1 className="mt-2 font-wolf-display text-4xl text-white sm:text-6xl">
              {event.name}
            </h1>

            <div className="mt-6 grid gap-4 border-y border-[#1F1F1F] py-5 text-sm text-[#D7CDD0] sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-[#8B0000]" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#8B0000]" />
                <span>
                  {event.startTime} – {event.endTime}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#8B0000]" />
                <span>{event.location}</span>
              </div>
              {event.performerOrHost && (
                <div className="flex items-center gap-2.5">
                  <Mic2 className="h-4 w-4 text-[#8B0000]" />
                  <span>{event.performerOrHost}</span>
                </div>
              )}
            </div>

            <p className="mt-6 max-w-3xl font-wolf-body text-sm leading-relaxed text-[#D7CDD0] sm:text-base">
              {event.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={event.bookingUrl || "/contact#book-table"}
                className="inline-flex items-center justify-center rounded-full bg-[#8B0000] px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-[0.16em] text-white uppercase transition hover:bg-white hover:text-black"
              >
                {event.status === "sold-out" ? "Sold Out" : "RSVP / Book a Table"}
              </Link>
              <Link
                href="/contact#private-events"
                className="inline-flex items-center justify-center rounded-full border border-[#262626] px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-[0.16em] text-[#D7CDD0] uppercase transition hover:border-white hover:text-white"
              >
                Event Enquiry
              </Link>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-wolf-accent text-2xl text-white sm:text-3xl">
              Related Upcoming Events
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/wolfies-den/events/${item.slug}`}
                  className="rounded-2xl border border-[#262626] bg-[#0D0B0D] p-5 transition hover:border-[#8B0000]"
                >
                  <span className="text-[10px] font-bold tracking-widest text-[#8B0000] uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-wolf-accent text-xl text-white">{item.name}</h3>
                  <p className="mt-2 text-xs text-[#808080]">{item.date}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <DevilsDenFooter />
    </div>
  );
}
