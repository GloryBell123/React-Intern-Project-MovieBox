import { type ModalState, type ModalAction, SET_OPEN_MODAL, SET_CLOSE_MODAL } from './type';

const initialState: ModalState ={
    isOpen: false,
}

export default function modalReducer(state: ModalState = initialState, action: ModalAction): ModalState {
    switch (action.type) {

        case SET_OPEN_MODAL:
            return { ...state, isOpen: action.payload.isOpen}
        
        case SET_CLOSE_MODAL:
            return initialState

        default:
            return state;
    }
}