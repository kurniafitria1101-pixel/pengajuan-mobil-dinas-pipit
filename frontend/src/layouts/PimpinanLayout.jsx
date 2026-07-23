import Sidebar from "../components/Sidebar";


function PimpinanLayout({ children }) {


    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh"
            }}
        >

            <Sidebar role={3}/>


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


export default PimpinanLayout;