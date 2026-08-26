import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../api/axios";
import BackButton from "../../components/BackButton";


const PAGE_SIZE = 10;

const VALID_STATUS = ["Menunggu", "Disetujui", "Ditolak"];


function LaporanPimpinan() {

    const navigate = useNavigate();

    // Mendukung deep-link dari Dashboard, contoh: /pimpinan/laporan?status=Menunggu
    const [searchParams, setSearchParams] = useSearchParams();

    const initialStatus = (() => {

        const statusFromUrl = searchParams.get("status");

        return VALID_STATUS.includes(statusFromUrl) ? statusFromUrl : "";

    })();


    // =========================================
    // STATE
    // =========================================

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [filters, setFilters] = useState({
        status: initialStatus,
        tanggal_awal: "",
        tanggal_akhir: ""
    });

    const [filterForm, setFilterForm] = useState({
        status: initialStatus,
        tanggal_awal: "",
        tanggal_akhir: ""
    });

    const [mobilList, setMobilList] = useState([]);

    // Filter "Kendaraan Digunakan" murni dibaca dari URL (tidak perlu state
    // tersendiri), supaya klik card di halaman yang sama langsung tersinkron.
    const kendaraanFilterActive = searchParams.get("kendaraan") === "digunakan";


    // =========================================
    // LOAD DATA
    // =========================================

    useEffect(() => {

        getLaporan(filters);

    }, [filters]);


    // Sinkronkan filter status ketika card di halaman ini sendiri diklik
    // (navigasi ke query string yang sama, tanpa remount komponen).
    useEffect(() => {

        const statusFromUrl = searchParams.get("status");

        const nextStatus = VALID_STATUS.includes(statusFromUrl) ? statusFromUrl : "";

        setFilterForm((prev) => ({ ...prev, status: nextStatus }));

        setFilters((prev) => ({ ...prev, status: nextStatus }));

    }, [searchParams.get("status")]);


    // Ambil status kendaraan (Tersedia/Dipakai/Servis) dari endpoint mobil
    // yang sudah ada, dipakai untuk menentukan "kendaraan digunakan".
    useEffect(() => {

        api.get("/mobil")
            .then((response) => setMobilList(response.data || []))
            .catch((error) => console.error(error));

    }, []);


    const platDigunakanSet = useMemo(() => {

        return new Set(
            mobilList
                .filter((item) => item.status === "Dipakai")
                .map((item) => item.plat_nomor)
        );

    }, [mobilList]);


    const getLaporan = async (activeFilters) => {

        try {

            setLoading(true);

            setError("");

            const params = {};

            if (activeFilters.status) {
                params.status = activeFilters.status;
            }

            if (activeFilters.tanggal_awal) {
                params.tanggal_awal = activeFilters.tanggal_awal;
            }

            if (activeFilters.tanggal_akhir) {
                params.tanggal_akhir = activeFilters.tanggal_akhir;
            }

            const response =
                await api.get("/laporan", { params });

            setData(response.data || []);

            setPage(1);

        } catch (error) {

            console.error(error);

            setError(
                "Gagal memuat data laporan."
            );

        } finally {

            setLoading(false);

        }

    };


    const applyFilter = () => {

        setFilters(filterForm);

        if (filterForm.status) {
            setSearchParams({ status: filterForm.status });
        } else {
            setSearchParams({});
        }

    };


    const resetFilter = () => {

        const empty = { status: "", tanggal_awal: "", tanggal_akhir: "" };

        setFilterForm(empty);

        setFilters(empty);

        setSearch("");

        setSearchParams({});

    };


    // =========================================
    // SEARCH (client-side pada data hasil filter)
    // =========================================

    const filteredData = useMemo(() => {

        const keyword = search.trim().toLowerCase();

        return data.filter((item) => {

            if (kendaraanFilterActive && !platDigunakanSet.has(item.plat_nomor)) {
                return false;
            }

            if (!keyword) {
                return true;
            }

            const haystack = [
                item.nama_lengkap,
                item.unit_kerja,
                item.merk,
                item.tipe,
                item.tujuan
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            return haystack.includes(keyword);

        });

    }, [data, search, kendaraanFilterActive, platDigunakanSet]);


    // =========================================
    // RINGKASAN
    // =========================================

    const summary = useMemo(() => {

        const kendaraanDigunakanUnik = new Set(
            data
                .filter((item) => platDigunakanSet.has(item.plat_nomor))
                .map((item) => item.plat_nomor)
        );

        return {
            total: data.length,
            disetujui: data.filter(item => item.status === "Disetujui").length,
            ditolak: data.filter(item => item.status === "Ditolak").length,
            kendaraanDigunakan: kendaraanDigunakanUnik.size
        };

    }, [data, platDigunakanSet]);


    // =========================================
    // PAGINATION
    // =========================================

    const totalPages =
        Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE));

    const pagedData = useMemo(() => {

        const start = (page - 1) * PAGE_SIZE;

        return filteredData.slice(start, start + PAGE_SIZE);

    }, [filteredData, page]);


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

            <div className="no-print">

                <BackButton
                    to="/pimpinan/dashboard"
                    label="Kembali ke Dashboard"
                />

            </div>


            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div
                className="no-print"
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
                        LAPORAN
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
                        Laporan Rental Mobil Dinas
                    </h1>

                    <p style={{ margin: "8px 0 0 0", color: "#64748b", fontSize: "14px" }}>
                        Monitoring dan ringkasan penggunaan kendaraan dinas.
                    </p>

                </div>

                <button
                    onClick={() => window.print()}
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
                    🖨 Cetak Laporan
                </button>

            </div>


            {/* Judul khusus tampilan cetak */}

            <div className="print-only" style={{ marginBottom: "20px" }}>

                <h1 style={{ margin: 0, fontSize: "22px" }}>Laporan Rental Mobil Dinas</h1>
                <p style={{ margin: "4px 0 0 0", color: "#64748b" }}>
                    Dicetak pada {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                </p>

            </div>


            {/* ================================= */}
            {/* ERROR */}
            {/* ================================= */}

            {error && (

                <div
                    className="no-print"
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
                        onClick={() => getLaporan(filters)}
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

                <SummaryFilterCard
                    label="Total Pengajuan"
                    value={summary.total}
                    linkText="Lihat laporan →"
                    color="#2563eb"
                    active={!searchParams.get("status") && !kendaraanFilterActive}
                    onClick={() => navigate("/pimpinan/laporan")}
                    ariaLabel="Lihat seluruh data laporan"
                />

                <SummaryFilterCard
                    label="Total Disetujui"
                    value={summary.disetujui}
                    linkText="Lihat laporan →"
                    color="#16a34a"
                    active={searchParams.get("status") === "Disetujui"}
                    onClick={() => navigate("/pimpinan/laporan?status=Disetujui")}
                    ariaLabel="Lihat laporan berstatus disetujui"
                />

                <SummaryFilterCard
                    label="Total Ditolak"
                    value={summary.ditolak}
                    linkText="Lihat laporan →"
                    color="#dc2626"
                    active={searchParams.get("status") === "Ditolak"}
                    onClick={() => navigate("/pimpinan/laporan?status=Ditolak")}
                    ariaLabel="Lihat laporan berstatus ditolak"
                />

                <SummaryFilterCard
                    label="Kendaraan Digunakan"
                    value={summary.kendaraanDigunakan}
                    linkText="Lihat laporan →"
                    color="#b45309"
                    active={kendaraanFilterActive}
                    onClick={() => navigate("/pimpinan/laporan?kendaraan=digunakan")}
                    ariaLabel="Lihat laporan kendaraan yang sedang digunakan"
                />

            </div>


            {/* ================================= */}
            {/* FILTER */}
            {/* ================================= */}

            <div
                className="no-print"
                style={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    boxShadow: "0 4px 15px rgba(15,23,42,0.05)",
                    padding: "20px 22px",
                    marginBottom: "22px"
                }}
            >

                <h2 style={{ margin: "0 0 16px 0", fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>
                    Filter Laporan
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                        gap: "14px",
                        marginBottom: "16px"
                    }}
                >

                    <div>

                        <label style={labelStyle}>Status</label>

                        <select
                            value={filterForm.status}
                            onChange={(e) => setFilterForm({ ...filterForm, status: e.target.value })}
                            style={inputStyle}
                        >
                            <option value="">Semua</option>
                            <option value="Menunggu">Menunggu</option>
                            <option value="Disetujui">Disetujui</option>
                            <option value="Ditolak">Ditolak</option>
                        </select>

                    </div>

                    <div>

                        <label style={labelStyle}>Tanggal Mulai</label>

                        <input
                            type="date"
                            value={filterForm.tanggal_awal}
                            onChange={(e) => setFilterForm({ ...filterForm, tanggal_awal: e.target.value })}
                            style={inputStyle}
                        />

                    </div>

                    <div>

                        <label style={labelStyle}>Tanggal Selesai</label>

                        <input
                            type="date"
                            value={filterForm.tanggal_akhir}
                            onChange={(e) => setFilterForm({ ...filterForm, tanggal_akhir: e.target.value })}
                            style={inputStyle}
                        />

                    </div>

                    <div>

                        <label style={labelStyle}>Cari</label>

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Cari pegawai, kendaraan, tujuan..."
                            style={inputStyle}
                        />

                    </div>

                </div>

                <div style={{ display: "flex", gap: "10px" }}>

                    <button
                        onClick={applyFilter}
                        style={{
                            background: "#1d4ed8",
                            color: "white",
                            border: "none",
                            padding: "10px 18px",
                            borderRadius: "8px",
                            fontSize: "13px",
                            fontWeight: "700",
                            cursor: "pointer"
                        }}
                    >
                        Terapkan Filter
                    </button>

                    <button
                        onClick={resetFilter}
                        style={{
                            background: "white",
                            color: "#475569",
                            border: "1px solid #cbd5e1",
                            padding: "10px 18px",
                            borderRadius: "8px",
                            fontSize: "13px",
                            fontWeight: "700",
                            cursor: "pointer"
                        }}
                    >
                        Reset
                    </button>

                </div>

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

                <div style={{ padding: "19px 22px", borderBottom: "1px solid #e2e8f0" }}>

                    <h2 style={{ margin: 0, fontSize: "18px", fontWeight: "700", color: "#0f172a" }}>
                        Data Laporan Pengajuan
                    </h2>

                    <p style={{ margin: "5px 0 0 0", fontSize: "13px", color: "#64748b" }}>
                        Menampilkan {filteredData.length} dari {data.length} data
                    </p>

                </div>

                <div style={{ overflowX: "auto" }}>

                    <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "1000px" }}>

                        <thead>

                        <tr style={{ background: "#f8fafc" }}>

                            <th style={{ ...headerStyleTable, width: "50px", textAlign: "center" }}>No</th>
                            <th style={headerStyleTable}>Pegawai</th>
                            <th style={headerStyleTable}>Kendaraan</th>
                            <th style={headerStyleTable}>Tujuan</th>
                            <th style={headerStyleTable}>Tanggal</th>
                            <th style={{ ...headerStyleTable, textAlign: "center" }}>Penumpang</th>
                            <th style={headerStyleTable}>Sopir</th>
                            <th style={{ ...headerStyleTable, textAlign: "center" }}>Status</th>
                            <th className="no-print" style={{ ...headerStyleTable, width: "90px", textAlign: "center" }}>Aksi</th>

                        </tr>

                        </thead>

                        <tbody>

                        {
                            pagedData.length === 0 ? (

                                <tr>

                                    <td colSpan="9" style={{ padding: "50px 20px", textAlign: "center", color: "#64748b" }}>

                                        <div style={{ fontSize: "30px", marginBottom: "8px" }}>📄</div>

                                        <div style={{ fontSize: "14px", fontWeight: "600" }}>
                                            {
                                                data.length === 0
                                                    ? "Belum Ada Data"
                                                    : "Tidak ada data yang sesuai dengan filter."
                                            }
                                        </div>

                                        {
                                            data.length === 0 && (

                                                <div style={{ fontSize: "13px", marginTop: "4px" }}>
                                                    Belum terdapat pengajuan rental kendaraan.
                                                </div>

                                            )
                                        }

                                    </td>

                                </tr>

                            ) : (

                                pagedData.map((item, index) => (

                                    <tr key={item.id_pengajuan} style={{ borderBottom: "1px solid #e2e8f0" }}>

                                        <td style={{ ...cellStyleTable, textAlign: "center", color: "#64748b", fontWeight: "600" }}>
                                            {(page - 1) * PAGE_SIZE + index + 1}
                                        </td>

                                        <td style={cellStyleTable}>

                                            <div style={{ fontWeight: "600", color: "#334155", fontSize: "13px" }}>
                                                {item.nama_lengkap}
                                            </div>

                                            <div style={{ color: "#94a3b8", fontSize: "11px", marginTop: "2px" }}>
                                                {item.unit_kerja || "-"}
                                            </div>

                                        </td>

                                        <td style={cellStyleTable}>

                                            <div style={{ fontWeight: "600", color: "#334155", fontSize: "13px" }}>
                                                {item.merk} {item.tipe}
                                            </div>

                                            <div style={{ color: "#94a3b8", fontSize: "11px", marginTop: "2px" }}>
                                                {item.plat_nomor}
                                            </div>

                                        </td>

                                        <td style={{ ...cellStyleTable, maxWidth: "150px" }}>
                                            {item.tujuan}
                                        </td>

                                        <td style={{ ...cellStyleTable, whiteSpace: "nowrap" }}>
                                            {formatTanggal(item.tanggal_berangkat)}
                                            <br />
                                            <span style={{ color: "#94a3b8", fontSize: "11px" }}>s/d</span>
                                            <br />
                                            {formatTanggal(item.tanggal_kembali)}
                                        </td>

                                        <td style={{ ...cellStyleTable, textAlign: "center", whiteSpace: "nowrap" }}>
                                            {item.jumlah_penumpang} orang
                                        </td>

                                        <td style={cellStyleTable}>
                                            {item.butuh_sopir === "Ya" ? (item.nama_sopir || "-") : "-"}
                                        </td>

                                        <td style={{ ...cellStyleTable, textAlign: "center" }}>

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

                                            {
                                                item.status === "Ditolak" && item.catatan && (

                                                    <div
                                                        style={{
                                                            marginTop: "6px",
                                                            fontSize: "11px",
                                                            color: "#991b1b",
                                                            textAlign: "left",
                                                            maxWidth: "180px"
                                                        }}
                                                    >
                                                        <strong>Alasan:</strong> {item.catatan}
                                                    </div>

                                                )
                                            }

                                        </td>

                                        <td className="no-print" style={{ ...cellStyleTable, textAlign: "center" }}>

                                            <button
                                                onClick={() => navigate(`/pimpinan/pengajuan/${item.id_pengajuan}`)}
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

                                        </td>

                                    </tr>

                                ))

                            )
                        }

                        </tbody>

                    </table>

                </div>


                {/* ================================= */}
                {/* PAGINATION */}
                {/* ================================= */}

                {
                    filteredData.length > PAGE_SIZE && (

                        <div
                            className="no-print"
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: "8px",
                                padding: "16px 22px",
                                borderTop: "1px solid #e2e8f0"
                            }}
                        >

                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                style={pageButtonStyle(page === 1)}
                            >
                                Sebelumnya
                            </button>

                            {
                                Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (

                                    <button
                                        key={p}
                                        onClick={() => setPage(p)}
                                        style={{
                                            ...pageButtonStyle(false),
                                            background: p === page ? "#1d4ed8" : "white",
                                            color: p === page ? "white" : "#334155",
                                            borderColor: p === page ? "#1d4ed8" : "#cbd5e1"
                                        }}
                                    >
                                        {p}
                                    </button>

                                ))
                            }

                            <button
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                style={pageButtonStyle(page === totalPages)}
                            >
                                Berikutnya
                            </button>

                        </div>

                    )
                }

            </div>


        </div>

    );

}


