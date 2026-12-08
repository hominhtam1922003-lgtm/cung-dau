var gm = {
	eyes: {
		8: {
			src: "assets/v62/features/eyes-8.webp",
			w: 768,
			h: 341,
			corners: [
				130,
				314,
				453,
				635,
				227
			]
		},
		9: {
			src: "assets/v62/features/eyes-9.webp",
			w: 768,
			h: 256,
			corners: [
				165,
				325,
				444,
				606,
				185
			]
		},
		10: {
			src: "assets/v62/features/eyes-10.webp",
			w: 768,
			h: 384,
			corners: [
				137,
				317,
				449,
				628,
				252
			]
		},
		11: {
			src: "assets/v62/features/eyes-11.webp",
			w: 768,
			h: 384,
			corners: [
				151,
				323,
				446,
				616,
				253
			]
		},
		12: {
			src: "assets/v62/features/eyes-12.webp",
			w: 768,
			h: 384,
			corners: [
				149,
				321,
				447,
				623,
				253
			]
		}
	},
	nose: {
		6: {
			src: "assets/v62/features/nose-6.webp",
			w: 209,
			h: 384
		},
		7: {
			src: "assets/v62/features/nose-7.webp",
			w: 177,
			h: 384
		},
		8: {
			src: "assets/v62/features/nose-8.webp",
			w: 172,
			h: 384
		},
		9: {
			src: "assets/v62/features/nose-9.webp",
			w: 220,
			h: 384
		},
		10: {
			src: "assets/v62/features/nose-10.webp",
			w: 196,
			h: 384
		}
	},
	mouth: {
		6: {
			src: "assets/v62/features/mouth-6.webp",
			w: 384,
			h: 162
		},
		7: {
			src: "assets/v62/features/mouth-7.webp",
			w: 384,
			h: 220
		},
		8: {
			src: "assets/v62/features/mouth-8.webp",
			w: 384,
			h: 170
		},
		9: {
			src: "assets/v62/features/mouth-9.webp",
			w: 384,
			h: 173
		},
		10: {
			src: "assets/v62/features/mouth-10.webp",
			w: 384,
			h: 164
		}
	},
	huadian: {
		5: {
			src: "assets/v62/features/huadian-5.webp",
			w: 384,
			h: 351
		},
		6: {
			src: "assets/v62/features/huadian-6.webp",
			w: 364,
			h: 384
		},
		7: {
			src: "assets/v62/features/huadian-7.webp",
			w: 384,
			h: 311
		},
		8: {
			src: "assets/v62/features/huadian-8.webp",
			w: 384,
			h: 308
		},
		9: {
			src: "assets/v62/features/huadian-9.webp",
			w: 286,
			h: 384
		}
	}
}, _m = {
	...Ip,
	...im,
	...um,
	...tm,
	...om,
	...cm,
	"robe-56": {
		necklineY: 208,
		openNeck: !0
	},
	"robe-70": {
		necklineY: 208,
		openNeck: !0
	}
}, vm = {
	...Hp,
	...rm,
	...dm,
	...em,
	"hair-70": {
		kind: "crown",
		width: 158,
		y: 28,
		headRigScale: !0
	}
}, ym = {
	full: "-120 -20 560 740",
	ensemble: "20 -20 280 740",
	waist: "45 -20 230 400",
	head: "78 -20 164 244",
	avatar: "100 45 120 120",
	portrait: "100 37 120 132",
	headLift: -6,
	faceTop: 61,
	garmentTop: 166,
	garmentHeight: 528,
	eyesY: 105.5,
	noseY: 127,
	mouthY: 138.5
};
function bm(e, t, n, r, i, a, o) {
	let s = mm[e].tiles[t];
	return `<svg x="${r}" y="${i}" width="${a}" height="${o}" viewBox="${n.join(" ")}" preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href="${s.src}" x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}"/></svg>`;
}
function xm(e, t, n, r, i, a) {
	let o = mm[e]?.rects[t];
	return o ? bm(e, t, o, n, r, i, a) : "";
}
function Sm(e, t, n, r, i) {
	let a = mm[e].rects[t];
	return xm(e, t, n - i / 2, r, i, i * a[3] / a[2]);
}
function Cm(e) {
	if (e.id < 32) return Mp(e);
	let t = e.isNew ? "vip-warm-skin-" + ++Lm : null, n = e.id === 58;
	return `${t ? `<defs><filter id="${t}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="${n ? ".985" : "1"}" intercept="${n ? "0" : ".014"}"/><feFuncG type="linear" slope="${n ? ".985" : "1"}" intercept="${n ? ".004" : ".003"}"/><feFuncB type="linear" slope="${n ? "1" : ".975"}" intercept="${n ? ".05" : "-.005"}"/><feFuncA type="identity"/></feComponentTransfer></filter></defs>` : ""}<image data-layer="vip-face" data-vip-face="${e.id}"${t ? ` filter="url(#${t})"` : ""} href="${e.src}" x="102" y="60" width="116" height="${116 * e.h / e.w}" preserveAspectRatio="xMidYMid meet"/>`;
}
function wm(e, t = !1, n = null) {
	let r = mm["skin-v4"], i = r.rects[e], a = r.anchors[e], o = r.scale, s = Tr(n), c = s ? Cm(s) : xm("skin-v4", e, 160 + Jp(e) + (i[0] - a[0]) * o, ym.faceTop + (i[1] - a[1]) * o, i[2] * o, i[3] * o);
	if (!t) return c;
	let l = "robe-body-" + ++Lm;
	return `<defs><clipPath id="${l}"><path d="${t.bodyOutline || (t.openNeck ? "M-500 -500H820V156H212V226H108V156H-500Z" : "M-500 -500H820V156H182C182 174 190 184 196 190V226H124V190C130 184 138 174 138 156H-500Z")}"/></clipPath></defs><g data-layer="fitted-neck" clip-path="url(#${l})">${c}</g>`;
}
function Tm(e) {
	return `<g data-layer="ornament-symmetry">${e}<g transform="translate(320 0) scale(-1 1)">${e}</g></g>`;
}
function Em(e, t, n, r, i) {
	return Tm(Sm(e, t, n, r, i));
}
function Dm(e, t, n, r, i = 160, a = 1) {
	return `<g data-layer="ornament-central"${a === 1 ? "" : ` transform="translate(${i} 0) scale(${a} 1) translate(${-i} 0)"`}>${Sm(e, t, i, n, r)}</g>`;
}
function Om(e) {
	return e.pactGiftPet || e.miaoArt ? {
		file: e.id,
		index: 0
	} : e.serviceGrant === void 0 ? e.index >= 71 ? {
		file: "robe-v55-" + e.index,
		index: 0
	} : e.index === 70 ? {
		file: "robe-empress",
		index: 0
	} : e.index >= 50 ? {
		file: "robe-v30-" + e.index,
		index: 0
	} : Tn[e.id] || {
		file: "tang-robes-" + Math.floor(e.index / 10),
		index: e.index % 10
	} : {
		file: "robe-v68-" + e.index,
		index: 0
	};
}
function km(e) {
	return e.pactGiftPet ? {
		file: e.id,
		index: 0,
		kind: "crown"
	} : e.miaoArt ? {
		file: e.id,
		index: 0,
		kind: "miao-central"
	} : e.index >= 71 ? {
		file: "hair-v55-" + e.index,
		index: 0,
		kind: vm[e.id].kind
	} : e.index === 70 ? {
		file: "hair-empress",
		index: 0,
		kind: "crown"
	} : e.index >= 50 ? {
		file: "hair-v30-" + e.index,
		index: 0,
		kind: fm[e.id] || "flower-crown"
	} : En[e.id] || {
		file: "paired-jewels-" + Math.floor(e.index / 10),
		index: e.index % 10,
		kind: "small-pair"
	};
}
var Am = {
	crown: {
		width: 128,
		y: 10
	},
	"flower-crown": {
		width: 120,
		y: 30
	},
	"forehead-chain": {
		width: 68,
		y: 65
	},
	"tassel-tiara": {
		width: 118,
		y: 35
	},
	"large-pair": {
		width: 41,
		dx: -2,
		dy: 0
	},
	"tassel-pair": {
		width: 29,
		dx: -1,
		dy: 1
	},
	"small-pair": {
		width: 29,
		dx: 0,
		dy: 3
	}
};
function jm(e, t = 0) {
	let n = km(e), r = vm[e.id] || Am[n.kind], i = ni(t);
	if (e.miaoArt) return {
		width: r.width,
		y: r.y,
		anchorX: r.anchorX
	};
	let a = r.headRigScale ? 1 : i.fit || 1, o = r.hairstyles?.[i.id] || {};
	return n.kind.endsWith("pair") ? {
		width: r.width * a,
		cx: 160 + (i.pairX + r.dx - 160) * a,
		y: 87 + (i.jewelY + r.dy - 87) * a
	} : {
		width: r.width * a * (o.scale || 1),
		y: 87 + (r.y - 87) * a + (o.dy || 0),
		cx: 160 + (o.dx || 0),
		scaleX: r.scaleX ?? 1
	};
}
function Mm(e, t = !1, n = 0) {
	let r = km(e), i = mm[r.file]?.rects[r.index];
	if (!i) return "";
	let a = r.kind.endsWith("pair"), o = jm(e, n);
	if (t) {
		let e = a ? Math.min(112, 145 * i[2] / i[3]) : Math.min(280, 150 * i[2] / i[3]), t = (166 - e * i[3] / i[2]) / 2;
		return a ? Em(r.file, r.index, 79, t, e) : Dm(r.file, r.index, t, e, 160, o.scaleX);
	}
	return e.miaoArt ? `<g data-layer="miao-headwear">${xm(r.file, r.index, 160 - (o.anchorX ?? i[2] / 2) * o.width / i[2], o.y, o.width, o.width * i[3] / i[2])}</g>` : a ? Em(r.file, r.index, o.cx, o.y, o.width) : Dm(r.file, r.index, o.y, o.width, o.cx, o.scaleX);
}
function Nm(e) {
	let t = mm[e.file];
	if (!t) return "";
	let n = [...t.rects[0]], r = t.anchors[0], i = t.scale * (e.fit || 1);
	return bm(e.file, 0, n, 160 + (n[0] - (si[e.id] ?? r[0])) * i, 87 + (n[1] - r[1]) * i, n[2] * i, n[3] * i);
}
function Pm(e) {
	if (e.file) return Nm(e);
	let t = mm.hair.rects[3 + e.id], n = .31;
	return xm("hair", 3 + e.id, 160 + (t[0] - (si[e.id] ?? 256 + e.id * 512)) * n, 87 + (t[1] - 700) * n, t[2] * n, t[3] * n);
}
function Fm(e, t = !1) {
	return `<span class="wearable-badges ${t ? "is-compact" : ""}"><span class="wearable-luxury" aria-label="Xa xỉ ${e.luxury} trên 100"><small>Xa xỉ</small><b>${e.luxury}</b></span><span class="wearable-colors" aria-label="Hai màu chính">${(e.colors || []).map((e) => {
		let n = on.find((t) => t.id === e);
		return `<span class="wearable-color" aria-label="${n.name}" title="${n.name}"><i style="--swatch:${n.swatch}" aria-hidden="true"></i>${t ? "" : n.name}</span>`;
	}).join("")}</span></span>`;
}
function Im(e, t = "", { showDetails: n = !1 } = {}) {
	if (typeof e == "string" && (e = M(e)), !e) return "";
	if (e.type === "pet") return `<img class="item-art pet-art ${t}" src="${e.asset}" alt="${e.name}" loading="lazy" width="320" height="320">`;
	let r = (t) => n ? `<span class="wearable-art">${t}${Fm(e, !0)}</span>` : t;
	if (e.type === "hair") return r(`<svg class="item-art ${t}" viewBox="0 0 320 166" aria-hidden="true">${Mm(e, !0)}</svg>`);
	let i = Om(e), a = mm[i.file]?.rects[i.index];
	return a ? r(`<svg class="item-art ${t}" viewBox="0 0 ${a[2]} ${a[3]}" aria-hidden="true">${kp(e, xm(i.file, i.index, 0, 0, a[2], a[3]))}</svg>`) : "";
}
var Lm = 0;
function Rm(e) {
	let t = [
		141,
		140.8,
		141.2
	][e], n = "blush-" + ++Lm, r = n + "-skin";
	return `<g data-layer="basic-blush" style="isolation:isolate" pointer-events="none"><defs><radialGradient id="${n}"><stop offset="0" stop-color="#df7d90" stop-opacity=".30"/><stop offset=".35" stop-color="#df7d90" stop-opacity=".26"/><stop offset=".65" stop-color="#df7d90" stop-opacity=".13"/><stop offset=".85" stop-color="#df7d90" stop-opacity=".035"/><stop offset="1" stop-color="#df7d90" stop-opacity="0"/></radialGradient><clipPath id="${r}"><path d="M130 116Q126 135 140 149Q151 158 160 158Q169 158 180 149Q194 135 190 116Z"/></clipPath></defs><g clip-path="url(#${r})">${[t, 320 - t].map((e) => `<circle cx="${e}" cy="130" r="15" fill="url(#${n})"/>`).join("")}</g></g>`;
}
function zm(e) {
	if (!Number.isInteger(e) || e < 0 || e >= Zr.length) return "";
	let t = gm.huadian[e], n = 5.8, r = t ? `<image href="${t.src}" x="${160 - n / 2}" y="103" width="${n}" height="${n * t.h / t.w}" preserveAspectRatio="xMidYMid meet"/>` : Sm("huadian-v8", e, 160, 103, n);
	return `<g data-layer="huadian" aria-label="${Zr[e]}">${r}</g>`;
}
function V(e, t = "full", n = "") {
	let r = (e) => ((Number(e) || 0) % 3 + 3) % 3, i = M(e.robe) || M("robe-0"), a = M(e.ornament), o = ni(e.front), s = Om(i), c = mm[s.file];
	if (!c) return "";
	let l = c.rects[s.index], u = c.anchors[s.index], d = _m[i.id]?.necklineY ?? ym.garmentTop, f = (ym.garmentTop + ym.garmentHeight - d) / (l[1] + l[3] - u[1]), p = 160 + (l[0] - u[0]) * f, m = d + (l[1] - u[1]) * f, h = Math.min(20, p - 12), g = Math.max(300, p + l[2] * f + 12), _ = t === "fitting" ? `${h} -20 ${g - h} 740` : ym[[
		"head",
		"avatar",
		"portrait",
		"waist",
		"ensemble"
	].includes(t) ? t : "full"];
	if (o.file && !vm[a?.id]?.cap && ![
		"avatar",
		"portrait",
		"ensemble"
	].includes(t)) {
		let e = mm[o.file], t = e.scale * (o.fit || 1), n = 87 + (e.rects[0][1] - e.anchors[0][1]) * t + ym.headLift - 5, r = _.split(" ").map(Number);
		n < r[1] && (r[3] += r[1] - Math.floor(n), r[1] = Math.floor(n));
		let i = 160 + (e.rects[0][0] - (si[o.id] ?? e.anchors[0][0])) * t - 5, a = i + e.rects[0][2] * t + 10;
		if (i < r[0] || a > r[0] + r[2]) {
			let e = Math.ceil(Math.max(160 - i, a - 160, r[2] / 2));
			r[0] = 160 - e, r[2] = e * 2;
		}
		_ = r.join(" ");
	}
	let v = Pm(o), y = a?.miaoArt && em[a.id]?.hairDome;
	if (y) {
		let e = "miao-openwork-" + ++Lm, { left: t, right: n, top: r, base: i } = y;
		v = `<defs><clipPath id="${e}"><path d="M-200 ${i}H${t}C${t} ${r + 15} ${t + 20} ${r} 160 ${r}C${n - 20} ${r} ${n} ${r + 15} ${n} ${i}H520V800H-200Z"/></clipPath></defs><g data-layer="hair-under-openwork" clip-path="url(#${e})">${v}</g>`;
	}
	if (vm[a?.id]?.cap) {
		let e = "miao-cap-" + ++Lm;
		v = `<defs><clipPath id="${e}"><rect x="-200" y="${vm[a.id].hairCutY ?? 66}" width="720" height="700"/></clipPath></defs><g data-layer="hair-under-cap" clip-path="url(#${e})">${v}</g>`;
	}
	if ((a?.miaoArt || a?.pactGiftPet) && ![
		"avatar",
		"portrait",
		"ensemble"
	].includes(t)) {
		let e = vm[a.id], t = _.split(" ").map(Number), n = e.y + ym.headLift - 5;
		n < t[1] && (t[3] += t[1] - n, t[1] = n);
		let r = Math.max(t[2] / 2, e.width / 2 + 8);
		t[0] = 160 - r, t[2] = r * 2, _ = t.join(" ");
	}
	let b = Rp(i, kp(i, xm(s.file, s.index, p, m, l[2] * f, l[3] * f), p, m, f), p, m, f);
	return `<svg class="character ${n}" data-look="${encodeURIComponent(JSON.stringify([
		e,
		t,
		n
	]))}" viewBox="${_}" role="img" aria-label="Nhân vật với ngoại hình ghép lớp">
 ${[
		"head",
		"avatar",
		"portrait"
	].includes(t) ? "" : Gp(i, "back", {
		x: p,
		y: m,
		scale: f
	})}
 ${b.back}
 <g data-layer="head-base" transform="translate(0 ${ym.headLift})">
 ${o.file && !o.longBack ? "" : `<svg data-layer="back-hair" x="0" y="93" width="320" height="230" viewBox="0 93 320 230" overflow="hidden">${Sm("hair", r(e.back), 160, 40, 110)}</svg>`}
 ${wm(r(e.face), _m[i.id], e.vipFace)}
 ${Lp(i)}
 </g>
 ${b.front}
 <g data-layer="head-details" transform="translate(0 ${ym.headLift})">
 ${Tr(e.vipFace) ? "" : Qp("eyes", e.eyes, r(e.face)) + Qp("nose", e.nose, r(e.face)) + Qp("mouth", e.mouth, r(e.face)) + zm(e.huadian)}
 ${Tr(e.vipFace) ? "" : `<g data-layer="face-makeup-top">${Rm(r(e.face))}</g>`}
 ${e.slapped ? "<g data-layer=\"slap-mark\" fill=\"#b93743\" opacity=\".6\" transform=\"rotate(-25 178 133)\" aria-label=\"Dấu tay đỏ trên má\"><ellipse cx=\"178\" cy=\"136\" rx=\"7\" ry=\"8\"/><ellipse cx=\"172\" cy=\"124\" rx=\"1.6\" ry=\"6\"/><ellipse cx=\"176\" cy=\"121\" rx=\"1.6\" ry=\"8\"/><ellipse cx=\"180\" cy=\"122\" rx=\"1.6\" ry=\"7\"/><ellipse cx=\"184\" cy=\"125\" rx=\"1.5\" ry=\"5\"/><ellipse cx=\"168\" cy=\"133\" rx=\"2\" ry=\"5\" transform=\"rotate(-35 168 133)\"/></g>" : ""}
 ${e.disfigured ? e.scarStyle === "spirit-burn" ? "<g data-layer=\"facial-scars\" data-scar-style=\"spirit-burn\" aria-label=\"Ba vết móng vuốt cháy sẫm của huyền thú\"><g fill=\"none\" stroke=\"#59403d\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".4\"><path d=\"M152 118Q169 127 181 141M146 124Q163 134 175 147M141 131Q155 140 167 151\"/></g><g fill=\"#3c292d\" stroke=\"#663531\" stroke-width=\"1.1\" stroke-linejoin=\"round\"><path d=\"M151 117C165 121 175 133 183 142L177 139 174 136 169 133 163 127 157 124Z\"/><path d=\"M145 123C159 128 171 140 177 148L171 145 168 141 162 138 156 131 150 128Z\"/><path d=\"M140 130C153 135 162 143 169 152L163 149 160 145 155 143 148 136Z\"/></g><g fill=\"none\" stroke=\"#bd6845\" stroke-width=\".8\" stroke-linecap=\"round\" opacity=\".8\"><path d=\"M157 122L165 127M170 132L177 138M151 128L160 135M166 140L172 145M146 135L154 141M159 146L165 150\"/></g></g>" : "<g data-layer=\"facial-scars\" fill=\"#b9414b\" opacity=\".86\" aria-label=\"Ba vết móng vuốt cào\"><path d=\"M153 118C163 122 174 132 181 139C173 134 161 125 153 118Z\"/><path d=\"M147 123C157 128 168 138 175 145C166 139 155 130 147 123Z\"/><path d=\"M142 129C151 133 160 142 167 148C159 144 148 136 142 129Z\"/></g>" : ""}
 ${v}
 ${a ? Mm(a, !1, o.id) + Gp(a, "hair") : ""}
 </g>
 ${[
		"head",
		"avatar",
		"portrait"
	].includes(t) ? "" : Gp(i, "robe", {
		x: p,
		y: m,
		scale: f
	})}
 </svg>`;
}
