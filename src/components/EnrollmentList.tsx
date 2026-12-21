import { useEffect, useState } from "react";

import type { Course } from "../types/Course";
import type {
    Enrollment,
    EnrollmentStatus
} from "../types/Enrollment";

import "../styles/EnrollmentList.css";

interface EnrollmentListProps {
    courses: Course[];
    enrollments: Enrollment[];
    onStatusChange: (
        id: string,
        status: EnrollmentStatus
    ) => void;
}

const STATUS_LABELS: Record<EnrollmentStatus, string> = {
    pending: "待批准",
    approved: "已批准",
    cancelled: "已取消",
    rejected: "已拒絕",
    refund_pending: "待退款",
    refunded: "已退款",
    completed: "已完結"
};

const VISIBLE_STATUSES: EnrollmentStatus[] = [
    "pending",
    "approved",
    "rejected",
    "refund_pending",
    "refunded"
];

function isPending(status: EnrollmentStatus) {
    return status === "pending" ||
        status === "refund_pending";
}

function EnrollmentList({
    courses,
    enrollments,
    onStatusChange
}: EnrollmentListProps) {

    // ==================== State ====================

    const [selectedDate, setSelectedDate] = useState("");
    const [selectedCourse, setSelectedCourse] = useState("");

    const [expandedIds, setExpandedIds] =
        useState<string[]>([]);

    const [now, setNow] = useState(Date.now());

    const [confirmation, setConfirmation] = useState<{
        id: string;
        status: EnrollmentStatus;
    } | null>(null);


    // ==================== 時間更新 ====================

    useEffect(() => {
        const timer = window.setInterval(() => {
            setNow(Date.now());
        }, 10000);

        return () => window.clearInterval(timer);
    }, []);


    // ==================== 資料整理 ====================

    const visibleEnrollments = enrollments.flatMap(
        (enrollment) => {

            const course = courses.find(
                (c) => c.id === enrollment.courseId
            );

            if (!course) {
                return [];
            }

            // 不顯示已取消、已完結
            if (!VISIBLE_STATUSES.includes(enrollment.status)) {
                return [];
            }

            // 台灣時間 UTC+8
            const courseEndTime = new Date(
                `${course.date}T${course.endTime}:00+08:00`
            ).getTime();

            // 課堂結束後隱藏，待退款除外
            if (
                courseEndTime <= now &&
                enrollment.status !== "refund_pending"
            ) {
                return [];
            }

            return [{
                ...enrollment,
                course
            }];
        }
    );


    // ==================== 篩選選項 ====================

    const availableDates = [
        ...new Set(
            visibleEnrollments.map(
                (item) => item.course.date
            )
        )
    ].sort();

    const availableCourses = courses
        .filter((course) => {

            const matchesDate =
                selectedDate === "" ||
                course.date === selectedDate;

            const hasEnrollment = visibleEnrollments.some(
                (item) => item.courseId === course.id
            );

            return matchesDate && hasEnrollment;
        })
        .sort((a, b) =>
            a.date.localeCompare(b.date) ||
            a.startTime.localeCompare(b.startTime)
        );


    // ==================== 篩選與排序 ====================

    const filteredEnrollments = visibleEnrollments
        .filter((item) => {

            const matchesDate =
                selectedDate === "" ||
                item.course.date === selectedDate;

            const matchesCourse =
                selectedCourse === "" ||
                item.courseId === selectedCourse;

            return matchesDate && matchesCourse;
        })
        .sort((a, b) => {

            // 1. 待批准、待退款優先
            const priorityA = isPending(a.status) ? 0 : 1;
            const priorityB = isPending(b.status) ? 0 : 1;

            if (priorityA !== priorityB) {
                return priorityA - priorityB;
            }

            // 2. 上課日期由近到遠
            const dateOrder = a.course.date.localeCompare(
                b.course.date
            );

            if (dateOrder !== 0) {
                return dateOrder;
            }

            // 3. 同一天依更新時間由新到舊
            return (
                new Date(b.updatedAt).getTime() -
                new Date(a.updatedAt).getTime()
            );
        });


    // ==================== 展開與收起 ====================

    function toggleExpanded(id: string) {

        setExpandedIds((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );

        setConfirmation(null);
    }


    // ==================== 狀態操作 ====================

    function confirmStatusChange() {

        if (!confirmation) {
            return;
        }

        onStatusChange(
            confirmation.id,
            confirmation.status
        );

        // 操作完成後自動收起
        setExpandedIds((prev) =>
            prev.filter((id) => id !== confirmation.id)
        );

        setConfirmation(null);
    }

    function getConfirmationMessage(
        status: EnrollmentStatus
    ) {
        switch (status) {
            case "approved":
                return "確定要批准此申請嗎？";

            case "rejected":
                return "確定要拒絕此申請嗎？";

            case "refunded":
                return "確定已完成退款嗎？";

            default:
                return "";
        }
    }


    // ==================== UI ====================

    return (
        <div className="enrollment-list">

            {/* 篩選器 */}
            <div className="enrollment-filters">

                <select
                    aria-label="選擇上課日期"
                    value={selectedDate}
                    onChange={(e) => {
                        setSelectedDate(e.target.value);
                        setSelectedCourse("");
                        setConfirmation(null);
                    }}
                >
                    <option value="">所有日期</option>

                    {availableDates.map((date) => (
                        <option key={date} value={date}>
                            {date}
                        </option>
                    ))}
                </select>

                <select
                    aria-label="選擇課堂"
                    value={selectedCourse}
                    onChange={(e) => {
                        setSelectedCourse(e.target.value);
                        setConfirmation(null);
                    }}
                >
                    <option value="">所有課堂</option>

                    {availableCourses.map((course) => (
                        <option
                            key={course.id}
                            value={course.id}
                        >
                            {course.title} ({course.startTime})
                        </option>
                    ))}
                </select>

            </div>


            {/* 欄位名稱 */}
            <div className="enrollment-header">
                <span>學生名稱</span>
                <span>申請課程</span>
                <span>上課時間</span>
                <span>申請狀態</span>
                <span />
            </div>


            {/* 申請列表 */}
            <div className="enrollment-items">

                {filteredEnrollments.map((item) => {

                    const isExpanded =
                        expandedIds.includes(item.id);

                    return (
                        <div
                            key={item.id}
                            className="enrollment-item"
                        >

                            {/* 基礎欄位 */}
                            <button
                                type="button"
                                className={
                                    `enrollment-summary ${item.status}`
                                }
                                aria-expanded={isExpanded}
                                onClick={() =>
                                    toggleExpanded(item.id)
                                }
                            >

                                <span className="enrollment-name">
                                    {item.studentName}
                                </span>

                                <span className="enrollment-course">
                                    {item.course.title}
                                </span>

                                <span className="enrollment-time">
                                    {item.course.date}

                                    <small>
                                        {item.course.startTime}
                                        {" – "}
                                        {item.course.endTime}
                                    </small>
                                </span>

                                <span className="enrollment-status">
                                    {STATUS_LABELS[item.status]}
                                </span>

                                <span className="enrollment-arrow">
                                    <svg
                                        viewBox="0 0 24 24"
                                        className={
                                            isExpanded ? "rotated" : ""
                                        }
                                        aria-hidden="true"
                                    >
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </span>

                            </button>


                            {/* 詳細欄位 */}
                            {isExpanded && (
                                <div className="enrollment-detail">

                                    <div className="enrollment-detail-row">

                                        {/* 聯絡資訊 */}
                                        <div className="enrollment-contact">

                                            <div>
                                                <label>Email</label>
                                                <span>
                                                    {item.email || "暫無"}
                                                </span>
                                            </div>

                                            <div>
                                                <label>電話</label>
                                                <span>
                                                    {item.phone || "暫無"}
                                                </span>
                                            </div>

                                            <div>
                                                <label>LINE</label>
                                                <span>
                                                    {item.line || "暫無"}
                                                </span>
                                            </div>

                                        </div>


                                        {/* 操作按鈕 */}
                                        <div className="enrollment-actions">

                                            {/* 拒絕 */}
                                            {item.status === "pending" && (
                                                <button
                                                    type="button"
                                                    className="enrollment-action reject"
                                                    title="拒絕申請"
                                                    aria-label="拒絕申請"
                                                    onClick={() =>
                                                        setConfirmation({
                                                            id: item.id,
                                                            status: "rejected"
                                                        })
                                                    }
                                                >
                                                    <svg viewBox="0 0 24 24"
                                                        aria-hidden="true">
                                                        <path d="M6 6 18 18 M18 6 6 18" />
                                                    </svg>
                                                </button>
                                            )}


                                            {/* 批准或退款 */}
                                            {isPending(item.status) && (
                                                <button
                                                    type="button"
                                                    className="enrollment-action approve"
                                                    title={
                                                        item.status === "pending"
                                                            ? "批准申請"
                                                            : "確認已退款"
                                                    }
                                                    aria-label={
                                                        item.status === "pending"
                                                            ? "批准申請"
                                                            : "確認已退款"
                                                    }
                                                    onClick={() =>
                                                        setConfirmation({
                                                            id: item.id,
                                                            status:
                                                                item.status === "pending"
                                                                    ? "approved"
                                                                    : "refunded"
                                                        })
                                                    }
                                                >
                                                    <svg viewBox="0 0 24 24"
                                                        aria-hidden="true">
                                                        <path d="m5 12 4 4L19 6" />
                                                    </svg>
                                                </button>
                                            )}

                                        </div>

                                    </div>


                                    {/* 二次確認 */}
                                    {confirmation?.id === item.id && (
                                        <div className="enrollment-confirmation">

                                            <span>
                                                {getConfirmationMessage(
                                                    confirmation.status
                                                )}
                                            </span>

                                            <div>
                                                <button
                                                    type="button"
                                                    className="confirmation-cancel"
                                                    onClick={() =>
                                                        setConfirmation(null)
                                                    }
                                                >
                                                    返回
                                                </button>

                                                <button
                                                    type="button"
                                                    className={
                                                        `confirmation-submit ${
                                                            confirmation.status === "rejected"
                                                                ? "danger"
                                                                : ""
                                                        }`
                                                    }
                                                    onClick={confirmStatusChange}
                                                >
                                                    確認
                                                </button>
                                            </div>

                                        </div>
                                    )}

                                </div>
                            )}

                        </div>
                    );
                })}


                {/* 空列表 */}
                {filteredEnrollments.length === 0 && (
                    <div className="enrollment-empty">
                        暫無申請紀錄
                    </div>
                )}

            </div>

        </div>
    );
}

export default EnrollmentList;