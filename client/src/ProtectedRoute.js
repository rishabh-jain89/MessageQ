import {Navigate} from "react-router-dom";

export default function ProtectedRoute({children}) {
    const jwtToken = localStorage.getItem("jwtToken");
    if(jwtToken){
        return (
            <div>
                {children}
            </div>
        );
    }
    else{
        return <Navigate to="/login"/>;
    }
}
