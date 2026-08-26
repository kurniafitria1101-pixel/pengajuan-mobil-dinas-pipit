import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


function TambahSopir(){


    const navigate = useNavigate();


    const [form,setForm]=useState({

        nama_sopir:"",
        no_hp:"",
        alamat:"",
        no_sim:"",
        status:"Tersedia"

    });



    const handleChange=(e)=>{

        setForm({

            ...form,

            [e.target.name]:e.target.value

        });

    };



    const simpan=async(e)=>{

        e.preventDefault();


        try{


            await api.post("/sopir",form);


            alert("Sopir berhasil ditambahkan");


            navigate("/admin/sopir");


        }catch(error){

            console.log(error);

            alert("Gagal menambah sopir");

        }


    };



    return(

        <div>


            <BackButton
                to="/admin/sopir"
                label="Kembali ke Sopir"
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
                    Tambah Sopir
                </h1>

                <p
                    style={{
                        margin: "8px 0 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    Tambahkan data sopir kendaraan dinas
                </p>

            </div>


            <form onSubmit={simpan}>


                {
                    [
                        ["nama_sopir","Nama Sopir"],
                        ["no_hp","No HP"],
                        ["alamat","Alamat"],
                        ["no_sim","No SIM"]

                    ].map((item)=>(

                        <div
                            key={item[0]}
                            style={{
                                marginBottom:"15px"
                            }}
                        >

                            <label>
                                {item[1]}
                            </label>


                            <input

                                name={item[0]}

                                value={form[item[0]]}

                                onChange={handleChange}

                                style={{
                                    width:"100%",
                                    padding:"10px"
                                }}

                            />


                        </div>

                    ))

                }

                <div
                    style={{
                        marginBottom:"15px"
                    }}
                >

                    <label>
                        Status
                    </label>

                    <br/>

                    <select

                        name="status"

                        value={form.status}

                        onChange={handleChange}

                        style={{
                            width:"100%",
                            padding:"10px"
                        }}

                    >

                        <option value="Tersedia">
                            Tersedia
                        </option>

                        <option value="Bertugas">
                            Bertugas
                        </option>

                        <option value="Cuti">
                            Cuti
                        </option>


                    </select>


                </div>



                <button
                    type="submit"
                    style={{
                        background:"#211b8f",
                        color:"white",
                        padding:"10px 20px",
                        border:"none"
                    }}
                >
                    Simpan
                </button>


            </form>


        </div>

    );


}


export default TambahSopir;