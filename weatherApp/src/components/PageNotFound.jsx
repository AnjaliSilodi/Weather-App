import { useNavigate } from "react-router-dom";

function PageNotFound() {

    const navigate = useNavigate();

    function handleSearch() {
        navigate(-1)
    }

    return (
        <>
            <div className="bg-[url(images/ts.webp)] bg-cover h-screen bg-no-repeat w-screen">

                <div className="flex justify-center pt-20 ">
                    <div className="border-solid border-4 border-blue-300 rounded-lg sm:w-[650px] md:w-[800px] lg:w-[1000px] xl:w-[1200px] bg-gradient-to-b from-slate-300 via-blue-200 to-blue-400">

                        <h1 className="text-3xl font-bold text-center pt-20 text-blue-900 ">City Not Found......</h1>

                        <div className="flex justify-center">
                            <button onClick={handleSearch} className="text-slate-600 border-4 ml-4 border-blue-500 rounded-lg bg-blue-200 hover:border-blue-500 hover:bg-slate-100 my-14 text-2xl p-2 font-bold">Go back and Search Again</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PageNotFound