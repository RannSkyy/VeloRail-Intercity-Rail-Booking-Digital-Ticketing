import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADDITIONAL_OPTIONS,
  BASE_TRAIN_SERVICES,
  STATIONS,
} from '../constants/railData';
import {
  buildPrintableTicketHtml,
  calculateTicketTotal,
  filterStations,
  formatCurrency,
  generateBookingReference,
  getAvailableTrains,
  parseTimeToMinutes,
  validateCheckoutForm,
  validateContactForm,
} from './booking';

test('formatCurrency formats USD and IDR Rupiah accurately', () => {
  assert.equal(formatCurrency(48, 'USD'), '$48');
  assert.equal(formatCurrency(48, 'USD', true), '$48.00');
  assert.equal(formatCurrency(48, 'IDR'), 'Rp 768.000');
  assert.equal(formatCurrency(56, 'IDR', true), 'Rp 896.000');
});

test('getAvailableTrains returns IC 6120 first for fastest Wroclaw to Krakow route', () => {
  const trains = getAvailableTrains('wroclaw', 'krakow', '2026-08-22', 'fastest');
  assert.ok(trains.length >= 2);
  assert.equal(trains[0].code, 'IC 6120');
  assert.ok(trains.some((t) => t.code === 'IC 6304'));
});

test('getAvailableTrains returns empty list when origin equals destination', () => {
  const trains = getAvailableTrains('wroclaw', 'wroclaw', '2026-08-22', 'fastest');
  assert.equal(trains.length, 0);
});

test('getAvailableTrains synthesizes trains for any distinct station pair', () => {
  const trains = getAvailableTrains('gdansk', 'katowice', '2026-08-22', 'cheapest');
  assert.equal(trains.length, 2);
  assert.ok(trains[0].secondClassPrice <= trains[1].secondClassPrice);
});

test('calculateTicketTotal adds 1st class base + extras and applies round-trip multiplier', () => {
  const ic6120 = BASE_TRAIN_SERVICES.find((t) => t.id === 'ic-6120');
  const oneWayWithLuggage = calculateTicketTotal({
    train: ic6120,
    cabinClass: '1st',
    tripType: 'one-way',
    selectedOptionIds: ['extra-luggage'],
    allOptions: ADDITIONAL_OPTIONS,
  });
  assert.equal(oneWayWithLuggage, 56);

  const roundTripBase = calculateTicketTotal({
    train: ic6120,
    cabinClass: '2nd',
    tripType: 'round-trip',
    selectedOptionIds: [],
    allOptions: ADDITIONAL_OPTIONS,
  });
  assert.equal(roundTripBase, 59.2);
});

test('parseTimeToMinutes converts 12-hour strings accurately', () => {
  assert.equal(parseTimeToMinutes('7:25 AM'), 445);
  assert.equal(parseTimeToMinutes('1:05 PM'), 785);
  assert.equal(parseTimeToMinutes('12:00 PM'), 720);
});

test('filterStations filters by query and region', () => {
  const southMatches = filterStations(STATIONS, 'krak', 'south');
  assert.equal(southMatches.length, 1);
  assert.equal(southMatches[0].id, 'krakow');

  const balticMatches = filterStations(STATIONS, '', 'baltic');
  assert.equal(balticMatches.length, 1);
  assert.equal(balticMatches[0].id, 'gdansk');
});

test('validateCheckoutForm catches empty name and invalid email in EN and ID', () => {
  const invalidEn = validateCheckoutForm({ passengerName: 'J', passengerEmail: 'bad' }, 'en');
  assert.ok(invalidEn.passengerName?.includes('at least 2'));
  assert.ok(invalidEn.passengerEmail?.includes('valid email'));

  const invalidId = validateCheckoutForm({ passengerName: 'J', passengerEmail: 'bad' }, 'id');
  assert.ok(invalidId.passengerName?.includes('minimal 2'));
  assert.ok(invalidId.passengerEmail?.includes('valid'));

  const valid = validateCheckoutForm({
    passengerName: 'Jasper Collins',
    passengerEmail: 'jasper@velorail.eu',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('validateContactForm enforces required fields and consent', () => {
  const errors = validateContactForm(
    {
      name: '',
      email: 'invalid',
      bookingRef: '',
      topic: '',
      message: 'short',
      consent: false,
    },
    'id'
  );
  assert.ok(errors.name?.includes('wajib'));
  assert.ok(errors.email?.includes('valid'));
  assert.ok(errors.topic);
  assert.ok(errors.message?.includes('minimal 10'));
  assert.ok(errors.consent);

  const clean = validateContactForm({
    name: 'Elena Nowak',
    email: 'elena@example.com',
    bookingRef: 'TRN-2024-789456',
    topic: 'Group Booking',
    message: 'Requesting group seating for 12 passengers on IC 6120.',
    consent: true,
  });
  assert.equal(Object.keys(clean).length, 0);
});

test('generateBookingReference and buildPrintableTicketHtml produce valid outputs with IDR', () => {
  const ref = generateBookingReference(42);
  assert.equal(ref, 'TRN-2026-000042');

  const html = buildPrintableTicketHtml(
    {
      id: '1',
      reference: ref,
      passengerName: 'Jasper McAllister',
      passengerEmail: 'jasper@velorail.eu',
      trainCode: 'IC6120',
      trainName: 'IC 6120 Express Intercity',
      fromCity: 'Wroclaw',
      fromStation: 'Wroclaw Glowny',
      toCity: 'Krakow',
      toStation: 'Krakow Glowny',
      dateLabel: '22 Aug, 7:25 AM',
      departureTime: '7:25 AM',
      arrivalTime: '10:35 AM',
      durationLabel: '3h 10m',
      carNumber: 15,
      seatNumber: 64,
      cabinClass: '1st',
      extras: ['Extra Luggage'],
      totalPrice: 56,
      tripType: 'one-way',
      status: 'upcoming',
      createdAt: '2026-08-15T09:15:00.000Z',
    },
    'IDR',
    'id'
  );
  assert.ok(html.includes('TRN-2026-000042'));
  assert.ok(html.includes('Rp 896.000'));
  assert.ok(html.includes('Pas Naik Digital'));
});
