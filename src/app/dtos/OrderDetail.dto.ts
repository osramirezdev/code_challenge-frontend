import { OrderDTO } from "./Order.dto";
import { ProductoDTO } from "./Producto.dto";

export class OrderDetailDTO {
    constructor(
        partial?: Partial<OrderDetailDTO>
    ) {
        Object.assign(this, partial);
    }

    id?: number;
    order?: OrderDTO;
    product?: ProductoDTO;
    quantity?: number;
    unitPrice?: number;
    subTotal?: number;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;

}