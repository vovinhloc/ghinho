// src/utils/sm2.ts
// QUAN TRỌNG: Thêm 'type' vào dòng import để tránh lỗi SyntaxError
import type { Card, ReviewGrade } from '../types';

/**
 * Tính toán lại thông số cho thẻ dựa trên đánh giá của người dùng
 * @param card Thẻ hiện tại
 * @param grade Điểm đánh giá (0-5)
 */
export const practice = (card: Card, grade: ReviewGrade): Card => {
    let { interval, repetition, efactor } = card;

    // Nếu điểm >= 3 (Tạm nhớ), thì cập nhật theo thuật toán
    if (grade >= 3) {
        if (repetition === 0) {
            interval = 1; // Lần đầu nhớ -> 1 ngày sau ôn lại
        } else if (repetition === 1) {
            interval = 6; // Lần 2 nhớ -> 6 ngày sau ôn lại
        } else {
            // Từ lần 3 trở đi: Interval = Interval cũ * E-Factor
            interval = Math.round(interval * efactor);
        }

        // Tăng số lần nhớ liên tiếp
        repetition += 1;
    } else {
        // Nếu điểm < 3 (Quên), reset lại từ đầu
        repetition = 0;
        interval = 1;
    }

    // Công thức tính lại độ khó (E-Factor) chuẩn của SM-2
    // E-Factor không bao giờ giảm xuống dưới 1.3
    efactor = efactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
    if (efactor < 1.3) efactor = 1.3;

    // Tính ngày cần ôn tiếp theo (dueDate)
    const nextDueDate = Date.now() + interval * 24 * 60 * 60 * 1000;

    return {
        ...card,
        interval,
        repetition,
        efactor,
        dueDate: nextDueDate,
    };
};

/**
 * Helper để tạo thẻ mới nhanh gọn
 */
export const createNewCard = (front: string, back: string): Card => {
    return {
        id: crypto.randomUUID(),
        front,
        back,
        interval: 0,
        repetition: 0,
        efactor: 2.5,
        dueDate: Date.now(),
        createdAt: Date.now(),
    };
};