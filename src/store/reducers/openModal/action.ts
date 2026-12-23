import {
  type ModalState,
  type ModalAction,
  SET_OPEN_MODAL,
  SET_CLOSE_MODAL,
} from "./type";

export const openModal = (isOpen: ModalState): ModalAction => ({
  type: SET_OPEN_MODAL,
  payload: isOpen,
});
export const closeModal = (): ModalAction => ({ type: SET_CLOSE_MODAL });
