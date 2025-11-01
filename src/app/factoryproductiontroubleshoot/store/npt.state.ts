export interface Npt {
  id: string;
}
export interface NptState {
  list: Npt[];
  loading: boolean;
  error: any;
}

export const initialNptState: NptState = {
  list: [],
  loading: false,
  error: null,
};
