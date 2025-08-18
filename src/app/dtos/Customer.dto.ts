export class CustomerDTO {
    constructor(
        partial?: Partial<CustomerDTO>
    ) {
        Object.assign(this, partial);
    }

    id?: number;
    name?: string;
    code?: number;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;

}