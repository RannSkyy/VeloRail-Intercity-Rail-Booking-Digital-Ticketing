import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BackToTopButton } from './components/BackToTopButton';
import { BookingWorkspace } from './components/BookingWorkspace';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  CheckoutModal,
  ConfirmArchiveModal,
  StationDeparturesModal,
  TicketPreviewModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { RoutesAndStations } from './components/RoutesAndStations';
import { TripsSection } from './components/TripsSection';
import {
  ADDITIONAL_OPTIONS,
  DATE_OPTIONS,
  INITIAL_TRAIN_CARS,
  SEED_TICKETS,
} from './constants/railData';
import { UI_COPY } from './constants/translations';
import { useLenisScroll } from './hooks/useLenisScroll';
import {
  CabinClass,
  CheckoutFormValues,
  CorridorRoute,
  CurrencyCode,
  Language,
  SortFilter,
  Station,
  Ticket,
  TrainCar,
  TripType,
} from './types/rail';
import {
  buildPrintableTicketHtml,
  calculateTicketTotal,
  generateBookingReference,
  getAvailableTrains,
  getStationById,
} from './utils/booking';

const TICKETS_STORAGE_KEY = 'velorail_tickets_v2';
const PREFS_STORAGE_KEY = 'velorail_prefs_v1';

function loadInitialTickets(): Ticket[] {
  try {
    const raw = window.localStorage.getItem(TICKETS_STORAGE_KEY);
    if (!raw) return SEED_TICKETS;
    const parsed = JSON.parse(raw) as Ticket[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return SEED_TICKETS;
  } catch {
    return SEED_TICKETS;
  }
}

function loadInitialPrefs(): { language: Language; currency: CurrencyCode } {
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { language: 'en', currency: 'USD' };
    const parsed = JSON.parse(raw) as {
      language?: Language;
      currency?: CurrencyCode;
    };
    return {
      language: parsed.language === 'id' ? 'id' : 'en',
      currency: parsed.currency === 'IDR' ? 'IDR' : 'USD',
    };
  } catch {
    return { language: 'en', currency: 'USD' };
  }
}

