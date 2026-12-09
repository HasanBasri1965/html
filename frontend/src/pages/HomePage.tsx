// src/pages/HomePage.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getUpcomingEvents } from "../api/event-service";
import EventList from "../components/events/EventList";

export default function HomePage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getUpcomingEvents()
      .then((list) => {
        if (!cancelled) {
          setEvents(list);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const upcomingEvents = events.slice(0, 2);

  return (
    <>
      <h2 className="bolum-baslik">Yaklaşan Etkinlikler</h2>
      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : (
        <EventList events={upcomingEvents} emptyText="Henüz etkinlik yok." />
      )}
      <p>
        <Link className="buton" to="/events">
          Tüm etkinlikleri gör
        </Link>
      </p>
    </>
  );
}
