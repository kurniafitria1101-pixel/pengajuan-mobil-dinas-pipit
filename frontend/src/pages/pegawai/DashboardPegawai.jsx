import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

import {
    FaClipboardList,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaPlus,
    FaArrowRight
} from "react-icons/fa";


function DashboardPegawai() {

    const navigate = useNavigate();


    // =========================================
    // STATE
    // =========================================

    const [user, setUser] = useState(null);

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =========================================
    // LOAD USER & DATA
    // =========================================

    useEffect(() => {

        const dataUser = JSON.parse(
            localStorage.getItem("user")
        );

        setUser(dataUser);

        getPengajuan();

    }, []);


    const getPengajuan = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await api.get("/pengajuan/user");

            setData(response.data || []);

        } catch (error) {

            console.error(error);

            setError(
                "Gagal memuat data dashboard."
            );

        } finally {

            setLoading(false);

        }

    };


    // =========================================
    // RINGKASAN STATUS
    // =========================================

    const summary = useMemo(() => {

        return {
            total: data.length,
            menunggu: data.filter(item => item.status === "Menunggu").length,
            disetujui: data.filter(item => item.status === "Disetujui").length,
            ditolak: data.filter(item => item.status === "Ditolak").length
        };

    }, [data]);


    const pengajuanTerbaru = useMemo(() => {

        return data.slice(0, 5);

    }, [data]);


    // =========================================
    // FORMAT & STYLE
    // =========================================

    const formatTanggal = (value) => {

        if (!value) {
            return "-";
        }

        return new Date(value).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    };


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
                        Memuat data...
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
                        letterSpacing: "0.3px"
                    }}
                >
                    DASHBOARD PEGAWAI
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
                    Sistem Informasi Rental Mobil Dinas Pemerintahan
                </h1>

                <p
                    style={{
                        margin: "10px 0 0 0",
                        color: "#334155",
                        fontSize: "15px",
                        fontWeight: "600"
                    }}
                >
                    Selamat datang, {user?.nama || "Pegawai"}
                </p>

                <p
                    style={{
                        margin: "4px 0 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    Kelola dan pantau pengajuan kendaraan dinas Anda.
                </p>

            </div>


            {/* ================================= */}
            {/* ERROR */}
            {/* ================================= */}

            {error && (

                <div
                    style={{
                        background: "#fef2f2",
                        border: "1px solid #fecaca",
                        color: "#b91c1c",
                        padding: "13px 15px",
                        borderRadius: "10px",
                        marginBottom: "20px",
                        fontSize: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        flexWrap: "wrap"
                    }}
                >

                    <span>
                        ⚠️ {error}
                    </span>

                    <button
                        onClick={getPengajuan}
                        style={{
                            border: "1px solid #fecaca",
                            background: "white",
                            color: "#b91c1c",
                            borderRadius: "7px",
                            padding: "6px 12px",
                            fontSize: "12px",
                            fontWeight: "700",
                            cursor: "pointer"
                        }}
                    >
                        Coba Lagi
                    </button>

                </div>

            )}


            {/* ================================= */}
            {/* SUMMARY CARD */}
            {/* ================================= */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "16px",
                    marginBottom: "22px"
                }}
            >

                <SummaryCard
                    icon={<FaClipboardList />}
                    title="Total Pengajuan"
                    value={summary.total}
                    description="Seluruh pengajuan Anda"
                    linkText="Lihat pengajuan →"
                    background="#eff6ff"
                    color="#2563eb"
                    onClick={() => navigate("/pegawai/pengajuan")}
                    ariaLabel="Lihat seluruh pengajuan Anda"
                />

                <SummaryCard
                    icon={<FaClock />}
                    title="Menunggu"
                    value={summary.menunggu}
                    description="Sedang diproses"
                    linkText="Lihat pengajuan →"
                    background="#fef3c7"
                    color="#b45309"
                    onClick={() => navigate("/pegawai/pengajuan?status=Menunggu")}
                    ariaLabel="Lihat pengajuan berstatus menunggu"
                />

                <SummaryCard
                    icon={<FaCheckCircle />}
                    title="Disetujui"
                    value={summary.disetujui}
                    description="Pengajuan diterima"
                    linkText="Lihat pengajuan →"
                    background="#f0fdf4"
                    color="#16a34a"
                    onClick={() => navigate("/pegawai/pengajuan?status=Disetujui")}
                    ariaLabel="Lihat pengajuan berstatus disetujui"
                />

                <SummaryCard
                    icon={<FaTimesCircle />}
                    title="Ditolak"
                    value={summary.ditolak}
                    description="Perlu diperhatikan"
                    linkText="Lihat pengajuan →"
                    background="#fef2f2"
                    color="#dc2626"
                    onClick={() => navigate("/pegawai/pengajuan?status=Ditolak")}
                    ariaLabel="Lihat pengajuan berstatus ditolak"
                />

            </div>


            {/* ================================= */}
            {/* QUICK ACTION */}
            {/* ================================= */}

            <div
                style={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    boxShadow: "0 4px 15px rgba(15,23,42,0.05)",
                    padding: "20px 22px",
                    marginBottom: "22px"
                }}
            >

                <h2
                    style={{
                        margin: "0 0 14px 0",
                        fontSize: "16px",
                        fontWeight: "700",
                        color: "#0f172a"
                    }}
                >
                    Aksi Cepat
                </h2>

                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                        flexWrap: "wrap"
                    }}
                >

                    <button
                        onClick={() => navigate("/pegawai/pengajuan/tambah")}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            background: "#1d4ed8",
                            color: "white",
                            border: "none",
                            padding: "12px 18px",
                            borderRadius: "8px",
                            fontSize: "13px",
                            fontWeight: "700",
                            cursor: "pointer",
                            boxShadow: "0 3px 8px rgba(29,78,216,0.20)"
                        }}
                    >
                        <FaPlus size={12} />
                        Buat Pengajuan
                    </button>

                    <button
                        onClick={() => navigate("/pegawai/pengajuan")}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            background: "white",
                            color: "#334155",
                            border: "1px solid #cbd5e1",
                            padding: "12px 18px",
                            borderRadius: "8px",
                            fontSize: "13px",
                            fontWeight: "700",
                            cursor: "pointer"
                        }}
                    >
                        Lihat Semua Pengajuan
                        <FaArrowRight size={11} />
                    </button>

                </div>

            </div>


            {/* ================================= */}
            {/* PENGAJUAN TERBARU */}
            {/* ================================= */}

            <div
                style={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    boxShadow: "0 4px 15px rgba(15,23,42,0.05)",
                    overflow: "hidden"
                }}
            >

                <div
                    style={{
                        padding: "19px 22px",
                        borderBottom: "1px solid #e2e8f0"
                    }}
                >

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
                            margin: "5px 0 0 0",
                            fontSize: "13px",
                            color: "#64748b"
                        }}
                    >
                        5 pengajuan terakhir yang Anda buat
                    </p>

                </div>


                <div
                    style={{
                        overflowX: "auto"
                    }}
                >

                    <table
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            minWidth: "700px"
                        }}
                    >

                        <thead>

                        <tr
                            style={{
                                background: "#f8fafc"
                            }}
                        >

                            <th
                                style={{
                                    ...headerStyle,
                                    width: "50px",
                                    textAlign: "center"
                                }}
                            >
                                No
                            </th>

                            <th style={headerStyle}>
                                Kendaraan
                            </th>

                            <th style={headerStyle}>
                                Tujuan
                            </th>

                            <th style={headerStyle}>
                                Tanggal
                            </th>

                            <th
                                style={{
                                    ...headerStyle,
                                    textAlign: "center"
                                }}
                            >
                                Status
                            </th>

                            <th
                                style={{
                                    ...headerStyle,
                                    width: "100px",
                                    textAlign: "center"
                                }}
                            >
                                Aksi
                            </th>

                        </tr>

                        </thead>


                        <tbody>

                        {

                            pengajuanTerbaru.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="6"
                                        style={{
                                            padding: "50px 20px",
                                            textAlign: "center",
                                            color: "#64748b"
                                        }}
                                    >

                                        <div
                                            style={{
                                                fontSize: "30px",
                                                marginBottom: "8px"
                                            }}
                                        >
                                            📄
                                        </div>

                                        <div
                                            style={{
                                                fontSize: "14px",
                                                fontWeight: "600",
                                                marginBottom: "12px"
                                            }}
                                        >
                                            Anda belum membuat pengajuan kendaraan dinas.
                                        </div>

                                        <button
                                            onClick={() => navigate("/pegawai/pengajuan/tambah")}
                                            style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: "8px",
                                                background: "#1d4ed8",
                                                color: "white",
                                                border: "none",
                                                padding: "10px 16px",
                                                borderRadius: "8px",
                                                fontSize: "13px",
                                                fontWeight: "700",
                                                cursor: "pointer"
                                            }}
                                        >
                                            <FaPlus size={11} />
                                            Buat Pengajuan
                                        </button>

                                    </td>

                                </tr>

                            ) : (

                                pengajuanTerbaru.map((item, index) => (

                                    <tr
                                        key={item.id_pengajuan}
                                        style={{
                                            borderBottom: "1px solid #e2e8f0"
                                        }}
                                    >

                                        <td
                                            style={{
                                                ...cellStyle,
                                                textAlign: "center",
                                                color: "#64748b",
                                                fontWeight: "600"
                                            }}
                                        >
                                            {index + 1}
                                        </td>

                                        <td style={cellStyle}>

                                            <div
                                                style={{
                                                    fontWeight: "600",
                                                    color: "#334155",
                                                    fontSize: "13px"
                                                }}
                                            >
                                                {item.merk} {item.tipe}
                                            </div>

                                            <div
                                                style={{
                                                    color: "#94a3b8",
                                                    fontSize: "11px",
                                                    marginTop: "2px"
                                                }}
                                            >
                                                {item.plat_nomor}
                                            </div>

                                        </td>

                                        <td style={cellStyle}>
                                            {item.tujuan}
                                        </td>

                                        <td
                                            style={{
                                                ...cellStyle,
                                                whiteSpace: "nowrap"
                                            }}
                                        >
                                            {formatTanggal(item.tanggal_berangkat)}
                                            {" s/d "}
                                            {formatTanggal(item.tanggal_kembali)}
                                        </td>

                                        <td
                                            style={{
                                                ...cellStyle,
                                                textAlign: "center"
                                            }}
                                        >

                                            <span
                                                style={{
                                                    ...getStatusStyle(item.status),
                                                    display: "inline-block",
                                                    padding: "6px 11px",
                                                    borderRadius: "20px",
                                                    fontSize: "11px",
                                                    fontWeight: "700",
                                                    whiteSpace: "nowrap"
                                                }}
                                            >
                                                {item.status}
                                            </span>

                                        </td>

                                        <td
                                            style={{
                                                ...cellStyle,
                                                textAlign: "center"
                                            }}
                                        >

                                            <button
                                                onClick={() =>
                                                    navigate(`/pegawai/pengajuan/${item.id_pengajuan}`)
                                                }
                                                style={{
                                                    border: "1px solid #cbd5e1",
                                                    background: "white",
                                                    color: "#334155",
                                                    borderRadius: "7px",
                                                    padding: "6px 12px",
                                                    fontSize: "12px",
                                                    fontWeight: "700",
                                                    cursor: "pointer"
                                                }}
                                            >
                                                Detail
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )

                        }

                        </tbody>

                    </table>

                </div>

            </div>


        </div>

    );

}


