import db from "../config/db.mjs";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// ======================================================
// LOGIN
// ======================================================

export const login = async (req, res) => {

    try {

        const {
            username,
            password
        } = req.body;


        // --------------------------------------------------
        // VALIDASI INPUT
        // --------------------------------------------------

        if (!username || !password) {

            return res.status(400).json({
                message: "Username dan password wajib diisi"
            });

        }


        // --------------------------------------------------
        // BERSIHKAN INPUT
        // --------------------------------------------------

        const usernameClean = username.trim();


        // --------------------------------------------------
        // CARI USER
        // --------------------------------------------------

        const [rows] = await db.query(
            `
            SELECT
                id_user,
                id_role,
                nama_lengkap,
                nip,
                username,
                password,
                email,
                no_hp,
                status
            FROM users
            WHERE username = ?
            LIMIT 1
            `,
            [usernameClean]
        );


        // --------------------------------------------------
        // USER TIDAK DITEMUKAN
        // --------------------------------------------------

        if (rows.length === 0) {

            return res.status(404).json({
                message: "Username tidak ditemukan"
            });

        }


        const user = rows[0];


        // --------------------------------------------------
        // CEK STATUS AKUN
        // --------------------------------------------------

        if (user.status !== "Aktif") {

            return res.status(403).json({
                message: "Akun Anda belum diaktifkan oleh Admin."
            });

        }


        // --------------------------------------------------
        // CEK PASSWORD
        // --------------------------------------------------

        let passwordMatch = false;


        /*
         * Password lama di database kamu masih ada yang
         * berupa plaintext, misalnya:
         *
         * admin123
         *
         * Sedangkan akun hasil register sudah menggunakan
         * bcrypt.
         *
         * Karena itu untuk sementara kita dukung dua kondisi.
         */


        if (password === user.password) {

            passwordMatch = true;

        } else {

            try {

                passwordMatch = await bcrypt.compare(
                    password,
                    user.password
                );

            } catch (error) {

                passwordMatch = false;

            }

        }


        // --------------------------------------------------
        // PASSWORD SALAH
        // --------------------------------------------------

        if (!passwordMatch) {

            return res.status(401).json({
                message: "Password salah"
            });

        }


        // --------------------------------------------------
        // CEK JWT SECRET
        // --------------------------------------------------

        if (!process.env.JWT_SECRET) {

            console.error(
                "JWT_SECRET belum tersedia di file .env"
            );

            return res.status(500).json({
                message: "Konfigurasi server belum lengkap"
            });

        }


        // --------------------------------------------------
        // BUAT TOKEN
        // --------------------------------------------------

        const token = jwt.sign(
            {
                id_user: user.id_user,
                id_role: user.id_role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );


        // --------------------------------------------------
        // RESPONSE
        // --------------------------------------------------

        return res.status(200).json({

            message: "Login berhasil",

            token,

            user: {

                id_user: user.id_user,

                nama: user.nama_lengkap,

                username: user.username,

                role: user.id_role

            }

        });


    } catch (error) {

        console.error(
            "LOGIN ERROR:",
            error
        );


        return res.status(500).json({

            message: "Terjadi kesalahan pada server"

        });

    }

};



// ======================================================
// REGISTER PEGAWAI
// ======================================================

export const register = async (req, res) => {

    try {

        const {
            nama_lengkap,
            nip,
            username,
            password,
            email,
            no_hp
        } = req.body;


        // --------------------------------------------------
        // VALIDASI
        // --------------------------------------------------

        if (
            !nama_lengkap ||
            !nip ||
            !username ||
            !password ||
            !email ||
            !no_hp
        ) {

            return res.status(400).json({

                message: "Semua data wajib diisi"

            });

        }


        // --------------------------------------------------
        // BERSIHKAN USERNAME
        // --------------------------------------------------

        const usernameClean =
            username.trim();


        // --------------------------------------------------
        // CEK USERNAME
        // --------------------------------------------------

        const [cekUsername] =
            await db.query(
                `
                    SELECT id_user
                    FROM users
                    WHERE username = ?
                        LIMIT 1
                `,
                [usernameClean]
            );


        if (cekUsername.length > 0) {

            return res.status(400).json({

                message:
                    "Username sudah digunakan"

            });

        }


        // --------------------------------------------------
        // CEK NIP
        // --------------------------------------------------

        const [cekNip] =
            await db.query(
                `
                    SELECT id_user
                    FROM users
                    WHERE nip = ?
                        LIMIT 1
                `,
                [nip]
            );


        if (cekNip.length > 0) {

            return res.status(400).json({

                message:
                    "NIP sudah terdaftar"

            });

        }


        // --------------------------------------------------
        // HASH PASSWORD
        // --------------------------------------------------

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );


        // --------------------------------------------------
        // REGISTER PEGAWAI
        // --------------------------------------------------
        //
        // ID ROLE = 2
        //
        // Frontend TIDAK BOLEH menentukan role.
        //
        // Semua akun yang mendaftar dari halaman register
        // otomatis menjadi PEGAWAI.
        //
        // Status awal = Nonaktif
        //
        // Admin yang mengaktifkan.
        //
        // --------------------------------------------------

        await db.query(
            `
                INSERT INTO users
                (
                    id_role,
                    nama_lengkap,
                    nip,
                    username,
                    password,
                    email,
                    no_hp,
                    status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                2,
                nama_lengkap,
                nip,
                usernameClean,
                hashedPassword,
                email,
                no_hp,
                "Nonaktif"
            ]
        );


        // --------------------------------------------------
        // RESPONSE
        // --------------------------------------------------

        return res.status(201).json({

            message:
                "Registrasi berhasil. Menunggu persetujuan Admin."

        });


    } catch (error) {

        console.error(
            "REGISTER ERROR:",
            error
        );


        return res.status(500).json({

            message:
                "Terjadi kesalahan pada server"

        });

    }

};