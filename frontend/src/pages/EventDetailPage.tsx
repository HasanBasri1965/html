// src/pages/EventDetailPage.tsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventDetail from "../components/events/EventDetail";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    let cancelled = false;
    getEventById(id)
      .then((data) => {
        if (!cancelled) {
          setEvent(data);
          setError("");
          setLoadedId(id);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setEvent(null);
          setError(getErrorMessage(err));
          setLoadedId(id);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (!id) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">
          Kayıt bulunamadı.
        </p>
        <p>
          <Link className="buton" to="/events">
            ← Listeye dön
          </Link>
        </p>
      </>
    );
  }

  if (loadedId !== id) {
    return <p>Yükleniyor...</p>;
  }

  if (error || !event) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">
          {error || "Etkinlik bulunamadı."}
        </p>
        <p>
          <Link className="buton" to="/events">
            ← Listeye dön
          </Link>
        </p>
      </>
    );
  }

  return <EventDetail event={event} />;
}
