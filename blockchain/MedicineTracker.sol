// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title MedicineTracker
 * @dev Tracks medicine lifecycle from donation/pharmacy to patient to prevent counterfeits.
 */
contract MedicineTracker {
    
    struct Medicine {
        string name;
        string batchId;
        string expiryDate;
        address currentOwner;
        bool isVerified;
    }

    mapping(string => Medicine) public medicines;
    event MedicineRegistered(string batchId, string name, address owner);
    event MedicineTransferred(string batchId, address from, address to);

    function registerMedicine(string memory _batchId, string memory _name, string memory _expiryDate) public {
        require(bytes(medicines[_batchId].batchId).length == 0, "Batch ID already exists");
        
        medicines[_batchId] = Medicine({
            name: _name,
            batchId: _batchId,
            expiryDate: _expiryDate,
            currentOwner: msg.sender,
            isVerified: true
        });

        emit MedicineRegistered(_batchId, _name, msg.sender);
    }

    function verifyMedicine(string memory _batchId) public view returns (string memory, string memory, bool) {
        Medicine memory med = medicines[_batchId];
        return (med.name, med.expiryDate, med.isVerified);
    }

    function transferMedicine(string memory _batchId, address _to) public {
        require(medicines[_batchId].currentOwner == msg.sender, "Not the owner");
        medicines[_batchId].currentOwner = _to;
        emit MedicineTransferred(_batchId, msg.sender, _to);
    }
}
