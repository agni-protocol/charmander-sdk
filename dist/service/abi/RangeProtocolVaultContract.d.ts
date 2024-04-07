import { BaseAbi } from "./BaseAbi";
import type { ConnectInfo } from "../../ConnectInfo";
import { ContractCall } from "../../mulcall";
export declare class RangeProtocolVaultContract extends BaseAbi {
    constructor(connectInfo: ConnectInfo, address: string);
    multicall_token0(): ContractCall<string>;
    multicall_token1(): ContractCall<string>;
    multicall_balanceOf(account: string): ContractCall<string>;
    multicall_getUnderlyingBalances(): ContractCall<[string, string]>;
    multicall_totalSupply(): ContractCall<string>;
}
