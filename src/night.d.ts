export function studio(host:HTMLElement, labels:HTMLButtonElement[]):()=>void
export function sculpt(host:HTMLElement):()=>void
export function gallery(host:HTMLElement):{select:(index:number)=>void;dispose:()=>void}
