import { buildModule } from '@nomicfoundation/hardhat-ignition/modules'

const GovernanceModule = buildModule('GovernanceModule', (m) => {
  const initialSupply = 100000;
  const treasury = "0x0ba50b9001b2eccd3869cc73c07031dca1e11412";
  const quorum = 3;

  // Deploy GovernanceToken first
  const governanceToken = m.contract('GovernanceToken', [initialSupply, treasury]);

  // Pass the deployed address of GovernanceToken to QuadraticGovernanceVoting
  const quadraticVoting = m.contract('QuadraticGovernanceVoting', [governanceToken, quorum]);

  return { governanceToken, quadraticVoting };
})

export default GovernanceModule
