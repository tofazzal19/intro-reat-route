import React from 'react';
import {  useLoaderData, useParams, } from 'react-router';

const UserDetails = () => {

   
    const user = useLoaderData

    const {userId} =useParams();
    console.log(userId);

    const {id, website, name} =user;
    return (
        <div>
            <h3>Usr Details page</h3>
            <h6>ID: {id}</h6>
            <h5>Name; {name}</h5>
            <p>Website: {website}</p>
        </div>
    );
};

export default UserDetails;