// =============================================
// SUMMARY FILTER CARD (card ringkasan yang
// berfungsi sebagai shortcut filter laporan)
// =============================================

function SummaryFilterCard({ label, value, linkText, color, active, onClick, ariaLabel }) {

    const [hovered, setHovered] = useState(false);

    return (

        <button
            type="button"

            onClick={onClick}

            aria-pressed={active}
            aria-label={ariaLabel}

            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}

            style={{
                background: "white",
                border: active || hovered ? `1px solid ${color}` : "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "16px 18px",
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

            <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600", marginBottom: "4px" }}>
                {label}
            </div>

            <div style={{ fontSize: "22px", fontWeight: "700", color }}>
                {value}
            </div>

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

const labelStyle = {
    display: "block",
    marginBottom: "7px",
    fontSize: "13px",
    fontWeight: "600",
    color: "#334155"
};


const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "13px",
    color: "#334155",
    outline: "none"
};


const headerStyleTable = {
    padding: "13px 14px",
    textAlign: "left",
    fontSize: "12px",
    fontWeight: "700",
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
    whiteSpace: "nowrap"
};


const cellStyleTable = {
    padding: "14px",
    fontSize: "13px",
    color: "#475569",
    verticalAlign: "middle"
};


const pageButtonStyle = (disabled) => ({
    border: "1px solid #cbd5e1",
    background: "white",
    color: disabled ? "#cbd5e1" : "#334155",
    borderRadius: "7px",
    padding: "7px 12px",
    fontSize: "12px",
    fontWeight: "700",
    cursor: disabled ? "not-allowed" : "pointer"
});


export default LaporanPimpinan;
