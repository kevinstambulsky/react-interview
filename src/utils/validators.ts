import { normalize } from "./strings";

export const isDuplicateName = (lists: {name:string}[], candidate: string) =>
  lists.some(l => normalize(l.name) === normalize(candidate));

export const isDuplicateTitle = (items: {id:number; title:string}[], candidate: string, ignoreId?: number) =>
  items.some(i => (ignoreId ? i.id !== ignoreId : true) && normalize(i.title ?? "") === normalize(candidate));
