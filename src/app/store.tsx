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

const sampleStudents: Student[] = [
  { id: 101, name: "Aanya Rao", usn: "1RV23CS014", email: "aanya.rao@campus.edu", department: "Computer Science", semester: "Semester 5", status: "approved", createdAt: "2026-01-08T09:10:00.000Z" },
  { id: 102, name: "Rohan Mehta", usn: "1RV23CS041", email: "rohan.mehta@campus.edu", department: "Computer Science", semester: "Semester 5", status: "approved", createdAt: "2026-01-10T11:40:00.000Z" },
  { id: 103, name: "Ishita Nair", usn: "1RV23IS022", email: "ishita.nair@campus.edu", department: "Information Science", semester: "Semester 5", status: "approved", createdAt: "2026-01-12T08:20:00.000Z" },
  { id: 104, name: "Kabir Shah", usn: "1RV23EC019", email: "kabir.shah@campus.edu", department: "Electronics", semester: "Semester 5", status: "approved", createdAt: "2026-01-15T10:05:00.000Z" },
  { id: 105, name: "Meera Iyer", usn: "1RV23CS032", email: "meera.iyer@campus.edu", department: "Computer Science", semester: "Semester 5", status: "pending", createdAt: "2026-02-04T07:55:00.000Z" },
  { id: 106, name: "Arjun Patel", usn: "1RV23ME011", email: "arjun.patel@campus.edu", department: "Mechanical Engineering", semester: "Semester 5", status: "pending", createdAt: "2026-02-04T08:15:00.000Z" },
];

function makeSampleAttendance(): Attendance[] {
  const records: Attendance[] = [];
  const approvedIds = [101, 102, 103, 104];
  for (let dayOffset = 0; dayOffset < 12; dayOffset += 1) {
    const date = new Date();
    date.setDate(date.getDate() - dayOffset);
    approvedIds.slice(0, dayOffset % 4 === 2 ? 3 : 4).forEach((studentId, index) => {
      records.push({
        id: Number(`${date.getTime()}${index}`),
        studentId,
        date: date.toISOString().slice(0, 10),
        time: `09:${String(4 + index * 3).padStart(2, "0")} AM`,
        status: index === 3 && dayOffset % 3 === 0 ? "Late" : "Present",
      });
    });
  }
  return records;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("teacher");
  const [students, setStudents] = useState<Student[]>(sampleStudents);
  const [attendance, setAttendance] = useState<Attendance[]>(makeSampleAttendance);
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
