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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeaVaultV3PairContract = void 0;
const tool_1 = require("../tool");
const BaseAbi_1 = require("./BaseAbi");
const abi_1 = require("../../abi");
let TeaVaultV3PairContract = class TeaVaultV3PairContract extends BaseAbi_1.BaseAbi {
    constructor(connectInfo, address) {
        super(connectInfo, address, abi_1.TeaVaultV3Pair);
    }
    multicall_estimatedValueInToken0() {
        return this.mulContract.estimatedValueInToken0();
    }
    multicall_estimatedValueInToken1() {
        return this.mulContract.estimatedValueInToken1();
    }
    multicall_balanceOf(account) {
        return this.mulContract.balanceOf(account);
    }
    multicall_assetToken0() {
        return this.mulContract.assetToken0();
    }
    multicall_assetToken1() {
        return this.mulContract.assetToken1();
    }
    multicall_totalSupply() {
        return this.mulContract.totalSupply();
    }
};
exports.TeaVaultV3PairContract = TeaVaultV3PairContract;
exports.TeaVaultV3PairContract = TeaVaultV3PairContract = __decorate([
    (0, tool_1.CacheKey)('TeaVaultV3PairContract'),
    __metadata("design:paramtypes", [Function, String])
], TeaVaultV3PairContract);
