import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {

            const response = await api.post("/auth/login", {
                username,
                password
            });


            console.log(response.data);


            // simpan token
            localStorage.setItem(
                "token",
                response.data.token
            );


            // simpan data user
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );


            alert("Login berhasil");

            const role = response.data.user.role;


            if(role === 1){

                navigate("/admin/dashboard");

            }else if(role === 2){

                navigate("/pegawai/dashboard");

            }else if(role === 3){

                navigate("/pimpinan/dashboard");

            }


        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Login gagal"
            );

        }

    };


    return (
        <div>

            <h1>
                Login Rental Mobil Dinas
            </h1>


            <form onSubmit={handleLogin}>

                <div>
                    <label>
                        Username
                    </label>

                    <input
                        type="text"
                        value={username}
                        onChange={(e)=>
                            setUsername(e.target.value)
                        }
                    />
                </div>


                <div>
                    <label>
                        Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e)=>
                            setPassword(e.target.value)
                        }
                    />
                </div>


                <button type="submit">
                    Login
                </button>


            </form>

        </div>
    );
}


export default Login;