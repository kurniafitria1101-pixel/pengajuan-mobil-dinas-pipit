import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


function Kendaraan() {

    const navigate = useNavigate();


    // =========================================
    // STATE
    // =========================================

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // "Semua" | "Tersedia" | "Dipakai"
    const [statusFilter, setStatusFilter] = useState("Semua");



    // =========================================
    // GET DATA KENDARAAN
    // =========================================

    useEffect(() => {

        getKendaraan();

    }, []);



    const getKendaraan = async () => {

        try {

            setLoading(true);

            setError("");


            const response =
                await api.get("/mobil");


            setData(response.data || []);


        } catch (error) {

            console.log(error);


            setError(
                error.response?.data?.message ||
                "Gagal mengambil data kendaraan."
            );


        } finally {

            setLoading(false);

        }

    };



    // =========================================
    // HAPUS KENDARAAN
    // =========================================

    const handleDelete = async (id) => {

        const kendaraan =
            data.find(
                item =>
                    item.id_mobil === id
            );


        const namaKendaraan =
            kendaraan
                ? `${kendaraan.merk} ${kendaraan.tipe}`
                : "kendaraan ini";


        const yakin = window.confirm(

            `Apakah Anda yakin ingin menghapus ${namaKendaraan}?`

        );


        if (!yakin) {

            return;

        }



        try {

            await api.delete(
                `/mobil/${id}`
            );


            alert(
                "Kendaraan berhasil dihapus."
            );


            getKendaraan();


        } catch (error) {

            console.log(error);


            alert(

                error.response?.data?.message ||

                "Gagal menghapus kendaraan."

            );

        }

    };



    // =========================================
    // FILTER STATUS
    // =========================================

    const filteredData = useMemo(() => {

        if (statusFilter === "Semua") {
            return data;
        }

        return data.filter(
            item => item.status === statusFilter
        );

    }, [data, statusFilter]);


    // =========================================
    // STATUS STYLE
    // =========================================

    const getStatusStyle = (status) => {

        if (status === "Tersedia") {

            return {

                background: "#dcfce7",

                color: "#15803d",

                border:
                    "1px solid #bbf7d0"

            };

        }


        if (status === "Dipakai") {

            return {

                background: "#fee2e2",

                color: "#b91c1c",

                border:
                    "1px solid #fecaca"

            };

        }


        return {

            background: "#fef3c7",

            color: "#b45309",

            border:
                "1px solid #fde68a"

        };

    };



    // =========================================
    // LOADING
    // =========================================

    if (loading) {

        return (

            <div
                style={{
                    minHeight: "500px",

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center"
                }}
            >

                <div
                    style={{
                        textAlign: "center",

                        color: "#64748b"
                    }}
                >

                    <div
                        style={{
                            fontSize: "32px",

                            marginBottom: "10px"
                        }}
                    >
                        ⏳
                    </div>


                    <div
                        style={{
                            fontSize: "14px",

                            fontWeight: "600"
                        }}
                    >
                        Memuat data kendaraan...
                    </div>

                </div>

            </div>

        );

    }



    // =========================================
    // MAIN
    // =========================================

    return (

        <div
            style={{
                width: "100%",

                boxSizing: "border-box",

                paddingBottom: "40px"
            }}
        >


            {/* ================================= */}
            {/* BACK BUTTON */}
            {/* ================================= */}

            <BackButton
                to="/admin/dashboard"
                label="Kembali ke Dashboard"
            />


            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div
                style={{
                    marginBottom: "25px"
                }}
            >

                <div
                    style={{
                        display: "flex",

                        justifyContent:
                            "space-between",

                        alignItems: "flex-end",

                        gap: "20px",

                        flexWrap: "wrap"
                    }}
                >


                    {/* TITLE */}

                    <div>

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
                            Data Kendaraan
                        </h1>


                        <p
                            style={{
                                margin:
                                    "8px 0 0 0",

                                color: "#64748b",

                                fontSize: "14px"
                            }}
                        >
                            Kelola data kendaraan operasional dinas pemerintahan
                        </p>

                    </div>



                    {/* BUTTON TAMBAH */}

                    <button

                        onClick={() =>
                            navigate(
                                "/admin/tambah-kendaraan"
                            )
                        }

                        style={{
                            display: "flex",

                            alignItems: "center",

                            gap: "8px",

                            background: "#1d4ed8",

                            color: "white",

                            border: "none",

                            padding:
                                "11px 16px",

                            borderRadius: "8px",

                            fontSize: "13px",

                            fontWeight: "600",

                            cursor: "pointer",

                            boxShadow:
                                "0 3px 8px rgba(29,78,216,0.20)"
                        }}
                    >

                        <span
                            style={{
                                fontSize: "16px"
                            }}
                        >
                            +
                        </span>

                        Tambah Kendaraan

                    </button>

                </div>

            </div>



            {/* ================================= */}
            {/* ERROR */}
            {/* ================================= */}

            {error && (

                <div
                    style={{
                        background: "#fef2f2",

                        border:
                            "1px solid #fecaca",

                        color: "#b91c1c",

                        padding:
                            "13px 15px",

                        borderRadius: "10px",

                        marginBottom: "20px",

                        fontSize: "14px"
                    }}
                >

                    ⚠️ {error}

                </div>

            )}



            {/* ================================= */}
            {/* SUMMARY */}
            {/* ================================= */}

            <div
                style={{
                    display: "grid",

                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(200px, 1fr))",

                    gap: "16px",

                    marginBottom: "22px"
                }}
            >


                <SummaryCard

                    icon="🚗"

                    title="Total Kendaraan"

                    value={data.length}

                    background="#eff6ff"

                    color="#2563eb"

                    active={statusFilter === "Semua"}

                    onClick={() => setStatusFilter("Semua")}

                />


                <SummaryCard

                    icon="✓"

                    title="Kendaraan Tersedia"

                    value={
                        data.filter(
                            item =>
                                item.status ===
                                "Tersedia"
                        ).length
                    }

                    background="#f0fdf4"

                    color="#16a34a"

                    active={statusFilter === "Tersedia"}

                    onClick={() => setStatusFilter("Tersedia")}

                />


                <SummaryCard

                    icon="●"

                    title="Sedang Dipakai"

                    value={
                        data.filter(
                            item =>
                                item.status ===
                                "Dipakai"
                        ).length
                    }

                    background="#fef2f2"

                    color="#dc2626"

                    active={statusFilter === "Dipakai"}

                    onClick={() => setStatusFilter("Dipakai")}

                />

            </div>



            {/* ================================= */}
            {/* TABLE CARD */}
            {/* ================================= */}

            <div
                style={{
                    background: "white",

                    border:
                        "1px solid #e2e8f0",

                    borderRadius: "14px",

                    boxShadow:
                        "0 4px 15px rgba(15,23,42,0.05)",

                    overflow: "hidden"
                }}
            >


                {/* TABLE HEADER */}

                <div
                    style={{
                        padding:
                            "19px 22px",

                        borderBottom:
                            "1px solid #e2e8f0",

                        display: "flex",

                        alignItems: "center",

                        justifyContent:
                            "space-between",

                        gap: "15px",

                        flexWrap: "wrap"
                    }}
                >

                    <div>

                        <h2
                            style={{
                                margin: 0,

                                fontSize: "18px",

                                fontWeight: "700",

                                color: "#0f172a"
                            }}
                        >
                            Daftar Kendaraan
                        </h2>


                        <p
                            style={{
                                margin:
                                    "5px 0 0 0",

                                fontSize: "13px",

                                color: "#64748b"
                            }}
                        >
                            Menampilkan {filteredData.length} dari {data.length} kendaraan
                        </p>

                    </div>



                    <div
                        style={{
                            background: "#eff6ff",

                            color: "#1d4ed8",

                            padding:
                                "8px 12px",

                            borderRadius: "8px",

                            fontSize: "13px",

                            fontWeight: "600"
                        }}
                    >

                        {filteredData.length} Kendaraan

                    </div>

                </div>



                {/* ================================= */}
                {/* TABLE */}
                {/* ================================= */}

                <div
                    style={{
                        overflowX: "auto"
                    }}
                >

                    <table
                        style={{
                            width: "100%",

                            borderCollapse:
                                "collapse",

                            minWidth: "850px"
                        }}
                    >

                        <thead>

                        <tr
                            style={{
                                background:
                                    "#f8fafc"
                            }}
                        >

                            <th
                                style={{
                                    ...headerStyle,

                                    width: "55px",

                                    textAlign:
                                        "center"
                                }}
                            >
                                No
                            </th>


                            <th
                                style={
                                    headerStyle
                                }
                            >
                                Kendaraan
                            </th>


                            <th
                                style={
                                    headerStyle
                                }
                            >
                                Plat Nomor
                            </th>


                            <th
                                style={
                                    headerStyle
                                }
                            >
                                Tahun
                            </th>


                            <th
                                style={
                                    headerStyle
                                }
                            >
                                Warna
                            </th>


                            <th
                                style={
                                    headerStyle
                                }
                            >
                                Kapasitas
                            </th>


                            <th
                                style={{
                                    ...headerStyle,

                                    textAlign:
                                        "center"
                                }}
                            >
                                Status
                            </th>


                            <th
                                style={{
                                    ...headerStyle,

                                    textAlign:
                                        "center",

                                    width: "100px"
                                }}
                            >
                                Aksi
                            </th>

                        </tr>

                        </thead>



                        <tbody>


                        {
                            filteredData.length === 0

                                ? (

                                    <tr>

                                        <td
                                            colSpan="8"
                                            style={{
                                                padding:
                                                    "50px 20px",

                                                textAlign:
                                                    "center",

                                                color:
                                                    "#64748b"
                                            }}
                                        >

                                            <div
                                                style={{
                                                    fontSize:
                                                        "30px",

                                                    marginBottom:
                                                        "8px"
                                                }}
                                            >
                                                🚗
                                            </div>


                                            <div
                                                style={{
                                                    fontSize:
                                                        "14px",

                                                    fontWeight:
                                                        "600"
                                                }}
                                            >
                                                {
                                                    data.length === 0
                                                        ? "Belum ada data kendaraan"
                                                        : statusFilter === "Tersedia"
                                                            ? "Belum ada kendaraan yang tersedia."
                                                            : statusFilter === "Dipakai"
                                                                ? "Belum ada kendaraan yang sedang dipakai."
                                                                : "Tidak ada data yang sesuai dengan filter."
                                                }
                                            </div>


                                            {
                                                data.length === 0 && (

                                                    <div
                                                        style={{
                                                            fontSize:
                                                                "12px",

                                                            marginTop:
                                                                "4px"
                                                        }}
                                                    >
                                                        Silakan tambahkan kendaraan baru.
                                                    </div>

                                                )
                                            }

                                        </td>

                                    </tr>

                                )

                                : (

                                    filteredData.map(
                                        (
                                            item,
                                            index
                                        ) => (

                                            <tr
                                                key={
                                                    item.id_mobil
                                                }

                                                style={{
                                                    borderBottom:
                                                        "1px solid #e2e8f0"
                                                }}
                                            >


                                                {/* NO */}

                                                <td
                                                    style={{
                                                        ...cellStyle,

                                                        textAlign:
                                                            "center",

                                                        color:
                                                            "#64748b",

                                                        fontWeight:
                                                            "600"
                                                    }}
                                                >
                                                    {
                                                        index +
                                                        1
                                                    }
                                                </td>



                                                {/* KENDARAAN */}

                                                <td
                                                    style={
                                                        cellStyle
                                                    }
                                                >

                                                    <div
                                                        style={{
                                                            display:
                                                                "flex",

                                                            alignItems:
                                                                "center",

                                                            gap:
                                                                "10px"
                                                        }}
                                                    >

                                                        <div
                                                            style={{
                                                                width:
                                                                    "38px",

                                                                height:
                                                                    "38px",

                                                                borderRadius:
                                                                    "9px",

                                                                background:
                                                                    "#eff6ff",

                                                                display:
                                                                    "flex",

                                                                alignItems:
                                                                    "center",

                                                                justifyContent:
                                                                    "center",

                                                                fontSize:
                                                                    "18px",

                                                                flexShrink:
                                                                    0
                                                            }}
                                                        >
                                                            🚗
                                                        </div>


                                                        <div>

                                                            <div
                                                                style={{
                                                                    fontWeight:
                                                                        "700",

                                                                    color:
                                                                        "#334155",

                                                                    fontSize:
                                                                        "13px"
                                                                }}
                                                            >

                                                                {
                                                                    item.merk
                                                                }

                                                            </div>


                                                            <div
                                                                style={{
                                                                    color:
                                                                        "#64748b",

                                                                    fontSize:
                                                                        "12px",

                                                                    marginTop:
                                                                        "3px"
                                                                }}
                                                            >

                                                                {
                                                                    item.tipe
                                                                }

                                                            </div>

                                                        </div>

                                                    </div>

                                                </td>



                                                {/* PLAT NOMOR */}

                                                <td
                                                    style={
                                                        cellStyle
                                                    }
                                                >

                                                        <span
                                                            style={{
                                                                display:
                                                                    "inline-block",

                                                                background:
                                                                    "#f8fafc",

                                                                border:
                                                                    "1px solid #e2e8f0",

                                                                borderRadius:
                                                                    "6px",

                                                                padding:
                                                                    "5px 9px",

                                                                fontWeight:
                                                                    "700",

                                                                fontSize:
                                                                    "12px",

                                                                color:
                                                                    "#334155",

                                                                letterSpacing:
                                                                    "0.5px"
                                                            }}
                                                        >

                                                            {
                                                                item.plat_nomor
                                                            }

                                                        </span>

                                                </td>



                                                {/* TAHUN */}

                                                <td
                                                    style={
                                                        cellStyle
                                                    }
                                                >

                                                    {
                                                        item.tahun
                                                    }

                                                </td>



                                                {/* WARNA */}

                                                <td
                                                    style={
                                                        cellStyle
                                                    }
                                                >

                                                    {
                                                        item.warna
                                                    }

                                                </td>



                                                {/* KAPASITAS */}

                                                <td
                                                    style={
                                                        cellStyle
                                                    }
                                                >

                                                        <span
                                                            style={{
                                                                color:
                                                                    "#475569",

                                                                fontSize:
                                                                    "13px"
                                                            }}
                                                        >

                                                            {
                                                                item.kapasitas
                                                            }

                                                            {" "}
                                                            Orang

                                                        </span>

                                                </td>



                                                {/* STATUS */}

                                                <td
                                                    style={{
                                                        ...cellStyle,

                                                        textAlign:
                                                            "center"
                                                    }}
                                                >

                                                        <span
                                                            style={{
                                                                ...getStatusStyle(
                                                                    item.status
                                                                ),

                                                                display:
                                                                    "inline-block",

                                                                padding:
                                                                    "6px 11px",

                                                                borderRadius:
                                                                    "20px",

                                                                fontSize:
                                                                    "11px",

                                                                fontWeight:
                                                                    "700",

                                                                whiteSpace:
                                                                    "nowrap"
                                                            }}
                                                        >

                                                            {
                                                                item.status ===
                                                                "Tersedia"
                                                                    ? "✓ "
                                                                    : "● "
                                                            }

                                                            {
                                                                item.status
                                                            }

                                                        </span>

                                                </td>



                                                {/* AKSI */}

                                                <td
                                                    style={{
                                                        ...cellStyle,

                                                        textAlign:
                                                            "center"
                                                    }}
                                                >

                                                    <div
                                                        style={{
                                                            display:
                                                                "flex",

                                                            justifyContent:
                                                                "center",

                                                            alignItems:
                                                                "center",

                                                            gap:
                                                                "7px"
                                                        }}
                                                    >


                                                        {/* EDIT */}

                                                        <button

                                                            title="Edit kendaraan"

                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/edit-kendaraan/${item.id_mobil}`
                                                                )
                                                            }

                                                            style={{
                                                                width:
                                                                    "34px",

                                                                height:
                                                                    "34px",

                                                                border:
                                                                    "none",

                                                                borderRadius:
                                                                    "7px",

                                                                background:
                                                                    "#2563eb",

                                                                color:
                                                                    "white",

                                                                cursor:
                                                                    "pointer",

                                                                display:
                                                                    "flex",

                                                                alignItems:
                                                                    "center",

                                                                justifyContent:
                                                                    "center",

                                                                fontSize:
                                                                    "15px"
                                                            }}
                                                        >
                                                            ✎
                                                        </button>



                                                        {/* HAPUS */}

                                                        <button

                                                            title="Hapus kendaraan"

                                                            onClick={() =>
                                                                handleDelete(
                                                                    item.id_mobil
                                                                )
                                                            }

                                                            style={{
                                                                width:
                                                                    "34px",

                                                                height:
                                                                    "34px",

                                                                border:
                                                                    "none",

                                                                borderRadius:
                                                                    "7px",

                                                                background:
                                                                    "#dc2626",

                                                                color:
                                                                    "white",

                                                                cursor:
                                                                    "pointer",

                                                                display:
                                                                    "flex",

                                                                alignItems:
                                                                    "center",

                                                                justifyContent:
                                                                    "center",

                                                                fontSize:
                                                                    "15px"
                                                            }}
                                                        >
                                                            🗑
                                                        </button>

                                                    </div>

                                                </td>


                                            </tr>

                                        )
                                    )

                                )

                        }

                        </tbody>

                    </table>

                </div>


            </div>



            {/* ================================= */}
            {/* FOOTER */}
            {/* ================================= */}

            <div
                style={{
                    marginTop: "17px",

                    display: "flex",

                    justifyContent:
                        "space-between",

                    alignItems: "center",

                    flexWrap: "wrap",

                    gap: "10px",

                    color: "#94a3b8",

                    fontSize: "12px"
                }}
            >

                <span>
                    Sistem Informasi Rental Mobil Dinas
                </span>


                <span>
                    Data Kendaraan
                </span>

            </div>


        </div>

    );

}



// =============================================
// SUMMARY CARD
// =============================================

function SummaryCard({

                         icon,
                         title,
                         value,
                         background,
                         color,
                         active,
                         onClick

                     }) {

    const [hovered, setHovered] = useState(false);

    return (

        <button
            type="button"

            onClick={onClick}

            aria-pressed={active}

            aria-label={`Filter kendaraan: ${title}`}

            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}

            style={{
                background: active ? background : "white",

                border: active
                    ? `1px solid ${color}`
                    : hovered
                        ? "1px solid #cbd5e1"
                        : "1px solid #e2e8f0",

                borderRadius: "12px",

                padding: "17px 19px",

                boxShadow: active
                    ? `0 4px 14px ${color}33`
                    : hovered
                        ? "0 6px 16px rgba(15,23,42,0.08)"
                        : "0 3px 12px rgba(15,23,42,0.04)",

                width: "100%",

                textAlign: "left",

                cursor: "pointer",

                fontFamily: "inherit",

                transform: hovered && !active ? "translateY(-2px)" : "translateY(0)",

                transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease"
            }}
        >

            <div
                style={{
                    display: "flex",

                    alignItems: "center",

                    gap: "12px"
                }}
            >

                <div
                    style={{
                        width: "40px",

                        height: "40px",

                        borderRadius: "10px",

                        background: active ? "white" : background,

                        color,

                        display: "flex",

                        alignItems: "center",

                        justifyContent: "center",

                        fontSize: "18px",

                        fontWeight: "700",

                        flexShrink: 0
                    }}
                >
                    {icon}
                </div>


                <div>

                    <div
                        style={{
                            fontSize: "12px",

                            color: active ? color : "#64748b",

                            fontWeight: "700"
                        }}
                    >
                        {title}
                    </div>


                    <div
                        style={{
                            marginTop: "3px",

                            fontSize: "23px",

                            fontWeight: "700",

                            color: active ? color : "#0f172a"
                        }}
                    >
                        {value}
                    </div>

                </div>

            </div>

        </button>

    );

}



// =============================================
// TABLE STYLES
// =============================================

const headerStyle = {

    padding: "13px 14px",

    textAlign: "left",

    fontSize: "12px",

    fontWeight: "700",

    color: "#475569",

    borderBottom:
        "1px solid #e2e8f0",

    whiteSpace: "nowrap"

};


const cellStyle = {

    padding: "14px",

    fontSize: "13px",

    color: "#475569",

    verticalAlign: "middle"

};



export default Kendaraan;