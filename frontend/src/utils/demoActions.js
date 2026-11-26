// Preserve labels from the exports while keeping route decisions in one place.
export function getDemoAction(label) {
  const text = label.toLowerCase();
  const navigation = [
    [/create an account/, "/register"],
    [/scholar sign in/, "/login"],
    [/^dashboard$/, "/dashboard"],
    [/influential scholars/, "/rankings/researchers"],
    [/influential universities/, "/rankings/universities"],
    [
      /view all.*areas|view all research areas|explore (this )?research area|add area|view research focus/,
      "/research-areas",
    ],
    [
      /view all.*publications|publication reading lists|^publications$/,
      "/publications",
    ],
    [/view my favourite publications/, "/favourites?tab=publications"],
    [
      /universities directory|university laboratories|university directory|view all universities|browse universities|explore universities|institutional benchmarks/,
      "/universities",
    ],
    [/view hei/, "/universities/hamdard"],
    [
      /recommended scholars|recommended publications|recommended universities/,
      "/recommendations",
    ],
    [/trending areas|view trends/, "/trends"],
    [/review data quality|open data quality review/, "/admin/quality"],
    [
      /review publication assignments|review unclassified|review classification|classify areas|check classification/,
      "/admin/assignments",
    ],
    [
      /import existing dataset|prepare import|relational ingest log/,
      "/admin/import",
    ],
    [/collect scholar data/, "/admin/acquisition"],
  ];
  const match = navigation.find(([pattern]) => pattern.test(text));
  if (match) return { kind: "navigate", path: match[1] };
  if (/clear|restart_alt|filter_alt_off/.test(text)) return { kind: "reset" };
  if (/close|understood|return/.test(text)) return { kind: "close" };
  if (/all issues|missing metadata/.test(text))
    return { kind: "field", field: "quality", value: "all" };
  if (/publication year review/.test(text))
    return { kind: "field", field: "quality", value: "year" };
  if (
    /potential duplicates|relationship integrity|research area issues/.test(
      text,
    )
  )
    return { kind: "field", field: "quality", value: "none" };
  if (/edit profile/.test(text))
    return { kind: "tab", value: "panel-personal" };
  if (/recent \(2023/.test(text))
    return { kind: "field", field: "yearMin", value: "2023" };
  if (/has citations/.test(text))
    return { kind: "field", field: "hasCitations", value: true };
  if (/with scholars/.test(text))
    return { kind: "field", field: "areaSubset", value: "with-scholars" };
  if (/unmapped/.test(text))
    return { kind: "field", field: "areaSubset", value: "unmapped" };
  if (/classified \(/.test(text))
    return { kind: "field", field: "areaSubset", value: "classified" };
  if (/flagged \(/.test(text))
    return { kind: "field", field: "areaSubset", value: "flagged" };
  if (/^all \(10/.test(text))
    return { kind: "field", field: "areaSubset", value: "" };
  if (/clear|restart_alt|filter_alt_off/.test(text)) return { kind: "reset" };
  if (
    /verify year|review venue|review & verify|verify forthcoming|edit_note$/.test(
      text,
    )
  )
    return { kind: "edit-publication" };
  if (/volume|velocity/.test(text))
    return {
      kind: "field",
      field: "trendMetric",
      value: /volume/.test(text) ? "volume" : "growth",
    };
  if (
    /overview & modules|research analytics engine|influence ranking models|recommendation pipelines|generated result store/.test(
      text,
    )
  )
    return { kind: "module", value: label };
  return null;
}
