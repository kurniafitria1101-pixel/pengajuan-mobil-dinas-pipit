import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

import {
    FaClipboardList,
    FaCheckCircle,
    FaClock,
    FaTimesCircle
} from "react-icons/fa";


function DashboardPimpinan() {

    const navigate = useNavigate();


    // =========================================
    // STATE
    // =========================================

    const [user, setUser] = useState(null);

    const [pengajuan, setPengajuan] = useState([]);

    const [mobil, setMobil] = useState([]);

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

        getDashboard();

    }, []);


    const getDashboard = async () => {

        try {

            setLoading(true);

            setError("");

            const [resPengajuan, resMobil] = await Promise.all([

                api.get("/pengajuan"),
                api.get("/mobil")

            ]);

            setPengajuan(resPengajuan.data || []);

            setMobil(resMobil.data || []);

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
    // RINGKASAN PENGAJUAN
    // =========================================

    const summary = useMemo(() => {

        return {
            total: pengajuan.length,
            disetujui: pengajuan.filter(item => item.status === "Disetujui").length,
            menunggu: pengajuan.filter(item => item.status === "Menunggu").length,
            ditolak: pengajuan.filter(item => item.status === "Ditolak").length
        };

    }, [pengajuan]);


    // =========================================
    // RINGKASAN KENDARAAN
    // =========================================

    const kendaraanSummary = useMemo(() => {

        return {
            total: mobil.length,
            tersedia: mobil.filter(item => item.status === "Tersedia").length,
            dipakai: mobil.filter(item => item.status === "Dipakai").length,
            servis: mobil.filter(item => item.status === "Servis").length
        };

    }, [mobil]);


    // =========================================
    // GRAFIK PENGAJUAN PER BULAN
    // =========================================

    const grafikBulanan = useMemo(() => {

        const map = {};

        pengajuan.forEach((item) => {

            if (!item.tanggal_berangkat) {
                return;
            }

            const tgl = new Date(item.tanggal_berangkat);

            const key = `${tgl.getFullYear()}-${String(tgl.getMonth() + 1).padStart(2, "0")}`;

            map[key] = (map[key] || 0) + 1;

        });

        const sortedKeys = Object.keys(map).sort();

        const last6 = sortedKeys.slice(-6);

        return last6.map((key) => {

            const [year, month] = key.split("-");

            const label =
                new Date(Number(year), Number(month) - 1, 1)
                    .toLocaleDateString("id-ID", { month: "short", year: "2-digit" });

            return { key, label, count: map[key] };

        });

    }, [pengajuan]);


    const maxGrafik =
        Math.max(1, ...grafikBulanan.map(item => item.count));


    const pengajuanTerbaru = useMemo(() => {

        return [...pengajuan]
            .sort((a, b) => (b.id_pengajuan || 0) - (a.id_pengajuan || 0))
            .slice(0, 5);

    }, [pengajuan]);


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

            return { background: "#dcfce7", color: "#15803d", border: "1px solid #bbf7d0" };

        }

        if (status === "Ditolak") {

            return { background: "#fee2e2", color: "#b91c1c", border: "1px solid #fecaca" };

        }

        return { background: "#fef3c7", color: "#b45309", border: "1px solid #fde68a" };

    };


    const pct = (n) => summary.total === 0 ? 0 : Math.round((n / summary.total) * 100);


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

                <div style={{ textAlign: "center", color: "#64748b" }}>

                    <div style={{ fontSize: "32px", marginBottom: "10px" }}>⏳</div>

                    <div style={{ fontSize: "14px", fontWeight: "600" }}>
                        Memuat data dashboard...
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

            <div style={{ marginBottom: "25px" }}>

                <div
                    style={{
                        fontSize: "13px",
                        fontWeight: "600",
                        color: "#2563eb",
                        marginBottom: "7px",
                        letterSpacing: "0.3px"
                    }}
                >
                    DASHBOARD PIMPINAN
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
                    Selamat datang, {user?.nama || "Pimpinan"}
                </p>

                <p style={{ margin: "4px 0 0 0", color: "#64748b", fontSize: "14px" }}>
                    Pantau aktivitas dan penggunaan kendaraan dinas secara keseluruhan.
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

                    <span>⚠️ {error}</span>

                    <button
                        onClick={getDashboard}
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
            {/* SUMMARY CARD PENGAJUAN */}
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
                    description="Seluruh pengajuan"
                    linkText="Lihat laporan →"
                    background="#eff6ff"
                    color="#2563eb"
                    onClick={() => navigate("/pimpinan/laporan")}
                    ariaLabel="Lihat seluruh laporan pengajuan"
                />

                <SummaryCard
                    icon={<FaCheckCircle />}
                    title="Disetujui"
                    value={summary.disetujui}
                    description="Pengajuan diterima"
                    linkText="Lihat laporan →"
                    background="#f0fdf4"
                    color="#16a34a"
                    onClick={() => navigate("/pimpinan/laporan?status=Disetujui")}
                    ariaLabel="Lihat laporan berstatus disetujui"
                />

                <SummaryCard
                    icon={<FaClock />}
                    title="Menunggu"
                    value={summary.menunggu}
                    description="Menunggu proses"
                    linkText="Lihat laporan →"
                    background="#fef3c7"
                    color="#b45309"
                    onClick={() => navigate("/pimpinan/laporan?status=Menunggu")}
                    ariaLabel="Lihat laporan berstatus menunggu"
                />

                <SummaryCard
                    icon={<FaTimesCircle />}
                    title="Ditolak"
                    value={summary.ditolak}
                    description="Pengajuan ditolak"
                    linkText="Lihat laporan →"
                    background="#fef2f2"
                    color="#dc2626"
                    onClick={() => navigate("/pimpinan/laporan?status=Ditolak")}
                    ariaLabel="Lihat laporan berstatus ditolak"
                />

            </div>


            {/* ================================= */}
            {/* INFORMASI KENDARAAN */}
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

                <h2 style={{ margin: "0 0 16px 0", fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
                    Informasi Kendaraan
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                        gap: "16px"
                    }}
                >

                    <MiniStat label="Total Kendaraan" value={kendaraanSummary.total} color="#2563eb" />
                    <MiniStat label="Tersedia" value={kendaraanSummary.tersedia} color="#16a34a" />
                    <MiniStat label="Digunakan" value={kendaraanSummary.dipakai} color="#dc2626" />
                    <MiniStat label="Servis" value={kendaraanSummary.servis} color="#b45309" />

                </div>

            </div>


            {/* ================================= */}
            {/* RINGKASAN STATUS & GRAFIK */}
            {/* ================================= */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    gap: "16px",
                    marginBottom: "22px"
                }}
            >


                {/* RINGKASAN STATUS */}

                <div
                    style={{
                        background: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "14px",
                        boxShadow: "0 4px 15px rgba(15,23,42,0.05)",
                        padding: "20px 22px"
                    }}
                >

                    <h2 style={{ margin: "0 0 16px 0", fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
                        Ringkasan Status Pengajuan
                    </h2>

                    {
                        summary.total === 0 ? (

                            <div style={{ color: "#94a3b8", fontSize: "13px", padding: "10px 0" }}>
                                Belum ada data pengajuan.
                            </div>

                        ) : (

                            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

                                <ProgressRow label="Disetujui" value={summary.disetujui} percent={pct(summary.disetujui)} color="#16a34a" />
                                <ProgressRow label="Menunggu" value={summary.menunggu} percent={pct(summary.menunggu)} color="#f59e0b" />
                                <ProgressRow label="Ditolak" value={summary.ditolak} percent={pct(summary.ditolak)} color="#dc2626" />

                            </div>

                        )
                    }

                </div>


                {/* GRAFIK PER BULAN */}

                <div
                    style={{
                        background: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "14px",
                        boxShadow: "0 4px 15px rgba(15,23,42,0.05)",
                        padding: "20px 22px"
                    }}
                >

                    <h2 style={{ margin: "0 0 16px 0", fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
                        Pengajuan per Bulan
                    </h2>

                    {
                        grafikBulanan.length === 0 ? (

                            <div style={{ color: "#94a3b8", fontSize: "13px", padding: "10px 0" }}>
                                Belum ada data pengajuan.
                            </div>

                        ) : (

                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "flex-end",
                                    gap: "12px",
                                    height: "140px",
                                    padding: "6px 4px 0 4px"
                                }}
                            >

                                {
                                    grafikBulanan.map((item) => (

                                        <div
                                            key={item.key}
                                            style={{
                                                flex: 1,
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: "center",
                                                gap: "6px",
                                                height: "100%",
                                                justifyContent: "flex-end"
                                            }}
                                        >

                                            <div style={{ fontSize: "11px", fontWeight: "700", color: "#334155" }}>
                                                {item.count}
                                            </div>

                                            <div
                                                style={{
                                                    width: "100%",
                                                    maxWidth: "34px",
                                                    height: `${Math.max(6, (item.count / maxGrafik) * 100)}px`,
                                                    background: "#1d4ed8",
                                                    borderRadius: "6px 6px 0 0",
                                                    transition: "height 0.2s ease"
                                                }}
                                            />

                                            <div style={{ fontSize: "11px", color: "#64748b" }}>
                                                {item.label}
                                            </div>

                                        </div>

                                    ))
                                }

                            </div>

                        )
                    }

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

                <div style={{ padding: "19px 22px", borderBottom: "1px solid #e2e8f0" }}>

                    <h2 style={{ margin: 0, fontSize: "18px", fontWeight: "700", color: "#0f172a" }}>
                        Pengajuan Terbaru
                    </h2>

                    <p style={{ margin: "5px 0 0 0", fontSize: "13px", color: "#64748b" }}>
                        5 pengajuan rental terbaru dari seluruh pegawai
                    </p>

                </div>

                <div style={{ overflowX: "auto" }}>

                    <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "800px" }}>

                        <thead>

                        <tr style={{ background: "#f8fafc" }}>

                            <th style={{ ...headerStyle, width: "50px", textAlign: "center" }}>No</th>
                            <th style={headerStyle}>Pegawai</th>
                            <th style={headerStyle}>Kendaraan</th>
                            <th style={headerStyle}>Tujuan</th>
                            <th style={headerStyle}>Tanggal</th>
                            <th style={{ ...headerStyle, textAlign: "center" }}>Status</th>
                            <th style={{ ...headerStyle, width: "100px", textAlign: "center" }}>Aksi</th>

                        </tr>

                        </thead>

                        <tbody>

                        {
                            pengajuanTerbaru.length === 0 ? (

                                <tr>

                                    <td colSpan="7" style={{ padding: "50px 20px", textAlign: "center", color: "#64748b" }}>

                                        <div style={{ fontSize: "30px", marginBottom: "8px" }}>📄</div>

                                        <div style={{ fontSize: "14px", fontWeight: "600" }}>
                                            Belum terdapat pengajuan rental kendaraan.
                                        </div>

                                    </td>

                                </tr>

                            ) : (

                                pengajuanTerbaru.map((item, index) => (

                                    <tr key={item.id_pengajuan} style={{ borderBottom: "1px solid #e2e8f0" }}>

                                        <td style={{ ...cellStyle, textAlign: "center", color: "#64748b", fontWeight: "600" }}>
                                            {index + 1}
                                        </td>

                                        <td style={cellStyle}>{item.nama_lengkap}</td>

                                        <td style={cellStyle}>

                                            <div style={{ fontWeight: "600", color: "#334155", fontSize: "13px" }}>
                                                {item.merk} {item.tipe}
                                            </div>

                                            <div style={{ color: "#94a3b8", fontSize: "11px", marginTop: "2px" }}>
                                                {item.plat_nomor}
                                            </div>

                                        </td>

                                        <td style={cellStyle}>{item.tujuan}</td>

                                        <td style={{ ...cellStyle, whiteSpace: "nowrap" }}>
                                            {formatTanggal(item.tanggal_berangkat)} s/d {formatTanggal(item.tanggal_kembali)}
                                        </td>

                                        <td style={{ ...cellStyle, textAlign: "center" }}>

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

                                        <td style={{ ...cellStyle, textAlign: "center" }}>

                                            <button
                                                onClick={() => navigate(`/pimpinan/pengajuan/${item.id_pengajuan}`)}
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
                width: "100%",
                minWidth: 0,
                textAlign: "left",
                cursor: "pointer",
                fontFamily: "inherit",
                boxShadow: hovered
                    ? "0 10px 22px rgba(15,23,42,0.10)"
                    : "0 3px 12px rgba(15,23,42,0.04)",
                transform: hovered ? "translateY(-3px)" : "translateY(0)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease"
            }}
        >

            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>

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

                    <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600" }}>
                        {title}
                    </div>

                    <div style={{ marginTop: "2px", fontSize: "23px", fontWeight: "700", color: "#0f172a" }}>
                        {value}
                    </div>

                </div>

            </div>

            <div style={{ fontSize: "12px", color: "#94a3b8" }}>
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
// MINI STAT
// =============================================

function MiniStat({ label, value, color }) {

    return (

        <div
            style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "10px",
                padding: "14px 16px"
            }}
        >

            <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600", marginBottom: "4px" }}>
                {label}
            </div>

            <div style={{ fontSize: "22px", fontWeight: "700", color }}>
                {value}
            </div>

        </div>

    );

}


// =============================================
// PROGRESS ROW
// =============================================

function ProgressRow({ label, value, percent, color }) {

    return (

        <div>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "13px" }}>

                <span style={{ color: "#334155", fontWeight: "600" }}>{label}</span>

                <span style={{ color: "#64748b" }}>{value} ({percent}%)</span>

            </div>

            <div style={{ background: "#f1f5f9", borderRadius: "20px", height: "8px", overflow: "hidden" }}>

                <div
                    style={{
                        width: `${percent}%`,
                        height: "100%",
                        background: color,
                        borderRadius: "20px",
                        transition: "width 0.2s ease"
                    }}
                />

            </div>

        </div>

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


export default DashboardPimpinan;
