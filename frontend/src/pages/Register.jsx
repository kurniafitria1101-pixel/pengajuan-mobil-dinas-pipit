import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        nama_lengkap: "",
        nip: "",
        username: "",
        email: "",
        no_hp: "",
        password: "",
        konfirmasi_password: ""
    });

    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");



    // ==============================
    // HANDLE INPUT
    // ==============================

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };



    // ==============================
    // SUBMIT REGISTER
    // ==============================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setErrorMessage("");
        setSuccessMessage("");



        // Validasi password

        if (form.password !== form.konfirmasi_password) {

            setErrorMessage(
                "Password dan konfirmasi password tidak sama."
            );

            return;
        }



        // Validasi password minimal

        if (form.password.length < 6) {

            setErrorMessage(
                "Password minimal 6 karakter."
            );

            return;
        }



        setLoading(true);



        try {

            await api.post("/auth/register", {

                nama_lengkap: form.nama_lengkap,
                nip: form.nip,
                username: form.username,
                email: form.email,
                no_hp: form.no_hp,
                password: form.password

            });



            setSuccessMessage(
                "Pendaftaran berhasil. Akun Anda menunggu persetujuan Admin."
            );



            // kosongkan form

            setForm({
                nama_lengkap: "",
                nip: "",
                username: "",
                email: "",
                no_hp: "",
                password: "",
                konfirmasi_password: ""
            });



            // arahkan ke login setelah beberapa saat

            setTimeout(() => {

                navigate("/login");

            }, 2000);



        } catch (error) {

            console.log(error);

            setErrorMessage(
                error.response?.data?.message ||
                "Pendaftaran gagal. Silakan coba lagi."
            );

        } finally {

            setLoading(false);

        }

    };



    return (

        <div style={styles.page}>

            <div style={styles.card}>

                {/* =========================
                    HEADER
                ========================= */}

                <div style={styles.header}>

                    <div style={styles.logo}>
                        🚗
                    </div>

                    <h1 style={styles.title}>
                        Daftar Akun Pegawai
                    </h1>

                    <p style={styles.subtitle}>
                        Sistem Informasi Rental Mobil
                        <br />
                        Dinas Pemerintahan
                    </p>

                </div>



                {/* =========================
                    INFORMATION
                ========================= */}

                <div style={styles.infoBox}>

                    <span style={styles.infoIcon}>
                        ℹ
                    </span>

                    <div>

                        <strong>
                            Pendaftaran Pegawai
                        </strong>

                        <p style={styles.infoText}>

                            Akun yang didaftarkan melalui
                            halaman ini akan memiliki akses
                            sebagai <strong>Pegawai</strong>.

                            <br />

                            Akun perlu disetujui oleh Admin
                            sebelum dapat digunakan.

                        </p>

                    </div>

                </div>



                {/* =========================
                    ERROR
                ========================= */}

                {errorMessage && (

                    <div style={styles.errorBox}>

                        {errorMessage}

                    </div>

                )}



                {/* =========================
                    SUCCESS
                ========================= */}

                {successMessage && (

                    <div style={styles.successBox}>

                        {successMessage}

                    </div>

                )}



                {/* =========================
                    FORM
                ========================= */}

                <form
                    onSubmit={handleSubmit}
                    style={styles.form}
                >


                    {/* NAMA */}

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            Nama Lengkap
                        </label>

                        <input
                            type="text"
                            name="nama_lengkap"
                            value={form.nama_lengkap}
                            onChange={handleChange}
                            placeholder="Masukkan nama lengkap"
                            required
                            style={styles.input}
                        />

                    </div>



                    {/* NIP */}

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            NIP
                        </label>

                        <input
                            type="text"
                            name="nip"
                            value={form.nip}
                            onChange={handleChange}
                            placeholder="Masukkan NIP"
                            required
                            style={styles.input}
                        />

                    </div>



                    {/* USERNAME */}

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            placeholder="Masukkan username"
                            required
                            autoComplete="username"
                            style={styles.input}
                        />

                    </div>



                    {/* EMAIL */}

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Masukkan email"
                            required
                            style={styles.input}
                        />

                    </div>



                    {/* NO HP */}

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            No. HP
                        </label>

                        <input
                            type="text"
                            name="no_hp"
                            value={form.no_hp}
                            onChange={handleChange}
                            placeholder="Masukkan nomor HP"
                            required
                            style={styles.input}
                        />

                    </div>



                    {/* PASSWORD */}

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Masukkan password"
                            required
                            autoComplete="new-password"
                            style={styles.input}
                        />

                    </div>



                    {/* KONFIRMASI */}

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            Konfirmasi Password
                        </label>

                        <input
                            type="password"
                            name="konfirmasi_password"
                            value={form.konfirmasi_password}
                            onChange={handleChange}
                            placeholder="Ulangi password"
                            required
                            autoComplete="new-password"
                            style={styles.input}
                        />

                    </div>



                    {/* BUTTON */}

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...styles.button,
                            opacity: loading ? 0.7 : 1,
                            cursor: loading
                                ? "not-allowed"
                                : "pointer"
                        }}
                    >

                        {loading
                            ? "Mendaftarkan..."
                            : "Daftar sebagai Pegawai"
                        }

                    </button>


                </form>



                {/* =========================
                    LOGIN LINK
                ========================= */}

                <div style={styles.loginArea}>

                    <span>
                        Sudah memiliki akun?
                    </span>

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        style={styles.loginLink}
                    >
                        Login
                    </button>

                </div>



                {/* FOOTER */}

                <div style={styles.footer}>

                    © 2026 Rental Mobil Dinas

                </div>

            </div>

        </div>

    );

}



