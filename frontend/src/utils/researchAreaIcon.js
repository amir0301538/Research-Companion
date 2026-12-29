export function normalizeAreaName(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/\ba\s*\.\s*i\s*\.?\b/g, "ai")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}
// Presentation only: never changes taxonomy names or invokes classification.
const families = [
  [/\b(gis|geographic information|geospatial|remote sensing)\b/, "public"],
  [/\b(cryptography|cryptographic|encryption)\b/, "lock"],
  [/\b(cyber|security|secure|privacy)\b/, "shield"],
  [/\b(nlp|natural language|linguistic|language processing)\b/, "translate"],
  [/\b(computer vision|vision)\b/, "visibility"],
  [/\b(image|imaging)\b/, "image"],
  [/\b(ann|neural|deep learning)\b/, "hub"],
  [
    /\b(ai|artificial intelligence|machine learning|ml|adaptive systems)\b/,
    "psychology",
  ],
  [/\b(5g|6g|iot|internet of things|wireless|sensor)\b/, "sensors"],
  [/\b(network|networks|ad hoc|communication)\b/, "lan"],
  [/\b(big data|database|databases)\b/, "database"],
  [/\b(data science|analytics|statistics|data mining)\b/, "query_stats"],
  [/\b(cloud|distributed)\b/, "cloud"],
  [/\b(software|programming|web|computing)\b/, "code"],
  [/\b(architecture|processor|hardware|embedded)\b/, "memory"],
  [/\b(robot|robotics|autonomous)\b/, "smart_toy"],
  [/\b(hci|human computer|interaction|usability)\b/, "touch_app"],
  [/\b(bioinformatics|genetic|genomics)\b/, "genetics"],
  [/\b(medical|medicine|health|healthcare|health care|clinical)\b/, "cardiology"],
  [/\b(mathematics|math|algebra|optimization|game theory)\b/, "calculate"],
  [/\b(education|teaching|pedagogy)\b/, "school"],
  [/\b(business|management|economics)\b/, "business_center"],
];
export function getResearchAreaIcon(name) {
  const normalized = normalizeAreaName(name);
  return (
    families.find(([pattern]) => pattern.test(normalized))?.[1] || "menu_book"
  );
}
