import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Clock, AlertCircle } from "lucide-react";
import { Employee } from "../types/employee";

export interface AttendanceRecord {
  id: string;
  employeeName: string;
  date: string;
  timeIn: string;
  timeOut: string;
  overtime: number;
  workDescription: string;
  totalHours: number;
}

interface AttendanceFormProps {
  onAddRecord: (record: Omit<AttendanceRecord, "id" | "totalHours">) => void;
  employees: Employee[];
}

export function AttendanceForm({ onAddRecord, employees }: AttendanceFormProps) {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [timeIn, setTimeIn] = useState("");
  const [timeOut, setTimeOut] = useState("");
  const [overtime, setOvertime] = useState("0");
  const [workDescription, setWorkDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedEmployeeId || !timeIn || !timeOut) {
      alert("Please fill in all required fields");
      return;
    }

    const selectedEmployee = employees.find((emp) => emp.id === selectedEmployeeId);
    if (!selectedEmployee) {
      alert("Please select a valid employee");
      return;
    }

    onAddRecord({
      employeeName: selectedEmployee.name,
      date,
      timeIn,
      timeOut,
      overtime: parseFloat(overtime) || 0,
      workDescription,
    });

    // Reset form
    setSelectedEmployeeId("");
    setDate(new Date().toISOString().split("T")[0]);
    setTimeIn("");
    setTimeOut("");
    setOvertime("0");
    setWorkDescription("");
  };

  if (employees.length === 0) {
    return (
      <Card className="w-full border-yellow-300 bg-yellow-50/50">
        <CardContent className="py-8 text-center">
          <AlertCircle className="size-12 mx-auto text-yellow-600 mb-4" />
          <h3 className="text-lg font-semibold text-yellow-900 mb-2">
            No Employees Available
          </h3>
          <p className="text-yellow-700">
            Please add at least one employee profile before recording attendance.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full border-green-200">
      <CardHeader className="bg-gradient-to-r from-green-50 to-yellow-50">
        <CardTitle className="flex items-center gap-2 text-green-800">
          <Clock className="size-5" />
          Employee Attendance Entry
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="employeeName">
                Select Employee <span className="text-red-500">*</span>
              </Label>
              <select
                id="employeeName"
                value={selectedEmployeeId}
                onChange={(e) => setSelectedEmployeeId(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                required
              >
                <option value="">-- Select an employee --</option>
                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.name} ({employee.employeeId}) - {employee.position}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeIn">
                Time In <span className="text-red-500">*</span>
              </Label>
              <Input
                id="timeIn"
                type="time"
                value={timeIn}
                onChange={(e) => setTimeIn(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeOut">
                Time Out <span className="text-red-500">*</span>
              </Label>
              <Input
                id="timeOut"
                type="time"
                value={timeOut}
                onChange={(e) => setTimeOut(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="overtime">Overtime (hours)</Label>
              <Input
                id="overtime"
                type="number"
                step="0.5"
                min="0"
                value={overtime}
                onChange={(e) => setOvertime(e.target.value)}
                placeholder="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="workDescription">Work Description</Label>
            <Textarea
              id="workDescription"
              value={workDescription}
              onChange={(e) => setWorkDescription(e.target.value)}
              placeholder="Describe the work done during this shift"
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full md:w-auto bg-green-600 hover:bg-green-700">
            Add Attendance Record
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}