import type {
  BusinessLabels,
  CustomerProfileResponse,
  EquipmentLabels,
  TATDimension,
  TATLabels,
  TATProblem,
} from "./types";

export const BUSINESS_LABEL_DEFAULTS: BusinessLabels = {
  volumeIndex: "01",
  volumeTitle: "年度业务体量",
  volumePrefix: "检测量",
  projectsIndex: "02",
  projectsTitle: "已开展项目 / 套餐",
  matrixIndex: "03",
  matrixTitle: "迈瑞设备矩阵",
  competitorsIndex: "04",
  competitorsTitle: "竞品设备格局",
  focusLabel: "竞争焦点",
};

export const EQUIPMENT_LABEL_DEFAULTS: EquipmentLabels = {
  activationTitle: "启用状态",
  inUseLabel: "在用",
  idleLabel: "未启用",
  modelsIndex: "01",
  modelsTitle: "设备构成与主要型号",
  locationsIndex: "02",
  locationsTitle: "安装区域分布",
  statusTitle: "状态提示",
};

export const TAT_LABEL_DEFAULTS: TATLabels = {
  problemIndex: "01",
  problemTitle: "当前问题",
  causesIndex: "02",
  causesTitle: "原因研判",
  measuresIndex: "03",
  measuresTitle: "优化措施",
  progressIndex: "04",
  progressTitle: "当前进度",
};

export const LOCATION_SUFFIX_DEFAULT = "台";

export const EMPTY_TAT_PROBLEM: TATProblem = {
  headline: "",
  detail: "",
  tags: [],
};

function asArray<T>(value: T[] | null | undefined): T[] {
  return Array.isArray(value) ? value : [];
}

function normalizeProblem(input: TATProblem | null | undefined): TATProblem {
  return {
    headline: input?.headline ?? "",
    detail: input?.detail ?? "",
    tags: asArray(input?.tags),
  };
}

/**
 * Resolve the problems list for display/edit.
 * Older profiles only have `problem`; treat that as the sole item.
 */
export function getTatProblems(tat: TATDimension): TATProblem[] {
  if (Array.isArray(tat.problems) && tat.problems.length > 0) {
    return tat.problems.map(normalizeProblem);
  }
  return [normalizeProblem(tat.problem)];
}

/** Write problems and keep legacy `problem` mirrored as the first item. */
export function withTatProblems(
  tat: TATDimension,
  problems: TATProblem[],
): TATDimension {
  const next = (problems.length > 0 ? problems : [EMPTY_TAT_PROBLEM]).map(
    normalizeProblem,
  );
  return {
    ...tat,
    problems: next,
    problem: next[0] ?? { ...EMPTY_TAT_PROBLEM },
  };
}

/**
 * Keep `problem` and `problems` aligned.
 * - On load / after edits to `problems.*`: `problems` is source of truth.
 * - After an edit to legacy `problem.*`: copy into `problems[0]`.
 */
export function syncTatProblems(
  tat: TATDimension,
  editedPath?: string,
): TATDimension {
  const touchesLegacyProblem =
    typeof editedPath === "string" &&
    (editedPath === "dimensions.tat.problem" ||
      editedPath.startsWith("dimensions.tat.problem."));

  if (touchesLegacyProblem) {
    const problems = getTatProblems(tat);
    problems[0] = normalizeProblem(tat.problem);
    return withTatProblems(tat, problems);
  }

  if (Array.isArray(tat.problems) && tat.problems.length > 0) {
    return withTatProblems(tat, tat.problems);
  }

  return withTatProblems(tat, [normalizeProblem(tat.problem)]);
}

/** Fill section headings that older profiles omit, without dropping stored text. */
export function normalizeProfile(input: CustomerProfileResponse): CustomerProfileResponse {
  const profile = structuredClone(input);
  const { personnel, business, equipment, tat } = profile.dimensions;

  personnel.director.tags = asArray(personnel.director.tags);
  personnel.leaders = asArray(personnel.leaders).map((leader) => ({
    ...leader,
    tags: asArray(leader.tags),
  }));

  business.volume.items = asArray(business.volume?.items);
  business.projects = asArray(business.projects).map((project) => ({
    ...project,
    lines: asArray(project.lines),
  }));
  business.mindrayMatrix.items = asArray(business.mindrayMatrix?.items);
  business.competitors.items = asArray(business.competitors?.items);
  business.labels = { ...BUSINESS_LABEL_DEFAULTS, ...business.labels };

  equipment.summary = asArray(equipment.summary);
  equipment.models = asArray(equipment.models);
  equipment.locations = asArray(equipment.locations).map((loc) => ({
    ...loc,
    suffix:
      loc.suffix === undefined || loc.suffix === null
        ? LOCATION_SUFFIX_DEFAULT
        : loc.suffix,
  }));
  equipment.labels = { ...EQUIPMENT_LABEL_DEFAULTS, ...equipment.labels };

  Object.assign(tat, syncTatProblems(tat));
  tat.causes = asArray(tat.causes);
  tat.measures = asArray(tat.measures);
  tat.progress = asArray(tat.progress);
  tat.labels = { ...TAT_LABEL_DEFAULTS, ...tat.labels };

  return profile;
}

export function getByPath(root: unknown, path: string): unknown {
  let cursor: unknown = root;
  for (const part of path.split(".")) {
    if (cursor == null || typeof cursor !== "object") return undefined;
    cursor = (cursor as Record<string, unknown>)[part];
  }
  return cursor;
}

export function setByPath<T>(root: T, path: string, value: unknown): T {
  const clone = structuredClone(root);
  const parts = path.split(".");
  let cursor: Record<string, unknown> = clone as unknown as Record<string, unknown>;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    const current = cursor[key];
    if (current == null || typeof current !== "object") {
      const nextIsIndex = /^\d+$/.test(parts[i + 1] ?? "");
      cursor[key] = nextIsIndex ? [] : {};
    }
    cursor = cursor[key] as Record<string, unknown>;
  }
  cursor[parts[parts.length - 1]] = value;
  return clone;
}

/**
 * Update a leaf and keep TAT problem / problems mirrored when either side changes.
 */
export function setProfilePath(
  root: CustomerProfileResponse,
  path: string,
  value: unknown,
): CustomerProfileResponse {
  const next = setByPath(root, path, value);
  if (
    path === "dimensions.tat.problem" ||
    path.startsWith("dimensions.tat.problem.") ||
    path === "dimensions.tat.problems" ||
    path.startsWith("dimensions.tat.problems.")
  ) {
    next.dimensions.tat = syncTatProblems(next.dimensions.tat, path);
  }
  return next;
}

export function countLeafDiffs(a: unknown, b: unknown): number {
  if (a === b) return 0;
  if (typeof a !== "object" || typeof b !== "object" || a == null || b == null) {
    return 1;
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) return 1;
    const n = Math.max(a.length, b.length);
    let count = 0;
    for (let i = 0; i < n; i++) count += countLeafDiffs(a[i], b[i]);
    return count;
  }
  const aObj = a as Record<string, unknown>;
  const bObj = b as Record<string, unknown>;
  const keys = new Set([...Object.keys(aObj), ...Object.keys(bObj)]);
  let count = 0;
  for (const key of keys) count += countLeafDiffs(aObj[key], bObj[key]);
  return count;
}
