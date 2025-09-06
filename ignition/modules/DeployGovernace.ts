import { buildModule } from '@nomicfoundation/hardhat-ignition/modules'

const GovernanceModule = buildModule('GovernanceModule', (m) => {
  const initialSupply = m.getParameter('initialSupply')
  const treasury = m.getParameter('treasury')
  const quorum = m.getParameter('quorum')

  // Deploy GovernanceToken first
  const governanceToken = m.contract('GovernanceToken', [initialSupply, treasury])

  // Pass the deployed address of GovernanceToken to QuadraticGovernanceVoting
  const quadraticVoting = m.contract('QuadraticGovernanceVoting', [governanceToken, quorum])

  return { governanceToken, quadraticVoting }
})

export default GovernanceModule
