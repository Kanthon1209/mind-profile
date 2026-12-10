import assert from "node:assert/strict";
import test from "node:test";

import {
  countLeafDiffs,
  getTatProblems,
  normalizeProfile,
  setByPath,
  setProfilePath,
  withTatProblems,
} from "./profileText.ts";
import type { CustomerProfileResponse } from "./types.ts";

function sample(): CustomerProfileResponse {
  return {
    id: "demo",
    name: "检验科",
    hospitalName: "样本医院",
    dimensions: {
      overview: { title: "", subtitle: "", accountManager: "", date: "" },
      personnel: {
        title: "人员",
        badge: "核心",
        director: {
          name: "甲",
          role: "主任",
          headline: "方针",
          description: "说明",
          tags: ["方案"],
        },
        leaders: [],
        coordination: "协同",
        footnote: "注",
      },
      business: {
        title: "业务",
        badge: "徽章",
        volume: { unit: "万测试", items: [], observation: "", opportunity: "" },
        projects: [],
        mindrayMatrix: { note: "", items: [] },
        competitors: { focus: "", items: [] },
      },
      equipment: {
        title: "设备",
        badge: "总量",
        summary: [],
        activation: { inUse: 1, idle: 0 },
        models: [],
        locations: [{ name: "一楼", count: 2 }],
        statusNote: "",
        profile: "",
        footnote: "",
      },
      tat: {
        title: "TAT",
        badge: "目标",
        problem: { headline: "旧单条问题", detail: "旧说明", tags: ["旧标签"] },
        causes: [],
        coreConflict: "",
        measures: [],
        progress: [],
        path: "",
        footnote: "",
      },
      manager: {
        name: "",
        subtitle: "",
        career: [],
        management: [],
        delivery: { highlight: "", label: "", hospitals: [], keywords: "" },
        qualifications: { service: "", certification: "", honors: "" },
        profile: "",
        footnote: "",
      },
    },
  };
}

test("normalize fills omitted section labels without changing stored text", () => {
  const normalized = normalizeProfile(sample());
  assert.equal(normalized.dimensions.business.labels?.volumeTitle, "年度业务体量");
  assert.equal(normalized.dimensions.equipment.locations[0].suffix, "台");
  assert.equal(normalized.dimensions.personnel.director.headline, "方针");
  assert.equal(countLeafDiffs(normalized, normalizeProfile(normalized)), 0);
});

test("setByPath updates one leaf and diffs count that leaf only", () => {
  const base = normalizeProfile(sample());
  const next = setByPath(base, "dimensions.personnel.director.headline", "新方针");
  assert.equal(base.dimensions.personnel.director.headline, "方针");
  assert.equal(next.dimensions.personnel.director.headline, "新方针");
  assert.equal(countLeafDiffs(base, next), 1);
  const reverted = setByPath(next, "dimensions.personnel.director.headline", "方针");
  assert.equal(countLeafDiffs(base, reverted), 0);
});

test("explicit empty location suffix is kept", () => {
  const profile = sample();
  profile.dimensions.equipment.locations[0].suffix = "";
  const normalized = normalizeProfile(profile);
  assert.equal(normalized.dimensions.equipment.locations[0].suffix, "");
});

test("legacy single problem lifts into problems array", () => {
  const normalized = normalizeProfile(sample());
  assert.equal(normalized.dimensions.tat.problem.headline, "旧单条问题");
  assert.equal(getTatProblems(normalized.dimensions.tat).length, 1);
  assert.equal(normalized.dimensions.tat.problems?.[0]?.headline, "旧单条问题");
  assert.deepEqual(normalized.dimensions.tat.problems?.[0]?.tags, ["旧标签"]);
});

test("multiple problems keep problem mirrored as first", () => {
  const profile = sample();
  profile.dimensions.tat = withTatProblems(profile.dimensions.tat, [
    { headline: "问题一", detail: "说明一", tags: ["A"] },
    { headline: "问题二", detail: "说明二", tags: ["B"] },
  ]);
  const normalized = normalizeProfile(profile);
  assert.equal(getTatProblems(normalized.dimensions.tat).length, 2);
  assert.equal(normalized.dimensions.tat.problem.headline, "问题一");
  assert.equal(normalized.dimensions.tat.problems?.[1]?.headline, "问题二");
});

test("setProfilePath syncs problem when editing problems[0]", () => {
  const base = normalizeProfile(sample());
  const next = setProfilePath(base, "dimensions.tat.problems.0.headline", "新标题");
  assert.equal(next.dimensions.tat.problems?.[0]?.headline, "新标题");
  assert.equal(next.dimensions.tat.problem.headline, "新标题");
});

test("setProfilePath syncs problems[0] when editing legacy problem", () => {
  const base = normalizeProfile(sample());
  const next = setProfilePath(base, "dimensions.tat.problem.headline", "遗留路径编辑");
  assert.equal(next.dimensions.tat.problem.headline, "遗留路径编辑");
  assert.equal(next.dimensions.tat.problems?.[0]?.headline, "遗留路径编辑");
});
