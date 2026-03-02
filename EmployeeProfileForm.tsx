import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { UserPlus } from "lucide-react";

interface EmployeeProfileFormProps {
  onAddEmployee: (employee: {
    name: string;
    employeeId: string;
    position: string;
    department: string;
  }) => void;
}

export function EmployeeProfileForm({ onAddEmployee }: EmployeeProfileFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    position: "",
    department: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.employeeId || !formData.position || !formData.department) {
      alert("Please fill in all fields");
      return;
    }

    onAddEmployee(formData);
    
    // Reset form
    setFormData({
      name: "",
      employeeId: "",
      position: "",
      department: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Card className="border-green-200">
      <CardHeader className="bg-gradient-to-r from-green-50 to-yellow-50">
        <CardTitle className="flex items-center gap-2 text-green-800">
          <UserPlus className="size-5" />
          Add Employee Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Employee Name *</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="employeeId">Employee ID *</Label>
              <Input
                id="employeeId"
                name="employeeId"
                type="text"
                value={formData.employeeId}
                onChange={handleChange}
                placeholder="e.g., EMP001"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="position">Position *</Label>
              <Input
                id="position"
                name="position"
                type="text"
                value={formData.position}
                onChange={handleChange}
                placeholder="e.g., Software Engineer"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="department">Department *</Label>
              <Input
                id="department"
                name="department"
                type="text"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g., Engineering"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700"
          >
            <UserPlus className="size-4 mr-2" />
            Add Employee Profile
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}