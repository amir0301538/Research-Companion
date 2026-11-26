import { usePage } from "../../hooks/PageContext";

export default function PublicFooter() {
  const page = usePage();
  return (
    <footer className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-[1440px] mx-auto px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-sm">
          <span className="font-title-md text-title-md text-primary">
            {"Research Companion"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"— Rigorous discovery architecture for modern scholars"}
          </span>
        </div>
        <div className="flex items-center gap-space-lg">
          <button
            type="button"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
            onClick={() => page.act("explain", { label: "Methodology Ethics" })}
          >
            {"Methodology Ethics"}
          </button>
          <button
            type="button"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
            onClick={() => page.act("demo", { label: "API & Citations" })}
          >
            {"API & Citations"}
          </button>
          <span className="font-body-sm text-body-sm text-outline">
            {"© 2024 Research Companion. All rights reserved."}
          </span>
        </div>
      </div>
    </footer>
  );
}
