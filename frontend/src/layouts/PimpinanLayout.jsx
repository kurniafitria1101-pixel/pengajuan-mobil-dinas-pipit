import Sidebar from "../components/Sidebar";


function PimpinanLayout({ children }) {


    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                background: "#f8fafc"
            }}
        >

            <div className="no-print">
                <Sidebar role={3} />
            </div>


            <main
                style={{
                    flex: 1,
                    padding: "30px",
                    overflowX: "auto"
                }}
            >

                <div
                    className="print-area"
                    style={{
                        background: "white",
                        borderRadius: "12px",
                        padding: "25px",
                        minHeight: "calc(100vh - 60px)",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
                    }}
                >

                    {children}

                </div>


            </main>


        </div>

    );

}


export default PimpinanLayout;
