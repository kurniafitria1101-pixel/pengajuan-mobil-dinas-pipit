import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";


// ======================================================
// AUTH
// ======================================================

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";


// ======================================================

// LAYOUT
// ======================================================

import AdminLayout from "./layouts/AdminLayout";
import PegawaiLayout from "./layouts/PegawaiLayout";
import PimpinanLayout from "./layouts/PimpinanLayout";


// ======================================================
// ADMIN PAGES
// ======================================================

import Dashboard from "./pages/admin/Dashboard";
import Kendaraan from "./pages/admin/Kendaraan";
import TambahKendaraan from "./pages/admin/TambahKendaraan";
import EditKendaraan from "./pages/admin/EditKendaraan";

import PengajuanAdmin from "./pages/admin/Pengajuan";

import Sopir from "./pages/admin/Sopir";
import TambahSopir from "./pages/admin/TambahSopir";
import EditSopir from "./pages/admin/EditSopir";

import Laporan from "./pages/admin/Laporan";
import VerifikasiPegawai from "./pages/admin/VerifikasiPegawai";


// ======================================================
// PEGAWAI PAGES
// ======================================================

import DashboardPegawai from "./pages/pegawai/DashboardPegawai";
import PengajuanPegawai from "./pages/pegawai/Pengajuan";
import TambahPengajuan from "./pages/pegawai/TambahPengajuan";
import EditPengajuan from "./pages/pegawai/EditPengajuan";
import DetailPengajuan from "./pages/pegawai/DetailPengajuan";


// ======================================================
// PIMPINAN PAGES
// ======================================================

import DashboardPimpinan from "./pages/pimpinan/DashboardPimpinan";
import LaporanPimpinan from "./pages/pimpinan/LaporanPimpinan";
import DetailPengajuanPimpinan from "./pages/pimpinan/DetailPengajuanPimpinan";


// ======================================================
// APP
// ======================================================

function App() {

    return (

        <BrowserRouter>

            <Routes>


                {/* ==================================================
                    ROOT
                    ==================================================

                    Jika user membuka:

                    http://localhost:5173/

                    maka otomatis diarahkan ke:

                    http://localhost:5173/login

                ================================================== */}

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />


                {/* ==================================================
                    AUTH
                    ================================================== */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />


                {/* ==================================================
                    ADMIN AREA
                    ================================================== */}


                {/* Dashboard Admin */}

                <Route
                    path="/admin/dashboard"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <Dashboard />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Data Kendaraan */}

                <Route
                    path="/admin/kendaraan"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <Kendaraan />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Tambah Kendaraan */}

                <Route
                    path="/admin/tambah-kendaraan"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <TambahKendaraan />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Edit Kendaraan */}

                <Route
                    path="/admin/edit-kendaraan/:id"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <EditKendaraan />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Data Pengajuan */}

                <Route
                    path="/admin/pengajuan"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <PengajuanAdmin />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Data Sopir */}

                <Route
                    path="/admin/sopir"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <Sopir />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Tambah Sopir */}

                <Route
                    path="/admin/tambah-sopir"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <TambahSopir />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Edit Sopir */}

                <Route
                    path="/admin/edit-sopir/:id"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <EditSopir />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Laporan Admin */}

                <Route
                    path="/admin/laporan"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <Laporan />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Verifikasi Pegawai */}

                <Route
                    path="/admin/verifikasi-pegawai"
                    element={

                        <ProtectedRoute role={1}>

                            <AdminLayout>

                                <VerifikasiPegawai />

                            </AdminLayout>

                        </ProtectedRoute>

                    }
                />


                {/* ==================================================
                    PEGAWAI AREA
                    ================================================== */}


                {/* Dashboard Pegawai */}

                <Route
                    path="/pegawai/dashboard"
                    element={

                        <ProtectedRoute role={2}>

                            <PegawaiLayout>

                                <DashboardPegawai />

                            </PegawaiLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Pengajuan Pegawai */}

                <Route
                    path="/pegawai/pengajuan"
                    element={

                        <ProtectedRoute role={2}>

                            <PegawaiLayout>

                                <PengajuanPegawai />

                            </PegawaiLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Tambah Pengajuan */}

                <Route
                    path="/pegawai/pengajuan/tambah"
                    element={

                        <ProtectedRoute role={2}>

                            <PegawaiLayout>

                                <TambahPengajuan />

                            </PegawaiLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Edit Pengajuan */}

                <Route
                    path="/pegawai/pengajuan/edit/:id"
                    element={

                        <ProtectedRoute role={2}>

                            <PegawaiLayout>

                                <EditPengajuan />

                            </PegawaiLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Detail Pengajuan */}

                <Route
                    path="/pegawai/pengajuan/:id"
                    element={

                        <ProtectedRoute role={2}>

                            <PegawaiLayout>

                                <DetailPengajuan />

                            </PegawaiLayout>

                        </ProtectedRoute>

                    }
                />


                {/* ==================================================
                    PIMPINAN AREA
                    ================================================== */}


                {/* Dashboard Pimpinan */}

                <Route
                    path="/pimpinan/dashboard"
                    element={

                        <ProtectedRoute role={3}>

                            <PimpinanLayout>

                                <DashboardPimpinan />

                            </PimpinanLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Laporan Pimpinan */}

                <Route
                    path="/pimpinan/laporan"
                    element={

                        <ProtectedRoute role={3}>

                            <PimpinanLayout>

                                <LaporanPimpinan />

                            </PimpinanLayout>

                        </ProtectedRoute>

                    }
                />


                {/* Detail Pengajuan Pimpinan */}

                <Route
                    path="/pimpinan/pengajuan/:id"
                    element={

                        <ProtectedRoute role={3}>

                            <PimpinanLayout>

                                <DetailPengajuanPimpinan />

                            </PimpinanLayout>

                        </ProtectedRoute>

                    }
                />


                {/* ==================================================
                    ROUTE TIDAK DITEMUKAN
                    ==================================================

                    Contoh:

                    http://localhost:5173/abc
                    http://localhost:5173/test
                    http://localhost:5173/salah

                    akan dikembalikan ke halaman Login.

                ================================================== */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />


            </Routes>

        </BrowserRouter>

    );

}


export default App;