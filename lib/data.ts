import type { Project } from "@/components/project-card";

export const projects: Project[] = [
  {slug:"defi-lending-lab",name:"DeFi Lending Lab",type:"DeFi / Smart contracts",description:"A learning-focused lending protocol concept exploring collateral deposits, borrowing flows, health factors and liquidation mechanics.",stack:["Solidity","Foundry","Next.js","Wagmi"],status:"Concept build",number:"01"},
  {slug:"dao-governance-hub",name:"DAO Governance Hub",type:"DAO / dApp",description:"A governance dashboard concept for proposal creation, community voting, vote tracking and transparent on-chain decision-making.",stack:["Solidity","TypeScript","Viem","Tailwind"],status:"Portfolio project",number:"02"},
  {slug:"token-studio",name:"Token Studio",type:"Token engineering",description:"A simple token launch experience demonstrating ERC-20 configuration, wallet connection, transaction feedback and contract interaction.",stack:["OpenZeppelin","Solidity","React","Base"],status:"Portfolio project",number:"03"},
  {slug:"chain-insights",name:"Chain Insights",type:"Blockchain data",description:"A dashboard concept for presenting wallet activity, token balances and protocol metrics in a clear, approachable interface.",stack:["Next.js","TypeScript","APIs","Charts"],status:"In development",number:"04"},
  {slug:"nft-launchpad",name:"NFT Launchpad",type:"NFT / Web3 UX",description:"An NFT minting interface concept focused on wallet connection, collection details, mint states and user-friendly transaction flows.",stack:["Solidity","IPFS","Wagmi","Next.js"],status:"Concept build",number:"05"},
  {slug:"web3-payments",name:"Web3 Payments",type:"Payments / dApp",description:"A crypto payment gateway concept that explores payment requests, transaction confirmation states and merchant-facing activity.",stack:["Solidity","Viem","Next.js","EVM"],status:"Planned build",number:"06"}
];

export const services = [
  {name:"Web3 Frontend & Wallet Integration",price:"From $100",description:"Connect a polished Next.js interface to EVM wallets, display account state and handle transaction feedback.",items:["Wallet connection UI","Network and account states","Transaction status UX"]},
  {name:"Smart Contract Development",price:"From $250",description:"Scoped, testnet-first contract work for straightforward token and application use cases.",items:["Basic ERC-20 implementation","OpenZeppelin-based patterns","Unit tests and deployment notes"]},
  {name:"Web3 Dashboard & API Integration",price:"From $150",description:"Readable dashboards that bring on-chain data and API information into one useful interface.",items:["Wallet and token views","API integration","Responsive dashboard UI"]},
  {name:"dApp MVP Development",price:"From $500",description:"A clearly scoped proof-of-concept or MVP combining a Web3 frontend with appropriate contract interactions.",items:["Feature and scope definition","Frontend and contract integration","Testnet demo and handover"]},
];
export const skills = [
  {name:"Smart contracts",tools:"Solidity · OpenZeppelin · Foundry / Hardhat",level:"Core focus"},
  {name:"Frontend engineering",tools:"TypeScript · React · Next.js · Tailwind CSS",level:"Core focus"},
  {name:"Web3 integration",tools:"Wagmi · Viem · Ethers · WalletConnect",level:"Building depth"},
  {name:"EVM ecosystem",tools:"Ethereum · Base · Polygon · Arbitrum",level:"Learning & building"},
  {name:"Storage & data",tools:"IPFS · Pinata · APIs · The Graph",level:"Exploring"},
  {name:"Quality & delivery",tools:"Git · GitHub · Testing · Documentation",level:"Practising"},
];