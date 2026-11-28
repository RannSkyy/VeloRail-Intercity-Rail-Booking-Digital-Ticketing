import { BASE_TRAIN_SERVICES, STATIONS } from '../constants/railData';
import {
  AdditionalOption,
  CabinClass,
  CheckoutFormValues,
  ContactFormValues,
  CurrencyCode,
  Language,
  RegionFilter,
  SortFilter,
  Station,
  Ticket,
  TrainService,
  TripType,
} from '../types/rail';

export const USD_TO_IDR_RATE = 16000;

export function formatCurrency(
  amountUsd: number,
  currency: CurrencyCode,
  includeCents = false
): string {
  if (currency === 'IDR') {
    const idrAmount = Math.round(amountUsd * USD_TO_IDR_RATE);
    const formatted = idrAmount
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `Rp ${formatted}`;
  }

  if (includeCents) {
    return `$${amountUsd.toFixed(2)}`;
  }
  return Number.isInteger(amountUsd) ? `$${amountUsd}` : `$${amountUsd.toFixed(2)}`;
}

export function getStationById(stationId: string): Station | undefined {
  return STATIONS.find((s) => s.id === stationId);
}

/**
 * Returns matching trains for a route and date.
 * If a pair of distinct stations has no explicit seeded route, deterministically synthesizes
 * direct & express intercity connections so every station pairing works end-to-end.
 */
export function getAvailableTrains(
  fromStationId: string,
  toStationId: string,
  dateId: string,
  sortFilter: SortFilter
): TrainService[] {
  if (!fromStationId || !toStationId || fromStationId === toStationId) {
    return [];
  }

  let matches = BASE_TRAIN_SERVICES.filter(
    (t) =>
      t.fromStationId === fromStationId &&
      t.toStationId === toStationId &&
      t.dateIds.includes(dateId)
  );

  if (matches.length === 0) {
    const fromSt = getStationById(fromStationId);
    const toSt = getStationById(toStationId);
    if (fromSt && toSt) {
      const hash =
        fromStationId.charCodeAt(0) * 7 + toStationId.charCodeAt(0) * 13;
      const baseDur = 145 + (hash % 65);
      const expressDur = Math.max(115, baseDur - 25);
      const formatDur = (mins: number) =>
        `${Math.floor(mins / 60)}h ${mins % 60}m`;

      matches = [
        {
          id: `ic-${fromSt.code.toLowerCase()}-${toSt.code.toLowerCase()}-1`,
          code: `IC ${(hash % 700) + 1200}`,
          badge: 'IC+',
          name: `IC ${(hash % 700) + 1200} Express Intercity`,
          fromStationId,
          toStationId,
          departureTime: '7:45 AM',
          arrivalTime: '10:55 AM',
          durationMinutes: baseDur,
          durationLabel: formatDur(baseDur),
          firstClassPrice: 48 + (hash % 12),
          secondClassPrice: 32 + (hash % 8),
          firstClassAvailable: 34,
          secondClassAvailable: 58,
          isExpress: true,
          amenities: ['A/C', 'Quiet Car', 'Bistro', 'Power Outlets'],
          dateIds: [dateId],
        },
        {
          id: `eip-${fromSt.code.toLowerCase()}-${toSt.code.toLowerCase()}-2`,
          code: `EIP ${(hash % 400) + 2100}`,
          badge: 'EIP',
          name: `EIP ${(hash % 400) + 2100} Pendolino`,
          fromStationId,
          toStationId,
          departureTime: '11:20 AM',
          arrivalTime: '1:55 PM',
          durationMinutes: expressDur,
          durationLabel: formatDur(expressDur),
          firstClassPrice: 62 + (hash % 10),
          secondClassPrice: 43 + (hash % 7),
          firstClassAvailable: 21,
          secondClassAvailable: 46,
          isExpress: true,
          amenities: ['A/C', 'Wi-Fi', 'Bistro', 'Priority Boarding'],
          dateIds: [dateId],
        },
      ];
    }
  }

  let filtered = [...matches];
  if (sortFilter === 'express-only') {
    filtered = filtered.filter((t) => t.isExpress);
  }

  filtered.sort((a, b) => {
    if (sortFilter === 'cheapest') {
      return a.secondClassPrice - b.secondClassPrice;
    }
    if (sortFilter === 'earliest') {
      return parseTimeToMinutes(a.departureTime) - parseTimeToMinutes(b.departureTime);
    }
    return a.durationMinutes - b.durationMinutes;
  });

  return filtered;
}

export function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + mins;
}

export function calculateTicketTotal(params: {
  train: TrainService | undefined;
  cabinClass: CabinClass;
  tripType: TripType;
  selectedOptionIds: string[];
  allOptions: AdditionalOption[];
}): number {
  const { train, cabinClass, tripType, selectedOptionIds, allOptions } = params;
  if (!train) return 0;

  const basePrice =
    cabinClass === '1st' ? train.firstClassPrice : train.secondClassPrice;
  const multiplier = tripType === 'round-trip' ? 1.85 : 1;
  const optionsSum = allOptions
    .filter((opt) => selectedOptionIds.includes(opt.id))
    .reduce((sum, opt) => sum + opt.price, 0);

  return Math.round((basePrice * multiplier + optionsSum) * 100) / 100;
}

