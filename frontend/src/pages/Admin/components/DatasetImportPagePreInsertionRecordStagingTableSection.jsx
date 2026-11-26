import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function PreInsertionRecordStagingTableSection() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-lg">
      <div className="p-space-md flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-sm">
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <Icon
              name="table_rows"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Illustrative Source Staging Table"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {"Showing 5 of 45 staged records for table "}
              <code>{"PUBLICATIONS"}</code>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {"Filter view:"}
          </span>
          <button
            className="px-2.5 py-1 rounded bg-secondary text-on-secondary font-label-sm text-label-sm"
            type="button"
            onClick={() => page.act("demo", { label: "All (45)" })}
          >
            {"All (45)"}
          </button>
          <button
            className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm"
            type="button"
            onClick={() => page.act("demo", { label: "Valid (39)" })}
          >
            {"Valid (39)"}
          </button>
          <button
            className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-secondary font-label-sm text-label-sm"
            type="button"
            onClick={() => page.act("demo", { label: "Warnings (6)" })}
          >
            {"Warnings (6)"}
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
        >
          <table className="w-full text-left font-body-md text-body-md">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                <th className="py-3 px-4 w-12 text-center">{"#"}</th>
                <th className="py-3 px-4">{"Record Identifier / DOI"}</th>
                <th className="py-3 px-4 min-w-[280px]">{"Title & Authors"}</th>
                <th className="py-3 px-4">{"Year"}</th>
                <th className="py-3 px-4">{"Venue"}</th>
                <th className="py-3 px-4 text-center">{"Citations"}</th>
                <th className="py-3 px-4">{"Proposed Action"}</th>
                <th className="py-3 px-4">{"Validation Status"}</th>
                <th className="py-3 px-4 text-right">{"Actions"}</th>
              </tr>
            </thead>
            <tbody className="divide-y-0 text-on-surface">
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-3.5 px-4 font-mono text-body-sm text-on-surface-variant text-center">
                  {"01"}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-mono text-xs text-primary font-semibold">
                      {"PUB-2025-0182"}
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {"10.1145/3544548.3581290"}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-title-md text-sm text-primary font-medium line-clamp-1">
                      {
                        "Language Models as Scholarly Companions: An Empirical Benchmark"
                      }
                    </span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant truncate">
                      {"Mercer, J., Thorne, K., Lindqvist, E."}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm">
                  {"2024"}
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm text-on-surface-variant">
                  {"ACM CHI 2024"}
                </td>
                <td className="py-3.5 px-4 text-center font-mono text-body-sm font-semibold">
                  {"42"}
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[11px]">
                    {"INSERT"}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-[11px]">
                    <Icon
                      name="check_circle"
                      className="material-symbols-outlined text-[13px]"
                    />
                    {" Ready to Insert "}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    className="p-1 rounded text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors"
                    type="button"
                    onClick={() => page.act("demo", { label: "edit_note" })}
                    aria-label="edit note"
                  >
                    <Icon
                      name="edit_note"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors bg-surface/40">
                <td className="py-3.5 px-4 font-mono text-body-sm text-on-surface-variant text-center">
                  {"02"}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-mono text-xs text-primary font-semibold">
                      {"PUB-2025-0183"}
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {"10.1038/s41586-023-06647-w"}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-title-md text-sm text-primary font-medium line-clamp-1">
                      {"Autonomous Discovery Engines in Catalysis Research"}
                    </span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant truncate">
                      {"Vargas, H., Al-Mansoor, R., Mercer, J."}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm">
                  {"2023"}
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm text-on-surface-variant">
                  {"Nature"}
                </td>
                <td className="py-3.5 px-4 text-center font-mono text-body-sm font-semibold">
                  {"118"}
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[11px]">
                    {"INSERT"}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-[11px]">
                    <Icon
                      name="check_circle"
                      className="material-symbols-outlined text-[13px]"
                    />
                    {" Ready to Insert "}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    className="p-1 rounded text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors"
                    type="button"
                    onClick={() => page.act("demo", { label: "edit_note" })}
                    aria-label="edit note"
                  >
                    <Icon
                      name="edit_note"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-3.5 px-4 font-mono text-body-sm text-on-surface-variant text-center">
                  {"03"}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-mono text-xs text-primary font-semibold">
                      {"PUB-2025-0184"}
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {"10.1109/ICSE43902.2024.00034"}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-title-md text-sm text-primary font-medium line-clamp-1">
                      {
                        "Formal Verification of Smart Contract Protocol Interfaces"
                      }
                    </span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant truncate">
                      {"Zhou, C., Mercer, J."}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm">
                  {"2024"}
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm text-on-surface-variant">
                  {"IEEE/ACM ICSE 2024"}
                </td>
                <td className="py-3.5 px-4 text-center font-mono text-body-sm text-secondary font-medium">
                  {"0*"}
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[11px]">
                    {"INSERT (DEFAULT)"}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container-highest text-secondary font-label-sm text-[11px]">
                    <Icon
                      name="warning"
                      className="material-symbols-outlined text-[13px]"
                    />
                    {" Warning: Missing Citations (0 set) "}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    className="p-1 rounded text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors"
                    type="button"
                    onClick={() => page.act("demo", { label: "edit_note" })}
                    aria-label="edit note"
                  >
                    <Icon
                      name="edit_note"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors bg-surface/40">
                <td className="py-3.5 px-4 font-mono text-body-sm text-on-surface-variant text-center">
                  {"04"}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-mono text-xs text-primary font-semibold">
                      {"PUB-2025-0185"}
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {"10.48550/arXiv.2402.10984"}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-title-md text-sm text-primary font-medium line-clamp-1">
                      {
                        "Synthesizing Qualitative Evidence via Vector Graph Retrieval"
                      }
                    </span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant truncate">
                      {"Mercer, J., Kim, S."}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm">
                  {"2024"}
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm text-on-surface-variant italic">
                  {"Not specified"}
                </td>
                <td className="py-3.5 px-4 text-center font-mono text-body-sm font-semibold">
                  {"9"}
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[11px]">
                    {"INSERT"}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container-highest text-secondary font-label-sm text-[11px]">
                    <Icon
                      name="warning"
                      className="material-symbols-outlined text-[13px]"
                    />
                    {" Warning: Missing Venue "}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    className="p-1 rounded text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors"
                    type="button"
                    onClick={() => page.act("demo", { label: "edit_note" })}
                    aria-label="edit note"
                  >
                    <Icon
                      name="edit_note"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-3.5 px-4 font-mono text-body-sm text-on-surface-variant text-center">
                  {"05"}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-mono text-xs text-primary font-semibold">
                      {"PUB-2025-0186"}
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {"10.1145/3613904.3642199"}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-title-md text-sm text-primary font-medium line-clamp-1">
                      {
                        "Visualizing Citational Lineages for First-Year Doctoral Researchers"
                      }
                    </span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant truncate">
                      {"Mercer, J."}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm">
                  {"2024"}
                </td>
                <td className="py-3.5 px-4 font-body-sm text-body-sm text-on-surface-variant">
                  {"ACM DIS 2024"}
                </td>
                <td className="py-3.5 px-4 text-center font-mono text-body-sm font-semibold">
                  {"14"}
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-[11px]">
                    {"INSERT"}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-[11px]">
                    <Icon
                      name="check_circle"
                      className="material-symbols-outlined text-[13px]"
                    />
                    {" Ready to Insert "}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    className="p-1 rounded text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors"
                    type="button"
                    onClick={() => page.act("demo", { label: "edit_note" })}
                    aria-label="edit note"
                  >
                    <Icon
                      name="edit_note"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="p-space-md bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-space-sm font-body-sm text-body-sm">
        <span className="text-on-surface-variant">
          {" Displaying records "}
          <strong>{"1 - 5"}</strong>
          {" of "}
          <strong>{"45"}</strong>
          {" validated rows "}
        </span>
        <div className="flex items-center gap-1">
          <button
            disabled
            className="p-1.5 rounded-lg bg-surface-container-lowest text-on-surface-variant disabled:opacity-50"
            type="button"
            onClick={() => page.paginate("chevron_left")}
            aria-label="chevron left"
          >
            <Icon
              name="chevron_left"
              className="material-symbols-outlined text-[16px]"
            />
          </button>
          <span className="px-3 py-1 rounded bg-secondary text-on-secondary font-label-sm text-label-sm">
            {"1"}
          </span>
          <button
            className="px-3 py-1 rounded hover:bg-surface-container text-on-surface font-label-sm text-label-sm"
            type="button"
            onClick={() => page.paginate("2")}
            aria-label="2"
          >
            {"2"}
          </button>
          <button
            className="px-3 py-1 rounded hover:bg-surface-container text-on-surface font-label-sm text-label-sm"
            type="button"
            onClick={() => page.paginate("3")}
            aria-label="3"
          >
            {"3"}
          </button>
          <button
            className="p-1.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container"
            type="button"
            onClick={() => page.paginate("chevron_right")}
            aria-label="chevron right"
          >
            <Icon
              name="chevron_right"
              className="material-symbols-outlined text-[16px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
