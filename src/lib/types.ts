export type RentalAvailability = "available" | "featured-bundle" | "waitlist";

export interface RentalItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: "individual" | "collection";
  availability: RentalAvailability;
  badge?: string;
  savingsBadge?: string;
  price4Hr: number;
  price8Hr: number;
  tagline: string;
  description: string;
  image: string;
  secondaryImage?: string;
  included: string[];
  specs: {
    footprint: string;
    height: string;
    power: string;
    setting: string;
    setupTime: string;
  };
  idealFor: string[];
  notes?: string;
}

export interface AddOnItem {
  id: string;
  name: string;
  category: "keepsake" | "styling" | "service";
  price: number;
  priceUnit?: string;
  badge?: string;
  description: string;
  image?: string;
  turnaround?: string;
}

export interface TravelZone {
  id: string;
  label: string;
  towns: string;
  driveTime: string;
  fee: number;
  feeLabel: string;
  note: string;
}

export interface VenuePartner {
  id: string;
  name: string;
  city: string;
  address: string;
  style: string;
  capacity: string;
  distanceFromTyler: string;
  zone: "Zone 1" | "Zone 2" | "Zone 3" | "Zone 4";
  recommendedPlacement: string;
  bestPairing: string;
  description: string;
  image: string;
}

export interface FaqItem {
  id: string;
  category: "Booking & Retainer" | "Delivery & Setup" | "Outdoor & Weather" | "Audio Keepsakes" | "Magic Mirror & Waitlist";
  question: string;
  answer: string;
}

export interface TranscriptCue {
  timeSec: number;
  text: string;
}

export interface AudioSample {
  id: string;
  title: string;
  caller: string;
  relation: string;
  eventTag: string;
  durationSec: number;
  durationLabel: string;
  note: string;
  chordHz: number[];
  waveformSeed: number;
  cues: TranscriptCue[];
}

export interface StylingOption {
  id: string;
  label: string;
  description: string;
  swatch?: string;
  accent?: string;
  neonText?: string;
  included: boolean;
  upcharge: number;
}

export interface InquiryPayload {
  type: "reservation" | "waitlist" | "planner-partner";
  fullName: string;
  email: string;
  phone: string;
  eventDate?: string;
  startTime?: string;
  endTime?: string;
  venue?: string;
  travelZoneId?: string;
  guestCount?: string;
  packageId?: string;
  durationHours?: 4 | 8;
  addOnIds?: string[];
  estimatedTotal?: number;
  retainerAmount?: number;
  studioConfig?: {
    neonSign?: string;
    floorStyling?: string;
    phoneFinish?: string;
    mirrorOverlay?: string;
    greetingScript?: string;
  };
  notes?: string;
}

export interface StoredInquiry extends InquiryPayload {
  referenceId: string;
  status: "received" | "pending-confirmation" | "waitlisted";
  createdAt: string;
}

export interface PortalState {
  referenceId: string;
  coupleNames: string;
  eventType: string;
  eventDate: string;
  venue: string;
  city: string;
  packageName: string;
  durationLabel: string;
  totalPrice: number;
  retainerPaid: number;
  balanceDue: number;
  balanceDueDate: string;
  status: "Confirmed" | "Balance Upcoming" | "Keepsake Ready";
  assignedConcierge: string;
  deliveryWindow: string;
  pickupWindow: string;
  preferences: {
    neonSignId: string;
    floorStylingId: string;
    phoneFinishId: string;
    greetingScript: string;
    venueLoadInNote: string;
  };
  updatedAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  venueLabel: string;
  category: "Weddings" | "Telephone Booth" | "Audio Guestbook" | "Magic Mirror" | "Galas & Milestones";
  image: string;
  aspect: "landscape" | "portrait" | "square";
  stylingTags: string[];
  caption: string;
}
