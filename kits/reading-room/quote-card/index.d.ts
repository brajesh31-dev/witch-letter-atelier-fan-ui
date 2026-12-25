export interface QuoteExcerpt {id:string;title:string;text:string;source:string}
export declare class WlaQuoteCard extends HTMLElement { quotes:QuoteExcerpt[]; selected:string|null; readonly quote:QuoteExcerpt|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-quote-card": WlaQuoteCard } }
