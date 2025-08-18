export class CategoriaDTO {
    constructor(
        partial?: Partial<CategoriaDTO>
    ) {
        Object.assign(this, partial);
    }

    id?: number;
    name?: string;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;

}