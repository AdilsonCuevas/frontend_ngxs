import { IContacto } from '../../interfaces/Contacto';

export class AddContact {
    static readonly type = '[contacto] Add Contact';
    constructor(public payload: IContacto) { }
}

export class UpdateContact {
    static readonly type = '[Contacto] Update Contact';
    constructor(public payload: IContacto, public id: string) { }
}

export class DeleteContact {
    static readonly type = '[Contacto] Delete Contact';
    constructor(public id: string) { }
}

export class retrocederContact {
    static readonly type = '[Contacto] Retroceder Contact';
}