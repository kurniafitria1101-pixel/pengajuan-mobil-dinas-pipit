import { useState } from "react";
import api from "../../api/axios";


function TambahKendaraan(){

    const [form, setForm] = useState({

        plat_nomor:"",
        merk:"",
        tipe:"",
        tahun:"",
        warna:"",
        kapasitas:"",
        estimasi_biaya_harian:"",
        status:"Tersedia"

    });



    const handleChange = (e)=>{

        setForm({

            ...form,
            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = async(e)=>{

        e.preventDefault();


        try{

            await api.post("/mobil", form);


            alert("Kendaraan berhasil ditambahkan");


            window.location.href="/admin/kendaraan";


        }catch(error){

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Gagal menambahkan kendaraan"
            );

        }

    };



    return(

        <div>

            <h1>
                Tambah Kendaraan
            </h1>


            <form onSubmit={handleSubmit}>


                <div>

                    <label>
                        Plat Nomor
                    </label>

                    <br/>

                    <input
                        name="plat_nomor"
                        onChange={handleChange}
                    />

                </div>



                <br/>



                <div>

                    <label>
                        Merk
                    </label>

                    <br/>

                    <input
                        name="merk"
                        onChange={handleChange}
                    />

                </div>



                <br/>



                <div>

                    <label>
                        Tipe
                    </label>

                    <br/>

                    <input
                        name="tipe"
                        onChange={handleChange}
                    />

                </div>



                <br/>



                <div>

                    <label>
                        Tahun
                    </label>

                    <br/>

                    <input
                        name="tahun"
                        type="number"
                        onChange={handleChange}
                    />

                </div>


                <br/>

                <div>

                    <label>
                        Warna
                    </label>

                    <br/>

                    <input
                        name="warna"
                        onChange={handleChange}
                    />

                </div>



                <br/>



                <div>

                    <label>
                        Kapasitas
                    </label>

                    <br/>

                    <input
                        name="kapasitas"
                        type="number"
                        onChange={handleChange}
                    />

                </div>


                <br/>

                <div>

                    <label>
                        Estimasi Biaya Harian
                    </label>

                    <br/>

                    <input
                        name="estimasi_biaya_harian"
                        type="number"
                        onChange={handleChange}
                    />

                </div>



                <br/>



                <button type="submit">

                    Simpan

                </button>


            </form>


        </div>

    );

}


export default TambahKendaraan;