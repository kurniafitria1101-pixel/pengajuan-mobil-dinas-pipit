import Sidebar from "../components/Sidebar";


function AdminLayout({ children }) {


    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh"
            }}
        >

            <Sidebar role={1} />


            <main
                style={{
                    flex: 1,
                    padding: "30px"
                }}
            >

                {children}

            </main>


        </div>

    );

}


export default AdminLayout;