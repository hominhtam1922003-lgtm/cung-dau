function qv({ authenticate: e, onSuccess: t, readValues: n = (e) => new FormData(e) }) {
	return async (r) => {
		let i = r.target;
		if (i?.id !== "account-form" || (r.preventDefault(), i.dataset.submitting === "true")) return;
		let a = n(i), o = i.dataset.register === "true", s = a.get("password"), c = i.querySelector(".account-error");
		if (o && s !== a.get("confirmation")) {
			c.textContent = "Hai mật khẩu chưa trùng nhau.";
			return;
		}
		let l = r.submitter?.form === i ? r.submitter : Array.from(i.elements).find((e) => e.type === "submit");
		i.dataset.submitting = "true", i.setAttribute("aria-busy", "true"), l && (l.disabled = !0), c.textContent = "Đang kết nối…";
		try {
			await e(a.get("username"), s, o), i.reset(), t();
		} catch (e) {
			c.textContent = e.message || "Chưa đăng nhập được. Anh chị thử lại nhé.";
		} finally {
			delete i.dataset.submitting, i.removeAttribute("aria-busy"), l && (l.disabled = !1);
		}
	};
}
