import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";
import { ChevronLeftIcon } from "lucide-react";

function TaskPage() {
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");
    const description = searchParams.get("description");
    const navigate = useNavigate();
    
    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px] space-y-4">
                <div className="flex justify-center relative mb-6">
                    <button onClick={() => navigate(-1)} className="absolute top-0 left-0 bottom-0 text-slate-100">
                        <ChevronLeftIcon/>
                    </button>
                    <Title>Detalhes de Tarefas</Title>
                </div>
                <div className="bg-slate-100 p-4 rounded-md">
                    <h2 className="text-xl text-slate-600 font-bold">{title}</h2>
                    <p className="text-slate-600">{description}</p>
                </div>
            </div>
        </div>
    )
}

export default TaskPage;