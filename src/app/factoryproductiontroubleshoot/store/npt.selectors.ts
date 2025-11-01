import { createFeatureSelector, createSelector } from "@ngrx/store";
import { NptState } from "./npt.state";

export const selectNptState = createFeatureSelector<NptState>("npt");

export const selectNptList = createSelector(
  selectNptState,
  (state: NptState) => state.list
);

export const selectNptLoading = createSelector(
  selectNptState,
  (state: NptState) => state.loading
);

export const selectNptError = createSelector(
  selectNptState,
  (state: NptState) => state.error
);
