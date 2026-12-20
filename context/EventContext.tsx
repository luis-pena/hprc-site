"use client";

import { useEffect, useState } from "react";
import { getEvents, EventType } from "@/app/functions/getEvents";
import { EventContext } from "@/hooks/useEventContext";

type EventContextProviderType = {
  children: React.ReactNode;
};

export default function EventContextProvider({
  children,
}: EventContextProviderType) {
  const [data, setData] = useState<EventType[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseData = await getEvents();
        setData(responseData);
      } catch (err) {
        console.log("Error fetching data", err);
      }
    };

    fetchData();
  }, []);

  return (
    <EventContext.Provider value={{ data }}>{children}</EventContext.Provider>
  );
}
