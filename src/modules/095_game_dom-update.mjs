function tb(e, t) {
	if (e.nodeType !== t.nodeType || e.nodeName !== t.nodeName) {
		e.replaceWith(t);
		return;
	}
	if (e.nodeType === 3) {
		e.nodeValue !== t.nodeValue && (e.nodeValue = t.nodeValue);
		return;
	}
	if (e.nodeType !== 1 || e.hasAttribute("data-camtu-preserve") || e.hasAttribute("data-look") && e.getAttribute("data-look") === t.getAttribute("data-look") || e.hasAttribute("data-portrait-key") && e.getAttribute("data-portrait-key") === t.getAttribute("data-portrait-key") || e.isEqualNode(t)) return;
	for (let n of [...e.attributes]) t.hasAttribute(n.name) || e.removeAttribute(n.name);
	for (let n of [...t.attributes]) e.getAttribute(n.name) !== n.value && e.setAttribute(n.name, n.value);
	let n = [...e.childNodes].filter((x) => !(x.nodeType === 1 && x.hasAttribute("data-camtu-ui"))), r = [...t.childNodes];
	for (let t = 0; t < Math.max(n.length, r.length); t++) r[t] ? n[t] ? tb(n[t], r[t]) : e.append(r[t]) : n[t].remove();
}
function nb(e, t) {
	let n = document.createElement("template");
	n.innerHTML = t;
	let r = e.cloneNode(!1);
	r.append(n.content), tb(e, r);
}
