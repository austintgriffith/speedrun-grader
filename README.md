# speedrun-grader

Grade verified live contracts on the hardhat network.

```
git clone https://github.com/austintgriffith/speedrun-grader
cd speedrun-grader
yarn install
```

Copy `.env.example` to `.env` and put in your [Etherscan API Key](https://etherscan.io/apis).

## Test files

The test files and helper contracts for the challenges listed in `challenges.js` are committed to this repo, in `hardhat/test` and `hardhat/contracts`. A fresh clone is ready to grade, there is nothing to download.

They are the last Hardhat 2 versions from the [se-2-challenges](https://github.com/scaffold-eth/se-2-challenges) challenge branches. Those branches have since moved to Hardhat 3, and this grader still runs Hardhat 2, so their current tests can't run here.

To change a test, edit it in this repo.

### `install.js` is disabled

`node install.js` and the `/install` endpoint download the tests from the challenge branches. That would replace the working tests with Hardhat 3 ones and break grading, so both refuse to run while the grader is on Hardhat 2 (the script exits with an error, the endpoint returns `409`). They start working again once the grader runs Hardhat 3.

For local dev, you can run:

```bash
yarn server
```

now visit http://localhost:54727/

- For pretty feedback, visit: http://localhost:54727/challenge-tokenization/sepolia.etherscan.io/0xC7f0fd7ceBE69A3c4Ef28f7978bc5951064772f8
- The main API endpoint is a POST to http://localhost:54727/. E.g:

```
POST http://localhost:54727
Content-Type: application/json

{
  "challenge": "challenge-tokenization",
  "blockExplorer": "sepolia.etherscan.io",
  "address": "0xC7f0fd7ceBE69A3c4Ef28f7978bc5951064772f8"
}
```

- There's also an authenticated install endpoint ([disabled for now](#installjs-is-disabled)). E.g:

```
POST http://localhost:54727/install
Content-Type: application/json
x-api-key: YOUR_API_KEY

{
  "challengeId": "challenge-tokenization"
}
```

On a live server, you might want to run the main script `index.js` with something like `pm2`:

```bash
pm2 start index.js --name speedrun-grader
```

## PM2 Auto-Restart

When using the `/install` endpoint to update challenges, the app will automatically restart the PM2 process to ensure the new challenge files are loaded. This can be configured with environment variables:

- `ENABLE_PM2_RESTART=true` (default) - Enable automatic PM2 restart after challenge installation
- `PM2_PROCESS_NAME=index` (default) - PM2 process name to restart. Use "all" to restart all processes, or specify a specific process name
- `PM2_RESTART_DELAY=1000` (default) - Delay in milliseconds before restarting PM2 (allows response to be sent first)

---
