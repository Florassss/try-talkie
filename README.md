<p align="center">
  <img src="talkie-mac.png" width="80" height="80" alt="">
</p>

<h1 align="center">Talkie for Mac</h1>

<p align="center">
  <strong>Circle anything on your screen and ask about it out loud.</strong><br>
  Talkie answers by voice and points to the details. Send fixes to Claude Code or Codex.
</p>

<p align="center">
  <strong><a href="https://florassss.github.io/try-talkie/">Download for Mac</a></strong>
  · <a href="https://florassss.github.io/try-talkie/media/talkie-walkthrough.mp4">Watch demo (43s)</a>
  · <a href="https://florassss.github.io/try-talkie/#install">Setup</a>
</p>

<p align="center">Free beta · macOS 14.2+ · Apple silicon &amp; Intel</p>

[![Talkie highlights the token exchange in a code editor and diagrams the GitHub sign-in flow in a sidebar. Watch the walkthrough.](media/talkie-walkthrough-poster.jpg)](https://florassss.github.io/try-talkie/media/talkie-walkthrough.mp4)

> **For the Mac app**, get `Talkie-tester.dmg` from the [Talkie website](https://florassss.github.io/try-talkie/). GitHub’s “Latest” release may be the developer SDK. Apple hasn’t notarized this beta, so macOS may block the first launch.

## Try it on your own screen

Hold <kbd>Control</kbd> + <kbd>Option</kbd> and drag a circle around the part you mean. Ask your question, then release both keys. You can also just speak.

| Task | Try saying | What happens |
| --- | --- | --- |
| Design review | “Why does this button look disabled?” | Talkie looks at the button in context and suggests a change you can try. |
| Code walkthrough | “Walk me through how sign-in works here.” | Follow the explanation by voice and see the steps in the sidebar. |
| Background coding | “Ask Codex to line this button up with the search box.” | Talkie sends the marked area with the task. Keep working and check **Jobs** for the result. |
| Screen recording | “Record my screen.” | Draw on the recording or ask Talkie a question while you record. |
| Video editing | “Cut the last five seconds.” | Review the cut, say “Undo that cut” if needed, then say “Export this video” to save an MP4. |

**Want to review a coding task first?** Ask Talkie to draft it. You can inspect or remove the attached screenshots before sending. A direct request can start a background job immediately.

## Get started

1. **Install Talkie.** [Verify the download](https://florassss.github.io/try-talkie/#verify), open the disk image, drag Talkie into **Applications**, then launch it from there.
2. **Find the ring.** Click the small ring near the clock in your Mac’s menu bar. Talkie has no Dock icon.
3. **Choose how to get answers.** Sign in to your Claude plan through Claude Code or your ChatGPT plan through Codex, or enter an Anthropic API key. The beta is free. Your provider’s fees and usage limits apply.
4. **Follow the permission prompts.** Enable Microphone, Accessibility, Screen Recording, and Speech Recognition if requested. Reopen Talkie if macOS asks.
5. **Ask your first question.** Click **Start**, hold <kbd>Control</kbd> + <kbd>Option</kbd>, and ask “What’s on my screen?” Release the keys to hear the answer.

<details>
<summary><strong>macOS won’t open Talkie</strong></summary>

Try opening Talkie from Applications first. If macOS says it can’t verify the developer, dismiss the alert. Only if you trust the download, open **System Settings → Privacy & Security**, find Talkie under **Security**, then choose **Open Anyway**. This option may only appear for an hour after your first attempt.

**Stop if the checksum fails or macOS reports malware.** [Email support](mailto:trytalkie@gmail.com) before continuing.

</details>

<details>
<summary><strong>How do updates work?</strong></summary>

Starting with Beta 3, Talkie checks for signed updates daily and asks before installing. To check now, click the menu bar ring and choose **You → Check for updates**.

If you have Beta 1 or 2, quit Talkie and [download the current beta](https://florassss.github.io/try-talkie/) once. Drag it into Applications, choose **Replace**, then reopen Talkie. macOS may ask for permissions again.

</details>

<details>
<summary><strong>What can Talkie see and hear?</strong></summary>

Your question, screenshots, and relevant context can go to your selected AI provider. Review what’s visible on your displays before asking. Under **You**, choose whether Talkie can use your screen, recent coding sessions, code, page, or notes.

For a coding job, Talkie can send a crop of each marked area, including nearby content. Your agent may retain a copy. Hands-free replies and recording can keep the microphone active after you release the shortcut.

</details>

<details>
<summary><strong>How do I keep a question out of my recording?</strong></summary>

Pause with <kbd>Option</kbd> + <kbd>Command</kbd> + <kbd>P</kbd> before asking. While recording, Talkie’s visible marks and answers appear in the video. **Mic** includes your narration and **Mac sound** includes spoken replies. Push-to-talk still uses the microphone for questions when **Mic** is off.

</details>

## Build with TalkieDelegationKit

Bring background coding jobs to your own app or script. The open-source Swift library and `delegate` command-line tool send a brief and optional screenshots to Claude Code or Codex. You get a structured report of what changed, what the agent checked, and any decisions it needs from you.

[Developer guide](docs/delegation-kit.md) · [Swift Package Manager](docs/delegation-kit.md#swift-package-manager) · [CLI examples](docs/delegation-kit.md#command-line) · [SDK changelog](CHANGELOG.md)

The [MIT license](LICENSE) covers the SDK and CLI. The Talkie Mac app source is private.

## Feedback and support

[Report a bug](https://github.com/Florassss/try-talkie/issues/new) or email [trytalkie@gmail.com](mailto:trytalkie@gmail.com). Include your macOS version, Talkie version, and the steps that led to the problem. GitHub issues are public, so remove private details from screenshots and logs.

If Talkie helped you, star this repo or follow [@trytalkie on X](https://x.com/trytalkie) for updates.

Built on [Clicky](https://github.com/farzaa/clicky) by Farza.
