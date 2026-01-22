import { useState } from "react";
import AuthLayout from "../components/layout/AuthLayout";
import Button from "../components/ui/Button";
import { signInWithGoogle, signInWithGithub } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setError(null);
    try {
      await signInWithGoogle();
      navigate("/dashboard");
    } catch (err: any) {
      console.error(err);
      if (err.code === "auth/operation-not-allowed") {
        setError("O login com Google não está habilitado no Console do Firebase.");
      } else if (err.message?.includes("CONFIGURATION_NOT_FOUND")) {
        setError("Configuração do Firebase não encontrada. Verifique se o Auth está ativado no Console.");
      } else if (err.code === "auth/account-exists-with-different-credential") {
        setError("Este e-mail já está associado a outra conta (ex: GitHub). Use o mesmo método que usou anteriormente.");
      } else {
        setError("Erro ao entrar com Google. Tente novamente.");
      }
    }
  };

  const handleGithubLogin = async () => {
    setError(null);
    try {
      await signInWithGithub();
      navigate("/dashboard");
    } catch (err: any) {
      console.error(err);
      if (err.code === "auth/operation-not-allowed") {
        setError("O login com GitHub não está habilitado no Console do Firebase.");
      } else if (err.code === "auth/account-exists-with-different-credential") {
        setError("Este e-mail já está associado a outra conta (ex: Google). Use o mesmo método que usou anteriormente.");
      } else {
        setError("Erro ao entrar com GitHub. Tente novamente.");
      }
    }
  };

  return (
    <AuthLayout 
      title="Bem-vindo"
      subtitle="Escolha uma opção para entrar"
    >
      <div className="space-y-4">
        {error && (
          <div className="bg-red-900/30 border border-red-800 text-red-400 px-4 py-3 rounded-md text-sm mb-4 font-bold">
            {error}
          </div>
        )}
        <Button 
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-3 border border-border-input bg-white text-gray-900 hover:bg-gray-100 py-3"
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Entrar com Google
        </Button>

        <Button 
          onClick={handleGithubLogin}
          className="flex items-center justify-center gap-3 bg-black text-white hover:bg-gray-900 font-bold border border-gray-800 py-3"
        >
          <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/github.svg"
              alt="Google"
              className="w-5 h-5"
          />
          Entrar com GitHub
        </Button>
      </div>
    </AuthLayout>
  );
}
