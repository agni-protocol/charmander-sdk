import { Pool } from "../tool/sdk/v3";
export type TeaHouseVaultResult = {
    vaults: Array<{
        ENS: string;
        URLs: {
            asset0Icon?: string;
            asset1Icon?: string;
            shareIcon?: string;
            conceptImage?: string;
            managerAvatar?: string;
        };
        asset0: {
            address: string;
            decimals?: number;
            icon?: string;
            symbol?: string;
            type?: string;
        };
        asset1: {
            address: string;
            decimals?: number;
            icon?: string;
            symbol?: string;
            type?: string;
        };
        assets: Array<{
            address: string;
            decimals: number;
            icon: string;
            symbol: string;
            type: string;
        }>;
        chain: string;
        chainId: string;
        defaultSlippage?: string;
        details: string;
        feeTier?: string;
        isActive: boolean;
        isAsset0Main?: boolean;
        isDeFi: boolean;
        links: {
            details: string;
            fee: string;
        };
        lpStrategyGraph?: string;
        mainAssetIndex: number;
        marqueeLink: string;
        marqueeWording: string;
        name: string;
        nodeType: string;
        poolAddress?: string;
        positionGraph?: string;
        positionWording?: string;
        promotionInfo: {
            priority?: number;
            subtitle?: string;
            title?: string;
        };
        protocol?: string;
        rewardTokens?: Array<{
            address: string;
            chain: string;
            decimals: number;
            rewardBook: {
                address: string;
                endTime: string;
                startTime: string;
                totalReward: string;
            };
            symbol: string;
            type: string;
        }>;
        riskLevel: string;
        share: {
            address: string;
            decimals: number;
            icon: string;
            symbol: string;
        };
        strategyType: string;
        tags: Array<any>;
        type: string;
        version: string;
        aprChartUrl?: string;
        compositionGraph?: string;
        compositionWording?: string;
        conceptImage?: string;
        conceptWording?: string;
        historicalDataUrl?: string;
        holderOnly?: boolean;
        manager?: {
            description: string;
            name: string;
        };
        marketTrend?: Array<string>;
        pieChartUrl?: string;
        processingHours?: number;
        risks?: Array<{
            content: string;
            title: string;
        }>;
        subtitle?: string;
        teaVaultAddress?: string;
    }>;
};
export type TeaHousePermissionlesResult = {
    vaults: Array<{
        address: string;
        network: string;
        latestInfo: {
            token0: {
                tvl: string;
                feeApr: number;
                feeEarned: string;
                shareTokenApr: number;
                shareTokenPrice: string;
            };
            token1: {
                tvl: string;
                feeApr: number;
                feeEarned: string;
                shareTokenApr: number;
                shareTokenPrice: string;
            };
        };
    }>;
};
export type RangeResult = {
    data: Array<{
        rewards_apy?: number;
        reward_token_address?: string;
        vault: string;
        pool: string;
        name: string;
        current_notional: number;
        initial_notional?: number;
        initial_token0?: number;
        initial_token1?: number;
        curr_token0: number;
        curr_token1: number;
        token0_price: number;
        token1_price: number;
        token0_address: string;
        token1_address: string;
        manager: string;
        strategy: string;
        category: Array<string>;
        chain_id: number;
        amm: string;
        fee: number;
        merkle_apy?: number;
        fee_apy: number;
        asset_yield: number;
        last_updated: string;
        reward_token?: string;
    }>;
};
export declare class ThirdPartyLiquidityV3Api {
    teaVault(): Promise<Array<{
        vault: string;
        pool: string;
        type: string;
        apy: number;
        url: string;
    }>>;
    rangeVault(): Promise<Array<{
        vault: string;
        pool: string;
        type: string;
        apy: number;
        url: string;
    }>>;
    vaults(): Promise<Array<{
        vault: string;
        pool: string;
        type: string;
        url: string;
        apy: number;
    }>>;
    liquidity(account: string): Promise<{
        url: string;
        vault: string;
        type: string;
        pool: string;
        amount0: string;
        amount1: string;
        poolData: Pool;
    }[]>;
}
