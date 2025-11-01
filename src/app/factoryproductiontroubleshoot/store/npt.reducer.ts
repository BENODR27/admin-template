import { createReducer, on } from "@ngrx/store";
import * as NptActions from "./npt.actions";
import { NptState, initialNptState } from "./npt.state";

export const nptReducer = createReducer(
  initialNptState,
  on(NptActions.loadNptList, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(NptActions.loadNptListSuccess, (state, { nptList }) => ({
    ...state,
    list: nptList,
    loading: false,
  })),
  on(NptActions.loadNptListFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
