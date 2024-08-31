"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FarmUserUserPositionsGQL = void 0;
const graphql_request_1 = require("graphql-request");
const FarmUserUserPositionsGQL = (skip, size) => {
    return (0, graphql_request_1.gql) `
    query poolInfos {
      userPositions(where: {isStaked: true}, orderBy: id, orderDirection: asc first: ${size} skip: ${skip}) {
        id
        pool {
          id
          v3Pool
        }
        tickLower
        tickUpper
        liquidity
      }
    }
  `;
};
exports.FarmUserUserPositionsGQL = FarmUserUserPositionsGQL;
