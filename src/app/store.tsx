import { createContext, ReactNode, useContext, useMemo, useState } from "react";

export type Role = "teacher" | "student";
export type StudentStatus = "pending" | "approved";

export type Student = {
  id: number;
  name: string;
  usn: string;
  email: string;
  department: string;
  semester: string;
  status: StudentStatus;
  faceImage?: string;
  createdAt: string;
};

export type Attendance = {
  id: number;
  studentId: number;
  date: string;
  time: string;
  status: "Present" | "Late";
};

type AppState = {
  role: Role;
  setRole: (role: Role) => void;
  students: Student[];
  attendance: Attendance[];
  sessionActive: boolean;
  setSessionActive: (active: boolean) => void;
  registerStudent: (student: Omit<Student, "id" | "status" | "createdAt">) => void;
  approveStudent: (id: number) => void;
  deleteStudent: (id: number) => void;
  markAttendance: (studentId: number) => void;
};

const StoreContext = createContext<AppState | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("teacher");
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [sessionActive, setSessionActive] = useState(false);

  const value = useMemo<AppState>(
    () => ({
      role,
      setRole,
      students,
      attendance,
      sessionActive,
      setSessionActive,
      registerStudent: (student) =>
        setStudents((current) => [
          ...current,
          {
            ...student,
            id: Date.now(),
            status: "pending",
            createdAt: new Date().toISOString(),
          },
        ]),
      approveStudent: (id) =>
        setStudents((current) =>
          current.map((student) =>
            student.id === id ? { ...student, status: "approved" } : student,
          ),
        ),
      deleteStudent: (id) => {
        setStudents((current) => current.filter((student) => student.id !== id));
        setAttendance((current) => current.filter((record) => record.studentId !== id));
      },
      markAttendance: (studentId) => {
        const now = new Date();
        setAttendance((current) => [
          ...current,
          {
            id: now.getTime(),
            studentId,
            date: now.toISOString().slice(0, 10),
            time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            status: "Present",
          },
        ]);
      },
    }),
    [attendance, role, sessionActive, students],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used within StoreProvider");
  return store;
}
