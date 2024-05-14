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
exports.RangeProtocolVaultContract = void 0;
const tool_1 = require("../tool");
const BaseAbi_1 = require("./BaseAbi");
const abi_1 = require("../../abi");
let RangeProtocolVaultContract = class RangeProtocolVaultContract extends BaseAbi_1.BaseAbi {
    constructor(connectInfo, address) {
        super(connectInfo, address, abi_1.RangeProtocolVault);
    }
    multicall_token0() {
        return this.mulContract.token0();
    }
    multicall_token1() {
        return this.mulContract.token1();
    }
    multicall_balanceOf(account) {
        return this.mulContract.balanceOf(account);
    }
    multicall_getUnderlyingBalances() {
        return this.mulContract.getUnderlyingBalances();
    }
    multicall_totalSupply() {
        return this.mulContract.totalSupply();
    }
};
exports.RangeProtocolVaultContract = RangeProtocolVaultContract;
exports.RangeProtocolVaultContract = RangeProtocolVaultContract = __decorate([
    (0, tool_1.CacheKey)('RangeProtocolVaultContract'),
    __metadata("design:paramtypes", [Function, String])
], RangeProtocolVaultContract);
