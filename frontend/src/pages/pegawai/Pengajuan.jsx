import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";

import { FaPlus } from "react-icons/fa";


const STATUS_TABS = ["Semua", "Menunggu", "Disetujui", "Ditolak"];

// Konfigurasi tampilan card statistik per status (warna & deskripsi)
const STATUS_CARD_CONFIG = {
    Semua: { description: "Seluruh pengajuan Anda", background: "#eff6ff", color: "#2563eb" },
    Menunggu: { description: "Sedang diproses", background: "#fef3c7", color: "#b45309" },
    Disetujui: { description: "Pengajuan diterima", background: "#f0fdf4", color: "#16a34a" },
    Ditolak: { description: "Perlu diperhatikan", background: "#fef2f2", color: "#dc2626" }
};


function Pengajuan() {

    const navigate = useNavigate();

    // URL adalah satu-satunya sumber kebenaran untuk status filter,
    // supaya card statistik dan tombol filter selalu sinkron.
    const [searchParams, setSearchParams] = useSearchParams();

    const statusFromUrl = searchParams.get("status");

    const statusFilter = STATUS_TABS.includes(statusFromUrl)
        ? statusFromUrl
        : "Semua";

    const handleFilterChange = (tab) => {

        if (tab === "Semua") {
            setSearchParams({});
        } else {
            setSearchParams({ status: tab });
        }

    };


    // =========================================
    // STATE
    // =========================================

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [deleteTarget, setDeleteTarget] = useState(null);

    const [processingId, setProcessingId] = useState(null);

    const [toast, setToast] = useState(null);


    // =========================================
    // AMBIL DATA PENGAJUAN PEGAWAI
    // =========================================

    useEffect(() => {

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
                "Gagal memuat data."
            );

        } finally {

            setLoading(false);

        }

    };


    // =========================================
    // TOAST
    // =========================================

    const showToast = (type, message) => {

        setToast({ type, message });

        setTimeout(() => setToast(null), 3500);

    };


    // =========================================
    // RINGKASAN STATUS
    // =========================================

    const summary = useMemo(() => {

        return {

            Semua: data.length,

            Menunggu: data.filter(item => item.status === "Menunggu").length,

            Disetujui: data.filter(item => item.status === "Disetujui").length,

            Ditolak: data.filter(item => item.status === "Ditolak").length

        };

    }, [data]);


    // =========================================
    // FILTER & PENCARIAN
    // =========================================

    const filteredData = useMemo(() => {

        const keyword = search.trim().toLowerCase();

        return data.filter((item) => {

            const matchesStatus =
                statusFilter === "Semua" ||
                item.status === statusFilter;

            if (!matchesStatus) {
                return false;
            }

            if (!keyword) {
                return true;
            }

            const haystack = [
                item.merk,
                item.tipe,
                item.tujuan,
                item.keperluan
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            return haystack.includes(keyword);

        });

    }, [data, search, statusFilter]);


    // =========================================
    // HAPUS PENGAJUAN
    // =========================================

    const confirmDelete = async () => {

        if (!deleteTarget) {
            return;
        }

        const id = deleteTarget.id_pengajuan;

        setDeleteTarget(null);

        setProcessingId(id);

        try {

            await api.delete(
                `/pengajuan/${id}`
            );

            showToast(
                "success",
                "Pengajuan berhasil dihapus."
            );

            getPengajuan();

        } catch (error) {

            console.error(error);

            showToast(
                "error",
                error.response?.data?.message ||
                "Gagal menghapus pengajuan."
            );

        } finally {

            setProcessingId(null);

        }

    };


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


    const renderKeterangan = (item) => {

        if (item.status === "Menunggu") {

            return (
                <span style={{ color: "#64748b", fontSize: "12px" }}>
                    Menunggu persetujuan Admin
                </span>
            );

        }

        if (item.status === "Disetujui") {

            return (

                <div>

                    <div
                        style={{
                            color: "#15803d",
                            fontWeight: "600",
                            fontSize: "12px",
                            marginBottom: item.catatan ? "5px" : 0
                        }}
                    >
                        Pengajuan diterima
                    </div>

                    {
                        item.catatan && (

                            <div
                                style={{
                                    color: "#475569",
                                    fontSize: "11px",
                                    lineHeight: "1.5"
                                }}
                            >
                                <strong>Catatan:</strong> {item.catatan}
                            </div>

                        )
                    }

                </div>

            );

        }

        // Ditolak

        return (

            <div>

                <div
                    style={{
                        color: "#dc2626",
                        fontWeight: "600",
                        fontSize: "12px",
                        marginBottom: "5px"
                    }}
                >
                    Pengajuan ditolak
                </div>

                <div
                    style={{
                        background: "#fef2f2",
                        border: "1px solid #fecaca",
                        color: "#991b1b",
                        padding: "8px 10px",
                        borderRadius: "7px",
                        fontSize: "11px",
                        lineHeight: "1.5"
                    }}
                >
                    <strong>Alasan:</strong> {item.catatan || "Tidak ada catatan."}
                </div>

            </div>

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
                paddingBottom: "40px",
                position: "relative"
            }}
        >


            {/* ================================= */}
            {/* BACK BUTTON */}
            {/* ================================= */}

            <BackButton
                to="/pegawai/dashboard"
                label="Kembali ke Dashboard"
            />


            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div
                style={{
                    marginBottom: "25px",
                    display: "flex",
                    justifyContent: "space-between",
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
                        PENGAJUAN SAYA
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
                        Pengajuan Rental
                    </h1>

                    <p
                        style={{
                            margin: "8px 0 0 0",
                            color: "#64748b",
                            fontSize: "14px"
                        }}
                    >
                        Kelola dan pantau pengajuan kendaraan dinas Anda.
                    </p>

                </div>

                <button
                    onClick={() => navigate("/pegawai/pengajuan/tambah")}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        background: "#1d4ed8",
                        color: "white",
                        border: "none",
                        padding: "11px 16px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        fontWeight: "600",
                        cursor: "pointer",
                        boxShadow: "0 3px 8px rgba(29,78,216,0.20)"
                    }}
                >
                    <FaPlus size={12} />
                    Buat Pengajuan
                </button>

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
            {/* SUMMARY */}
            {/* ================================= */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "14px",
                    marginBottom: "22px"
                }}
            >

                {
                    STATUS_TABS.map((tab) => (

                        <FilterCard
                            key={tab}
                            title={tab}
                            value={summary[tab]}
                            description={STATUS_CARD_CONFIG[tab].description}
                            linkText="Lihat data →"
                            background={STATUS_CARD_CONFIG[tab].background}
                            color={STATUS_CARD_CONFIG[tab].color}
                            active={statusFilter === tab}
                            onClick={() => handleFilterChange(tab)}
                        />

                    ))
                }

            </div>


            {/* ================================= */}
            {/* TABLE CARD */}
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


                {/* TOOLBAR */}

                <div
                    style={{
                        padding: "19px 22px",
                        borderBottom: "1px solid #e2e8f0",
                        display: "flex",
                        gap: "12px",
                        flexWrap: "wrap",
                        alignItems: "center"
                    }}
                >

                    <div
                        style={{
                            position: "relative",
                            flex: "1 1 260px",
                            minWidth: "220px"
                        }}
                    >

                        <span
                            style={{
                                position: "absolute",
                                left: "12px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "#94a3b8",
                                fontSize: "13px"
                            }}
                        >
                            🔍
                        </span>

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari berdasarkan kendaraan, tujuan, atau keperluan..."
                            style={{
                                width: "100%",
                                boxSizing: "border-box",
                                padding: "10px 12px 10px 34px",
                                border: "1px solid #cbd5e1",
                                borderRadius: "8px",
                                fontSize: "13px",
                                color: "#334155",
                                outline: "none"
                            }}
                        />

                    </div>

                    <div
                        style={{
                            display: "flex",
                            gap: "6px",
                            flexWrap: "wrap"
                        }}
                    >

                        {
                            STATUS_TABS.map((tab) => (

                                <button
                                    key={tab}
                                    onClick={() => handleFilterChange(tab)}
                                    style={{
                                        border:
                                            statusFilter === tab
                                                ? "1px solid #1d4ed8"
                                                : "1px solid #e2e8f0",
                                        background:
                                            statusFilter === tab
                                                ? "#1d4ed8"
                                                : "white",
                                        color:
                                            statusFilter === tab
                                                ? "white"
                                                : "#475569",
                                        borderRadius: "8px",
                                        padding: "9px 14px",
                                        fontSize: "12px",
                                        fontWeight: "700",
                                        cursor: "pointer",
                                        whiteSpace: "nowrap"
                                    }}
                                >
                                    {tab}
                                </button>

                            ))
                        }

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
                            borderCollapse: "collapse",
                            minWidth: "980px"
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
                                Lama
                            </th>

                            <th
                                style={{
                                    ...headerStyle,
                                    textAlign: "center"
                                }}
                            >
                                Status
                            </th>

                            <th style={headerStyle}>
                                Keterangan
                            </th>

                            <th
                                style={{
                                    ...headerStyle,
                                    width: "150px",
                                    textAlign: "center"
                                }}
                            >
                                Aksi
                            </th>

                        </tr>

                        </thead>


                        <tbody>

                        {

                            filteredData.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="8"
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

                                        {
                                            data.length === 0 ? (

                                                <>

                                                    <div
                                                        style={{
                                                            fontSize: "15px",
                                                            fontWeight: "700",
                                                            color: "#334155",
                                                            marginBottom: "4px"
                                                        }}
                                                    >
                                                        Belum Ada Pengajuan
                                                    </div>

                                                    <div
                                                        style={{
                                                            fontSize: "13px",
                                                            marginBottom: "14px"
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

                                                </>

                                            ) : (

                                                <div
                                                    style={{
                                                        fontSize: "14px",
                                                        fontWeight: "600"
                                                    }}
                                                >
                                                    Tidak ada pengajuan yang sesuai.
                                                </div>

                                            )
                                        }

                                    </td>

                                </tr>

                            ) : (

                                filteredData.map((item, index) => (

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

                                        <td
                                            style={{
                                                ...cellStyle,
                                                maxWidth: "150px"
                                            }}
                                        >
                                            {item.tujuan}
                                        </td>

                                        <td
                                            style={{
                                                ...cellStyle,
                                                lineHeight: "1.5",
                                                whiteSpace: "nowrap"
                                            }}
                                        >

                                            <div>{formatTanggal(item.tanggal_berangkat)}</div>

                                            <div
                                                style={{
                                                    color: "#94a3b8",
                                                    fontSize: "11px"
                                                }}
                                            >
                                                s/d
                                            </div>

                                            <div>{formatTanggal(item.tanggal_kembali)}</div>

                                        </td>

                                        <td
                                            style={{
                                                ...cellStyle,
                                                textAlign: "center",
                                                whiteSpace: "nowrap"
                                            }}
                                        >
                                            {item.lama_penggunaan} Hari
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
                                                minWidth: "200px"
                                            }}
                                        >
                                            {renderKeterangan(item)}
                                        </td>

                                        <td
                                            style={{
                                                ...cellStyle,
                                                textAlign: "center"
                                            }}
                                        >

                                            <div
                                                style={{
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: "6px"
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
                                                        padding: "6px 10px",
                                                        fontSize: "12px",
                                                        fontWeight: "700",
                                                        cursor: "pointer"
                                                    }}
                                                >
                                                    Detail
                                                </button>

                                                {
                                                    item.status === "Menunggu" && (

                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                gap: "6px"
                                                            }}
                                                        >

                                                            <button
                                                                disabled={processingId === item.id_pengajuan}
                                                                onClick={() =>
                                                                    navigate(`/pegawai/pengajuan/edit/${item.id_pengajuan}`)
                                                                }
                                                                style={{
                                                                    flex: 1,
                                                                    border: "none",
                                                                    background: "#2563eb",
                                                                    color: "white",
                                                                    borderRadius: "7px",
                                                                    padding: "6px 8px",
                                                                    fontSize: "12px",
                                                                    fontWeight: "700",
                                                                    cursor: "pointer"
                                                                }}
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                disabled={processingId === item.id_pengajuan}
                                                                onClick={() => setDeleteTarget(item)}
                                                                style={{
                                                                    flex: 1,
                                                                    border: "none",
                                                                    background: "#dc2626",
                                                                    color: "white",
                                                                    borderRadius: "7px",
                                                                    padding: "6px 8px",
                                                                    fontSize: "12px",
                                                                    fontWeight: "700",
                                                                    cursor: "pointer"
                                                                }}
                                                            >
                                                                Hapus
                                                            </button>

                                                        </div>

                                                    )
                                                }

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )

                        }

                        </tbody>

                    </table>

                </div>

            </div>


            {/* ================================= */}
            {/* MODAL HAPUS */}
            {/* ================================= */}

            {deleteTarget && (

                <div
                    onClick={() => setDeleteTarget(null)}
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(15,23,42,0.45)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1000,
                        padding: "20px"
                    }}
                >

                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: "white",
                            borderRadius: "14px",
                            padding: "26px",
                            width: "100%",
                            maxWidth: "400px",
                            boxShadow: "0 20px 45px rgba(15,23,42,0.25)"
                        }}
                    >

                        <div
                            style={{
                                fontSize: "30px",
                                marginBottom: "10px"
                            }}
                        >
                            🗑️
                        </div>

                        <h3
                            style={{
                                margin: "0 0 8px 0",
                                fontSize: "17px",
                                fontWeight: "700",
                                color: "#0f172a"
                            }}
                        >
                            Hapus Pengajuan?
                        </h3>

                        <p
                            style={{
                                margin: 0,
                                fontSize: "14px",
                                color: "#475569",
                                lineHeight: "1.6"
                            }}
                        >
                            Pengajuan ini akan dihapus dan tidak dapat dikembalikan.
                        </p>

                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                justifyContent: "flex-end",
                                marginTop: "22px"
                            }}
                        >

                            <button
                                onClick={() => setDeleteTarget(null)}
                                style={{
                                    border: "1px solid #cbd5e1",
                                    background: "white",
                                    color: "#334155",
                                    borderRadius: "8px",
                                    padding: "10px 16px",
                                    fontSize: "13px",
                                    fontWeight: "600",
                                    cursor: "pointer"
                                }}
                            >
                                Batal
                            </button>

                            <button
                                onClick={confirmDelete}
                                style={{
                                    border: "none",
                                    background: "#dc2626",
                                    color: "white",
                                    borderRadius: "8px",
                                    padding: "10px 16px",
                                    fontSize: "13px",
                                    fontWeight: "600",
                                    cursor: "pointer"
                                }}
                            >
                                Ya, Hapus
                            </button>

                        </div>

                    </div>

                </div>

            )}


            {/* ================================= */}
            {/* TOAST */}
            {/* ================================= */}

            {toast && (

                <div
                    style={{
                        position: "fixed",
                        bottom: "24px",
                        right: "24px",
                        background:
                            toast.type === "success"
                                ? "#15803d"
                                : "#b91c1c",
                        color: "white",
                        padding: "13px 18px",
                        borderRadius: "10px",
                        fontSize: "13px",
                        fontWeight: "600",
                        boxShadow: "0 10px 25px rgba(15,23,42,0.25)",
                        zIndex: 1100,
                        maxWidth: "320px"
                    }}
                >
                    {toast.type === "success" ? "✓ " : "⚠️ "}
                    {toast.message}
                </div>

            )}


        </div>

    );

}


