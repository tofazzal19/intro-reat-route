import React, { use } from 'react';

const USerDetails2 = ({userPromise}) => {

    const { name,username} = use(userPromise)
    return (
        <div>
            <p><small>User Name: {username}</small></p>
            <p>{name}</p>
        </div>
    );
};

export default USerDetails2;