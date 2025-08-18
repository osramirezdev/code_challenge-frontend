export interface ResponseDTO<T> {
    success: boolean;
    errorCode: string | null;
    message: string | null;
    httpStatus: string;
    dto: T;
}
