import React, { useState, useEffect } from 'react'

const Users = () => {
    const [data, setData] = useState([])

    const getUsers = async() => {
        const response = await fetch('https://dummyjson.com/users');
        const json = await response.json();
        setData(json.users)
       
    }

    const filterAge = () => {
        setData((prev) => prev.filter((item) => item.age > 30))
        
    }

    useEffect(() => {
        getUsers()
    },[])
     
    return (
        <div>
            <button onClick={filterAge}>Filter</button>
            <table>
                <thead>
                   <tr>
                    <th>Id</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Age</th>
                   </tr>
                </thead>
                <tbody>
                  {
                   data && ( data.map((item) => (
                          <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.firstName}</td>
                        <td> {item.lastName}</td>
                        <td>{item.age}</td>
                    </tr>)
                    ))
                  }
                </tbody>
            </table>
        </div>
    )
}
export default Users;