export interface Course {
    id: string;

    title: string;
    image: string | null;

    teacher: string;
    date: string;
    startTime: string;
    endTime: string;

    price: number;
    capacity: number;

    description: string;
    homework: string;
}