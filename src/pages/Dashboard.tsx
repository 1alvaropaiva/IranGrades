import Button from "../components/ui/Button";
import { useDashboard } from "../functions/dashboard";

export default function Dashboard() {
    const {
        loading,
        student,
        isEditing,
        newName,
        handleLogout,
        handleUpdateName,
        startEditing,
        cancelEditing,
        handleNameChange,
    } = useDashboard();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Carregando...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg-primary p-4 sm:p-8 text-text-primary flex flex-col">
            <div className="max-w-4xl mx-auto w-full flex-grow">
                <header className="flex flex-col mt-6 sm:mt-0 sm:flex-row justify-center items-center gap-4 mb-8 w-full">
                    <div className="w-full text-center sm:w-auto">
                        <h1 className="text-xl sm:text-2xl font-bold">
                            Dashboard
                        </h1>
                        <p className="text-text-secondary">
                            Bem-vindo de volta!
                        </p>
                    </div>
                </header>

                <div className="grid gap-6">
                    {/* Informações Pessoais */}
                    <div className="bg-bg-inner p-4 sm:p-6 rounded-lg shadow-md border border-border-input">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider">
                                    Nome do Aluno
                                </label>

                                {isEditing ? (
                                    <div className="flex flex-col sm:flex-row gap-2 mt-2">
                                        <input
                                            type="text"
                                            value={newName}
                                            onChange={(e) =>
                                                handleNameChange(
                                                    e.target.value
                                                )
                                            }
                                            className="flex-1 px-3 py-2 bg-bg-primary border border-border-input rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-text-primary"
                                        />

                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleUpdateName}
                                                className="flex-1 sm:flex-none cursor-pointer px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-bold"
                                            >
                                                Salvar
                                            </button>

                                            <button
                                                onClick={cancelEditing}
                                                className="flex-1 sm:flex-none px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600 cursor-pointer text-sm font-bold"
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between mt-1">
                                        <p className="text-lg font-semibold">
                                            {student?.name}
                                        </p>
                                        <button
                                            onClick={startEditing}
                                            className="text-sm text-accent hover:opacity-80 hover:cursor-pointer font-bold text-decoration-none"
                                        >
                                            Alterar
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider">
                                    Professor
                                </label>
                                <p className="text-lg font-semibold">
                                    {student?.professorName || "Iran"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Matérias */}
                    <div className="bg-bg-inner rounded-lg shadow-md border border-border-input overflow-hidden">
                        <div className="px-4 py-4 sm:px-6 border-b border-border-input">
                            <h2 className="text-lg font-bold">
                                Minhas Matérias
                            </h2>
                        </div>

                        {/* Mobile */}
                        <div className="block sm:hidden divide-y divide-border-input">
                            {student?.subjects &&
                            student.subjects.length > 0 ? (
                                student.subjects.map((subject, index) => {
                                    return (
                                        <div
                                            key={index}
                                            className="p-4"
                                        >
                                            <div className="flex justify-between items-start mb-3">
                                                <p className="font-bold text-lg">
                                                    {subject.nome ||
                                                        `Matéria ${
                                                            index + 1
                                                        }`}
                                                </p>

                                                {subject.status && (
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase border ${
                                                            subject.status ===
                                                            "Aprovado"
                                                                ? "bg-green-900/30 text-green-400 border-green-800"
                                                                : subject.status ===
                                                                "Reprovado"
                                                                    ? "bg-red-900/30 text-red-400 border-red-800"
                                                                    : "bg-blue-900/30 text-blue-400 border-blue-800"
                                                        }`}
                                                    >
                                                        {subject.status}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="grid grid-cols-2 gap-2 mb-2 text-base font-semibold">
                                                <span className="card-pill">
                                                    <span className="">AV1:</span>{" "}
                                                    {subject.nota1 ?? "-"}
                                                </span>
                                                <span className="card-pill">
                                                    AV2:{" "}
                                                    {subject.nota2 ?? "-"}
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2 text-base font-semibold">
                                                <span className="card-pill">
                                                    Média:{" "}
                                                    {(subject.nota1 +
                                                            subject.nota2) /
                                                        2}
                                                </span>
                                                <span className="card-pill">
                                                    Presença:{" "}
                                                    {subject.presenca ??
                                                        "-"}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="p-8 text-center text-text-secondary">
                                    Nenhuma matéria encontrada.
                                </div>
                            )}
                        </div>

                        {/* Desktop */}
                        <div className="hidden sm:block divide-y divide-border-input">
                            {student?.subjects &&
                            student.subjects.length > 0 ? (
                                student.subjects.map((subject, index) => {
                                    return (
                                        <div
                                            key={index}
                                            className="px-8 py-5 grid grid-cols-12 items-center hover:bg-white/5 transition"
                                        >
                                            {/* Matéria */}
                                            <div className="col-span-3 font-semibold text-sm tracking-wide">
                                                {subject.nome ||
                                                    `Matéria ${
                                                        index + 1
                                                    }`}
                                            </div>

                                            {/* Notas */}
                                            <div className="col-span-6 grid grid-cols-[1fr_1fr_1fr_1.5fr] gap-4 text-sm font-semibold text-center">
                                                <span className="card-pill">
                                                    AV1:{" "}
                                                    {subject.nota1 ?? "-"}
                                                </span>
                                                <span className="card-pill">
                                                    AV2:{" "}
                                                    {subject.nota2 ?? "-"}
                                                </span>
                                                <span className="card-pill">
                                                    Média:{" "}
                                                    {(subject.nota1 +
                                                            subject.nota2) /
                                                        2}
                                                </span>
                                                <span className="card-pill">
                                                    Presença:{" "}
                                                    {subject.presenca ??
                                                        "-"}
                                                </span>
                                            </div>

                                            {/* Status */}
                                            <div className="col-span-3 flex justify-end">
                                                {subject.status && (
                                                    <span
                                                        className={`px-4 py-1 rounded-full text-xs font-bold uppercase border whitespace-nowrap ${
                                                            subject.status ===
                                                            "Aprovado"
                                                                ? "bg-green-900/30 text-green-400 border-green-800"
                                                                : subject.status ===
                                                                "Reprovado"
                                                                    ? "bg-red-900/30 text-red-400 border-red-800"
                                                                    : "bg-blue-900/30 text-blue-400 border-blue-800"
                                                        }`}
                                                    >
                                                        {subject.status}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="px-6 py-8 text-center text-text-secondary">
                                    Nenhuma matéria encontrada.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <footer className="mt-auto pt-12 pb-8">
                    <div className="max-w-xs mx-auto">
                        <Button
                            onClick={handleLogout}
                            className="bg-red-600 hover:bg-red-700 text-white py-3 shadow-lg shadow-red-900/20"
                        >
                            Sair
                        </Button>
                    </div>
                </footer>
            </div>
        </div>
    );
}
