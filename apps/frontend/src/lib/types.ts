export interface CustomerProfileResponse {
  id: string;
  name: string;
  hospitalName: string;
  dimensions: Dimensions;
}

export interface Dimensions {
  overview: OverviewDimension;
  personnel: PersonnelDimension;
  business: BusinessDimension;
  equipment: EquipmentDimension;
  tat: TATDimension;
  manager: ManagerDimension;
}

export interface OverviewDimension {
  title: string;
  subtitle: string;
  accountManager: string;
  date: string;
}

export interface PersonnelDimension {
  title: string;
  badge: string;
  director: PersonnelCard;
  leaders: LeaderCard[];
  coordination: string;
  footnote: string;
}

export interface PersonnelCard {
  name: string;
  role: string;
  headline: string;
  description: string;
  tags: string[];
}

export interface LeaderCard extends PersonnelCard {
  theme: ThemeColor;
}

export interface BusinessLabels {
  volumeIndex: string;
  volumeTitle: string;
  volumePrefix: string;
  projectsIndex: string;
  projectsTitle: string;
  matrixIndex: string;
  matrixTitle: string;
  competitorsIndex: string;
  competitorsTitle: string;
  focusLabel: string;
}

export interface BusinessDimension {
  title: string;
  badge: string;
  volume: {
    unit: string;
    items: VolumeItem[];
    observation: string;
    opportunity: string;
  };
  projects: ProjectBlock[];
  mindrayMatrix: {
    note: string;
    items: { label: string; text: string }[];
  };
  competitors: {
    focus: string;
    items: CompetitorItem[];
  };
  /** Section headings that are not stored on older profiles. */
  labels?: BusinessLabels;
}

export interface VolumeItem {
  label: string;
  value: number;
  color: ThemeColor;
}

export interface ProjectBlock {
  category: string;
  theme: ThemeColor;
  lines: string[];
}

export interface CompetitorItem {
  category: string;
  highlight?: boolean;
  brand: string;
  model: string;
}

export interface EquipmentLabels {
  activationTitle: string;
  inUseLabel: string;
  idleLabel: string;
  modelsIndex: string;
  modelsTitle: string;
  locationsIndex: string;
  locationsTitle: string;
  statusTitle: string;
}

export interface EquipmentLocation {
  name: string;
  count: number;
  /** Unit shown after the count. Missing values display as 台. */
  suffix?: string;
}

export interface EquipmentDimension {
  title: string;
  badge: string;
  summary: EquipmentStat[];
  activation: { inUse: number; idle: number };
  models: EquipmentModel[];
  locations: EquipmentLocation[];
  statusNote: string;
  profile: string;
  footnote: string;
  labels?: EquipmentLabels;
}

export interface EquipmentStat {
  label: string;
  count: number;
  percent: string;
  theme: ThemeColor;
}

export interface EquipmentModel {
  category: string;
  count: string;
  theme: ThemeColor;
  text: string;
}

export interface TATLabels {
  problemIndex: string;
  problemTitle: string;
  causesIndex: string;
  causesTitle: string;
  measuresIndex: string;
  measuresTitle: string;
  progressIndex: string;
  progressTitle: string;
}

export interface TATProblem {
  headline: string;
  detail: string;
  tags: string[];
}

export interface TATDimension {
  title: string;
  badge: string;
  /** First problem; kept for older profiles and mirrored from problems[0]. */
  problem: TATProblem;
  /** All problems. Absent on older profiles; normalize lifts `problem` into this. */
  problems?: TATProblem[];
  causes: TATCause[];
  coreConflict: string;
  measures: TATMeasure[];
  progress: TATProgress[];
  path: string;
  footnote: string;
  labels?: TATLabels;
}

export interface TATCause {
  index: number;
  title: string;
  text: string;
  theme: ThemeColor;
}

export interface TATMeasure {
  id: string;
  title: string;
  text: string;
  theme: ThemeColor;
}

export interface TATProgress {
  status: string;
  theme: ThemeColor;
  text: string;
}

export interface ManagerDimension {
  name: string;
  subtitle: string;
  career: CareerItem[];
  management: ManagementItem[];
  delivery: {
    highlight: string;
    label: string;
    hospitals: string[];
    keywords: string;
  };
  qualifications: {
    service: string;
    certification: string;
    honors: string;
  };
  profile: string;
  footnote: string;
}

export interface CareerItem {
  period: string;
  title: string;
  subtitle: string;
  theme: ThemeColor;
}

export interface ManagementItem {
  index: string;
  title: string;
  text: string;
  theme: ThemeColor;
}

export type ThemeColor = "red" | "blue" | "orange" | "purple" | "green" | "pink";

export type DimensionKey =
  | "overview"
  | "personnel"
  | "business"
  | "equipment"
  | "tat"
  | "manager";

export const DIMENSION_ORDER: DimensionKey[] = [
  "overview",
  "personnel",
  "business",
  "equipment",
  "tat",
  "manager",
];

/** Blocks on the vertical portrait page (no cover slide, no manager slide). */
export const PORTRAIT_DIMENSION_ORDER = DIMENSION_ORDER.filter(
  (k) => k !== "overview" && k !== "manager",
) as Exclude<DimensionKey, "overview" | "manager">[];

export type PortraitDimensionKey = (typeof PORTRAIT_DIMENSION_ORDER)[number];

export const DIMENSION_LABELS: Record<DimensionKey, string> = {
  overview: "客户概览",
  personnel: "关键人员",
  business: "业务体量",
  equipment: "设备现状",
  tat: "TAT 进展",
  manager: "客户经理",
};
