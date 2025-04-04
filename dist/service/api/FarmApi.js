"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FarmApi = void 0;
const BaseApi_1 = require("./BaseApi");
const FarmGql_1 = require("./gql/FarmGql");
const lodash_1 = require("lodash");
const bignumber_js_1 = __importDefault(require("bignumber.js"));
const tool_1 = require("../tool");
const v3_1 = require("../tool/sdk/v3");
let FarmApi = class FarmApi {
    constructor() {
        this.baseApi = BaseApi_1.BASE_API;
    }
    async queryTvl() {
        let skip = 0;
        const size = 1000;
        const datas = {};
        const pool = new Set();
        // eslint-disable-next-line no-constant-condition
        while (true) {
            const farmUserUserPositionsType = await this.baseApi.masterchefGraph((0, FarmGql_1.FarmUserUserPositionsGQL)(skip, size), {});
            if (farmUserUserPositionsType.userPositions.length === 0)
                break;
            farmUserUserPositionsType.userPositions.forEach(it => {
                datas[it.id] = it;
                pool.add(it.pool.v3Pool);
            });
            if (farmUserUserPositionsType.userPositions.length < size)
                break;
            skip += size;
        }
        const poolV3Api = this.baseApi.address().getApi().poolV3Api();
        const pools = (await poolV3Api.getPoolsByAddress(Array.from(pool))).filter(it => it !== undefined);
        const dataGroupBy = (0, lodash_1.groupBy)(datas, 'pool.v3Pool');
        const tvlData = [];
        for (const pool of pools) {
            const positions = dataGroupBy[pool.address.toLowerCase()].map(it => {
                let state = '';
                if (new bignumber_js_1.default(it.liquidity).comparedTo('0') > 0) {
                    if (pool.tickCurrent < Number.parseInt(it.tickLower) || pool.tickCurrent >= Number.parseInt(it.tickUpper))
                        state = 'inactive';
                    else
                        state = 'active';
                }
                else {
                    state = 'close';
                }
                const positionDetail = new v3_1.Position({
                    pool,
                    liquidity: it.liquidity,
                    tickLower: Number.parseInt(it.tickLower),
                    tickUpper: Number.parseInt(it.tickUpper),
                });
                const amount0 = positionDetail.amount0.toFixed();
                const amount1 = positionDetail.amount1.toFixed();
                return {
                    token0: amount0.toString(), token1: amount1.toString(), id: it.id, state
                };
            });
            const reduce = positions
                .filter(it => it.state === 'active')
                .reduce((a, b) => {
                const obj = {
                    token0: new bignumber_js_1.default(a.token0).plus(b.token0).toFixed(),
                    token1: new bignumber_js_1.default(a.token1).plus(b.token1).toFixed()
                };
                return obj;
            }, { token0: "0", token1: "0" });
            tvlData.push({
                token0: reduce.token0,
                token1: reduce.token1,
                pool: {
                    address: pool.address
                },
                userPositions: positions
            });
        }
        return tvlData;
    }
};
exports.FarmApi = FarmApi;
exports.FarmApi = FarmApi = __decorate([
    (0, tool_1.CacheKey)('FarmApi'),
    __metadata("design:paramtypes", [])
], FarmApi);
