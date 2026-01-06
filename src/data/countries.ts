export const COUNTRIES = [
  { code: "US", name: "United States", region: "North America" },
  { code: "CA", name: "Canada", region: "North America" },
  { code: "MX", name: "Mexico", region: "North America" },

  { code: "GB", name: "United Kingdom", region: "Europe" },
  { code: "DE", name: "Germany", region: "Europe" },
  { code: "FR", name: "France", region: "Europe" },
  { code: "IT", name: "Italy", region: "Europe" },
  { code: "ES", name: "Spain", region: "Europe" },
  { code: "NL", name: "Netherlands", region: "Europe" },
  { code: "SE", name: "Sweden", region: "Europe" },
  { code: "NO", name: "Norway", region: "Europe" },
  { code: "DK", name: "Denmark", region: "Europe" },
  { code: "FI", name: "Finland", region: "Europe" },
  { code: "PL", name: "Poland", region: "Europe" },
  { code: "IE", name: "Ireland", region: "Europe" },
  { code: "AT", name: "Austria", region: "Europe" },
  { code: "BE", name: "Belgium", region: "Europe" },
  { code: "CH", name: "Switzerland", region: "Europe" },

  { code: "AU", name: "Australia", region: "Oceania" },
  { code: "NZ", name: "New Zealand", region: "Oceania" },

  { code: "JP", name: "Japan", region: "Asia" },
  { code: "CN", name: "China", region: "Asia" },
  { code: "IN", name: "India", region: "Asia" },
  { code: "SG", name: "Singapore", region: "Asia" },
  { code: "KR", name: "South Korea", region: "Asia" },
  { code: "HK", name: "Hong Kong", region: "Asia" },

  { code: "BR", name: "Brazil", region: "South America" },
  { code: "AR", name: "Argentina", region: "South America" },
  { code: "CL", name: "Chile", region: "South America" },
  { code: "CO", name: "Colombia", region: "South America" },

  { code: "ZA", name: "South Africa", region: "Africa" },
];

export const REGIONS = [
  { id: "north-america", name: "North America", countries: ["US", "CA", "MX"] },
  {
    id: "europe",
    name: "Europe (EU)",
    countries: [
      "GB",
      "DE",
      "FR",
      "IT",
      "ES",
      "NL",
      "SE",
      "NO",
      "DK",
      "FI",
      "PL",
      "IE",
      "AT",
      "BE",
      "CH",
    ],
  },
  { id: "asia", name: "Asia", countries: ["JP", "CN", "IN", "SG", "KR", "HK"] },
  { id: "oceania", name: "Oceania", countries: ["AU", "NZ"] },
  {
    id: "south-america",
    name: "South America",
    countries: ["BR", "AR", "CL", "CO"],
  },
  { id: "africa", name: "Africa", countries: ["ZA"] },
];

