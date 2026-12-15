from threading import Lock
from typing import Any

from fastapi import APIRouter, HTTPException

router = APIRouter()

_lock = Lock()

_resource_stores: dict[str, list[dict[str, Any]]] = {
    "students": [
        {"id": 1, "studentId": "STU-2026-001", "name": "Aarav Sharma", "department": "Computer Science", "semester": 5},
        {"id": 2, "studentId": "STU-2026-002", "name": "Isha Verma", "department": "Electronics", "semester": 3},
    ],
    "teachers": [
        {"id": 1, "employeeCode": "TCH-104", "name": "Dr. Meera Nair", "department": "Computer Science", "subject": "Cloud Computing"},
        {"id": 2, "employeeCode": "TCH-112", "name": "Prof. Kiran Rao", "department": "Electronics", "subject": "DSP"},
    ],
    "staff": [
        {"id": 1, "employeeCode": "STF-204", "name": "Ravi Iyer", "team": "Administration", "shift": "09:00-17:00"},
        {"id": 2, "employeeCode": "STF-228", "name": "Nikita Paul", "team": "Accounts", "shift": "10:00-18:00"},
    ],
    "courses": [
        {"id": 1, "code": "CSE-501", "title": "Cloud Computing", "credits": 4, "semester": 5},
        {"id": 2, "code": "ECE-304", "title": "Digital Signal Processing", "credits": 3, "semester": 4},
    ],
    "attendance": [
        {"id": 1, "studentId": "STU-2026-001", "courseCode": "CSE-501", "date": "2026-12-10", "status": "present"},
        {"id": 2, "studentId": "STU-2026-002", "courseCode": "ECE-304", "date": "2026-12-10", "status": "absent"},
    ],
    "examinations": [
        {"id": 1, "courseCode": "CSE-501", "examName": "Mid-Term", "examDate": "2026-12-21", "maxMarks": 100},
        {"id": 2, "courseCode": "ECE-304", "examName": "Final", "examDate": "2027-01-15", "maxMarks": 100},
    ],
    "fees": [
        {"id": 1, "studentId": "STU-2026-001", "amountDue": 40000, "amountPaid": 30000, "status": "partial"},
        {"id": 2, "studentId": "STU-2026-002", "amountDue": 40000, "amountPaid": 40000, "status": "paid"},
    ],
    "library_assets": [
        {"id": 1, "title": "Introduction to Algorithms", "assetType": "book", "availableCopies": 6},
        {"id": 2, "title": "Design of Machine Elements", "assetType": "book", "availableCopies": 2},
    ],
    "timetable": [
        {"id": 1, "courseCode": "CSE-501", "dayOfWeek": "Monday", "slot": "09:00-10:00", "room": "A-204"},
        {"id": 2, "courseCode": "ECE-304", "dayOfWeek": "Tuesday", "slot": "11:00-12:00", "room": "B-112"},
    ],
    "notifications": [
        {"id": 1, "title": "Fee Reminder", "message": "Second installment due next week", "channel": "email"},
        {"id": 2, "title": "Exam Schedule", "message": "Final timetable is published", "channel": "in-app"},
    ],
}


def _module_payload(
    title: str,
    summary: list[dict[str, str | int | float]],
    sections: list[dict[str, object]],
) -> dict[str, object]:
    return {"title": title, "summary": summary, "sections": sections}


def _list_records(resource: str) -> list[dict[str, Any]]:
    return _resource_stores[resource]


def _create_record(resource: str, payload: dict[str, Any]) -> dict[str, Any]:
    with _lock:
        store = _resource_stores[resource]
        next_id = max((int(item["id"]) for item in store), default=0) + 1
        record = {"id": next_id, **payload}
        store.append(record)
        return record


def _update_record(resource: str, record_id: int, payload: dict[str, Any]) -> dict[str, Any]:
    with _lock:
        store = _resource_stores[resource]
        for index, item in enumerate(store):
            if int(item["id"]) == record_id:
                updated = {**item, **payload, "id": record_id}
                store[index] = updated
                return updated
    raise HTTPException(status_code=404, detail=f"{resource} record not found")


def _delete_record(resource: str, record_id: int) -> dict[str, Any]:
    with _lock:
        store = _resource_stores[resource]
        for index, item in enumerate(store):
            if int(item["id"]) == record_id:
                deleted = store.pop(index)
                return {"status": "deleted", "id": record_id, "record": deleted}
    raise HTTPException(status_code=404, detail=f"{resource} record not found")


@router.get("/students")
def list_students():
    return _list_records("students")


@router.post("/students")
def create_student(payload: dict[str, Any]):
    return _create_record("students", payload)


@router.put("/students/{record_id}")
def update_student(record_id: int, payload: dict[str, Any]):
    return _update_record("students", record_id, payload)


@router.delete("/students/{record_id}")
def delete_student(record_id: int):
    return _delete_record("students", record_id)


@router.get("/teachers")
def list_teachers():
    return _list_records("teachers")


@router.post("/teachers")
def create_teacher(payload: dict[str, Any]):
    return _create_record("teachers", payload)


@router.put("/teachers/{record_id}")
def update_teacher(record_id: int, payload: dict[str, Any]):
    return _update_record("teachers", record_id, payload)


@router.delete("/teachers/{record_id}")
def delete_teacher(record_id: int):
    return _delete_record("teachers", record_id)


@router.get("/staff")
def list_staff():
    return _list_records("staff")


@router.post("/staff")
def create_staff(payload: dict[str, Any]):
    return _create_record("staff", payload)


@router.put("/staff/{record_id}")
def update_staff(record_id: int, payload: dict[str, Any]):
    return _update_record("staff", record_id, payload)


@router.delete("/staff/{record_id}")
def delete_staff(record_id: int):
    return _delete_record("staff", record_id)


@router.get("/courses")
def list_courses():
    return _list_records("courses")


@router.post("/courses")
def create_course(payload: dict[str, Any]):
    return _create_record("courses", payload)


@router.put("/courses/{record_id}")
def update_course(record_id: int, payload: dict[str, Any]):
    return _update_record("courses", record_id, payload)


@router.delete("/courses/{record_id}")
def delete_course(record_id: int):
    return _delete_record("courses", record_id)


@router.get("/attendance")
def list_attendance():
    return _list_records("attendance")


@router.post("/attendance")
def create_attendance(payload: dict[str, Any]):
    return _create_record("attendance", payload)


@router.put("/attendance/{record_id}")
def update_attendance(record_id: int, payload: dict[str, Any]):
    return _update_record("attendance", record_id, payload)


@router.delete("/attendance/{record_id}")
def delete_attendance(record_id: int):
    return _delete_record("attendance", record_id)


@router.get("/examinations")
def list_examinations():
    return _list_records("examinations")


@router.post("/examinations")
def create_examination(payload: dict[str, Any]):
    return _create_record("examinations", payload)


@router.put("/examinations/{record_id}")
def update_examination(record_id: int, payload: dict[str, Any]):
    return _update_record("examinations", record_id, payload)


@router.delete("/examinations/{record_id}")
def delete_examination(record_id: int):
    return _delete_record("examinations", record_id)


@router.get("/fees")
def list_fees():
    return _list_records("fees")


@router.post("/fees")
def create_fee(payload: dict[str, Any]):
    return _create_record("fees", payload)


@router.put("/fees/{record_id}")
def update_fee(record_id: int, payload: dict[str, Any]):
    return _update_record("fees", record_id, payload)


@router.delete("/fees/{record_id}")
def delete_fee(record_id: int):
    return _delete_record("fees", record_id)


@router.get("/library/assets")
def list_library_assets():
    return _list_records("library_assets")


@router.post("/library/assets")
def create_library_asset(payload: dict[str, Any]):
    return _create_record("library_assets", payload)


@router.put("/library/assets/{record_id}")
def update_library_asset(record_id: int, payload: dict[str, Any]):
    return _update_record("library_assets", record_id, payload)


@router.delete("/library/assets/{record_id}")
def delete_library_asset(record_id: int):
    return _delete_record("library_assets", record_id)


@router.get("/timetable")
def list_timetable():
    return _list_records("timetable")


@router.post("/timetable")
def create_timetable(payload: dict[str, Any]):
    return _create_record("timetable", payload)


@router.put("/timetable/{record_id}")
def update_timetable(record_id: int, payload: dict[str, Any]):
    return _update_record("timetable", record_id, payload)


@router.delete("/timetable/{record_id}")
def delete_timetable(record_id: int):
    return _delete_record("timetable", record_id)


@router.get("/notifications")
def list_notifications():
    return _list_records("notifications")


