export const CATS = { Health: '体', Learning: '学', Creativity: '艺', Relationships: '缘', Wealth: '财', Mindfulness: '心' }
const EXAMPLES = { 1: 'Health', 2: 'Learning', 3: 'Creativity' }
export const catOf = r => r.cat || EXAMPLES[r.id] || 'Mindfulness'
