import { createAction, props } from '@ngrx/store';
import { Npt } from './npt.state';

export const loadNptList = createAction(
  '[NPT] Load NPT List',
  props<{ filter?: string }>()
);
export const loadNptListSuccess = createAction(
  '[NPT] Load List Success',
  props<{ nptList: Npt[] }>()
);
export const loadNptListFailure = createAction(
  '[NPT] Load List Failure',
  props<{ error: any }>()
);
