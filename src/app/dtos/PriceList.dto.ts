import { ProductoDTO } from "./Producto.dto";

export class PriceListDTO {
    constructor(
        partial?: Partial<PriceListDTO>
    ) {
        Object.assign(this, partial);
    }

    id?: number;
    name?: string;
    description?: string;
    product?: ProductoDTO;
    minPrice?: number;
    avgDiscount?: number;
    finalPrice?: number;
    stock?: number;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;

}