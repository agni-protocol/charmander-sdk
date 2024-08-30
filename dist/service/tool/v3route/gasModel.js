"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGasModel = void 0;
const sum_1 = __importDefault(require("lodash/sum"));
const sdk_1 = require("../sdk");
const Constant_1 = require("../../../Constant");
const constants_1 = require("./constants");
const pool_1 = require("./utils/pool");
async function createGasModel({ gasPriceWei, quoteCurrency, }) {
    const currentAddressInfo = (0, Constant_1.getCurrentAddressInfo)();
    const nativeWrappedToken = currentAddressInfo.getApi().tokenMangerApi().WNATIVE();
    const { chainId } = quoteCurrency;
    const gasPrice = BigInt(gasPriceWei);
    // const tokenPrice = await currentAddressInfo.api.tokenMangerApi().tokenPrice(quoteCurrency, nativeWrappedToken)
    const estimateGasCost = (pools, initializedTickCrossedList) => {
        const totalInitializedTicksCrossed = BigInt(Math.max(1, (0, sum_1.default)(initializedTickCrossedList)));
        /**
         * Since we must make a separate call to multicall for each v3 and v2 section, we will have to
         * add the BASE_SWAP_COST to each section.
         */
        const poolTypeSet = new Set();
        let baseGasUse = 0n;
        for (const pool of pools) {
            const { type } = pool;
            if ((0, pool_1.isV2Pool)(pool)) {
                if (!poolTypeSet.has(type)) {
                    baseGasUse += constants_1.BASE_SWAP_COST_V2;
                    poolTypeSet.add(type);
                    continue;
                }
                baseGasUse += constants_1.COST_PER_EXTRA_HOP_V2;
                continue;
            }
            if ((0, pool_1.isV3Pool)(pool)) {
                if (!poolTypeSet.has(type)) {
                    baseGasUse += (0, constants_1.BASE_SWAP_COST_V3)(chainId);
                    poolTypeSet.add(type);
                }
                baseGasUse += (0, constants_1.COST_PER_HOP_V3)(chainId);
                continue;
            }
        }
        const tickGasUse = (0, constants_1.COST_PER_INIT_TICK)(chainId) * totalInitializedTicksCrossed;
        const uninitializedTickGasUse = constants_1.COST_PER_UNINIT_TICK * 0n;
        baseGasUse = baseGasUse + tickGasUse + uninitializedTickGasUse;
        const baseGasCostWei = gasPrice * baseGasUse;
        const totalGasCostNativeCurrency = sdk_1.CurrencyAmount.fromRawAmount(nativeWrappedToken, baseGasCostWei);
        const isQuoteNative = nativeWrappedToken.equals(quoteCurrency.wrapped);
        let gasCostInToken = sdk_1.CurrencyAmount.fromRawAmount(quoteCurrency.wrapped, 0);
        const gasCostInUSD = sdk_1.CurrencyAmount.fromRawAmount(nativeWrappedToken.wrapped, 0);
        // const quoteCurrencyPrice = tokenPrice[0]
        // const nativeWrappedTokenPrice = tokenPrice[1]
        try {
            if (isQuoteNative)
                gasCostInToken = totalGasCostNativeCurrency;
            /*if (!isQuoteNative) {
              const price = new Price(
                nativeWrappedToken,
                quoteCurrency,
                new BigNumber(1).multipliedBy(10 ** nativeWrappedToken.decimals).toFixed(0, BigNumber.ROUND_DOWN),
                new BigNumber(quoteCurrencyPrice.priceMNT).multipliedBy(10 ** quoteCurrency.decimals).toFixed(0, BigNumber.ROUND_DOWN),
              )
              gasCostInToken = price.quote(totalGasCostNativeCurrency)
            }
      
            if (nativeWrappedTokenPrice) {
              const nativeTokenUsdPrice = new Price(
                nativeWrappedToken,
                USDTToken,
                new BigNumber(1).multipliedBy(10 ** nativeWrappedToken.decimals).toFixed(0, BigNumber.ROUND_DOWN),
                new BigNumber(quoteCurrencyPrice.priceUSD).multipliedBy(10 ** USDTToken.decimals).toFixed(0, BigNumber.ROUND_DOWN),
              )
              gasCostInUSD = nativeTokenUsdPrice.quote(totalGasCostNativeCurrency)
            }*/
        }
        catch (e) {
            // console.warn('Cannot estimate gas cost', e)
        }
        return {
            gasEstimate: baseGasUse,
            gasCostInToken,
            gasCostInUSD,
        };
    };
    return {
        estimateGasCost,
    };
}
exports.createGasModel = createGasModel;
