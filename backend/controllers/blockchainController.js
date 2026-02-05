// Social Impact: This file handles the interface between the Web2 backend and Web3 blockchain.
// It ensures transparency in the medicine supply chain, preventing fakes in rural areas.

const blockchainService = require('../services/blockchain');

exports.registerMedicine = async (req, res) => {
    const { name, batchId, expiry } = req.body;

    if (!name || !batchId) {
        return res.status(400).json({ error: "Missing medicine details" });
    }

    try {
        // Simulate Smart Contract Call
        // Impact: Immutable record of medicine creation
        const tx = await blockchainService.registerMedicine(batchId, name, expiry);

        res.json({
            success: true,
            message: "Medicine Registered on Blockchain",
            txHash: tx.txHash,
            status: "Verified"
        });
    } catch (error) {
        res.status(500).json({ error: "Blockchain Error" });
    }
};

exports.verifyMedicine = async (req, res) => {
    const { batchId } = req.params;
    const data = await blockchainService.verifyMedicine(batchId);

    if (data) {
        res.json({ success: true, data });
    } else {
        res.status(404).json({ error: "Medicine not found on chain" });
    }
};
