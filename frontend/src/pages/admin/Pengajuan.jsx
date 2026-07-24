import { useEffect, useState } from "react";
import api from "../../api/axios";


function Pengajuan(){

    const [data,setData] = useState([]);


    useEffect(()=>{

        getPengajuan();

    },[]);



    const getPengajuan = async()=>{

        try{

            const response = await api.get("/pengajuan");

            setData(response.data);

        }catch(error){

            console.log(error);

        }

    }

    const updateStatus = async(id, status)=>{


        const yakin = window.confirm(
            `Apakah yakin ingin ${status}?`
        );


        if(!yakin){
            return;
        }


        try{

            await api.put(
                `/pengajuan/status/${id}`,
                {
                    status: status
                }
            );


            alert("Status berhasil diubah");


            getPengajuan();


        }catch(error){

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Gagal mengubah status"
            );

        }

    };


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
                    <th>Mobil</th>
                    <th>Tujuan</th>
                    <th>Tanggal</th>
                    <th>Biaya</th>
                    <th>Status</th>
                    <th>Aksi</th>
                </tr>

                </thead>


                <tbody>

                {
                    data.map((item,index)=>(

                        <tr key={item.id_pengajuan}>

                            <td>
                                {index+1}
                            </td>


                            <td>
                                {item.nama_lengkap}
                            </td>


                            <td>
                                {item.merk} {item.tipe}
                            </td>


                            <td>
                                {item.tujuan}
                            </td>


                            <td>
                                {
                                    new Date(item.tanggal_berangkat)
                                        .toLocaleDateString("id-ID")
                                }
                            </td>


                            <td>
                                Rp {
                                Number(item.estimasi_biaya)
                                    .toLocaleString("id-ID")
                            }
                            </td>


                            <td>

   <span
       style={{
           padding:"6px 12px",
           borderRadius:"6px",
           backgroundColor:
               item.status === "Disetujui"
                   ? "#16A34A"
                   : item.status === "Ditolak"
                       ? "#DC2626"
                       : "#D97706",
           color:"white",
           fontWeight:"bold",
           fontSize:"13px"
       }}
   >
        {item.status}
    </span>

                            </td>


                            <td>

                                {
                                    item.status === "Menunggu" ? (

                                        <div
                                            style={{
                                                display:"flex",
                                                gap:"5px",
                                                justifyContent:"center"
                                            }}
                                        >

                                            <button
                                                style={{
                                                    backgroundColor:"#16A34A",
                                                    color:"white",
                                                    border:"none",
                                                    padding:"5px 10px",
                                                    borderRadius:"5px",
                                                    cursor:"pointer"
                                                }}
                                                onClick={() =>
                                                    updateStatus(
                                                        item.id_pengajuan,
                                                        "Disetujui"
                                                    )
                                                }
                                            >
                                                Setujui
                                            </button>


                                            <button
                                                style={{
                                                    backgroundColor:"#DC2626",
                                                    color:"white",
                                                    border:"none",
                                                    padding:"5px 10px",
                                                    borderRadius:"5px",
                                                    cursor:"pointer"
                                                }}
                                                onClick={() =>
                                                    updateStatus(
                                                        item.id_pengajuan,
                                                        "Ditolak"
                                                    )
                                                }
                                            >
                                                Tolak
                                            </button>


                                        </div>

                                    ) : (

                                        <span>
                                            Selesai
                                        </span>

                                    )

                                }

                            </td>
                        </tr>

                    ))
                }


                </tbody>


            </table>


        </div>

    )

}


export default Pengajuan;