// =============================================
// FILTER CARD (card statistik yang berfungsi
// sebagai shortcut filter status)
// =============================================

function FilterCard({ title, value, description, linkText, background, color, active, onClick }) {

    const [hovered, setHovered] = useState(false);

    return (

        <button
            type="button"

            onClick={onClick}

            aria-pressed={active}

            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}

            style={{
                background: active ? background : "white",
                border: active || hovered
                    ? `1px solid ${color}`
                    : "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "14px 16px",
                width: "100%",
                textAlign: "left",
                cursor: "pointer",
                fontFamily: "inherit",
                boxShadow: hovered
                    ? "0 10px 22px rgba(15,23,42,0.10)"
                    : "0 3px 12px rgba(15,23,42,0.04)",
                transform: hovered ? "translateY(-3px)" : "translateY(0)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease"
            }}
        >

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
                    marginTop: "4px",
                    fontSize: "22px",
                    fontWeight: "700",
                    color: "#0f172a"
                }}
            >
                {value}
            </div>

            {
                description && (

                    <div
                        style={{
                            marginTop: "4px",
                            fontSize: "11px",
                            color: "#94a3b8"
                        }}
                    >
                        {description}
                    </div>

                )
            }

            {
                linkText && (

                    <div
                        style={{
                            marginTop: "8px",
                            fontSize: "12px",
                            fontWeight: "700",
                            color: active || hovered ? color : "#94a3b8",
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


export default Pengajuan;
