import { useState } from "react";
import "../styles/CourseDetail.css";

interface CourseDetailProps {
    onClose: () => void;
}

function CourseDetail({ onClose }: CourseDetailProps) {
    const [activeTab, setActiveTab] = useState("content");

    return (
        <div className="course-detail-overlay">
            <div className="course-detail">

                <button
                    className="course-close"
                    onClick={onClose}
                    aria-label="關閉"
                >
                    ×
                </button>

                <div className="course-left">
                    <div className="course-image">
                        Course Image
                    </div>

                    <div className="course-tabs">
                        <button
                            onClick={() => setActiveTab("content")}
                            className={activeTab === "content" ? "active" : ""}
                        >
                            課堂內容
                        </button>

                        <button
                            onClick={() => setActiveTab("homework")}
                            className={activeTab === "homework" ? "active" : ""}
                        >
                            課後作業
                        </button>
                    </div>

                    <div className="course-tab-content">
                        {activeTab === "content" ? (
                            <div>
                                <h3>本堂課教學內容</h3>
                                <p>Python Class 與 Object</p>
                                <p>Inheritance 繼承</p>
                                <p>super() 的使用方式</p>
                            </div>
                        ) : (
                            <div>
                                <h3>本堂課作業</h3>
                                <p>完成 Animal 與 Dog 的繼承練習。</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="course-right">
                    <h2>Python 物件導向</h2>

                    <p><strong>名稱：</strong>Python 物件導向</p>
                    <p><strong>日期：</strong>2026/12/19</p>
                    <p><strong>時間：</strong>14:00 - 16:00</p>
                    <p><strong>教師：</strong>Kevin</p>
                    <p><strong>課程類型：</strong>一對一家教</p>
                    <p><strong>人數：</strong>1 人</p>
                    <p><strong>費用：</strong>NT$1,600</p>

                    <hr />

                    <h3>備註</h3>
                    <p>請攜帶筆記型電腦。</p>
                </div>

            </div>
        </div>
    );
}

export default CourseDetail;