import { AttendanceRecord } from "./AttendanceForm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Trash2, Clock } from "lucide-react";
import { Badge } from "./ui/badge";
import { formatDate } from "@/lib/dateUtils";

interface AttendanceTableProps {
  records: AttendanceRecord[];
  onDeleteRecord: (id: string) => void;
}

export function AttendanceTable({
  records,
  onDeleteRecord,
}: AttendanceTableProps) {
  if (records.length === 0) {
    return (
      <Card className="border-yellow-200 bg-yellow-50/20">
        <CardContent className="py-8 text-center">
          <p className="text-muted-foreground">No attendance records yet.</p>
        </CardContent>
      </Card>
    );
  }

  const maxHoursEmployee = records.reduce((max, record) =>
    record.totalHours > max.totalHours ? record : max
  );

  return (
    <Card className="border-green-200">
      <CardHeader className="bg-gradient-to-r from-green-50 via-yellow-50 to-green-50">
        <CardTitle className="flex items-center gap-2 text-green-800">
          <Clock className="size-5" />
          Attendance Records
        </CardTitle>
      </CardHeader>
      <CardContent>
        {records.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No attendance records yet. Add your first entry above.
          </div>
        ) : (
          <div className="overflow-x-auto -mx-6 md:mx-0">
            <div className="inline-block min-w-full align-middle">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[120px]">Employee</TableHead>
                    <TableHead className="min-w-[100px]">Date</TableHead>
                    <TableHead className="min-w-[80px]">Time In</TableHead>
                    <TableHead className="min-w-[80px]">Time Out</TableHead>
                    <TableHead className="min-w-[80px]">Hours</TableHead>
                    <TableHead className="min-w-[80px]">Overtime</TableHead>
                    <TableHead className="min-w-[80px]">Total</TableHead>
                    <TableHead className="min-w-[200px]">
                      Work Description
                    </TableHead>
                    <TableHead className="min-w-[80px]">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((record) => {
                    const regularHours = record.totalHours - record.overtime;
                    const isMaxHours = record.totalHours === maxHoursEmployee.totalHours;
                    
                    return (
                      <TableRow key={record.id} className={isMaxHours ? "bg-green-50 dark:bg-green-950" : ""}>
                        <TableCell className="font-medium">
                          {record.employeeName}
                        </TableCell>
                        <TableCell>{formatDate(record.date)}</TableCell>
                        <TableCell>{record.timeIn}</TableCell>
                        <TableCell>{record.timeOut}</TableCell>
                        <TableCell>{regularHours.toFixed(2)}</TableCell>
                        <TableCell>
                          {record.overtime > 0 ? (
                            <Badge variant="outline" className="bg-yellow-100 text-yellow-900 border-yellow-300 dark:bg-yellow-950">
                              +{record.overtime.toFixed(2)}
                            </Badge>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold text-green-700">
                            {record.totalHours.toFixed(2)}
                          </span>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {record.workDescription || "-"}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDeleteRecord(record.id)}
                          >
                            <Trash2 className="size-4 text-destructive" />
                            <span className="sr-only">Delete</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}