import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


function TambahKendaraan(){

    const navigate = useNavigate();


    const [form,setForm] = useState({

        plat_nomor:"",
        merk:"",
        tipe:"",
        tahun:"",
        warna:"",
        kapasitas:""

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


            await api.post(
                "/mobil",
                form
            );


            alert("Kendaraan berhasil ditambahkan");


            navigate("/admin/kendaraan");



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


            <BackButton
                to="/admin/kendaraan"
                label="Kembali ke Kendaraan"
            />


            <div
                style={{
                    marginBottom: "28px"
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
                    Tambah Kendaraan
                </h1>

                <p
                    style={{
                        margin: "8px 0 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    Tambahkan data kendaraan dinas
                </p>

            </div>


            <form
                onSubmit={handleSubmit}

                style={{
                    width:"500px",
                    margin:"auto"
                }}
            >



                {
                    [

                        {
                            label:"Plat Nomor",
                            name:"plat_nomor"
                        },

                        {
                            label:"Merk",
                            name:"merk"
                        },

                        {
                            label:"Tipe",
                            name:"tipe"
                        },

                        {
                            label:"Tahun",
                            name:"tahun"
                        },

                        {
                            label:"Warna",
                            name:"warna"
                        },

                        {
                            label:"Kapasitas",
                            name:"kapasitas"
                        }


                    ].map((item)=>(


                        <div
                            key={item.name}

                            style={{
                                marginBottom:"20px"
                            }}
                        >


                            <label>

                                {item.label}

                            </label>



                            <input

                                type="text"

                                name={item.name}

                                value={form[item.name]}

                                onChange={handleChange}


                                style={{

                                    width:"100%",

                                    padding:"12px",

                                    marginTop:"8px",

                                    border:"1px solid #cbd5e1",

                                    borderRadius:"8px",

                                    boxSizing:"border-box"

                                }}

                            />



                        </div>


                    ))

                }




                <button

                    type="submit"


                    style={{

                        width:"100%",

                        background:"#211b8f",

                        color:"white",

                        padding:"12px",

                        border:"none",

                        borderRadius:"8px",

                        cursor:"pointer",

                        fontSize:"16px"

                    }}

                >

                    Simpan


                </button>



            </form>



        </div>


    )

}


export default TambahKendaraan;