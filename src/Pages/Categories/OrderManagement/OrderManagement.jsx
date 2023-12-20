import React, {useEffect, useState} from 'react';
import axios from "axios";
const OrderManagement = () => {
    const [deliveryAgent, setDeliveryAgent] = useState([]);
    const [input, setinput] = useState({});
    const [errors, setErrors] = useState([]);
    console.log(input)
    const handleinput = (e) => {
        setinput(prevState => ({...prevState, [e.target.name]: e.target.value}))
        console.log(input)
    }
    const handleImageUpload = (e) => {
        let photo = e.target.files[0]
        let reader = new FileReader()
        reader.onloadend = () => {
            setinput(prevState => ({...prevState, [e.target.name]: reader.result}))
        }
        reader.readAsDataURL(photo)
    }
    const uploadImage = () => {
        document.getElementById('productImg').click()
    }
    const handleOrder = () => {
        let config = {
            headers: {
                'Authorization': 'Bearer ' + '10|APG5HKR7j7HdPCk9NjhEY4mCm7HQAuE9ArGOjDcD'
            }
        }
        axios.post('http://192.168.68.105:8000/api/admin/hotel', input,config).then(res => {
            setinput({
                name: '',
                contact : '',
                email: '',
                category: '',
                logo : '',
            })
            setErrors([])
        })
            .catch(errors => {
                errors.response.status === 422 ? setErrors(errors.response.data.errors) : setErrors([])
            })
    }
    // useEffect(() => {
    //     fetch(Constents.BASE_URL + '/delivery-media')
    //         .then((response) => response.json())
    //         .then((data) => setDeliveryAgent(data));
    // }, []);
    return (
        <div className='container'>
            <h1 className='text-center py-2'>Welcome</h1>
            <div className="add-product-form">
                <form>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Customer Name</label>
                            <input
                                type="text"
                                name='name'
                                className="form-control"
                                value={input.name}
                                onChange={handleinput}
                            />
                            <p className={'login-error-message'}><small
                                className={'text-danger'}>{errors.name != undefined ? errors.name[0] : null}</small>
                            </p>
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Phone Number</label>
                            <input
                                type="number"
                                name='contact'
                                className="form-control"
                                value={input.contact}
                                onChange={handleinput}
                            />
                            <p className={'login-error-message'}><small
                                className={'text-danger'}>{errors.contact != undefined ? errors.contact[0] : null}</small>
                            </p>
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">email</label>
                            <input
                                type="text"
                                name='email'
                                className="form-control"
                                value={input.email}
                                onChange={handleinput}
                            />
                            <p className={'login-error-message'}><small
                                className={'text-danger'}>{errors.email != undefined ? errors.email[0] : null}</small>
                            </p>
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">category</label>
                            <input
                                type="number"
                                name='category'
                                className="form-control"
                                value={input.category}
                                onChange={handleinput}
                            />
                            <p className={'login-error-message'}><small
                                className={'text-danger'}>{errors.category != undefined ? errors.category[0] : null}</small>
                            </p>
                        </div>
                        <div className=" col-md-12 mb-3">
                            <input
                                type='file'
                                className=" d-none form-control"
                                id={'productImg'}
                                name="logo"
                                onChange={handleImageUpload}
                            />
                            <div className={'product'} onClick={uploadImage}>
                                <h2 style={input.logo != undefined && input.logo != '' ? {display: 'none'} : {display: 'block'}}>Upload
                                    Product</h2>
                                <img src={input.logo} className={'img-fluid'} alt=""/>
                            </div>
                            <p className={'login-error-message text-center'}><small
                                className={'text-danger'}>{errors.logo != undefined ? errors.logo[0] : null}</small>
                            </p>
                        </div>
                    </div>
                    <div className='text-center'>
                        <button onClick={handleOrder} type="button" className=" my-2 btn btn-primary">Create Order
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default OrderManagement;