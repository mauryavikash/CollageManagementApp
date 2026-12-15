export interface KPI {
  label: string;
  value: string | number;
}

export interface AttendancePoint {
  month: string;
  value: number;
}

export interface DashboardData {
  kpis: {
    students: number;
    teachers: number;
    attendanceRate: number;
    feeCollectionPercent: number;
  };
  attendanceTrend: AttendancePoint[];
}

export type TableRow = Record<string, string | number | boolean | null>;

export interface ModuleSection {
  title: string;
  rows: TableRow[];
}

export interface ModulePayload {
  title: string;
  summary: KPI[];
  sections: ModuleSection[];
}
