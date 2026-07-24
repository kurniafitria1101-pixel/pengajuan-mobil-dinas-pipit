import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";


import Login from "./pages/Login";

import AdminLayout from "./layouts/AdminLayout";
import PegawaiLayout from "./layouts/PegawaiLayout";
import Dashboard from "./pages/admin/Dashboard";
import Kendaraan from "./pages/admin/Kendaraan";
import TambahKendaraan from "./pages/admin/TambahKendaraan";
import EditKendaraan from "./pages/admin/EditKendaraan";
import DashboardPegawai from "./pages/pegawai/DashboardPegawai";
import PengajuanPegawai from "./pages/pegawai/Pengajuan";
import PengajuanAdmin from "./pages/admin/Pengajuan";
import TambahPengajuan from "./pages/pegawai/TambahPengajuan";
import PimpinanLayout from "./layouts/PimpinanLayout";
import DashboardPimpinan from "./pages/pimpinan/DashboardPimpinan";
import LaporanPimpinan from "./pages/pimpinan/LaporanPimpinan";


function App(){

    return (

        <BrowserRouter>

            <Routes>


                {/* Halaman Login */}
                <Route
                    path="/login"
                    element={<Login />}
                />



                {/* Dashboard Admin */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <AdminLayout>
                            <Dashboard />
                        </AdminLayout>
                    }
                />

                <Route
                    path="/admin/kendaraan"
                    element={
                        <AdminLayout>
                            <Kendaraan />
                        </AdminLayout>
                    }
                />

                <Route
                    path="/admin/tambah-kendaraan"
                    element={
                        <AdminLayout>
                            <TambahKendaraan/>
                        </AdminLayout>
                    }
                />

                <Route
                    path="/admin/edit-kendaraan/:id"
                    element={
                        <AdminLayout>
                            <EditKendaraan />
                        </AdminLayout>
                    }
                />

                <Route
                    path="/pegawai/dashboard"
                    element={
                        <PegawaiLayout>
                            <DashboardPegawai />
                        </PegawaiLayout>
                    }
                />

                <Route
                    path="/pegawai/pengajuan"
                    element={
                        <PegawaiLayout>
                            <PengajuanPegawai />
                        </PegawaiLayout>
                    }
                />

                <Route
                    path="/pegawai/pengajuan/tambah"
                    element={
                        <PegawaiLayout>
                            <TambahPengajuan />
                        </PegawaiLayout>
                    }
                />

                <Route
                    path="/admin/pengajuan"
                    element={
                        <AdminLayout>
                            <PengajuanAdmin/>
                        </AdminLayout>
                    }
                />


                <Route
                    path="/pimpinan/dashboard"
                    element={
                        <PimpinanLayout>
                            <DashboardPimpinan />
                        </PimpinanLayout>
                    }
                />

                <Route
                    path="/pimpinan/laporan"
                    element={
                        <PimpinanLayout>
                            <LaporanPimpinan />
                        </PimpinanLayout>
                    }
                />


            </Routes>

        </BrowserRouter>

    );

}


export default App;