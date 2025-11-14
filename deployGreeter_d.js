const { ethers } = require("ethers");
const { LacchainProvider, LacchainSigner } = require('@lacchain/gas-model-provider');
const contractAbi = require("../artifacts/contracts/Greeter.sol/Greeter.json");
require('dotenv').config();

async function main() {

  

  //MAINNET
  const yourRPCNode = process.env.RPC_URL;
  const nodeAddress = process.env.NODE_ADDRESS;

  //Contract Owner
  const privateKey = process.env.PRIVATE_KEY

  console.log("Starting deploy of contract: ", contractAbi.contractName);

  // current date and time + 5 miutes
  const now = new Date();
  const expiration_date = now.getTime() + (10 * 60 * 1000);

  const provider = new LacchainProvider(yourRPCNode);
  const signer = new LacchainSigner(
    privateKey,
    provider,
    nodeAddress,
    expiration_date
  );


  console.log(`Create Factory ${contractAbi.contractName}...`);

  const contractFactory = new ethers.ContractFactory(
    contractAbi.abi,
    contractAbi.bytecode,
    signer
  );

  console.log(`Deploying ${contractAbi.contractName}...`);

  const contract = await contractFactory.deploy({gasPrice: 20 });
  const receipt = await contract.deploymentTransaction()?.wait();

  console.log("Contract deployed!");
  console.log("Transaction hash:", receipt?.hash);
  const contractAddress = receipt?.contractAddress;
  console.log(`${contractAbi.contractName} Contract Address: `, contractAddress );

  deployedContract = new ethers.Contract(contractAddress, contractAbi.abi, provider);

  deployedContractOwner = await deployedContract.getOwner();

  console.log(`${contractAbi.contractName} Owner Address: `,deployedContractOwner)

  geetResponse  = await deployedContract.greetMe('Alice');

  console.log(`${contractAbi.contractName} greetMe('Alice'): `,geetResponse)
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});