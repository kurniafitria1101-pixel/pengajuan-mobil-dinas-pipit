import { useEffect, useState } from "react";
import api from "../../api/axios";


function TambahPengajuan(){

    const [mobil, setMobil] = useState([]);

    const [id_mobil, setIdMobil] = useState("");

    const [unit_kerja, setUnitKerja] = useState("");
    const [tujuan, setTujuan] = useState("");
    const [keperluan, setKeperluan] = useState("");

    const [tanggal_berangkat, setTanggalBerangkat] = useState("");
    const [tanggal_kembali, setTanggalKembali] = useState("");



    useEffect(()=>{

        getMobil();

    },[]);



    const getMobil = async()=>{

        try{

            const response = await api.get("/mobil");

            setMobil(response.data);


        }catch(error){

            console.log(error);

        }

    };



    const handleSubmit = async(e)=>{

        e.preventDefault();


        const user = JSON.parse(
            localStorage.getItem("user")
        );


        try{


            const response = await api.post("/pengajuan",{

                id_user: user.id_user,

                id_mobil,
                unit_kerja,
                tujuan,
                keperluan,

                tanggal_berangkat,
                tanggal_kembali,

                butuh_sopir:"Tidak",
                id_sopir:null,
                jumlah_penumpang:1

            });



            alert("Pengajuan berhasil dikirim");


            console.log(response.data);



        }catch(error){


            console.log(error);


            alert(
                error.response?.data?.message ||
                "Gagal membuat pengajuan"
            );


        }

    };



    return(

        <div>


            <h1>
                Tambah Pengajuan Rental
            </h1>



            <form onSubmit={handleSubmit}>


                <div>

                    <label>
                        Pilih Kendaraan
                    </label>


                    <br/>


                    <select
                        value={id_mobil}
                        onChange={(e)=>setIdMobil(e.target.value)}
                    >


                        <option value="">
                            Pilih Kendaraan
                        </option>



                        {
                            mobil.map((item)=>(

                                <option
                                    key={item.id_mobil}
                                    value={item.id_mobil}
                                >

                                    {item.merk} {item.tipe} - {item.plat_nomor}

                                </option>

                            ))
                        }


                    </select>


                </div>



                <br/>



                <div>

                    <label>
                        Unit Kerja
                    </label>


                    <br/>


                    <input
                        type="text"
                        value={unit_kerja}
                        onChange={(e)=>
                            setUnitKerja(e.target.value)
                        }
                    />


                </div>



                <br/>



                <div>

                    <label>
                        Tanggal Berangkat
                    </label>


                    <br/>


                    <input
                        type="date"
                        value={tanggal_berangkat}
                        onChange={(e)=>
                            setTanggalBerangkat(e.target.value)
                        }
                    />


                </div>



                <br/>



                <div>

                    <label>
                        Tanggal Kembali
                    </label>


                    <br/>


                    <input
                        type="date"
                        value={tanggal_kembali}
                        onChange={(e)=>
                            setTanggalKembali(e.target.value)
                        }
                    />


                </div>



                <br/>



                <div>

                    <label>
                        Tujuan
                    </label>


                    <br/>


                    <input
                        type="text"
                        value={tujuan}
                        onChange={(e)=>
                            setTujuan(e.target.value)
                        }
                    />


                </div>



                <br/>



                <div>

                    <label>
                        Keperluan
                    </label>


                    <br/>


                    <textarea

                        value={keperluan}

                        onChange={(e)=>
                            setKeperluan(e.target.value)
                        }

                    />


                </div>



                <br/>



                <button type="submit">

                    Kirim Pengajuan

                </button>



            </form>



        </div>

    );

}


export default TambahPengajuan;