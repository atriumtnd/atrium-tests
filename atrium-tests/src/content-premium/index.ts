// src/content-premium/index.ts
import type { LevelKey, AttributeKey } from "./levels";
import { LEVEL_MAP } from "./levels";
import { PROFILE_MAP, type ProfileKey } from "./profiles";
import { PLAN_MAP } from "./plans";
import { RESOURCES_MAP } from "./resources";

export function levelKeyFromPercent(p: number): LevelKey {
  if (p < 50) return "NAO_DOMINA";
  if (p < 70) return "DOMINIO_EMERGENTE";
  if (p < 85) return "DOMINIO_PARCIAL_EQUILIBRADO";
  return "DOMINA_COM_SEGURANCA";
}

export function profileKeyFromDims(dims: Record<AttributeKey, number>): ProfileKey {
  // A1 A2 A3 A4 >=70 → 1 ;  <70 → 0  (ordem A1,A2,A3,A4)
  const bits = (["A1","A2","A3","A4"] as AttributeKey[])
    .map(k => (dims[k] >= 70 ? "1" : "0"))
    .join("");
  return bits as ProfileKey;
}

export function getLevelContent(attr: AttributeKey, p: number) {
  const key = levelKeyFromPercent(p);
  return LEVEL_MAP[attr][key];
}

export function getProfileBundle(profileKey: ProfileKey) {
  return {
    profile: PROFILE_MAP[profileKey],
    plan: PLAN_MAP[profileKey],
    resources: RESOURCES_MAP[profileKey],
  };
}
