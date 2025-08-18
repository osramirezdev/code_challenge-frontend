import { CategoriaDTO } from "./Categoria.dto";

export class ProductoDTO {
    constructor(
        partial?: Partial<ProductoDTO>
    ) {
        Object.assign(this, partial);
    }

    id?: number;
    name?: string;
    description?: string;
    categoria?: CategoriaDTO;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;

}