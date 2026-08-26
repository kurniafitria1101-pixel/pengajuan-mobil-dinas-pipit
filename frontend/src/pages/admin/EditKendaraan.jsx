import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


function EditKendaraan(){

    const { id } = useParams();


    const [form, setForm] = useState({

        plat_nomor:"",
        merk:"",
        tipe:"",
        tahun:"",
        warna:"",
        kapasitas:"",
        estimasi_biaya_harian:"",
        status:""

    });



    useEffect(()=>{

        getMobil();

    },[]);



    const getMobil = async()=>{

        try{

            const response = await api.get(`/mobil/${id}`);

            setForm(response.data);


        }catch(error){

            console.log(error);

        }

    };



    const handleChange = (e)=>{

        setForm({

            ...form,
            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = async(e)=>{

        e.preventDefault();


        try{

            await api.put(
                `/mobil/${id}`,
                form
            );


            alert("Kendaraan berhasil diupdate");


            window.location.href="/admin/kendaraan";


        }catch(error){

            console.log(error);


            alert(
                error.response?.data?.message ||
                "Gagal update kendaraan"
            );

        }

    };



    return(

        <div>

            <BackButton
                to="/admin/kendaraan"
                label="Kembali ke Kendaraan"
            />


            <div
                style={{
                    marginBottom: "24px"
                }}
            >

                <div
                    style={{
                        fontSize: "13px",
                        fontWeight: "600",
                        color: "#2563eb",
                        marginBottom: "7px",
                        letterSpacing: "0.3px"
                    }}
                >
                    MASTER DATA
                </div>

                <h1
                    style={{
                        margin: 0,
                        fontSize: "32px",
                        fontWeight: "700",
                        color: "#0f172a",
                        lineHeight: "1.2"
                    }}
                >
                    Edit Kendaraan
                </h1>

                <p
                    style={{
                        margin: "8px 0 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    Perbarui data kendaraan dinas
                </p>

            </div>


            <form onSubmit={handleSubmit}>


                <label>
                    Plat Nomor
                </label>
                <br/>

                <input
                    name="plat_nomor"
                    value={form.plat_nomor}
                    onChange={handleChange}
                />

                <br/><br/>




                <label>
                    Merk
                </label>
                <br/>

                <input
                    name="merk"
                    value={form.merk}
                    onChange={handleChange}
                />


                <br/><br/>




                <label>
                    Tipe
                </label>

                <br/>

                <input
                    name="tipe"
                    value={form.tipe}
                    onChange={handleChange}
                />


                <br/><br/>




                <label>
                    Tahun
                </label>

                <br/>

                <input
                    name="tahun"
                    value={form.tahun}
                    onChange={handleChange}
                />


                <br/><br/>




                <label>
                    Warna
                </label>

                <br/>

                <input
                    name="warna"
                    value={form.warna}
                    onChange={handleChange}
                />


                <br/><br/>




                <label>
                    Kapasitas
                </label>

                <br/>

                <input
                    name="kapasitas"
                    value={form.kapasitas}
                    onChange={handleChange}
                />


                <br/><br/>

                <label>
                    Status
                </label>

                <br/>

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >

                    <option value="Tersedia">
                        Tersedia
                    </option>


                    <option value="Dipakai">
                        Dipakai
                    </option>


                    <option value="Servis">
                        Servis
                    </option>

                </select>


                <br/><br/>




                <label>
                    Biaya Harian
                </label>

                <br/>

                <input
                    name="estimasi_biaya_harian"
                    value={form.estimasi_biaya_harian}
                    onChange={handleChange}
                />


                <br/><br/>




                <button type="submit">

                    Simpan Perubahan

                </button>


            </form>


        </div>

    );

}


export default EditKendaraan;