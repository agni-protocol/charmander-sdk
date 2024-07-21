import { AddressInfo, ApiProvider } from "./service";
import { ConnectInfo } from "./ConnectInfo";
export declare class CharmanderSdkProvider {
    private static initConfigState;
    static currentENV: 'test' | 'prod';
    static initConfig(ENV: 'test' | 'prod'): void;
    static checkInitConfig(): void;
    /**
     * @name 获取API
     */
    static getApi(): ApiProvider;
    /**
     * 获取配置
     */
    static getConfig(): AddressInfo;
    /**
     * @name 获取当前钱包链接
     */
    static connect(): ConnectInfo;
    static disconnect(): Promise<void>;
    static checkConnect(): boolean;
    static userAddress(): string | undefined;
}
