import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useEffect, useState } from "react";


function Sidebar({ role }) {


    const navigate = useNavigate();


    const [user, setUser] = useState(null);



    useEffect(()=>{

        const dataUser = JSON.parse(
            localStorage.getItem("user")
        );

        setUser(dataUser);

    },[]);



    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        navigate("/login");

    };



    return (

        <aside
            style={{
                width:"250px",
                background:"#211b8f",
                color:"white",
                minHeight:"100vh",
                padding:"20px",
                position:"relative",
                boxSizing:"border-box"
            }}
        >


            <h3>
                Rental Mobil Dinas
            </h3>


            <hr />



            {/* MENU ADMIN */}
            {
                role === 1 && (
                    <>

                        <Link
                            to="/admin/dashboard"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Dashboard</p>
                        </Link>



                        <Link
                            to="/admin/pengajuan"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Pengajuan</p>
                        </Link>



                        <Link
                            to="/admin/kendaraan"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Kendaraan</p>
                        </Link>



                        <Link
                            to="/admin/sopir"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Sopir</p>
                        </Link>



                        <Link
                            to="/admin/laporan"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Laporan</p>
                        </Link>


                    </>
                )
            }



            {/* MENU PEGAWAI */}
            {
                role === 2 && (
                    <>

                        <Link
                            to="/pegawai/dashboard"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Dashboard</p>
                        </Link>



                        <Link
                            to="/pegawai/pengajuan"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Pengajuan Rental</p>
                        </Link>


                    </>
                )
            }




            {/* MENU PIMPINAN */}
            {
                role === 3 && (
                    <>


                        <Link
                            to="/pimpinan/dashboard"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Dashboard</p>
                        </Link>



                        <Link
                            to="/pimpinan/laporan"
                            style={{
                                color:"white",
                                textDecoration:"none"
                            }}
                        >
                            <p>Laporan</p>
                        </Link>


                    </>
                )
            }






            {/* PROFIL USER */}
            {
                user && (

                    <div
                        style={{
                            position:"absolute",
                            bottom:"70px",
                            left:"20px",
                            display:"flex",
                            alignItems:"center",
                            gap:"10px"
                        }}
                    >


                        <FaUserCircle size={35}/>



                        <div>

                            <div>
                                {user.nama}
                            </div>


                            <small>

                                {
                                    role === 1
                                        ? "Administrator"
                                        : role === 2
                                            ? "Pegawai"
                                            : "Pimpinan"
                                }

                            </small>


                        </div>


                    </div>

                )
            }





            {/* LOGOUT */}
            <button

                onClick={handleLogout}

                style={{
                    position:"absolute",
                    bottom:"25px",
                    left:"20px",
                    background:"transparent",
                    border:"none",
                    color:"white",
                    cursor:"pointer",
                    fontSize:"16px",
                    display:"flex",
                    alignItems:"center",
                    gap:"8px"
                }}

            >

                <FaSignOutAlt />

                Logout

            </button>




        </aside>

    );

}


export default Sidebar;