import React, { createContext, useEffect, useState } from 'react'

export const AuthContext = createContext();


const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true);
  const [selectedDates, setSelectedDates] = useState([]);
    
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [inputDay, setinputDay] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [netPrice, setNetPrice] = useState(0);







  // Obgerber state change set
  useEffect(() => {
    const id = localStorage.getItem("id")
    const name = localStorage.getItem("name")
    const token = localStorage.getItem("token")
    const userdata = {
      id,
      name,
      token
    }
    setUser(userdata)
    setLoading(false)


  }, [loading])
  // console.log(user)

  // Auth provider all information share>>>>>>
  const authInfo = {
    netPrice, setNetPrice, basePrice, setBasePrice, discount, setDiscount, selectedRoom, setSelectedRoom,
    inputDay,
    setinputDay,
    selectedDates,
    setSelectedDates,
    isAuthenticated,
    user,
    loading,
    setLoading
  }

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider