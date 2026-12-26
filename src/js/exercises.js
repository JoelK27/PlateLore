/* Zugriff auf Datenbank und eigene Übungen */
import { DB } from '../../data/exercises.js';
import { state } from './state.js';

export const exerciseByName = new Map(DB.map((x) => [x.n, x]));

export const exerciseInfo = (n) =>
  exerciseByName.get(n) ||
  (state && state.custom.find((x) => x.n === n)) || {
    n,
    g: 'Eigene',
    pat: '',
    e: 'G',
    k: 'w',
    m1: [],
    m2: [],
  };

export const allExercises = () => [...DB, ...state.custom];
