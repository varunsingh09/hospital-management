/** State, city and PIN code of an address: three lists, each made from the one before. */
import { useQuery } from '@tanstack/react-query';
import { Form, Select } from 'antd';
import { api } from './api';
import { COMMON } from './text/common';
import { TEXT } from './text/places';
const list = (path: string, on: boolean) => ({ queryKey: [path], enabled: on, staleTime: Infinity, queryFn: () => api<any[]>('GET', path) }); const q = encodeURIComponent;
interface Option { value: string; label: string; more?: string; words: string /* names, separated by | */ }
/** What an older record holds stays visible, even if it is not in the list. */
const withOld = (l: Option[], v?: string) => (v && !l.some((o) => o.value === v) ? [{ value: v, label: v, words: v.toLowerCase() }, ...l] : l);
const search = { filterOption: (text: string, o?: Option) => text.toLowerCase().trim().split(/\s+/).every((w) => !!o?.words.includes(w)), filterSort: (a: Option, b: Option, { searchValue }: { searchValue: string }) => { const t = searchValue.toLowerCase().trim(); const rank = (o: Option) => (`|${o.words}`.includes(`|${t}`) ? 0 : 1); return rank(a) - rank(b) || a.label.localeCompare(b.label); } };
const show = (o: any) => <>{o.data.label}{o.data.more && <span style={{ color: 'var(--soft)' }}> {o.data.more}</span>}</>;
export function PlaceFields({ name }: { name: string }) {
  const form = Form.useFormInstance(); const state = Form.useWatch<string>([name, 'state'], form); const city = Form.useWatch<string>([name, 'city'], form); const pin = Form.useWatch<string>([name, 'pincode'], form); const set = (k: string, v?: string) => form.setFieldValue([name, k], v);
  const states = useQuery(list('/places/states', true)); const cities = useQuery(list(`/places/cities?state=${q(state ?? '')}`, !!state)); const pins = useQuery(list(`/places/pincodes?state=${q(state ?? '')}&city=${q(city ?? '')}`, !!state && !!city)); const none = (x: { isError: boolean }) => (x.isError ? TEXT.theListCouldNotBeLoaded : COMMON.nothingFound);
  const stateList = withOld((states.data ?? []).map((s: string) => ({ value: s, label: s, words: s.toLowerCase() })), state); const cityList = withOld((cities.data ?? []).map((c) => ({ value: c.city, label: c.city, more: c.also.length ? `(${c.also.join(', ')})` : undefined, words: [c.city, ...c.also].join('|').toLowerCase() })), city); const pinList = withOld((pins.data ?? []).map((p) => ({ value: p.code, label: p.code, more: p.area, words: `${p.code} ${p.area}`.toLowerCase() })), pin);
  return <><Form.Item name={[name, 'state']} label={TEXT.state}><Select showSearch={search} allowClear placeholder={TEXT.selectState} loading={states.isLoading} options={stateList} notFoundContent={none(states)} onChange={() => { set('city'); set('pincode'); }} /></Form.Item>
    <Form.Item name={[name, 'city']} label={TEXT.cityOrTown}><Select showSearch={search} allowClear placeholder={state ? TEXT.selectCity : TEXT.firstSelectTheState} disabled={!state && !city} loading={cities.isLoading} options={cityList} optionRender={show} notFoundContent={none(cities)} onChange={() => set('pincode')} /></Form.Item>
    <Form.Item name={[name, 'pincode']} label={TEXT.pinCode}><Select showSearch={search} allowClear placeholder={city ? TEXT.selectPinCode : TEXT.firstSelectTheCity} disabled={!city && !pin} loading={pins.isLoading} options={pinList} optionRender={show} popupMatchSelectWidth={360} notFoundContent={none(pins)} /></Form.Item></>;
}