const styles = {

    page: {

        minHeight: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        background: "#f1f5f9",

        padding: "30px 20px",

        boxSizing: "border-box"

    },



    card: {

        width: "100%",

        maxWidth: "500px",

        background: "#ffffff",

        borderRadius: "16px",

        padding: "36px",

        boxSizing: "border-box",

        boxShadow:
            "0 10px 30px rgba(15, 23, 42, 0.08)"

    },



    header: {

        textAlign: "center",

        marginBottom: "24px"

    },



    logo: {

        fontSize: "36px",

        marginBottom: "6px"

    },



    title: {

        margin: "0",

        fontSize: "27px",

        fontWeight: "700",

        color: "#172554"

    },



    subtitle: {

        marginTop: "8px",

        marginBottom: "0",

        fontSize: "14px",

        lineHeight: "1.6",

        color: "#64748b"

    },



    infoBox: {

        display: "flex",

        gap: "12px",

        background: "#eff6ff",

        border: "1px solid #bfdbfe",

        borderRadius: "10px",

        padding: "14px",

        marginBottom: "20px",

        color: "#1e40af",

        fontSize: "13px",

        lineHeight: "1.5"

    },



    infoIcon: {

        width: "22px",

        height: "22px",

        display: "flex",

        alignItems: "center",

        justifyContent: "center",

        flexShrink: 0,

        background: "#dbeafe",

        borderRadius: "50%",

        fontWeight: "700"

    },



    infoText: {

        margin: "4px 0 0 0",

        color: "#475569"

    },



    errorBox: {

        background: "#fef2f2",

        border: "1px solid #fecaca",

        color: "#b91c1c",

        padding: "12px 14px",

        borderRadius: "8px",

        fontSize: "13px",

        marginBottom: "16px"

    },



    successBox: {

        background: "#f0fdf4",

        border: "1px solid #bbf7d0",

        color: "#15803d",

        padding: "12px 14px",

        borderRadius: "8px",

        fontSize: "13px",

        marginBottom: "16px"

    },



    form: {

        display: "flex",

        flexDirection: "column",

        gap: "15px"

    },



    formGroup: {

        display: "flex",

        flexDirection: "column",

        gap: "7px"

    },



    label: {

        fontSize: "13px",

        fontWeight: "600",

        color: "#334155"

    },



    input: {

        width: "100%",

        height: "44px",

        padding: "0 13px",

        borderRadius: "8px",

        border: "1px solid #cbd5e1",

        background: "#ffffff",

        color: "#1e293b",

        fontSize: "14px",

        outline: "none",

        boxSizing: "border-box"

    },



    button: {

        width: "100%",

        height: "46px",

        marginTop: "5px",

        border: "none",

        borderRadius: "8px",

        background: "#27218f",

        color: "#ffffff",

        fontSize: "14px",

        fontWeight: "600"

    },



    loginArea: {

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        gap: "5px",

        marginTop: "22px",

        paddingTop: "20px",

        borderTop: "1px solid #e2e8f0",

        fontSize: "13px",

        color: "#64748b"

    },



    loginLink: {

        border: "none",

        background: "transparent",

        color: "#27218f",

        fontWeight: "700",

        cursor: "pointer",

        padding: "0"

    },



    footer: {

        textAlign: "center",

        marginTop: "20px",

        color: "#94a3b8",

        fontSize: "11px"

    }

};



export default Register;