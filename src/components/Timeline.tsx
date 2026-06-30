import { TimelineEvent } from "@/lib/types";

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <ol className="space-y-4">
      {events.map((event) => (
        <li key={event.id} className="relative border-l border-line pl-4">
          <span className="absolute -left-1.5 top-1 h-3 w-3 rounded-full bg-fern" />
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-ink">{event.title}</p>
            <span className="text-xs text-moss">{event.time}</span>
          </div>
          <p className="text-xs font-semibold uppercase text-clay">{event.actor}</p>
          <p className="mt-1 text-sm leading-6 text-moss">{event.detail}</p>
        </li>
      ))}
    </ol>
  );
}
