import { Link } from "react-router-dom";



function Sidebar({ role }) {

    return (

        <aside
            style={{
                width: "230px",
                background: "#211b8f",
                color: "white",
                minHeight: "100vh",
                padding: "20px"
            }}
        >

            <h3>
                Rental Mobil Dinas
            </h3>


            <hr />


            {
                role === 1 && (
                    <>

                        <Link to="/admin/dashboard">
                            <p>Dashboard</p>
                        </Link>


                        <Link to="/admin/pengajuan">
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


                        <Link to="/admin/sopir">
                            <p>Sopir</p>
                        </Link>


                        <Link to="/admin/laporan">
                            <p>Laporan</p>
                        </Link>


                    </>
                )
            }


            {
                role === 2 && (
                    <>

                        <Link to="/pegawai/dashboard">
                            <p>Dashboard</p>
                        </Link>


                        <Link to="/pegawai/pengajuan">
                            <p>Pengajuan Rental</p>
                        </Link>


                    </>
                )
            }



            <p>
                Logout
            </p>


        </aside>

    );

}


export default Sidebar;