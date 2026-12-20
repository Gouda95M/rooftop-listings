export type Language = 'en' | 'ar';

export type PropertyType = 'apartment' | 'house' | 'villa' | 'studio' | 'townhouse';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Property {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  neighborhood: LocalizedText;
  price: number;
  area: number;
  rooms: number;
  bathrooms: number;
  type: PropertyType;
  yearBuilt: number;
  images: string[];
  features: string[];
  description: LocalizedText;
  coordinates: Coordinates;
  listedAt: string;
  featured: boolean;
  agentId: string;
}

export interface Agent {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  phone: string;
  email: string;
  initials: string;
}

export interface ListingsResponse {
  items: Property[];
  total: number;
}

export interface PropertyResponse {
  property: Property;
  agent: Agent;
  similar: Property[];
}
