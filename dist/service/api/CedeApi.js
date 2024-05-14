"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cedeApi = exports.CedeApi = void 0;
const tool_1 = require("../tool");
const providers_1 = require("@cedelabs/providers");
let CedeApi = class CedeApi {
    url() {
        return 'https://chromewebstore.google.com/detail/cedestore/dcfphbfmjohnlcpelbhfbjolhmmlcbhd';
    }
    async checkInstall() {
        const provider = await this.provider();
        if (!provider) {
            return false;
        }
        return true;
    }
    async connect() {
        const provider = await this.provider();
        await provider.request({ method: "connect" });
        return provider;
    }
    async getExchanges() {
        const provider = await this.connect();
        return (await provider.request({ method: "supportedExchanges" })).map(it => {
            return {
                name: it.name,
                id: it.id,
                logo: it.logo
            };
        });
    }
    async getTokens(exchangeId) {
        const provider = await this.connect();
        const account = await this.getAccount(exchangeId);
        if (!account) {
            return [];
        }
        const prices = await this.getPrice();
        const tokens = [];
        const tokenBalances = await provider.request({
            method: "withdrawableTokens", params: {
                accountId: account,
                network: undefined
            }
        });
        for (const symbol in tokenBalances) {
            tokens.push({
                price: prices[symbol],
                id: symbol,
                name: symbol,
                logo: `https://cdn.cedelabs.io/token/${symbol.toLowerCase()}.svg`,
                balance: tokenBalances[symbol].freeBalance
            });
        }
        return tokens;
    }
    async getAccount(exchangeId) {
        const provider = await this.connect();
        const accounts = (await provider.request({ method: "vaults" }))
            .flatMap(it => it.accounts)
            .filter(it => it.exchangeId === exchangeId)
            .map(it => {
            return it;
        });
        if (accounts.length === 0) {
            return undefined;
        }
        return accounts[0].id;
    }
    async getChains(exchangeId, token) {
        const provider = await this.connect();
        const account = await this.getAccount(exchangeId);
        if (!account) {
            return [];
        }
        const chains = [];
        const networks = await provider.request({
            method: "getNetworks", params: {
                accountId: account,
                tokenSymbol: token,
                opts: {
                    toWithdraw: true
                }
            }
        });
        for (const network of networks) {
            chains.push({
                id: network.network,
                chainId: network.chainId,
                name: network.name,
                logo: `https://cdn.cedelabs.io/network/${network.network.toLowerCase()}.png`
            });
        }
        return chains;
    }
    async getPrice() {
        const provider = await this.connect();
        return await provider.request({ method: "getPrices" });
    }
    async provider() {
        return await (0, providers_1.detectCedeProvider)();
    }
    async withdraw(exchangeId, token, chain, amount, address) {
        const provider = await this.connect();
        const account = await this.getAccount(exchangeId);
        if (!account) {
            throw new Error("No account found");
        }
        await provider.request({
            method: "withdrawToDefi",
            params: {
                accountId: account,
                tokenSymbol: token,
                network: chain,
                amount: amount,
                address: address,
            },
        });
    }
};
exports.CedeApi = CedeApi;
exports.CedeApi = CedeApi = __decorate([
    (0, tool_1.CacheKey)('CedeApi')
], CedeApi);
exports.cedeApi = new CedeApi();
