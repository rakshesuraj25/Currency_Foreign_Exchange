export interface ResponseHandler<T> {
    onSuccess(response: T, requestType: string): void;
    onFail(respone: any, requestType: string): void;
    onUpdate(response: T, requestType: string): void;
}