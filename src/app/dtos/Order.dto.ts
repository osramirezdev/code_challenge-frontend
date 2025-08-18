import { OrderStatusEnum } from "../enums";
import { CustomerDTO } from "./Customer.dto";
import { OrderDetailDTO } from "./OrderDetail.dto";

export class OrderDTO {
    constructor(
        partial?: Partial<OrderDTO>
    ) {
        Object.assign(this, partial);
    }

    id?: number;
    customer?: CustomerDTO;
    status?: OrderStatusEnum;
    totalAmount?: number;
    orderDate?: string;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;

    details?: OrderDetailDTO[];

}