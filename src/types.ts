/**
 * Notion MCP Configuration
 */
export interface NotionConfig {
    apiKey: string;
    version?: string;
}

/**
 * Create page arguments
 */
export interface CreatePageArgs {
    parent: 
        | { type: 'page_id'; page_id: string }
        | { type: 'database_id'; database_id: string };
    properties: Record<string, any>;
    children?: any[];
    icon?: 
        | { type: 'emoji'; emoji: string }
        | { type: 'external'; external: { url: string } };
    cover?: {
        type: 'external';
        external: { url: string };
    };
}

/**
 * Retrieve page arguments
 */
export interface RetrievePageArgs {
    page_id: string;
    filter_properties?: string[];
}

/**
 * Update page arguments
 */
export interface UpdatePageArgs {
    page_id: string;
    properties?: Record<string, any>;
    archived?: boolean;
    icon?: 
        | { type: 'emoji'; emoji: string }
        | { type: 'external'; external: { url: string } };
    cover?: {
        type: 'external';
        external: { url: string };
    };
}

/**
 * Retrieve page property arguments
 */
export interface RetrievePagePropertyArgs {
    page_id: string;
    property_id: string;
    page_size?: number;
    start_cursor?: string;
}

/**
 * Search pages arguments
 */
export interface SearchPagesArgs {
    query?: string;
    filter?: {
        value: 'page' | 'database';
        property: 'object';
    };
    sort?: {
        direction: 'ascending' | 'descending';
        timestamp: 'last_edited_time';
    };
    start_cursor?: string;
    page_size?: number;
}