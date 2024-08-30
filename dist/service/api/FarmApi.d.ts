import { Pool } from "../tool/sdk/v3";
export interface FarmTvl {
    token0: string;
    token1: string;
    pool: Pool;
    userPositions: {
        token0: string;
        token1: string;
        id: string;
    }[];
}
export declare class FarmApi {
    private baseApi;
    constructor();
    queryTvl(): Promise<FarmTvl[]>;
}
