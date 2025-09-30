import React, { Suspense,  useState } from 'react';
import { Link, Navigate } from 'react-router';
import USerDetails2 from '../UserDetails2/USerDetails2';

const User = ({user}) => {

   const [showInfo, setShowInfo] = useState(false);
   const [visitHome, setVisitHome] = useState(false);

    const { id, name, email, phone} = user;

    const userPromise =fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());

    const userStyle = {
        border: '2px solid yellow',
        borderRadius: '20px', 
        padding: '10px',
        margin: '10px'
    }

    if(visitHome){
        return <Navigate to='/'></Navigate>
    }


    return (
        <div style={userStyle}> 
            <h3>{name}</h3>
            <p>Email: {email}</p>
            <p><small>Phone: {phone}</small></p>
            <Link to={`/users/${id}`}>Show User Details</Link>
            <button onClick={() => setShowInfo(!showInfo)}>{showInfo ? 'Hide': 'Show'} info</button>

            {
                showInfo && <Suspense> fallback={<span>Loading....</span>}
                             <USerDetails2 userPromise={userPromise} ></USerDetails2>
                </Suspense>
            }
            <button onClick={()=>setVisitHome(true)}>Visit Home</button>

        </div>
    );
};

export default User;