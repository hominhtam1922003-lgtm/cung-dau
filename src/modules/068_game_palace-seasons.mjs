var R_ = [
	{
		id: "spring",
		label: "Xuân"
	},
	{
		id: "summer",
		label: "Hạ"
	},
	{
		id: "autumn",
		label: "Thu"
	},
	{
		id: "winter",
		label: "Đông"
	}
];
function z_(e = 0) {
	let t = (Math.floor(Number(e) || 0) % 12 + 12) % 12;
	return R_[Math.floor(t / 3)];
}
function B_(e, t = !1) {
	if (t) return "";
	let n = z_(e).id === "summer" ? 6 : 8;
	return `<div class="palace-particles" aria-hidden="true">${Array.from({ length: n }, (e, t) => `<i style="--x:${(t * 37 + 11) % 100}%;--y:${38 + t * 17 % 40}%;--delay:${-t * 1.3}s;--duration:${10 + t % 7}s;--size:${2 + t % 3}px;--sway:${12 + t % 5 * 12}px"></i>`).join("")}</div>`;
}
