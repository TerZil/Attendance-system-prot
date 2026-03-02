import { useMemo } from "react";
import { useAttendance } from "../context/AttendanceContext";
import { AttendanceTable } from "../components/AttendanceTable";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Calendar, Users, Clock, TrendingUp } from "lucide-react";
import { Badge } from "../components/ui/badge";

export function EmployeeSummaryPage() {
  const { records, deleteRecord } = useAttendance();

  // Get today's date in YYYY-MM-DD format
  const today = useMemo(() => {
    const now = new Date();
    return now.toISOString().split("T")[0];
  }, []);

  // Filter records for today
  const todayRecords = useMemo(() => {
    return records.filter((record) => record.date === today);
  }, [records, today]);

  // Calculate overall statistics
  const stats = useMemo(() => {
    const uniqueEmployees = new Set(records.map((r) => r.employeeName));
    const totalHours = records.reduce((sum, r) => sum + r.totalHours, 0);
    const totalOvertime = records.reduce((sum, r) => sum + r.overtime, 0);
    const todayUniqueEmployees = new Set(
      todayRecords.map((r) => r.employeeName)
    );

    return {
      totalEmployees: uniqueEmployees.size,
      totalRecords: records.length,
      totalHours: totalHours.toFixed(2),
      totalOvertime: totalOvertime.toFixed(2),
      todayEmployees: todayUniqueEmployees.size,
      todayRecords: todayRecords.length,
    };
  }, [records, todayRecords]);

  // Get employee summary with total hours
  const employeeSummary = useMemo(() => {
    const summary = new Map<
      string,
      { totalHours: number; recordCount: number; overtimeHours: number }
    >();

    records.forEach((record) => {
      const existing = summary.get(record.employeeName) || {
        totalHours: 0,
        recordCount: 0,
        overtimeHours: 0,
      };
      summary.set(record.employeeName, {
        totalHours: existing.totalHours + record.totalHours,
        recordCount: existing.recordCount + 1,
        overtimeHours: existing.overtimeHours + record.overtime,
      });
    });

    return Array.from(summary.entries())
      .map(([name, data]) => ({
        name,
        ...data,
      }))
      .sort((a, b) => b.totalHours - a.totalHours);
  }, [records]);

  return (
    <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
      {/* Page Title */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl text-green-800">
          Employee Summary
        </h2>
        <p className="text-muted-foreground">
          Overview of all employee attendance and today's logs
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-green-800">
              <Users className="size-5" />
              Total Employees
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-700">
              {stats.totalEmployees}
            </p>
          </CardContent>
        </Card>

        <Card className="border-yellow-300 bg-gradient-to-br from-yellow-50 to-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-yellow-800">
              <Calendar className="size-5" />
              Total Records
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-700">
              {stats.totalRecords}
            </p>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-green-800">
              <Clock className="size-5" />
              Total Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-700">
              {stats.totalHours}
            </p>
          </CardContent>
        </Card>

        <Card className="border-yellow-300 bg-gradient-to-br from-yellow-50 to-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-yellow-800">
              <TrendingUp className="size-5" />
              Total Overtime
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-700">
              {stats.totalOvertime} hrs
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Employee Summary Table */}
      <Card className="border-green-200">
        <CardHeader className="bg-gradient-to-r from-green-50 to-yellow-50">
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Users className="size-5" />
            All Employees Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          {employeeSummary.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No employee records available
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-green-200">
                    <th className="text-left p-3 text-green-800">
                      Employee Name
                    </th>
                    <th className="text-right p-3 text-green-800">
                      Total Hours
                    </th>
                    <th className="text-right p-3 text-green-800">
                      Overtime Hours
                    </th>
                    <th className="text-right p-3 text-green-800">
                      Total Records
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {employeeSummary.map((employee, index) => (
                    <tr
                      key={employee.name}
                      className={`border-b border-green-100 ${
                        index === 0 ? "bg-yellow-50" : ""
                      }`}
                    >
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          {employee.name}
                          {index === 0 && (
                            <Badge className="bg-yellow-500 hover:bg-yellow-600 text-xs">
                              Top
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="text-right p-3 font-medium">
                        {employee.totalHours.toFixed(2)} hrs
                      </td>
                      <td className="text-right p-3">
                        {employee.overtimeHours.toFixed(2)} hrs
                      </td>
                      <td className="text-right p-3">{employee.recordCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Today's Attendance Section */}
      <Card className="border-green-200">
        <CardHeader className="bg-gradient-to-r from-green-50 to-yellow-50">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-green-800">
              <Calendar className="size-5" />
              Today's Attendance ({new Date().toLocaleDateString()})
            </CardTitle>
            <Badge className="bg-yellow-500 hover:bg-yellow-600">
              {stats.todayEmployees} employees • {stats.todayRecords} records
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {todayRecords.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No attendance records for today yet
            </p>
          ) : (
            <AttendanceTable
              records={todayRecords}
              onDeleteRecord={deleteRecord}
            />
          )}
        </CardContent>
      </Card>

      {/* All Logs Section */}
      <Card className="border-green-200">
        <CardHeader className="bg-gradient-to-r from-green-50 to-yellow-50">
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Clock className="size-5" />
            All Attendance Logs
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          {records.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No attendance logs available
            </p>
          ) : (
            <AttendanceTable records={records} onDeleteRecord={deleteRecord} />
          )}
        </CardContent>
      </Card>
    </main>
  );
}