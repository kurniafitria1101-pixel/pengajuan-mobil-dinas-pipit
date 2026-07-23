function Pengajuan(){

    return(
        <div>

            <h1>
                Data Pengajuan Rental
            </h1>


            <table border="1" width="100%">

                <thead>

                <tr>
                    <th>No</th>
                    <th>Pegawai</th>
                    <th>Kendaraan</th>
                    <th>Tujuan</th>
                    <th>Tanggal</th>
                    <th>Lama</th>
                    <th>Estimasi Biaya</th>
                    <th>Status</th>
                    <th>Aksi</th>
                </tr>

                </thead>


                <tbody>

                <tr>
                    <td>1</td>
                    <td>Pegawai Dinas</td>
                    <td>Toyota Innova</td>
                    <td>Semarang</td>
                    <td>
                        25-27 Juli 2026
                    </td>
                    <td>
                        3 Hari
                    </td>
                    <td>
                        Rp 1.800.000
                    </td>
                    <td>
                        Menunggu
                    </td>

                    <td>
                        <button>
                            Setujui
                        </button>

                        <button>
                            Tolak
                        </button>
                    </td>

                </tr>

                </tbody>


            </table>

        </div>
    )
}


export default Pengajuan;