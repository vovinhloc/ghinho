// src/types.ts

export interface Card {
    id: string;
    front: string; // Câu hỏi (Mặt trước)
    back: string;  // Đáp án (Mặt sau)

    // Các chỉ số cho thuật toán SM-2
    interval: number;    // Khoảng cách (ngày) đến lần ôn tiếp theo
    repetition: number;  // Số lần đã nhớ liên tiếp
    efactor: number;     // Hệ số dễ (Easiness Factor) - Mặc định 2.5

    dueDate: number;     // Timestamp ngày cần ôn (Dùng để so sánh với Date.now())
    createdAt: number;
}

// Mức độ đánh giá khi ôn tập
export type ReviewGrade = 0 | 1 | 2 | 3 | 4 | 5;
// 0: Quên hoàn toàn
// 3: Nhớ nhưng vất vả
// 5: Nhớ ngay lập tức