// 1. Stars: tiny white dots placed at random in the upper sky
var sky = document.getElementById("sky");
for (var i = 0; i < 70; i++) {
  var dot = document.createElement("div");
  var size = 1 + Math.random() * 2;
  dot.className = "star-dot";
  dot.style.width = dot.style.height = size + "px";
  dot.style.left = Math.random() * 100 + "vw";
  dot.style.top = Math.random() * 60 + "vh";
  dot.style.animationDelay = Math.random() * 3 + "s";
  sky.appendChild(dot);
}

// 2. Tree lights: random bulbs inside each green triangle
var colors = ["#ff4d4d", "#ffd54a", "#4dd2ff", "#ff7bd5", "#9dff6b", "#ffffff"];
var bulbs = [];
document.querySelectorAll(".tier").forEach(function (tier) {
  for (var i = 0; i < 7; i++) {
    var top = 20 + Math.random() * 68;                // % down the triangle
    var reach = top / 2 - 7;                          // how far from the centre is allowed
    var left = 50 + (Math.random() * 2 - 1) * reach;  // % across the triangle
    var bulb = document.createElement("div");
    bulb.className = "bulb";
    bulb.style.top = top + "%";
    bulb.style.left = left + "%";
    bulb.style.animationDelay = Math.random() * 1.4 + "s";
    tier.appendChild(bulb);
    bulbs.push(bulb);
  }
});

function recolor() {
  bulbs.forEach(function (b) {
    b.style.setProperty("--c", colors[Math.floor(Math.random() * colors.length)]);
  });
}
recolor();

// 3. Clicking the tree picks new colours; the button switches the lights
var tree = document.getElementById("tree");
var lightsBtn = document.getElementById("lightsBtn");
tree.addEventListener("click", recolor);
lightsBtn.addEventListener("click", function () {
  tree.classList.toggle("off");
  lightsBtn.textContent = tree.classList.contains("off") ? "Lights off" : "Lights on";
});

// 4. Snow: each flake is a div; CSS animates the fall
var snow = document.getElementById("snow");
function makeFlake() {
  var f = document.createElement("div");
  var size = 2 + Math.random() * 6;
  f.className = "flake";
  f.style.width = f.style.height = size + "px";
  f.style.left = Math.random() * 100 + "vw";
  f.style.opacity = 0.4 + Math.random() * 0.6;
  f.style.setProperty("--drift", Math.random() * 120 - 60 + "px");
  f.style.animationDuration = 6 + Math.random() * 10 + "s";
  f.style.animationDelay = -Math.random() * 16 + "s";
  return f;
}
function setSnow(count) {
  while (snow.children.length < count) snow.appendChild(makeFlake());
  while (snow.children.length > count) snow.removeChild(snow.lastChild);
}
var range = document.getElementById("snowRange");
range.addEventListener("input", function () { setSnow(Number(range.value)); });
setSnow(Number(range.value));

// 5. Advent calendar: 24 surprises, one per door [emoji, message]
var surprises = [
  ["⛄", "Build a snowman, or at least draw one."],
  ["🍪", "Bake or buy your favourite Christmas cookies."],
  ["🎶", "Play a Christmas song and sing along loudly."],
  ["🕯️", "Light a candle and enjoy five quiet minutes."],
  ["❄️", "Joke: What do snowmen eat for breakfast? Snowflakes!"],
  ["✉️", "Write a kind message to someone you miss."],
  ["🍫", "Treat yourself to hot chocolate with extra marshmallows."],
  ["🎄", "Wish: may every light on your tree stay bright."],
  ["🧣", "Go for a walk in your warmest scarf."],
  ["🎁", "Wrap one gift today so it is done."],
  ["🦌", "Joke: Why did Rudolph get a bad report card? He went down in history."],
  ["📖", "Read a winter story before bed."],
  ["🍊", "Peel a mandarin and share a piece."],
  ["🔔", "Ring a little bell for good luck."],
  ["🌟", "Wish: may something small and good surprise you today."],
  ["🎬", "Pick a Christmas film and watch it tonight."],
  ["🥶", "Joke: What do you call a snowman in summer? A puddle!"],
  ["🤝", "Do one small favour for a neighbour."],
  ["🧁", "Decorate something sweet. A cupcake counts."],
  ["📸", "Take a photo of your tree with the lights on."],
  ["🌙", "Look up at the stars tonight."],
  ["🍽️", "Plan the menu for Christmas dinner."],
  ["🛷", "Joke: What do snowmen call their dance party? A snow ball!"],
  ["🎅", "Merry Christmas! Open your presents and enjoy the day."]
];

var now = new Date();
// In December, doors open up to today's date. In other months, every door is open.
var today = now.getMonth() === 11 ? now.getDate() : 24;

// Remember which doors were opened (works when the file is opened in a browser)
var opened = [];
try { opened = JSON.parse(localStorage.getItem("advent-opened")) || []; } catch (e) {}
function save() {
  try { localStorage.setItem("advent-opened", JSON.stringify(opened)); } catch (e) {}
}

var advent = document.getElementById("advent");
var doorsBox = document.getElementById("doors");
var message = document.getElementById("message");
var count = document.getElementById("count");

document.getElementById("adventNote").textContent = now.getMonth() === 11
  ? "A new door opens every day. Today is December " + today + "."
  : "It is not December yet, so every door is open for a sneak peek.";

function updateCount() {
  count.textContent = opened.length + " of 24 doors opened";
}

function clickDoor(btn, day) {
  if (day > today) {                       // future door: shake and explain
    btn.classList.add("shake");
    setTimeout(function () { btn.classList.remove("shake"); }, 400);
    message.textContent = "Door " + day + " opens on December " + day + ".";
    return;
  }
  if (!btn.classList.contains("open")) {   // first time: open it
    btn.classList.add("open");
    if (opened.indexOf(day) === -1) opened.push(day);
    save();
    recolor();                             // the tree lights change colour too
  }
  message.textContent = "Day " + day + ": " + surprises[day - 1][1];
  updateCount();
}

function makeDoor(day) {
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "door";
  btn.setAttribute("aria-label", "Door " + day);
  btn.innerHTML = '<span class="door-back">' + surprises[day - 1][0] + '</span>' +
                  '<span class="door-front">' + day + '</span>';
  if (day > today) btn.classList.add("locked");
  if (opened.indexOf(day) !== -1 && day <= today) btn.classList.add("open");
  btn.addEventListener("click", function () { clickDoor(btn, day); });
  doorsBox.appendChild(btn);
}
for (var day = 1; day <= 24; day++) makeDoor(day);
updateCount();

// Open and close the calendar
document.getElementById("adventBtn").addEventListener("click", function () {
  advent.hidden = false;
  document.getElementById("closeBtn").focus();
});
function closeAdvent() { advent.hidden = true; }
document.getElementById("closeBtn").addEventListener("click", closeAdvent);
advent.addEventListener("click", function (e) { if (e.target === advent) closeAdvent(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAdvent(); });
