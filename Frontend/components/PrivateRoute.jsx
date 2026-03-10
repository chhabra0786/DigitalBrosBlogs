import React from "react";
import { Navigate } from "react-router-dom";

/**
 * PrivateRoute — wraps any component that requires admin authentication.
 * If the user has not logged in through AdminLogin (no sessionStorage token),
 * they are redirected to /admin-login automatically.
 * The session token expires automatically when the browser tab is closed.
 */
function PrivateRoute({ children }) {
    const auth = sessionStorage.getItem("admin_auth");
    const ts = sessionStorage.getItem("admin_auth_ts");

    /* Optional: expire session after 2 hours even in same tab */
    const TWO_HOURS = 2 * 60 * 60 * 1000;
    const isExpired = ts && Date.now() - parseInt(ts, 10) > TWO_HOURS;

    if (!auth || isExpired) {
        if (isExpired) sessionStorage.clear();
        return <Navigate to="/admin-login" replace />;
    }

    return children;
}

export default PrivateRoute;
