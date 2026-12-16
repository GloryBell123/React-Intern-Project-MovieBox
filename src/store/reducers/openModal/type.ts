export const SET_OPEN_MODAL = 'SET_OPEN_MODAL';
export const SET_CLOSE_MODAL = 'SET_CLOSE_MODAL';

export type ModalState = {
    isOpen: boolean;
};

export type ModalAction =
  | { type: typeof SET_OPEN_MODAL; payload: ModalState }
  | { type: typeof SET_CLOSE_MODAL; }
