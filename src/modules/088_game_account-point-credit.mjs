function Dy(e, t) {
	return !t || typeof t.id != "string" || !Number.isSafeInteger(t.minimumPoints) || t.minimumPoints < 0 || t.minimumPoints > 1e9 || !Number.isSafeInteger(e?.legacy?.points) || e.legacy.accountPointCredit === t.id ? !1 : (e.legacy.points = Math.max(e.legacy.points, t.minimumPoints), e.legacy.accountPointCredit = t.id, !0);
}
function Oy(e, t, n = []) {
	if (!Number.isSafeInteger(e) || !Number.isSafeInteger(t) || e > t) return !1;
	let r = e;
	for (let e of [...n].sort((e, t) => e.fromRevision - t.fromRevision)) e.fromRevision === r && e.toRevision === r + 1 && (r = e.toRevision);
	return r === t;
}
