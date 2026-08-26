import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


function Laporan() {

    const navigate = useNavigate();


    // =========================================
    // STATE
    // =========================================

    const [mobil, setMobil] = useState([]);

    const [sopir, setSopir] = useState([]);

    const [pengajuan, setPengajuan] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =========================================
    // AMBIL DATA
    // =========================================

    useEffect(() => {

        getData();

    }, []);


    const getData = async () => {

        try {

            setLoading(true);

            setError("");


            const [
                mobilResponse,
                sopirResponse,
                pengajuanResponse
            ] = await Promise.all([

                api.get("/mobil"),

                api.get("/sopir"),

                api.get("/pengajuan")

            ]);


            setMobil(
                mobilResponse.data || []
            );


            setSopir(
                sopirResponse.data || []
            );


            setPengajuan(
                pengajuanResponse.data || []
            );


        } catch (error) {

            console.log(error);


            setError(

                error.response?.data?.message ||

                "Gagal mengambil data laporan."

            );


        } finally {

            setLoading(false);

        }

    };


    // =========================================
    // PERHITUNGAN STATISTIK
    // =========================================

    const totalMobil =
        mobil.length;


    const totalSopir =
        sopir.length;


    const totalPengajuan =
        pengajuan.length;


    const totalDisetujui =
        pengajuan.filter(
            item =>
                item.status === "Disetujui"
        ).length;


    const totalDitolak =
        pengajuan.filter(
            item =>
                item.status === "Ditolak"
        ).length;


    const totalMenunggu =
        pengajuan.filter(
            item =>
                item.status === "Menunggu"
        ).length;


    // =========================================
    // PENGAJUAN TERBARU
    // =========================================

    const pengajuanTerbaru =
        [...pengajuan]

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


    // =========================================
    // STATUS STYLE
    // =========================================

    const getStatusStyle = (status) => {

        if (status === "Disetujui") {

            return {

                background: "#dcfce7",

                color: "#15803d",

                border:
                    "1px solid #bbf7d0"

            };

        }


        if (status === "Ditolak") {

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
    // FORMAT TANGGAL
    // =========================================

    const formatTanggal = (tanggal) => {

        if (!tanggal) {

            return "-";

        }


        const date =
            new Date(tanggal);


        return date.toLocaleDateString(
            "id-ID",
            {
                day: "2-digit",

                month: "2-digit",

                year: "numeric"
            }
        );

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
                        Memuat laporan...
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

                paddingBottom: "40px",

                boxSizing: "border-box"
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
                        fontSize: "13px",

                        fontWeight: "600",

                        color: "#2563eb",

                        marginBottom: "7px",

                        letterSpacing:
                            "0.3px"
                    }}
                >
                    LAPORAN ADMINISTRASI
                </div>


                <h1
                    style={{
                        margin: 0,

                        fontSize: "32px",

                        lineHeight: "1.2",

                        fontWeight: "700",

                        color: "#0f172a"
                    }}
                >
                    Laporan Rental Mobil
                </h1>


                <p
                    style={{
                        margin:
                            "8px 0 0 0",

                        color: "#64748b",

                        fontSize: "14px"
                    }}
                >
                    Ringkasan data dan aktivitas rental kendaraan dinas pemerintahan
                </p>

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
            {/* STATISTIK UTAMA */}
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


                <StatCard

                    icon="🚗"

                    title="Total Kendaraan"

                    value={totalMobil}

                    description="Kendaraan terdaftar"

                    iconBackground="#eff6ff"

                    iconColor="#2563eb"

                    onClick={() => navigate("/admin/kendaraan")}

                    ariaLabel="Lihat data kendaraan"

                />


                <StatCard

                    icon="👨‍✈️"

                    title="Total Sopir"

                    value={totalSopir}

                    description="Sopir terdaftar"

                    iconBackground="#f5f3ff"

                    iconColor="#7c3aed"

                    onClick={() => navigate("/admin/sopir")}

                    ariaLabel="Lihat data sopir"

                />


                <StatCard

                    icon="📄"

                    title="Total Pengajuan"

                    value={totalPengajuan}

                    description="Seluruh pengajuan"

                    iconBackground="#f0f9ff"

                    iconColor="#0284c7"

                    onClick={() => navigate("/admin/pengajuan")}

                    ariaLabel="Lihat seluruh data pengajuan"

                />


                <StatCard

                    icon="✓"

                    title="Disetujui"

                    value={totalDisetujui}

                    description="Pengajuan diterima"

                    iconBackground="#f0fdf4"

                    iconColor="#16a34a"

                    onClick={() => navigate("/admin/pengajuan?status=Disetujui")}

                    ariaLabel="Lihat pengajuan berstatus disetujui"

                />


                <StatCard

                    icon="×"

                    title="Ditolak"

                    value={totalDitolak}

                    description="Pengajuan ditolak"

                    iconBackground="#fef2f2"

                    iconColor="#dc2626"

                    onClick={() => navigate("/admin/pengajuan?status=Ditolak")}

                    ariaLabel="Lihat pengajuan berstatus ditolak"

                />


                <StatCard

                    icon="◷"

                    title="Menunggu"

                    value={totalMenunggu}

                    description="Menunggu persetujuan"

                    iconBackground="#fffbeb"

                    iconColor="#d97706"

                    onClick={() => navigate("/admin/pengajuan?status=Menunggu")}

                    ariaLabel="Lihat pengajuan berstatus menunggu"

                />

            </div>


            {/* ================================= */}
            {/* CONTENT GRID */}
            {/* ================================= */}

            <div
                style={{
                    display: "grid",

                    gridTemplateColumns:
                        "minmax(0, 0.8fr) minmax(0, 1.2fr)",

                    gap: "18px"
                }}
            >


                {/* ================================= */}
                {/* RINGKASAN STATUS */}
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

                    <div
                        style={{
                            padding:
                                "19px 20px",

                            borderBottom:
                                "1px solid #e2e8f0"
                        }}
                    >

                        <h2
                            style={{
                                margin: 0,

                                fontSize: "17px",

                                fontWeight: "700",

                                color: "#0f172a"
                            }}
                        >
                            Ringkasan Status
                        </h2>


                        <p
                            style={{
                                margin:
                                    "5px 0 0 0",

                                fontSize: "12px",

                                color: "#64748b"
                            }}
                        >
                            Status seluruh pengajuan rental
                        </p>

                    </div>


                    <div
                        style={{
                            padding: "20px"
                        }}
                    >

                        <StatusRow

                            label="Disetujui"

                            value={totalDisetujui}

                            total={totalPengajuan}

                            color="#16a34a"

                            background="#dcfce7"

                        />


                        <StatusRow

                            label="Menunggu"

                            value={totalMenunggu}

                            total={totalPengajuan}

                            color="#d97706"

                            background="#fef3c7"

                        />


                        <StatusRow

                            label="Ditolak"

                            value={totalDitolak}

                            total={totalPengajuan}

                            color="#dc2626"

                            background="#fee2e2"

                        />

                    </div>

                </div>


                {/* ================================= */}
                {/* PENGAJUAN TERBARU */}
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

                    <div
                        style={{
                            padding:
                                "19px 20px",

                            borderBottom:
                                "1px solid #e2e8f0",

                            display: "flex",

                            justifyContent:
                                "space-between",

                            alignItems: "center",

                            gap: "10px"
                        }}
                    >

                        <div>

                            <h2
                                style={{
                                    margin: 0,

                                    fontSize: "17px",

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

                                    fontSize: "12px",

                                    color: "#64748b"
                                }}
                            >
                                Lima pengajuan terakhir
                            </p>

                        </div>


                        <div
                            style={{
                                background:
                                    "#eff6ff",

                                color:
                                    "#1d4ed8",

                                padding:
                                    "7px 10px",

                                borderRadius:
                                    "7px",

                                fontSize:
                                    "11px",

                                fontWeight:
                                    "700"
                            }}
                        >
                            TERBARU
                        </div>

                    </div>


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

                                minWidth: "500px"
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
                                        tableHeader
                                    }
                                >
                                    Pegawai
                                </th>


                                <th
                                    style={
                                        tableHeader
                                    }
                                >
                                    Tujuan
                                </th>


                                <th
                                    style={
                                        tableHeader
                                    }
                                >
                                    Tanggal
                                </th>


                                <th
                                    style={{
                                        ...tableHeader,

                                        textAlign:
                                            "center"
                                    }}
                                >
                                    Status
                                </th>

                            </tr>

                            </thead>


                            <tbody>

                            {pengajuanTerbaru.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="4"
                                        style={{
                                            padding:
                                                "35px",

                                            textAlign:
                                                "center",

                                            color:
                                                "#64748b",

                                            fontSize:
                                                "13px"
                                        }}
                                    >
                                        Belum ada pengajuan.
                                    </td>

                                </tr>

                            ) : (

                                pengajuanTerbaru.map(
                                    (
                                        item,
                                        index
                                    ) => (

                                        <tr
                                            key={
                                                item.id_pengajuan ||
                                                index
                                            }

                                            style={{
                                                borderBottom:
                                                    "1px solid #e2e8f0"
                                            }}
                                        >

                                            <td
                                                style={
                                                    tableCell
                                                }
                                            >

                                                <div
                                                    style={{
                                                        fontWeight:
                                                            "600",

                                                        color:
                                                            "#334155",

                                                        fontSize:
                                                            "12px"
                                                    }}
                                                >

                                                    {
                                                        item.nama_lengkap ||
                                                        item.nama_user ||
                                                        "Pegawai Dinas"
                                                    }

                                                </div>

                                            </td>


                                            <td
                                                style={
                                                    tableCell
                                                }
                                            >

                                                    <span
                                                        style={{
                                                            color:
                                                                "#475569",

                                                            fontSize:
                                                                "12px"
                                                        }}
                                                    >

                                                        {
                                                            item.tujuan ||
                                                            "-"
                                                        }

                                                    </span>

                                            </td>


                                            <td
                                                style={
                                                    tableCell
                                                }
                                            >

                                                    <span
                                                        style={{
                                                            color:
                                                                "#64748b",

                                                            fontSize:
                                                                "12px"
                                                        }}
                                                    >

                                                        {
                                                            formatTanggal(
                                                                item.tanggal_berangkat
                                                            )
                                                        }

                                                    </span>

                                            </td>


                                            <td
                                                style={{
                                                    ...tableCell,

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
                                                                "5px 9px",

                                                            borderRadius:
                                                                "20px",

                                                            fontSize:
                                                                "10px",

                                                            fontWeight:
                                                                "700",

                                                            whiteSpace:
                                                                "nowrap"
                                                        }}
                                                    >

                                                        {
                                                            item.status ||
                                                            "-"
                                                        }

                                                    </span>

                                            </td>

                                        </tr>

                                    )
                                )

                            )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>


            {/* ================================= */}
            {/* FOOTER */}
            {/* ================================= */}

            <div
                style={{
                    marginTop: "18px",

                    color: "#94a3b8",

                    fontSize: "11px",

                    display: "flex",

                    justifyContent:
                        "space-between",

                    flexWrap: "wrap",

                    gap: "10px"
                }}
            >

                <span>
                    Sistem Informasi Rental Mobil Dinas Pemerintahan
                </span>


                <span>
                    Laporan Administrasi
                </span>

            </div>

        </div>

    );

}


