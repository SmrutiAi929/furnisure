import React, { Suspense } from "react";
import { LanguageProvider } from "@/app/contexts/LanguageContext";
import { TranscriptProvider } from "@/app/contexts/TranscriptContext";
import { EventProvider } from "@/app/contexts/EventContext";
import { FurnisureDataProvider } from "@/app/contexts/FurnisureDataContext";
import App from "@/app/App";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LanguageProvider>
        <FurnisureDataProvider>
          <TranscriptProvider>
            <EventProvider>
              <App />
            </EventProvider>
          </TranscriptProvider>
        </FurnisureDataProvider>
      </LanguageProvider>
    </Suspense>
  );
}
