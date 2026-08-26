import { Navigate } from "react-router-dom";


function ProtectedRoute({children, role}){


    const user = JSON.parse(
        localStorage.getItem("user")
    );



    // Belum login
    if(!user){

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }



    // cek role user

    if(Number(user.role) !== Number(role)){


        return (

            <Navigate
                to="/login"
                replace
            />

        );


    }



    return children;


}


export default ProtectedRoute;