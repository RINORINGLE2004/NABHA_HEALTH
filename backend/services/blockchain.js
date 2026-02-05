// Blockchain Mock Service
// Real implementation would use ethers.js or web3.js to interact with the deployed contract

const MedicineTrackerABI = [
    "function registerMedicine(string batchId, string name, string expiry) public",
    "function verifyMedicine(string batchId) public view returns (string name, string expiry, bool isValid)"
];

const MedicineTrackerAddress = "0x1234567890abcdef1234567890abcdef12345678";

// Simulation for prototype
const blockchainStore = new Map();

exports.registerMedicine = async (batchId, name, expiry) => {
    // In real app: await contract.registerMedicine(batchId, name, expiry);
    console.log(`[Blockchain] Registering: ${batchId} - ${name}`);
    blockchainStore.set(batchId, { name, expiry, isValid: true });
    return { txHash: "0xMockTransactionHash" + Math.random().toString(36).substring(7) };
};

exports.verifyMedicine = async (batchId) => {
    // In real app: await contract.verifyMedicine(batchId);
    console.log(`[Blockchain] Verifying: ${batchId}`);
    return blockchainStore.get(batchId) || null;
};