@router.post("/notifications")
def create_notification(payload: dict[str, Any]):
    return _create_record("notifications", payload)


@router.put("/notifications/{record_id}")
def update_notification(record_id: int, payload: dict[str, Any]):
    return _update_record("notifications", record_id, payload)


@router.delete("/notifications/{record_id}")
def delete_notification(record_id: int):
    return _delete_record("notifications", record_id)


@router.get("/analytics/dashboard")
def dashboard_analytics():
    students = len(_resource_stores["students"])
    teachers = len(_resource_stores["teachers"])
    fees = _resource_stores["fees"]
    attendance = _resource_stores["attendance"]
    total_due = sum(float(item.get("amountDue", 0)) for item in fees)
    total_paid = sum(float(item.get("amountPaid", 0)) for item in fees)
    present_count = sum(1 for item in attendance if str(item.get("status", "")).lower() == "present")
    attendance_rate = round((present_count / len(attendance)) * 100) if attendance else 0
    collection_rate = round((total_paid / total_due) * 100) if total_due else 0
    return {
        "kpis": {
            "students": students,
            "teachers": teachers,
            "attendanceRate": attendance_rate,
            "feeCollectionPercent": collection_rate,
        },
        "attendanceTrend": [
            {"month": "Aug", "value": 89},
            {"month": "Sep", "value": 91},
            {"month": "Oct", "value": 92},
            {"month": "Nov", "value": 93},
            {"month": "Dec", "value": 94},
        ],
    }


@router.get("/students/module")
def students_module():
    return _module_payload(
        "Student Management",
        [
            {"label": "Active Students", "value": len(_resource_stores["students"])},
            {"label": "New Admissions", "value": 94},
            {"label": "Documents Pending", "value": 23},
            {"label": "Average GPA", "value": 8.31},
        ],
        [
            {"title": "Student Registration & Profiles", "rows": _resource_stores["students"]},
            {
                "title": "Course Enrollments",
                "rows": [
                    {"studentId": "STU-2026-001", "studentName": "Aarav Sharma", "courseCode": "CSE-501", "semester": 5},
                    {"studentId": "STU-2026-002", "studentName": "Isha Verma", "courseCode": "ECE-304", "semester": 3},
                ],
            },
            {
                "title": "Academic Records & Grades",
                "rows": [
                    {"studentId": "STU-2026-001", "subject": "Data Engineering", "grade": "A", "gpa": 9.1},
                    {"studentId": "STU-2026-002", "subject": "Signals & Systems", "grade": "B+", "gpa": 8.4},
                ],
            },
            {
                "title": "Document Verification",
                "rows": [
                    {"studentId": "STU-2026-001", "document": "Transfer Certificate", "status": "verified"},
                    {"studentId": "STU-2026-003", "document": "Identity Proof", "status": "pending"},
                ],
            },
        ],
    )


@router.get("/teachers/module")
def teachers_module():
    return _module_payload(
        "Teacher Management",
        [
            {"label": "Faculty Count", "value": len(_resource_stores["teachers"])},
            {"label": "On Leave", "value": 4},
            {"label": "Attendance Rate", "value": "96%"},
            {"label": "Performance Index", "value": 4.5},
        ],
        [
            {"title": "Teacher Profiles", "rows": _resource_stores["teachers"]},
            {
                "title": "Subject Allocation",
                "rows": [
                    {"employeeCode": "TCH-104", "teacher": "Dr. Meera Nair", "subject": "Cloud Computing", "semester": 5},
                    {"employeeCode": "TCH-112", "teacher": "Prof. Kiran Rao", "subject": "DSP", "semester": 4},
                ],
            },
            {
                "title": "Leave Management",
                "rows": [
                    {"teacher": "Dr. Meera Nair", "leaveType": "Conference", "fromDate": "2026-12-18", "toDate": "2026-12-20", "status": "approved"},
                    {"teacher": "Prof. Kiran Rao", "leaveType": "Medical", "fromDate": "2026-12-12", "toDate": "2026-12-13", "status": "pending"},
                ],
            },
            {
                "title": "Salary & Performance",
                "rows": [
                    {"employeeCode": "TCH-104", "salaryBand": "L2", "monthlyGross": 120000, "performanceRating": 4.8},
                    {"employeeCode": "TCH-112", "salaryBand": "L1", "monthlyGross": 98000, "performanceRating": 4.3},
                ],
            },
        ],
    )


