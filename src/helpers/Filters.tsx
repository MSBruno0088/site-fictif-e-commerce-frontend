import React, { useEffect, useState } from "react";



interface FilterDisplayProps {
    name: string, 
    idPrefix: string, 
    checked?: boolean, 
    onChange?:React.ChangeEventHandler<HTMLInputElement>,
}


// idPrefix-name
export function FilterDisplay(_props: FilterDisplayProps) {
    return (
        <div style={{marginTop: "1em"}}>
            <input type="checkbox" className="btn-check" checked={_props.checked} onChange={_props.onChange} id={_props.idPrefix+"-"+_props.name} autoComplete="off"/>
            <label className="btn btn-outline-primary" htmlFor={_props.idPrefix+"-"+_props.name}>{_props.name}</label>
        </div>
    )
}


export class FilterState {
    public name: string;
    public checked: boolean = false;
    constructor(name:string, checked?: boolean) {
        this.name = name;
        if (checked !== undefined) 
            this.checked = checked;
    }
}


export function FiltersList(
    filtersNames: string[],
    idPrefix: string,
    // TODO
    onFilterToggle?: (filter?: FilterState, id?: number) =>void,
    onAllFiltersToggle?: (chacked: boolean | undefined) =>void,

): React.ReactNode[] {

    const [filters, setFilters] = useState<FilterState[]>([]);
    const [allFiltersOption, setAllFiltersOption] = useState<boolean>(true);

    // IMPORTANT
    useEffect(()=>{
        const filters = filtersNames.map((name)=>{
            return new FilterState(name, true);
        })
        setFilters(filters);
    }, [])


    const handleFilterToggle = (index: number) =>{

        const updated = filters.map((filters, _index) => {
            if (_index === index){
                filters.checked = !filters.checked;   // c like
                return filters; 
            }
            return filters;
        })
        
        const filter: FilterState | undefined = filters.at(index);
        console.log("filter "+filter?.name+" toggled! checked: "+filter?.checked);
        
        onFilterToggle ? onFilterToggle(filter, index) : null;

        // on filter toggle
        setFilters(updated);
        
    }
    const handleAllFiltersOptionToggle = () => {

        if (allFiltersOption === true)
        {
            setAllFiltersOption(false);
            // uncheck all categories
            const updated = filters.map((filter)=>{
                filter.checked = false;
                return filter;            // anoying 
            });
            
            setFilters(updated);
            
            console.log("all filters: "+ false);
            onAllFiltersToggle ? onAllFiltersToggle(false) : null;
        }
        else if (allFiltersOption === false)
        {
            setAllFiltersOption(true);
            // check all categories
            const updated = filters.map((filter)=>{
                filter.checked = true;
                return filter;            // anoying 
            });
            
            setFilters(updated);
            console.log("all filters: "+ true);
            
            onAllFiltersToggle ? onAllFiltersToggle(true) : null;
        }
    
    }


    return (
        [
            <FilterDisplay name={"touts"} idPrefix={idPrefix} 
                checked={allFiltersOption} 
                onChange={handleAllFiltersOptionToggle}
            />,

            ...filters.map((category, index)=> 
                <FilterDisplay name={category.name} idPrefix={idPrefix}
                    checked={category.checked}
                    onChange={()=> (handleFilterToggle(index))}
                />
            
            )
        ]
    )
}