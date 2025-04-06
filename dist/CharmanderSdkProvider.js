"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CharmanderSdkProvider = void 0;
const WalletConnect_1 = require("./WalletConnect");
const HomeAddress_1 = require("./config/HomeAddress");
const Constant_1 = require("./Constant");
class CharmanderSdkProvider {
    static initConfig(ENV) {
        CharmanderSdkProvider.initConfigState = false;
        (0, HomeAddress_1.initAddress)(ENV);
        CharmanderSdkProvider.initConfigState = true;
        CharmanderSdkProvider.currentENV = ENV;
    }
    static checkInitConfig() {
        if (CharmanderSdkProvider.initConfigState) {
            return;
        }
        throw new Error('CharmanderSdkProvider not init');
    }
    /**
     * @name 获取API
     */
    static getApi() {
        CharmanderSdkProvider.checkInitConfig();
        return (0, Constant_1.getCurrentAddressInfo)().getApi();
    }
    /**
     * 获取配置
     */
    static getConfig() {
        CharmanderSdkProvider.checkInitConfig();
        return (0, Constant_1.getCurrentAddressInfo)();
    }
    /**
     * @name 获取当前钱包链接
     */
    static connect() {
        CharmanderSdkProvider.checkInitConfig();
        return WalletConnect_1.ConnectManager.getConnect();
    }
    static async disconnect() {
        CharmanderSdkProvider.checkInitConfig();
        await WalletConnect_1.ConnectManager.disConnect();
    }
    static checkConnect() {
        return WalletConnect_1.ConnectManager.checkConnect();
    }
    static userAddress() {
        if (WalletConnect_1.ConnectManager.checkConnect()) {
            return WalletConnect_1.ConnectManager.getConnect().account;
        }
        else {
            return undefined;
        }
    }
}
exports.CharmanderSdkProvider = CharmanderSdkProvider;
CharmanderSdkProvider.initConfigState = false;
CharmanderSdkProvider.currentENV = undefined;
