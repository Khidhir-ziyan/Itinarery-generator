import { useState } from "react";

export function useItinerary() {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const resetItinerary = () => {
    setDestination("");
    setStartDate("");
    setEndDate("");
  };

  return {
    destination,
    startDate,
    endDate,
    setDestination,
    setStartDate,
    setEndDate,
    resetItinerary,
  };
}
