import React, { useEffect, useState } from 'react';
import axios from "axios";


const OrderManagement = () => {
    const [deliveryAgent, setDeliveryAgent] = useState([]);
    const [input, setInput] = useState({});
    const [errors, setErrors] = useState([]);
    // console.log(input)
    // const handleInput = (e) => {
    //     setInput(prevState => ({ ...prevState, [e.target.name]: e.target.value }))
    //     console.log(input)
    // }
    const handleImageUpload = (e) => {
        let photo = e.target.files[0]
        // console.log(photo)
        let reader = new FileReader()
        reader.onloadend = () => {
            setInput(prevState => ({ ...prevState, [e.target.name]: reader.result }))
        }
        reader.readAsDataURL(photo)

    }
    const uploadImage = () => {
        document.getElementById('productImg').click()
    }
    const handleOrder = () => {
        // let config = {
        //     headers: {
        //         'Authorization': 'Bearer ' + '16|0cjV4n834mTTgE18nXvIf0RbQ4ajCp0c7GNUnpWZ'
        //     }
        // }
        // axios.post('http://192.168.68.106:8000/api/admin/hotel', input, config).then(res => {

        //     setInput({
        //         name: '',
        //         contact: '',
        //         email: '',
        //         category: '',
        //         logo: '',
        //     })
        //     setErrors([])
        // })
        //     .catch(errors => {
        //         errors.response.status === 422 ? setErrors(errors.response.data.errors) : setErrors([])
        //     })
        console.log(input)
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
                        {/* <div className="col-md-6 mb-3">
                            <label className="form-label">Customer Name</label>
                            <input
                                type="text"
                                name='name'
                                className="form-control"
                                value={input.name}
                                onChange={handleInput}
​
                            />
                            <p className={'login-error-message'}><small
                                className={'text-danger'}>{errors.name != undefined ? errors.name[0] : null}</small>
                            </p>
                        </div> */}
                        {/* <div className="col-md-6 mb-3">
                            <label className="form-label">Phone Number</label>
                            <input
                                type="number"
                                name='contact'
                                className="form-control"
                                value={input.contact}
                                onChange={handleInput}
                            />
                            <p className={'login-error-message'}><small
                                className={'text-danger'}>{errors.contact != undefined ? errors.contact[0] : null}</small>
                            </p>
                        </div> */}
                        {/* <div className="col-md-6 mb-3">
                            <label className="form-label">email</label>
                            <input
                                type="text"
                                name='email'
                                className="form-control"
                                value={input.email}
                                onChange={handleInput}
                            />
                            <p className={'login-error-message'}><small
                                className={'text-danger'}>{errors.email != undefined ? errors.email[0] : null}</small>
                            </p>
                        </div> */}
                        {/* <div className="col-md-6 mb-3">
                            <label className="form-label">category</label>
                            <input
                                type="number"
                                name='category'
                                className="form-control"
                                value={input.category}
                                onChange={handleInput}
                            />
                            <p className={'login-error-message'}><small
                                className={'text-danger'}>{errors.category != undefined ? errors.category[0] : null}</small>
                            </p>
                        </div> */}
                        <div className=" col-md-12 mb-3">
                            <input
                                type='file'
                                className=" d-none form-control"
                                id={'productImg'}
                                name="logo"
                                onChange={handleImageUpload}
                            />
                            <div className={'product'} onClick={uploadImage}>
                                <h2 style={input.logo != undefined && input.logo != '' ? { display: 'none' } : { display: 'block' }}>Upload
                                    Product</h2>
                                <img src={input.logo} className={'img-fluid'} alt="" />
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




// const sendSelectedImages = async () => {
//     try {
//       const base64Images = await Promise.all(
//         selectedImages.map((image) => convertToBase64(image))
//       );

//       // Make an HTTP POST request to the server-side endpoint with base64Images
//       // await axios.post("YOUR_ENDPOINT_URL", { images: base64Images });

//       // Reset the selectedImages state after successful submission
//       setSelectedImages([]);
//       setImageURLs([]);
//     } catch (error) {
//       // Handle any errors that occur during the submission
//       console.error("Error sending images:", error);
//     }
//   };

//   const convertToBase64 = (file) => {
//     return new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.onload = () => {
//         setInput(prevState => ({ ...prevState, image: reader.result }))
//         resolve(reader.result)
//       };
//       reader.onerror = (error) => reject(error);
//       reader.readAsDataURL(file);
//     //  console.log(images)

//     //  let reader = new FileReader()
//     //  reader.onloadend = () => {
//     //      setInput(prevState => ({ ...prevState, [e.target.name]: reader.result }))
//     //  }
//     //  reader.readAsDataURL(photo)
//   });
// };
// console.log(input)