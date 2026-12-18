/* Langezijds Explorer: all text and map content (English + Dutch).
 *
 * To add a team video: paste the YouTube video ID (the part after "v=" or after "youtu.be/")
 * into the stop's `video` field, e.g. video: "dQw4w9WgXcQ". Upload videos as "Unlisted".
 *
 * Coordinates (x, y) use the coordinate system of UT's general Langezijds floor maps
 * (see tools/build_geometry.py). Floor 1 = ground floor, floor 2 = first floor.
 */
window.LZ_CONTENT = {
  verified: "December 2026",

  ui: {
    en: {
      tagline: "ITC · University of Twente",
      heroTitle: "Find your way around <span>Langezijds</span>",
      heroText: "Tap a number on the map to explore the building. Every stop has a short video made by students who use Langezijds every day.",
      startTour: "Start the tour",
      floor1: "Floor 1", floor1sub: "Ground floor",
      floor2: "Floor 2", floor2sub: "First floor",
      findPlaceholder: "Find a room, e.g. 2409",
      find: "Find",
      layerFacilities: "Toilets & lifts",
      layerExits: "Emergency exits",
      legend: "Legend",
      zoomIn: "Zoom in", zoomOut: "Zoom out", fit: "Show whole map",
      stop: "Stop", of: "of",
      next: "Next stop", prev: "Previous",
      close: "Close",
      goodToKnow: "Good to know",
      onFloor: "On",
      videoSoon: "Video coming soon",
      videoSoonText: "Our team is filming this spot. Check back soon!",
      watch: "Watch the video",
      stairsTo2: "Main stairs · up to floor 2",
      stairsTo1: "Main stairs · down to floor 1",
      emergencyBtn: "Emergency",
      quickOpen: "Open Mon–Fri 08:00–18:00",
      quickEntrance: "Entrance: O&O square side",
      quickEmergency: "Emergency: 053 489 2222",
      visitTitle: "Plan your visit",
      visitIntro: "Everything a first-time visitor needs, checked against the University of Twente's official pages.",
      rulesTitle: "House rules",
      rulesIntro: "Langezijds is a working building. Please help keep it pleasant and safe for everyone.",
      emergencyTitle: "In an emergency",
      emergencyIntro: "Save this number in your phone now:",
      roomFound: "Room {room} is on {floor}, in the {wing} area (highlighted). Follow the room numbers on the doors from there.",
      roomExact: "Room {room}: {name}. It's on {floor} (marked on the map).",
      roomInvalid: "Type a Langezijds room number, such as 1235 or LA 2409. The first digit is the floor (1 or 2).",
      roomHelp: "How room numbers work: LA 2409 = Langezijds, floor <b>2</b>, area <b>24</b>xx.",
      approx: "Simplified map, not to scale. Always follow the green exit signs in the building.",
      sourcesTitle: "Sources & credits",
      aboutTitle: "About this guide",
      verifiedOn: "Information checked",
      legendTitle: "What the colours mean",
      wingArea: "{wing} area",
      offline: "",
      tourDone: "That's the tour! Enjoy your visit to Langezijds.",
      floorShort: "floor",
      youAreLooking: "You are looking at",
      openMaps: "Open in Google Maps",
      stopsTitle: "The 9 stops"
    },
    nl: {
      tagline: "ITC · Universiteit Twente",
      heroTitle: "Vind je weg in <span>Langezijds</span>",
      heroText: "Tik op een nummer op de kaart om het gebouw te verkennen. Bij elke stop hoort een korte video, gemaakt door studenten die hier dagelijks rondlopen.",
      startTour: "Start de rondleiding",
      floor1: "Vloer 1", floor1sub: "Begane grond",
      floor2: "Vloer 2", floor2sub: "Eerste verdieping",
      findPlaceholder: "Zoek een ruimte, bijv. 2409",
      find: "Zoek",
      layerFacilities: "Toiletten & liften",
      layerExits: "Nooduitgangen",
      legend: "Legenda",
      zoomIn: "Inzoomen", zoomOut: "Uitzoomen", fit: "Hele kaart tonen",
      stop: "Stop", of: "van",
      next: "Volgende stop", prev: "Vorige",
      close: "Sluiten",
      goodToKnow: "Goed om te weten",
      onFloor: "Op",
      videoSoon: "Video volgt binnenkort",
      videoSoonText: "Ons team is deze plek aan het filmen. Kom snel terug!",
      watch: "Bekijk de video",
      stairsTo2: "Hoofdtrap · naar vloer 2",
      stairsTo1: "Hoofdtrap · naar vloer 1",
      emergencyBtn: "Noodgeval",
      quickOpen: "Open ma–vr 08:00–18:00",
      quickEntrance: "Ingang: kant O&O-plein",
      quickEmergency: "Nood: 053 489 2222",
      visitTitle: "Je bezoek plannen",
      visitIntro: "Alles wat een nieuwe bezoeker moet weten, gecontroleerd aan de hand van de officiële pagina's van de Universiteit Twente.",
      rulesTitle: "Huisregels",
      rulesIntro: "In Langezijds wordt gewerkt en gestudeerd. Help je mee het voor iedereen prettig en veilig te houden?",
      emergencyTitle: "Bij een noodgeval",
      emergencyIntro: "Sla dit nummer nu op in je telefoon:",
      roomFound: "Ruimte {room} ligt op {floor}, in het {wing}-gebied (gemarkeerd). Volg vanaf daar de nummers op de deuren.",
      roomExact: "Ruimte {room}: {name}. Deze ligt op {floor} (gemarkeerd op de kaart).",
      roomInvalid: "Typ een ruimtenummer van Langezijds, zoals 1235 of LA 2409. Het eerste cijfer is de vloer (1 of 2).",
      roomHelp: "Zo werken de nummers: LA 2409 = Langezijds, vloer <b>2</b>, gebied <b>24</b>xx.",
      approx: "Vereenvoudigde kaart, niet op schaal. Volg in het gebouw altijd de groene nooduitgangsborden.",
      sourcesTitle: "Bronnen & credits",
      aboutTitle: "Over deze gids",
      verifiedOn: "Informatie gecontroleerd",
      legendTitle: "Wat de kleuren betekenen",
      wingArea: "{wing}-gebied",
      offline: "",
      tourDone: "Dat was de rondleiding! Veel plezier in Langezijds.",
      floorShort: "vloer",
      youAreLooking: "Je bekijkt",
      openMaps: "Openen in Google Maps",
      stopsTitle: "De 9 stops"
    }
  },

  legend: [
    { cls: "office",  en: "Offices",          nl: "Kantoren" },
    { cls: "meeting", en: "Meeting rooms",    nl: "Vergaderruimten" },
    { cls: "edu",     en: "Teaching rooms",   nl: "Onderwijsruimten" },
    { cls: "study",   en: "Study space",      nl: "Studieplekken" },
    { cls: "social",  en: "Social space",     nl: "Ontmoetingsruimte" },
    { cls: "lab",     en: "Labs",             nl: "Labs" },
    { cls: "court",   en: "Courtyard garden", nl: "Patiotuin" },
    { cls: "hall",    en: "Central hall",     nl: "Centrale hal" }
  ],

  stops: [
    {
      id: "entrance", n: 1, floor: 1, x: 2808, y: 905, color: "#ff5d73", emoji: "🚪",
      badge: { en: "MAIN ENTRANCE", nl: "HOOFDINGANG" },
      title: { en: "Main entrance", nl: "Hoofdingang" },
      text: {
        en: "Welcome to Langezijds, home of ITC, the Faculty of Geo-Information Science and Earth Observation. You come in on the campus side, from the O&O square. The doors lead straight into the big central hall.",
        nl: "Welkom in Langezijds, het thuis van ITC, de faculteit Geo-Information Science and Earth Observation. Je komt binnen aan de campuskant, vanaf het O&O-plein. De deuren brengen je direct in de grote centrale hal."
      },
      tips: [
        { en: "There is no entrance at the back: don't use the car park on the Hengelosestraat side.", nl: "Aan de achterkant is geen ingang: gebruik niet het parkeerterrein aan de Hengelosestraat." },
        { en: "The building is open Monday to Friday, 08:00 to 18:00.", nl: "Het gebouw is open van maandag tot en met vrijdag, 08:00 tot 18:00 uur." }
      ],
      photo: { src: "assets/img/langezijds-2005.jpg", en: "The campus side of Langezijds with the ‘Hoofdingang’ (main entrance) sign, photographed in 2005, before the renovation for ITC. Photo: Berteun Damman, public domain.", nl: "De campuskant van Langezijds met het bord ‘Hoofdingang’, gefotografeerd in 2005, vóór de verbouwing voor ITC. Foto: Berteun Damman, publiek domein." },
      video: ""
    },
    {
      id: "hall", n: 2, floor: 1, x: 2590, y: 270, color: "#ff9f1c", emoji: "🛎️",
      badge: { en: "HALL & SERVICE DESK", nl: "HAL & SERVICEDESK" },
      title: { en: "Central hall & service desk", nl: "Centrale hal & servicedesk" },
      text: {
        en: "The heart of the building. As a visitor, check in at the service desk first: they will direct you to your appointment. The big staircase in the hall takes you up to floor 2.",
        nl: "Het hart van het gebouw. Meld je als bezoeker eerst bij de servicedesk: zij wijzen je de weg naar je afspraak. Via de grote trap in de hal ga je naar vloer 2."
      },
      tips: [
        { en: "ITC Service Desk: 053 489 3846.", nl: "ITC Servicedesk: 053 489 3846." },
        { en: "Lost or found something? Report it to the service desk or Campus Security. You need ID to collect an item.", nl: "Iets verloren of gevonden? Meld het bij de servicedesk of Campus Security. Je hebt een ID nodig om iets op te halen." }
      ],
      video: ""
    },
    {
      id: "meeting", n: 3, floor: 1, x: 2566, y: 655, color: "#f15bb5", emoji: "🤝",
      badge: { en: "MEETING ROOMS", nl: "VERGADERRUIMTEN" },
      title: { en: "Meeting rooms", nl: "Vergaderruimten" },
      text: {
        en: "Right next to the hall are meeting rooms such as 1235 and 1261 (pink on the map). Room numbers tell you where you are: the first digit is the floor, the second digit is the part of the building.",
        nl: "Direct naast de hal liggen vergaderruimten zoals 1235 en 1261 (roze op de kaart). Aan een ruimtenummer zie je waar je bent: het eerste cijfer is de vloer, het tweede cijfer het deel van het gebouw."
      },
      tips: [
        { en: "LA 2409 means: Langezijds, floor 2, area 24xx.", nl: "LA 2409 betekent: Langezijds, vloer 2, gebied 24xx." },
        { en: "Use the ‘Find a room’ box above the map to see where a room is.", nl: "Gebruik het zoekvak boven de kaart om een ruimte te vinden." }
      ],
      video: ""
    },
    {
      id: "courtyard", n: 4, floor: 1, x: 1518, y: 421, color: "#2ec27e", emoji: "🌳",
      badge: { en: "COURTYARD GARDENS", nl: "PATIOTUINEN" },
      title: { en: "Courtyard gardens", nl: "Patiotuinen" },
      text: {
        en: "Langezijds is built around three green courtyards, each with trees and a spiral staircase. They bring daylight into the corridors and make great landmarks: if you feel lost, find a courtyard and read the room numbers around it.",
        nl: "Langezijds is gebouwd rond drie groene patio's, elk met bomen en een wenteltrap. Ze brengen daglicht in de gangen en zijn handige herkenningspunten: ben je de weg kwijt, zoek dan een patio en lees de nummers van de ruimtes eromheen."
      },
      tips: [
        { en: "Corridors run around each courtyard, so you can always walk a full loop.", nl: "Rond elke patio loopt een gang, dus je kunt altijd een rondje lopen." }
      ],
      video: ""
    },
    {
      id: "labs", n: 5, floor: 1, x: 205, y: 1000, color: "#ffc300", emoji: "🔬",
      badge: { en: "LABS", nl: "LABS" },
      title: { en: "Labs in the west wing", nl: "Labs in de westvleugel" },
      text: {
        en: "The west end of the building holds labs (yellow on the map) on both floors. Labs are working spaces with their own safety rules, so only go in with your host or when you have permission.",
        nl: "Aan de westkant van het gebouw liggen op beide vloeren labs (geel op de kaart). Labs zijn werkruimtes met eigen veiligheidsregels: ga alleen naar binnen met je gastheer of -vrouw, of als je toestemming hebt."
      },
      tips: [
        { en: "Look out for safety signs on lab doors and follow them.", nl: "Let op de veiligheidsborden op labdeuren en volg ze op." }
      ],
      video: ""
    },
    {
      id: "library", n: 6, floor: 2, x: 1640, y: 140, color: "#9b5de5", emoji: "📚",
      badge: { en: "ITC LIBRARY & STUDY", nl: "ITC-BIBLIOTHEEK & STUDIE" },
      title: { en: "ITC Library & study spaces", nl: "ITC-bibliotheek & studieplekken" },
      text: {
        en: "Floor 2 has the study spaces (purple). The ITC Library service desk is in room 2212 and part of the university's remote sensing and GIS book collection is on open shelves here. It's an open area, available during building hours on workdays.",
        nl: "Op vloer 2 liggen de studieplekken (paars). De servicedesk van de ITC-bibliotheek zit in ruimte 2212 en een deel van de collectie over remote sensing en GIS staat hier in open kasten. Het is een open ruimte, toegankelijk tijdens de openingstijden op werkdagen."
      },
      tips: [
        { en: "Study areas are for quiet work: keep calls and chats for the social space.", nl: "Studieplekken zijn voor rustig werken: bellen en kletsen doe je in de ontmoetingsruimte." }
      ],
      video: ""
    },
    {
      id: "social", n: 7, floor: 2, x: 2620, y: 738, color: "#ff7b3a", emoji: "☕",
      badge: { en: "SOCIAL SPACE", nl: "ONTMOETINGSRUIMTE" },
      title: { en: "Social space & lunch", nl: "Ontmoetingsruimte & lunch" },
      text: {
        en: "The big orange zone above the entrance is the building's living room: meet people, chat and take a break. Lunch: the Langezijds canteen serves warm and cold dishes from Monday to Friday, 12:00 to 14:00, with a new menu every week (from €7.75).",
        nl: "De grote oranje zone boven de ingang is de huiskamer van het gebouw: hier ontmoet je anderen, praat je bij en neem je even pauze. Lunch: de kantine van Langezijds serveert van maandag tot en met vrijdag van 12:00 tot 14:00 uur warme en koude gerechten, met elke week een nieuw menu (vanaf € 7,75)."
      },
      tips: [
        { en: "Catering on campus is closed from 21 December 2026 to 3 January 2027.", nl: "De catering op de campus is gesloten van 21 december 2026 tot en met 3 januari 2027." }
      ],
      video: ""
    },
    {
      id: "teaching", n: 8, floor: 2, x: 3480, y: 738, color: "#00bbf9", emoji: "🎓",
      badge: { en: "TEACHING ROOMS", nl: "ONDERWIJSRUIMTEN" },
      title: { en: "Lecture & teaching rooms", nl: "Collegezalen & onderwijsruimten" },
      text: {
        en: "The green rooms along this side are teaching rooms where ITC's courses take place. Food and drinks are generally not allowed in lecture halls, so finish your coffee before you go in.",
        nl: "De groene ruimtes aan deze kant zijn onderwijsruimten waar de vakken van ITC worden gegeven. Eten en drinken is in collegezalen in principe niet toegestaan: drink je koffie dus op voordat je naar binnen gaat."
      },
      tips: [
        { en: "Teaching rooms are on both floors: look for the green blocks on the map.", nl: "Onderwijsruimten zitten op beide vloeren: zoek de groene blokken op de kaart." }
      ],
      video: ""
    },
    {
      id: "emergency", n: 9, floor: 1, x: 2808, y: 1330, color: "#e63946", emoji: "🚨",
      badge: { en: "ASSEMBLY POINT", nl: "VERZAMELPUNT" },
      title: { en: "Emergency & assembly point", nl: "Noodgeval & verzamelpunt" },
      text: {
        en: "When the slow-whoop alarm sounds, leave the building calmly through the nearest (emergency) exit. Take the stairs, never the lift. Go to the assembly point in front of the Waaier building and stay there until you are told it is safe.",
        nl: "Gaat het slow-whoop-alarm af, verlaat het gebouw dan rustig via de dichtstbijzijnde (nood)uitgang. Neem de trap, nooit de lift. Ga naar het verzamelpunt voor de Waaier en blijf daar tot je hoort dat het veilig is."
      },
      tips: [
        { en: "Always call Campus Security: 053 489 2222 (24/7). Life in danger? Call 112 too.", nl: "Bel altijd Campus Security: 053 489 2222 (24/7). Levensgevaar? Bel ook 112." }
      ],
      photo: { src: "assets/img/waaier-2005.jpg", en: "The Waaier building, where the assembly point is. Photo (2005): Berteun Damman, public domain.", nl: "Het Waaier-gebouw, waar het verzamelpunt is. Foto (2005): Berteun Damman, publiek domein." },
      video: ""
    }
  ],

  /* Route the glowing tour path follows, per floor (corridor waypoints). */
  routes: {
    1: [[2808, 1080], [2808, 876], [2808, 600], [2700, 300], [2520, 300], [2425, 420], [2425, 740], [2100, 742], [1792, 740], [1792, 559],
        [1518, 559], [1268, 559], [1150, 585], [950, 598], [445, 598], [440, 860], [330, 1000]],
    2: [[1640, 230], [1765, 300], [1765, 592], [2200, 592], [2780, 592], [3300, 592], [3480, 592], [4250, 592]]
  },
  escape: [[2808, 700], [2808, 876], [2808, 1180], [2808, 1600]],
  mainStairs: { 1: [2860, 470], 2: [2860, 520] },

  facilities: {
    1: [
      { t: "wc", x: 2900, y: 617 }, { t: "wc", x: 2290, y: 650 }, { t: "wc", x: 3560, y: 650 }, { t: "wc", x: 1330, y: 760 }, { t: "wc", x: 225, y: 470 },
      { t: "lift", x: 1965, y: 470 }, { t: "lift", x: 1035, y: 520 }
    ],
    2: [
      { t: "wc", x: 2030, y: 330 }, { t: "wc", x: 3450, y: 400 }, { t: "wc", x: 1200, y: 800 },
      { t: "lift", x: 1965, y: 470 }, { t: "lift", x: 1035, y: 520 }
    ]
  },
  exits: {
    1: [[2808, 876, "main"], [1240, 0], [1914, 0], [2383, 0], [3667, 0], [4520, 722], [1087, 1163], [1211, 1163], [1391, 1163], [0, 760]],
    2: [[346, 510, "stairs"], [1182, 510, "stairs"], [1192, 857, "stairs"], [2152, 485, "stairs"], [3522, 485, "stairs"], [4420, 470, "stairs"]]
  },

  labels: {
    1: [
      { x: 3010, y: 105, en: "Central hall", nl: "Centrale hal", big: true },
      { x: 205, y: 700, en: "Labs", nl: "Labs" },
      { x: 690, y: 735, en: "Courtyard", nl: "Patio", small: true },
      { x: 4050, y: 420, en: "Courtyard", nl: "Patio", small: true }
    ],
    2: [
      { x: 2780, y: 280, en: "Atrium · open to the hall below", nl: "Vide · open naar de hal", big: true },
      { x: 690, y: 390, en: "Study space", nl: "Studieplekken" },
      { x: 4010, y: 120, en: "Study space", nl: "Studieplekken" },
      { x: 3960, y: 738, en: "Teaching rooms", nl: "Onderwijsruimten" },
      { x: 2080, y: 738, en: "Social space", nl: "Ontmoetingsruimte" },
      { x: 205, y: 640, en: "Labs", nl: "Labs" }
    ]
  },

  /* Room-number areas (second digit of the room number). Approximate x-ranges. */
  wings: [
    { d: 1, x0: 3760, x1: 4560 },
    { d: 2, x0: 1980, x1: 3760 },
    { d: 3, x0: 1240, x1: 1980 },
    { d: 4, x0: 420,  x1: 1240 },
    { d: 5, x0: -20,  x1: 420 }
  ],
  knownRooms: {
    "1235": { floor: 1, x: 2566, y: 655, en: "meeting room next to the central hall", nl: "vergaderruimte naast de centrale hal" },
    "1261": { floor: 1, x: 3054, y: 655, en: "meeting room next to the central hall", nl: "vergaderruimte naast de centrale hal" },
    "2212": { floor: 2, x: 1640, y: 140, en: "ITC Library service desk", nl: "servicedesk ITC-bibliotheek" },
    "2200": { floor: 2, x: 2620, y: 738, en: "social space", nl: "ontmoetingsruimte" }
  },

  visit: [
    {
      icon: "🕗", title: { en: "Opening hours", nl: "Openingstijden" },
      body: {
        en: "<b>Monday–Friday, 08:00–18:00.</b> Closed at weekends. Hours can differ on public holidays and bridging days. Outside opening hours you can only get in with a building pass.",
        nl: "<b>Maandag–vrijdag, 08:00–18:00 uur.</b> In het weekend gesloten. Op feestdagen en brugdagen kunnen de tijden afwijken. Buiten openingstijden kom je alleen binnen met een gebouwpas."
      },
      src: "https://www.utwente.nl/en/service-portal/campus/opening-hours-of-buildings"
    },
    {
      icon: "📍", title: { en: "Address & entrance", nl: "Adres & ingang" },
      body: {
        en: "<b>Langezijds (building 19, LA)</b><br>Hallenweg 8, 7522 NH Enschede.<br>The entrance is on the campus side, at the central O&O square.",
        nl: "<b>Langezijds (gebouw 19, LA)</b><br>Hallenweg 8, 7522 NH Enschede.<br>De ingang ligt aan de campuskant, bij het centrale O&O-plein."
      },
      src: "https://www.utwente.nl/en/campus/buildings-rules/buildings/",
      maps: "https://www.google.com/maps/search/?api=1&query=Langezijds+Hallenweg+8+Enschede"
    },
    {
      icon: "🛎️", title: { en: "Visitors: check in", nl: "Bezoekers: aanmelden" },
      body: {
        en: "Report to the service desk when you arrive. They will direct you to your appointment.<br>ITC Service Desk: <a href='tel:+31534893846'>053 489 3846</a><br>ITC: <a href='tel:+31534874444'>053 487 4444</a> · <a href='mailto:info-itc@utwente.nl'>info-itc@utwente.nl</a>",
        nl: "Meld je bij aankomst bij de servicedesk. Zij verwijzen je naar je afspraak.<br>ITC Servicedesk: <a href='tel:+31534893846'>053 489 3846</a><br>ITC: <a href='tel:+31534874444'>053 487 4444</a> · <a href='mailto:info-itc@utwente.nl'>info-itc@utwente.nl</a>"
      },
      src: "https://www.utwente.nl/en/itc/about-itc/contact/"
    },
    {
      icon: "🚗", title: { en: "Getting here", nl: "Bereikbaarheid" },
      body: {
        en: "Park in the large campus car parks <b>P2 or P4</b> (about 400–500 m walk). Don't use the car park behind the building on the Hengelosestraat: there is no entrance there. Bikes go in the bicycle racks.",
        nl: "Parkeer op de grote campusparkeerplaatsen <b>P2 of P4</b> (ongeveer 400–500 m lopen). Gebruik niet het parkeerterrein achter het gebouw aan de Hengelosestraat: daar is geen ingang. Fietsen zet je in de fietsenrekken."
      },
      src: "https://www.utwente.nl/en/campus/buildings-rules/buildings/"
    },
    {
      icon: "📶", title: { en: "Wi-Fi", nl: "Wifi" },
      body: {
        en: "The network is <b>eduroam</b>. No eduroam account? Ask your host to create a guest account (via eva.eduroam.nl, valid up to 14 days), or ask a student or staff member for a day-pass code from <b>ut.onl/guestwifi</b>.",
        nl: "Het netwerk is <b>eduroam</b>. Geen eduroam-account? Vraag je gastheer of -vrouw om een gastaccount (via eva.eduroam.nl, maximaal 14 dagen geldig), of vraag een student of medewerker om een dagpascode via <b>ut.onl/guestwifi</b>."
      },
      src: "https://www.utwente.nl/en/service-portal/hardware-software-network/network-eduroam-vpn-etc/wireless-network/eduroam-guest-access-eva"
    },
    {
      icon: "🥪", title: { en: "Lunch", nl: "Lunch" },
      body: {
        en: "Langezijds canteen: <b>Monday–Friday, 12:00–14:00</b>. Warm and cold food, new menu every week, from €7.75. Closed 21 Dec 2026 – 3 Jan 2027.",
        nl: "Kantine Langezijds: <b>maandag–vrijdag, 12:00–14:00 uur</b>. Warm en koud eten, elke week een nieuw menu, vanaf € 7,75. Gesloten van 21 dec 2026 t/m 3 jan 2027."
      },
      src: "https://www.utwente.nl/kantines"
    },
    {
      icon: "📚", title: { en: "ITC Library", nl: "ITC-bibliotheek" },
      body: {
        en: "Service desk in <b>room 2212</b> (floor 2). An open area with part of the remote sensing & GIS collection, available during building hours on workdays. The main University Library is in the Vrijhof.",
        nl: "Servicedesk in <b>ruimte 2212</b> (vloer 2). Een open ruimte met een deel van de collectie remote sensing & GIS, toegankelijk tijdens openingstijden op werkdagen. De centrale Universiteitsbibliotheek zit in de Vrijhof."
      },
      src: "https://www.utwente.nl/en/service-portal/university-library/library-services-facilities"
    },
    {
      icon: "🔎", title: { en: "Lost & found", nl: "Gevonden voorwerpen" },
      body: {
        en: "Report lost or found items to the service desk of the building or to Campus Security (<a href='tel:+31534892134'>053 489 2134</a>). You need ID to pick an item up.",
        nl: "Meld verloren of gevonden spullen bij de servicedesk van het gebouw of bij Campus Security (<a href='tel:+31534892134'>053 489 2134</a>). Je hebt een ID nodig om iets op te halen."
      },
      src: "https://www.utwente.nl/en/service-portal/campus/lost-and-found-items"
    }
  ],

  rules: [
    { icon: "🚭", en: "The whole campus is <b>smoke-free</b>, including e-cigarettes.", nl: "De hele campus is <b>rookvrij</b>, ook voor e-sigaretten." },
    { icon: "🥤", en: "<b>No food or drinks</b> in lecture halls.", nl: "<b>Geen eten of drinken</b> in collegezalen." },
    { icon: "🐾", en: "<b>No pets</b> in the buildings.", nl: "<b>Geen huisdieren</b> in de gebouwen." },
    { icon: "🙂", en: "Keep your <b>face visible</b>: clothing that covers the face is not allowed on campus.", nl: "Houd je <b>gezicht zichtbaar</b>: gezichtsbedekkende kleding is niet toegestaan op de campus." },
    { icon: "🤫", en: "Respect <b>quiet study areas</b>: take calls to the social space.", nl: "Respecteer <b>stille studieplekken</b>: bel in de ontmoetingsruimte." },
    { icon: "🔬", en: "Only enter <b>labs</b> with your host or with permission.", nl: "Ga alleen een <b>lab</b> in met je gastheer of -vrouw of met toestemming." },
    { icon: "🚲", en: "Park bikes in the <b>bicycle racks</b>; bikes elsewhere may be removed.", nl: "Zet fietsen in de <b>fietsenrekken</b>; fietsen op andere plekken kunnen worden weggehaald." },
    { icon: "📅", en: "Group meetings <b>after opening hours</b> must be registered in advance.", nl: "Bijeenkomsten <b>na openingstijd</b> moeten vooraf worden aangemeld." }
  ],
  rulesSrc: "https://www.utwente.nl/en/service-portal/campus/rules-and-regulations-on-our-campus/house-rules-ut",

  emergency: {
    numbers: [
      { label: { en: "Campus Security · always call", nl: "Campus Security · altijd bellen" }, num: "053 489 2222", tel: "+31534892222", main: true },
      { label: { en: "Ambulance · Fire · Police", nl: "Ambulance · Brandweer · Politie" }, num: "112", tel: "112" },
      { label: { en: "ITC Service Desk", nl: "ITC Servicedesk" }, num: "053 489 3846", tel: "+31534893846" }
    ],
    steps: [
      { icon: "📞", en: "<b>Call Campus Security</b> on 053 489 2222 and <b>give your location</b> (building Langezijds + room number).", nl: "<b>Bel Campus Security</b> op 053 489 2222 en <b>noem je locatie</b> (gebouw Langezijds + ruimtenummer)." },
      { icon: "➕", en: "<b>Injuries?</b> Say what happened and how many people are hurt. Life in danger? Also call <b>112</b>.", nl: "<b>Gewonden?</b> Zeg wat er is gebeurd en hoeveel slachtoffers er zijn. Levensgevaar? Bel ook <b>112</b>." },
      { icon: "🔥", en: "<b>Fire?</b> Press the fire alarm and only try to put it out if it is safe.", nl: "<b>Brand?</b> Druk op de brandmelder en probeer alleen te blussen als het veilig kan." },
      { icon: "🔔", en: "<b>Slow-whoop alarm?</b> Leave the building through the nearest (emergency) exit.", nl: "<b>Slow-whoop-alarm?</b> Verlaat het gebouw via de dichtstbijzijnde (nood)uitgang." },
      { icon: "🚶", en: "<b>Take the stairs.</b> Never use the lift during an alarm.", nl: "<b>Neem de trap.</b> Gebruik tijdens een alarm nooit de lift." },
      { icon: "🟢", en: "Go to the <b>assembly point at the Waaier</b> and wait for instructions.", nl: "Ga naar het <b>verzamelpunt bij de Waaier</b> en wacht op instructies." }
    ],
    note: {
      en: "Even if you have already called 112, always inform Campus Security too: they alert the building's emergency response team (BHV) and guide the ambulance or fire brigade to the right place.",
      nl: "Ook als je al 112 hebt gebeld: meld het altijd bij Campus Security. Zij alarmeren de BHV van het gebouw en loodsen ambulance of brandweer naar de juiste plek."
    },
    src: "https://www.utwente.nl/en/service-portal/campus/campus-security-service/"
  },

  about: {
    en: "Langezijds Explorer was made by Team 2 (Bethany, Carolina, Chavi, Elicia, Esther and Francisco) for the course <i>Project Management & Collaboration</i> at the University of Twente (2026–2027), for client Bart Krol. It is a student project, not an official University of Twente publication.",
    nl: "Langezijds Explorer is gemaakt door Team 2 (Bethany, Carolina, Chavi, Elicia, Esther en Francisco) voor het vak <i>Project Management & Collaboration</i> aan de Universiteit Twente (2026–2027), voor opdrachtgever Bart Krol. Het is een studentenproject, geen officiële publicatie van de Universiteit Twente."
  },
  sources: [
    { en: "Floor plans and escape plans of Langezijds, University of Twente (2022)", nl: "Plattegronden en vluchtplannen van Langezijds, Universiteit Twente (2022)" },
    { en: "Emergency instructions displayed in Langezijds (ITC)", nl: "Calamiteiteninstructies in Langezijds (ITC)" },
    { en: "Campus buildings", nl: "Campusgebouwen", url: "https://www.utwente.nl/en/campus/buildings-rules/buildings/" },
    { en: "Opening hours of buildings", nl: "Openingstijden gebouwen", url: "https://www.utwente.nl/en/service-portal/campus/opening-hours-of-buildings" },
    { en: "Canteens", nl: "Kantines", url: "https://www.utwente.nl/kantines" },
    { en: "House rules", nl: "Huisregels", url: "https://www.utwente.nl/en/service-portal/campus/rules-and-regulations-on-our-campus/house-rules-ut" },
    { en: "Campus Security & emergency response", nl: "Campus Security & BHV", url: "https://www.utwente.nl/en/service-portal/campus/campus-security-service/" },
    { en: "Eduroam guest access", nl: "Eduroam-gasttoegang", url: "https://www.utwente.nl/en/service-portal/hardware-software-network/network-eduroam-vpn-etc/wireless-network/eduroam-guest-access-eva" },
    { en: "ITC contact", nl: "Contact ITC", url: "https://www.utwente.nl/en/itc/about-itc/contact/" },
    { en: "Photos: Berteun Damman (2005), public domain, via Wikimedia Commons", nl: "Foto's: Berteun Damman (2005), publiek domein, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Universiteit_Twente_Langezijds.jpg" }
  ]
};
