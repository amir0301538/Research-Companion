import {LiveResults} from "../../../components/common/CrystalUI";
import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function WhatWouldYouLikeToExploreSection() {
  const page = usePage();
  return (
    <section
      id="search-preview"
      className="rc-wrap rc-home-search"
      aria-label="Research search"
    >
        <form role="search" onSubmit={(event) => { event.preventDefault(); page.act("search"); }} style={{ margin: 0 }} className="flex flex-col md:flex-row items-center gap-2 bg-surface-container-low p-2 rounded-xl shadow-inner">
          <div className="w-full md:w-52 relative">
            <select
              className="w-full bg-surface-container-lowest text-on-surface font-label-md text-label-md py-3 px-3.5 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-secondary/20"
              value={page.values["field-1"] ?? "All Research"}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Research category"
              name="field-1"
            >
              <option value="All Research">{"All Research"}</option>
              <option value="Research Areas">{"Research Areas"}</option>
              <option value="Scholars">{"Scholars"}</option>
              <option value="Publications">{"Publications"}</option>
              <option value="Universities">{"Universities"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[18px]"
            />
          </div>
          <div className="relative flex-1 w-full">
            <Icon
              name="search"
              className="material-symbols-outlined absolute left-3.5 top-3 text-outline text-[20px]"
            />
            <input
              placeholder="Search for a research area, scholar, or publication..."
              type="text"
              className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary/20"
              value={page.values["q"] ?? ""}
              onChange={(event) => page.setField("q", event.target.value)}
              aria-label="Search for a research area, scholar, or publication..."
              name="q"
            />
          </div>
          <button
            className="w-full md:w-auto px-8 py-3 bg-secondary text-on-secondary rounded-lg font-title-md text-title-md hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2"
            type="submit"
          >
            <span>{"Search"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[18px]"
            />
          </button>
        </form>
<LiveResults query={page.values["q"]} category={page.values["field-1"]}/>
    </section>
  );
}
