const examples = [
  ["Safari", "studio.shop", "Why does this look disabled?", "The gray button blends into the page. Try a charcoal fill with white text."],
  ["Code", "total.ts", "Why am I getting 107?", "Your sum starts at 10. Change the initial value to 0 and the total will be 97."],
  ["Talkie", "Video editor", "Cut the last five seconds.", "I trimmed the ending. The clip is now 37 seconds long."]
]
const choices = document.querySelectorAll(".selector button")
const scenes = document.querySelectorAll(".scene")
choices.forEach((button, index) => {
  button.addEventListener("click", () => {
    const [app, location, question, answer] = examples[index]
    choices.forEach((choice, i) => choice.setAttribute("aria-pressed", String(i === index)))
    scenes.forEach((scene, i) => scene.hidden = i !== index)
    document.querySelector("#app-name").textContent = app
    document.querySelector("#location").textContent = location
    document.querySelector(".question span").textContent = question
    document.querySelector(".answer span:last-child").textContent = answer
  })
})
const dialog = document.querySelector("dialog")
const video = dialog.querySelector("video")
document.querySelector("#watch").addEventListener("click", () => {
  dialog.showModal()
  video.play().catch(() => video.focus())
})
dialog.querySelector("button").addEventListener("click", () => dialog.close())
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close()
})
dialog.addEventListener("close", () => video.pause())
const verification = document.querySelector("#verify")
function revealVerification() {
  if (location.hash === "#verify") verification.open = true
}
revealVerification()
window.addEventListener("hashchange", revealVerification)
document.querySelector('a[href="#verify"]').addEventListener("click", () => verification.open = true)

document.querySelectorAll('a[href$=".dmg"]').forEach(link => {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    // Leave the native download alone. Keep the next steps visible in this tab.
    document.querySelector("#install-title").focus({preventScroll:true})
    document.querySelector("#install").scrollIntoView()
    window.goatcounter?.count?.({path: "download-dmg", title: "Requested Mac beta", event: true})
  })
})
