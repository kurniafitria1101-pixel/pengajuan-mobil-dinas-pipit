import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


const STATUS_TABS = ["Semua", "Menunggu", "Disetujui", "Ditolak"];


function Pengajuan() {


    // =========================================
    // STATE
    // =========================================

    const [searchParams] = useSearchParams();

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    // Mendukung deep-link dari Dashboard, contoh: /admin/pengajuan?status=Menunggu
    const [statusFilter, setStatusFilter] = useState(() => {

        const statusFromUrl = searchParams.get("status");

        return STATUS_TABS.includes(statusFromUrl)
            ? statusFromUrl
            : "Semua";

    });

    const [detailItem, setDetailItem] = useState(null);

    const [approveTarget, setApproveTarget] = useState(null);

    const [rejectTarget, setRejectTarget] = useState(null);

    const [rejectReason, setRejectReason] = useState("");

    const [rejectError, setRejectError] = useState("");

    const [processingId, setProcessingId] = useState(null);

    const [toast, setToast] = useState(null);


    // =========================================
    // LOAD DATA
    // =========================================

    useEffect(() => {

        getPengajuan();

    }, []);


    const getPengajuan = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await api.get("/pengajuan");

            setData(response.data || []);

        } catch (error) {

            console.error(error);

            setError(
                "Gagal memuat data pengajuan."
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

            Menunggu: data.filter(
                item => item.status === "Menunggu"
            ).length,

            Disetujui: data.filter(
                item => item.status === "Disetujui"
            ).length,

            Ditolak: data.filter(
                item => item.status === "Ditolak"
            ).length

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
                item.nama_lengkap,
                item.merk,
                item.tipe,
                item.tujuan,
                item.unit_kerja
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            return haystack.includes(keyword);

        });

    }, [data, search, statusFilter]);


    // =========================================
    // APPROVE
    // =========================================

    const confirmApprove = async () => {

        if (!approveTarget) {
            return;
        }

        const id = approveTarget.id_pengajuan;

        setApproveTarget(null);

        setProcessingId(id);

        try {

            await api.put(
                `/pengajuan/status/${id}`,
                {
                    status: "Disetujui",
                    catatan: ""
                }
            );

            showToast(
                "success",
                "Pengajuan berhasil disetujui."
            );

            getPengajuan();

        } catch (error) {

            console.error(error);

            showToast(
                "error",
                error.response?.data?.message ||
                "Gagal memperbarui status pengajuan."
            );

        } finally {

            setProcessingId(null);

        }

    };


    // =========================================
    // REJECT
    // =========================================

    const openReject = (item) => {

        setRejectTarget(item);

        setRejectReason("");

        setRejectError("");

    };


    const submitReject = async () => {

        if (!rejectReason.trim()) {

            setRejectError(
                "Alasan penolakan wajib diisi."
            );

            return;

        }

        const id = rejectTarget.id_pengajuan;

        setRejectTarget(null);

        setProcessingId(id);

        try {

            await api.put(
                `/pengajuan/status/${id}`,
                {
                    status: "Ditolak",
                    catatan: rejectReason.trim()
                }
            );

            showToast(
                "success",
                "Pengajuan berhasil ditolak."
            );

            getPengajuan();

        } catch (error) {

            console.error(error);

            showToast(
                "error",
                error.response?.data?.message ||
                "Gagal memperbarui status pengajuan."
            );

        } finally {

            setProcessingId(null);

        }

    };


    // =========================================
    // FORMAT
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


    const formatTanggalWaktu = (value) => {

        if (!value) {
            return "-";
        }

        return new Date(value).toLocaleString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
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
                        Memuat data pengajuan...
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
                        letterSpacing: "0.3px"
                    }}
                >
                    PROSES PENGAJUAN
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
                    Data Pengajuan Rental
                </h1>

                <p
                    style={{
                        margin: "8px 0 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    Kelola dan proses pengajuan rental kendaraan dinas pemerintahan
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
                        Coba lagi
                    </button>

                </div>

            )}


            {/* ================================= */}
            {/* SUMMARY CARD */}
            {/* ================================= */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "16px",
                    marginBottom: "22px"
                }}
            >

                <SummaryCard
                    icon="📄"
                    title="Semua Pengajuan"
                    value={summary.Semua}
                    background="#eff6ff"
                    color="#2563eb"
                    active={statusFilter === "Semua"}
                    onClick={() => setStatusFilter("Semua")}
                />

                <SummaryCard
                    icon="●"
                    title="Menunggu"
                    value={summary.Menunggu}
                    background="#fef3c7"
                    color="#b45309"
                    active={statusFilter === "Menunggu"}
                    onClick={() => setStatusFilter("Menunggu")}
                />

                <SummaryCard
                    icon="✓"
                    title="Disetujui"
                    value={summary.Disetujui}
                    background="#f0fdf4"
                    color="#16a34a"
                    active={statusFilter === "Disetujui"}
                    onClick={() => setStatusFilter("Disetujui")}
                />

                <SummaryCard
                    icon="×"
                    title="Ditolak"
                    value={summary.Ditolak}
                    background="#fef2f2"
                    color="#dc2626"
                    active={statusFilter === "Ditolak"}
                    onClick={() => setStatusFilter("Ditolak")}
                />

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


                {/* TABLE HEADER */}

                <div
                    style={{
                        padding: "19px 22px",
                        borderBottom: "1px solid #e2e8f0"
                    }}
                >

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "15px",
                            flexWrap: "wrap",
                            marginBottom: "16px"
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
                                Daftar Pengajuan
                            </h2>

                            <p
                                style={{
                                    margin: "5px 0 0 0",
                                    fontSize: "13px",
                                    color: "#64748b"
                                }}
                            >
                                Menampilkan {filteredData.length} dari {data.length} pengajuan
                            </p>

                        </div>

                    </div>


                    {/* SEARCH & FILTER */}

                    <div
                        style={{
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
                                placeholder="Cari pengajuan (pegawai, kendaraan, tujuan, unit kerja)..."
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
                                        onClick={() => setStatusFilter(tab)}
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
                            minWidth: "950px"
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
                                Pegawai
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
                                Penumpang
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
                                    width: "180px",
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

                                        <div
                                            style={{
                                                fontSize: "14px",
                                                fontWeight: "600"
                                            }}
                                        >
                                            {
                                                data.length === 0
                                                    ? "Belum ada pengajuan rental."
                                                    : search.trim()
                                                        ? "Pengajuan yang sesuai dengan pencarian tidak ditemukan."
                                                        : statusFilter !== "Semua"
                                                            ? `Belum ada pengajuan dengan status ${statusFilter}.`
                                                            : "Tidak ada pengajuan yang sesuai dengan filter."
                                            }
                                        </div>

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

                                        {/* NO */}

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


                                        {/* PEGAWAI */}

                                        <td style={cellStyle}>

                                            <div
                                                style={{
                                                    fontWeight: "700",
                                                    color: "#334155",
                                                    fontSize: "13px"
                                                }}
                                            >
                                                {item.nama_lengkap}
                                            </div>

                                            <div
                                                style={{
                                                    color: "#94a3b8",
                                                    fontSize: "11px",
                                                    marginTop: "3px"
                                                }}
                                            >
                                                {item.unit_kerja || "-"}
                                            </div>

                                        </td>


                                        {/* KENDARAAN */}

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
                                                    marginTop: "3px"
                                                }}
                                            >
                                                {item.plat_nomor}
                                            </div>

                                        </td>


                                        {/* TUJUAN */}

                                        <td
                                            style={{
                                                ...cellStyle,
                                                maxWidth: "160px"
                                            }}
                                        >
                                            {item.tujuan}
                                        </td>


                                        {/* TANGGAL */}

                                        <td
                                            style={{
                                                ...cellStyle,
                                                lineHeight: "1.5",
                                                whiteSpace: "nowrap"
                                            }}
                                        >

                                            <div>
                                                {formatTanggal(item.tanggal_berangkat)}
                                            </div>

                                            <div
                                                style={{
                                                    color: "#94a3b8",
                                                    fontSize: "11px"
                                                }}
                                            >
                                                s/d
                                            </div>

                                            <div>
                                                {formatTanggal(item.tanggal_kembali)}
                                            </div>

                                        </td>


                                        {/* PENUMPANG */}

                                        <td
                                            style={{
                                                ...cellStyle,
                                                textAlign: "center",
                                                whiteSpace: "nowrap"
                                            }}
                                        >
                                            {item.jumlah_penumpang} orang
                                        </td>


                                        {/* STATUS */}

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


                                        {/* AKSI */}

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
                                                    alignItems: "center",
                                                    gap: "6px"
                                                }}
                                            >

                                                <button
                                                    onClick={() => setDetailItem(item)}
                                                    style={{
                                                        width: "100%",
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
                                                    item.status === "Menunggu" ? (

                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                gap: "6px",
                                                                width: "100%"
                                                            }}
                                                        >

                                                            <button
                                                                disabled={processingId === item.id_pengajuan}
                                                                onClick={() => setApproveTarget(item)}
                                                                style={{
                                                                    flex: 1,
                                                                    border: "none",
                                                                    background: "#16a34a",
                                                                    color: "white",
                                                                    borderRadius: "7px",
                                                                    padding: "6px 8px",
                                                                    fontSize: "12px",
                                                                    fontWeight: "700",
                                                                    cursor:
                                                                        processingId === item.id_pengajuan
                                                                            ? "not-allowed"
                                                                            : "pointer",
                                                                    opacity:
                                                                        processingId === item.id_pengajuan
                                                                            ? 0.6
                                                                            : 1
                                                                }}
                                                            >
                                                                Setujui
                                                            </button>

                                                            <button
                                                                disabled={processingId === item.id_pengajuan}
                                                                onClick={() => openReject(item)}
                                                                style={{
                                                                    flex: 1,
                                                                    border: "none",
                                                                    background: "#dc2626",
                                                                    color: "white",
                                                                    borderRadius: "7px",
                                                                    padding: "6px 8px",
                                                                    fontSize: "12px",
                                                                    fontWeight: "700",
                                                                    cursor:
                                                                        processingId === item.id_pengajuan
                                                                            ? "not-allowed"
                                                                            : "pointer",
                                                                    opacity:
                                                                        processingId === item.id_pengajuan
                                                                            ? 0.6
                                                                            : 1
                                                                }}
                                                            >
                                                                Tolak
                                                            </button>

                                                        </div>

                                                    ) : (

                                                        <span
                                                            style={{
                                                                color: "#94a3b8",
                                                                fontSize: "11px",
                                                                fontWeight: "600"
                                                            }}
                                                        >
                                                            Selesai
                                                        </span>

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
            {/* FOOTER */}
            {/* ================================= */}

            <div
                style={{
                    marginTop: "17px",
                    display: "flex",
                    justifyContent: "space-between",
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
                    Data Pengajuan Rental
                </span>

            </div>


            {/* ================================= */}
            {/* MODAL DETAIL */}
            {/* ================================= */}

            {detailItem && (

                <ModalOverlay onClose={() => setDetailItem(null)}>

                    <h3 style={modalTitleStyle}>
                        Detail Pengajuan
                    </h3>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "14px",
                            marginTop: "18px"
                        }}
                    >

                        <DetailSection title="Pegawai">
                            <DetailRow label="Nama Pegawai" value={detailItem.nama_lengkap} />
                            <DetailRow label="NIP" value={detailItem.nip || "-"} />
                            <DetailRow label="Unit Kerja" value={detailItem.unit_kerja || "-"} />
                        </DetailSection>

                        <DetailSection title="Kendaraan">
                            <DetailRow label="Kendaraan" value={`${detailItem.merk} ${detailItem.tipe}`} />
                            <DetailRow label="Plat Nomor" value={detailItem.plat_nomor} />
                        </DetailSection>

                        <DetailSection title="Perjalanan">
                            <DetailRow label="Tujuan" value={detailItem.tujuan} />
                            <DetailRow label="Keperluan" value={detailItem.keperluan} />
                            <DetailRow label="Tanggal Berangkat" value={formatTanggal(detailItem.tanggal_berangkat)} />
                            <DetailRow label="Tanggal Kembali" value={formatTanggal(detailItem.tanggal_kembali)} />
                            <DetailRow label="Jumlah Penumpang" value={`${detailItem.jumlah_penumpang} orang`} />
                            <DetailRow label="Butuh Sopir" value={detailItem.butuh_sopir || "Tidak"} />
                            {
                                detailItem.butuh_sopir === "Ya" && (
                                    <DetailRow label="Nama Sopir" value={detailItem.nama_sopir || "-"} />
                                )
                            }
                        </DetailSection>

                        <DetailSection title="Status">

                            <div
                                style={{
                                    marginBottom: "10px"
                                }}
                            >
                                <span
                                    style={{
                                        ...getStatusStyle(detailItem.status),
                                        display: "inline-block",
                                        padding: "6px 12px",
                                        borderRadius: "20px",
                                        fontSize: "12px",
                                        fontWeight: "700"
                                    }}
                                >
                                    {detailItem.status}
                                </span>
                            </div>

                            {
                                detailItem.status !== "Menunggu" && (

                                    <>

                                        <DetailRow
                                            label="Catatan Admin"
                                            value={detailItem.catatan || "Tidak ada catatan."}
                                        />

                                        <DetailRow
                                            label="Tanggal Diproses"
                                            value={formatTanggalWaktu(detailItem.tanggal_approval)}
                                        />

                                    </>

                                )
                            }

                        </DetailSection>

                    </div>

                    <div
                        style={{
                            marginTop: "22px",
                            display: "flex",
                            justifyContent: "flex-end"
                        }}
                    >

                        <button
                            onClick={() => setDetailItem(null)}
                            style={secondaryButtonStyle}
                        >
                            Tutup
                        </button>

                    </div>

                </ModalOverlay>

            )}


            {/* ================================= */}
            {/* MODAL APPROVE */}
            {/* ================================= */}

            {approveTarget && (

                <ModalOverlay onClose={() => setApproveTarget(null)}>

                    <div
                        style={{
                            fontSize: "30px",
                            marginBottom: "10px"
                        }}
                    >
                        ✅
                    </div>

                    <h3 style={modalTitleStyle}>
                        Setujui Pengajuan?
                    </h3>

                    <p
                        style={{
                            margin: "8px 0 16px 0",
                            fontSize: "14px",
                            color: "#475569",
                            lineHeight: "1.6"
                        }}
                    >
                        Apakah Anda yakin ingin menyetujui pengajuan rental ini?
                    </p>

                    <div
                        style={infoBoxStyle}
                    >
                        <DetailRow label="Pegawai" value={approveTarget.nama_lengkap} />
                        <DetailRow label="Kendaraan" value={`${approveTarget.merk} ${approveTarget.tipe}`} />
                        <DetailRow label="Tujuan" value={approveTarget.tujuan} />
                        <DetailRow
                            label="Tanggal"
                            value={`${formatTanggal(approveTarget.tanggal_berangkat)} s/d ${formatTanggal(approveTarget.tanggal_kembali)}`}
                        />
                    </div>

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            justifyContent: "flex-end",
                            marginTop: "20px"
                        }}
                    >

                        <button
                            onClick={() => setApproveTarget(null)}
                            style={secondaryButtonStyle}
                        >
                            Batal
                        </button>

                        <button
                            onClick={confirmApprove}
                            style={{
                                ...primaryButtonStyle,
                                background: "#16a34a"
                            }}
                        >
                            Ya, Setujui
                        </button>

                    </div>

                </ModalOverlay>

            )}


            {/* ================================= */}
            {/* MODAL REJECT */}
            {/* ================================= */}

            {rejectTarget && (

                <ModalOverlay onClose={() => setRejectTarget(null)}>

                    <h3 style={modalTitleStyle}>
                        Tolak Pengajuan
                    </h3>

                    <div
                        style={{
                            ...infoBoxStyle,
                            marginTop: "14px"
                        }}
                    >
                        <DetailRow label="Pegawai" value={rejectTarget.nama_lengkap} />
                        <DetailRow label="Kendaraan" value={`${rejectTarget.merk} ${rejectTarget.tipe}`} />
                        <DetailRow label="Tujuan" value={rejectTarget.tujuan} />
                        <DetailRow
                            label="Tanggal"
                            value={`${formatTanggal(rejectTarget.tanggal_berangkat)} s/d ${formatTanggal(rejectTarget.tanggal_kembali)}`}
                        />
                    </div>

                    <div
                        style={{
                            marginTop: "16px"
                        }}
                    >

                        <label
                            style={{
                                display: "block",
                                marginBottom: "7px",
                                fontSize: "13px",
                                fontWeight: "600",
                                color: "#334155"
                            }}
                        >
                            Alasan Penolakan
                            <span style={{ color: "#dc2626", marginLeft: "3px" }}>
                                *
                            </span>
                        </label>

                        <textarea
                            value={rejectReason}
                            onChange={(e) => {
                                setRejectReason(e.target.value);
                                if (rejectError) {
                                    setRejectError("");
                                }
                            }}
                            placeholder="Masukkan alasan penolakan..."
                            rows="4"
                            style={{
                                width: "100%",
                                boxSizing: "border-box",
                                padding: "11px 12px",
                                border: rejectError
                                    ? "1px solid #dc2626"
                                    : "1px solid #cbd5e1",
                                borderRadius: "8px",
                                fontSize: "13px",
                                color: "#334155",
                                resize: "vertical",
                                minHeight: "90px",
                                outline: "none"
                            }}
                        />

                        {rejectError && (

                            <div
                                style={{
                                    color: "#dc2626",
                                    fontSize: "12px",
                                    marginTop: "6px",
                                    fontWeight: "600"
                                }}
                            >
                                {rejectError}
                            </div>

                        )}

                    </div>

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            justifyContent: "flex-end",
                            marginTop: "20px"
                        }}
                    >

                        <button
                            onClick={() => setRejectTarget(null)}
                            style={secondaryButtonStyle}
                        >
                            Batal
                        </button>

                        <button
                            onClick={submitReject}
                            style={{
                                ...primaryButtonStyle,
                                background: "#dc2626"
                            }}
                        >
                            Tolak Pengajuan
                        </button>

                    </div>

                </ModalOverlay>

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
// SUMMARY CARD
// =============================================

