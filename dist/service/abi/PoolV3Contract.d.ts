import type { ConnectInfo } from '../../ConnectInfo';
import { BaseAbi } from './BaseAbi';
import { ContractCall } from "../../mulcall";
export declare class PoolV3Contract extends BaseAbi {
    constructor(connectInfo: ConnectInfo, poolAddress: string);
    multicall_token0(): ContractCall<string>;
    multicall_token1(): ContractCall<string>;
    multicall_fee(): ContractCall<string>;
    multicall_slot0(): ContractCall<{
        sqrtPriceX96: string;
        tick: string;
        observationIndex: string;
        observationCardinality: string;
        observationCardinalityNext: string;
        feeProtocol: string;
        unlocked: boolean;
    }>;
    multicall_liquidity(): ContractCall<string>;
    multicall_protocolFees(): ContractCall<{
        token0: string;
        token1: string;
    }>;
}