@router.get("/staff/module")
def staff_module():
    return _module_payload(
        "Faculty & Staff Management",
        [
            {"label": "Non-Teaching Staff", "value": len(_resource_stores["staff"])},
            {"label": "Payroll Accuracy", "value": "99.2%"},
            {"label": "Attendance Today", "value": "95%"},
            {"label": "Shifts Active", "value": 12},
        ],
        [
            {"title": "Staff Records", "rows": _resource_stores["staff"]},
            {
                "title": "Department Assignments",
                "rows": [
                    {"employeeCode": "STF-204", "department": "Administration", "designation": "Office Manager"},
                    {"employeeCode": "STF-228", "department": "Finance", "designation": "Accounts Officer"},
                ],
            },
            {
                "title": "Work Schedules",
                "rows": [
                    {"employeeCode": "STF-204", "shift": "09:00-17:00", "days": "Mon-Fri"},
                    {"employeeCode": "STF-228", "shift": "10:00-18:00", "days": "Mon-Sat"},
                ],
            },
            {
                "title": "Payroll & Attendance",
                "rows": [
                    {"employeeCode": "STF-204", "monthlyGross": 58000, "attendancePercent": 97},
                    {"employeeCode": "STF-228", "monthlyGross": 62000, "attendancePercent": 94},
                ],
            },
        ],
    )


@router.get("/courses/module")
def courses_module():
    return _module_payload(
        "Course Management",
        [
            {"label": "Total Courses", "value": len(_resource_stores["courses"])},
            {"label": "Subjects", "value": 214},
            {"label": "Semesters", "value": 8},
            {"label": "Assignments", "value": 167},
        ],
        [
            {"title": "Courses", "rows": _resource_stores["courses"]},
            {
                "title": "Subject Management",
                "rows": [
                    {"subjectCode": "CS-511", "subjectName": "Distributed Systems", "credits": 4, "semester": 5},
                    {"subjectCode": "EC-313", "subjectName": "Microcontrollers", "credits": 3, "semester": 3},
                ],
            },
            {
                "title": "Semester Management",
                "rows": [
                    {"semester": 1, "academicYear": "2026-2027", "status": "active"},
                    {"semester": 5, "academicYear": "2026-2027", "status": "active"},
                ],
            },
            {
                "title": "Course Assignments",
                "rows": [
                    {"courseCode": "CSE-501", "faculty": "Dr. Meera Nair", "room": "A-204"},
                    {"courseCode": "ECE-304", "faculty": "Prof. Kiran Rao", "room": "B-112"},
                ],
            },
        ],
    )


@router.get("/attendance/module")
def attendance_module():
    return _module_payload(
        "Attendance System",
        [
            {"label": "Student Attendance", "value": "92%"},
            {"label": "Teacher Attendance", "value": "96%"},
            {"label": "Low Attendance Alerts", "value": 38},
            {"label": "Monthly Reports", "value": 12},
        ],
        [
            {"title": "Student Attendance Log", "rows": _resource_stores["attendance"]},
            {
                "title": "Teacher Attendance Log",
                "rows": [
                    {"employeeCode": "TCH-104", "teacher": "Dr. Meera Nair", "date": "2026-12-10", "status": "present"},
                    {"employeeCode": "TCH-112", "teacher": "Prof. Kiran Rao", "date": "2026-12-10", "status": "present"},
                ],
            },
            {
                "title": "Monthly Reports",
                "rows": [
                    {"month": "October", "studentAttendance": 91, "teacherAttendance": 95},
                    {"month": "November", "studentAttendance": 92, "teacherAttendance": 96},
                ],
            },
            {
                "title": "Attendance Analytics",
                "rows": [
                    {"department": "Computer Science", "attendancePercent": 94},
                    {"department": "Electronics", "attendancePercent": 90},
                ],
            },
        ],
    )


