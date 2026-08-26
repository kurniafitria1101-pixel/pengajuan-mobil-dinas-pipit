import { Link, useNavigate } from "react-router-dom";
import {
    FaUserCircle,
    FaSignOutAlt,
    FaHome,
    FaCar,
    FaClipboardList,
    FaUsers,
    FaFileAlt,
    FaUserCheck
} from "react-icons/fa";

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


        const yakin = window.confirm(
            "Apakah yakin ingin logout?"
        );


        if(!yakin){
            return;
        }


        localStorage.removeItem("token");

        localStorage.removeItem("user");


        navigate("/login", {
            replace:true
        });


    };



    const menuStyle = {
        color:"white",
        textDecoration:"none",
        display:"flex",
        alignItems:"center",
        gap:"12px",
        padding:"10px 12px",
        borderRadius:"8px",
        marginBottom:"8px"
    };



    return (

        <aside
            style={{
                width:"260px",
                background:"#1e3a8a",
                color:"white",
                height:"100vh",
                position:"sticky",
                top:0,
                padding:"20px",
                boxSizing:"border-box",
                display:"flex",
                flexDirection:"column"
            }}
        >


            {/* HEADER */}

            <div>

                <h2
                    style={{
                        margin:"0",
                        fontSize:"22px"
                    }}
                >
                    🚗 Rental Mobil
                </h2>


                <small>
                    Rental Mobil Dinas
                </small>

            </div>


            <hr
                style={{
                    margin:"20px 0",
                    borderColor:"rgba(255,255,255,0.3)"
                }}
            />



            {/* MENU */}

            <div
                style={{
                    flex:1
                }}
            >


                {
                    role === 1 && (

                        <>


                            <Link
                                to="/admin/dashboard"
                                style={menuStyle}
                            >
                                <FaHome/>
                                Dashboard
                            </Link>


                            <Link
                                to="/admin/pengajuan"
                                style={menuStyle}
                            >
                                <FaClipboardList/>
                                Pengajuan
                            </Link>


                            <Link
                                to="/admin/kendaraan"
                                style={menuStyle}
                            >
                                <FaCar/>
                                Kendaraan
                            </Link>


                            <Link
                                to="/admin/sopir"
                                style={menuStyle}
                            >
                                <FaUsers/>
                                Sopir
                            </Link>


                            <Link
                                to="/admin/laporan"
                                style={menuStyle}
                            >
                                <FaFileAlt/>
                                Laporan
                            </Link>


                        </>

                    )
                }





                {
                    role === 2 && (

                        <>

                            <Link
                                to="/pegawai/dashboard"
                                style={menuStyle}
                            >
                                <FaHome/>
                                Dashboard
                            </Link>


                            <Link
                                to="/pegawai/pengajuan"
                                style={menuStyle}
                            >
                                <FaClipboardList/>
                                Pengajuan Rental
                            </Link>


                        </>

                    )
                }





                {
                    role === 3 && (

                        <>

                            <Link
                                to="/pimpinan/dashboard"
                                style={menuStyle}
                            >
                                <FaHome/>
                                Dashboard
                            </Link>


                            <Link
                                to="/pimpinan/laporan"
                                style={menuStyle}
                            >
                                <FaFileAlt/>
                                Laporan
                            </Link>


                        </>

                    )
                }


            </div>





            {/* USER */}

            {
                user && (

                    <div
                        style={{
                            display:"flex",
                            alignItems:"center",
                            gap:"10px",
                            marginBottom:"15px",
                            padding:"10px",
                            background:"rgba(255,255,255,0.1)",
                            borderRadius:"10px"
                        }}
                    >

                        <FaUserCircle size={40}/>


                        <div>

                            <div
                                style={{
                                    fontWeight:"bold"
                                }}
                            >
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
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"center",
                    gap:"10px",
                    background:"#dc2626",
                    color:"white",
                    border:"none",
                    padding:"12px",
                    borderRadius:"8px",
                    cursor:"pointer",
                    fontSize:"15px"
                }}

            >

                <FaSignOutAlt/>

                Logout

            </button>



        </aside>

    );

}


export default Sidebar;