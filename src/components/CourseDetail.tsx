
import { useState } from "react";
import {
    CalendarOutlined,
    ClockCircleOutlined,
    UserOutlined,
    TeamOutlined,
    WalletOutlined,
    CheckOutlined
} from "@ant-design/icons";

import type { Course } from "../types/Course";
import type { EnrollmentStatus } from "../types/Enrollment";
import "../styles/CourseDetail.css";

interface CourseDetailProps {
    currentCourse: Course;
    onClose: () => void;

    role?: "teacher" | "student";
    enrollmentStatus?: EnrollmentStatus | null;
    onEnroll?: (courseId: string) => void;
}

function CourseDetail({
    currentCourse,
    onClose,
    role = "teacher",
    enrollmentStatus = null,
    onEnroll
}: CourseDetailProps) {

    const [activeTab, setActiveTab] = useState<
        "content" | "homework"
    >("content");

    // 學生報名狀態
    const isPending = enrollmentStatus === "pending";
    const isApproved = enrollmentStatus === "approved";

    // 根據傳入的課程資料建立顯示清單
    const courseInfo = [
        {
            icon: <UserOutlined />,
            label: "授課教師",
            value: currentCourse.teacher
        },
        {
            icon: <CalendarOutlined />,
            label: "日期",
            value: currentCourse.date
        },
        {
            icon: <ClockCircleOutlined />,
            label: "時間",
            value: `${currentCourse.startTime} – ${currentCourse.endTime}`
        },
        {
            icon: <TeamOutlined />,
            label: "開放人數",
            value: `${currentCourse.capacity} 人`
        },
        {
            icon: <WalletOutlined />,
            label: "費用",
            value: `NT$${currentCourse.price.toLocaleString()}`
        }
    ];

    return (
        <div className="course-detail-overlay">

            <div className="course-detail">

                {/* 課堂名稱 */}
                <div className="course-detail-header">

                    <h2>{currentCourse.title}</h2>

                    <button
                        type="button"
                        className="course-close"
                        onClick={onClose}
                        aria-label="關閉"
                    >
                        ×
                    </button>

                </div>

                <div className="course-detail-body">

                    {/* 左側 */}
                    <div className="course-left">

                        {/* 課堂圖片 */}
                        <div className="course-image">

                            {currentCourse.image ? (
                                <img
                                    src={currentCourse.image}
                                    alt={currentCourse.title}
                                />
                            ) : (
                                "Course Image"
                            )}

                        </div>

                        {/* 課堂簡介與課後作業 */}
                        <div className="course-content-panel">

                            <div className="course-tabs">

                                {/* 滑動背景 */}
                                <div
                                    className={`course-tab-slider ${
                                        activeTab === "homework"
                                            ? "slide-right"
                                            : ""
                                    }`}
                                />

                                <button
                                    type="button"
                                    aria-pressed={activeTab === "content"}
                                    className={
                                        activeTab === "content"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => setActiveTab("content")}
                                >
                                    課堂簡介
                                </button>

                                <button
                                    type="button"
                                    aria-pressed={activeTab === "homework"}
                                    className={
                                        activeTab === "homework"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => setActiveTab("homework")}
                                >
                                    課後作業
                                </button>

                            </div>

                            {/* 根據頁籤顯示對應資料 */}
                            <div className="course-tab-content">

                                {activeTab === "content" ? (

                                    <div>
                                        {currentCourse.description}
                                    </div>

                                ) : (

                                    <div
                                        className={
                                            !currentCourse.homework.trim()
                                                ? "course-empty-homework"
                                                : ""
                                        }
                                    >
                                        {currentCourse.homework.trim() ||
                                            "無課後作業"}
                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                    {/* 右側課堂資訊 */}
                    <div className="course-right">

                        <h3 className="course-info-heading">
                            課堂資訊
                        </h3>

                        <ul className="course-info-list">

                            {courseInfo.map((item) => (
                                <li
                                    key={item.label}
                                    className="course-info-item"
                                >

                                    <span className="course-info-icon">
                                        {item.icon}
                                    </span>

                                    <div className="course-info-text">

                                        <span className="course-info-label">
                                            {item.label}
                                        </span>

                                        <span className="course-info-value">
                                            {item.value}
                                        </span>

                                    </div>

                                </li>
                            ))}

                        </ul>

                        {/* 學生報名按鈕 */}
                        {role === "student" && (

                            <button
                                type="button"
                                className={`course-enroll-button ${
                                    isPending ? "pending" : ""
                                } ${
                                    isApproved ? "approved" : ""
                                }`}
                                disabled={
                                    enrollmentStatus !== null ||
                                    !onEnroll
                                }
                                onClick={() =>
                                    onEnroll?.(currentCourse.id)
                                }
                            >

                                {isApproved ? (

                                    <>
                                        <CheckOutlined />
                                        已報名
                                    </>

                                ) : isPending ? (

                                    "等待審核"

                                ) : enrollmentStatus === null ? (

                                    "報名課程"

                                ) : (

                                    "暫無法報名"

                                )}

                            </button>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default CourseDetail;
