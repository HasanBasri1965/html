// src/pages/EditEventPage.tsx
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/forms/EventForm";
import NotFoundPage from "./NotFoundPage";
import type { EventFormData } from "../types/campus-event";
import { apiToInputDate } from "../utils/format-date";

export default function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const { events, loading, updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  const event = events.find((e) => e._id === id);

  if (!event) {
    return <NotFoundPage />;
  }

  if (user && event.owner !== user._id) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">
          Bu etkinliği düzenleme yetkiniz yok.
        </p>
        <p>
          <Link className="buton" to="/admin">
            ← Yönetime dön
          </Link>
        </p>
      </>
    );
  }

  async function handleSubmit(data: EventFormData) {
    if (!id) return;
    setServerError("");
    try {
      await updateEvent(id, data);
      navigate("/admin");
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        initialData={{
          title: event.title,
          category: event.category,
          date: apiToInputDate(event.date),
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description,
        }}
        submitText="Güncelle"
        serverError={serverError}
        onSubmit={handleSubmit}
      />
    </>
  );
}
