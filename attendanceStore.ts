import { supabase } from '@/lib/supabaseClient';

// Interface matches your Supabase table columns
export interface AttendanceRecord {
  id: string;
  name: string;
  date: string;          // YYYY-MM-DD
  time_in: string;       // HH:mm
  time_out: string;      // HH:mm
  total_hours: number;
  workload: string | null;
  remarks: string | null;
  created_at: string;
}

// Calculate total hours with 1-hour lunch break deduction (12:00–13:00)
export function calculateHours(timeIn: string, timeOut: string): number {
  try {
    const [h1, m1] = timeIn.split(':').map(Number);
    const [h2, m2] = timeOut.split(':').map(Number);

    let minutesIn = h1 * 60 + m1;
    let minutesOut = h2 * 60 + m2;

    // Handle overnight shift
    if (minutesOut < minutesIn) minutesOut += 24 * 60;

    let totalMinutes = minutesOut - minutesIn;
    let totalHours = totalMinutes / 60;

    // Deduct lunch break if overlap exists
    const lunchStart = 12 * 60;
    const lunchEnd = 13 * 60;

    const overlapStart = Math.max(minutesIn, lunchStart);
    const overlapEnd = Math.min(minutesOut, lunchEnd);

    if (overlapStart < overlapEnd) {
      totalMinutes -= (overlapEnd - overlapStart);
      totalHours = totalMinutes / 60;
    }

    return Number(Math.max(totalHours, 0).toFixed(2));
  } catch {
    return 0;
  }
}

// Save new record to Supabase
export async function addAttendance(
  record: Omit<AttendanceRecord, 'id' | 'created_at' | 'total_hours'>
) {
  const totalHours = calculateHours(record.time_in, record.time_out);

  const { data, error } = await supabase
    .from('attendance')
    .insert({
      name: record.name,
      date: record.date,
      time_in: record.time_in,
      time_out: record.time_out,
      total_hours: totalHours,
      workload: record.workload || null,
      remarks: record.remarks || null,
    })
    .select()
    .single();

  if (error) {
    console.error('Supabase insert error:', error.message);
    throw new Error(error.message);
  }

  return data as AttendanceRecord;
}

// Get all records from Supabase
export async function getAllRecords(): Promise<AttendanceRecord[]> {
  const { data, error } = await supabase
    .from('attendance')
    .select('*')
    .order('date', { ascending: false })
    .order('name');

  if (error) {
    console.error('Fetch all error:', error.message);
    throw new Error(error.message);
  }

  return data as AttendanceRecord[] || [];
}

// Get records for a specific employee (case-insensitive)
export async function getRecordsByName(name: string): Promise<AttendanceRecord[]> {
  const { data, error } = await supabase
    .from('attendance')
    .select('*')
    .ilike('name', `%${name}%`)
    .order('date', { ascending: false });

  if (error) {
    console.error('Fetch by name error:', error.message);
    throw new Error(error.message);
  }

  return data as AttendanceRecord[] || [];
}

// Get summary per employee
export async function getSummary() {
  const records = await getAllRecords();

  const byName = new Map<string, { totalHours: number; days: number }>();

  records.forEach(r => {
    if (!byName.has(r.name)) {
      byName.set(r.name, { totalHours: 0, days: 0 });
    }
    const entry = byName.get(r.name)!;
    entry.totalHours += r.total_hours || 0;
    entry.days += 1;
  });

  return Array.from(byName.entries()).map(([name, stats]) => ({
    name,
    totalHours: Number(stats.totalHours.toFixed(2)),
    daysWorked: stats.days,
    avgHours: stats.days > 0 ? Number((stats.totalHours / stats.days).toFixed(2)) : 0,
  }));
}

// Optional: Clear all data (for testing/reset)
export async function clearAllData() {
  const { error } = await supabase.from('attendance').delete().neq('id', '0');
  if (error) throw new Error(error.message);
}