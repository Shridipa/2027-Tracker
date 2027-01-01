export const MONTHS = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')
export const STATUS = { done: 'Done', on: 'On Track', off: 'Off Track' }
/** @typedef {{s:'done'|'on'|'off', n:string}} CheckIn */
/** @typedef {{id:number,title:string,why:string,example?:boolean,checks:Object<number,CheckIn>}} Resolution */
