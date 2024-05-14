export declare class CedeApi {
    url(): string;
    checkInstall(): Promise<boolean>;
    connect(): Promise<import("@cedelabs/providers").CedeProvider>;
    getExchanges(): Promise<{
        name: string;
        id: string;
        logo: string;
    }[]>;
    getTokens(exchangeId: string): Promise<{
        id: string;
        name: string;
        logo: string;
        balance: string;
        price: string;
    }[]>;
    getAccount(exchangeId: string): Promise<string>;
    getChains(exchangeId: string, token: string): Promise<{
        name: string;
        id: string;
        chainId: number;
        logo: string;
    }[]>;
    getPrice(): Promise<{
        [tokenSymbol: string]: number;
    }>;
    provider(): Promise<import("@cedelabs/providers").CedeProvider>;
    withdraw(exchangeId: string, token: string, chain: string, amount: string, address: string): Promise<void>;
}
export declare const cedeApi: CedeApi;
