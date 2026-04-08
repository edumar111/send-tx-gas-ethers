const { ethers } = require("ethers");
const contractAbi = require("../artifacts/contracts/Greeter.sol/Greeter.json");
require('dotenv').config();

async function main() {

  const yourRPCNode = process.env.RPC_URL;

  const privateKey = process.env.PRIVATE_KEY;

  console.log("Starting deploy of contract:", contractAbi.contractName);



  const provider = new ethers.JsonRpcProvider(yourRPCNode);
  const signer = new ethers.Wallet(privateKey, provider);
  const deployerAddress = await signer.getAddress();

  console.log(`\nDeployer Address: ${deployerAddress}`);

  // --- 🔍 Mostrar transacciones pendientes ---
  const noncePending = await provider.getTransactionCount(deployerAddress, 'pending');
  const nonceLatest = await provider.getTransactionCount(deployerAddress, 'latest');
  console.log(`\n📦 Pending Nonce: ${noncePending}`);
  console.log(`📦 Latest Nonce: ${nonceLatest}`);

  if (noncePending > nonceLatest) {
    console.log(`⚠️ There are ${noncePending - nonceLatest} pending transaction(s) for ${deployerAddress}`);
  } else {
    console.log("✅ No pending transactions for deployer address.");
  }

  console.log(`\nCreate Factory ${contractAbi.contractName}...`);

  const contractFactory = new ethers.ContractFactory(
    contractAbi.abi,
    contractAbi.bytecode,
    signer
  );

  console.log(`Deploying ${contractAbi.contractName}...`);

  //const contract = await contractFactory.deploy({type:0,nonce:65, gasPrice:0});
  const contract = await contractFactory.deploy({type:0,gasPrice:0});
  const receipt = await contract.deploymentTransaction()?.wait();

  console.log("✅ Contract deployed!");
  console.log("🔗 Transaction hash:", receipt?.hash);
  const contractAddress = receipt?.contractAddress;
  console.log(`${contractAbi.contractName} Contract Address:`, contractAddress);

  const deployedContract = new ethers.Contract(contractAddress, contractAbi.abi, provider);
  const deployedContractOwner = await deployedContract.getOwner();
  console.log(`${contractAbi.contractName} Owner Address:`, deployedContractOwner);

  const greetResponse = await deployedContract.greetMe('Alice');
  console.log(`${contractAbi.contractName} greetMe('Alice'):`, greetResponse);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
