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
// With scripts off, the guide is an ordinary section at #install.
const guide = document.querySelector("#install")
const setup = document.createElement("dialog")
setup.className = "setup-dialog"
setup.setAttribute("aria-labelledby", "install-title")
setup.append(guide)
document.body.append(setup)

const steps = guide.querySelectorAll(".steps li")
const progress = guide.querySelector("progress")
const back = guide.querySelector(".back")
const next = guide.querySelector(".next")
const dismiss = guide.querySelector(".dismiss")
const labels = ["I moved Talkie", "Talkie opened", "Done"]
let currentStep = 0
progress.max = steps.length
progress.hidden = dismiss.hidden = guide.querySelector(".setup-buttons").hidden = false

function showStep(index) {
  currentStep = index
  steps.forEach((step, i) => step.hidden = i !== index)
  progress.value = index + 1
  guide.querySelector("h2").textContent = "Set up Talkie · " + progress.value + " of " + progress.max
  next.textContent = labels[index]
  back.hidden = index === 0
  const heading = steps[index].querySelector("h3")
  heading.tabIndex = -1
  if (!setup.open) setup.showModal()
  setup.scrollTop = 0
  heading.focus({preventScroll:true})
}
dismiss.addEventListener("click", () => setup.close())
back.addEventListener("click", () => showStep(currentStep - 1))
next.addEventListener("click", () => {
  if (currentStep + 1 === steps.length) setup.close()
  else showStep(currentStep + 1)
})
setup.addEventListener("close", () => {
  if (location.hash === "#install") history.replaceState(null, "", location.pathname + location.search)
})

const verification = document.querySelector("#verify")
function openLinkedHelp() {
  if (location.hash === "#install") showStep(0)
  else if (setup.open) setup.close()
  if (location.hash === "#verify") verification.open = true
}
openLinkedHelp()
window.addEventListener("hashchange", openLinkedHelp)
guide.querySelector('a[href="#verify"]').addEventListener("click", () => {
  setup.close()
  verification.open = true
})

document.querySelectorAll('a[href$=".dmg"]').forEach(link => {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    // Leave the browser in charge of the file. Progress is user-confirmed.
    showStep(0)
    window.goatcounter?.count?.({path: "download-dmg", title: "Requested Mac beta", event: true})
  })
})
