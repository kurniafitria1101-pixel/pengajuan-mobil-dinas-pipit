import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";


function TambahPengajuan() {

    const navigate = useNavigate();


    // =========================================
    // STATE
    // =========================================

    const [mobil, setMobil] = useState([]);

    const [sopir, setSopir] = useState([]);

    const [loading, setLoading] = useState(false);

    const [loadingData, setLoadingData] = useState(true);

    const [loadError, setLoadError] = useState("");

    const [errors, setErrors] = useState({});

    const [toast, setToast] = useState(null);


    const [form, setForm] = useState({

        id_mobil: "",
        unit_kerja: "",
        tujuan: "",
        keperluan: "",
        tanggal_berangkat: "",
        tanggal_kembali: "",
        jumlah_penumpang: 1,
        butuh_sopir: "Tidak",
        id_sopir: ""

    });


    // =========================================
    // AMBIL DATA MOBIL & SOPIR
    // =========================================

    useEffect(() => {

        getData();

    }, []);


    const getData = async () => {

        try {

            setLoadingData(true);

            setLoadError("");

            const [resMobil, resSopir] = await Promise.all([

                api.get("/mobil"),
                api.get("/sopir")

            ]);

            const mobilTersedia =
                resMobil.data.filter(
                    item => item.status === "Tersedia"
                );

            setMobil(mobilTersedia);

            setSopir(resSopir.data || []);

        } catch (error) {

            console.error(error);

            setLoadError(
                "Gagal memuat data kendaraan/sopir."
            );

        } finally {

            setLoadingData(false);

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
    // KENDARAAN TERPILIH
    // =========================================

    const selectedMobil =
        mobil.find(
            item => String(item.id_mobil) === String(form.id_mobil)
        );


    // =========================================
    // HANDLE INPUT
    // =========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (errors[name]) {

            setErrors({
                ...errors,
                [name]: ""
            });

        }

        if (name === "butuh_sopir" && value === "Tidak") {

            setForm({
                ...form,
                butuh_sopir: value,
                id_sopir: ""
            });

            return;

        }

        setForm({
            ...form,
            [name]: value
        });

    };


    // =========================================
    // VALIDASI FORM
    // =========================================

    const validateForm = () => {

        const nextErrors = {};

        if (!form.id_mobil) {
            nextErrors.id_mobil = "Kendaraan wajib dipilih.";
        }

        if (!form.unit_kerja.trim()) {
            nextErrors.unit_kerja = "Unit kerja wajib diisi.";
        }

        if (!form.tujuan.trim()) {
            nextErrors.tujuan = "Tujuan wajib diisi.";
        }

        if (!form.keperluan.trim()) {
            nextErrors.keperluan = "Keperluan wajib diisi.";
        }

        if (!form.tanggal_berangkat) {
            nextErrors.tanggal_berangkat = "Tanggal berangkat wajib diisi.";
        }

        if (!form.tanggal_kembali) {
            nextErrors.tanggal_kembali = "Tanggal kembali wajib diisi.";
        }

        if (
            form.tanggal_berangkat &&
            form.tanggal_kembali &&
            form.tanggal_kembali < form.tanggal_berangkat
        ) {
            nextErrors.tanggal_kembali =
                "Tanggal kembali tidak boleh lebih awal dari tanggal berangkat.";
        }

        const jumlah = Number(form.jumlah_penumpang);

        if (!jumlah || jumlah < 1) {
            nextErrors.jumlah_penumpang = "Jumlah penumpang minimal 1 orang.";
        } else if (selectedMobil && jumlah > selectedMobil.kapasitas) {
            nextErrors.jumlah_penumpang =
                `Jumlah penumpang melebihi kapasitas kendaraan (${selectedMobil.kapasitas} orang).`;
        }

        if (form.butuh_sopir === "Ya" && !form.id_sopir) {
            nextErrors.id_sopir = "Silakan pilih sopir.";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;

    };


    // =========================================
    // SUBMIT PENGAJUAN
    // =========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const user =
            JSON.parse(
                localStorage.getItem("user")
            );

        if (!user) {

            showToast(
                "error",
                "Session login tidak ditemukan. Silakan login kembali."
            );

            navigate("/login");

            return;

        }

        try {

            setLoading(true);

            await api.post(
                "/pengajuan",
                {

                    id_user: user.id_user,

                    id_mobil: Number(form.id_mobil),

                    unit_kerja: form.unit_kerja.trim(),

                    tujuan: form.tujuan.trim(),

                    keperluan: form.keperluan.trim(),

                    tanggal_berangkat: form.tanggal_berangkat,

                    tanggal_kembali: form.tanggal_kembali,

                    butuh_sopir: form.butuh_sopir,

                    id_sopir:
                        form.butuh_sopir === "Ya"
                            ? Number(form.id_sopir)
                            : null,

                    jumlah_penumpang: Number(form.jumlah_penumpang)

                }
            );

            showToast(
                "success",
                "Pengajuan berhasil dibuat."
            );

            setTimeout(() => {
                navigate("/pegawai/pengajuan");
            }, 800);

        } catch (error) {

            console.error(error);

            showToast(
                "error",
                error.response?.data?.message ||
                "Gagal membuat pengajuan."
            );

        } finally {

            setLoading(false);

        }

    };


    // =========================================
    // TAMPILAN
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
                    PENGAJUAN BARU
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
                    Buat Pengajuan Rental
                </h1>

                <p
                    style={{
                        margin: "8px 0 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    Isi data berikut untuk mengajukan kendaraan dinas.
                </p>

            </div>


            {loadError && (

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

                    <span>⚠️ {loadError}</span>

                    <button
                        onClick={getData}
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


            <form onSubmit={handleSubmit}>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "20px",
                        maxWidth: "720px"
                    }}
                >


                    {/* ================================= */}
                    {/* 1. DATA KENDARAAN */}
                    {/* ================================= */}

                    <FormSection number="1" title="Data Kendaraan">

                        <Field
                            label="Pilih Kendaraan"
                            required
                            error={errors.id_mobil}
                        >

                            <select
                                name="id_mobil"
                                value={form.id_mobil}
                                onChange={handleChange}
                                disabled={loadingData || loading}
                                style={inputStyle(errors.id_mobil)}
                            >

                                <option value="">
                                    {
                                        loadingData
                                            ? "Memuat kendaraan..."
                                            : mobil.length === 0
                                                ? "Tidak ada kendaraan tersedia"
                                                : "Pilih kendaraan"
                                    }
                                </option>

                                {
                                    mobil.map((item) => (

                                        <option key={item.id_mobil} value={item.id_mobil}>
                                            {item.merk} {item.tipe} - {item.plat_nomor} (Kapasitas {item.kapasitas} orang)
                                        </option>

                                    ))
                                }

                            </select>

                        </Field>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                                gap: "16px"
                            }}
                        >

                            <Field label="Butuh Sopir">

                                <select
                                    name="butuh_sopir"
                                    value={form.butuh_sopir}
                                    onChange={handleChange}
                                    disabled={loading}
                                    style={inputStyle()}
                                >
                                    <option value="Tidak">Tidak</option>
                                    <option value="Ya">Ya</option>
                                </select>

                            </Field>

                            {
                                form.butuh_sopir === "Ya" && (

                                    <Field
                                        label="Pilih Sopir"
                                        required
                                        error={errors.id_sopir}
                                    >

                                        <select
                                            name="id_sopir"
                                            value={form.id_sopir}
                                            onChange={handleChange}
                                            disabled={loadingData || loading}
                                            style={inputStyle(errors.id_sopir)}
                                        >

                                            <option value="">
                                                {
                                                    sopir.length === 0
                                                        ? "Tidak ada data sopir"
                                                        : "Pilih sopir"
                                                }
                                            </option>

                                            {
                                                sopir.map((item) => (
                                                    <option key={item.id_sopir} value={item.id_sopir}>
                                                        {item.nama_sopir}
                                                    </option>
                                                ))
                                            }

                                        </select>

                                    </Field>

                                )
                            }

                        </div>

                    </FormSection>


                    {/* ================================= */}
                    {/* 2. DATA PERJALANAN */}
                    {/* ================================= */}

                    <FormSection number="2" title="Data Perjalanan">

                        <Field label="Unit Kerja" required error={errors.unit_kerja}>

                            <input
                                type="text"
                                name="unit_kerja"
                                value={form.unit_kerja}
                                onChange={handleChange}
                                placeholder="Contoh: Bagian Umum"
                                disabled={loading}
                                style={inputStyle(errors.unit_kerja)}
                            />

                        </Field>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                                gap: "16px"
                            }}
                        >

                            <Field label="Tanggal Berangkat" required error={errors.tanggal_berangkat}>

                                <input
                                    type="date"
                                    name="tanggal_berangkat"
                                    value={form.tanggal_berangkat}
                                    onChange={handleChange}
                                    disabled={loading}
                                    style={inputStyle(errors.tanggal_berangkat)}
                                />

                            </Field>

                            <Field label="Tanggal Kembali" required error={errors.tanggal_kembali}>

                                <input
                                    type="date"
                                    name="tanggal_kembali"
                                    value={form.tanggal_kembali}
                                    onChange={handleChange}
                                    min={form.tanggal_berangkat || undefined}
                                    disabled={loading}
                                    style={inputStyle(errors.tanggal_kembali)}
                                />

                            </Field>

                        </div>

                        <Field label="Tujuan" required error={errors.tujuan}>

                            <input
                                type="text"
                                name="tujuan"
                                value={form.tujuan}
                                onChange={handleChange}
                                placeholder="Contoh: DKI Jakarta"
                                disabled={loading}
                                style={inputStyle(errors.tujuan)}
                            />

                        </Field>

                        <Field label="Keperluan" required error={errors.keperluan}>

                            <textarea
                                name="keperluan"
                                value={form.keperluan}
                                onChange={handleChange}
                                placeholder="Jelaskan keperluan perjalanan dinas..."
                                disabled={loading}
                                rows="4"
                                style={{
                                    ...inputStyle(errors.keperluan),
                                    resize: "vertical",
                                    minHeight: "100px"
                                }}
                            />

                        </Field>

                    </FormSection>


                    {/* ================================= */}
                    {/* 3. DATA PENUMPANG */}
                    {/* ================================= */}

                    <FormSection number="3" title="Data Penumpang">

                        <Field
                            label="Jumlah Penumpang"
                            required
                            error={errors.jumlah_penumpang}
                            hint={
                                selectedMobil
                                    ? `Kapasitas kendaraan: ${selectedMobil.kapasitas} orang`
                                    : null
                            }
                        >

                            <input
                                type="number"
                                name="jumlah_penumpang"
                                value={form.jumlah_penumpang}
                                onChange={handleChange}
                                min="1"
                                disabled={loading}
                                style={inputStyle(errors.jumlah_penumpang)}
                            />

                        </Field>

                    </FormSection>


                    {/* ================================= */}
                    {/* 4. RINGKASAN */}
                    {/* ================================= */}

                    {
                        (selectedMobil || form.tujuan || form.tanggal_berangkat) && (

                            <FormSection number="4" title="Ringkasan Pengajuan">

                                <div
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "8px",
                                        fontSize: "13px"
                                    }}
                                >

                                    <SummaryRow
                                        label="Kendaraan"
                                        value={
                                            selectedMobil
                                                ? `${selectedMobil.merk} ${selectedMobil.tipe} - ${selectedMobil.plat_nomor}`
                                                : "-"
                                        }
                                    />

                                    <SummaryRow
                                        label="Tujuan"
                                        value={form.tujuan || "-"}
                                    />

                                    <SummaryRow
                                        label="Tanggal"
                                        value={
                                            form.tanggal_berangkat && form.tanggal_kembali
                                                ? `${form.tanggal_berangkat} s/d ${form.tanggal_kembali}`
                                                : "-"
                                        }
                                    />

                                    <SummaryRow
                                        label="Jumlah Penumpang"
                                        value={`${form.jumlah_penumpang || 0} orang`}
                                    />

                                </div>

                            </FormSection>

                        )
                    }


                    {/* ================================= */}
                    {/* BUTTON */}
                    {/* ================================= */}

                    <div
                        style={{
                            display: "flex",
                            gap: "10px"
                        }}
                    >

                        <button
                            type="button"
                            onClick={() => navigate("/pegawai/pengajuan")}
                            disabled={loading}
                            style={{
                                flex: 1,
                                padding: "12px",
                                border: "1px solid #cbd5e1",
                                background: "#f8fafc",
                                color: "#475569",
                                borderRadius: "8px",
                                cursor: loading ? "not-allowed" : "pointer",
                                fontWeight: "600"
                            }}
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={loading || loadingData || mobil.length === 0}
                            style={{
                                flex: 2,
                                background:
                                    loading || loadingData || mobil.length === 0
                                        ? "#94a3b8"
                                        : "#1d4ed8",
                                color: "white",
                                padding: "12px 20px",
                                border: "none",
                                borderRadius: "8px",
                                cursor:
                                    loading || loadingData || mobil.length === 0
                                        ? "not-allowed"
                                        : "pointer",
                                fontWeight: "600",
                                fontSize: "14px"
                            }}
                        >
                            {loading ? "Mengirim..." : "Kirim Pengajuan"}
                        </button>

                    </div>

                </div>

            </form>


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
// FORM SECTION
// =============================================

