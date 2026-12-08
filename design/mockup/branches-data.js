/* Branch data for the mockups. In the real site this comes from the admin panel.
   null = not known yet (shown as "?" / "dəqiqləşdirilir" so it is never mistaken for real data). */
window.BRANCHES = [
  {
    slug: "ehmedli", name: "Əhmədli",
    address: "Əliağa Şıxlinski 30C", landmark: "Movida Plaza şadlıq sarayının yanı",
    phone: "(055) 815 77 99", tel: "+994558157799", whatsapp: "994558157799",
    hours: null, reservationOpen: true,
    consoles: ["PS3", "PS4"], zalPrice: null, vipPriceFrom: null
  },
  {
    slug: "xalqlar-dostlugu", name: "Xalqlar dostluğu",
    address: "Bəhruz Nuriyev 83", landmark: "251 saylı məktəbin qarşısı",
    phone: "(077) 494 64 94", tel: "+994774946494", whatsapp: "994774946494",
    hours: null, reservationOpen: true,
    consoles: ["PS3", "PS4"], zalPrice: null, vipPriceFrom: null
  },
  {
    slug: "bakixanov", name: "Bakıxanov",
    address: null, landmark: null,
    phone: "(070) 363 09 09", tel: "+994703630909", whatsapp: "994703630909",
    hours: null, reservationOpen: false,
    consoles: ["PS3", "PS4"], zalPrice: null, vipPriceFrom: null
  }
];

/* Rooms seen on Instagram. Which branch each room belongs to is NOT known yet,
   so the mockup shows the same sample list on every branch page, marked as "nümunə". */
window.SAMPLE_ROOMS = [
  { name: "Ümumi zal", type: "Zal", capacity: null, price: null },
  { name: "England", type: "VIP", capacity: null, price: null },
  { name: "Belgium", type: "VIP", capacity: null, price: null },
  { name: "Spain", type: "VIP", capacity: null, price: null },
  { name: "Italy", type: "VIP", capacity: null, price: null },
  { name: "Brazil", type: "VIP", capacity: "5–8", price: 4 }
];
