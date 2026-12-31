// The products shown on the homepage, in order. The page, JSON-LD, /llms.txt
// and the chatbot all read this list. Set `show` to add or drop one.

export type Product = {
  id: string;
  name: string;
  line: string;
  forWho: string;
  url: string;
  /** For something people can't sign up for yet, like "Private beta". */
  stage?: string;
  show: boolean;
};

const products: Product[] = [
  {
    id: "fammo",
    name: "Fammo",
    line: "A monthly magazine about your own family. Every household fills in a quick page, and a real stapled copy shows up in the mail, with games, a crossword and funny superlatives.",
    forWho: "families spread across a few houses",
    url: "https://fammo.216labs.dev",
    stage: "Private beta",
    show: true,
  },
  {
    id: "yarn",
    name: "Yarn",
    line: "Picture books starring your real family. Send a few photos, and we draw, print and ship the book.",
    forWho: "families with young kids",
    url: "https://yarn.216labs.dev",
    show: true,
  },
  {
    id: "knot",
    name: "Knot",
    line: "Marina and boatyard operations software: slips, service work orders, winter storage, billing, and QuickBooks sync.",
    forWho: "marinas and boatyards",
    url: "https://knot.216labs.dev",
    show: true,
  },
  {
    id: "campr",
    name: "Campr",
    line: "RV park and campground operations software: tape chart, online booking, seasonal residents, meters, camp store, and QuickBooks sync.",
    forWho: "RV parks and campgrounds",
    url: "https://campr.216labs.dev",
    show: true,
  },
  {
    id: "flake",
    name: "Flake",
    line: "Software for running a snow plow company: storm alerts, driver check-in, proof of service and billing.",
    forWho: "plow companies with 1 to 25 trucks",
    url: "https://flake.216labs.dev",
    show: true,
  },
  {
    id: "housing",
    name: "Housing Compliance",
    line: "Finds rentals that are missing from a city's rental registry, using public county records.",
    forWho: "city housing departments",
    url: "https://housing.216labs.dev",
    show: true,
  },
  {
    id: "fsvp",
    name: "FSVP Watch",
    line: "Checks a food importer's overseas suppliers against public FDA records.",
    forWho: "US food importers",
    url: "https://fsvp.216labs.dev",
    show: true,
  },
  {
    id: "homesignal",
    name: "HomeSignal",
    line: "Lists of homes likely to need a new roof or furnace, ranked from public records.",
    forWho: "Northeast Ohio home-service businesses",
    url: "https://www.216labs.dev/homesignal",
    show: false,
  },
  {
    id: "signal",
    name: "Signal Terminal",
    line: "Finds the companies that need what a sales rep carries, and names the product to pitch.",
    forWho: "Midwest manufacturers' reps",
    url: "https://signal.216labs.dev",
    show: false,
  },
];

export const work = products.filter((p) => p.show);
/** One sentence for the text versions of this list. */
export const stageLine = (p: Product) => (p.stage ? ` ${p.stage}, not open for sign-ups yet.` : "");
export const displayUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");
