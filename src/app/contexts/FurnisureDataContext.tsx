"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

// Define data point types for Furnisure - 9 data points
export type FurnisureDataType = 
  | "full_name"
  | "phone_number"
  | "furniture_categories"
  | "quantity"
  | "rental_type"
  | "rental_duration"
  | "total_price"
  | "delivery_address"
  | "delivery_date_preference";

export interface FurnisureDataPoint {
  type: FurnisureDataType;
  value: string;
  verified: boolean;
  timestamp: Date;
}

interface FurnisureDataContextType {
  furnisureData: FurnisureDataPoint[];
  captureFurnisureData: (type: FurnisureDataType, value: string) => void;
  verifyFurnisureData: (type: FurnisureDataType, confirmed: boolean) => void;
  downloadFurnisureData: () => void;
  clearFurnisureData: () => void;
}

const FurnisureDataContext = createContext<FurnisureDataContextType | undefined>(
  undefined
);

// Initial data structure with all 9 fields for Furnisure
const initialFurnisureData: FurnisureDataPoint[] = [
  { type: "full_name", value: "", verified: false, timestamp: new Date() },
  { type: "phone_number", value: "", verified: false, timestamp: new Date() },
  { type: "furniture_categories", value: "", verified: false, timestamp: new Date() },
  { type: "quantity", value: "", verified: false, timestamp: new Date() },
  { type: "rental_type", value: "", verified: false, timestamp: new Date() },
  { type: "rental_duration", value: "", verified: false, timestamp: new Date() },
  { type: "total_price", value: "", verified: false, timestamp: new Date() },
  { type: "delivery_address", value: "", verified: false, timestamp: new Date() },
  { type: "delivery_date_preference", value: "", verified: false, timestamp: new Date() },
];

export const FurnisureDataProvider = ({ children }: { children: ReactNode }) => {
  const [furnisureData, setFurnisureData] = useState<FurnisureDataPoint[]>(initialFurnisureData);

  const captureFurnisureData = (type: FurnisureDataType, value: string) => {
    console.log(`[FurnisureDataContext] 🔵 Capturing data - Type: ${type}, Value: ${value}`);
    
    setFurnisureData((prev) => {
      // Check if this data type already exists
      const existingIndex = prev.findIndex((item) => item.type === type);
      
      if (existingIndex !== -1) {
        // Update existing data point
        const updated = [...prev];
        console.log(`[FurnisureDataContext] 🔄 Updating existing ${type} from "${updated[existingIndex].value}" to "${value}"`);
        updated[existingIndex] = {
          type,
          value,
          verified: false,
          timestamp: new Date(),
        };
        return updated;
      } else {
        // Add new data point
        console.log(`[FurnisureDataContext] ➕ Adding new data point: ${type}`);
        return [
          ...prev,
          {
            type,
            value,
            verified: false,
            timestamp: new Date(),
          },
        ];
      }
    });
    
    console.log(`[FurnisureDataContext] ✅ Successfully captured ${type}: ${value}`);
  };

  const verifyFurnisureData = (type: FurnisureDataType, confirmed: boolean) => {
    console.log(`[FurnisureDataContext] 🔍 Verifying ${type}: ${confirmed ? 'CONFIRMED' : 'NEEDS CORRECTION'}`);
    
    if (confirmed) {
      setFurnisureData((prev) =>
        prev.map((item) =>
          item.type === type ? { ...item, verified: true } : item
        )
      );
      console.log(`[FurnisureDataContext] ✅ ${type} has been verified`);
    } else {
      console.log(`[FurnisureDataContext] ⚠️ ${type} needs correction - will ask customer again`);
    }
  };

  const downloadFurnisureData = () => {
    const dataToDownload = {
      timestamp: new Date().toISOString(),
      service: "FurniSure Rentals - Dubai UAE",
      data: furnisureData.reduce((acc, item) => {
        acc[item.type] = {
          value: item.value,
          verified: item.verified,
          capturedAt: item.timestamp.toISOString(),
        };
        return acc;
      }, {} as Record<string, any>),
    };

    const blob = new Blob([JSON.stringify(dataToDownload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `furnisure-rental-data-${new Date().getTime()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    console.log("[Furnisure Data] Data downloaded");
  };

  const clearFurnisureData = () => {
    setFurnisureData([]);
    console.log("[Furnisure Data] Data cleared");
  };

  return (
    <FurnisureDataContext.Provider
      value={{
        furnisureData,
        captureFurnisureData,
        verifyFurnisureData,
        downloadFurnisureData,
        clearFurnisureData,
      }}
    >
      {children}
    </FurnisureDataContext.Provider>
  );
};

export const useFurnisureData = () => {
  const context = useContext(FurnisureDataContext);
  if (context === undefined) {
    throw new Error(
      "useFurnisureData must be used within a FurnisureDataProvider"
    );
  }
  return context;
};

