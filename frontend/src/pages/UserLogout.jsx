// import React, { Children, useEffect } from 'react'
// import axios from 'axios'
// import { useNavigate } from 'react-router-dom'

// export const UserLogout = () => {

//     const token = localStorage.getItem('token')
//     const navigate = useNavigate()

//     // axios.get(`${import.meta.env.VITE_API_URL}/users/logout`, {
//     //     headers: {
//     //         Authorization: `Bearer ${token}`
//     //     }
//     // }).then((response) => {
//     //     if (response.status === 200) {
//     //         localStorage.removeItem('token')
//     //         navigate('/login')
//     //     }
//     // })

//     useEffect(()=>{
//         if(!token){
//             navigate('/login')
//         }
//     },[token])

//     return (
//         <div>{Children}</div>
//     )
// }

// export default UserLogout


import React, { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const UserLogout = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')

    // Agar token hi nahi hai to direct login page bhej do
    if (!token) {
      navigate('/login')
      return
    }

    // Logout API call
    axios.get(`${import.meta.env.VITE_API_URL}/users/logout`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (response.status === 200) {
          localStorage.removeItem('token')
          navigate('/login')
        }
      })
      .catch(() => {
        // Agar error bhi aaye to token hata ke login bhej do
        localStorage.removeItem('token')
        navigate('/login')
      })
  }, [navigate])

  return <div>Logging out...</div>
}

export default UserLogout
