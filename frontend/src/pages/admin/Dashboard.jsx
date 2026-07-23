import { useEffect, useState } from "react";
import api from "../../api/axios";


function Dashboard(){

    const [data, setData] = useState({});


    useEffect(()=>{

        getDashboard();

    },[]);



    const getDashboard = async()=>{

        try {

            const response = await api.get("/dashboard");

            setData(response.data);


        } catch(error){

            console.log(error);

        }

    };



    return (

        <div>

            <h1>
                Dashboard Admin
            </h1>


            <p>
                Sistem Informasi Rental Mobil Dinas
            </p>



            <div
                style={{
                    display:"grid",
                    gridTemplateColumns:"repeat(3, 1fr)",
                    gap:"20px",
                    marginTop:"30px"
                }}
            >


                <Card
                    title="Total Mobil"
                    value={data.total_mobil}
                />


                <Card
                    title="Total Sopir"
                    value={data.total_sopir}
                />


                <Card
                    title="Total Pengajuan"
                    value={data.total_pengajuan}
                />


                <Card
                    title="Menunggu"
                    value={data.menunggu}
                />


                <Card
                    title="Disetujui"
                    value={data.disetujui}
                />


                <Card
                    title="Ditolak"
                    value={data.ditolak}
                />


            </div>


        </div>

    );

}



function Card({title,value}){


    return (

        <div
            style={{
                border:"1px solid #ddd",
                padding:"20px",
                borderRadius:"10px",
                textAlign:"center"
            }}
        >

            <h3>
                {title}
            </h3>


            <h1>
                {value ?? 0}
            </h1>


        </div>

    );

}



export default Dashboard;