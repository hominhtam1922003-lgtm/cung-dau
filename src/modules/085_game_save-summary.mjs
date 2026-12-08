function fy(e, t = null) {
	let n = e?.p;
	if (!n) return null;
	let r = n.outside ? "Người tự do" : n.role === "candidate" ? "Tú nữ · Chờ tuyển" : n.role === "maid" ? Ct[n.serviceRank] : n.rankTitle || St[n.rank]?.name;
	return {
		name: n.name || "",
		rank: r || "Chưa rõ chức vị",
		ageMonths: n.ageMonths || 0,
		life: e.legacy?.lives || 0,
		months: n.months || 0,
		alive: n.alive !== !1,
		savedAt: t
	};
}
