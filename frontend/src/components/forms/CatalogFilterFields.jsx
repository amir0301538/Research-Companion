import {useId} from "react";
import {usePage} from "../../hooks/PageContext";
import {isCheckedFilter} from "../../services/catalogQuery";

export function FilterGroup({title,children,className=""}) {
 const id=useId();
 return <div className={`rc-filter-group ${className}`} role="group" aria-labelledby={id}>
  <h3 className="rc-filter-section-label" id={id}>{title}</h3>
  {children}
 </div>;
}

export function FilterRange({title,field,min=0,max,year=false,children}) {
 const page=usePage();
 const low=page.values[field+"Min"]??"", high=page.values[field+"Max"]??"";
 const invalid=low!==""&&high!==""&&Number(low)>Number(high);
 return <FilterGroup title={title} className="rc-filter-range">
  <div className="rc-filter-range-inputs">
   {[["Min",year?"From":"Min",low],["Max",year?"To":"Max",high]].map(([suffix,label,value])=>
    <label key={suffix}><span>{label}</span><input type="number" min={min} max={max} step={1} value={value}
      aria-label={`${title} ${label.toLowerCase()}`} aria-invalid={invalid||undefined}
      placeholder={year?"Any year":"Any"} name={field+suffix} onChange={e=>page.setField(field+suffix,e.target.value)}/></label>)}
  </div>
  {invalid&&<p className="rc-filter-error" role="alert">Minimum must not exceed maximum.</p>}
  {children}
 </FilterGroup>;
}

export function FilterCheckbox({field,children}) {
 const page=usePage();
 return <label className="rc-filter-checkbox"><input type="checkbox" checked={isCheckedFilter(page.values[field])} name={field} onChange={e=>page.setField(field,e.target.checked)}/><span>{children}</span></label>;
}
