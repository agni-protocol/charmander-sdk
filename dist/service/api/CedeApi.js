// import {CacheKey} from "../tool";
// import {detectCedeProvider} from "@cedelabs/providers";
//
//
// @CacheKey('CedeApi')
// export class CedeApi {
//
//   url() {
//     return 'https://cede.store'
//   }
//
//   async checkInstall() {
//     const provider = await this.provider()
//     if (!provider) {
//       return false
//     }
//     return true
//   }
//
//   async connect() {
//     const provider = await this.provider()
//     await provider.request({method: "connect"})
//     return provider
//   }
//
//   async getExchanges(): Promise<{
//     name: string,
//     id: string,
//     logo: string,
//   }[]> {
//     const provider = await this.connect()
//     return (await provider.request({method: "supportedExchanges"})).map(it => {
//       return {
//         name: it.name,
//         id: it.id,
//         logo: it.logo
//       }
//     })
//   }
//
//   async getTokens(exchangeId: string): Promise<{ id:string,name: string, logo: string, balance: string, price: string }[]> {
//     const provider = await this.connect()
//     const account = await this.getAccount(exchangeId);
//     if (!account) {
//       return []
//     }
//     const prices = await this.getPrice()
//     const tokens = []
//     const tokenBalances = await provider.request({
//       method: "withdrawableTokens", params: {
//         accountId: account,
//         network: undefined
//       }
//     });
//     for (const symbol in tokenBalances) {
//       tokens.push({
//         price: prices[symbol],
//         id:symbol,
//         name: symbol,
//         logo: `https://cdn.cedelabs.io/token/${symbol.toLowerCase()}.svg`,
//         balance: tokenBalances[symbol].freeBalance
//       })
//     }
//     return tokens
//   }
//
//
//   async getAccount(exchangeId: string) {
//     const provider = await this.connect()
//     const accounts = (await provider.request({method: "vaults"}))
//       .flatMap(it => it.accounts)
//       .filter(it => it.exchangeId === exchangeId)
//       .map(it => {
//         return it
//       })
//     if (accounts.length === 0) {
//       return undefined
//     }
//     return accounts[0].id;
//   }
//
//   async getChains(
//     exchangeId: string,
//     token: string,
//   ): Promise<{
//     name: string,
//     id: string,
//     chainId: number,
//     logo: string
//   }[]> {
//     const provider = await this.connect()
//     const account = await this.getAccount(exchangeId);
//     if (!account) {
//       return []
//     }
//
//     const chains = []
//     const networks = await provider.request({
//       method: "getNetworks", params: {
//         accountId: account,
//         tokenSymbol: token,
//         opts: {
//           toWithdraw: true
//         }
//       }
//     });
//     for (const network of networks) {
//       chains.push({
//         id: network.network,
//         chainId: network.chainId,
//         name: network.name,
//         logo: `https://cdn.cedelabs.io/network/${network.network.toLowerCase()}.png`
//       })
//     }
//     return chains
//   }
//
//   async getPrice() {
//     const provider = await this.connect()
//     return await provider.request({method: "getPrices"})
//   }
//
//   async provider() {
//     return await detectCedeProvider();
//   }
//
//
//   async withdraw(
//     exchangeId: string,
//     token: string,
//     chain: string,
//     amount: string,
//     address: string,
//   ): Promise<void> {
//     const provider = await this.connect()
//     const account = await this.getAccount(exchangeId);
//     if (!account) {
//       throw new Error("No account found")
//     }
//     await provider.request({
//       method: "withdrawToDefi",
//       params: {
//         accountId: account,
//         tokenSymbol: token,
//         network: chain,
//         amount: amount,
//         address: address,
//       },
//     });
//   }
//
// }
//
// export const cedeApi = new CedeApi()
