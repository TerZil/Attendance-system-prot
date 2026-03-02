import { useState, useMemo } from "react";
import { useAttendance } from "../context/AttendanceContext";
import { AttendanceTable } from "../components/AttendanceTable";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Search, Clock, User } from "lucide-react";
import { Badge } from "../components/ui/badge";

export function AttendanceRecordsPage() {
  const { records, deleteRecord } = useAttendance();
  const [searchQuery, setSearchQuery] = useState("");

  // Filter records by employee name
  const filteredRecords = useMemo(() => {
    if (!searchQuery.trim()) {
      return records;
    }
    return records.filter((record) =>
      record.employeeName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [records, searchQuery]);

  // Calculate statistics for filtered employees
  const employeeStats = useMemo(() => {
    const stats = new Map<string, { totalHours: number; recordCount: number }>();

    filteredRecords.forEach((record) => {
      const existing = stats.get(record.employeeName) || {
        totalHours: 0,
        recordCount: 0,
      };
      stats.set(record.employeeName, {
        totalHours: existing.totalHours + record.totalHours,
        recordCount: existing.recordCount + 1,
      });
    });

    return Array.from(stats.entries()).map(([name, data]) => ({
      name,
      ...data,
    }));
  }, [filteredRecords]);

  return (
    <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
      {/* Page Title */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl text-green-800">
          Attendance Records
        </h2>
        <p className="text-muted-foreground">
          Search and view employee attendance history
        </p>
      </div>

      {/* Search Section */}
      <Card className="border-green-200">
        <CardHeader className="bg-gradient-to-r from-green-50 to-yellow-50">
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Search className="size-5" />
            Search Employee
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <Label htmlFor="search">Employee Name</Label>
            <Input
              id="search"
              type="text"
              placeholder="Type employee name to search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-md"
            />
          </div>
        </CardContent>
      </Card>

      {/* Employee Statistics */}
      {employeeStats.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {employeeStats.map((stat) => (
            <Card
              key={stat.name}
              className="border-green-200 hover:shadow-lg transition-shadow"
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <User className="size-5 text-green-600" />
                  {stat.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total Work Hours:
                  </span>
                  <Badge className="bg-green-600">
                    <Clock className="size-3 mr-1" />
                    {stat.totalHours.toFixed(2)} hrs
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Number of Records:
                  </span>
                  <Badge variant="outline" className="border-yellow-300 bg-yellow-50">
                    {stat.recordCount}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Records Table */}
      {records.length === 0 ? (
        <Card className="border-green-200">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              No attendance records found. Add records from the home page.
            </p>
          </CardContent>
        </Card>
      ) : filteredRecords.length === 0 ? (
        <Card className="border-green-200">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              No records found for "{searchQuery}". Try a different search term.
            </p>
          </CardContent>
        </Card>
      ) : (
        <AttendanceTable records={filteredRecords} onDeleteRecord={deleteRecord} />
      )}
    </main>
  );
}
