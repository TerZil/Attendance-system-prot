import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Users, Trash2, Briefcase, Building2 } from "lucide-react";
import { Employee } from "../types/employee";

interface EmployeeListProps {
  employees: Employee[];
  onDeleteEmployee: (id: string) => void;
}

export function EmployeeList({ employees, onDeleteEmployee }: EmployeeListProps) {
  if (employees.length === 0) {
    return (
      <Card className="border-green-200">
        <CardContent className="py-12 text-center">
          <Users className="size-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            No employees added yet. Add an employee profile above to get started.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-green-200">
      <CardHeader className="bg-gradient-to-r from-green-50 to-yellow-50">
        <CardTitle className="flex items-center gap-2 text-green-800">
          <Users className="size-5" />
          Employee Profiles ({employees.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {employees.map((employee) => (
            <Card
              key={employee.id}
              className="border-yellow-300 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-yellow-50/30"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{employee.name}</CardTitle>
                    <Badge variant="outline" className="text-xs border-yellow-500 text-yellow-700 bg-yellow-50">
                      {employee.employeeId}
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      if (
                        confirm(
                          `Are you sure you want to delete ${employee.name}?`
                        )
                      ) {
                        onDeleteEmployee(employee.id);
                      }
                    }}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="size-4 text-yellow-600" />
                  <span className="text-muted-foreground">{employee.position}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="size-4 text-yellow-600" />
                  <span className="text-muted-foreground">{employee.department}</span>
                </div>
                <div className="pt-2 border-t border-yellow-200">
                  <span className="text-xs text-muted-foreground">
                    Added: {new Date(employee.dateAdded).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}