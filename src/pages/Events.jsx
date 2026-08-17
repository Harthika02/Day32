import { useState } from "react";
import "./Events.css";

const UPCOMING_EVENTS = [
  {
    date: "2026-09-14",
    city: "Chicago, IL",
    venue: "Global Leadership Summit",
    topic: "Decisions in the Red Zone",
    status: "Open",
  },
  {
    date: "2026-10-02",
    city: "Austin, TX",
    venue: "HealthTech Forward Conference",
    topic: "Building the Resilient Team",
    status: "Few seats left",
  },
  {
    date: "2026-11-19",
    city: "London, UK",
    venue: "European Leadership Forum",
    topic: "Leading Through the Crisis You Didn't Plan For",
    status: "Open",
  },
  {
    date: "2027-01-22",
    city: "Toronto, ON",
    venue: "National Retail Leadership Conference",
    topic: "Decisions in the Red Zone",
    status: "Open",
  },
];

const PAST_EVENTS = [
  {
    date: "2026-06-03",
    city: "New York, NY",
    venue: "Fortune Most Powerful Women Summit",
    topic: "Building the Resilient Team",
  },
  {
    date: "2026-04-11",
    city: "San Francisco, CA",
    venue: "TEDxPresidio",
    topic: "Decisions in the Red Zone",
  },
  {
    date: "2026-02-27",
    city: "Miami, FL",
    venue: "National Healthcare Executives Forum",
    topic: "Leading Through the Crisis You Didn't Plan For",
  },
  {
    date: "2025-11-08",
    city: "Denver, CO",
    venue: "Mountain West HR Conference",
    topic: "Building the Resilient Team",
  },
];

function formatDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function EventRow({ event, isPast }) {
  return (
    <div className={`event-row ${isPast ? "is-past" : ""}`}>
      <span className="event-date">{formatDate(event.date)}</span>
      <span className="event-main">
        <span className="event-venue">{event.venue}</span>
        <span className="event-meta">
          {event.city} · {event.topic}
        </span>
      </span>
      {!isPast && (
        <span className={`status-badge ${event.status === "Open" ? "is-open" : "is-limited"}`}>
          {event.status}
        </span>
      )}
    </div>
  );
}

export default function Events() {
  const [tab, setTab] = useState("upcoming");
  const events = tab === "upcoming" ? UPCOMING_EVENTS : PAST_EVENTS;

  return (
    <div className="site">
      <main>
        <section className="events-page">
          <div className="events-header">
            <p className="eyebrow">On the road</p>
            <h1 className="section-title">Speaking calendar</h1>
            <p className="events-sub">
              Maya speaks at 15–20 events a year, chosen for rooms ready to act on what they
              hear. Browse upcoming dates or her recent stops below.
            </p>
          </div>

          <div className="events-tabs" role="tablist" aria-label="Event timeframe">
            <button
              role="tab"
              aria-selected={tab === "upcoming"}
              className={`events-tab ${tab === "upcoming" ? "is-active" : ""}`}
              onClick={() => setTab("upcoming")}
            >
              Upcoming
            </button>
            <button
              role="tab"
              aria-selected={tab === "past"}
              className={`events-tab ${tab === "past" ? "is-active" : ""}`}
              onClick={() => setTab("past")}
            >
              Past
            </button>
          </div>

          <div className="events-list">
            {events.map((event) => (
              <EventRow key={`${event.date}-${event.venue}`} event={event} isPast={tab === "past"} />
            ))}
          </div>

          <div className="events-footer">
            <h2>Don't see a date that works?</h2>
            <p>
              Reach out with your event dates and Maya's team will confirm availability within
              two business days.
            </p>
            <a className="btn btn-primary" href="mailto:booking@mayaellison.com">
              Request booking
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
