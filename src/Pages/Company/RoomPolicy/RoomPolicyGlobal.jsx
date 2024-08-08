import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2'
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';

const RoomPolicyAddGlobal = () => {
    const [roomPolicy, setRoomPolicy] = useState([]);
    const [policy, setPolicy] = useState("");
    const [editId, setEditId] = useState(null);
    const [editedPolicy, setEditedPolicy] = useState("");
    const hotelId = localStorage.getItem("hotelId")
    //=================================================================
    // <<<<<  Hotel room policy Data Recived function here  >>>>>>
    //=================================================================
    const { data: hotelRoomPolicy = [], refetch, isLoading } = useQuery({
        queryKey: ['hotelRoomPolicy'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/policy`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization:  localStorage.getItem("token")
                    }
                }
            )
            return response.data;
        }
    })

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

  //=================================================================
    // <<<<<  Hotel room policy Data Save function here  >>>>>>
    //=================================================================
    const handleSavePolicy = async () => {
        // console.log(roomPolicy)
        const data = {
            _id: hotelId,
            policy: roomPolicy
        }
        try {
            const response = await axios.post(`${BASEURL}/partner/policy/create`, data,
                {
                    headers: {
                        Authorization:  localStorage.getItem("token")
                    }
                }
            )
            refetch()
            toast.success(`${response.data.message}`)
            console.log(response.data)
            return response.data;
        }
        catch (error) {
            toast.error(`${error.response.data.message}`, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            console.log(error.response.data)
            throw new Error(error.response.data);
        }
    }
    useEffect(() => {
        setRoomPolicy(hotelRoomPolicy?.data[0]?.policy)
    },[hotelRoomPolicy])
    console.log(hotelRoomPolicy)
    if(isLoading){
        return <Loader></Loader>
    }
    return (
        <div className='bg-white p-8 rounded-md shadow-md mt-3'>
            <h4 className='my-2 text-black font-bold text-xl mb-5 uppercase'>Create policy for your all rooms.</h4>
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
                    {roomPolicy?.map((policyItem) => (
                        <li key={policyItem?.id} className="flex gap-2">
                            {editId === policyItem?.id ? (
                                <>
                                    <textarea
                                        type="text"
                                        value={editedPolicy}
                                        onChange={(e) => setEditedPolicy(e.target.value)}
                                        className="textarea textarea-bordered w-full textarea-xs"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleSaveEditedPolicy(policyItem?.id)}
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
                                    <li>{policyItem?.item}</li>
                                    <button
                                        type="button"
                                        onClick={() => handleEditPolicyItem(policyItem?.id, policyItem?.item)}
                                        className="bg-yellow-500 mr-2 btn-xs text-xs rounded-sm text-white px-2"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleRemovePolicyItem(policyItem?.id)}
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
            <div className="flex justify-center my-5">
                <button onClick={handleSavePolicy} type="button" className='btn btn-sm btn-success bg-green-600 text-white font-semibold px-8'>Save Now</button>
            </div>
        </div>
    );
};

export default RoomPolicyAddGlobal;
