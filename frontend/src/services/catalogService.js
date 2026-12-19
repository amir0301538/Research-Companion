import { researchers } from "../data/mock/researchers";
import { publications } from "../data/mock/publications";
import { universities } from "../data/mock/universities";
import { researchAreas } from "../data/mock/researchAreas";

export const catalog = {
  researchers,
  publications,
  universities,
  researchAreas,
};

function getLocalRecords(type, changes = {}) {
  const removed = changes.deleted?.[type] || [];
  const records = [
    ...(catalog[type] || []),
    ...Object.values(changes.added?.[type] || {}),
  ];
  return records
    .filter((record) => !removed.includes(record.id))
    .map((record) => ({
      ...record,
      ...changes.updated?.[type]?.[record.id],
      ...(type === "publications" &&
      Object.hasOwn(changes.assignments || {}, record.id)
        ? { areaId: changes.assignments[record.id] }
        : {}),
    }));
}

export function getRecords(type, changes = {}) {
  const records = getLocalRecords(type, changes);
  const universityRecords = getLocalRecords("universities", changes);
  const researcherRecords = getLocalRecords("researchers", changes);
  const areaRecords = getLocalRecords("researchAreas", changes);
  return records.map((record) => {
    if (type === "researchers")
      return {
        ...record,
        areaIds: record.areaIds || [],
        areaNames: (record.areaIds || [])
          .map((id) => areaRecords.find((area) => area.id === id)?.name)
          .filter(Boolean),
        universityName:
          universityRecords.find((item) => item.id === record.universityId)
            ?.name || record.universityName,
      };
    if (type === "universities") {
      const linked = researcherRecords.filter(
        (researcher) => researcher.universityId === record.id,
      );
      return {
        ...record,
        scholars: linked.length,
        researcherId: linked[0]?.id || null,
        researcherName: linked[0]?.name || "No linked sample scholar",
      };
    }
    if (type === "publications") {
      const researcher = researcherRecords.find(
        (item) => item.id === record.researcherId,
      );
      const universityId = researcher?.universityId || record.universityId;
      return {
        ...record,
        researcherName: researcher?.name || record.researcherName,
        universityId,
        universityName:
          universityRecords.find((item) => item.id === universityId)?.name ||
          record.universityName,
      };
    }
    return record;
  });
}

// Replace these implementations with api.get(...) when the backend contract exists.
export const catalogService = {
  async list(type, changes) {
    return getRecords(type, changes);
  },
  async getById(type, id, changes) {
    return getRecords(type, changes).find((record) => record.id === id) || null;
  },
};