function SummaryCard({ icon, title, value, background, color, active, onClick }) {

    const [hovered, setHovered] = useState(false);

    return (

        <button
            type="button"

            onClick={onClick}

            aria-pressed={active}

            aria-label={`Filter pengajuan: ${title}`}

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
// MODAL OVERLAY
// =============================================

function ModalOverlay({ children, onClose }) {

    return (

        <div
            onClick={onClose}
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
                    maxWidth: "480px",
                    maxHeight: "85vh",
                    overflowY: "auto",
                    boxShadow: "0 20px 45px rgba(15,23,42,0.25)",
                    boxSizing: "border-box"
                }}
            >
                {children}
            </div>

        </div>

    );

}


// =============================================
// DETAIL SECTION & ROW
// =============================================

function DetailSection({ title, children }) {

    return (

        <div>

            <div
                style={{
                    fontSize: "11px",
                    fontWeight: "700",
                    color: "#2563eb",
                    letterSpacing: "0.4px",
                    marginBottom: "8px",
                    textTransform: "uppercase"
                }}
            >
                {title}
            </div>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                }}
            >
                {children}
            </div>

        </div>

    );

}


function DetailRow({ label, value }) {

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "16px",
                fontSize: "13px"
            }}
        >

            <span
                style={{
                    color: "#64748b",
                    flexShrink: 0
                }}
            >
                {label}
            </span>

            <span
                style={{
                    color: "#334155",
                    fontWeight: "600",
                    textAlign: "right"
                }}
            >
                {value}
            </span>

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


const modalTitleStyle = {
    margin: 0,
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a"
};


const infoBoxStyle = {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "8px"
};


const secondaryButtonStyle = {
    border: "1px solid #cbd5e1",
    background: "white",
    color: "#334155",
    borderRadius: "8px",
    padding: "10px 16px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer"
};


const primaryButtonStyle = {
    border: "none",
    color: "white",
    borderRadius: "8px",
    padding: "10px 16px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer"
};


export default Pengajuan;
