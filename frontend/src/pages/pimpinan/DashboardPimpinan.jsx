function DashboardPimpinan(){

    return(

        <div>

            <h1>
                Dashboard Pimpinan
            </h1>

            <p>
                Sistem Informasi Rental Mobil Dinas
            </p>


            <div
                style={{
                    display:"flex",
                    gap:"20px",
                    marginTop:"30px"
                }}
            >


                <div
                    style={{
                        border:"1px solid #ddd",
                        padding:"20px",
                        borderRadius:"10px",
                        width:"180px"
                    }}
                >
                    <h3>
                        Total Pengajuan
                    </h3>

                    <h1>
                        10
                    </h1>

                </div>



                <div
                    style={{
                        border:"1px solid #ddd",
                        padding:"20px",
                        borderRadius:"10px",
                        width:"180px"
                    }}
                >
                    <h3>
                        Disetujui
                    </h3>

                    <h1>
                        7
                    </h1>

                </div>




                <div
                    style={{
                        border:"1px solid #ddd",
                        padding:"20px",
                        borderRadius:"10px",
                        width:"180px"
                    }}
                >
                    <h3>
                        Menunggu
                    </h3>

                    <h1>
                        2
                    </h1>

                </div>




                <div
                    style={{
                        border:"1px solid #ddd",
                        padding:"20px",
                        borderRadius:"10px",
                        width:"180px"
                    }}
                >
                    <h3>
                        Ditolak
                    </h3>

                    <h1>
                        1
                    </h1>

                </div>


            </div>



            <br/>


            <h2>
                Informasi Pengajuan Terbaru
            </h2>



            <table border="1" width="100%">

                <thead>

                <tr>

                    <th>
                        Pegawai
                    </th>

                    <th>
                        Tujuan
                    </th>

                    <th>
                        Status
                    </th>

                </tr>

                </thead>


                <tbody>


                <tr>

                    <td>
                        Pegawai Budi
                    </td>

                    <td>
                        Bandung
                    </td>

                    <td>
                        Disetujui
                    </td>

                </tr>



                <tr>

                    <td>
                        Pegawai Budi
                    </td>

                    <td>
                        Semarang
                    </td>

                    <td>
                        Menunggu
                    </td>

                </tr>


                </tbody>


            </table>


        </div>

    )

}


export default DashboardPimpinan;