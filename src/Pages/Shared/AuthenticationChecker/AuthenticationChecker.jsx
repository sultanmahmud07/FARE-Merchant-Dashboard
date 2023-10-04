import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BASEURL from '../../../../Constants';

function AuthenticationChecker() {

    const [callApi, setCallApi] = useState(true);

    const dataCall = async () => {
        const res = await axios.get(`${BASEURL}/partner/partner-check-auth`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: "Bearer " + localStorage.getItem("token")
            }
        });
        console.log("Ho:", res);
        setCallApi(false);
    };

    useEffect(() => {
        if (callApi) {
            dataCall();
        }
    }, [callApi]);

    useEffect(() => {
        const handleBeforeUnload = (e) => {
            e.preventDefault();
            e.returnValue = ''; // Display a confirmation dialog to prevent accidental page refresh
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, []);

    return (
        <div>
            Auth Checker!
        </div>
    );
}

export default AuthenticationChecker;
