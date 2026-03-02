import { AttendanceForm } from "../components/AttendanceForm";
import { AttendanceTable } from "../components/AttendanceTable";
import { EmployeeProfileForm } from "../components/EmployeeProfileForm";
import { EmployeeList } from "../components/EmployeeList";
import { useAttendance } from "../context/AttendanceContext";

export function Home() {
  const { records, employees, addRecord, deleteRecord, addEmployee, deleteEmployee } = useAttendance();

  return (
    <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
      {/* Page Title */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl text-green-800">
          Employee Attendance System
        </h2>
        <p className="text-muted-foreground">
          Add employee profiles first, then track their work hours and attendance
        </p>
      </div>

      {/* Employee Profile Section */}
      <div className="space-y-6">
        <EmployeeProfileForm onAddEmployee={addEmployee} />
        <EmployeeList employees={employees} onDeleteEmployee={deleteEmployee} />
      </div>

      {/* Divider */}
      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t-2 border-yellow-300"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="bg-white px-4 text-sm text-yellow-700 font-medium">
            Attendance Records
          </span>
        </div>
      </div>

      {/* Attendance Entry Section */}
      <div className="space-y-2">
        <h3 className="text-xl md:text-2xl text-green-800">Record Attendance</h3>
        <p className="text-muted-foreground text-sm">
          Select an employee from your added profiles to record their attendance
        </p>
      </div>

      {/* Form */}
      <AttendanceForm onAddRecord={addRecord} employees={employees} />

      {/* Table */}
      <AttendanceTable records={records} onDeleteRecord={deleteRecord} />
    </main>
  );
}