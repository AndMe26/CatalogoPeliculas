import React from "react";
import { Link, Outlet } from "react-router";

const AuthLayout = () => {
    return (
        <div>
            <header>
                <Link to='movies'></Link>
                <Link to='/'>vuelve</Link>
                <Link to='/auth'></Link>
            </header>
        <Outlet></Outlet>
        </div>
    )

}

export default AuthLayout