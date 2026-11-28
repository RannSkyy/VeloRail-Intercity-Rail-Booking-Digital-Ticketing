export type Language = 'id' | 'en';

export type CurrencyCode = 'IDR' | 'USD';

export type TripType = 'one-way' | 'round-trip' | 'archive';

export type CabinClass = '1st' | '2nd';

export type SortFilter = 'fastest' | 'cheapest' | 'earliest' | 'express-only';

export type RegionFilter = 'all' | 'south' | 'central' | 'baltic';

export interface Station {
  id: string;
  name: string;
  city: string;
  code: string;
  region: Exclude<RegionFilter, 'all'>;
  platforms: number;
  dailyDepartures: number;
  amenities: string[];
  address: string;
  nextDepartures: {
    trainCode: string;
    destination: string;
    time: string;
    platform: string;
    status: 'On Time' | 'Boarding' | 'Platform Set';
  }[];
}

export interface DateOption {
  id: string;
  day: string;
  month: string;
  weekday: string;
  isoDate: string;
}

export interface TrainService {
  id: string;
  code: string;
  badge: string;
  name: string;
  fromStationId: string;
  toStationId: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  durationLabel: string;
  firstClassPrice: number;
  secondClassPrice: number;
  firstClassAvailable: number;
  secondClassAvailable: number;
  isExpress: boolean;
  amenities: string[];
  dateIds: string[];
}

export interface SeatItem {
  number: number;
  row: number;
  col: 'A' | 'B' | 'C' | 'D';
  isWindow: boolean;
  isAvailable: boolean;
}

export interface TrainCar {
  carNumber: number;
  label: string;
  cabinClass: CabinClass;
  seats: SeatItem[];
}

export interface AdditionalOption {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  iconClass: string;
}

export interface Ticket {
  id: string;
  reference: string;
  passengerName: string;
  passengerEmail: string;
  trainCode: string;
  trainName: string;
  fromCity: string;
  fromStation: string;
  toCity: string;
  toStation: string;
  dateLabel: string;
  departureTime: string;
  arrivalTime: string;
  durationLabel: string;
  carNumber: number;
  seatNumber: number;
  cabinClass: CabinClass;
  extras: string[];
  totalPrice: number;
  tripType: 'one-way' | 'round-trip';
  status: 'upcoming' | 'archived';
  createdAt: string;
}

export interface CorridorRoute {
  id: string;
  fromStationId: string;
  toStationId: string;
  title: string;
  durationLabel: string;
  frequency: string;
  startingPrice: number;
  highlight: string;
  trainCode: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  bookingRef: string;
  topic: string;
  message: string;
  consent: boolean;
}

export interface CheckoutFormValues {
  passengerName: string;
  passengerEmail: string;
}
