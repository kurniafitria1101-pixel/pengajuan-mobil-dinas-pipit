import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";


function Login() {

    const navigate = useNavigate();


    // =====================================================
    // FORM LOGIN
    // =====================================================

    const [form, setForm] = useState({

        username: "",
        password: ""

    });


    // =====================================================
    // STATE
    // =====================================================

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // =====================================================
    // HANDLE INPUT
    // =====================================================

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });


        // Hapus pesan error ketika user mulai mengetik lagi

        setError("");

    };


    // =====================================================
    // HANDLE LOGIN
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        // Reset error

        setError("");


        // =================================================
        // VALIDASI FORM
        // =================================================

        if (
            !form.username.trim() ||
            !form.password
        ) {

            setError(
                "Username dan password wajib diisi."
            );

            return;

        }


        try {

            // =================================================
            // LOADING
            // =================================================

            setLoading(true);


            // =================================================
            // DATA YANG DIKIRIM KE BACKEND
            // =================================================

            const loginData = {

                username: form.username.trim(),

                password: form.password

            };


            console.log(
                "DATA LOGIN:",
                loginData
            );


            // =================================================
            // REQUEST LOGIN
            // =================================================

            const response = await api.post(
                "/auth/login",
                loginData
            );
            

            console.log(
                "RESPONSE LOGIN:",
                response.data
            );


            // =================================================
            // AMBIL DATA DARI RESPONSE BACKEND
            // =================================================

            const token =
                response.data.token;


            const user =
                response.data.user;


            // =================================================
            // VALIDASI RESPONSE
            // =================================================

            if (!token || !user) {

                setError(
                    "Response login dari server tidak lengkap."
                );

                return;

            }


            // =================================================
            // CEK ROLE
            // =================================================
            //
            // Backend kita mengirim:
            //
            // user: {
            //     id_user: 1,
            //     nama: "Admin Dion",
            //     username: "admin",
            //     role: 1
            // }
            //
            // Jadi yang digunakan adalah:
            //
            // user.role
            //
            // BUKAN:
            //
            // user.id_role
            //
            // =================================================

            const role =
                Number(user.role);


            console.log(
                "USER LOGIN:",
                user
            );


            console.log(
                "ROLE LOGIN:",
                role
            );


            // =================================================
            // SIMPAN TOKEN
            // =================================================

            localStorage.setItem(
                "token",
                token
            );


            // =================================================
            // SIMPAN DATA USER
            // =================================================

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );


            // =================================================
            // REDIRECT BERDASARKAN ROLE
            // =================================================

            if (role === 1) {

                console.log(
                    "Login sebagai ADMIN"
                );


                navigate(
                    "/admin/dashboard",
                    {
                        replace: true
                    }
                );


                return;

            }


            if (role === 2) {

                console.log(
                    "Login sebagai PEGAWAI"
                );


                navigate(
                    "/pegawai/dashboard",
                    {
                        replace: true
                    }
                );


                return;

            }


            if (role === 3) {

                console.log(
                    "Login sebagai PIMPINAN"
                );


                navigate(
                    "/pimpinan/dashboard",
                    {
                        replace: true
                    }
                );


                return;

            }


            // =================================================
            // ROLE TIDAK DIKENALI
            // =================================================

            console.error(
                "ROLE TIDAK DIKENALI:",
                user.role
            );


            // Hapus session karena role tidak valid

            localStorage.removeItem("token");

            localStorage.removeItem("user");


            setError(
                "Role akun tidak dikenali. Silakan hubungi Admin."
            );


        } catch (error) {

            // =================================================
            // ERROR LOGIN
            // =================================================

            console.error(
                "LOGIN ERROR:",
                error
            );


            console.error(
                "RESPONSE ERROR:",
                error.response?.data
            );


            // Jangan simpan login kalau gagal

            localStorage.removeItem("token");

            localStorage.removeItem("user");


            // =================================================
            // PESAN ERROR DARI BACKEND
            // =================================================

            setError(

                error.response?.data?.message ||

                "Login gagal. Periksa username dan password."

            );


        } finally {

            // =================================================
            // STOP LOADING
            // =================================================

            setLoading(false);

        }

    };


    // =====================================================
    // TAMPILAN
    // =====================================================

    return (

        <div
            style={{
                minHeight: "100vh",

                background: "#f1f5f9",

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                padding: "24px",

                boxSizing: "border-box"
            }}
        >

            {/* =================================================
                LOGIN CARD
            ================================================= */}

            <div
                style={{
                    width: "100%",

                    maxWidth: "470px",

                    background: "#ffffff",

                    borderRadius: "16px",

                    padding: "40px",

                    boxSizing: "border-box",

                    boxShadow:
                        "0 10px 30px rgba(15,23,42,0.08)",

                    border:
                        "1px solid #e2e8f0"
                }}
            >


                {/* =================================================
                    HEADER
                ================================================= */}

                <div
                    style={{
                        textAlign: "center",

                        marginBottom: "30px"
                    }}
                >

                    <div
                        style={{
                            display: "flex",

                            alignItems: "center",

                            justifyContent: "center",

                            gap: "10px",

                            marginBottom: "8px"
                        }}
                    >

                        <span
                            style={{
                                fontSize: "30px"
                            }}
                        >
                            🚗
                        </span>


                        <h1
                            style={{
                                margin: 0,

                                fontSize: "27px",

                                fontWeight: "700",

                                color: "#1e1b8f"
                            }}
                        >
                            Rental Mobil Dinas
                        </h1>

                    </div>


                    <p
                        style={{
                            margin: 0,

                            fontSize: "13px",

                            color: "#64748b",

                            lineHeight: "1.5"
                        }}
                    >
                        Sistem Informasi Rental Mobil
                        <br />
                        Dinas Pemerintahan
                    </p>

                </div>


                {/* =================================================
                    ERROR MESSAGE
                ================================================= */}

                {error && (

                    <div
                        style={{
                            background: "#fef2f2",

                            border:
                                "1px solid #fecaca",

                            color: "#b91c1c",

                            padding:
                                "11px 13px",

                            borderRadius: "8px",

                            marginBottom: "18px",

                            fontSize: "13px",

                            lineHeight: "1.5"
                        }}
                    >

                        ⚠️ {error}

                    </div>

                )}


                {/* =================================================
                    FORM
                ================================================= */}

                <form
                    onSubmit={handleSubmit}
                >


                    {/* =================================================
                        USERNAME
                    ================================================= */}

                    <div
                        style={{
                            marginBottom: "18px"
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
                            Username
                        </label>


                        <input
                            type="text"

                            name="username"

                            value={form.username}

                            onChange={handleChange}

                            placeholder="Masukkan username"

                            autoComplete="username"

                            disabled={loading}

                            style={{
                                width: "100%",

                                padding:
                                    "11px 13px",

                                border:
                                    "1px solid #cbd5e1",

                                borderRadius: "8px",

                                fontSize: "14px",

                                outline: "none",

                                boxSizing:
                                    "border-box",

                                color: "#0f172a",

                                background:
                                    loading
                                        ? "#f8fafc"
                                        : "#ffffff"
                            }}
                        />

                    </div>


                    {/* =================================================
                        PASSWORD
                    ================================================= */}

                    <div
                        style={{
                            marginBottom: "22px"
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
                            Password
                        </label>


                        <input
                            type="password"

                            name="password"

                            value={form.password}

                            onChange={handleChange}

                            placeholder="Masukkan password"

                            autoComplete="current-password"

                            disabled={loading}

                            style={{
                                width: "100%",

                                padding:
                                    "11px 13px",

                                border:
                                    "1px solid #cbd5e1",

                                borderRadius: "8px",

                                fontSize: "14px",

                                outline: "none",

                                boxSizing:
                                    "border-box",

                                color: "#0f172a",

                                background:
                                    loading
                                        ? "#f8fafc"
                                        : "#ffffff"
                            }}
                        />

                    </div>


                    {/* =================================================
                        LOGIN BUTTON
                    ================================================= */}

                    <button
                        type="submit"

                        disabled={loading}

                        style={{
                            width: "100%",

                            padding: "12px",

                            border: "none",

                            borderRadius: "8px",

                            background:
                                loading
                                    ? "#94a3b8"
                                    : "#211b8f",

                            color: "#ffffff",

                            fontSize: "14px",

                            fontWeight: "600",

                            cursor:
                                loading
                                    ? "not-allowed"
                                    : "pointer",

                            transition:
                                "0.2s"
                        }}
                    >

                        {loading
                            ? "Memproses..."
                            : "Login"
                        }

                    </button>

                </form>


                {/* =================================================
                    REGISTER
                ================================================= */}

                <div
                    style={{
                        textAlign: "center",

                        marginTop: "22px",

                        paddingTop: "20px",

                        borderTop:
                            "1px solid #e2e8f0",

                        fontSize: "13px",

                        color: "#64748b"
                    }}
                >

                    <span>
                        Belum memiliki akun?
                    </span>


                    <button
                        type="button"

                        onClick={() =>
                            navigate("/register")
                        }

                        style={{
                            marginLeft: "5px",

                            padding: 0,

                            border: "none",

                            background:
                                "transparent",

                            color: "#2563eb",

                            fontSize: "13px",

                            fontWeight: "700",

                            cursor: "pointer"
                        }}
                    >
                        Daftar sebagai Pegawai
                    </button>

                </div>


                {/* =================================================
                    FOOTER
                ================================================= */}

                <div
                    style={{
                        textAlign: "center",

                        marginTop: "24px",

                        fontSize: "11px",

                        color: "#94a3b8",

                        lineHeight: "1.5"
                    }}
                >

                    © 2026 Rental Mobil Dinas

                    <br />

                    Sistem Informasi Pemerintahan

                </div>


            </div>

        </div>

    );

}


export default Login;