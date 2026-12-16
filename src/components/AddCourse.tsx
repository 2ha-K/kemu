
import { useState } from "react";
import { TimePicker } from "antd";
import type { Dayjs } from "dayjs";
import type { Course } from "../types/Course";

import "../styles/AddCourse.css";

interface AddCourseProps {
    onClose: () => void;
    onAddCourse: (course: Course) => void;
}

function AddCourse({ onClose, onAddCourse }: AddCourseProps) {

    // 課堂基本資訊
    const [title, setTitle] = useState("");
    const [image, setImage] = useState<string | null>(null);
    const [teacher, setTeacher] = useState("");
    const [date, setDate] = useState("");
    const [price, setPrice] = useState("");
    const [capacity, setCapacity] = useState("");

    // 課堂時間
    const [startTime, setStartTime] = useState<Dayjs | null>(null);
    const [endTime, setEndTime] = useState<Dayjs | null>(null);

    // 課堂簡介與課後作業
    const [activeTab, setActiveTab] = useState<
        "description" | "homework"
    >("description");

    const [description, setDescription] = useState("");
    const [homework, setHomework] = useState("");

    // 將時間轉換成分鐘
    const toMinutes = (time: Dayjs) => {
        return time.hour() * 60 + time.minute();
    };

    // 新增課堂
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();

        if (!title.trim() || !teacher.trim()) {
            alert("請輸入課堂名稱與授課教師");
            return;
        }

        if (!startTime || !endTime) {
            alert("請選擇課堂時間");
            return;
        }

        if (toMinutes(startTime) >= toMinutes(endTime)) {
            alert("結束時間必須晚於開始時間");
            return;
        }

        if (!description.trim()) {
            setActiveTab("description");
            alert("請輸入課堂簡介");
            return;
        }

        // 建立新的 Course Object
        const newCourse: Course = {
            id: crypto.randomUUID(),

            title: title.trim(),
            image: image,
            teacher: teacher.trim(),

            date: date,
            startTime: startTime.format("HH:mm"),
            endTime: endTime.format("HH:mm"),

            price: Number(price),
            capacity: Number(capacity),

            description: description.trim(),
            homework: homework.trim()
        };

        // 將資料傳回父元件
        onAddCourse(newCourse);

        // 關閉視窗
        onClose();
    };

    return (
        <div className="add-course-overlay">

            <form
                className="add-course"
                onSubmit={handleSubmit}
            >

                {/* 課堂名稱 */}
                <div className="add-course-header">

                    <div className="add-course-title-wrapper">

                        <input
                            type="text"
                            className="add-course-title"
                            placeholder="課堂名稱"
                            aria-label="課堂名稱"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <span className="required-mark">*</span>

                    </div>

                    <button
                        type="button"
                        className="add-course-close"
                        aria-label="關閉視窗"
                        onClick={onClose}
                    >
                        ×
                    </button>

                </div>

                <div className="add-course-top">

                    {/* 左側欄位 */}
                    <div className="add-course-left">

                        {/* 課程圖片：非必填 */}
                        <div className="add-course-field">

                            <label className="add-course-image">

                                {image ? (
                                    <img src={image} alt="Course" />
                                ) : (
                                    <div className="add-course-image-placeholder">

                                        <svg
                                            width="32"
                                            height="32"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <rect
                                                x="3"
                                                y="3"
                                                width="18"
                                                height="18"
                                                rx="2"
                                            />

                                            <circle
                                                cx="8.5"
                                                cy="8.5"
                                                r="1.5"
                                            />

                                            <path d="m21 15-5-5L5 21" />
                                        </svg>

                                        <span>點擊選擇圖片</span>

                                    </div>
                                )}

                                <input
                                    id="course-image"
                                    type="file"
                                    accept="image/*"
                                    hidden
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];

                                        if (file) {
                                            const reader = new FileReader();

                                            reader.onload = () => {
                                                setImage(
                                                    reader.result as string
                                                );
                                            };

                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />

                            </label>

                        </div>

                        {/* 日期 */}
                        <div className="add-course-field">

                            <label htmlFor="course-date">
                                日期
                                <span className="required-mark">*</span>
                            </label>

                            <input
                                id="course-date"
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />

                        </div>

                        {/* 時間 */}
                        <div className="add-course-field">

                            <label>
                                時間
                                <span className="required-mark">*</span>
                            </label>

                            <div className="add-course-time">

                                <TimePicker
                                    format="HH:mm"
                                    placeholder="開始時間"
                                    value={startTime}
                                    showNow={false}
                                    inputReadOnly

                                    onChange={(time) => {
                                        setStartTime(time);

                                        if (
                                            !time ||
                                            (
                                                endTime &&
                                                toMinutes(time) >=
                                                toMinutes(endTime)
                                            )
                                        ) {
                                            setEndTime(null);
                                        }
                                    }}

                                    disabledTime={() => ({
                                        disabledMinutes: (hour) =>
                                            hour === 23 ? [59] : []
                                    })}
                                />

                                <span>–</span>

                                <TimePicker
                                    format="HH:mm"
                                    placeholder="結束時間"
                                    value={endTime}
                                    disabled={!startTime}
                                    showNow={false}
                                    inputReadOnly
                                    onChange={setEndTime}

                                    disabledTime={() => ({

                                        disabledHours: () => {
                                            if (!startTime) return [];

                                            const hour = startTime.hour();
                                            const minute = startTime.minute();

                                            return Array.from(
                                                {
                                                    length:
                                                        hour +
                                                        (minute === 59 ? 1 : 0)
                                                },
                                                (_, i) => i
                                            );
                                        },

                                        disabledMinutes: (hour) => {

                                            if (
                                                !startTime ||
                                                hour !== startTime.hour()
                                            ) {
                                                return [];
                                            }

                                            return Array.from(
                                                {
                                                    length:
                                                        startTime.minute() + 1
                                                },
                                                (_, i) => i
                                            );
                                        }

                                    })}
                                />

                            </div>

                        </div>

                    </div>

                    {/* 右側欄位 */}
                    <div className="add-course-right">

                        {/* 授課教師 */}
                        <div className="add-course-field">

                            <label htmlFor="course-teacher">
                                授課教師
                                <span className="required-mark">*</span>
                            </label>

                            <input
                                id="course-teacher"
                                type="text"
                                placeholder="教師名稱"
                                value={teacher}
                                onChange={(e) => setTeacher(e.target.value)}
                                required
                            />

                        </div>

                        {/* 費用及開放人數 */}
                        <div className="add-course-row">

                            <div className="add-course-field">

                                <label htmlFor="course-price">
                                    費用（NT$）
                                    <span className="required-mark">*</span>
                                </label>

                                <input
                                    id="course-price"
                                    type="number"
                                    placeholder="1600"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    min={0}
                                    step={1}
                                    required
                                />

                            </div>

                            <div className="add-course-field">

                                <label htmlFor="course-capacity">
                                    開放人數
                                    <span className="required-mark">*</span>
                                </label>

                                <input
                                    id="course-capacity"
                                    type="number"
                                    placeholder="1"
                                    value={capacity}
                                    onChange={(e) => setCapacity(e.target.value)}
                                    min={1}
                                    step={1}
                                    required
                                />

                            </div>

                        </div>

                        {/* 課堂簡介及課後作業 */}
                        <div className="add-course-description">

                            {/* 左右切換器 */}
                            <div className="add-course-tabs">

                                {/* 滑動背景 */}
                                <div
                                    className={`add-course-tab-slider ${
                                        activeTab === "homework"
                                            ? "slide-right"
                                            : ""
                                    }`}
                                />

                                <button
                                    type="button"
                                    aria-pressed={activeTab === "description"}

                                    className={
                                        activeTab === "description"
                                            ? "active"
                                            : ""
                                    }

                                    onClick={() => setActiveTab("description")}
                                >
                                    課堂簡介
                                    <span className="required-mark">*</span>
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

                                    <span className="optional-mark">
                                        Optional
                                    </span>

                                </button>

                            </div>

                            {/* 根據頁籤切換內容 */}
                            {activeTab === "description" ? (

                                <textarea
                                    key="description"
                                    aria-label="課堂簡介"
                                    placeholder="輸入本堂課的教學內容..."
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                />

                            ) : (

                                <textarea
                                    key="homework"
                                    aria-label="課後作業"
                                    placeholder="無課後作業"
                                    value={homework}
                                    onChange={(e) =>
                                        setHomework(e.target.value)
                                    }
                                />

                            )}

                        </div>

                    </div>

                </div>

                {/* 新增課堂 */}
                <div className="add-course-actions">

                    <button
                        type="submit"
                        className="add-course-submit"
                    >
                        新增課堂
                    </button>

                </div>

            </form>

        </div>
    );
}

export default AddCourse;
