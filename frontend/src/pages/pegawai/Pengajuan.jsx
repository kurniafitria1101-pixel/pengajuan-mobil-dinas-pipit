import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";


function Pengajuan(){

    const [data, setData] = useState([]);

    const navigate = useNavigate();


    useEffect(()=>{

        getPengajuan();

    },[]);



    const getPengajuan = async()=>{

        try{

            const response = await api.get("/pengajuan/user");

            setData(response.data);


        }catch(error){

            console.log(error);

        }

    };



    const statusStyle = (status)=>{

        if(status === "Disetujui"){

            return {
                background:"#16a34a",
                color:"white",
                padding:"6px 12px",
                borderRadius:"6px"
            }

        }


        if(status === "Ditolak"){

            return {
                background:"#dc2626",
                color:"white",
                padding:"6px 12px",
                borderRadius:"6px"
            }

        }


        return {
            background:"#f59e0b",
            color:"white",
            padding:"6px 12px",
            borderRadius:"6px"
        }

    };




    return(

        <div>


            <h1
                style={{
                    textAlign:"center",
                    fontSize:"40px"
                }}
            >
                Pengajuan Rental Saya
            </h1>



            <div
                style={{
                    display:"flex",
                    justifyContent:"flex-end",
                    marginBottom:"20px"
                }}
            >

                <button
                    onClick={() =>
                        navigate("/pegawai/pengajuan/tambah")
                    }

                    style={{
                        background:"#211b8f",
                        color:"white",
                        border:"none",
                        padding:"10px 20px",
                        borderRadius:"8px",
                        cursor:"pointer"
                    }}
                >
                    + Buat Pengajuan
                </button>


            </div>





            <table
                border="1"
                width="90%"
                cellPadding="10"
                style={{
                    margin:"auto"
                }}
            >


                <thead>

                <tr>

                    <th>No</th>

                    <th>Kendaraan</th>

                    <th>Tujuan</th>

                    <th>Tanggal</th>

                    <th>Lama</th>

                    <th>Biaya</th>

                    <th>Status</th>

                    <th>Keterangan</th>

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

                                <br/>

                                s/d

                                <br/>

                                {
                                    new Date(item.tanggal_kembali)
                                        .toLocaleDateString("id-ID")
                                }

                            </td>



                            <td>
                                {item.lama_penggunaan} Hari
                            </td>




                            <td>

                                Rp {
                                Number(item.estimasi_biaya)
                                    .toLocaleString("id-ID")
                            }

                            </td>




                            <td>

                                <span
                                    style={
                                        statusStyle(item.status)
                                    }
                                >
                                    {item.status}
                                </span>


                            </td>



                            <td>

                                {
                                    item.status === "Menunggu"
                                    &&
                                    "Menunggu persetujuan admin"
                                }


                                {
                                    item.status === "Disetujui"
                                    &&
                                    "Pengajuan diterima"
                                }


                                {
                                    item.status === "Ditolak"
                                    &&
                                    "Pengajuan ditolak"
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