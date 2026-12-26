/** What the screen itself has to remember. Everything from the server lives in React Query. */
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

interface PatientFilter { q: string; gender?: string; status?: string; from?: string; to?: string; page: number }
const session = createSlice({ name: 'session', initialState: { inside: sessionStorage.getItem('refresh') !== null }, reducers: { entered: (s) => { s.inside = true; }, left: (s) => { s.inside = false; } } });
const empty: PatientFilter = { q: '', page: 0 };
const patients = createSlice({ name: 'patients', initialState: empty, reducers: { filter: (s, a: PayloadAction<Partial<PatientFilter>>) => ({ ...s, page: 0, ...a.payload }), clear: () => empty }, extraReducers: (b) => b.addCase(session.actions.left, () => empty) });
export const store = configureStore({ reducer: { session: session.reducer, patients: patients.reducer } });
export const { entered, left } = session.actions;
export const { filter, clear } = patients.actions;
export const useStore = useSelector.withTypes<ReturnType<typeof store.getState>>();
export const useSend = useDispatch.withTypes<typeof store.dispatch>();
/** The login page shows this once, because a restore ends every login. */
export const RESTORED = 'restored';
