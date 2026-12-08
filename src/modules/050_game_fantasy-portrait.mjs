function th(e, t) {
	let n = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&#39;"
	})[e]);
	return `<svg class="consort-face fantasy-face" viewBox="${eh(e)}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="Chân dung ${n(t)}"><image href="${n(e)}" x="0" y="0" width="1024" height="1536"/></svg>`;
}
