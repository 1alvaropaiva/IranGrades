import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

export interface Subject {
  nome: string;
  nota1: number;
  nota2: number;
  media: number;
  presenca?: string;
  status?: "Aprovado" | "Reprovado" | "Em curso";
}

export interface StudentData {
  name: string;
  professorName: string;
  subjects: Subject[];
}

export const getStudentData = async (uid: string): Promise<StudentData | null> => {
  try {
    const docRef = doc(db, "students", uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data() as StudentData;
    } else {
      const newData: StudentData = {
        name: "Novo Aluno",
        professorName: "Iran",
        subjects: []
      };
      await setDoc(docRef, newData);
      return newData;
    }
  } catch (error) {
    console.error("Erro ao buscar dados do aluno:", error);
    throw error;
  }
};

export const updateStudentName = async (uid: string, newName: string) => {
  try {
    const docRef = doc(db, "students", uid);
    // setDoc com merge: true para garantir que o documento seja criado caso ainda não exista
    await setDoc(docRef, { name: newName }, { merge: true });
  } catch (error) {
    console.error("Erro ao atualizar nome do aluno:", error);
    throw error;
  }
};
