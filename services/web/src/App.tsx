import { useEffect, useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  CssBaseline,
  Divider,
  Drawer,
  Grid,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Toolbar,
  Typography,
  useMediaQuery
} from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import HowToRegRoundedIcon from "@mui/icons-material/HowToRegRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import LocalLibraryRoundedIcon from "@mui/icons-material/LocalLibraryRounded";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link as RouterLink, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { createRecord, deleteRecord, fetchDashboard, fetchModule, fetchRecords, updateRecord } from "./api";
import type { DashboardData, ModulePayload, TableRow as DataRow } from "./types";

type NavItem = {
  path: string;
  label: string;
  icon: JSX.Element;
  endpoint?: string;
};

const drawerWidth = 268;
const sidebarGradient = "linear-gradient(180deg, #162848 0%, #124a7e 56%, #11c0c6 100%)";
const contentGradient = "linear-gradient(120deg, #dce7f1 0%, #c5d8e6 50%, #b8d3e6 100%)";
const cardBorder = "1px solid #2f80ed";

const navItems: NavItem[] = [
  { path: "/", label: "Dashboard", icon: <DashboardRoundedIcon /> },
  { path: "/students", label: "Student Management", icon: <SchoolRoundedIcon />, endpoint: "/students/module" },
  { path: "/teachers", label: "Teacher Management", icon: <PersonRoundedIcon />, endpoint: "/teachers/module" },
  { path: "/staff", label: "Faculty & Staff", icon: <BadgeRoundedIcon />, endpoint: "/staff/module" },
  { path: "/courses", label: "Course Management", icon: <MenuBookRoundedIcon />, endpoint: "/courses/module" },
  { path: "/attendance", label: "Attendance System", icon: <HowToRegRoundedIcon />, endpoint: "/attendance/module" },
  { path: "/examinations", label: "Examination Management", icon: <AssignmentRoundedIcon />, endpoint: "/examinations/module" },
  { path: "/fees", label: "Fees Management", icon: <PaymentsRoundedIcon />, endpoint: "/fees/module" },
  { path: "/library", label: "Library Management", icon: <LocalLibraryRoundedIcon />, endpoint: "/library/module" },
  { path: "/timetable", label: "Timetable Management", icon: <EventNoteRoundedIcon />, endpoint: "/timetable/module" },
  { path: "/analytics", label: "Dashboard & Analytics", icon: <DashboardRoundedIcon />, endpoint: "/analytics/module" },
  { path: "/auth-security", label: "Auth & Security", icon: <SecurityRoundedIcon />, endpoint: "/auth-security/module" },
  { path: "/notifications", label: "Notifications", icon: <NotificationsActiveRoundedIcon />, endpoint: "/notifications/module" }
];

const moduleCrudConfig: Record<
  string,
  {
    resourcePath: string;
    fields: string[];
  }
> = {
  "/students/module": { resourcePath: "/students", fields: ["studentId", "name", "department", "semester"] },
  "/teachers/module": { resourcePath: "/teachers", fields: ["employeeCode", "name", "department", "subject"] },
  "/staff/module": { resourcePath: "/staff", fields: ["employeeCode", "name", "team", "shift"] },
  "/courses/module": { resourcePath: "/courses", fields: ["code", "title", "credits", "semester"] },
  "/attendance/module": { resourcePath: "/attendance", fields: ["studentId", "courseCode", "date", "status"] },
  "/examinations/module": { resourcePath: "/examinations", fields: ["courseCode", "examName", "examDate", "maxMarks"] },
  "/fees/module": { resourcePath: "/fees", fields: ["studentId", "amountDue", "amountPaid", "status"] },
  "/library/module": { resourcePath: "/library/assets", fields: ["title", "assetType", "availableCopies"] },
  "/timetable/module": { resourcePath: "/timetable", fields: ["courseCode", "dayOfWeek", "slot", "room"] },
  "/notifications/module": { resourcePath: "/notifications", fields: ["title", "message", "channel"] }
};

function toReadable(value: unknown): string {
  if (value === null || value === undefined) {
    return "—";
  }
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }
  return String(value);
}

