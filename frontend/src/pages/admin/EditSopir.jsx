import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


function EditSopir(){

    const {id} = useParams();

    const navigate = useNavigate();


    const [form,setForm] = useState({

        nama_sopir:"",
        no_hp:"",
        alamat:"",
        no_sim:"",
        status:""

    });



    useEffect(()=>{

        getSopir();

    },[]);



    const getSopir = async()=>{

        try{

            const response = await api.get(
                `/sopir/${id}`
            );


            setForm(response.data);


        }catch(error){

            console.log(error);

        }

    };




    const handleChange=(e)=>{


        setForm({

            ...form,

            [e.target.name]:e.target.value

        });


    };





    const handleSubmit=async(e)=>{


        e.preventDefault();


        try{


            await api.put(
                `/sopir/${id}`,
                form
            );


            alert(
                "Sopir berhasil diupdate"
            );


            navigate("/admin/sopir");



        }catch(error){


            console.log(error);

            alert(
                "Gagal update sopir"
            );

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
                    Edit Sopir
                </h1>

                <p
                    style={{
                        margin: "8px 0 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    Perbarui data sopir kendaraan dinas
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
                        marginBottom:"20px"
                    }}
                >

                    <label>
                        Status
                    </label>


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
                        width:"100%",
                        padding:"12px",
                        background:"#211b8f",
                        color:"white",
                        border:"none",
                        borderRadius:"8px"
                    }}

                >

                    Simpan Perubahan

                </button>



            </form>



        </div>

    );

}


export default EditSopir;