# latest-txs
import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");

async function trackLatestTxs() {
  const block = await provider.getBlockWithTransactions("latest");
  console.log("Latest Base Block Number:", block.number);
  console.log("Transactions in this block:", block.transactions.length);
  block.transactions.forEach(tx => {
    console.log("Tx Hash:", tx.hash);
  });
}

trackLatestTxs();
