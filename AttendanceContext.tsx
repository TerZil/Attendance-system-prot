import { createContext, useContext, useState, ReactNode } from "react";
import { AttendanceRecord } from "../components/AttendanceForm";
import { Employee } from "../types/employee";

interface AttendanceContextType {
  records: AttendanceRecord[];
  employees: Employee[];
  addRecord: (record: Omit<AttendanceRecord, "id" | "totalHours">) => void;
  deleteRecord: (id: string) => void;
  addEmployee: (employee: Omit<Employee, "id" | "dateAdded">) => void;
  deleteEmployee: (id: string) => void;
}

const AttendanceContext = createContext<AttendanceContextType | undefined>(
  undefined
);

export function AttendanceProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  const calculateTotalHours = (
    timeIn: string,
    timeOut: string,
    overtime: number
  ): number => {
    const [inHours, inMinutes] = timeIn.split(":").map(Number);
    const [outHours, outMinutes] = timeOut.split(":").map(Number);

    const inTotalMinutes = inHours * 60 + inMinutes;
    let outTotalMinutes = outHours * 60 + outMinutes;

    // Handle overnight shifts
    if (outTotalMinutes < inTotalMinutes) {
      outTotalMinutes += 24 * 60;
    }

    const regularHours = (outTotalMinutes - inTotalMinutes) / 60;
    return regularHours + overtime;
  };

  const addRecord = (record: Omit<AttendanceRecord, "id" | "totalHours">) => {
    const totalHours = calculateTotalHours(
      record.timeIn,
      record.timeOut,
      record.overtime
    );

    const newRecord: AttendanceRecord = {
      ...record,
      id: Date.now().toString(),
      totalHours,
    };

    setRecords([...records, newRecord]);
  };

  const deleteRecord = (id: string) => {
    setRecords(records.filter((record) => record.id !== id));
  };

  const addEmployee = (employee: Omit<Employee, "id" | "dateAdded">) => {
    const newEmployee: Employee = {
      ...employee,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString().split("T")[0],
    };
    setEmployees([...employees, newEmployee]);
  };

  const deleteEmployee = (id: string) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <AttendanceContext.Provider
      value={{
        records,
        employees,
        addRecord,
        deleteRecord,
        addEmployee,
        deleteEmployee,
      }}
    >
      {children}
    </AttendanceContext.Provider>
  );
}

export function useAttendance() {
  const context = useContext(AttendanceContext);
  if (context === undefined) {
    throw new Error("useAttendance must be used within an AttendanceProvider");
  }
  return context;
}