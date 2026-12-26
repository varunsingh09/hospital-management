/** The one table of the panel: every list looks and sorts the same. Short lists are sorted here, long ones by the server (see List in ui.tsx). */
import { Table, TableRef } from 'antd';
import type { ColumnGroupType, ColumnType, TableProps } from 'antd/es/table';
import { ArrowDown, ArrowUp, ChevronsUpDown, Inbox } from 'lucide-react';
import { ReactNode, useRef, useState } from 'react';
import { COMMON } from './text/common';
import { TEXT } from './text/grid';

type Order = 'ascend' | 'descend' | null | undefined;
/** by: what the column is sorted by. In a Grid a function of the row; left out, the value of the column. In a List the name that the server knows. false: not at all. face: the name whose initials stand in front. */
export type Column = Omit<ColumnType<any>, 'sorter' | 'sortIcon'> & { by?: string | false | ((row: any) => unknown); face?: (row: any) => string | null | undefined };
export type Columns = Column[];

const blank = (v: unknown) => v === null || v === undefined || v === '';
/** Numbers by size, text by letter, the empty ones last in both directions. */
export function compare(a: unknown, b: unknown, order?: Order) { if (blank(a) || blank(b)) return (Number(blank(a)) - Number(blank(b))) * (order === 'descend' ? -1 : 1); return typeof a === 'string' ? a.localeCompare(String(b), 'en', { numeric: true }) : Number(a) - Number(b); }
const at = (row: any, path: any) => (Array.isArray(path) ? path : [path]).reduce((v, k) => v?.[k], row);
const Arrows = ({ sortOrder: o }: { sortOrder?: Order }) => <span className={`arrows${o ? ' on' : ''}`} aria-hidden>{o === 'ascend' ? <ArrowUp size={15} /> : o === 'descend' ? <ArrowDown size={15} /> : <ChevronsUpDown size={15} />}</span>;

/** The first letters come from styles.css, so that they are not read out or copied with the name. */
export function Face({ name, children }: { name?: string | null; children: ReactNode }) {
  if (!name) return <>{children}</>; const parts = name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.? /i, '').split(/\s+/).filter(Boolean); const tone = [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % 6;
  return <span className="face"><i aria-hidden data-tone={tone} data-letters={(parts[0]?.[0] ?? '') + (parts.length > 1 ? parts.at(-1)![0] : '')} /><span>{children}</span></span>;
}
const Nothing = ({ text }: { text: ReactNode }) => <div className="nothing"><Inbox size={30} strokeWidth={1.5} aria-hidden /><p>{text}</p></div>;

/** How many rows stand on a page; the choice is kept in this browser and counts for every table. */
export const SIZES = [10, 25, 50, 100];
export function rows() { try { const v = Number(localStorage.getItem(TEXT.rows)); return SIZES.includes(v) ? v : 25; } catch { return 25; } }
export function keepRows(v: number) { try { localStorage.setItem(TEXT.rows, String(v)); } catch { /* private window: not remembered */ } }
/** After turning the page the first row is in view again. */
function top(table?: HTMLElement) { if (table && !table.closest('.ant-modal, .ant-drawer') && table.getBoundingClientRect().top < 66) window.scrollBy({ top: table.getBoundingClientRect().top - 82 }); }

/** server: the order that the server was asked for; the rows then arrive in it. */
export function Grid({ columns, locale, className, server, pagination, ...rest }: Omit<TableProps<any>, 'columns'> & { columns: (Column | ColumnGroupType<any>)[]; server?: { by?: string; order?: Order } }) {
  const wide = window.innerWidth >= 1100; // the buttons at the end of a row stay in view while the rest scrolls
  const ready = columns.map((c, i) => {
    const { by, face, render, ...column } = c as Column; const wants = by !== false && !!column.title && (server ? typeof by === 'string' : by !== undefined || column.dataIndex !== undefined); const value = typeof by === 'function' ? by : (r: any) => at(r, column.dataIndex);
    return { ...(wide && i && i === columns.length - 1 && column.title === '' ? { fixed: 'right' as const } : {}), ...column, render: face ? (v: any, r: any, i: number) => <Face name={face(r)}>{(render ? render(v, r, i) : v) as ReactNode}</Face> : render, ...(wants ? { sortIcon: Arrows, ...(server ? { key: by as string, sorter: true, sortOrder: server.by === by ? server.order : null } : { sorter: (a: any, b: any, o?: Order) => compare(value(a), value(b), o) }) } : {}) };
  });
  const table = useRef<TableRef>(null); const [size, setSize] = useState(rows); const total = (pagination ? pagination.total : undefined) ?? rest.dataSource?.length ?? 0;
  const pages: TableProps<any>['pagination'] = pagination !== false && (server ? total > 0 : total > SIZES[0]) && { total, pageSizeOptions: SIZES, showSizeChanger: { 'aria-label': TEXT.rowsOnAPage, showSearch: false }, showQuickJumper: total > size * 7, showTotal: range, locale: { items_per_page: TEXT.rows }, pageSize: size, ...pagination, onChange: (page: number, next: number) => { if (next !== size) { setSize(next); keepRows(next); } if (pagination) pagination.onChange?.(page, next); top(table.current?.nativeElement); } };
  return <Table ref={table} size="middle" scroll={{ x: 'max-content' }} showSorterTooltip={false} {...rest} className={`grid ${className ?? ''}`} columns={ready as any} rowClassName={(_, i) => (i % 2 ? 'odd' : '')} pagination={pages} locale={{ ...locale, emptyText: locale?.emptyText === ' ' ? ' ' : <Nothing text={(locale?.emptyText as ReactNode) ?? COMMON.nothingHereYet} /> }} />;
}
const n = (x: number) => x.toLocaleString('en-IN');
export const range = (total: number, [from, to]: [number, number]) => (to - from + 1 === total ? TEXT.inTotal(n(total)) : TEXT.toOf(n(from), n(to), n(total)));
