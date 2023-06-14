import React, {  useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthProvider';
import { useNavigate } from 'react-router-dom/dist';

const PrivateRoute = ({children}) => {
  const { loading} =useContext(AuthContext);
  const location = useLocation();
  // const navigate = useNavigate()
 
  if(loading){
    return <h1 className='text-5xl'>Loading...</h1>
  }
  const token = localStorage.getItem("token")
  if(token){
    return children;
  }
  return <Navigate to='/login' state={{from: location}} replace></Navigate>
  // return navigate("/sign-in")
//  return <Redirect to="/sign-in" />
};

export default PrivateRoute;