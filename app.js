"use strict";

const digits = new Intl.NumberFormat("fa-IR");
const number = value => digits.format(value);
const get = id => document.getElementById(id);

const labels = ["بازدید نشده", "نیاز به پیگیری", "تکمیل بازدید"];
const colors = ["var(--new)", "var(--follow)", "var(--done)"];
const locations = [
    [11, 14, 18, []], [12, 33, 34, [1]], [13, 24, 57, [1, 2]], [14, 41, 78, []],
    [21, 63, 24, [1, 1]], [22, 84, 16, [2]], [23, 71, 59, []], [24, 87, 77, [1]]
].map(([id, left, top, history]) => ({ id, left, top, history, zone: left < 50 ? "west" : "east" }));
const areas = {all:"همه", west:"غرب", east:"شرق"};
let zone = "all";
let selected = locations[4];

function render() {
    const visible = locations.filter(item => zone === "all" || item.zone === zone);
    if (!visible.includes(selected)) selected = visible[0];
    for (const key of Object.keys(areas)) get(key).setAttribute("aria-pressed", key === zone);
    get("count").textContent = number(visible.filter(item => item.history.length).length) + " از " + number(visible.length) + " پلاک بازدید شده";
    document.querySelectorAll(".pin").forEach(pin => pin.remove());
    for (const item of visible) {
        const pin = document.createElement("button");
        const state = item.history.at(-1) || 0;
        pin.className = "pin";
        pin.style.left = item.left + "%";
        pin.style.top = item.top + "%";
        pin.style.setProperty("--state", colors[state]);
        pin.textContent = number(item.id);
        pin.title = "پلاک " + number(item.id) + " · " + labels[state];
        pin.setAttribute("aria-label", pin.title);
        pin.setAttribute("aria-pressed", item === selected);
        pin.onclick = () => {
            selected = item;
            render();
            get("result").focus({preventScroll:true});
            get("save").scrollIntoView({block:"nearest"});
        };
        get("map").append(pin);
    }
    get("zone").textContent = "محدودهٔ " + areas[selected.zone];
    get("building").textContent = "ساختمان شمارهٔ " + number(selected.id);
    get("visits").textContent = number(selected.history.length) + " مراجعه";
    get("result").value = "1";
    get("history").replaceChildren();
    if (!selected.history.length) get("history").textContent = "هنوز بازدیدی ثبت نشده است.";
    selected.history.forEach((state, index) => {
        const row = document.createElement("li");
        row.innerHTML = "<small>مراجعهٔ " + number(index + 1) + "</small>" + labels[state];
        get("history").prepend(row);
    });
}
for (const key of Object.keys(areas)) get(key).onclick = () => { zone = key; render(); };
get("save").onclick = () => {
    selected.history.push(Number(get("result").value));
    render();
    get("history").scrollTop = 0;
};
render();
