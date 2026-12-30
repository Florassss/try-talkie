# TalkieDelegationKit

[Looking for the Talkie Mac app?](https://florassss.github.io/try-talkie/) · [Back to the project](../README.md)

Run Claude Code or Codex in a project folder and get a structured report. Choose the Swift library for live progress in an app or the `delegate` CLI for JSON output in scripts. Both use your installed, signed-in `claude` or `codex` command. Provider usage limits and fees apply.

[Install](#install) · [Command line](#command-line) · [Swift Package Manager](#swift-package-manager) · [Swift example](#swift-example) · [Job behavior](#job-behavior) · [Build and test](#build-and-test)

## Install

Download the **developer SDK** for macOS 13 or later on Apple silicon or Intel. The [SDK zip](https://github.com/Florassss/try-talkie/releases/latest/download/TalkieDelegationKit.zip) and [SDK disk image](https://github.com/Florassss/try-talkie/releases/latest/download/TalkieDelegationKit.dmg) contain the same files.

- **Scripts** — run `bin/delegate` from the extracted folder or put it on your `PATH`. The examples below assume it’s on your `PATH`.
- **Xcode** — add `TalkieDelegationKit.xcframework` to your target and choose **Embed & Sign**. Your app needs permission to launch the agent executables in the project folder.
- **Swift packages** — add the [source dependency](#swift-package-manager) instead of the framework. The library uses Foundation and also builds on Linux.

The prebuilt CLI lacks a Developer ID signature. macOS may block it. You can also [build from source](#build-and-test).

## Command line

Check the installation and parse a sample report without starting an agent.

```sh
delegate version
printf 'Outcome: Updated the layout\nNeeds you: nothing\n' | delegate parse-report
```

For a real job, replace `~/code/web` with a working copy you’re comfortable letting an agent edit. Save your changes first. This example uses a marked screenshot in your current directory.

```sh
delegate run --agent codex --folder ~/code/web \
  --image marked.png --goal "Align the circled button with the search field" \
  --done-when "Both controls share a baseline on mobile and desktop" \
  --owns src/components/ --no-commit --json
```

Omit `--image` for a text-only job. Repeat it for multiple PNG or JPEG references in order, up to 20 MiB combined. Image paths resolve from the directory where you launch `delegate`, even when `--folder` points elsewhere.

**Screenshot privacy.** The kit accepts images you supply. It never captures your screen. The chosen agent receives those images and may keep them in its session. Crop out sensitive content first. The kit excludes attachments from serialized jobs and automatic reviews, and removes temporary Codex files when the run ends. Reports can still describe the images.

### Save a brief and continue a session

```sh
delegate template > brief.json
# Edit brief.json before running the job. The default agent is Claude Code.
delegate run --brief brief.json --folder ~/code/web --review --json
```

If the report asks for a decision, use the same agent, project folder, and returned session ID. You can attach new screenshots to this message too.

```sh
delegate run --agent claude --folder ~/code/web \
  --continue "$SESSION_ID" --message "Keep the v1 API" --json
```

Progress goes to standard error. With `--json`, standard output contains `job` and `outcome`. Exit codes are `0` for finished, `2` for a pending decision, `1` for failure, and `130` for stopped. Invalid input can fail before a job starts, with only a diagnostic on standard error.

### Read a result in Node.js

```js
const { execFile } = require("node:child_process");

const args = ["run", "--brief", "brief.json", "--folder", process.cwd(), "--json"];
execFile("delegate", args, (error, stdout, stderr) => {
  if (error && error.code !== 2) {
    console.error(stderr || error.message);
    process.exitCode = 1;
    return;
  }
  const { outcome } = JSON.parse(stdout);
  if (outcome.status === "needs_you") {
    console.log(outcome.sessionID, outcome.report?.needsYou);
  } else {
    console.log(outcome.report?.outcome, outcome.changedFiles);
  }
});
```

## Swift Package Manager

In `Package.swift`, add this entry to the package’s `dependencies` array.

```swift
.package(url: "https://github.com/Florassss/try-talkie.git", from: "0.2.0")
```

Add the product to your target’s `dependencies` array.

```swift
.product(name: "TalkieDelegationKit", package: "try-talkie")
```

**Migrating from the standalone repository?** Replace the previous URL and package identity with the entries above. Keep `import TalkieDelegationKit`. SDK releases use `vX.Y.Z` tags. The `app-v…` tags belong to the separate Mac beta.

## Swift example

This example streams progress, requests a read-only review after changes, and returns the final outcome. Call it from an async context with a project folder and optional screenshot data.

```swift
import Foundation
import TalkieDelegationKit

func alignButton(in folder: URL, imageData: [Data] = []) async throws -> JobOutcome? {
    let runner = JobRunner(configuration: RunnerConfiguration(
        policy: HarnessPolicy(hostDescription: "My Mac app", allowsCommits: false),
        review: .afterChanges(agent: nil)
    ))
    let job = Job(
        agent: .codex,
        brief: Brief(
            title: "Align search controls",
            intent: "Align the button with the search field.",
            doneWhen: ["Both controls share a baseline on mobile and desktop"],
            owns: ["src/components/"],
            mustNot: ["Change the search behavior"]
        ),
        folderPath: folder.path
    )
    let images = try imageData.map { try Screenshot(data: $0) }
    let handle = await runner.start(job, screenshots: images)
    for warning in handle.warnings { print(warning) }
    for await event in handle.events {
        switch event {
        case .step(let step): print(step)
        case .session(let id): print("Session", id)
        case .reviewStarted: print("Reviewing changes")
        case .finished(let outcome): return outcome
        }
    }
    return nil
}
```

For a single result, use `await runner.run(job, screenshots: images)`. Keep a reference to the runner to stop a job with `await runner.stop(handle.jobID)`. To continue a session, pass `Job.continuing(job, sessionID: id, message: answer)` to the runner. Claude Code forks the session when the installed CLI supports `--fork-session`. Codex resumes it.

## Job behavior

| Brief field | What to include |
| --- | --- |
| `title` | A short label for the task |
| `intent` | The goal |
| `doneWhen` | Conditions you can check |
| `owns` | Files or folders the agent should edit. Empty means the whole project. |
| `mustNot` | Changes to avoid |
| `context` | Background, links, or previous attempts |

The kit asks workers to return **Outcome**, **Changed**, **Checked**, **Needs you**, and **Noticed**. A pending decision produces Swift status `.needsYou` and JSON status `needs_you`. The report reflects what the agent said. Inspect `changedFiles`, `commits`, and the actual diff before accepting work. Hosts can save `Job`, `JobOutcome`, `Brief`, and `Report` using `Codable`.

Workers are asked to commit only their own changes by default. Use `--no-commit` or `HarnessPolicy(allowsCommits: false)` to omit commit instructions. The kit requests Codex’s workspace-write sandbox for workers. It can preapprove Git status, diff, add, and commit for Claude Code. Brief fields and prompt rules guide the agent. They do **not** enforce filesystem isolation.

The runner warns about overlapping writers (`.folderBusy`), more than four concurrent jobs by default (`.manyJobs`), or a missing goal or completion criteria (`.weakBrief`). These warnings do not block execution.

Optional review is off by default. With `--review` or `.afterChanges(agent: nil)`, the same agent reviews a finished job with detected file changes or commits. Choose another reviewer with `--review claude` or `--review codex`. Read its report in `outcome.review`.

## Build and test

From the repository root, run the following commands. Tests use stand-ins for the agents and need no model credentials.

```sh
swift build
swift test
```

On a Mac with Xcode, build and verify the universal framework, CLI, ZIP, and DMG.

```sh
version=$(swift run delegate version)
scripts/build-sdk.sh "$version"
scripts/verify-sdk.sh "$version"
```

### Publishing an SDK release

Update `version` in [main.swift](../Sources/delegate/main.swift) and add a matching version heading in the [changelog](../CHANGELOG.md). Once merged to `main`, the [Release workflow](../.github/workflows/release.yml) tests, packages, and publishes the SDK if that version has no release. Use **Actions → Release → Run workflow** to retry.

Mac app betas have a separate publishing process and a signed [Sparkle feed](https://florassss.github.io/try-talkie/appcast.xml).