// =============================================
// SUMMARY CARD
// =============================================

function SummaryCard({ icon, title, value, description, linkText, background, color, onClick, ariaLabel }) {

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
                border: hovered ? `1px solid ${color}` : "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "18px 19px",
                boxShadow: hovered
                    ? "0 10px 22px rgba(15,23,42,0.10)"
                    : "0 3px 12px rgba(15,23,42,0.04)",
                width: "100%",
                minWidth: 0,
                textAlign: "left",
                cursor: "pointer",
                fontFamily: "inherit",
                transform: hovered ? "translateY(-3px)" : "translateY(0)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease"
            }}
        >

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "10px"
                }}
            >

                <div
                    style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        background,
                        color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "17px",
                        flexShrink: 0
                    }}
                >
                    {icon}
                </div>

                <div>

                    <div
                        style={{
                            fontSize: "12px",
                            color: "#64748b",
                            fontWeight: "600"
                        }}
                    >
                        {title}
                    </div>

                    <div
                        style={{
                            marginTop: "2px",
                            fontSize: "23px",
                            fontWeight: "700",
                            color: "#0f172a"
                        }}
                    >
                        {value}
                    </div>

                </div>

            </div>

            <div
                style={{
                    fontSize: "12px",
                    color: "#94a3b8"
                }}
            >
                {description}
            </div>

            {
                linkText && (

                    <div
                        style={{
                            color: hovered ? color : "#94a3b8",
                            fontSize: "12px",
                            fontWeight: "700",
                            marginTop: "10px",
                            transition: "color 0.2s ease"
                        }}
                    >
                        {linkText}
                    </div>

                )
            }

        </button>

    );

}


// =============================================
// STYLE
// =============================================

const headerStyle = {
    padding: "13px 14px",
    textAlign: "left",
    fontSize: "12px",
    fontWeight: "700",
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
    whiteSpace: "nowrap"
};


const cellStyle = {
    padding: "14px",
    fontSize: "13px",
    color: "#475569",
    verticalAlign: "middle"
};


export default DashboardPegawai;
