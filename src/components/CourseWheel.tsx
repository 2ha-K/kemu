
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode, PointerEvent } from "react";
import { createPortal } from "react-dom";

import type { Course } from "../types/Course";
import "../styles/CourseWheel.css";

interface CourseWheelProps {
    courses: Course[];
    className?: string;
    children: ReactNode;
    onCourseClick?: (course: Course) => void;
}

interface WheelPosition {
    x: number;
    y: number;
    size: number;
}

interface PointerSession {
    x: number;
    y: number;
    startTime: number;
    moved: boolean;
}

const COLORS = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#3b82f6",
    "#6366f1",
    "#a855f7"
];

const SIZE = 400;
const CENTER = SIZE / 2;
const OUTER_RADIUS = 194;
const INNER_RADIUS = 48;

const LONG_PRESS_TIME = 300;
const DRAG_DISTANCE = 10;

function CourseWheel({
    courses,
    className = "",
    children,
    onCourseClick
}: CourseWheelProps) {

    const wheelId = useId();

    const [position, setPosition] =
        useState<WheelPosition | null>(null);

    const [activeIndex, setActiveIndex] = useState(-1);

    const session = useRef<PointerSession | null>(null);
    const positionRef = useRef<WheelPosition | null>(null);

    const total = courses.length;
    const angleStep = (Math.PI * 2) / Math.max(total, 1);

    // 計算圓上的座標
    function getPoint(radius: number, angle: number) {
        return {
            x: CENTER + radius * Math.cos(angle),
            y: CENTER + radius * Math.sin(angle)
        };
    }

    // 建立 SVG 扇形
    function getSectorPath(index: number) {

        // 一堂課：繪製完整的環形
        if (total === 1) {
            return `
                M ${CENTER} ${CENTER - OUTER_RADIUS}

                A ${OUTER_RADIUS} ${OUTER_RADIUS}
                0 1 1
                ${CENTER} ${CENTER + OUTER_RADIUS}

                A ${OUTER_RADIUS} ${OUTER_RADIUS}
                0 1 1
                ${CENTER} ${CENTER - OUTER_RADIUS}

                Z

                M ${CENTER} ${CENTER - INNER_RADIUS}

                A ${INNER_RADIUS} ${INNER_RADIUS}
                0 1 0
                ${CENTER} ${CENTER + INNER_RADIUS}

                A ${INNER_RADIUS} ${INNER_RADIUS}
                0 1 0
                ${CENTER} ${CENTER - INNER_RADIUS}

                Z
            `;
        }

        // 多堂課：維持原本的扇形
        const start = -Math.PI / 2 + index * angleStep;
        const end = start + angleStep;

        const outerStart = getPoint(OUTER_RADIUS, start);
        const outerEnd = getPoint(OUTER_RADIUS, end);

        const innerStart = getPoint(INNER_RADIUS, start);
        const innerEnd = getPoint(INNER_RADIUS, end);

        const largeArc = angleStep > Math.PI ? 1 : 0;

        return `
            M ${outerStart.x} ${outerStart.y}

            A ${OUTER_RADIUS} ${OUTER_RADIUS}
            0 ${largeArc} 1
            ${outerEnd.x} ${outerEnd.y}

            L ${innerEnd.x} ${innerEnd.y}

            A ${INNER_RADIUS} ${INNER_RADIUS}
            0 ${largeArc} 0
            ${innerStart.x} ${innerStart.y}

            Z
        `;
    }

    // 判斷某個座標屬於哪個扇形
    function getSectorIndex(x: number, y: number) {

        const dx = x - CENTER;
        const dy = y - CENTER;

        const distance = Math.hypot(dx, dy);

        if (
            distance < INNER_RADIUS ||
            distance > OUTER_RADIUS
        ) {
            return -1;
        }

        const angle =
            (
                Math.atan2(dy, dx) +
                Math.PI / 2 +
                Math.PI * 2
            ) % (Math.PI * 2);

        return Math.min(
            total - 1,
            Math.floor(angle / angleStep)
        );
    }

    // 計算文字可使用的矩形範圍
    // 確保文字位於扇形內部
    function getTextBox(index: number) {

        const middleAngle =
            total === 1
                ? -Math.PI / 2
                : -Math.PI / 2 + (index + 0.5) * angleStep;

        let bestBox = {
            x: CENTER,
            y: CENTER,
            width: 0,
            height: 0
        };

        let bestArea = 0;

        // 嘗試不同半徑及文字區域大小
        for (let radius = 100; radius <= 150; radius += 10) {

            const point = getPoint(radius, middleAngle);

            for (let width = 24; width <= 220; width += 4) {

                for (let height = 20; height <= 100; height += 4) {

                    const x = point.x - width / 2;
                    const y = point.y - height / 2;

                    const area = width * height;

                    if (area <= bestArea) {
                        continue;
                    }

                    // 檢查矩形四角與邊緣
                    const testPoints = [
                        [x - 4, y - 4],
                        [x + width + 4, y - 4],
                        [x - 4, y + height + 4],
                        [x + width + 4, y + height + 4],
                        [point.x, y - 4],
                        [point.x, y + height + 4],
                        [x - 4, point.y],
                        [x + width + 4, point.y],
                        [point.x, point.y]
                    ];

                    const fits = testPoints.every(
                        ([px, py]) =>
                            getSectorIndex(px, py) === index
                    );

                    if (fits) {

                        bestArea = area;

                        bestBox = {
                            x,
                            y,
                            width,
                            height
                        };
                    }
                }
            }
        }

        return bestBox;
    }

    // 每次開啟時，限制圓形不能超出螢幕
    function openWheel(rect: DOMRect) {

        const size = Math.max(
            1,
            Math.min(
                400,
                window.innerWidth - 20,
                window.innerHeight - 20
            )
        );

        const radius = size / 2;

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const x = Math.max(
            radius + 10,
            Math.min(
                centerX,
                window.innerWidth - radius - 10
            )
        );

        const y = Math.max(
            radius + 10,
            Math.min(
                centerY,
                window.innerHeight - radius - 10
            )
        );

        const nextPosition = {
            x,
            y,
            size
        };

        positionRef.current = nextPosition;
        setPosition(nextPosition);
        setActiveIndex(-1);
    }

    // 關閉選單
    function closeWheel() {

        setPosition(null);
        setActiveIndex(-1);

        positionRef.current = null;
        session.current = null;
    }

    // 選取課程
    function selectCourse(index: number) {

        const course = courses[index];

        closeWheel();

        if (course) {
            onCourseClick?.(course);
        }
    }

    // 將螢幕座標轉成 SVG 座標
    function getPointerIndex(clientX: number, clientY: number) {

        const current = positionRef.current;

        if (!current) {
            return -1;
        }

        const scale = SIZE / current.size;

        const x =
            CENTER + (clientX - current.x) * scale;

        const y =
            CENTER + (clientY - current.y) * scale;

        return getSectorIndex(x, y);
    }

    // 開始點擊或長按
    function handlePointerDown(
        event: PointerEvent<HTMLButtonElement>
    ) {

        if (!event.isPrimary || event.button !== 0) {
            return;
        }

        event.preventDefault();

        session.current = {
            x: event.clientX,
            y: event.clientY,
            startTime: performance.now(),
            moved: false
        };

        openWheel(
            event.currentTarget.getBoundingClientRect()
        );

        event.currentTarget.setPointerCapture(
            event.pointerId
        );
    }

    // 按住並拖曳
    function handlePointerMove(
        event: PointerEvent<HTMLButtonElement>
    ) {

        const currentSession = session.current;

        if (!currentSession) {
            return;
        }

        const distance = Math.hypot(
            event.clientX - currentSession.x,
            event.clientY - currentSession.y
        );

        if (distance > DRAG_DISTANCE) {
            currentSession.moved = true;
        }

        if (currentSession.moved) {
            setActiveIndex(
                getPointerIndex(
                    event.clientX,
                    event.clientY
                )
            );
        }
    }

    // 放開滑鼠或手指
    function handlePointerUp(
        event: PointerEvent<HTMLButtonElement>
    ) {

        const currentSession = session.current;

        if (!currentSession) {
            return;
        }

        const duration =
            performance.now() - currentSession.startTime;

        const distance = Math.hypot(
            event.clientX - currentSession.x,
            event.clientY - currentSession.y
        );

        const moved =
            currentSession.moved ||
            distance > DRAG_DISTANCE;

        session.current = null;

        if (
            event.currentTarget.hasPointerCapture(
                event.pointerId
            )
        ) {
            event.currentTarget.releasePointerCapture(
                event.pointerId
            );
        }

        // 普通點擊：保留環形選單
        if (!moved && duration < LONG_PRESS_TIME) {
            return;
        }

        // 長按但沒有拖曳：取消
        if (!moved) {
            closeWheel();
            return;
        }

        // 拖曳到扇形後放開
        const index = getPointerIndex(
            event.clientX,
            event.clientY
        );

        if (index >= 0) {
            selectCourse(index);
        } else {
            closeWheel();
        }
    }

    // Esc、視窗尺寸改變時關閉選單
    useEffect(() => {

        if (!position) {
            return;
        }

        function handleKeyDown(event: KeyboardEvent) {

            if (event.key === "Escape") {
                setPosition(null);
                setActiveIndex(-1);

                session.current = null;
                positionRef.current = null;
            }
        }

        function handleResize() {
            setPosition(null);
            setActiveIndex(-1);

            session.current = null;
            positionRef.current = null;
        }

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener(
                "keydown",
                handleKeyDown
            );

            window.removeEventListener(
                "resize",
                handleResize
            );
        };

    }, [position]);

    return (
        <>
            {/* 原本的日期格子 */}
            <button
                type="button"
                className={`${className} course-wheel-trigger`}
                aria-haspopup="dialog"
                aria-expanded={position !== null}

                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}

                onPointerCancel={closeWheel}

                onContextMenu={(event) =>
                    event.preventDefault()
                }

                onClick={(event) => {

                    // 支援鍵盤 Enter 或 Space
                    if (event.detail === 0) {
                        openWheel(
                            event.currentTarget
                                .getBoundingClientRect()
                        );
                    }
                }}
            >
                {children}
            </button>

            {/* 環形選單 */}
            {position && createPortal(

                <div
                    className="course-wheel-overlay"
                    onClick={closeWheel}
                >

                    <div
                        className="course-wheel-popup"
                        role="dialog"
                        aria-label="選擇課程"

                        style={{
                            left: position.x,
                            top: position.y,
                            width: position.size,
                            height: position.size
                        }}

                        onClick={(event) =>
                            event.stopPropagation()
                        }
                    >

                        <svg
                            className="course-wheel-svg"
                            viewBox={`0 0 ${SIZE} ${SIZE}`}

                            onPointerLeave={() => {
                                if (!session.current) {
                                    setActiveIndex(-1);
                                }
                            }}
                        >

                            {/* 定義每個扇形的文字邊界 */}
                            <defs>

                                {courses.map((course, index) => (
                                    <clipPath
                                        key={course.id}
                                        id={`${wheelId}-sector-${index}`}
                                    >
                                        <path
                                            d={getSectorPath(index)}
                                        />
                                    </clipPath>
                                ))}

                            </defs>

                            {/* 環形課程 */}
                            {courses.map((course, index) => {

                                const box = getTextBox(index);

                                const color =
                                    COLORS[index % COLORS.length];

                                const fontSize = Math.max(
                                    9,
                                    Math.min(
                                        14,
                                        box.width / 5
                                    )
                                );

                                return (
                                    <g
                                        key={course.id}

                                        role="button"
                                        tabIndex={0}

                                        aria-label={
                                            `${course.title} ${course.date} ${course.startTime}`
                                        }

                                        className={`course-wheel-sector ${
                                            activeIndex === index
                                                ? "active"
                                                : ""
                                        }`}

                                        onPointerEnter={() =>
                                            setActiveIndex(index)
                                        }

                                        onFocus={() =>
                                            setActiveIndex(index)
                                        }

                                        onClick={() =>
                                            selectCourse(index)
                                        }

                                        onKeyDown={(event) => {

                                            if (
                                                event.key === "Enter" ||
                                                event.key === " "
                                            ) {
                                                event.preventDefault();
                                                selectCourse(index);
                                            }
                                        }}
                                    >

                                        {/* 扇形背景 */}
                                        <path
                                            className="course-wheel-shape"
                                            d={getSectorPath(index)}
                                            fill={color}
                                        />

                                        {/* 課程文字 */}
                                        <g
                                            clipPath={`url(#${wheelId}-sector-${index})`}
                                            pointerEvents="none"
                                        >

                                            <foreignObject
                                                x={box.x}
                                                y={box.y}
                                                width={box.width}
                                                height={box.height}
                                            >

                                                <div
                                                    className="course-wheel-text"

                                                    style={{
                                                        fontSize
                                                    }}
                                                >

                                                    {/* 課程名稱 */}
                                                    <div className="course-wheel-title">
                                                        {course.title}
                                                    </div>

                                                    {/* 日期及開始時間 */}
                                                    <div className="course-wheel-time">

                                                        <span>
                                                            {course.date
                                                                .slice(5)
                                                                .replace("-", "/")}
                                                        </span>

                                                        <span>
                                                            {course.startTime}
                                                        </span>

                                                    </div>

                                                </div>

                                            </foreignObject>

                                        </g>

                                    </g>
                                );
                            })}

                            {/* 中央取消按鈕 */}
                            <g
                                className="course-wheel-center"

                                role="button"
                                tabIndex={0}
                                aria-label="取消"

                                onPointerEnter={() =>
                                    setActiveIndex(-1)
                                }

                                onClick={closeWheel}

                                onKeyDown={(event) => {

                                    if (
                                        event.key === "Enter" ||
                                        event.key === " "
                                    ) {
                                        event.preventDefault();
                                        closeWheel();
                                    }
                                }}
                            >

                                <circle
                                    cx={CENTER}
                                    cy={CENTER}
                                    r={INNER_RADIUS - 2}
                                />

                                <text
                                    x={CENTER}
                                    y={CENTER - 4}
                                    className="course-wheel-close-icon"
                                >
                                    ×
                                </text>

                                <text
                                    x={CENTER}
                                    y={CENTER + 17}
                                    className="course-wheel-close-label"
                                >
                                    取消
                                </text>

                            </g>

                        </svg>

                    </div>

                </div>,

                document.body

            )}
        </>
    );
}

export default CourseWheel;
