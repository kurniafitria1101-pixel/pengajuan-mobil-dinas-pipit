import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";


function DetailPengajuanPimpinan() {

    const navigate = useNavigate();

    const { id } = useParams();


    // =========================================
    // STATE
    // =========================================

    const [data, setData] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =========================================
    // LOAD DATA
    // =========================================

    useEffect(() => {

        getData();

    }, [id]);


    const getData = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await api.get(`/pengajuan/${id}`);

            setData(response.data);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Gagal memuat detail pengajuan."
            );

        } finally {

            setLoading(false);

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
            return { background: "#dcfce7", color: "#15803d", border: "1px solid #bbf7d0" };
        }

        if (status === "Ditolak") {
            return { background: "#fee2e2", color: "#b91c1c", border: "1px solid #fecaca" };
        }

        return { background: "#fef3c7", color: "#b45309", border: "1px solid #fde68a" };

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

                <div style={{ textAlign: "center", color: "#64748b" }}>

                    <div style={{ fontSize: "32px", marginBottom: "10px" }}>⏳</div>

                    <div style={{ fontSize: "14px", fontWeight: "600" }}>
                        Memuat data...
                    </div>

                </div>

            </div>

        );

    }


    // =========================================
    // ERROR
    // =========================================

    if (error || !data) {

        return (

            <div
                style={{
                    minHeight: "400px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                }}
            >

                <div style={{ textAlign: "center", maxWidth: "360px" }}>

                    <div style={{ fontSize: "30px", marginBottom: "10px" }}>⚠️</div>

                    <div style={{ fontSize: "14px", fontWeight: "600", color: "#334155", marginBottom: "14px" }}>
                        {error || "Pengajuan tidak ditemukan."}
                    </div>

                    <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>

                        <button
                            onClick={getData}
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
                            Coba Lagi
                        </button>

                        <button
                            onClick={() => navigate("/pimpinan/dashboard")}
                            style={{
                                border: "none",
                                background: "#1d4ed8",
                                color: "white",
                                borderRadius: "8px",
                                padding: "10px 16px",
                                fontSize: "13px",
                                fontWeight: "600",
                                cursor: "pointer"
                            }}
                        >
                            Kembali
                        </button>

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
                        DETAIL PENGAJUAN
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
                        Pengajuan #{data.id_pengajuan}
                    </h1>

                    <p style={{ margin: "8px 0 0 0", color: "#64748b", fontSize: "14px" }}>
                        Rincian lengkap pengajuan rental kendaraan dinas.
                    </p>

                </div>

                <button
                    onClick={() => navigate(-1)}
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
                    Kembali
                </button>

            </div>


            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                    maxWidth: "720px"
                }}
            >


                {/* ================================= */}
                {/* STATUS */}
                {/* ================================= */}

                <DetailCard title="Status Pengajuan">

                    <span
                        style={{
                            ...getStatusStyle(data.status),
                            display: "inline-block",
                            padding: "7px 14px",
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: "700"
                        }}
                    >
                        {data.status}
                    </span>


                    {
                        data.status !== "Menunggu" && (

                            <div
                                style={{
                                    marginTop: "16px",
                                    background:
                                        data.status === "Ditolak" ? "#fef2f2" : "#f8fafc",
                                    border:
                                        data.status === "Ditolak"
                                            ? "1px solid #fecaca"
                                            : "1px solid #e2e8f0",
                                    borderRadius: "10px",
                                    padding: "14px"
                                }}
                            >

                                <DetailRow label="Diproses oleh" value={data.nama_pemroses || "-"} />
                                <DetailRow label="Tanggal Diproses" value={formatTanggalWaktu(data.tanggal_approval)} />
                                <DetailRow label="Status Approval" value={data.status} />

                                <div style={{ marginTop: "10px" }}>

                                    <div
                                        style={{
                                            fontSize: "12px",
                                            fontWeight: "700",
                                            color: data.status === "Ditolak" ? "#991b1b" : "#334155",
                                            marginBottom: "4px"
                                        }}
                                    >
                                        {data.status === "Ditolak" ? "Alasan Penolakan" : "Catatan Admin"}
                                    </div>

                                    <div
                                        style={{
                                            fontSize: "13px",
                                            color: data.status === "Ditolak" ? "#7f1d1d" : "#475569",
                                            lineHeight: "1.6"
                                        }}
                                    >
                                        {data.catatan || "Tidak ada catatan."}
                                    </div>

                                </div>

                            </div>

                        )
                    }

                </DetailCard>


                {/* ================================= */}
                {/* INFORMASI PEGAWAI */}
                {/* ================================= */}

                <DetailCard title="Informasi Pegawai">
                    <DetailRow label="Nama" value={data.nama_lengkap} />
                    <DetailRow label="NIP" value={data.nip || "-"} />
                    <DetailRow label="Unit Kerja" value={data.unit_kerja || "-"} />
                </DetailCard>


                {/* ================================= */}
                {/* INFORMASI KENDARAAN */}
                {/* ================================= */}

                <DetailCard title="Informasi Kendaraan">
                    <DetailRow label="Merk" value={data.merk} />
                    <DetailRow label="Tipe" value={data.tipe} />
                    <DetailRow label="Plat Nomor" value={data.plat_nomor} />
                    <DetailRow label="Kapasitas" value={`${data.kapasitas} orang`} />
                </DetailCard>


                {/* ================================= */}
                {/* INFORMASI PERJALANAN */}
                {/* ================================= */}

                <DetailCard title="Informasi Perjalanan">
                    <DetailRow label="Tujuan" value={data.tujuan} />
                    <DetailRow label="Keperluan" value={data.keperluan} />
                    <DetailRow label="Tanggal Berangkat" value={formatTanggal(data.tanggal_berangkat)} />
                    <DetailRow label="Tanggal Kembali" value={formatTanggal(data.tanggal_kembali)} />
                    <DetailRow label="Jumlah Penumpang" value={`${data.jumlah_penumpang} orang`} />
                </DetailCard>


                {/* ================================= */}
                {/* INFORMASI SOPIR */}
                {/* ================================= */}

                <DetailCard title="Informasi Sopir">
                    <DetailRow label="Butuh Sopir" value={data.butuh_sopir || "Tidak"} />
                    {
                        data.butuh_sopir === "Ya" && (
                            <DetailRow label="Nama Sopir" value={data.nama_sopir || "-"} />
                        )
                    }
                </DetailCard>


            </div>


        </div>

    );

}


// =============================================
// DETAIL CARD & ROW
// =============================================

function DetailCard({ title, children }) {

    return (

        <div
            style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "14px",
                boxShadow: "0 4px 15px rgba(15,23,42,0.05)",
                padding: "22px"
            }}
        >

            <h2 style={{ margin: "0 0 16px 0", fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>
                {title}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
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
                fontSize: "13px",
                flexWrap: "wrap"
            }}
        >

            <span style={{ color: "#64748b", flexShrink: 0 }}>{label}</span>

            <span style={{ color: "#334155", fontWeight: "600", textAlign: "right" }}>
                {value}
            </span>

        </div>

    );

}


export default DetailPengajuanPimpinan;
