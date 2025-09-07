# Quadratic DAO Governance

Quadratic DAO Governance is a smart contract system for decentralized organizations, featuring quadratic voting and automated proposal execution using ERC20 governance tokens.

## Features

- **GovernanceToken**: ERC20 token for voting power in the DAO.
- **QuadraticGovernanceVoting**: DAO contract with quadratic voting, proposal creation, quorum enforcement, and ETH transfer execution.
- **Automated Deployment & Verification**: Uses Hardhat Ignition for streamlined deployment and contract verification.

## Prerequisites

- Node.js and npm
- Hardhat and Hardhat Ignition (`npm install --save-dev hardhat @nomicfoundation/hardhat-ignition`)
- Private key and network RPC configured in `hardhat.config.ts`

## Deployment & Verification

Contracts are deployed with hardcoded values for initial supply, treasury address, and quorum. Edit `ignition/modules/DeployGovernace.ts` to change these values.

### Deploying to Lisk Testnet

Run the following command:

```sh
npx hardhat ignition deploy ./ignition/modules/DeployGovernace.ts --network liskTestnet --verify
```

This will:

- Deploy `GovernanceToken` and `QuadraticGovernanceVoting` contracts
- Display deployed contract addresses
- Automatically verify contracts on Lisk Sepolia Blockscout

#### Example Output

```
Deployed Addresses

GovernanceModule#GovernanceToken - 0x318AB69A8dCf27a6F49e56E32B5a0c4FD302c23E
GovernanceModule#QuadraticGovernanceVoting - 0xc2ed2E050B092C20995f6F47dB357e25CDe0fDA4

Verified contracts:
- https://sepolia-blockscout.lisk.com/address/0x318AB69A8dCf27a6F49e56E32B5a0c4FD302c23E#code
- https://sepolia-blockscout.lisk.com/address/0xc2ed2E050B092C20995f6F47dB357e25CDe0fDA4#code
```

## Usage

1. Fund the `QuadraticGovernanceVoting` contract with ETH for proposals.
2. Chairperson creates proposals for ETH transfers.
3. Token holders vote using quadratic voting power.
4. Proposals meeting quorum can be executed to transfer ETH.

## Troubleshooting

- If you encounter parameter errors, ensure values are hardcoded in `DeployGovernace.ts`.
- For custom values, edit the deployment module directly.

## License

MIT

# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a Hardhat Ignition module that deploys that contract.

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat ignition deploy ./ignition/modules/DeployGovernace.ts
```
