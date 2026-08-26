import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";


function Dashboard() {

    const navigate = useNavigate();


    // =========================================
    // STATE
    // =========================================

    const [data, setData] = useState({

        mobil: 0,
        sopir: 0,
        pengajuan: 0,
        menunggu: 0

    });


    const [pengajuanTerbaru, setPengajuanTerbaru] =
        useState([]);


    const [loading, setLoading] =
        useState(true);


    const [error, setError] =
        useState("");



    // =========================================
    // LOAD DASHBOARD
    // =========================================

    useEffect(() => {

        getDashboard();

    }, []);



    const getDashboard = async () => {

        try {

            setLoading(true);

            setError("");


            const [
                mobil,
                sopir,
                pengajuan
            ] = await Promise.all([

                api.get("/mobil"),

                api.get("/sopir"),

                api.get("/pengajuan")

            ]);



            const semuaPengajuan =
                pengajuan.data || [];



            // =================================
            // HITUNG STATISTIK
            // =================================

            setData({

                mobil:
                    mobil.data?.length || 0,

                sopir:
                    sopir.data?.length || 0,

                pengajuan:
                semuaPengajuan.length,

                menunggu:
                semuaPengajuan.filter(
                    item =>
                        item.status === "Menunggu"
                ).length

            });



            // =================================
            // PENGAJUAN TERBARU
            // =================================

            const terbaru =
                [...semuaPengajuan]

                    .sort(
                        (a, b) =>
                            new Date(
                                b.created_at
                            ) -
                            new Date(
                                a.created_at
                            )
                    )

                    .slice(0, 5);



            setPengajuanTerbaru(terbaru);



        } catch (error) {

            console.log(error);


            setError(
                error.response?.data?.message ||
                "Gagal mengambil data dashboard."
            );


        } finally {

            setLoading(false);

        }

    };



    // =========================================
    // FORMAT TANGGAL
    // =========================================

    const formatTanggal = (tanggal) => {

        if (!tanggal) {

            return "-";

        }


        return new Date(
            tanggal
        ).toLocaleDateString(
            "id-ID",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };



    // =========================================
    // STATUS BADGE
    // =========================================

    const getStatusStyle = (status) => {

        if (status === "Disetujui") {

            return {

                background: "#dcfce7",

                color: "#15803d",

                border: "1px solid #bbf7d0"

            };

        }



        if (status === "Ditolak") {

            return {

                background: "#fee2e2",

                color: "#b91c1c",

                border: "1px solid #fecaca"

            };

        }



        return {

            background: "#fef3c7",

            color: "#b45309",

            border: "1px solid #fde68a"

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
                            fontSize: "34px",

                            marginBottom: "10px"
                        }}
                    >
                        ⏳
                    </div>


                    <div
                        style={{
                            fontSize: "15px",

                            fontWeight: "600"
                        }}
                    >
                        Memuat dashboard...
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


            {/* ===================================== */}
            {/* HEADER */}
            {/* ===================================== */}

            <div
                style={{
                    marginBottom: "28px"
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
                            ADMINISTRATOR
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
                            Dashboard Admin
                        </h1>


                        <p
                            style={{
                                marginTop: "8px",

                                marginBottom: 0,

                                color: "#64748b",

                                fontSize: "14px"
                            }}
                        >
                            Sistem Informasi Rental Mobil Dinas Pemerintahan
                        </p>

                    </div>



                    {/* TANGGAL */}

                    <div
                        style={{
                            background: "#eff6ff",

                            border:
                                "1px solid #dbeafe",

                            borderRadius: "10px",

                            padding: "10px 15px",

                            color: "#1d4ed8",

                            fontSize: "13px",

                            fontWeight: "600"
                        }}
                    >

                        📅{" "}
                        {new Date().toLocaleDateString(
                            "id-ID",
                            {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                            }
                        )}

                    </div>

                </div>

            </div>



            {/* ===================================== */}
            {/* ERROR */}
            {/* ===================================== */}

            {error && (

                <div
                    style={{
                        background: "#fef2f2",

                        border:
                            "1px solid #fecaca",

                        color: "#b91c1c",

                        padding: "14px 16px",

                        borderRadius: "10px",

                        marginBottom: "20px",

                        fontSize: "14px"
                    }}
                >

                    ⚠️ {error}

                </div>

            )}



            {/* ===================================== */}
            {/* STATISTIC CARDS */}
            {/* ===================================== */}

            <div
                style={{
                    display: "grid",

                    gridTemplateColumns:
                        "repeat(4, minmax(0, 1fr))",

                    gap: "18px",

                    marginBottom: "28px"
                }}
            >


                <StatCard

                    icon="🚗"

                    title="Total Kendaraan"

                    value={data.mobil}

                    description="Kendaraan terdaftar"

                    linkText="Lihat Data →"

                    iconBackground="#eff6ff"

                    iconColor="#2563eb"

                    onClick={() => navigate("/admin/kendaraan")}

                    ariaLabel="Lihat data kendaraan"

                />


                <StatCard

                    icon="👨‍✈️"

                    title="Total Sopir"

                    value={data.sopir}

                    description="Sopir terdaftar"

                    linkText="Lihat Data →"

                    iconBackground="#f0fdf4"

                    iconColor="#16a34a"

                    onClick={() => navigate("/admin/sopir")}

                    ariaLabel="Lihat data sopir"

                />


                <StatCard

                    icon="📄"

                    title="Total Pengajuan"

                    value={data.pengajuan}

                    description="Seluruh pengajuan"

                    linkText="Lihat Data →"

                    iconBackground="#f5f3ff"

                    iconColor="#7c3aed"

                    onClick={() => navigate("/admin/pengajuan")}

                    ariaLabel="Lihat seluruh data pengajuan"

                />


                <StatCard

                    icon="⏳"

                    title="Menunggu"

                    value={data.menunggu}

                    description="Perlu diproses"

                    linkText="Perlu Diproses →"

                    iconBackground="#fffbeb"

                    iconColor="#d97706"

                    onClick={() => navigate("/admin/pengajuan?status=Menunggu")}

                    ariaLabel="Lihat pengajuan berstatus menunggu"

                />


            </div>



            {/* ===================================== */}
            {/* CONTENT CARD */}
            {/* ===================================== */}

            <div
                style={{
                    background: "white",

                    borderRadius: "14px",

                    border:
                        "1px solid #e2e8f0",

                    boxShadow:
                        "0 4px 15px rgba(15,23,42,0.05)",

                    overflow: "hidden"
                }}
            >


                {/* ================================= */}
                {/* TABLE HEADER */}
                {/* ================================= */}

                <div
                    style={{
                        padding:
                            "20px 22px",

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
                            Pengajuan Terbaru
                        </h2>


                        <p
                            style={{
                                margin:
                                    "5px 0 0 0",

                                fontSize: "13px",

                                color: "#64748b"
                            }}
                        >
                            Lima pengajuan rental terbaru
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

                        {data.pengajuan} Pengajuan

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

                            minWidth: "700px"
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
                                style={
                                    tableHeaderStyle
                                }
                            >
                                No
                            </th>


                            <th
                                style={
                                    tableHeaderStyle
                                }
                            >
                                Pegawai
                            </th>


                            <th
                                style={
                                    tableHeaderStyle
                                }
                            >
                                Kendaraan
                            </th>


                            <th
                                style={
                                    tableHeaderStyle
                                }
                            >
                                Tujuan
                            </th>


                            <th
                                style={
                                    tableHeaderStyle
                                }
                            >
                                Tanggal
                            </th>


                            <th
                                style={
                                    tableHeaderStyle
                                }
                            >
                                Status
                            </th>

                        </tr>

                        </thead>



                        <tbody>

                        {
                            pengajuanTerbaru.length === 0
                                ? (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            style={{
                                                padding:
                                                    "45px 20px",

                                                textAlign:
                                                    "center",

                                                color:
                                                    "#64748b",

                                                fontSize:
                                                    "14px"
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
                                                📄
                                            </div>

                                            Belum ada pengajuan rental.

                                        </td>

                                    </tr>

                                )
                                : (

                                    pengajuanTerbaru.map(
                                        (
                                            item,
                                            index
                                        ) => (

                                            <tr
                                                key={
                                                    item.id_pengajuan
                                                }

                                                style={{
                                                    borderBottom:
                                                        "1px solid #e2e8f0"
                                                }}
                                            >


                                                {/* NO */}

                                                <td
                                                    style={{
                                                        ...tableCellStyle,

                                                        textAlign:
                                                            "center",

                                                        color:
                                                            "#64748b",

                                                        width:
                                                            "55px"
                                                    }}
                                                >
                                                    {index + 1}
                                                </td>



                                                {/* PEGAWAI */}

                                                <td
                                                    style={
                                                        tableCellStyle
                                                    }
                                                >

                                                    <div
                                                        style={{
                                                            fontWeight:
                                                                "600",

                                                            color:
                                                                "#334155"
                                                        }}
                                                    >
                                                        {
                                                            item.nama_lengkap ||
                                                            "-"
                                                        }
                                                    </div>

                                                </td>



                                                {/* KENDARAAN */}

                                                <td
                                                    style={
                                                        tableCellStyle
                                                    }
                                                >

                                                    <div
                                                        style={{
                                                            fontWeight:
                                                                "600",

                                                            color:
                                                                "#334155"
                                                        }}
                                                    >

                                                        {
                                                            item.merk ||
                                                            "-"
                                                        }

                                                    </div>


                                                    <div
                                                        style={{
                                                            fontSize:
                                                                "12px",

                                                            color:
                                                                "#64748b",

                                                            marginTop:
                                                                "3px"
                                                        }}
                                                    >

                                                        {
                                                            item.tipe ||
                                                            ""
                                                        }

                                                    </div>

                                                </td>



                                                {/* TUJUAN */}

                                                <td
                                                    style={
                                                        tableCellStyle
                                                    }
                                                >

                                                        <span
                                                            style={{
                                                                color:
                                                                    "#475569"
                                                            }}
                                                        >

                                                            {
                                                                item.tujuan ||
                                                                "-"
                                                            }

                                                        </span>

                                                </td>



                                                {/* TANGGAL */}

                                                <td
                                                    style={
                                                        tableCellStyle
                                                    }
                                                >

                                                    <div
                                                        style={{
                                                            color:
                                                                "#475569",

                                                            fontSize:
                                                                "13px"
                                                        }}
                                                    >

                                                        {
                                                            formatTanggal(
                                                                item.tanggal_berangkat
                                                            )
                                                        }

                                                    </div>


                                                    <div
                                                        style={{
                                                            color:
                                                                "#94a3b8",

                                                            fontSize:
                                                                "11px",

                                                            margin:
                                                                "3px 0"
                                                        }}
                                                    >
                                                        s/d
                                                    </div>


                                                    <div
                                                        style={{
                                                            color:
                                                                "#475569",

                                                            fontSize:
                                                                "13px"
                                                        }}
                                                    >

                                                        {
                                                            formatTanggal(
                                                                item.tanggal_kembali
                                                            )
                                                        }

                                                    </div>

                                                </td>



                                                {/* STATUS */}

                                                <td
                                                    style={{
                                                        ...tableCellStyle,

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
                                                                    "6px 12px",

                                                                borderRadius:
                                                                    "20px",

                                                                fontSize:
                                                                    "12px",

                                                                fontWeight:
                                                                    "700",

                                                                whiteSpace:
                                                                    "nowrap"
                                                            }}
                                                        >

                                                            {
                                                                item.status ===
                                                                "Disetujui"
                                                                    ? "✓ "
                                                                    : item.status ===
                                                                    "Ditolak"
                                                                        ? "✕ "
                                                                        : "• "
                                                            }

                                                            {
                                                                item.status
                                                            }

                                                        </span>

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



            {/* ===================================== */}
            {/* FOOTER INFORMATION */}
            {/* ===================================== */}

            <div
                style={{
                    marginTop: "18px",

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
                    Dashboard Administrator
                </span>

            </div>


        </div>

    );

}



// =============================================
// COMPONENT STAT CARD
// =============================================

function StatCard({

                      icon,
                      title,
                      value,
                      description,
                      linkText,
                      iconBackground,
                      iconColor,
                      onClick,
                      ariaLabel

                  }) {

    const [hovered, setHovered] = useState(false);


    return (

        <button
            type="button"

            onClick={onClick}

            aria-label={ariaLabel}

            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}

            style={{
                background: "white",

                border:
                    "1px solid #e2e8f0",

                borderRadius: "14px",

                padding: "20px",

                boxShadow: hovered
                    ? "0 10px 24px rgba(15,23,42,0.10)"
                    : "0 4px 15px rgba(15,23,42,0.05)",

                minWidth: 0,

                width: "100%",

                textAlign: "left",

                cursor: "pointer",

                fontFamily: "inherit",

                transform: hovered ? "translateY(-3px)" : "translateY(0)",

                transition: "transform 0.2s ease, box-shadow 0.2s ease"
            }}
        >

            <div
                style={{
                    display: "flex",

                    alignItems: "center",

                    justifyContent:
                        "space-between",

                    gap: "10px"
                }}
            >


                {/* ICON */}

                <div
                    style={{
                        width: "44px",

                        height: "44px",

                        borderRadius: "11px",

                        background:
                        iconBackground,

                        display: "flex",

                        alignItems: "center",

                        justifyContent: "center",

                        fontSize: "21px",

                        flexShrink: 0
                    }}
                >

                    {icon}

                </div>



                {/* MINI LABEL */}

                <div
                    style={{
                        fontSize: "11px",

                        color: iconColor,

                        background:
                        iconBackground,

                        padding:
                            "5px 8px",

                        borderRadius: "6px",

                        fontWeight: "700"
                    }}
                >
                    DATA
                </div>

            </div>



            <div
                style={{
                    marginTop: "17px"
                }}
            >

                <div
                    style={{
                        color: "#64748b",

                        fontSize: "13px",

                        fontWeight: "600"
                    }}
                >
                    {title}
                </div>


                <div
                    style={{
                        color: "#0f172a",

                        fontSize: "30px",

                        fontWeight: "700",

                        marginTop: "5px",

                        lineHeight: "1.2"
                    }}
                >
                    {value}
                </div>


                <div
                    style={{
                        color: "#94a3b8",

                        fontSize: "11px",

                        marginTop: "5px"
                    }}
                >
                    {description}
                </div>


                {
                    linkText && (

                        <div
                            style={{
                                color: hovered ? iconColor : "#94a3b8",

                                fontSize: "12px",

                                fontWeight: "700",

                                marginTop: "12px",

                                transition: "color 0.2s ease"
                            }}
                        >
                            {linkText}
                        </div>

                    )
                }

            </div>

        </button>

    );

}



// =============================================
// TABLE STYLE
// =============================================

const tableHeaderStyle = {

    padding: "13px 14px",

    textAlign: "left",

    fontSize: "12px",

    fontWeight: "700",

    color: "#475569",

    borderBottom:
        "1px solid #e2e8f0",

    whiteSpace: "nowrap"

};



const tableCellStyle = {

    padding: "15px 14px",

    fontSize: "13px",

    verticalAlign: "middle",

    color: "#475569"

};



export default Dashboard;