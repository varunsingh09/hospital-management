/** The one table of the panel: every list looks and sorts the same. Short lists are sorted here, long ones by the server (see List in ui.tsx). */
import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { Button, Checkbox, Input, Popover, Table, TableRef, Tooltip } from 'antd';
import type { ColumnGroupType, ColumnType, TableProps } from 'antd/es/table';
import { ArrowDown, ArrowUp, ChevronsUpDown, Columns3, Inbox, RefreshCw, Rows2, Rows4, Search, X } from 'lucide-react';
import { ReactNode, useRef, useState } from 'react';
import { COMMON } from './text/common';
import { TEXT } from './text/grid';

type Order = 'ascend' | 'descend' | null | undefined;
/** by: what the column is sorted by. In a Grid a function of the row; left out, the value of the column. In a List the name that the server knows. false: not at all. face: the name whose initials stand in front. chip: the text stands on a colour of its own, always the same one for the same word. */
export type Column = Omit<ColumnType<any>, 'sorter' | 'sortIcon'> & { by?: string | false | ((row: any) => unknown); face?: (row: any) => string | null | undefined; chip?: boolean };
export type Columns = Column[];

const blank = (v: unknown) => v === null || v === undefined || v === '';
/** Numbers by size, text by letter, the empty ones last in both directions. */
export function compare(a: unknown, b: unknown, order?: Order) { if (blank(a) || blank(b)) return (Number(blank(a)) - Number(blank(b))) * (order === 'descend' ? -1 : 1); return typeof a === 'string' ? a.localeCompare(String(b), 'en', { numeric: true }) : Number(a) - Number(b); }
const at = (row: any, path: any) => (Array.isArray(path) ? path : [path]).reduce((v, k) => v?.[k], row);
const Arrows = ({ sortOrder: o }: { sortOrder?: Order }) => <span className={`arrows${o ? ' on' : ''}`} aria-hidden>{o === 'ascend' ? <ArrowUp size={15} /> : o === 'descend' ? <ArrowDown size={15} /> : <ChevronsUpDown size={15} />}</span>;

const tone = (t: string) => [...t].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % 8;
const Chip = ({ children }: { children: ReactNode }) => (typeof children === 'string' && children ? <span className="chip" data-tone={tone(children)}>{children}</span> : <>{children}</>);
/** The first letters come from styles.css, so that they are not read out or copied with the name. */
export function Face({ name, children }: { name?: string | null; children: ReactNode }) {
  if (!name) return <>{children}</>; const parts = name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.? /i, '').split(/\s+/).filter(Boolean); 
  return <span className="face"><i aria-hidden data-tone={tone(name)} data-letters={(parts[0]?.[0] ?? '') + (parts.length > 1 ? parts.at(-1)![0] : '')} /><span>{children}</span></span>;
}
const Nothing = ({ text }: { text: ReactNode }) => <div className="nothing"><Inbox size={30} strokeWidth={1.5} aria-hidden /><p>{text}</p></div>;

/** How many rows stand on a page; the choice is kept in this browser and counts for every table. */
export const SIZES = [10, 25, 50, 100];
export function rows() { try { const v = Number(localStorage.getItem('rows')); return SIZES.includes(v) ? v : 25; } catch { return 25; } }
export function keepRows(v: number) { try { localStorage.setItem('rows', String(v)); } catch { /* private window: not remembered */ } }
/** After turning the page the first row is in view again. */
function top(table?: HTMLElement) { if (table && !table.closest('.ant-modal, .ant-drawer') && table.getBoundingClientRect().top < 66) window.scrollBy({ top: table.getBoundingClientRect().top - 82 }); }

/** Low rows and the columns that somebody has hidden, kept in this browser. */
function useKept<T>(name: string, first: T): [T, (v: T) => void] {
  const [v, set] = useState<T>(() => { try { return JSON.parse(localStorage.getItem(name) ?? 'null') ?? first; } catch { return first; } });
  return [v, (x) => { set(x); try { localStorage.setItem(name, JSON.stringify(x)); } catch { /* private window: not remembered */ } }];
}
const Tool = ({ label, icon, ...rest }: { label: string; icon: ReactNode; onClick?: () => void; pressed?: boolean }) => { const { pressed, ...more } = rest; return <Tooltip title={label}><Button type="text" aria-label={label} aria-pressed={pressed} icon={icon} {...more} /></Tooltip>; };