// =============================================
// STAT CARD
// =============================================

function StatCard({

                      icon,
                      title,
                      value,
                      description,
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

                border: hovered
                    ? "1px solid #2563eb"
                    : "1px solid #e2e8f0",

                borderRadius: "12px",

                padding: "17px 18px",

                boxShadow: hovered
                    ? "0 8px 20px rgba(15,23,42,0.10)"
                    : "0 3px 12px rgba(15,23,42,0.04)",

                width: "100%",

                textAlign: "left",

                cursor: "pointer",

                fontFamily: "inherit",

                transform: hovered ? "translateY(-2px)" : "translateY(0)",

                transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease"
            }}
        >

            <div
                style={{
                    display: "flex",

                    alignItems: "center",

                    gap: "13px"
                }}
            >

                <div
                    style={{
                        width: "42px",

                        height: "42px",

                        borderRadius: "10px",

                        background:
                        iconBackground,

                        color:
                        iconColor,

                        display: "flex",

                        alignItems: "center",

                        justifyContent:
                            "center",

                        fontSize: "19px",

                        fontWeight: "700",

                        flexShrink: 0
                    }}
                >
                    {icon}
                </div>


                <div>

                    <div
                        style={{
                            color: "#64748b",

                            fontSize: "12px",

                            fontWeight: "600"
                        }}
                    >
                        {title}
                    </div>


                    <div
                        style={{
                            marginTop: "2px",

                            fontSize: "24px",

                            lineHeight: "1",

                            fontWeight: "700",

                            color: "#0f172a"
                        }}
                    >
                        {value}
                    </div>


                    <div
                        style={{
                            marginTop: "4px",

                            color: "#94a3b8",

                            fontSize: "10px"
                        }}
                    >
                        {description}
                    </div>

                </div>

            </div>


            <div
                style={{
                    marginTop: "10px",

                    fontSize: "11px",

                    fontWeight: "700",

                    color: hovered ? iconColor : "#94a3b8",

                    transition: "color 0.2s ease"
                }}
            >
                Lihat data →
            </div>

        </button>

    );

}


