import { createContext, useContext } from "react";
import { EventType } from "@/app/functions/getEvents";

type EventContextType = {
  data: EventType[];
};

export const EventContext = createContext<EventContextType | null>(null);

export function useEventContext() {
  const eventContext = useContext(EventContext);

  if (!eventContext) {
    throw new Error(
      "useEventContext must be used within an EventContextProvider",
    );
  }

  return eventContext;
}