/** server: the order that the server was asked for; the rows then arrive in it. Tables with size="small" stand inside a page and have no tools. */
export function Grid({ columns, locale, className, server, pagination, dataSource, onChange, ...rest }: Omit<TableProps<any>, 'columns'> & { columns: (Column | ColumnGroupType<any>)[]; server?: { by?: string; order?: Order; usual: () => void } }) {
  const calm = rest.size === 'small' || pagination === false; const wide = window.innerWidth >= 1100; // the buttons at the end of a row stay in view while the rest scrolls
  const [own, sortHere] = useState<{ by?: string; order?: Order }>({}); const sort = server ?? own; const [word, find] = useState(''); const client = useQueryClient(); const busy = useIsFetching() > 0;
  const titles = columns.map((c) => c.title).filter((t): t is string => typeof t === 'string' && !!t); const [low, setLow] = useKept('low-rows', false); const [off, setOff] = useKept<string[]>(`hidden:${titles.join('|')}`, []); const hidden = calm ? [] : off.filter((t) => titles.includes(t));
  const read = (c: Column) => (typeof c.by === 'function' ? c.by : c.dataIndex !== undefined ? (r: any) => at(r, c.dataIndex) : c.face); const key = (c: Column) => (server ? (c.by as string) : String(c.title));
  const list = columns as Column[]; const ready = list.filter((c) => !hidden.includes(c.title as string)).map((c, i, shown) => {
    const { by, face, chip, render, ...column } = c; const wants = by !== false && !!column.title && (server ? typeof by === 'string' : by !== undefined || column.dataIndex !== undefined); const value = read(c);
    const cell = chip ? (v: any, r: any, k: number) => <Chip>{(render ? render(v, r, k) : v) as ReactNode}</Chip> : face ? (v: any, r: any, k: number) => <Face name={face(r)}>{(render ? render(v, r, k) : v) as ReactNode}</Face> : render;
    return { ...(wide && i && i === shown.length - 1 && column.title === '' ? { fixed: 'right' as const } : {}), ...column, render: cell, ...(wants ? { sortIcon: Arrows, key: key(c), sortOrder: sort.order && sort.by === key(c) ? sort.order : null, sorter: server ? true : (a: any, b: any, o?: Order) => compare(value?.(a), value?.(b), o) } : {}) };
  });
  const words = word.toLowerCase().split(/\s+/).filter(Boolean); const found = !words.length ? dataSource : dataSource?.filter((r) => { const text = list.map((c) => { const v = read(c)?.(r); return `${typeof v === 'object' && v ? '' : v ?? ''} ${c.face?.(r) ?? ''}`; }).join(' ').replace(/_/g, ' ').toLowerCase(); return words.every((w) => text.includes(w)); });
  const table = useRef<TableRef>(null); const [size, setSize] = useState(rows); const total = (pagination ? pagination.total : undefined) ?? found?.length ?? 0; const all = server ? total : dataSource?.length ?? 0;
  const pages: TableProps<any>['pagination'] = pagination !== false && (server ? total > 0 : total > SIZES[0]) && { total, pageSizeOptions: SIZES, showSizeChanger: { 'aria-label': TEXT.rowsOnAPage, showSearch: false }, showQuickJumper: total > size * 7, showTotal: range, locale: { items_per_page: TEXT.rows }, pageSize: size, ...pagination, onChange: (page: number, next: number) => { if (next !== size) { setSize(next); keepRows(next); } if (pagination) pagination.onChange?.(page, next); top(table.current?.nativeElement); } };
  const sorted = sort.order ? list.find((c) => key(c) === sort.by)?.title : undefined;
  const tools = !calm && all > 0 && <div className="tools">
    {!server && all > 5 && <Input className="find" allowClear prefix={<Search size={16} aria-hidden />} placeholder={TEXT.findInThisList} aria-label={TEXT.findInThisList} value={word} onChange={(e) => find(e.target.value)} />}
    <span className="tally" role="status">{words.length ? TEXT.found(n(total), n(all)) : TEXT.inTotal(n(all))}</span>
    {typeof sorted === 'string' && <button type="button" className="sorted" aria-label={TEXT.usualOrder} onClick={() => (server ? server.usual() : sortHere({}))}>{sort.order === 'ascend' ? <ArrowUp size={14} aria-hidden /> : <ArrowDown size={14} aria-hidden />}{TEXT.sortedBy(sorted)}<X size={14} aria-hidden /></button>}
    <span className="right">
      {titles.length > 2 && <Popover trigger="click" placement="bottomRight" title={TEXT.columns} content={<div className="choose">{titles.map((t) => <Checkbox key={t} checked={!hidden.includes(t)} disabled={!hidden.includes(t) && titles.length - hidden.length === 1} onChange={(e) => setOff(e.target.checked ? hidden.filter((x) => x !== t) : [...hidden, t])}>{t}</Checkbox>)}{hidden.length > 0 && <Button size="small" onClick={() => setOff([])}>{TEXT.showAll}</Button>}</div>}><Button type="text" className={hidden.length ? 'some' : ''} aria-label={hidden.length ? TEXT.columnsHidden(hidden.length) : TEXT.columns} icon={<Columns3 size={18} />} /></Popover>}
      <Tool label={low ? TEXT.highRows : TEXT.lowRows} icon={low ? <Rows2 size={18} /> : <Rows4 size={18} />} onClick={() => setLow(!low)} />
      <Tool label={TEXT.refresh} icon={<RefreshCw size={18} className={busy ? 'turning' : ''} />} onClick={() => client.refetchQueries({ type: 'active' })} />
    </span></div>;
  return <Table ref={table} size="middle" scroll={{ x: 'max-content' }} showSorterTooltip={false} sticky={!calm && wide && { offsetHeader: 66 }} {...rest} dataSource={found} title={tools ? () => tools : undefined} className={`grid ${calm ? 'calm' : ''} ${low && !calm ? 'low' : ''} ${className ?? ''}`} columns={ready as any} rowClassName={(_, i) => (i % 2 ? 'odd' : '')} pagination={pages}
    onChange={(p, f, s, x) => { if (!server && x.action === 'sort' && !Array.isArray(s)) sortHere({ by: s.columnKey as string, order: s.order }); onChange?.(p, f, s, x); }} locale={{ ...locale, emptyText: locale?.emptyText === ' ' ? ' ' : <Nothing text={words.length ? TEXT.nothingFound : (locale?.emptyText as ReactNode) ?? COMMON.nothingHereYet} /> }} />;
}
const n = (x: number) => x.toLocaleString('en-IN');
export const range = (total: number, [from, to]: [number, number]) => TEXT.toOf(n(from), n(to), n(total));
