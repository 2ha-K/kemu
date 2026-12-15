import { useState } from "react";
import "../styles/AddCourse.css";

interface AddCourseProps {
    onClose: () => void;
}

function AddCourse({ onClose }: AddCourseProps) {
    const [image, setImage] = useState<string | null>(null);

    return (
        <div className="add-course-overlay">
            <form
                className="add-course"
                onSubmit={(e) => {
                    e.preventDefault();
                    onClose();
                }}
            >
                <div className="add-course-header">
                    <h2>新增課堂</h2>

                    <button
                        type="button"
                        className="add-course-close"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <div className="add-course-top">

                    {/* 左側：課程圖片 */}
                    <div className="add-course-left">

                    <label className="add-course-image">
                        {image ? (
                            <img src={image} alt="Course" />
                        ) : (
                            <span>點擊選擇圖片</span>
                        )}

                        <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) => {
                                const file = e.target.files?.[0];

                                if (file) {
                                    const reader = new FileReader();

                                    reader.onload = () => {
                                        setImage(reader.result as string);
                                    };

                                    reader.readAsDataURL(file);
                                }
                            }}
                        />
                    </label>

                </div>

                    {/* 右側：課堂資訊 */}
                    <div className="add-course-right">

                        <label>名稱</label>
                        <input
                            type="text"
                            placeholder="課堂名稱"
                            required
                        />

                        <label>日期</label>
                        <input type="date" required />

                        <label>時間</label>
                        <div className="add-course-time">
                            <input type="time" required />
                            <span>～</span>
                            <input type="time" required />
                        </div>

                        <label>教師</label>
                        <input
                            type="text"
                            placeholder="教師名稱"
                            required
                        />

                        <label>費用（NT$）</label>
                        <input
                            type="number"
                            placeholder="1600"
                            min={0}
                            required
                        />

                        <label>開放人數</label>
                        <input
                            type="number"
                            placeholder="1"
                            min={1}
                            required
                        />

                    </div>
                </div>

                {/* 下方：課堂簡介 */}
                <div className="add-course-description">
                    <label>課堂簡介</label>

                    <textarea
                        placeholder="輸入本堂課的教學內容..."
                        rows={6}
                    />
                </div>

                {/* 底部按鈕 */}
                <div className="add-course-actions">
                    <button
                        type="button"
                        className="add-course-cancel"
                        onClick={onClose}
                    >
                        取消
                    </button>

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