function FormSection({ number, title, children }) {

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

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "18px"
                }}
            >

                <div
                    style={{
                        width: "26px",
                        height: "26px",
                        borderRadius: "50%",
                        background: "#eff6ff",
                        color: "#1d4ed8",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: "700",
                        flexShrink: 0
                    }}
                >
                    {number}
                </div>

                <h2
                    style={{
                        margin: 0,
                        fontSize: "15px",
                        fontWeight: "700",
                        color: "#0f172a"
                    }}
                >
                    {title}
                </h2>

            </div>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px"
                }}
            >
                {children}
            </div>

        </div>

    );

}


// =============================================
// FIELD
// =============================================

function Field({ label, required, error, hint, children }) {

    return (

        <div>

            <label
                style={{
                    display: "block",
                    marginBottom: "7px",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#334155"
                }}
            >
                {label}
                {required && (
                    <span style={{ color: "#dc2626", marginLeft: "3px" }}>*</span>
                )}
            </label>

            {children}

            {
                error ? (

                    <div
                        style={{
                            color: "#dc2626",
                            fontSize: "12px",
                            marginTop: "6px",
                            fontWeight: "600"
                        }}
                    >
                        {error}
                    </div>

                ) : hint ? (

                    <div
                        style={{
                            color: "#94a3b8",
                            fontSize: "12px",
                            marginTop: "6px"
                        }}
                    >
                        {hint}
                    </div>

                ) : null
            }

        </div>

    );

}


// =============================================
// SUMMARY ROW
// =============================================

function SummaryRow({ label, value }) {

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "16px"
            }}
        >

            <span style={{ color: "#64748b" }}>{label}</span>

            <span style={{ color: "#334155", fontWeight: "600", textAlign: "right" }}>
                {value}
            </span>

        </div>

    );

}


// =============================================
// STYLE
// =============================================

const inputStyle = (hasError) => ({

    width: "100%",
    boxSizing: "border-box",
    padding: "11px 12px",
    border: hasError
        ? "1px solid #dc2626"
        : "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "14px",
    color: "#334155",
    background: "white",
    outline: "none"

});


export default TambahPengajuan;
