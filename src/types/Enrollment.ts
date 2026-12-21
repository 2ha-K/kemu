export type EnrollmentStatus =
    | "pending"
    | "approved"
    | "cancelled"
    | "rejected"
    | "refund_pending"
    | "refunded"
    | "completed";

export interface Enrollment {
    id: string;
    courseId: string;

    studentName: string;
    email: string | null;
    phone: string | null;
    line: string | null;

    status: EnrollmentStatus;
    updatedAt: string;
}