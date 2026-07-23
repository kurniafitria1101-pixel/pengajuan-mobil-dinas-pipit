import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";


function Kendaraan() {

    const [mobil, setMobil] = useState([]);



    useEffect(() => {

        getMobil();

    }, []);



    const getMobil = async () => {

        try {

            const response = await api.get("/mobil");

            setMobil(response.data);

        } catch (error) {

            console.log(error);

        }

    };


    const handleDelete = async(id)=>{

        const confirmDelete = window.confirm(
            "Yakin ingin menghapus kendaraan ini?"
        );


        if(!confirmDelete){
            return;
        }


        try{

            await api.delete(`/mobil/${id}`);


            alert("Kendaraan berhasil dihapus");


            getMobil();


        }catch(error){

            console.log(error);


            alert(
                error.response?.data?.message ||
                "Gagal menghapus kendaraan"
            );

        }

    };



    return (

        <div>

            <h1>
                Data Kendaraan
            </h1>



            <Link to="/admin/tambah-kendaraan">

                <button>
                    + Tambah Kendaraan
                </button>

            </Link>



            <br />
            <br />



            <table border="1" width="100%">

                <thead>

                <tr>

                    <th>No</th>

                    <th>Plat Nomor</th>

                    <th>Merk</th>

                    <th>Tipe</th>

                    <th>Tahun</th>

                    <th>Warna</th>

                    <th>Kapasitas</th>

                    <th>Biaya Harian</th>

                    <th>Status</th>
                    <th>Aksi</th>

                </tr>

                </thead>



                <tbody>


                {
                    mobil.map((item, index) => (

                        <tr key={item.id_mobil}>


                            <td>
                                {index + 1}
                            </td>



                            <td>
                                {item.plat_nomor}
                            </td>



                            <td>
                                {item.merk}
                            </td>



                            <td>
                                {item.tipe}
                            </td>



                            <td>
                                {item.tahun}
                            </td>



                            <td>
                                {item.warna}
                            </td>



                            <td>
                                {item.kapasitas}
                            </td>



                            <td>
                                Rp {item.estimasi_biaya_harian}
                            </td>



                            <td>
                                {item.status}
                            </td>

                            <td>

                                <Link to={`/admin/edit-kendaraan/${item.id_mobil}`}>
                                    Edit
                                </Link>


                                {" | "}


                                <button
                                    onClick={() => handleDelete(item.id_mobil)}
                                >
                                    Hapus
                                </button>

                            </td>


                        </tr>

                    ))
                }


                </tbody>


            </table>


        </div>

    );

}


export default Kendaraan;