import { Language } from '../types/rail';

export const UI_COPY: Record<
  Language,
  {
    nav: {
      book: string;
      trips: string;
      routes: string;
      stations: string;
      support: string;
      bookSeat: string;
      openMenu: string;
      closeMenu: string;
      activeSuffix: string;
    };
    controls: {
      languageLabel: string;
      currencyLabel: string;
    };
    hero: {
      network: string;
      headline: string;
      subcopy: string;
      bookNow: string;
      viewPass: string;
      statRoute: string;
      statSeats: string;
      statOnTime: string;
      featuredMeta: string;
      featuredDesc: string;
      selectSeatBtn: string;
    };
    booking: {
      kicker: string;
      heading: string;
      subtitle: string;
      welcome: string;
      oneWay: string;
      roundTrip: string;
      archive: string;
      pastJourneys: string;
      archivedCount: string;
      noArchivedTitle: string;
      noArchivedDesc: string;
      bookAgain: string;
      from: string;
      to: string;
      swapAria: string;
      departureDate: string;
      filter: string;
      filterFastest: string;
      filterCheapest: string;
      filterEarliest: string;
      filterExpress: string;
      sameStationErr: string;
      noTrainsErr: string;
      resetFilter: string;
      firstClass: string;
      secondClass: string;
      seatsAvailable: string;
      seatsLabel: string;
      trainCar: string;
      seatsInCar: string;
      available: string;
      selected: string;
      occupied: string;
      frontOfTrain: string;
      additionalOptions: string;
      ticketSingular: string;
      roundTripLabel: string;
      chooseSeatHint: string;
      buyTicket: string;
      carWord: string;
      seatWord: string;
      windowWord: string;
      aisleWord: string;
      optionTitles: Record<string, { title: string; subtitle: string }>;
      carLabels: Record<number, string>;
    };
    trips: {
      kicker: string;
      heading: string;
      subtitle: string;
      emptyTitle: string;
      emptyDesc: string;
      bookBtn: string;
      upcomingBadge: string;
      passenger: string;
      bookingRef: string;
      trainCar: string;
      train: string;
      seat: string;
      downloadPdf: string;
      preview: string;
      activeReservations: string;
      selectInspectHint: string;
      newTrip: string;
      viewing: string;
      inspect: string;
    };
    routes: {
      corridorsKicker: string;
      corridorsHeading: string;
      corridorsDesc: string;
      fromLabel: string;
      selectRoute: string;
      departuresDaily: string;
      stationsKicker: string;
      stationsHeading: string;
      searchPlaceholder: string;
      searchAria: string;
      regions: { all: string; south: string; central: string; baltic: string };
      noStationsMatch: string;
      noStationsHint: string;
      resetFilters: string;
      platforms: string;
      dailyTrains: string;
      nextLabel: string;
      departuresBtn: string;
    };
    contact: {
      kicker: string;
      heading: string;
      desc: string;
      deskTitle: string;
      deskDesc: string;
      loungeTitle: string;
      loungeDesc: string;
      receivedTitle: string;
      receivedPrefix: string;
      receivedMid: string;
      receivedSuffix: string;
      sendAnother: string;
      nameLabel: string;
      emailLabel: string;
      topicLabel: string;
      refLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      consentText: string;
      sending: string;
      sendBtn: string;
      topics: string[];
    };
    modals: {
      checkoutTitle: string;
      routeLabel: string;
      assignmentLabel: string;
      journeyLabel: string;
      totalFare: string;
      passengerName: string;
      passengerEmail: string;
      cancel: string;
      issuing: string;
      issuePass: string;
      platformsWord: string;
      close: string;
      departFrom: string;
      previewTitle: string;
      printView: string;
      downloadFile: string;
      addonsLabel: string;
      noneLabel: string;
      archiveTitle: string;
      archiveDesc: string;
      keepActive: string;
      archiveBtn: string;
    };
    footer: {
      desc: string;
      navTitle: string;
      hubsTitle: string;
      deskLine: string;
      copyright: string;
      returnTop: string;
      backToTop: string;
    };
    toasts: {
      issued: string;
      downloaded: string;
      archived: string;
      rebooked: string;
      routeLoaded: string;
    };
  }
