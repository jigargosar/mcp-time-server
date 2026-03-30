#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'

const server = new McpServer({
    name: 'mcp-time-server',
    version: '1.0.0',
})

server.tool('current_time', 'Returns the current date, time, and timezone', {}, async () => {
    const now = new Date()
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify({
                    iso: now.toISOString(),
                    local: now.toLocaleString(),
                    date: now.toLocaleDateString(),
                    time: now.toLocaleTimeString(),
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                    unix: now.getTime(),
                }),
            },
        ],
    }
})

const transport = new StdioServerTransport()
await server.connect(transport)
console.error('mcp-time-server running on stdio')
