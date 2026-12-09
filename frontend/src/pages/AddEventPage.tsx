// src/pages/AddEventPage.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/forms/EventForm";
import type { EventFormData } from "../types/campus-event";

const initialData: EventFormData = {
  title: "",
  category: "",
  date: "",
  time: "",
  location: "",
  capacity: "",
  description: "",
};

export default function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  async function handleSubmit(data: EventFormData) {
    setServerError("");
    try {
      await addEvent(data);
      navigate("/admin");
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  }

  return (
    <EventForm
      initialData={initialData}
      submitText="Kaydet"
      serverError={serverError}
      onSubmit={handleSubmit}
    />
  );
}
