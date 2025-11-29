// src/utils/storage.ts
import type { Card } from '../types';

const STORAGE_KEY = 'memory-app-data';

/**
 * Lấy toàn bộ danh sách thẻ đang lưu
 */
export const getCards = (): Card[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

/**
 * Lưu danh sách thẻ đè lên dữ liệu cũ
 */
export const saveCards = (cards: Card[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
};

/**
 * Thêm một thẻ mới vào danh sách
 */
export const addCardToStorage = (card: Card) => {
    const cards = getCards();
    cards.push(card);
    saveCards(cards);
};

/**
 * Cập nhật thông tin một thẻ (sau khi học xong)
 */
export const updateCardInStorage = (updatedCard: Card) => {
    const cards = getCards();
    const index = cards.findIndex((c) => c.id === updatedCard.id);

    if (index !== -1) {
        cards[index] = updatedCard;
        saveCards(cards);
    }
};

/**
 * Xóa sạch dữ liệu (Dùng để reset app khi cần)
 */
export const clearStorage = () => {
    localStorage.removeItem(STORAGE_KEY);
};