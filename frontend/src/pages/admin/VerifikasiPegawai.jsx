import { useEffect, useState } from "react";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


function VerifikasiPegawai() {


    // =========================================
    // STATE
    // =========================================

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [processingId, setProcessingId] = useState(null);

    const [confirmTarget, setConfirmTarget] = useState(null);

    const [toast, setToast] = useState(null);


    // =========================================
    // AMBIL DATA PEGAWAI NONAKTIF
    // =========================================

    useEffect(() => {

        getPegawaiNonaktif();

    }, []);


    const getPegawaiNonaktif = async () => {

        try {

            setLoading(true);

            setError("");


            const response =
                await api.get("/users/pegawai/nonaktif");


            setData(response.data || []);


        } catch (error) {

            console.log(error);


            setError(
                error.response?.data?.message ||
                "Gagal mengambil data pegawai."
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
    // AKTIVASI PEGAWAI
    // =========================================

    const handleAktifkan = async () => {

        if (!confirmTarget) {
            return;
        }

        const id = confirmTarget.id_user;

        setConfirmTarget(null);

        setProcessingId(id);


        try {

            await api.patch(
                `/users/${id}/aktifkan`
            );


            showToast(
                "success",
                "Akun Pegawai berhasil diaktifkan."
            );


            getPegawaiNonaktif();


        } catch (error) {

            console.log(error);


            showToast(
                "error",
                error.response?.data?.message ||
                "Gagal mengaktifkan akun pegawai."
            );


        } finally {

            setProcessingId(null);

        }

    };


    // =========================================
    // FORMAT TANGGAL
    // =========================================

    const formatTanggal = (value) => {

        if (!value) {
            return "-";
        }

        return new Date(value).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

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
                        Memuat data pegawai...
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
                    MANAJEMEN AKUN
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
                    Verifikasi Pegawai
                </h1>


                <p
                    style={{
                        margin: "8px 0 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    Aktivasi akun Pegawai yang baru mendaftar sebelum dapat digunakan untuk login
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
                        fontSize: "14px"
                    }}
                >

                    ⚠️ {error}

                </div>

            )}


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
                        borderBottom: "1px solid #e2e8f0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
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
                            Menunggu Verifikasi
                        </h2>


                        <p
                            style={{
                                margin: "5px 0 0 0",
                                fontSize: "13px",
                                color: "#64748b"
                            }}
                        >
                            Daftar akun Pegawai berstatus Nonaktif
                        </p>

                    </div>


                    <div
                        style={{
                            background: "#fef3c7",
                            color: "#b45309",
                            padding: "8px 12px",
                            borderRadius: "8px",
                            fontSize: "13px",
                            fontWeight: "600"
                        }}
                    >

                        {data.length} Menunggu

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
                                Nama Pegawai
                            </th>

                            <th style={headerStyle}>
                                NIP
                            </th>

                            <th style={headerStyle}>
                                Username
                            </th>

                            <th style={headerStyle}>
                                Email
                            </th>

                            <th style={headerStyle}>
                                No HP
                            </th>

                            <th style={headerStyle}>
                                Tanggal Daftar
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
                                    width: "130px",
                                    textAlign: "center"
                                }}
                            >
                                Aksi
                            </th>

                        </tr>

                        </thead>


                        <tbody>

                        {
                            data.length === 0

                                ? (

                                    <tr>

                                        <td
                                            colSpan="9"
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
                                                ✅
                                            </div>


                                            <div
                                                style={{
                                                    fontSize: "14px",
                                                    fontWeight: "600"
                                                }}
                                            >
                                                Tidak ada akun Pegawai yang menunggu verifikasi.
                                            </div>

                                        </td>

                                    </tr>

                                )

                                : (

                                    data.map((item, index) => (

                                        <tr
                                            key={item.id_user}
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
                                                        fontWeight: "700",
                                                        color: "#334155",
                                                        fontSize: "13px"
                                                    }}
                                                >
                                                    {item.nama_lengkap}
                                                </div>

                                            </td>


                                            <td style={cellStyle}>
                                                {item.nip || "-"}
                                            </td>


                                            <td style={cellStyle}>
                                                {item.username}
                                            </td>


                                            <td style={cellStyle}>
                                                {item.email || "-"}
                                            </td>


                                            <td style={cellStyle}>
                                                {item.no_hp || "-"}
                                            </td>


                                            <td style={cellStyle}>
                                                {formatTanggal(item.created_at)}
                                            </td>


                                            <td
                                                style={{
                                                    ...cellStyle,
                                                    textAlign: "center"
                                                }}
                                            >

                                                <span
                                                    style={{
                                                        display: "inline-block",
                                                        background: "#fef3c7",
                                                        color: "#b45309",
                                                        border: "1px solid #fde68a",
                                                        padding: "6px 11px",
                                                        borderRadius: "20px",
                                                        fontSize: "11px",
                                                        fontWeight: "700",
                                                        whiteSpace: "nowrap"
                                                    }}
                                                >
                                                    ● Nonaktif
                                                </span>

                                            </td>


                                            <td
                                                style={{
                                                    ...cellStyle,
                                                    textAlign: "center"
                                                }}
                                            >

                                                <button

                                                    disabled={processingId === item.id_user}

                                                    onClick={() =>
                                                        setConfirmTarget(item)
                                                    }

                                                    style={{
                                                        border: "none",
                                                        borderRadius: "7px",
                                                        background:
                                                            processingId === item.id_user
                                                                ? "#93c5fd"
                                                                : "#1d4ed8",
                                                        color: "white",
                                                        cursor:
                                                            processingId === item.id_user
                                                                ? "not-allowed"
                                                                : "pointer",
                                                        padding: "8px 14px",
                                                        fontSize: "12px",
                                                        fontWeight: "700"
                                                    }}
                                                >

                                                    {
                                                        processingId === item.id_user
                                                            ? "Memproses..."
                                                            : "Aktifkan"
                                                    }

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
                    Verifikasi Pegawai
                </span>

            </div>


            {/* ================================= */}
            {/* MODAL KONFIRMASI */}
            {/* ================================= */}

            {confirmTarget && (

                <div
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
                                marginBottom: "12px"
                            }}
                        >
                            🔐
                        </div>


                        <h3
                            style={{
                                margin: "0 0 8px 0",
                                fontSize: "17px",
                                fontWeight: "700",
                                color: "#0f172a"
                            }}
                        >
                            Konfirmasi Aktivasi
                        </h3>


                        <p
                            style={{
                                margin: "0 0 22px 0",
                                fontSize: "14px",
                                color: "#475569",
                                lineHeight: "1.6"
                            }}
                        >
                            Apakah Anda yakin ingin mengaktifkan akun Pegawai{" "}
                            <strong>{confirmTarget.nama_lengkap}</strong> ini?
                        </p>


                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                justifyContent: "flex-end"
                            }}
                        >

                            <button
                                onClick={() => setConfirmTarget(null)}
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
                                onClick={handleAktifkan}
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
                                Ya, Aktifkan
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
// TABLE STYLE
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


export default VerifikasiPegawai;
