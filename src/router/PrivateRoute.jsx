import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router';
import Loader from '../pages/Loader';

const PrivateRoute = ({children}) => {
    const {user,loader} = use(AuthContext)
    const location = useLocation()
     if (loader) {
        return <Loader></Loader>
    }
    if (user) {
        return children
    }
    return <Navigate to={"/login"} state={location.pathname}></Navigate>

};

export default PrivateRoute;