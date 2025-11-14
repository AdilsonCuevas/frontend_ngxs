import { IContacto } from '../../interfaces/Contacto';
import { AddContact, DeleteContact, UpdateContact, retrocederContact } from './contacto.action';
import { Action, State, StateContext } from "@ngxs/store";

export interface ContactoStateModel {
    past: IContacto[];
    contacts: IContacto[];
}

@State<ContactoStateModel>({
    name: 'contacto',
    defaults: {
        past: [],
        contacts: []
    }
})

export class ContactState {
    @Action(AddContact) add({ getState, patchState }: StateContext<ContactoStateModel>, { payload }: AddContact) {
        patchState({
            past: [...getState().contacts],
            contacts: [
                ...getState().contacts, payload
            ]
        })
    }

    @Action(DeleteContact) Delete({ getState, patchState }: StateContext<ContactoStateModel>, { id }: DeleteContact) {
        patchState({
            past: [...getState().contacts],
            contacts: getState().contacts.filter(c => c.id !== id)
        });
    }

    @Action(UpdateContact) Update({ getState, patchState }: StateContext<ContactoStateModel>, { payload, id }: UpdateContact) {
        const updated = getState().contacts.map(contact =>
            contact.id === id ? { ...payload } : contact
        );

        patchState({
            past: [...getState().contacts],
            contacts: updated
        });
    }

    @Action(retrocederContact) Retroceso({ getState, patchState }: StateContext<ContactoStateModel>, action: retrocederContact) {
        if (getState().past.length === 0) return;

        patchState({
            past: [],
            contacts: [...getState().past]
        });

    }
}