@router.get("/examinations/module")
def examinations_module():
    return _module_payload(
        "Examination Management",
        [
            {"label": "Upcoming Exams", "value": 24},
            {"label": "Hall Tickets Issued", "value": 1180},
            {"label": "Results Published", "value": "83%"},
            {"label": "Transcripts Ready", "value": 612},
        ],
        [
            {"title": "Exam Scheduling", "rows": _resource_stores["examinations"]},
            {
                "title": "Hall Tickets",
                "rows": [
                    {"hallTicketNo": "HT-2026-001", "studentId": "STU-2026-001", "examCenter": "Block A"},
                    {"hallTicketNo": "HT-2026-002", "studentId": "STU-2026-002", "examCenter": "Block B"},
                ],
            },
            {
                "title": "Marks & Grade Calculation",
                "rows": [
                    {"studentId": "STU-2026-001", "courseCode": "CSE-501", "marks": 88, "grade": "A"},
                    {"studentId": "STU-2026-002", "courseCode": "ECE-304", "marks": 74, "grade": "B+"},
                ],
            },
            {
                "title": "Transcript Generation",
                "rows": [
                    {"studentId": "STU-2026-001", "semester": 5, "cgpa": 8.9, "published": "yes"},
                    {"studentId": "STU-2026-002", "semester": 3, "cgpa": 8.4, "published": "yes"},
                ],
            },
        ],
    )


@router.get("/fees/module")
def fees_module():
    return _module_payload(
        "Fees Management",
        [
            {"label": "Collection This Month", "value": "₹2.4Cr"},
            {"label": "Pending Dues", "value": "₹38L"},
            {"label": "Receipts Generated", "value": 1420},
            {"label": "Online Payment Success", "value": "98.7%"},
        ],
        [
            {
                "title": "Fee Structure Setup",
                "rows": [
                    {"program": "B.Tech", "annualFee": 120000, "installments": 2},
                    {"program": "M.Tech", "annualFee": 160000, "installments": 2},
                ],
            },
            {"title": "Payment History", "rows": _resource_stores["fees"]},
            {
                "title": "Due Reminders",
                "rows": [
                    {"studentId": "STU-2026-001", "dueAmount": 10000, "nextReminderDate": "2026-12-16", "channel": "email+sms"},
                    {"studentId": "STU-2026-003", "dueAmount": 40000, "nextReminderDate": "2026-12-15", "channel": "in-app"},
                ],
            },
            {
                "title": "Receipt Generation",
                "rows": [
                    {"receiptNo": "RCP-1001", "studentId": "STU-2026-001", "amount": 30000, "paymentMode": "UPI"},
                    {"receiptNo": "RCP-1002", "studentId": "STU-2026-002", "amount": 40000, "paymentMode": "Card"},
                ],
            },
        ],
    )


@router.get("/library/module")
def library_module():
    return _module_payload(
        "Library Management",
        [
            {"label": "Total Books", "value": 18420},
            {"label": "Issued Books", "value": 2670},
            {"label": "Overdue Items", "value": 184},
            {"label": "Fines Collected", "value": "₹1.82L"},
        ],
        [
            {"title": "Book Inventory", "rows": _resource_stores["library_assets"]},
            {
                "title": "Issue / Return",
                "rows": [
                    {"transactionId": "LIB-TRX-001", "studentId": "STU-2026-001", "book": "Introduction to Algorithms", "status": "issued"},
                    {"transactionId": "LIB-TRX-002", "studentId": "STU-2026-002", "book": "Design of Machine Elements", "status": "returned"},
                ],
            },
            {
                "title": "Fine Calculation",
                "rows": [
                    {"studentId": "STU-2026-001", "daysLate": 3, "fineAmount": 150},
                    {"studentId": "STU-2026-004", "daysLate": 10, "fineAmount": 500},
                ],
            },
            {
                "title": "Search Index Snapshot",
                "rows": [
                    {"keyword": "algorithms", "matches": 124},
                    {"keyword": "signal processing", "matches": 67},
                ],
            },
        ],
    )


@router.get("/timetable/module")
def timetable_module():
    return _module_payload(
        "Timetable Management",
        [
            {"label": "Weekly Sessions", "value": 412},
            {"label": "Room Utilization", "value": "88%"},
            {"label": "Teacher Conflicts", "value": 2},
            {"label": "Room Conflicts", "value": 1},
        ],
        [
            {"title": "Class Scheduling", "rows": _resource_stores["timetable"]},
            {
                "title": "Teacher Scheduling",
                "rows": [
                    {"teacher": "Dr. Meera Nair", "mondayLoad": 4, "weeklyLoad": 20},
                    {"teacher": "Prof. Kiran Rao", "mondayLoad": 3, "weeklyLoad": 18},
                ],
            },
            {
                "title": "Room Allocation",
                "rows": [
                    {"room": "A-204", "capacity": 60, "allocatedSessions": 28},
                    {"room": "B-112", "capacity": 45, "allocatedSessions": 24},
                ],
            },
            {
                "title": "Conflict Detection",
                "rows": [
                    {"conflictType": "teacher", "reference": "TCH-112", "resolutionStatus": "in-review"},
                    {"conflictType": "room", "reference": "B-112", "resolutionStatus": "resolved"},
                ],
            },
        ],
    )


