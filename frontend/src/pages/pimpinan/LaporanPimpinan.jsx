function LaporanPimpinan(){

    return(

        <div>

            <h1>
                Laporan Rental Mobil Dinas
            </h1>

            <p>
                Rekapitulasi penggunaan kendaraan dinas
            </p>


            <br/>


            <table border="1" width="100%">

                <thead>

                <tr>

                    <th>No</th>
                    <th>Pegawai</th>
                    <th>Mobil</th>
                    <th>Tujuan</th>
                    <th>Status</th>

                </tr>

                </thead>


                <tbody>


                <tr>

                    <td>1</td>

                    <td>
                        Pegawai Budi
                    </td>

                    <td>
                        Toyota Innova Reborn
                    </td>

                    <td>
                        Bandung
                    </td>

                    <td>
                        Disetujui
                    </td>

                </tr>



                <tr>

                    <td>2</td>

                    <td>
                        Pegawai Budi
                    </td>

                    <td>
                        Toyota Avanza
                    </td>

                    <td>
                        BPKAD Provinsi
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


export default LaporanPimpinan;