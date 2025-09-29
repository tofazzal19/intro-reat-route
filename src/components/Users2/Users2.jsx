import React, { use } from 'react';

const Users2 = ({usersPromise}) => {

    const users = use(usersPromise);

    console.log('user 2 supense data laod', users);


    return (
        <div>
           <h2>Users2</h2>
        </div>
    );
};

export default Users2;