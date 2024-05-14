"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThirdPartyLiquidityV3Api = void 0;
const tool_1 = require("../tool");
const BaseApi_1 = require("./BaseApi");
const bignumber_js_1 = __importDefault(require("bignumber.js"));
const TeaVaultV3PairContract_1 = require("../abi/TeaVaultV3PairContract");
const RangeProtocolVaultContract_1 = require("../abi/RangeProtocolVaultContract");
let ThirdPartyLiquidityV3Api = class ThirdPartyLiquidityV3Api {
    async teaVault() {
        try {
            const [vaultsResult, permissionlesResult] = await Promise.all([
                BaseApi_1.BASE_API.request(`https://vault-content-api.teahouse.finance/vaults`, 'get', {}),
                BaseApi_1.BASE_API.request(`https://vault-api.teahouse.finance/vaults/type/permissionless`, 'get', {}),
                // BASE_API.request<TeaHouseVaultResult>(`http:////hk.20240231.xyz/v.json`, 'get', {}),
                // BASE_API.request<TeaHousePermissionlesResult>(`http:////hk.20240231.xyz/permissionless.json`, 'get', {}),
            ]);
            const result = vaultsResult.vaults.filter(it => it.isActive)
                .filter(it => it.isDeFi)
                .filter(it => it.chain === "mantle")
                .filter(it => it.protocol === "agni")
                .map(it => {
                const find = permissionlesResult.vaults.find(it2 => (0, tool_1.eqAddress)(it.share.address, it2.address) && it2.network === "mantle");
                let apy = 0;
                if (find) {
                    //USDC > other RWAs (USDT, DAI….) > ETH derivatives > BTC derivatives > other tokens
                    const apyTokens = ["USDC", "USDT", "DAI", "ETH", "BTC"];
                    for (const apyToken of apyTokens) {
                        if (it.asset0.symbol === apyToken) {
                            apy = new bignumber_js_1.default(find.latestInfo.token0.shareTokenApr).div(10000).toNumber();
                            break;
                        }
                        if (it.asset1.symbol === apyToken) {
                            apy = new bignumber_js_1.default(find.latestInfo.token1.shareTokenApr).div(10000).toNumber();
                            break;
                        }
                    }
                    if (apy === 0) {
                        apy = bignumber_js_1.default.max(find.latestInfo.token0.shareTokenApr, find.latestInfo.token1.shareTokenApr).div(10000).toNumber();
                    }
                }
                return {
                    vault: it.share.address,
                    pool: it.poolAddress,
                    token0: it.asset0.address,
                    token1: it.asset1.address,
                    apy: apy,
                    type: 'TeaHouse',
                    url: `https://vault.teahouse.finance/mantle/${it.share.address}`
                };
            });
            return result;
        }
        catch (e) {
            tool_1.Trace.error('teaVault error', e);
            return [];
        }
    }
    async rangeVault() {
        try {
            const [rangeResult] = await Promise.all([
                BaseApi_1.BASE_API.request(`https://rangeprotocol-public.s3.ap-southeast-1.amazonaws.com/data/RangeAPY.json`, 'get', {}),
            ]);
            const res = rangeResult.data.filter(it => it.amm === 'agni')
                .map(it => {
                return {
                    vault: it.vault,
                    pool: it.pool,
                    apy: it.fee_apy,
                    type: 'Range',
                    url: `https://app.rangeprotocol.com/spot/mantle/agni/${it.vault}`
                };
            })
                .reduce((acc, cur) => {
                if (acc.find(it => it.pool === cur.pool)) {
                    return acc;
                }
                else {
                    return [...acc, cur];
                }
            }, []);
            return res;
        }
        catch (e) {
            tool_1.Trace.error('rangeVault error', e);
            return [];
        }
    }
    async vaults() {
        const [teaVaults, rangeVaults] = await Promise.all([
            this.teaVault(),
            this.rangeVault(),
        ]);
        const vaults = [...teaVaults, ...rangeVaults];
        return vaults;
    }
    async liquidity(account) {
        const vaults = await this.vaults();
        const connectInfo = BaseApi_1.BASE_API.connectInfo();
        const vaultsResult = await connectInfo.multiCall().callObj(...vaults.map(it => {
            if (it.type === 'TeaHouse') {
                const contract = connectInfo.create(TeaVaultV3PairContract_1.TeaVaultV3PairContract, it.vault);
                return {
                    balanceOf: contract.multicall_balanceOf(account),
                    estimatedValueInToken0: contract.multicall_estimatedValueInToken0(),
                    estimatedValueInToken1: contract.multicall_estimatedValueInToken1(),
                    token0Address: contract.multicall_assetToken0(),
                    token1Address: contract.multicall_assetToken1(),
                    totalSupply: contract.multicall_totalSupply(),
                    type: it.type
                };
            }
            else if (it.type === 'Range') {
                const contract = connectInfo.create(RangeProtocolVaultContract_1.RangeProtocolVaultContract, it.vault);
                return {
                    balanceOf: contract.multicall_balanceOf(account),
                    totalSupply: contract.multicall_totalSupply(),
                    token0Address: contract.multicall_token0(),
                    token1Address: contract.multicall_token1(),
                    underlyingBalances: contract.multicall_getUnderlyingBalances(),
                    type: it.type
                };
            }
            else {
                throw new Error('unknown type');
            }
        }));
        const vaultsLP = vaultsResult.map((it, index) => {
            const vault = vaults[index];
            if (new bignumber_js_1.default(it.totalSupply).isZero() || new bignumber_js_1.default(it.balanceOf).isZero()) {
                return undefined;
            }
            // (shares * amount0Current) / _totalSupply
            if (it.type === 'TeaHouse') {
                return {
                    vault: vault.vault,
                    type: it.type,
                    pool: vault.pool,
                    url: vault.url,
                    token0Address: it.token0Address,
                    token1Address: it.token1Address,
                    amount0: new bignumber_js_1.default(it.balanceOf).multipliedBy(new bignumber_js_1.default(it.estimatedValueInToken0)).dividedBy(new bignumber_js_1.default(it.totalSupply)).toFixed(0),
                    amount1: new bignumber_js_1.default(it.balanceOf).multipliedBy(new bignumber_js_1.default(it.estimatedValueInToken1)).dividedBy(new bignumber_js_1.default(it.totalSupply)).toFixed(0),
                };
            }
            else if (it.type === 'Range') {
                return {
                    vault: vault.vault,
                    type: it.type,
                    url: vault.url,
                    pool: vault.pool,
                    token0Address: it.token0Address,
                    token1Address: it.token1Address,
                    amount0: new bignumber_js_1.default(it.balanceOf).multipliedBy(new bignumber_js_1.default(it.underlyingBalances[0])).dividedBy(new bignumber_js_1.default(it.totalSupply)).toFixed(0),
                    amount1: new bignumber_js_1.default(it.balanceOf).multipliedBy(new bignumber_js_1.default(it.underlyingBalances[1])).dividedBy(new bignumber_js_1.default(it.totalSupply)).toFixed(0),
                };
            }
            else {
                throw new Error('unknown type');
            }
        }).filter(it => it !== undefined);
        const pools = await BaseApi_1.BASE_API.address().getApi().poolV3Api().getPoolsByAddress(vaultsLP.map(it => it.pool));
        const result = vaultsLP.map(it => {
            const pool = pools.find(it2 => (0, tool_1.eqAddress)(it2.address, it.pool));
            if (pool === undefined) {
                return undefined;
            }
            const token0 = (0, tool_1.eqAddress)(pool.token0.address, it.token0Address) ? pool.token0 : pool.token1;
            const token1 = (0, tool_1.eqAddress)(pool.token1.address, it.token1Address) ? pool.token1 : pool.token0;
            return {
                url: it.url,
                vault: it.vault,
                type: it.type,
                pool: it.pool,
                amount0: new bignumber_js_1.default(it.amount0).div(10 ** token0.decimals).toFixed(),
                amount1: new bignumber_js_1.default(it.amount1).div(10 ** token1.decimals).toFixed(),
                poolData: pool,
            };
        }).filter(it => it !== undefined);
        return result;
    }
};
exports.ThirdPartyLiquidityV3Api = ThirdPartyLiquidityV3Api;
exports.ThirdPartyLiquidityV3Api = ThirdPartyLiquidityV3Api = __decorate([
    (0, tool_1.CacheKey)('ThirdPartyLiquidityV3Api')
], ThirdPartyLiquidityV3Api);