@router.get("/analytics/module")
def analytics_module():
    return _module_payload(
        "Dashboard & Analytics",
        [
            {"label": "KPI Cards", "value": 32},
            {"label": "Monthly Reports", "value": 18},
            {"label": "Decision Alerts", "value": 12},
            {"label": "Data Freshness", "value": "5 min"},
        ],
        [
            {
                "title": "Admin Dashboard",
                "rows": [
                    {"kpi": "Students", "value": len(_resource_stores["students"])},
                    {"kpi": "Teachers", "value": len(_resource_stores["teachers"])},
                    {"kpi": "Collection", "value": "84%"},
                ],
            },
            {
                "title": "Teacher Dashboard",
                "rows": [
                    {"teacher": "Dr. Meera Nair", "classesToday": 3, "pendingEvaluations": 12},
                    {"teacher": "Prof. Kiran Rao", "classesToday": 2, "pendingEvaluations": 8},
                ],
            },
            {
                "title": "Student Dashboard",
                "rows": [
                    {"studentId": "STU-2026-001", "attendance": "95%", "feesDue": 10000, "nextExam": "2026-12-21"},
                    {"studentId": "STU-2026-002", "attendance": "89%", "feesDue": 0, "nextExam": "2026-12-22"},
                ],
            },
        ],
    )


@router.get("/auth-security/module")
def auth_security_module():
    return _module_payload(
        "Authentication & Security",
        [
            {"label": "Active Sessions", "value": 842},
            {"label": "MFA Enabled", "value": "62%"},
            {"label": "Audit Events (24h)", "value": 2194},
            {"label": "Blocked Attempts", "value": 17},
        ],
        [
            {
                "title": "RBAC Matrix",
                "rows": [
                    {"role": "admin", "permissions": "all-modules"},
                    {"role": "teacher", "permissions": "attendance,exam,course,notifications"},
                    {"role": "student", "permissions": "profile,attendance,fees,library,timetable"},
                    {"role": "staff", "permissions": "staff,attendance,notifications"},
                ],
            },
            {
                "title": "Password & Token Policy",
                "rows": [
                    {"policy": "Password hashing", "value": "bcrypt"},
                    {"policy": "JWT algorithm", "value": "HS256"},
                    {"policy": "Access token expiry", "value": "120 minutes"},
                ],
            },
            {
                "title": "Audit Logs",
                "rows": [
                    {"eventTime": "2026-12-11T08:12:34Z", "actor": "admin@college.edu", "action": "Updated fee structure"},
                    {"eventTime": "2026-12-11T09:05:12Z", "actor": "teacher@college.edu", "action": "Published exam marks"},
                ],
            },
        ],
    )


@router.get("/notifications/module")
def notifications_module():
    return _module_payload(
        "Notifications",
        [
            {"label": "Emails Sent Today", "value": 1820},
            {"label": "SMS Sent Today", "value": 940},
            {"label": "In-App Notifications", "value": 3860},
            {"label": "Reminder Campaigns", "value": 14},
        ],
        [
            {"title": "Notification Feed", "rows": _resource_stores["notifications"]},
            {
                "title": "Event Reminders",
                "rows": [
                    {"event": "Semester Fee Due", "targetAudience": "students", "schedule": "2026-12-15 09:00"},
                    {"event": "Exam Hall Ticket Release", "targetAudience": "students", "schedule": "2026-12-18 10:00"},
                ],
            },
            {
                "title": "Delivery Channels",
                "rows": [
                    {"channel": "email", "successRate": "99.1%", "avgLatencySec": 3.2},
                    {"channel": "sms", "successRate": "97.4%", "avgLatencySec": 7.8},
                    {"channel": "in-app", "successRate": "100%", "avgLatencySec": 0.6},
                ],
            },
        ],
    )