function StatCards({ summary }: { summary: { label: string; value: string | number }[] }) {
  const iconSet = [
    { icon: <CheckCircleOutlineRoundedIcon fontSize="small" />, fg: "#2eb872", bg: "#e8f7ef" },
    { icon: <StorageRoundedIcon fontSize="small" />, fg: "#2f80ed", bg: "#e9f1ff" },
    { icon: <AssignmentTurnedInRoundedIcon fontSize="small" />, fg: "#fb7185", bg: "#fff1f4" },
    { icon: <WarningAmberRoundedIcon fontSize="small" />, fg: "#f59e0b", bg: "#fff6e8" },
    { icon: <AccessTimeRoundedIcon fontSize="small" />, fg: "#2f80ed", bg: "#e9f1ff" }
  ];

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {summary.map((item, index) => {
        const iconMeta = iconSet[index % iconSet.length];
        return (
        <Grid key={item.label} size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card
            sx={{
              background: "#ffffff",
              border: cardBorder,
              borderRadius: 2.2,
              boxShadow: "0 4px 14px rgba(13, 36, 74, 0.08)",
              transition: "transform 160ms ease, box-shadow 160ms ease",
              cursor: "pointer",
              "&:hover": {
                transform: "scale(1.01)",
                boxShadow: "0 10px 22px rgba(13, 36, 74, 0.14)"
              }
            }}
          >
            <CardContent sx={{ py: 1.8 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                <Typography color="#5b6d8b" sx={{ fontWeight: 700, fontSize: "0.78rem", lineHeight: 1.3, letterSpacing: 0.4, textTransform: "uppercase" }}>
                  {item.label}
                </Typography>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: iconMeta.bg, color: iconMeta.fg, display: "grid", placeItems: "center" }}>
                  {iconMeta.icon}
                </Box>
              </Box>
              <Typography variant="h4" fontWeight={800} color="#1e2d4d" sx={{ lineHeight: 1.05 }}>
                {item.value}
              </Typography>
              <Typography sx={{ mt: 1, color: "#7f8fa8", fontSize: "0.72rem", fontWeight: 600 }}>
                vs. 2026-10-22
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      );})}
    </Grid>
  );
}