export function filterStations(
  stations: Station[],
  query: string,
  region: RegionFilter
): Station[] {
  const normalizedQuery = query.trim().toLowerCase();
  return stations.filter((station) => {
    const matchesRegion = region === 'all' || station.region === region;
    if (!matchesRegion) return false;
    if (!normalizedQuery) return true;
    return (
      station.name.toLowerCase().includes(normalizedQuery) ||
      station.city.toLowerCase().includes(normalizedQuery) ||
      station.code.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function generateBookingReference(seedNumber?: number): string {
  const randomDigits =
    typeof seedNumber === 'number'
      ? String(Math.abs(seedNumber) % 1000000).padStart(6, '0')
      : String(Math.floor(100000 + Math.random() * 900000));
  return `TRN-2026-${randomDigits}`;
}

export function validateCheckoutForm(
  values: CheckoutFormValues,
  language: Language = 'en'
): Partial<Record<keyof CheckoutFormValues, string>> {
  const errors: Partial<Record<keyof CheckoutFormValues, string>> = {};
  if (!values.passengerName.trim() || values.passengerName.trim().length < 2) {
    errors.passengerName =
      language === 'id'
        ? 'Masukkan nama lengkap penumpang (minimal 2 karakter).'
        : 'Please enter the passenger full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.passengerEmail.trim() || !emailRegex.test(values.passengerEmail.trim())) {
    errors.passengerEmail =
      language === 'id'
        ? 'Masukkan alamat email yang valid untuk pengiriman tiket digital.'
        : 'Please enter a valid email address for digital ticket delivery.';
  }
  return errors;
}

export function validateContactForm(
  values: ContactFormValues,
  language: Language = 'en'
): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name =
      language === 'id'
        ? 'Nama lengkap wajib diisi (minimal 2 karakter).'
        : 'Full name is required (minimum 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email =
      language === 'id'
        ? 'Masukkan alamat email yang valid.'
        : 'Enter a valid email address.';
  }
  if (!values.topic.trim()) {
    errors.topic =
      language === 'id'
        ? 'Silakan pilih topik pertanyaan.'
        : 'Please select an inquiry topic.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message =
      language === 'id'
        ? 'Tuliskan pesan minimal 10 karakter agar tim kami dapat membantu Anda.'
        : 'Please include at least 10 characters describing how we can help.';
  }
  if (!values.consent) {
    errors.consent =
      language === 'id'
        ? 'Centang persetujuan agar kami dapat membalas pertanyaan Anda.'
        : 'Please confirm permission to reply regarding your inquiry.';
  }
  return errors;
}

export function buildPrintableTicketHtml(
  ticket: Ticket,
  currency: CurrencyCode = 'USD',
  language: Language = 'en'
): string {
  const extrasText =
    ticket.extras.length > 0
      ? ticket.extras.join(', ')
      : language === 'id'
      ? 'Tidak ada'
      : 'None';
  const totalText = formatCurrency(ticket.totalPrice, currency, true);
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8" />
  <title>VeloRail Boarding Pass - ${ticket.reference}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #f2f5f1; color: #0f1712; padding: 32px; }
    .card { max-width: 520px; margin: 0 auto; background: #fff; border-radius: 20px; padding: 28px; border: 1px solid #d9e2d8; }
    .brand { font-weight: 800; font-size: 20px; color: #1e6b3a; margin-bottom: 16px; }
    .row { display: flex; justify-content: space-between; margin: 12px 0; }
    .label { font-size: 12px; color: #5b6960; }
    .val { font-size: 16px; font-weight: 700; }
    .divider { border-top: 1px dashed #cbd5cc; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="card">
    <div class="brand">VeloRail ${language === 'id' ? 'Pas Naik Digital' : 'Digital Boarding Pass'}</div>
    <div class="label">${language === 'id' ? 'Penumpang' : 'Passenger'}</div>
    <div class="val">${ticket.passengerName}</div>
    <div class="row">
      <div><div class="label">${language === 'id' ? 'Dari' : 'From'} (${ticket.departureTime})</div><div class="val">${ticket.fromStation}</div></div>
      <div><div class="label">${language === 'id' ? 'Ke' : 'To'} (${ticket.arrivalTime})</div><div class="val">${ticket.toStation}</div></div>
    </div>
    <div class="divider"></div>
    <div class="row">
      <div><div class="label">${language === 'id' ? 'Kode Pemesanan' : 'Booking Reference'}</div><div class="val">${ticket.reference}</div></div>
      <div><div class="label">${language === 'id' ? 'Tanggal' : 'Date'}</div><div class="val">${ticket.dateLabel}</div></div>
    </div>
    <div class="row">
      <div><div class="label">${language === 'id' ? 'Kereta' : 'Train'}</div><div class="val">${ticket.trainCode}</div></div>
      <div><div class="label">${language === 'id' ? 'Gerbong' : 'Car'}</div><div class="val">${ticket.carNumber}</div></div>
      <div><div class="label">${language === 'id' ? 'Kursi' : 'Seat'}</div><div class="val">${ticket.seatNumber}</div></div>
      <div><div class="label">${language === 'id' ? 'Kelas' : 'Class'}</div><div class="val">${ticket.cabinClass === '1st' ? (language === 'id' ? 'Kelas 1' : '1st Class') : (language === 'id' ? 'Kelas 2' : '2nd Class')}</div></div>
    </div>
    <div class="divider"></div>
    <div class="row">
      <div><div class="label">${language === 'id' ? 'Tambahan' : 'Add-ons'}</div><div>${extrasText}</div></div>
      <div><div class="label">${language === 'id' ? 'Total Bayar' : 'Total Paid'}</div><div class="val">${totalText}</div></div>
    </div>
  </div>
</body>
</html>`;
}
