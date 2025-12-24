import { knowledgeBase } from "./knowledge-base";

// Simple keyword-based / semantic similarity search (Mocking VectorDB)
export function findRelevantContent(query: string): string {
    const lowercaseQuery = query.toLowerCase();

    // Scoring fragments based on keyword matches
    const scores = knowledgeBase.map(item => {
        let score = 0;
        const words = item.content.toLowerCase().split(/\s+/);
        words.forEach(word => {
            if (word.length > 3 && lowercaseQuery.includes(word)) {
                score += 1;
            }
        });
        return { ...item, score };
    });

    // Filter and sort by score
    const results = scores
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score);

    // Return the best context or a default if none found
    if (results.length > 0) {
        return results.slice(0, 2).map(r => r.content).join("\n");
    }

    return "Le Riad Felloussia est un lieu d'exception à Meknès offrant des suites impériales et une immersion dans la culture marocaine.";
}
