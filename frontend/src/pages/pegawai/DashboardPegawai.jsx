import { useEffect, useState } from "react";


function DashboardPegawai(){

    const [user, setUser] = useState(null);


    useEffect(()=>{

        const dataUser = JSON.parse(
            localStorage.getItem("user")
        );

        setUser(dataUser);

    },[]);



    return(

        <div>


            <h1
                style={{
                    textAlign:"center",
                    fontSize:"45px"
                }}
            >
                Dashboard Pegawai
            </h1>


            <p
                style={{
                    textAlign:"center",
                    color:"#777",
                    fontSize:"18px"
                }}
            >
                Sistem Informasi Rental Mobil Dinas
            </p>



            {
                user && (

                    <div
                        style={{
                            marginTop:"30px",
                            marginBottom:"30px"
                        }}
                    >

                        <h2>
                            Selamat datang,
                            {" "}
                            {user.nama_lengkap}
                        </h2>


                        <p>
                            Pegawai
                        </p>

                    </div>

                )
            }



            <div
                style={{
                    display:"grid",
                    gridTemplateColumns:"repeat(3,1fr)",
                    gap:"20px"
                }}
            >


                <div
                    style={{
                        border:"1px solid #ddd",
                        padding:"25px",
                        borderRadius:"10px",
                        textAlign:"center"
                    }}
                >

                    <h3>
                        Total Pengajuan
                    </h3>

                    <h1>
                        5
                    </h1>

                </div>



                <div
                    style={{
                        border:"1px solid #ddd",
                        padding:"25px",
                        borderRadius:"10px",
                        textAlign:"center"
                    }}
                >

                    <h3>
                        Disetujui
                    </h3>

                    <h1>
                        3
                    </h1>

                </div>



                <div
                    style={{
                        border:"1px solid #ddd",
                        padding:"25px",
                        borderRadius:"10px",
                        textAlign:"center"
                    }}
                >

                    <h3>
                        Menunggu
                    </h3>

                    <h1>
                        1
                    </h1>

                </div>


            </div>




            <div
                style={{
                    marginTop:"40px"
                }}
            >

                <h2>
                    Pengajuan Terbaru
                </h2>


                <table
                    border="1"
                    width="100%"
                    cellPadding="10"
                >

                    <thead>

                    <tr>

                        <th>
                            Tujuan
                        </th>

                        <th>
                            Tanggal
                        </th>

                        <th>
                            Status
                        </th>

                    </tr>

                    </thead>


                    <tbody>

                    <tr>

                        <td>
                            Bandung
                        </td>

                        <td>
                            28/07/2026
                        </td>

                        <td>
                            Disetujui
                        </td>

                    </tr>


                    <tr>

                        <td>
                            Semarang
                        </td>

                        <td>
                            25/07/2026
                        </td>

                        <td>
                            Menunggu
                        </td>

                    </tr>


                    </tbody>


                </table>


            </div>



        </div>

    );

}


export default DashboardPegawai;