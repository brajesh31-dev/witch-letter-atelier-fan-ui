export interface ReaderAppearance {fontSize:number;lineHeight:number;spacing:number;face:"serif"|"sans"|"mono"}
export interface ReaderSettingsChange {field:keyof ReaderAppearance|"reset";previous:ReaderAppearance;settings:ReaderAppearance}
export class WlaReaderSettings extends HTMLElement {get settings():ReaderAppearance;set settings(value:Partial<ReaderAppearance>);disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-reader-settings":WlaReaderSettings} interface HTMLElementEventMap {"wla-reader-settings-change":CustomEvent<ReaderSettingsChange>}}
