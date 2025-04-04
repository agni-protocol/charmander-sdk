export declare const FarmUserUserPositionsGQL: (skip: number, size: number) => string;
export type FarmUserUserPositionsType = {
    userPositions: FarmUserPositionType[];
};
export type FarmUserPositionType = {
    id: string;
    pool: {
        id: string;
        v3Pool: string;
    };
    tickLower: string;
    tickUpper: string;
    liquidity: string;
};
