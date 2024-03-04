import React, { useState } from 'react';

const RoomPolicyAdd = ({roomPolicy, setRoomPolicy}) => {
    // const [roomPolicy, setRoomPolicy] = useState([]);
    const [policy, setPolicy] = useState("");
    const [editId, setEditId] = useState(null);
    const [editedPolicy, setEditedPolicy] = useState("");

    const handleAddPolicyItem = () => {
        if (policy.trim() !== "") {
            setRoomPolicy([...roomPolicy, { id: roomPolicy.length + 1, item: policy }]);
            setPolicy("");
        }
    };

    const handleEditPolicyItem = (id, item) => {
        setEditId(id);
        setEditedPolicy(item);
    };

    const handleSaveEditedPolicy = (id) => {
        const updatedPolicies = roomPolicy.map(policyItem => {
            if (policyItem.id === id) {
                return { ...policyItem, item: editedPolicy };
            }
            return policyItem;
        });
        setRoomPolicy(updatedPolicies);
        setEditId(null);
    };

    const handleCancelEdit = () => {
        setEditId(null);
    };

    const handleRemovePolicyItem = (id) => {
        const updatedPolicy = roomPolicy.filter(policy => policy.id !== id);
        setRoomPolicy(updatedPolicy);
    };
// console.log(roomPolicy)
    return (
        <div className=''>
            <h4 className='my-2'>Add room policy</h4>
            <div className="l">
                <div className="flex gap-3">
                    <textarea
                        value={policy}
                        onChange={(e) => setPolicy(e.target.value)}
                        name="policy"
                        type="text"
                        placeholder="Write your room policy here.."
                        className="textarea textarea-bordered w-full textarea-xs "
                    />
                    <button
                        type='button'
                        onClick={handleAddPolicyItem}
                        className="bg-blue-500 rounded-sm w-16 text-white text-lg cursor-pointer"
                    >
                        Add
                    </button>
                </div>
                <ul className="m-2 list-disc ml-4">
                    {roomPolicy.map((policyItem) => (
                        <li key={policyItem.id} className="flex gap-2">
                            {editId === policyItem.id ? (
                                <>
                                    <textarea
                                        type="text"
                                        value={editedPolicy}
                                        onChange={(e) => setEditedPolicy(e.target.value)}
                                        className="textarea textarea-bordered w-full textarea-xs"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleSaveEditedPolicy(policyItem.id)}
                                        className="bg-green-500 rounded-sm text-white px-2"
                                    >
                                        Save
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        className="bg-gray-500 rounded-sm text-white px-2"
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <ul className='list-disc'>
                                    <li>{policyItem.item}</li>
                                    <button
                                        type="button"
                                        onClick={() => handleEditPolicyItem(policyItem.id, policyItem.item)}
                                        className="bg-yellow-500 mr-2 btn-xs text-xs rounded-sm text-white px-2"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleRemovePolicyItem(policyItem.id)}
                                        className="bg-red-500 btn-xs text-xs rounded-sm text-white px-2"
                                    >
                                        Remove
                                    </button>
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default RoomPolicyAdd;
