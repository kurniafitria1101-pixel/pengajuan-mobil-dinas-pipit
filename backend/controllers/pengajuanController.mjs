import db from '../config/db.mjs';

// ==============================
// Menampilkan semua pengajuan
// ==============================
export const getPengajuans = async (req, res) => {

    try {

        const [rows] = await db.query(`
            SELECT
                p.*,
                u.nama_lengkap,
                u.nip,
                m.plat_nomor,
                m.merk,
                m.tipe,
                s.nama_sopir,
                a.catatan,
                a.tanggal_approval
            FROM pengajuan_rental p
            JOIN users u
                ON p.id_user = u.id_user
            JOIN mobil m
                ON p.id_mobil = m.id_mobil
            LEFT JOIN sopir s
                ON p.id_sopir = s.id_sopir
            LEFT JOIN approval a
                ON p.id_pengajuan = a.id_pengajuan
            ORDER BY p.id_pengajuan DESC
        `);

        res.json(rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};


// ==============================
// Menampilkan pengajuan berdasarkan ID
// ==============================
export const getPengajuanById = async (req, res) => {

    try {

        const { id } = req.params;

        const [rows] = await db.query(`
            SELECT
                p.*,
                u.nama_lengkap,
                u.nip,
                m.plat_nomor,
                m.merk,
                m.tipe,
                m.kapasitas,
                s.nama_sopir,
                a.catatan,
                a.tanggal_approval,
                pr.nama_lengkap AS nama_pemroses
            FROM pengajuan_rental p
            JOIN users u
                ON p.id_user = u.id_user
            JOIN mobil m
                ON p.id_mobil = m.id_mobil
            LEFT JOIN sopir s
                ON p.id_sopir = s.id_sopir
            LEFT JOIN approval a
                ON p.id_pengajuan = a.id_pengajuan
            LEFT JOIN users pr
                ON a.id_admin = pr.id_user
            WHERE p.id_pengajuan = ?
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Pengajuan tidak ditemukan"
            });
        }

        const pengajuan = rows[0];

        // Pegawai hanya boleh melihat pengajuan miliknya sendiri
        if (
            req.user.id_role === 2 &&
            pengajuan.id_user !== req.user.id_user
        ) {
            return res.status(403).json({
                message: "Anda tidak memiliki akses ke pengajuan ini"
            });
        }

        res.json(pengajuan);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};


// ==============================
// Get pengajuan berdasarkan user login
// ==============================
export const getPengajuanByUser = async (req, res) => {

    try {

        const id_user = req.user.id_user;


        const [rows] = await db.query(
            `
                SELECT
                    p.*,

                    u.nama_lengkap,

                    m.plat_nomor,
                    m.merk,
                    m.tipe,

                    s.nama_sopir,

                    a.catatan,
                    a.id_admin,
                    a.tanggal_approval

                FROM pengajuan_rental p

                         JOIN users u
                              ON p.id_user = u.id_user

                         JOIN mobil m
                              ON p.id_mobil = m.id_mobil

                         LEFT JOIN sopir s
                                   ON p.id_sopir = s.id_sopir

                         LEFT JOIN approval a
                                   ON p.id_pengajuan = a.id_pengajuan

                WHERE p.id_user = ?

                ORDER BY p.id_pengajuan DESC
            `,
            [id_user]
        );


        res.json(rows);


    } catch(error) {

        console.log(error);


        res.status(500).json({

            message: error.message

        });

    }

};

// ==============================
// Menambahkan pengajuan
// ==============================
export const createPengajuan = async (req, res) => {

    try {

        const {
            id_user,
            id_mobil,
            unit_kerja,
            butuh_sopir,
            id_sopir,
            tujuan,
            keperluan,
            tanggal_berangkat,
            tanggal_kembali,
            jumlah_penumpang
        } = req.body;
        if (
            !id_user ||
            !id_mobil ||
            !unit_kerja ||
            !tujuan ||
            !keperluan ||
            !tanggal_berangkat ||
            !tanggal_kembali ||
            !jumlah_penumpang
        ) {
            return res.status(400).json({
                message: "Semua data wajib harus diisi"
            });
        }

        if (jumlah_penumpang < 1) {
            return res.status(400).json({
                message: "Jumlah penumpang minimal 1 orang"
            });
        }


        const tglBerangkat = new Date(tanggal_berangkat);
        const tglKembali = new Date(tanggal_kembali);

        if (tglKembali < tglBerangkat) {
            return res.status(400).json({
                message: "Tanggal kembali tidak boleh sebelum tanggal berangkat"
            });
        }

        const [mobil] = await db.query(`
            SELECT kapasitas
            FROM mobil
            WHERE id_mobil = ?
        `, [id_mobil]);

        if (mobil.length === 0) {
            return res.status(404).json({
                message: "Mobil tidak ditemukan"
            });
        }

        // Cek apakah mobil sudah dipakai pada rentang tanggal yang sama
        const [jadwalMobil] = await db.query(
            `
    SELECT id_pengajuan
    FROM pengajuan_rental
    WHERE id_mobil = ?
      AND status IN ('Menunggu', 'Disetujui')
      AND (
            tanggal_berangkat <= ?
        AND tanggal_kembali >= ?
      )
    `,
            [
                id_mobil,
                tanggal_kembali,
                tanggal_berangkat
            ]
        );

        if (jadwalMobil.length > 0) {
            return res.status(400).json({
                message: "Mobil sudah digunakan pada rentang tanggal tersebut"
            });
        }

        // Cek bentrok jadwal sopir
        if (butuh_sopir === "Ya" && id_sopir) {

            const [jadwalSopir] = await db.query(
                `
                    SELECT id_pengajuan
                    FROM pengajuan_rental
                    WHERE id_sopir = ?
                      AND status IN ('Menunggu', 'Disetujui')
                      AND (
                        tanggal_berangkat <= ?
                            AND tanggal_kembali >= ?
                        )
                `,
                [
                    id_sopir,
                    tanggal_kembali,
                    tanggal_berangkat
                ]
            );

            if (jadwalSopir.length > 0) {
                return res.status(400).json({
                    message: "Sopir sudah memiliki jadwal pada rentang tanggal tersebut"
                });
            }
        }

            // Validasi kapasitas mobil
            const kapasitasMobil = mobil[0].kapasitas;

            if (jumlah_penumpang > kapasitasMobil) {
                return res.status(400).json({
                    message: `Jumlah penumpang melebihi kapasitas mobil (${kapasitasMobil} orang)`
                });
            }



        const selisihHari =
            Math.ceil((tglKembali - tglBerangkat) / (1000 * 60 * 60 * 24)) + 1;

        const lama_penggunaan = selisihHari;

        const sql = `
            INSERT INTO pengajuan_rental
            (
                id_user,
                id_mobil,
                unit_kerja,
                butuh_sopir,
                id_sopir,
                tujuan,
                keperluan,
                tanggal_berangkat,
                tanggal_kembali,
                jumlah_penumpang,
                lama_penggunaan
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        await db.query(sql, [
            id_user,
            id_mobil,
            unit_kerja,
            butuh_sopir,
            id_sopir,
            tujuan,
            keperluan,
            tanggal_berangkat,
            tanggal_kembali,
            jumlah_penumpang,
            lama_penggunaan
        ]);

        res.status(201).json({
            message: "Pengajuan berhasil dibuat"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};


// ==============================
// Update pengajuan
// ==============================

export const updatePengajuan = async (req, res) => {

    try {

        const { id } = req.params;

        // ==============================
        // ID USER DIAMBIL DARI JWT
        // BUKAN DARI BODY REQUEST
        // ==============================

        const id_user = req.user.id_user;


        const {
            id_mobil,
            unit_kerja,
            butuh_sopir,
            id_sopir,
            tujuan,
            keperluan,
            tanggal_berangkat,
            tanggal_kembali,
            jumlah_penumpang
        } = req.body;


        // ==============================
        // VALIDASI DATA WAJIB
        // ==============================

        if (
            !id_mobil ||
            !unit_kerja ||
            !tujuan ||
            !keperluan ||
            !tanggal_berangkat ||
            !tanggal_kembali ||
            !jumlah_penumpang
        ) {

            return res.status(400).json({
                message: "Semua data wajib harus diisi"
            });

        }


        // ==============================
        // CEK JUMLAH PENUMPANG
        // ==============================

        if (jumlah_penumpang < 1) {

            return res.status(400).json({
                message: "Jumlah penumpang minimal 1 orang"
            });

        }


        // ==============================
        // CEK DATA PENGAJUAN
        // HANYA MILIK USER LOGIN
        // ==============================

        const [pengajuan] = await db.query(
            `
            SELECT
                id_pengajuan,
                id_user,
                status
            FROM pengajuan_rental
            WHERE id_pengajuan = ?
              AND id_user = ?
            `,
            [
                id,
                id_user
            ]
        );


        // ==============================
        // PENGAJUAN TIDAK DITEMUKAN
        // ==============================

        if (pengajuan.length === 0) {

            return res.status(404).json({
                message:
                    "Pengajuan tidak ditemukan atau bukan milik Anda"
            });

        }


        // ==============================
        // HANYA STATUS MENUNGGU
        // YANG BOLEH DIUBAH
        // ==============================

        if (pengajuan[0].status !== "Menunggu") {

            return res.status(400).json({
                message:
                    "Pengajuan yang sudah diproses tidak dapat diubah"
            });

        }


        // ==============================
        // CEK MOBIL
        // ==============================

        const [mobil] = await db.query(
            `
            SELECT kapasitas
            FROM mobil
            WHERE id_mobil = ?
            `,
            [
                id_mobil
            ]
        );


        if (mobil.length === 0) {

            return res.status(404).json({
                message: "Mobil tidak ditemukan"
            });

        }


        // ==============================
        // CEK TANGGAL
        // ==============================

        const tglBerangkat =
            new Date(tanggal_berangkat);

        const tglKembali =
            new Date(tanggal_kembali);


        if (tglKembali < tglBerangkat) {

            return res.status(400).json({
                message:
                    "Tanggal kembali tidak boleh sebelum tanggal berangkat"
            });

        }


        // ==============================
        // CEK BENTROK MOBIL
        // ==============================

        const [jadwalMobil] = await db.query(
            `
            SELECT id_pengajuan
            FROM pengajuan_rental
            WHERE id_mobil = ?
              AND id_pengajuan <> ?
              AND status IN ('Menunggu', 'Disetujui')
              AND (
                    tanggal_berangkat <= ?
                    AND tanggal_kembali >= ?
              )
            `,
            [
                id_mobil,
                id,
                tanggal_kembali,
                tanggal_berangkat
            ]
        );


        if (jadwalMobil.length > 0) {

            return res.status(400).json({
                message:
                    "Mobil sudah digunakan pada rentang tanggal tersebut"
            });

        }


        // ==============================
        // CEK BENTROK SOPIR
        // ==============================

        if (
            butuh_sopir === "Ya" &&
            id_sopir
        ) {

            const [jadwalSopir] = await db.query(
                `
                SELECT id_pengajuan
                FROM pengajuan_rental
                WHERE id_sopir = ?
                  AND id_pengajuan <> ?
                  AND status IN ('Menunggu', 'Disetujui')
                  AND (
                        tanggal_berangkat <= ?
                        AND tanggal_kembali >= ?
                  )
                `,
                [
                    id_sopir,
                    id,
                    tanggal_kembali,
                    tanggal_berangkat
                ]
            );


            if (jadwalSopir.length > 0) {

                return res.status(400).json({
                    message:
                        "Sopir sudah memiliki jadwal pada rentang tanggal tersebut"
                });

            }

        }


        // ==============================
        // CEK KAPASITAS MOBIL
        // ==============================

        const kapasitasMobil =
            mobil[0].kapasitas;


        if (
            jumlah_penumpang >
            kapasitasMobil
        ) {

            return res.status(400).json({
                message:
                    `Jumlah penumpang melebihi kapasitas mobil (${kapasitasMobil} orang)`
            });

        }


        // ==============================
        // HITUNG LAMA PENGGUNAAN
        // ==============================

        const lama_penggunaan =
            Math.ceil(
                (
                    tglKembali -
                    tglBerangkat
                ) /
                (1000 * 60 * 60 * 24)
            ) + 1;


        // ==============================
        // UPDATE DATA
        // STATUS TETAP MENUNGGU
        // ==============================

        const [result] = await db.query(
            `
            UPDATE pengajuan_rental
            SET
                id_mobil = ?,
                unit_kerja = ?,
                butuh_sopir = ?,
                id_sopir = ?,
                tujuan = ?,
                keperluan = ?,
                tanggal_berangkat = ?,
                tanggal_kembali = ?,
                jumlah_penumpang = ?,
                lama_penggunaan = ?
            WHERE id_pengajuan = ?
              AND id_user = ?
              AND status = 'Menunggu'
            `,
            [
                id_mobil,
                unit_kerja,
                butuh_sopir,
                id_sopir || null,
                tujuan,
                keperluan,
                tanggal_berangkat,
                tanggal_kembali,
                jumlah_penumpang,
                lama_penggunaan,
                id,
                id_user
            ]
        );


        if (result.affectedRows === 0) {

            return res.status(400).json({
                message:
                    "Pengajuan tidak dapat diubah"
            });

        }


        // ==============================
        // RESPONSE
        // ==============================

        res.json({
            message:
                "Pengajuan berhasil diupdate"
        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};


// ==============================
// Hapus pengajuan
// ==============================

export const deletePengajuan = async (req, res) => {

    try {

        const { id } = req.params;

        // ==============================
        // USER LOGIN DARI JWT
        // ==============================

        const id_user = req.user.id_user;


        // ==============================
        // CEK PENGAJUAN
        // HARUS MILIK USER LOGIN
        // ==============================

        const [pengajuan] = await db.query(
            `
            SELECT
                id_pengajuan,
                id_user,
                status
            FROM pengajuan_rental
            WHERE id_pengajuan = ?
              AND id_user = ?
            `,
            [
                id,
                id_user
            ]
        );


        // ==============================
        // PENGAJUAN TIDAK DITEMUKAN
        // ==============================

        if (pengajuan.length === 0) {

            return res.status(404).json({
                message:
                    "Pengajuan tidak ditemukan atau bukan milik Anda"
            });

        }


        // ==============================
        // HANYA MENUNGGU YANG BOLEH DIHAPUS
        // ==============================

        if (pengajuan[0].status !== "Menunggu") {

            return res.status(400).json({
                message:
                    "Pengajuan yang sudah diproses tidak dapat dihapus"
            });

        }


        // ==============================
        // HAPUS PENGAJUAN
        // ==============================

        const [result] = await db.query(
            `
            DELETE FROM pengajuan_rental
            WHERE id_pengajuan = ?
              AND id_user = ?
              AND status = 'Menunggu'
            `,
            [
                id,
                id_user
            ]
        );


        if (result.affectedRows === 0) {

            return res.status(400).json({
                message:
                    "Pengajuan tidak dapat dihapus"
            });

        }


        // ==============================
        // RESPONSE
        // ==============================

        res.json({
            message:
                "Pengajuan berhasil dihapus"
        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ==============================
// Update status pengajuan (Admin)
// ==============================

export const updateStatusPengajuan = async (req, res) => {

    try {

        const { id } = req.params;


        const {
            status,
            catatan
        } = req.body;



        if(!status){

            return res.status(400).json({
                message:"Status wajib diisi"
            });

        }



        // update status pengajuan

        await db.query(
            `
                UPDATE pengajuan_rental
                SET status=?
                WHERE id_pengajuan=?
            `,
            [
                status,
                id
            ]
        );





        // simpan approval admin

        await db.query(
            `
            INSERT INTO approval
            (
                id_pengajuan,
                id_admin,
                status,
                catatan
            )
            VALUES (?,?,?,?)
            `,
            [
                id,
                req.user.id_user,
                status,
                catatan || null
            ]
        );





        res.json({

            message:
                "Status pengajuan berhasil diperbarui"

        });



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:error.message

        });


    }

};