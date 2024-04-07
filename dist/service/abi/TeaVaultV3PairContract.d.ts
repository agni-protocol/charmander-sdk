import { BaseAbi } from "./BaseAbi";
import type { ConnectInfo } from "../../ConnectInfo";
import { ContractCall } from "../../mulcall";
export declare class TeaVaultV3PairContract extends BaseAbi {
    constructor(connectInfo: ConnectInfo, address: string);
    multicall_estimatedValueInToken0(): ContractCall<string>;
    multicall_estimatedValueInToken1(): ContractCall<string>;
    multicall_balanceOf(account: string): ContractCall<string>;
    multicall_assetToken0(): ContractCall<string>;
    multicall_assetToken1(): ContractCall<string>;
    multicall_totalSupply(): ContractCall<string>;
}