export default function App() {
  const { showBackToTop, activeSection, scrollToSection, scrollToTop } =
    useLenisScroll();

  const initialPrefs = useMemo(() => loadInitialPrefs(), []);
  const [language, setLanguage] = useState<Language>(initialPrefs.language);
  const [currency, setCurrency] = useState<CurrencyCode>(initialPrefs.currency);

  const [tripType, setTripType] = useState<TripType>('one-way');
  const [fromStationId, setFromStationId] = useState<string>('wroclaw');
  const [toStationId, setToStationId] = useState<string>('krakow');
  const [selectedDateId, setSelectedDateId] = useState<string>('2026-08-22');
  const [sortFilter, setSortFilter] = useState<SortFilter>('fastest');
  const [selectedTrainId, setSelectedTrainId] = useState<string>('ic-6120');
  const [cabinClass, setCabinClass] = useState<CabinClass>('1st');
  const [trainCars, setTrainCars] = useState<TrainCar[]>(INITIAL_TRAIN_CARS);
  const [selectedCarNumber, setSelectedCarNumber] = useState<number>(1);
  const [selectedSeatNumber, setSelectedSeatNumber] = useState<number | null>(6);
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([
    'extra-luggage',
  ]);

  const [tickets, setTickets] = useState<Ticket[]>(loadInitialTickets);
  const [selectedTicketId, setSelectedTicketId] = useState<string>(() => {
    const initial = loadInitialTickets();
    return initial.find((t) => t.status === 'upcoming')?.id ?? initial[0]?.id ?? '';
  });

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [inspectedStation, setInspectedStation] = useState<Station | null>(null);
  const [previewTicket, setPreviewTicket] = useState<Ticket | null>(null);
  const [archiveTargetTicket, setArchiveTargetTicket] = useState<Ticket | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = UI_COPY[language];

  useEffect(() => {
    try {
      window.localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      // Ignore storage errors
    }
  }, [tickets]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PREFS_STORAGE_KEY,
        JSON.stringify({ language, currency })
      );
    } catch {
      // Ignore storage errors
    }
  }, [language, currency]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const availableTrains = useMemo(
    () => getAvailableTrains(fromStationId, toStationId, selectedDateId, sortFilter),
    [fromStationId, toStationId, selectedDateId, sortFilter]
  );

  const selectedTrain = useMemo(() => {
    return (
      availableTrains.find((tr) => tr.id === selectedTrainId) ?? availableTrains[0]
    );
  }, [availableTrains, selectedTrainId]);

  const totalPrice = useMemo(
    () =>
      calculateTicketTotal({
        train: selectedTrain,
        cabinClass,
        tripType,
        selectedOptionIds,
        allOptions: ADDITIONAL_OPTIONS,
      }),
    [selectedTrain, cabinClass, tripType, selectedOptionIds]
  );

  const upcomingTickets = useMemo(
    () => tickets.filter((tk) => tk.status === 'upcoming'),
    [tickets]
  );

  const archivedTickets = useMemo(
    () => tickets.filter((tk) => tk.status === 'archived'),
    [tickets]
  );

  const fromStation = getStationById(fromStationId);
  const toStation = getStationById(toStationId);
  const selectedDate =
    DATE_OPTIONS.find((d) => d.id === selectedDateId) ?? DATE_OPTIONS[2];

  const handleSwapStations = () => {
    setFromStationId(toStationId);
    setToStationId(fromStationId);
  };

  const handleSelectCar = (carNumber: number) => {
    setSelectedCarNumber(carNumber);
    const car = trainCars.find((c) => c.carNumber === carNumber);
    if (car) {
      setCabinClass(car.cabinClass);
      const firstFree = car.seats.find((s) => s.isAvailable);
      setSelectedSeatNumber(firstFree ? firstFree.number : null);
    }
  };

  const handleCabinClassChange = (nextClass: CabinClass) => {
    setCabinClass(nextClass);
    const currentCar = trainCars.find((c) => c.carNumber === selectedCarNumber);
    if (currentCar && currentCar.cabinClass !== nextClass) {
      const matchingCar = trainCars.find((c) => c.cabinClass === nextClass);
      if (matchingCar) {
        setSelectedCarNumber(matchingCar.carNumber);
        const firstFree = matchingCar.seats.find((s) => s.isAvailable);
        setSelectedSeatNumber(firstFree ? firstFree.number : null);
      }
    }
  };

  const handleToggleOption = (optionId: string) => {
    setSelectedOptionIds((prev) =>
      prev.includes(optionId)
        ? prev.filter((id) => id !== optionId)
        : [...prev, optionId]
    );
  };

  const handleConfirmPurchase = (values: CheckoutFormValues) => {
    if (!selectedTrain || selectedSeatNumber === null || !fromStation || !toStation) {
      return;
    }

    const extrasLabels = ADDITIONAL_OPTIONS.filter((o) =>
      selectedOptionIds.includes(o.id)
    ).map((o) => t.booking.optionTitles[o.id]?.title ?? o.title);

    const newTicket: Ticket = {
      id: `tkt-${Date.now()}`,
      reference: generateBookingReference(),
      passengerName: values.passengerName.trim(),
      passengerEmail: values.passengerEmail.trim(),
      trainCode: selectedTrain.code.replace(/\s+/g, ''),
      trainName: selectedTrain.name,
      fromCity: fromStation.city,
      fromStation: fromStation.name,
      toCity: toStation.city,
      toStation: toStation.name,
      dateLabel: `${selectedDate.day} ${selectedDate.month}, ${selectedTrain.departureTime}`,
      departureTime: selectedTrain.departureTime,
      arrivalTime: selectedTrain.arrivalTime,
      durationLabel: selectedTrain.durationLabel,
      carNumber: selectedCarNumber,
      seatNumber: selectedSeatNumber,
      cabinClass,
      extras: extrasLabels,
      totalPrice,
      tripType: tripType === 'round-trip' ? 'round-trip' : 'one-way',
      status: 'upcoming',
      createdAt: new Date().toISOString(),
    };

    setTrainCars((prevCars) =>
      prevCars.map((car) => {
        if (car.carNumber !== selectedCarNumber) return car;
        return {
          ...car,
          seats: car.seats.map((s) =>
            s.number === selectedSeatNumber ? { ...s, isAvailable: false } : s
          ),
        };
      })
    );

    const currentCar = trainCars.find((c) => c.carNumber === selectedCarNumber);
    const nextSeat = currentCar?.seats.find(
      (s) => s.isAvailable && s.number !== selectedSeatNumber
    );
    setSelectedSeatNumber(nextSeat ? nextSeat.number : null);

    setTickets((prev) => [newTicket, ...prev]);
    setSelectedTicketId(newTicket.id);
    setCheckoutOpen(false);
    setToastMessage(
      `${t.toasts.issued} ${newTicket.seatNumber} (${newTicket.reference}).`
    );
    scrollToSection('trips');
  };

  const handleDownloadTicket = (ticket: Ticket) => {
    const html = buildPrintableTicketHtml(ticket, currency, language);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `VeloRail-Pass-${ticket.reference}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setToastMessage(`${t.toasts.downloaded} ${ticket.reference}.`);
  };

  const handleArchiveTicket = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((tk) => (tk.id === ticketId ? { ...tk, status: 'archived' } : tk))
    );
    setToastMessage(t.toasts.archived);
  };

  const handleRebookArchived = (ticket: Ticket) => {
    const fromMatch = ticket.fromStation.toLowerCase().includes('wroc')
      ? 'wroclaw'
      : ticket.fromStation.toLowerCase().includes('wars')
      ? 'warszawa'
      : ticket.fromStation.toLowerCase().includes('krak')
      ? 'krakow'
      : 'poznan';
    const toMatch = ticket.toStation.toLowerCase().includes('krak')
      ? 'krakow'
      : ticket.toStation.toLowerCase().includes('wroc')
      ? 'wroclaw'
      : ticket.toStation.toLowerCase().includes('gda')
      ? 'gdansk'
      : 'warszawa';

    setFromStationId(fromMatch);
    setToStationId(toMatch === fromMatch ? 'krakow' : toMatch);
    setTripType('one-way');
    setToastMessage(t.toasts.rebooked);
  };

  const handleSelectCorridor = (corridor: CorridorRoute) => {
    setFromStationId(corridor.fromStationId);
    setToStationId(corridor.toStationId);
    setTripType('one-way');
    scrollToSection('book');
    setToastMessage(`${corridor.title} ${t.toasts.routeLoaded}`);
  };

  const handleQuickSelectFeatured = () => {
    setFromStationId('wroclaw');
    setToStationId('krakow');
    setSelectedDateId('2026-08-22');
    setSelectedTrainId('ic-6120');
    setTripType('one-way');
    scrollToSection('book');
  };

  const handleBookFromStation = (stationId: string) => {
    setFromStationId(stationId);
    if (toStationId === stationId) {
      setToStationId(stationId === 'krakow' ? 'wroclaw' : 'krakow');
    }
    setTripType('one-way');
    scrollToSection('book');
  };

  const selectedExtrasLabels = ADDITIONAL_OPTIONS.filter((o) =>
    selectedOptionIds.includes(o.id)
  ).map((o) => t.booking.optionTitles[o.id]?.title ?? o.title);

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f5f1] text-[#0f1712]">
      <Navbar
        activeSection={activeSection}
        upcomingCount={upcomingTickets.length}
        language={language}
        currency={currency}
        onLanguageChange={setLanguage}
        onCurrencyChange={setCurrency}
        onNavigate={scrollToSection}
        onScrollTop={scrollToTop}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          currency={currency}
          onLanguageChange={setLanguage}
          onCurrencyChange={setCurrency}
          onBookNow={() => scrollToSection('book')}
          onViewPass={() => scrollToSection('trips')}
          onQuickSelectFeatured={handleQuickSelectFeatured}
        />

        <BookingWorkspace
          language={language}
          currency={currency}
          tripType={tripType}
          onTripTypeChange={setTripType}
          fromStationId={fromStationId}
          toStationId={toStationId}
          onFromStationChange={setFromStationId}
          onToStationChange={setToStationId}
          onSwapStations={handleSwapStations}
          selectedDateId={selectedDateId}
          onDateChange={setSelectedDateId}
          sortFilter={sortFilter}
          onSortFilterChange={setSortFilter}
          availableTrains={availableTrains}
          selectedTrain={selectedTrain}
          onSelectTrain={setSelectedTrainId}
          cabinClass={cabinClass}
          onCabinClassChange={handleCabinClassChange}
          trainCars={trainCars}
          selectedCarNumber={selectedCarNumber}
          onSelectCar={handleSelectCar}
          selectedSeatNumber={selectedSeatNumber}
          onSelectSeat={setSelectedSeatNumber}
          selectedOptionIds={selectedOptionIds}
          onToggleOption={handleToggleOption}
          totalPrice={totalPrice}
          archivedTickets={archivedTickets}
          onRebookArchived={handleRebookArchived}
          onOpenCheckout={() => setCheckoutOpen(true)}
        />

        <TripsSection
          language={language}
          currency={currency}
          upcomingTickets={upcomingTickets}
          selectedTicketId={selectedTicketId}
          onSelectTicket={setSelectedTicketId}
          onDownloadTicket={handleDownloadTicket}
          onPreviewTicket={setPreviewTicket}
          onRequestCancelTicket={setArchiveTargetTicket}
          onJumpToBook={() => scrollToSection('book')}
        />

        <RoutesAndStations
          language={language}
          currency={currency}
          onSelectCorridor={handleSelectCorridor}
          onInspectStation={setInspectedStation}
        />

        <ContactSection language={language} />
      </main>

      <Footer
        language={language}
        currency={currency}
        onLanguageChange={setLanguage}
        onCurrencyChange={setCurrency}
        onNavigate={scrollToSection}
        onScrollTop={scrollToTop}
      />

      <BackToTopButton
        visible={showBackToTop}
        label={t.footer.backToTop}
        onClick={scrollToTop}
      />

      <CheckoutModal
        open={checkoutOpen}
        language={language}
        currency={currency}
        onClose={() => setCheckoutOpen(false)}
        train={selectedTrain}
        fromStation={fromStation}
        toStation={toStation}
        dateLabel={`${selectedDate.day} ${selectedDate.month}, ${
          selectedTrain?.departureTime ?? ''
        }`}
        carNumber={selectedCarNumber}
        seatNumber={selectedSeatNumber}
        cabinClass={cabinClass}
        tripType={tripType}
        extrasLabels={selectedExtrasLabels}
        totalPrice={totalPrice}
        onConfirmPurchase={handleConfirmPurchase}
      />

      <StationDeparturesModal
        station={inspectedStation}
        language={language}
        onClose={() => setInspectedStation(null)}
        onBookFromStation={handleBookFromStation}
      />

      <TicketPreviewModal
        ticket={previewTicket}
        language={language}
        currency={currency}
        onClose={() => setPreviewTicket(null)}
        onDownload={handleDownloadTicket}
      />

      <ConfirmArchiveModal
        ticket={archiveTargetTicket}
        language={language}
        onClose={() => setArchiveTargetTicket(null)}
        onConfirmArchive={handleArchiveTicket}
      />

      <AnimatePresence>
        {toastMessage ? (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 z-50 px-5 py-3.5 rounded-2xl bg-[#0f1712] text-white text-xs sm:text-sm font-medium shadow-xl border border-white/10 flex items-center gap-2.5 max-w-[90vw]"
          >
            <i
              className="ri-checkbox-circle-fill text-[#6ee787] text-lg shrink-0"
              aria-hidden="true"
            />
            <span>{toastMessage}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
