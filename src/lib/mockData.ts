export interface Route {
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number;
  fuelConsumption: number;
  distance: number;
  totalEmissions: number;
  isBaseline?: boolean;
}

export interface ComplianceBalance {
  shipId: string;
  year: number;
  cbGco2eq: number;
  cbBefore?: number;
  cbAfter?: number;
}

export interface BankEntry {
  id: string;
  shipId: string;
  year: number;
  amountGco2eq: number;
  createdAt: string;
}

export interface PoolMember {
  shipId: string;
  vesselName: string;
  cbBefore: number;
  cbAfter: number;
}

export interface Pool {
  id: string;
  year: number;
  members: PoolMember[];
  totalCbBefore: number;
  totalCbAfter: number;
  createdAt: string;
}

// Target intensity for 2025 (2% below 91.16)
export const TARGET_INTENSITY_2025 = 89.3368;

export const mockRoutes: Route[] = [
  {
    routeId: "R001",
    vesselType: "Container",
    fuelType: "HFO",
    year: 2024,
    ghgIntensity: 91.0,
    fuelConsumption: 5000,
    distance: 12000,
    totalEmissions: 4500,
    isBaseline: true,
  },
  {
    routeId: "R002",
    vesselType: "BulkCarrier",
    fuelType: "LNG",
    year: 2024,
    ghgIntensity: 88.0,
    fuelConsumption: 4800,
    distance: 11500,
    totalEmissions: 4200,
  },
  {
    routeId: "R003",
    vesselType: "Tanker",
    fuelType: "MGO",
    year: 2024,
    ghgIntensity: 93.5,
    fuelConsumption: 5100,
    distance: 12500,
    totalEmissions: 4700,
  },
  {
    routeId: "R004",
    vesselType: "RoRo",
    fuelType: "HFO",
    year: 2025,
    ghgIntensity: 89.2,
    fuelConsumption: 4900,
    distance: 11800,
    totalEmissions: 4300,
  },
  {
    routeId: "R005",
    vesselType: "Container",
    fuelType: "LNG",
    year: 2025,
    ghgIntensity: 90.5,
    fuelConsumption: 4950,
    distance: 11900,
    totalEmissions: 4400,
  },
];

export const mockComplianceBalances: ComplianceBalance[] = [
  { shipId: "SHIP001", year: 2024, cbGco2eq: 12500 },
  { shipId: "SHIP002", year: 2024, cbGco2eq: -8200 },
  { shipId: "SHIP003", year: 2024, cbGco2eq: -15300 },
  { shipId: "SHIP004", year: 2025, cbGco2eq: 9800 },
  { shipId: "SHIP005", year: 2025, cbGco2eq: 6400 },
];

export const mockBankEntries: BankEntry[] = [
  {
    id: "BANK001",
    shipId: "SHIP001",
    year: 2024,
    amountGco2eq: 12500,
    createdAt: "2024-12-15T10:00:00Z",
  },
  {
    id: "BANK002",
    shipId: "SHIP004",
    year: 2025,
    amountGco2eq: 9800,
    createdAt: "2025-01-10T14:30:00Z",
  },
];

// Calculate compliance balance
export const calculateComplianceBalance = (
  targetIntensity: number,
  actualIntensity: number,
  fuelConsumption: number
): number => {
  const energyInScope = fuelConsumption * 41000; // MJ
  return (targetIntensity - actualIntensity) * energyInScope / 1000000; // Convert to tCO2eq
};

// Calculate percentage difference
export const calculatePercentDiff = (baseline: number, comparison: number): number => {
  return ((comparison / baseline) - 1) * 100;
};
