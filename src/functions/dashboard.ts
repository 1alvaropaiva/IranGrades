import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/auth";
import { auth } from "../services/firebaseConfig";
import { getStudentData, updateStudentName, type StudentData } from "../services/db";
import { onAuthStateChanged } from "firebase/auth";

export function useDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [student, setStudent] = useState<StudentData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const data = await getStudentData(user.uid);
          if (data) {
            console.log("Dados do aluno carregados:", data);
            console.log("Matérias:", data.subjects);
            data.subjects.forEach((subject, index) => {
              console.log(`Matéria ${index}:`, subject);
            });
            
            if (data.name === "Novo Aluno" && user.displayName) {
              const updatedName = user.displayName;
              await updateStudentName(user.uid, updatedName);
              setStudent({ ...data, name: updatedName });
              setNewName(updatedName);
            } else {
              setStudent(data);
              setNewName(data.name);
            }
          }
        } catch (error) {
          console.error("Erro ao carregar dados: ", error);
        } finally {
          setLoading(false);
        }
      } else {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Erro ao sair: ", error);
    }
  };

  const handleUpdateName = async () => {
    if (!auth.currentUser || !newName.trim()) return;
    try {
      await updateStudentName(auth.currentUser.uid, newName);
      setStudent(prev => prev ? { ...prev, name: newName } : null);
      setIsEditing(false);
    } catch (error: any) {
      console.error(error);
      if (error.code === "permission-denied") {
        alert("Erro de permissão: Você precisa atualizar as regras do Firestore no Console do Firebase.");
      } else {
        alert("Erro ao atualizar nome.");
      }
    }
  };

  const startEditing = () => setIsEditing(true);
  const cancelEditing = () => {
    setIsEditing(false);
    setNewName(student?.name || "");
  };
  const handleNameChange = (name: string) => setNewName(name);

  return {
    loading,
    student,
    isEditing,
    newName,
    handleLogout,
    handleUpdateName,
    startEditing,
    cancelEditing,
    handleNameChange
  };
}