> = {
  en: {
    nav: {
      book: 'Book Tickets',
      trips: 'My Trips',
      routes: 'Routes',
      stations: 'Stations',
      support: 'Support',
      bookSeat: 'Book Seat',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      activeSuffix: 'active',
    },
    controls: {
      languageLabel: 'Language',
      currencyLabel: 'Currency',
    },
    hero: {
      network: 'Central European Intercity Network · Wroclaw · Krakow · Warsaw · Gdansk',
      headline: 'Express rail ticketing with exact seat control.',
      subcopy:
        'Compare intercity express departures, pick your exact window or aisle seat directly on the carriage map, and carry a scannable boarding pass on any device.',
      bookNow: 'Book Tickets Now',
      viewPass: 'View Upcoming Pass',
      statRoute: 'Wroclaw — Krakow',
      statSeats: 'Seats mapped per car',
      statOnTime: 'On-time IC+ departures',
      featuredMeta: '1st Class · Quiet Car · 41 seats left',
      featuredDesc: 'Includes reserved seat selection & instant digital pass',
      selectSeatBtn: 'Select Seat on IC 6120',
    },
    booking: {
      kicker: 'Interactive Booking & Carriage Map',
      heading: 'Book Tickets and Choose Your Exact Seat',
      subtitle:
        'Select your corridor, pick an express train, and reserve your preferred seat directly on the car layout.',
      welcome: 'Welcome back,',
      oneWay: 'One Way',
      roundTrip: 'Round Trip',
      archive: 'Archive',
      pastJourneys: 'Past Journeys',
      archivedCount: 'archived',
      noArchivedTitle: 'No archived journeys yet',
      noArchivedDesc: 'Completed or archived tickets will appear here for quick rebooking.',
      bookAgain: 'Book Again',
      from: 'From',
      to: 'To',
      swapAria: 'Swap origin and destination stations',
      departureDate: 'Departure Date',
      filter: 'Filter',
      filterFastest: 'The Fastest',
      filterCheapest: 'Lowest Fare',
      filterEarliest: 'Earliest First',
      filterExpress: 'Express IC+ Only',
      sameStationErr:
        'Origin and destination stations cannot be the same. Select a different destination station to view available trains.',
      noTrainsErr: 'No express trains match the current filter.',
      resetFilter: 'Reset Filter',
      firstClass: '1st Class',
      secondClass: '2nd Class',
      seatsAvailable: 'seats available',
      seatsLabel: 'Seats',
      trainCar: 'Train Car',
      seatsInCar: 'seats available',
      available: 'Available',
      selected: 'Selected',
      occupied: 'Occupied',
      frontOfTrain: 'Front of Train →',
      additionalOptions: 'Additional Options',
      ticketSingular: '1 Ticket',
      roundTripLabel: 'Round Trip',
      chooseSeatHint: 'Choose an available seat',
      buyTicket: 'Buy Ticket',
      carWord: 'Car',
      seatWord: 'Seat',
      windowWord: 'Window',
      aisleWord: 'Aisle',
      optionTitles: {
        'extra-luggage': { title: 'Extra Luggage', subtitle: '+1 large bag (23kg max)' },
        'quiet-zone': { title: 'Quiet Compartment', subtitle: 'Acoustic cabin guarantee' },
        'bike-rack': { title: 'Bicycle Reservation', subtitle: 'Dedicated vertical rack' },
      },
      carLabels: {
        1: 'Quiet 1st Class',
        2: 'Panoramic Lounge',
        3: 'Standard Comfort',
        4: 'Bike & Family Zone',
      },
    },
    trips: {
      kicker: 'Digital Boarding Wallet',
      heading: 'Upcoming Trips and Instant Boarding Passes',
      subtitle:
        'Carry verified tickets offline, download printable passes, or manage active seat reservations.',
      emptyTitle: 'No upcoming trips booked',
      emptyDesc:
        'Choose a route and seat above to generate your scannable digital boarding pass.',
      bookBtn: 'Book a Ticket',
      upcomingBadge: 'Upcoming Trips',
      passenger: 'Passenger',
      bookingRef: 'Booking Reference',
      trainCar: 'Train Car',
      train: 'Train',
      seat: 'Seat',
      downloadPdf: 'Download PDF',
      preview: 'Preview',
      activeReservations: 'Active Reservations',
      selectInspectHint:
        'Select any ticket to inspect its boarding barcode or download a copy.',
      newTrip: 'New Trip',
      viewing: 'Viewing',
      inspect: 'Inspect',
    },
    routes: {
      corridorsKicker: 'Express Intercity Network',
      corridorsHeading: 'High-Frequency Rail Corridors',
      corridorsDesc:
        'Jump directly to any featured intercity pairing to load schedules and live seat availability.',
      fromLabel: 'From',
      selectRoute: 'Select Route',
      departuresDaily: 'departures daily',
      stationsKicker: 'Station Concourse & Departures',
      stationsHeading: 'Explore Mainline Rail Stations',
      searchPlaceholder: 'Search station or code (e.g. WRO)...',
      searchAria: 'Search stations by city, name, or code',
      regions: {
        all: 'All Regions',
        south: 'Southern Rail',
        central: 'Central Hub',
        baltic: 'Baltic Line',
      },
      noStationsMatch: 'No stations match',
      noStationsHint: 'Try clearing your search or switching back to All Regions.',
      resetFilters: 'Reset Station Filters',
      platforms: 'platforms',
      dailyTrains: 'daily trains',
      nextLabel: 'Next',
      departuresBtn: 'Departures',
    },
    contact: {
      kicker: 'Passenger Desk & Group Reservations',
      heading: 'Need Help With a Ticket or Group Trip?',
      desc: 'Reach our station support coordinators for seat changes, luggage inquiries, accessibility assistance, or group bookings across any intercity line.',
      deskTitle: '24/7 Rail Dispatch Desk',
      deskDesc: 'support@velorail.eu · Average response under 15 minutes',
      loungeTitle: 'Wroclaw & Krakow Terminal Lounges',
      loungeDesc: 'Open daily 05:30 – 22:30 for 1st Class & digital pass holders',
      receivedTitle: 'Inquiry Received',
      receivedPrefix: 'Thank you,',
      receivedMid: 'Our passenger desk logged your message under case',
      receivedSuffix: 'and will reply to',
      sendAnother: 'Send Another Message',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      topicLabel: 'Topic',
      refLabel: 'Booking Reference (optional)',
      messageLabel: 'Message',
      messagePlaceholder: 'Share your travel date, train code, or question...',
      consentText:
        'I agree to let VeloRail passenger support reply to my email regarding this request.',
      sending: 'Sending Inquiry...',
      sendBtn: 'Send Message',
      topics: [
        'Seat & Ticket Assistance',
        'Extra Luggage & Bike',
        'Group Booking (8+ Passengers)',
        'Refund or Exchange',
        'Accessibility Support',
      ],
    },
    modals: {
      checkoutTitle: 'Confirm Ticket Reservation',
      routeLabel: 'Route',
      assignmentLabel: 'Assignment',
      journeyLabel: 'Journey',
      totalFare: 'Total Fare',
      passengerName: 'Passenger Full Name',
      passengerEmail: 'Digital Pass Email',
      cancel: 'Cancel',
      issuing: 'Issuing Pass...',
      issuePass: 'Issue Boarding Pass',
      platformsWord: 'Platforms',
      close: 'Close',
      departFrom: 'Depart from',
      previewTitle: 'Printable Boarding Summary',
      printView: 'Print View',
      downloadFile: 'Download Pass File',
      addonsLabel: 'Add-ons',
      noneLabel: 'None',
      archiveTitle: 'Move Trip to Archive?',
      archiveDesc: 'will be moved to your Archive tab for future rebooking.',
      keepActive: 'Keep Active',
      archiveBtn: 'Archive Trip',
    },
    footer: {
      desc: 'Intercity rail ticketing, live carriage seat maps, and digital boarding passes across Central Europe.',
      navTitle: 'Navigation',
      hubsTitle: 'Main Hubs',
      deskLine: 'Passenger Desk: support@velorail.eu · +48 71 700 42 10',
      copyright: '© 2026 VeloRail Intercity Ticketing. All rights reserved.',
      returnTop: 'Return to top',
      backToTop: 'Back to Top',
    },
    toasts: {
      issued: 'Boarding pass issued for Seat',
      downloaded: 'Downloaded boarding pass',
      archived: 'Trip moved to Archive.',
      rebooked: 'Route loaded into booking.',
      routeLoaded: 'loaded for booking.',
    },
  },
  id: {
    nav: {
      book: 'Pesan Tiket',
      trips: 'Perjalanan',
      routes: 'Rute',
      stations: 'Stasiun',
      support: 'Bantuan',
      bookSeat: 'Pilih Kursi',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      activeSuffix: 'aktif',
    },
    controls: {
      languageLabel: 'Bahasa',
      currencyLabel: 'Mata Uang',
    },
    hero: {
      network: 'Jaringan Kereta Antarkota Eropa Tengah · Wroclaw · Krakow · Warsaw · Gdansk',
      headline: 'Pemesanan tiket kereta cepat dengan pilihan kursi presisi.',
      subcopy:
        'Bandingkan jadwal kereta ekspres antarkota, pilih kursi jendela atau lorong langsung pada peta gerbong, dan simpan tiket digital di perangkat apa pun.',
      bookNow: 'Pesan Tiket Sekarang',
      viewPass: 'Lihat Tiket Aktif',
      statRoute: 'Wroclaw — Krakow',
      statSeats: 'Kursi terpetakan per gerbong',
      statOnTime: 'Ketepatan waktu kereta IC+',
      featuredMeta: 'Kelas 1 · Gerbong Tenang · 41 kursi tersisa',
      featuredDesc: 'Termasuk pemilihan kursi resmi & pas naik digital instan',
      selectSeatBtn: 'Pilih Kursi di IC 6120',
    },
    booking: {
      kicker: 'Pemesanan Interaktif & Peta Gerbong',
      heading: 'Pesan Tiket dan Tentukan Kursi Pilihan Anda',
      subtitle:
        'Pilih koridor rute, tentukan kereta ekspres, dan pesan kursi favorit langsung di denah gerbong.',
      welcome: 'Selamat datang kembali,',
      oneWay: 'Sekali Jalan',
      roundTrip: 'Pulang Pergi',
      archive: 'Arsip',
      pastJourneys: 'Riwayat Perjalanan',
      archivedCount: 'diarsipkan',
      noArchivedTitle: 'Belum ada riwayat perjalanan',
      noArchivedDesc:
        'Tiket yang telah selesai atau diarsipkan akan muncul di sini untuk pemesanan ulang.',
      bookAgain: 'Pesan Lagi',
      from: 'Dari',
      to: 'Ke',
      swapAria: 'Tukar stasiun asal dan tujuan',
      departureDate: 'Tanggal Keberangkatan',
      filter: 'Urutkan',
      filterFastest: 'Tercepat',
      filterCheapest: 'Harga Termurah',
      filterEarliest: 'Berangkat Paling Awal',
      filterExpress: 'Khusus Ekspres IC+',
      sameStationErr:
        'Stasiun asal dan tujuan tidak boleh sama. Pilih stasiun tujuan yang berbeda untuk melihat jadwal kereta.',
      noTrainsErr: 'Tidak ada kereta ekspres yang sesuai dengan filter.',
      resetFilter: 'Atur Ulang Filter',
      firstClass: 'Kelas 1',
      secondClass: 'Kelas 2',
      seatsAvailable: 'kursi tersedia',
      seatsLabel: 'Kursi',
      trainCar: 'Gerbong',
      seatsInCar: 'kursi tersedia',
      available: 'Tersedia',
      selected: 'Dipilih',
      occupied: 'Terisi',
      frontOfTrain: 'Arah Depan Kereta →',
      additionalOptions: 'Opsi Tambahan',
      ticketSingular: '1 Tiket',
      roundTripLabel: 'Pulang Pergi',
      chooseSeatHint: 'Pilih kursi yang tersedia',
      buyTicket: 'Beli Tiket',
      carWord: 'Gerbong',
      seatWord: 'Kursi',
      windowWord: 'Jendela',
      aisleWord: 'Lorong',
      optionTitles: {
        'extra-luggage': { title: 'Bagasi Ekstra', subtitle: '+1 koper besar (maks 23kg)' },
        'quiet-zone': { title: 'Kompartemen Tenang', subtitle: 'Jaminan kabin kedap suara' },
        'bike-rack': { title: 'Reservasi Sepeda', subtitle: 'Rak vertikal khusus sepeda' },
      },
      carLabels: {
        1: 'Kelas 1 Kabin Tenang',
        2: 'Lounge Panoramik',
        3: 'Standar Nyaman',
        4: 'Zona Sepeda & Keluarga',
      },
    },
    trips: {
      kicker: 'Dompet Tiket Digital',
      heading: 'Perjalanan Mendatang dan Pas Naik Instan',
      subtitle:
        'Simpan tiket terverifikasi secara luring, unduh pas cetak, atau kelola reservasi kursi aktif.',
      emptyTitle: 'Belum ada perjalanan terjadwal',
      emptyDesc:
        'Pilih rute dan kursi di atas untuk menerbitkan pas naik digital Anda.',
      bookBtn: 'Pesan Tiket',
      upcomingBadge: 'Perjalanan Mendatang',
      passenger: 'Penumpang',
      bookingRef: 'Kode Pemesanan',
      trainCar: 'Gerbong',
      train: 'Kereta',
      seat: 'Kursi',
      downloadPdf: 'Unduh PDF',
      preview: 'Pratinjau',
      activeReservations: 'Reservasi Aktif',
      selectInspectHint:
        'Pilih tiket untuk melihat kode batang boarding atau mengunduh salinan.',
      newTrip: 'Perjalanan Baru',
      viewing: 'Dilihat',
      inspect: 'Lihat',
    },
    routes: {
      corridorsKicker: 'Jaringan Ekspres Antarkota',
      corridorsHeading: 'Koridor Kereta Frekuensi Tinggi',
      corridorsDesc:
        'Pilih langsung pasangan rute utama untuk memuat jadwal dan ketersediaan kursi terkini.',
      fromLabel: 'Mulai',
      selectRoute: 'Pilih Rute',
      departuresDaily: 'keberangkatan harian',
      stationsKicker: 'Informasi Stasiun & Keberangkatan',
      stationsHeading: 'Jelajahi Stasiun Kereta Utama',
      searchPlaceholder: 'Cari stasiun atau kode (mis. WRO)...',
      searchAria: 'Cari stasiun berdasarkan kota, nama, atau kode',
      regions: {
        all: 'Semua Wilayah',
        south: 'Jalur Selatan',
        central: 'Pusat Utama',
        baltic: 'Jalur Baltik',
      },
      noStationsMatch: 'Tidak ada stasiun cocok untuk',
      noStationsHint: 'Coba hapus kata kunci atau pilih Semua Wilayah.',
      resetFilters: 'Atur Ulang Pencarian',
      platforms: 'peron',
      dailyTrains: 'kereta harian',
      nextLabel: 'Berikutnya',
      departuresBtn: 'Keberangkatan',
    },
    contact: {
      kicker: 'Layanan Penumpang & Pemesanan Grup',
      heading: 'Butuh Bantuan Tiket atau Perjalanan Grup?',
      desc: 'Hubungi koordinator layanan stasiun kami untuk ubah kursi, info bagasi, bantuan aksesibilitas, atau pemesanan rombongan di seluruh jalur antarkota.',
      deskTitle: 'Pusat Layanan Kereta 24/7',
      deskDesc: 'support@velorail.eu · Rata-rata balasan di bawah 15 menit',
      loungeTitle: 'Lounge Terminal Wroclaw & Krakow',
      loungeDesc: 'Buka setiap hari 05:30 – 22:30 bagi pemegang tiket Kelas 1 & pas digital',
      receivedTitle: 'Pesan Diterima',
      receivedPrefix: 'Terima kasih,',
      receivedMid: 'Tim layanan kami telah mencatat pesan Anda dengan nomor kasus',
      receivedSuffix: 'dan akan membalas ke',
      sendAnother: 'Kirim Pesan Lain',
      nameLabel: 'Nama Lengkap',
      emailLabel: 'Alamat Email',
      topicLabel: 'Topik',
      refLabel: 'Kode Pemesanan (opsional)',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tuliskan tanggal perjalanan, kode kereta, atau pertanyaan Anda...',
      consentText:
        'Saya setuju tim layanan VeloRail membalas email saya terkait pertanyaan ini.',
      sending: 'Mengirim Pesan...',
      sendBtn: 'Kirim Pesan',
      topics: [
        'Bantuan Kursi & Tiket',
        'Bagasi Ekstra & Sepeda',
        'Pemesanan Grup (8+ Penumpang)',
        'Pengembalian Dana atau Tukar Jadwal',
        'Bantuan Aksesibilitas',
      ],
    },
    modals: {
      checkoutTitle: 'Konfirmasi Pemesanan Tiket',
      routeLabel: 'Rute',
      assignmentLabel: 'Penempatan',
      journeyLabel: 'Perjalanan',
      totalFare: 'Total Tarif',
      passengerName: 'Nama Lengkap Penumpang',
      passengerEmail: 'Email Pengiriman Tiket',
      cancel: 'Batal',
      issuing: 'Menerbitkan Tiket...',
      issuePass: 'Terbitkan Pas Naik',
      platformsWord: 'Peron',
      close: 'Tutup',
      departFrom: 'Berangkat dari',
      previewTitle: 'Ringkasan Pas Naik Cetak',
      printView: 'Tampilan Cetak',
      downloadFile: 'Unduh Berkas Tiket',
      addonsLabel: 'Tambahan',
      noneLabel: 'Tidak ada',
      archiveTitle: 'Pindahkan Perjalanan ke Arsip?',
      archiveDesc: 'akan dipindahkan ke tab Arsip untuk pemesanan ulang nanti.',
      keepActive: 'Biarkan Aktif',
      archiveBtn: 'Arsipkan',
    },
    footer: {
      desc: 'Pemesanan tiket kereta antarkota, peta kursi gerbong langsung, dan pas naik digital di Eropa Tengah.',
      navTitle: 'Navigasi',
      hubsTitle: 'Stasiun Utama',
      deskLine: 'Layanan Penumpang: support@velorail.eu · +48 71 700 42 10',
      copyright: '© 2026 VeloRail Intercity Ticketing. Seluruh hak cipta dilindungi.',
      returnTop: 'Kembali ke atas',
      backToTop: 'Kembali ke Atas',
    },
    toasts: {
      issued: 'Pas naik diterbitkan untuk Kursi',
      downloaded: 'Pas naik berhasil diunduh',
      archived: 'Perjalanan dipindahkan ke Arsip.',
      rebooked: 'Rute dimuat ke pemesanan.',
      routeLoaded: 'dimuat ke pemesanan.',
    },
  },
};
