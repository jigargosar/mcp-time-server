# mcp-time-server

MCP server that provides the current time. Designed for AI assistants (like Claude Code) that have no internal clock.

## Why

AI assistants don't know what time it is. This server gives them a tool to check.

## Tool

### `current_time`

Returns current date, time, timezone, and unix timestamp. No parameters.

```json
{
  "iso": "2026-03-30T13:00:00.000Z",
  "local": "3/30/2026, 6:30:00 PM",
  "date": "3/30/2026",
  "time": "6:30:00 PM",
  "timezone": "Asia/Kolkata",
  "unix": 1774900200000
}
```

## Install

Add to your Claude Code settings (`~/.claude/settings.json`):

```json
{
  "mcpServers": {
    "time": {
      "command": "node",
      "args": ["C:/Users/jigar/projects/mcp-time-server/index.js"]
    }
  }
}
```

Or with npx (after publishing):

```json
{
  "mcpServers": {
    "time": {
      "command": "npx",
      "args": ["mcp-time-server"]
    }
  }
}
```

## License

MIT
