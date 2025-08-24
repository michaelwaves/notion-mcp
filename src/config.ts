import { NotionConfig } from './types.js';

export function loadConfig(): NotionConfig & { port: number } {
    const apiKey = process.env.NOTION_API_KEY;
    
    if (!apiKey) {
        throw new Error('NOTION_API_KEY environment variable is required');
    }
    
    return {
        apiKey,
        version: process.env.NOTION_VERSION || '2022-06-28',
        port: parseInt(process.env.PORT || '3003', 10),
    };
}