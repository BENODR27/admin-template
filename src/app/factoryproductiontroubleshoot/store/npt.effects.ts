import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as NptActions from './npt.actions';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { ApiService } from '../../shared/services/api/api.service';
import { FPT_API_CONSTANTS as FAC } from '../constants/fpt-api.constants';

@Injectable()
export class NptEffects {
  constructor(private actions$: Actions, private nptService: ApiService) {}

  loadNptList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(NptActions.loadNptList),
      mergeMap((action: any) => {
        // Debug: check if method exists
        if (!this.nptService.getDatasByFilter) {
          console.error('getDatasByFilter is not defined on ApiService');
          return of(
            NptActions.loadNptListFailure({
              error: 'ApiService method missing',
            })
          );
        }
        const obs$ = this.nptService.getDatasByFilter(
          action.filter || '',
          FAC.API_URL + FAC.NPT
        );
        if (!obs$ || typeof obs$.pipe !== 'function') {
          console.error('getDatasByFilter did not return an observable');
          return of(
            NptActions.loadNptListFailure({
              error: 'ApiService did not return observable',
            })
          );
        }
        return obs$.pipe(
          map((response) =>
            NptActions.loadNptListSuccess({ nptList: response.result || [] })
          ),
          catchError((error) => of(NptActions.loadNptListFailure({ error })))
        );
      })
    )
  );
}