function DataTable({
  rows,
  onEdit,
  onDelete
}: {
  rows: DataRow[];
  onEdit?: (row: DataRow) => void;
  onDelete?: (row: DataRow) => void;
}) {
  if (!rows.length) {
    return <Typography color="text.secondary">No data available.</Typography>;
  }

  const headers = Object.keys(rows[0]);

  return (
    <TableContainer
      component={Paper}
      variant="outlined"
      sx={{
        borderRadius: 2,
        border: "none",
        boxShadow: "none"
      }}
    >
      <Table size="small">
        <TableHead>
          <TableRow>
            {headers.map((header) => (
              <TableCell key={header} sx={{ fontWeight: 700 }}>
                {header}
              </TableCell>
            ))}
            {(onEdit || onDelete) && (
              <TableCell sx={{ fontWeight: 700 }} align="right">
                Actions
              </TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={`${index}-${Object.values(row).join("-")}`}>
              {headers.map((header) => (
                <TableCell key={`${index}-${header}`}>{toReadable(row[header])}</TableCell>
              ))}
              {(onEdit || onDelete) && (
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    {onEdit && (
                      <Button size="small" variant="outlined" onClick={() => onEdit(row)}>
                        Edit
                      </Button>
                    )}
                    {onDelete && (
                      <Button size="small" color="error" variant="outlined" onClick={() => onDelete(row)}>
                        Delete
                      </Button>
                    )}
                  </Stack>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

function ModulePage({ endpoint }: { endpoint: string }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<ModulePayload>({ title: "", summary: [], sections: [] });
  const [records, setRecords] = useState<DataRow[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const crudConfig = moduleCrudConfig[endpoint];

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const payload = await fetchModule(endpoint);
      setData(payload);
      if (crudConfig) {
        const resourceRows = await fetchRecords(crudConfig.resourcePath);
        setRecords(resourceRows as DataRow[]);
      } else {
        setRecords([]);
      }
      setLoading(false);
    };
    void load();
  }, [crudConfig, endpoint]);

  useEffect(() => {
    if (!crudConfig) {
      return;
    }
    const defaultValues = crudConfig.fields.reduce<Record<string, string>>((acc, field) => {
      acc[field] = "";
      return acc;
    }, {});
    setFormData(defaultValues);
    setEditingId(null);
  }, [crudConfig]);

  const refreshRecords = async () => {
    if (!crudConfig) {
      return;
    }
    const resourceRows = await fetchRecords(crudConfig.resourcePath);
    setRecords(resourceRows as DataRow[]);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!crudConfig) {
      return;
    }
    const payload: Record<string, unknown> = {};
    for (const field of crudConfig.fields) {
      const rawValue = formData[field];
      if (rawValue === "") {
        continue;
      }
      if (field.toLowerCase().includes("semester") || field.toLowerCase().includes("credits") || field.toLowerCase().includes("marks") || field.toLowerCase().includes("copies") || field.toLowerCase().includes("amount")) {
        const numeric = Number(rawValue);
        payload[field] = Number.isNaN(numeric) ? rawValue : numeric;
      } else {
        payload[field] = rawValue;
      }
    }
    if (editingId === null) {
      await createRecord(crudConfig.resourcePath, payload);
    } else {
      await updateRecord(crudConfig.resourcePath, editingId, payload);
    }
    const defaultValues = crudConfig.fields.reduce<Record<string, string>>((acc, field) => {
      acc[field] = "";
      return acc;
    }, {});
    setFormData(defaultValues);
    setEditingId(null);
    await refreshRecords();
  };

  const handleEdit = (row: DataRow) => {
    if (!crudConfig) {
      return;
    }
    const nextFormData = crudConfig.fields.reduce<Record<string, string>>((acc, field) => {
      acc[field] = row[field] === undefined || row[field] === null ? "" : String(row[field]);
      return acc;
    }, {});
    setFormData(nextFormData);
    setEditingId(Number(row.id));
  };

  const handleDelete = async (row: DataRow) => {
    if (!crudConfig) {
      return;
    }
    const id = Number(row.id);
    if (Number.isNaN(id)) {
      return;
    }
    await deleteRecord(crudConfig.resourcePath, id);
    await refreshRecords();
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 2 }}>
        {data.title}
      </Typography>
      <StatCards summary={data.summary} />
      <Grid container spacing={2}>
        {data.sections.map((section) => (
          <Grid key={section.title} size={{ xs: 12 }}>
            <Card
              sx={{
                border: "none",
                borderRadius: 2.5,
                boxShadow: "0 8px 20px rgba(16, 48, 84, 0.1)",
                transition: "transform 160ms ease, box-shadow 160ms ease",
                cursor: "pointer",
                "&:hover": { transform: "scale(1.01)", boxShadow: "0 12px 24px rgba(16, 48, 84, 0.16)" }
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1.5 }}>
                  {section.title}
                </Typography>
                <DataTable rows={section.rows} />
              </CardContent>
            </Card>
          </Grid>
        ))}
        {crudConfig && (
          <Grid size={{ xs: 12 }}>
            <Card
              sx={{
                border: "none",
                borderRadius: 2.5,
                boxShadow: "0 8px 20px rgba(16, 48, 84, 0.1)",
                transition: "transform 160ms ease, box-shadow 160ms ease",
                cursor: "pointer",
                "&:hover": { transform: "scale(1.01)", boxShadow: "0 12px 24px rgba(16, 48, 84, 0.16)" }
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1.5 }}>
                  Manage Records
                </Typography>
                <Grid container spacing={1.5} sx={{ mb: 2 }}>
                  {crudConfig.fields.map((field) => (
                    <Grid key={field} size={{ xs: 12, sm: 6, md: 3 }}>
                      <TextField
                        label={field}
                        value={formData[field] ?? ""}
                        onChange={(event) => handleChange(field, event.target.value)}
                        fullWidth
                        size="small"
                      />
                    </Grid>
                  ))}
                </Grid>
                <Stack direction="row" spacing={1.2} sx={{ mb: 2 }}>
                  <Button variant="contained" onClick={handleSubmit} sx={{ cursor: "pointer" }}>
                    {editingId === null ? "Add Record" : "Update Record"}
                  </Button>
                  {editingId !== null && (
                    <Button
                      variant="outlined"
                      sx={{ cursor: "pointer" }}
                      onClick={() => {
                        const defaultValues = crudConfig.fields.reduce<Record<string, string>>((acc, field) => {
                          acc[field] = "";
                          return acc;
                        }, {});
                        setFormData(defaultValues);
                        setEditingId(null);
                      }}
                    >
                      Cancel Edit
                    </Button>
                  )}
                </Stack>
                <DataTable rows={records} onEdit={handleEdit} onDelete={handleDelete} />
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </>
  );
}

function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const payload = await fetchDashboard();
      setDashboard(payload);
      setLoading(false);
    };
    void load();
  }, []);

  const summary = useMemo(
    () =>
      dashboard
        ? [
            { label: "Students", value: dashboard.kpis.students },
            { label: "Teachers", value: dashboard.kpis.teachers },
            { label: "Attendance", value: `${dashboard.kpis.attendanceRate}%` },
            { label: "Fee Collection", value: `${dashboard.kpis.feeCollectionPercent}%` }
          ]
        : [],
    [dashboard]
  );

  if (loading || !dashboard) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Typography sx={{ color: "#5c708f", fontWeight: 700, mb: 0.6 }}>Welcome back, Vikash Maurya</Typography>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 2 }}>
        College Operations Dashboard
      </Typography>
      <Typography sx={{ color: "#6b7f9a", mb: 2.2 }}>Enterprise view of college operations data across all modules.</Typography>
      <StatCards summary={summary} />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card
            sx={{
              border: "none",
              borderRadius: 2.5,
              boxShadow: "0 8px 20px rgba(16, 48, 84, 0.1)",
              transition: "transform 160ms ease, box-shadow 160ms ease",
              cursor: "pointer",
              "&:hover": { transform: "scale(1.01)", boxShadow: "0 12px 24px rgba(16, 48, 84, 0.16)" }
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Monthly Attendance Trend
              </Typography>
              <Box sx={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                  <LineChart data={dashboard.attendanceTrend}>
                    <XAxis dataKey="month" />
                    <YAxis domain={[80, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#2f6feb" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card
            sx={{
              height: "100%",
              border: "none",
              borderRadius: 2.5,
              boxShadow: "0 8px 20px rgba(16, 48, 84, 0.1)",
              transition: "transform 160ms ease, box-shadow 160ms ease",
              cursor: "pointer",
              "&:hover": { transform: "scale(1.01)", boxShadow: "0 12px 24px rgba(16, 48, 84, 0.16)" }
            }}
          >
            <CardContent>
              <Typography variant="h6">Live Snapshots</Typography>
              <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1.2 }}>
                <Chip label="Admissions: 94 new this cycle" sx={{ bgcolor: "#e7f6f0", color: "#0f8a5f", fontWeight: 700 }} />
                <Chip label="Exam readiness: 83% published" sx={{ bgcolor: "#eef8ff", color: "#1d5fd0", fontWeight: 700 }} />
                <Chip label="Fees overdue: ₹38L pending" sx={{ bgcolor: "#fff6e8", color: "#b86a00", fontWeight: 700 }} />
                <Chip label="Security alerts: 17 blocked attempts" sx={{ bgcolor: "#ffeef0", color: "#ba1b3d", fontWeight: 700 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}

function AppLayout() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const isDesktop = useMediaQuery("(min-width:900px)");
  const sidebarWidth = sidebarCollapsed ? 88 : drawerWidth;

  const selectedLabel = useMemo(
    () => navItems.find((item) => item.path === location.pathname)?.label ?? "College Management",
    [location.pathname]
  );

  const renderDrawer = (compact: boolean, closeAfterSelect: boolean) => (
    <Box sx={{ height: "100%", color: "#e7f4ff" }}>
      <Toolbar sx={{ px: compact ? 1.5 : 2, pt: 1.2, pb: 1.2, alignItems: "flex-start", flexDirection: "column" }}>
        <Typography variant={compact ? "body2" : "h6"} fontWeight={800} color="#ffffff">
          {compact ? "CMS" : "Master DQ i360"}
        </Typography>
        {!compact && (
          <Typography sx={{ color: "rgba(227,240,255,0.82)", fontWeight: 500, fontSize: "0.95rem" }}>Customer Master Data | C2C</Typography>
        )}
      </Toolbar>
      <Divider sx={{ borderColor: "rgba(255,255,255,0.15)" }} />
      {!compact && (
        <Typography sx={{ px: 2.2, pt: 2, pb: 1.3, fontWeight: 700, color: "rgba(240,248,255,0.96)", fontSize: "1.02rem" }}>
          Master Data - Category
        </Typography>
      )}
      <List sx={{ py: 1 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={RouterLink}
            to={item.path}
            selected={location.pathname === item.path}
            onClick={() => {
              if (closeAfterSelect) {
                setMobileOpen(false);
              }
            }}
            sx={{
              mx: 1,
              borderRadius: 2,
              mb: 0.4,
              color: "#e7f4ff",
              justifyContent: compact ? "center" : "flex-start",
              "& .MuiListItemIcon-root": {
                color: "rgba(233, 245, 255, 0.9)",
                minWidth: compact ? 0 : 36,
                mr: compact ? 0 : 0.5
              },
              "&.Mui-selected": {
                bgcolor: "rgba(11, 37, 76, 0.65)",
                color: "#ffffff"
              },
              "&.Mui-selected .MuiListItemIcon-root": { color: "#ffffff" },
              "&:hover": { bgcolor: "rgba(255,255,255,0.14)" }
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            {!compact && <ListItemText primary={item.label} />}
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#d2e3ee", p: 0.6 }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${sidebarWidth}px)` },
          ml: { md: `${sidebarWidth}px` },
          background: contentGradient,
          color: "#1f2c46",
          borderBottom: "1px solid rgba(29, 68, 120, 0.18)",
          borderTopRightRadius: 10
        }}
        elevation={0}
      >
        <Toolbar sx={{ minHeight: "72px !important" }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => {
              if (isDesktop) {
                setSidebarCollapsed((prev) => !prev);
              } else {
                setMobileOpen((prev) => !prev);
              }
            }}
            sx={{
              mr: 2,
              display: "inline-flex",
              bgcolor: "#ffffff",
              border: "1px solid rgba(47, 128, 237, 0.24)",
              boxShadow: "0 6px 14px rgba(24, 53, 93, 0.12)",
              cursor: "pointer"
            }}
          >
            <MenuRoundedIcon />
          </IconButton>
          <Typography variant="h5" fontWeight={700} sx={{ letterSpacing: -0.3 }}>
            {selectedLabel}
          </Typography>
          <Stack direction="row" spacing={1.2} sx={{ ml: "auto", mr: 1.2, display: { xs: "none", lg: "flex" } }}>
            <Chip
              icon={<FiberManualRecordRoundedIcon sx={{ color: "#10b981 !important" }} />}
              label="Agents Live 2"
              sx={{ bgcolor: "#e9fff7", color: "#0f8a5f", fontWeight: 700, border: "1px solid #9de7ca" }}
            />
            <Chip
              icon={<FiberManualRecordRoundedIcon sx={{ color: "#f59e0b !important" }} />}
              label="Standby 0"
              sx={{ bgcolor: "#fff8ea", color: "#b86a00", fontWeight: 700, border: "1px solid #ffd78a" }}
            />
            <Chip
              icon={<NotificationsNoneRoundedIcon />}
              label=""
              sx={{ bgcolor: "#ffffff", border: "1px solid rgba(47,128,237,0.2)", width: 44 }}
            />
          </Stack>
          <Chip
            label="Role: Admin"
            deleteIcon={<KeyboardArrowDownRoundedIcon />}
            onDelete={() => undefined}
            sx={{ bgcolor: "#ffffff", border: "1px solid rgba(47,128,237,0.35)", color: "#1f2c46", fontWeight: 700, pl: 0.4 }}
          />
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: sidebarWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth, background: sidebarGradient }
          }}
        >
          {renderDrawer(false, true)}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: sidebarWidth,
              borderRight: "1px solid rgba(255,255,255,0.18)",
              background: sidebarGradient,
              transition: "width 200ms ease",
              borderTopLeftRadius: 10,
              borderBottomLeftRadius: 10
            }
          }}
        >
          {renderDrawer(sidebarCollapsed, false)}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${sidebarWidth}px)` },
          background: contentGradient,
          borderTopRightRadius: 10,
          borderBottomRightRadius: 10,
          overflow: "hidden"
        }}
      >
        <Toolbar />
        <Container maxWidth="xl" sx={{ py: 3, px: { xs: 2, md: 2.5 } }}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            {navItems
              .filter((item) => item.endpoint)
              .map((item) => (
                <Route key={item.path} path={item.path} element={<ModulePage endpoint={item.endpoint as string} />} />
              ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>
      </Box>
    </Box>
  );
}

export default function App() {
  return <AppLayout />;
}
