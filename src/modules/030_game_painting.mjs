var Ls = [
	{
		name: "Trúc bên hiên",
		verse: "Một cành trúc thẳng, vài lá nghiêng theo gió.",
		paths: [
			"M145 275 Q154 175 163 45",
			"M190 275 Q181 185 204 95",
			"M148 240 L158 241 M153 190 L162 190 M157 141 L167 143 M161 92 L171 93",
			"M154 183 Q111 163 90 126 M153 183 Q104 190 73 175 M160 130 Q203 109 224 69 M160 129 Q194 144 233 126",
			"M104 150 Q79 112 75 97 M114 160 Q83 151 67 139 M192 117 Q206 82 215 76 M195 137 Q224 155 246 151",
			"M194 222 Q234 193 255 177 M191 221 Q231 237 261 225"
		]
	},
	{
		name: "Sen đầu hạ",
		verse: "Hoa sen mở cánh trên một mặt hồ yên.",
		paths: [
			"M160 260 Q157 213 163 174",
			"M163 178 Q123 138 162 85 Q204 137 163 178 Z",
			"M158 178 Q103 173 97 121 Q145 124 158 178 Z",
			"M167 178 Q217 175 229 123 Q183 123 167 178 Z",
			"M155 179 Q105 204 76 162 Q121 152 155 179 Z",
			"M168 179 Q214 204 248 162 Q204 151 168 179 Z",
			"M162 246 Q119 208 79 237 Q109 267 162 246 Z",
			"M50 277 Q108 266 146 278 M182 278 Q228 268 275 278"
		]
	},
	{
		name: "Núi và trăng",
		verse: "Trăng tròn ở xa, ba ngọn núi in trên hồ.",
		paths: [
			"M45 236 L114 119 L176 236 M116 236 L201 92 L278 236",
			"M90 161 L114 119 L141 166 L119 155 Z",
			"M178 130 L201 92 L226 135 L202 122 Z",
			"M45 251 Q99 243 147 251 M164 251 Q219 242 278 251",
			"M71 271 Q119 266 157 272 M186 272 L251 272",
			"M97 63 A27 27 0 1 1 96.9 63"
		]
	},
	{
		name: "Mai đón xuân",
		verse: "Một cành mai, ba đóa hoa giữa tiết trời lạnh.",
		paths: [
			"M75 275 Q125 202 181 104 Q201 82 246 61",
			"M126 203 Q100 165 70 139 M159 148 Q200 159 244 132",
			"M184 102 Q154 79 139 48",
			"M74 125 C58 100 92 100 83 122 C110 104 113 139 88 134 C106 159 71 165 74 140 C48 158 39 124 67 129 Z",
			"M140 50 C119 30 148 21 149 44 C165 20 182 49 158 55 C184 69 157 89 150 65 C136 89 113 69 140 59 Z",
			"M241 124 C225 98 256 96 251 119 C277 101 281 135 257 134 C274 157 241 166 242 142 C216 159 210 128 237 132 Z"
		]
	},
	{
		name: "Cánh bướm",
		verse: "Hai cánh cân xứng, nhẹ như nét mực vừa buông.",
		paths: [
			"M160 111 Q154 157 160 213 Q166 165 160 111 Z",
			"M158 121 Q117 49 68 71 Q37 103 90 156 Q130 169 158 158",
			"M162 121 Q204 49 253 71 Q282 103 230 156 Q189 169 162 158",
			"M155 164 Q101 143 76 201 Q88 251 132 229 Q151 211 157 183",
			"M166 164 Q220 143 245 201 Q233 251 189 229 Q170 211 164 183",
			"M158 112 Q133 85 131 62 M163 112 Q186 87 189 62",
			"M98 99 Q119 98 137 129 M223 99 Q202 98 184 129"
		]
	},
	{
		name: "Quạt ngắm hoa",
		verse: "Một chiếc quạt xòe, giữ lại một nhành hoa nhỏ.",
		paths: [
			"M160 262 L45 126 Q160 13 275 126 L160 262 Z",
			"M160 262 L84 94 M160 262 L122 75 M160 262 L160 69 M160 262 L199 75 M160 262 L237 94",
			"M131 224 Q160 205 189 224",
			"M99 153 Q141 137 178 149 Q196 155 220 126",
			"M178 150 Q181 120 203 109",
			"M202 105 C183 91 205 78 209 97 C222 80 236 102 217 109 C237 120 214 137 208 119 C194 136 179 115 201 112 Z"
		]
	},
	{
		name: "Đèn lồng đêm hội",
		verse: "Đèn lồng tròn, khung tre và tua lụa buông nhẹ.",
		paths: [
			"M115 66 Q160 54 205 66 L202 82 Q160 91 118 82 Z",
			"M119 83 C56 111 58 210 119 239 Q160 256 201 239 C264 210 264 111 201 83",
			"M136 87 Q101 160 136 244 M160 88 L160 248 M184 87 Q219 160 184 244",
			"M86 121 Q159 143 234 121 M86 204 Q160 183 234 204",
			"M119 239 L119 254 Q160 263 201 254 L201 239",
			"M160 58 L160 35 M146 259 L143 290 M160 261 L160 298 M174 259 L178 290"
		]
	},
	{
		name: "Cá chép vượt sóng",
		verse: "Một chú cá chép cong mình trên làn nước.",
		paths: [
			"M89 159 C112 90 211 91 240 143 C204 209 129 220 89 159 Z",
			"M89 159 L50 120 Q62 160 48 201 Z",
			"M200 114 Q183 154 207 181",
			"M216 138 A3 3 0 1 1 215.9 138",
			"M239 143 L249 147 L234 153",
			"M132 112 L158 79 L183 107 M132 199 L165 232 L186 195",
			"M122 141 Q136 151 125 166 M149 129 Q165 145 151 159 M163 164 Q177 177 166 190",
			"M43 257 Q78 233 116 254 T188 254 T269 254"
		]
	},
	{
		name: "Hạc bên đầm",
		verse: "Hạc thanh mảnh, cánh xếp và đôi chân đứng trong nước.",
		paths: [
			"M186 103 C208 58 165 46 159 74 Q153 90 172 111 C184 137 172 150 142 157",
			"M185 75 L227 82 L186 86",
			"M171 74 A2 2 0 1 1 170.9 74",
			"M142 157 Q99 139 80 185 Q112 219 165 190 Q197 170 172 111",
			"M83 184 L53 206 L72 179",
			"M95 178 Q124 153 158 172 Q128 198 98 187 M110 181 L139 177",
			"M124 205 L124 267 L106 278 M151 201 L161 243 L144 269 L165 275",
			"M54 286 Q104 277 150 287 M183 286 Q222 277 269 286"
		]
	},
	{
		name: "Bình ngọc cắm cành",
		verse: "Bình cổ thanh nhã, một nhành lá cong qua miệng bình.",
		paths: [
			"M127 142 Q160 135 193 142 L190 153 Q160 161 130 153 Z",
			"M132 157 L137 181 C81 211 104 272 127 278 L193 278 C216 272 239 211 183 181 L188 157",
			"M126 281 L125 288 L195 288 L194 281",
			"M160 141 Q141 94 172 48 M157 120 Q199 109 224 80",
			"M162 79 Q129 78 122 49 Q154 49 162 79 Z",
			"M166 97 Q193 73 204 46 Q176 48 166 97 Z",
			"M189 104 Q218 105 242 118 Q211 137 189 104 Z",
			"M120 224 Q160 207 200 224 M121 246 Q160 260 199 246"
		]
	}
];
function Rs(e, t, n) {
	e.save(), e.fillStyle = "#ffffff", e.fillRect(0, 0, n, n), e.scale(n / 320, n / 320), e.strokeStyle = "#5d4941", e.lineWidth = 3.6, e.lineCap = "round", e.lineJoin = "round";
	for (let n of Ls[t].paths) e.stroke(new Path2D(n));
	e.restore();
}
function zs(e, t, n) {
	e.save(), e.fillStyle = "#ffffff", e.fillRect(0, 0, n, n), e.lineCap = "round", e.lineJoin = "round";
	for (let r of t) if (r.points?.length) {
		if (e.strokeStyle = r.erase ? "#ffffff" : "#5d4941", e.lineWidth = (r.width || 4) * n / 320, e.beginPath(), r.points.forEach(([t, r], i) => i ? e.lineTo(t * n, r * n) : e.moveTo(t * n, r * n)), r.points.length === 1) {
			let [t, i] = r.points[0];
			e.lineTo(t * n + .01, i * n + .01);
		}
		e.stroke();
	}
	e.restore();
}
function Bs(e) {
	let t = new Uint8Array(e.length / 4);
	for (let n = 0; n < t.length; n++) t[n] = +(e[n * 4] * .3 + e[n * 4 + 1] * .59 + e[n * 4 + 2] * .11 < 195);
	return t;
}
function Vs(e, t, n = 192) {
	let r = (e) => {
		let t = 0, r = n, i = n, a = 0, o = 0;
		for (let s = 0; s < e.length; s++) if (e[s]) {
			t++;
			let e = s % n, c = Math.floor(s / n);
			r = Math.min(r, e), a = Math.max(a, e), i = Math.min(i, c), o = Math.max(o, c);
		}
		return {
			count: t,
			x0: r,
			y0: i,
			x1: a,
			y1: o,
			w: a - r + 1,
			h: o - i + 1
		};
	}, i = r(e), a = r(t), o = {
		similarity: 0,
		precision: 0,
		recall: 0,
		layout: 0,
		method: "local-shape-v5"
	};
	if (!i.count || !a.count || a.count / (n * n) > .3) return o;
	let s = (e) => {
		let t = new Float32Array(e.length);
		for (let r = 0; r < t.length; r++) t[r] = e[r] ? 0 : n * 2;
		let r = Math.SQRT2;
		for (let e = 0; e < n; e++) for (let i = 0; i < n; i++) {
			let a = e * n + i;
			i && (t[a] = Math.min(t[a], t[a - 1] + 1)), e && (t[a] = Math.min(t[a], t[a - n] + 1), i && (t[a] = Math.min(t[a], t[a - n - 1] + r)), i < n - 1 && (t[a] = Math.min(t[a], t[a - n + 1] + r)));
		}
		for (let e = n - 1; e >= 0; e--) for (let i = n - 1; i >= 0; i--) {
			let a = e * n + i;
			i < n - 1 && (t[a] = Math.min(t[a], t[a + 1] + 1)), e < n - 1 && (t[a] = Math.min(t[a], t[a + n] + 1), i && (t[a] = Math.min(t[a], t[a + n - 1] + r)), i < n - 1 && (t[a] = Math.min(t[a], t[a + n + 1] + r)));
		}
		return t;
	}, c = s(e), l = (e, t, n) => Math.max(t, Math.min(n, e)), u = (t) => {
		let u = r(t), d = s(t);
		if (!u.count) return o;
		let f = (e, t, r) => {
			let i = 0;
			for (let r = 0; r < e.length; r++) if (e[r]) {
				let e = Math.max(0, t[r] - n * .012);
				i += Math.exp(-((e / (n * .065)) ** 2));
			}
			return i / r;
		}, p = f(t, c, u.count), m = f(e, d, i.count), h = (e, t) => {
			let r = new Float64Array(9);
			for (let i = 0; i < e.length; i++) e[i] && (r[Math.min(2, Math.floor(i % n / n * 3)) + 3 * Math.min(2, Math.floor(Math.floor(i / n) / n * 3))] += 1 / t);
			return r;
		}, g = h(e, i.count), _ = h(t, u.count), v = 1 - g.reduce((e, t, n) => e + Math.abs(t - _[n]), 0) / 2, y = p + m ? 2 * p * m / (p + m) : 0, b = l(m / .78, 0, 1), x = l(p / .82, 0, 1) ** 4, S = l(.14 / (a.count / (n * n)), 0, 1);
		return {
			similarity: Math.round(l(100 * y * (.9 + .1 * v) * b * x * S, 0, 100)),
			precision: Math.round(p * 100),
			recall: Math.round(m * 100),
			layout: Math.round(v * 100),
			method: "local-shape-v5"
		};
	}, d = Math.min(Math.max(i.w, i.h), Math.max(a.w, a.h)) / Math.max(Math.max(i.w, i.h), Math.max(a.w, a.h)), f = Math.min(1, d / .8) ** 1.8, p = u(t), m = new Uint8Array(t.length), h = l(Math.max(i.w, i.h) / Math.max(a.w, a.h), .75, 1.35), g = (a.x0 + a.x1) / 2, _ = (a.y0 + a.y1) / 2, v = l((i.x0 + i.x1) / 2 - g, -n * .14, n * .14), y = l((i.y0 + i.y1) / 2 - _, -n * .14, n * .14);
	for (let e = 0; e < n; e++) for (let r = 0; r < n; r++) {
		let i = Math.round((r - g - v) / h + g), a = Math.round((e - _ - y) / h + _);
		i >= 0 && i < n && a >= 0 && a < n && (m[e * n + r] = t[a * n + i]);
	}
	let b = u(m), x = b.similarity > p.similarity ? b : p, S = x.similarity * f;
	return {
		...x,
		similarity: Math.round(100 * (S / 100) ** 1.22)
	};
}
function Hs(e, t) {
	let n = document.createElement("canvas"), r = document.createElement("canvas");
	n.width = n.height = r.width = r.height = 192;
	let i = n.getContext("2d", { willReadFrequently: !0 }), a = r.getContext("2d", { willReadFrequently: !0 });
	return Rs(i, e, 192), zs(a, t, 192), Vs(Bs(i.getImageData(0, 0, 192, 192).data), Bs(a.getImageData(0, 0, 192, 192).data), 192);
}
function Us(e, t, n) {
	let r = Math.min(100, Math.max(0, Number(e) || 0)), i = Math.min(1, r / 40), a = 18 * Math.min(100, Math.max(0, t)) / 100 * i, o = 2 * Math.min(100, Math.max(0, n)) / 100 * i;
	return {
		algorithm: 3,
		similarity: r,
		artBonus: Math.round(a * 100) / 100,
		intBonus: Math.round(o * 100) / 100,
		total: Math.min(100, Math.round(r * .8 + a + o))
	};
}
function Ws(e) {
	return e < 50 ? -1 : e < 70 ? 0 : e < 85 ? 1 : 2;
}
