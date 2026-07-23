import Sidebar from "../components/Sidebar";


function PegawaiLayout({ children }) {


    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh"
            }}
        >

            <Sidebar role={2}/>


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


export default PegawaiLayout;