// =============================================
// STATUS ROW
// =============================================

function StatusRow({

                       label,
                       value,
                       total,
                       color,
                       background

                   }) {

    const percentage =
        total > 0
            ? Math.round(
                (value / total) * 100
            )
            : 0;


    return (

        <div
            style={{
                marginBottom: "19px"
            }}
        >

            <div
                style={{
                    display: "flex",

                    justifyContent:
                        "space-between",

                    alignItems: "center",

                    marginBottom: "8px"
                }}
            >

                <div
                    style={{
                        display: "flex",

                        alignItems: "center",

                        gap: "8px"
                    }}
                >

                    <span
                        style={{
                            width: "8px",

                            height: "8px",

                            borderRadius:
                                "50%",

                            background:
                            color,

                            display:
                                "inline-block"
                        }}
                    />


                    <span
                        style={{
                            fontSize: "12px",

                            fontWeight: "600",

                            color: "#475569"
                        }}
                    >
                        {label}
                    </span>

                </div>


                <div
                    style={{
                        display: "flex",

                        alignItems: "center",

                        gap: "7px"
                    }}
                >

                    <span
                        style={{
                            background,

                            color,

                            padding:
                                "3px 7px",

                            borderRadius:
                                "6px",

                            fontSize:
                                "10px",

                            fontWeight:
                                "700"
                        }}
                    >
                        {value}
                    </span>


                    <span
                        style={{
                            color: "#94a3b8",

                            fontSize: "10px"
                        }}
                    >
                        {percentage}%
                    </span>

                </div>

            </div>


            <div
                style={{
                    height: "7px",

                    background:
                        "#f1f5f9",

                    borderRadius:
                        "10px",

                    overflow: "hidden"
                }}
            >

                <div
                    style={{
                        width:
                            `${percentage}%`,

                        height: "100%",

                        background: color,

                        borderRadius:
                            "10px",

                        transition:
                            "width 0.3s ease"
                    }}
                />

            </div>

        </div>

    );

}


// =============================================
// TABLE STYLE
// =============================================

const tableHeader = {

    padding: "12px 13px",

    textAlign: "left",

    fontSize: "11px",

    fontWeight: "700",

    color: "#475569",

    borderBottom:
        "1px solid #e2e8f0",

    whiteSpace: "nowrap"

};


const tableCell = {

    padding: "12px 13px",

    fontSize: "12px",

    verticalAlign: "middle"

};


export default Laporan;