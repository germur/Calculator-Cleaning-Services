export enum ServiceCategory {
  RESIDENTIAL = 'RESIDENTIAL',
  COMMERCIAL = 'COMMERCIAL'
}

export enum ServiceType {
  STANDARD = 'STANDARD',
  DEEP = 'DEEP',
  MOVE_IN_OUT = 'MOVE_IN_OUT'
}

export interface BookingData {
  category: ServiceCategory;
  serviceType: ServiceType;
  bedrooms: number;
  bathrooms: number;
  squareFootage: number; // For commercial or large residential
  date: Date | null;
  timeSlot: string | null;
  userDetails: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zip: string;
    notes: string;
  };
}

export interface QuoteEstimate {
  estimatedPrice: number;
  estimatedHours: number;
  recommendation: string;
}

export const FLORIDA_CITIES = [
  "Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale", 
  "West Palm Beach", "Sarasota", "Naples", "Tallahassee"
];