# Hello World Forge App

This is a simple hello world Forge app for Jira.

## Prerequisites

- Node.js 20.x or 22.x (LTS)
- Forge CLI installed globally
- Atlassian API token

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Login to Forge CLI:
   ```bash
   forge login
   ```

3. Build the app:
   ```bash
   forge build
   ```

4. Deploy the app:
   ```bash
   forge deploy
   ```

5. Install the app to your development site:
   ```bash
   forge install
   ```

## Development

- Run the tunnel for local development:
  ```bash
  forge tunnel
  ```

- Lint your code:
  ```bash
  forge lint
  ```

## App Structure

- `manifest.yml` - App configuration and permissions
- `src/index.js` - Backend resolver functions
- `src/frontend/main.js` - Frontend React components
- `package.json` - Dependencies and scripts

## Next Steps

1. Set up an Atlassian developer site at https://developer.atlassian.com/
2. Install Confluence and Jira applications on your site
3. Use `forge install` to install your app to the development site
