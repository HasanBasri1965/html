// src/pages/EventsPage.tsx
import { useEffect, useState } from "react";
import type { CampusEvent } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getEvents } from "../api/event-service";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

const CATEGORIES = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

export default function EventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("");

  function handleSearchChange(value: string) {
    setLoading(true);
    setSearchText(value);
  }

  function handleCategoryChange(value: string) {
    setLoading(true);
    setCategory(value);
  }

  useEffect(() => {
    let cancelled = false;
    getEvents({
      search: searchText.trim() || undefined,
      category: category || undefined,
    })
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
  }, [searchText, category]);

  const isFiltered = Boolean(searchText.trim() || category);

  return (
    <>
      <EventFilter
        searchText={searchText}
        onSearchChange={handleSearchChange}
        category={category}
        categories={CATEGORIES}
        onCategoryChange={handleCategoryChange}
      />

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : (
        <>
          {events.length > 0 && (
            <p className="sonuc">{events.length} etkinlik listeleniyor.</p>
          )}
          <EventList
            events={events}
            emptyText={
              isFiltered
                ? "Aramanıza uygun etkinlik bulunamadı."
                : "Henüz etkinlik yok."
            }
          />
        </>
      )}
    </>
  );
}
