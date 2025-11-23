/**
 * Calculates the score (Attack Power) based on price change.
 * Rule: 1% increase = 1 point.
 * 
 * @param {number} startPrice - The price when the game started.
 * @param {number} currentPrice - The current real-time price.
 * @param {number} multiplier - Optional multiplier to make the score more exciting (default 1).
 * @returns {number} - The calculated score.
 */
export const calculateScore = (startPrice, currentPrice, multiplier = 1) => {
    if (!startPrice || !currentPrice) return 0;

    const percentageChange = ((currentPrice - startPrice) / startPrice) * 100;
    // 1% = 1 point.
    // If percentageChange is 1, score is 1.
    // If percentageChange is -1, score is -1 (or 0? User said "涨多少%就+多少攻擊力", implies positive. But if it drops? Maybe negative attack or 0. I'll keep it signed for now).

    return percentageChange * multiplier;
};

export const formatScore = (score) => {
    return score.toFixed(4); // Show 4 decimals because changes are small
};
