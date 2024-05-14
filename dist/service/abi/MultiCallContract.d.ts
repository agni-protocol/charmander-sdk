import type { ConnectInfo } from '../../ConnectInfo';
import type { ContractCall } from '../../mulcall';
import { BaseAbi } from './BaseAbi';
export type ShapeWithLabel = Record<string, ContractCall<any> | string>;
export type ContractCallResult<T> = T extends ContractCall<infer U> ? U : never;
export type CallObjResult<T extends ShapeWithLabel[]> = {
    [K in keyof T]: {
        [P in keyof T[K]]: T[K][P] extends ContractCall<any> ? ContractCallResult<T[K][P]> : T[K][P];
    };
};
export declare class MultiCallContract extends BaseAbi {
    constructor(connectInfo: ConnectInfo);
    singleCall<T = any>(shapeWithLabel: ShapeWithLabel): Promise<T>;
    call<T = any[]>(...shapeWithLabels: ShapeWithLabel[]): Promise<T>;
    callObj<T extends ShapeWithLabel[]>(...shapeWithLabels: T): Promise<CallObjResult<T>>;
    multicallExecute<T>(calls: ContractCall<T>[]): Promise<T[]>;
}
