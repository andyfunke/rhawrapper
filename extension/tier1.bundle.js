//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, n) => {
	let r = {};
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n || t(r, Symbol.toStringTag, { value: "Module" }), r;
}, c = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, l = (n, r, a) => (a = n == null ? {} : e(i(n)), c(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), u = /* @__PURE__ */ o(((e) => {
	e.byteLength = c, e.toByteArray = u, e.fromByteArray = p;
	for (var t = [], n = [], r = typeof Uint8Array < "u" ? Uint8Array : Array, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", a = 0, o = i.length; a < o; ++a) t[a] = i[a], n[i.charCodeAt(a)] = a;
	n[45] = 62, n[95] = 63;
	function s(e) {
		var t = e.length;
		if (t % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
		var n = e.indexOf("=");
		n === -1 && (n = t);
		var r = n === t ? 0 : 4 - n % 4;
		return [n, r];
	}
	function c(e) {
		var t = s(e), n = t[0], r = t[1];
		return (n + r) * 3 / 4 - r;
	}
	function l(e, t, n) {
		return (t + n) * 3 / 4 - n;
	}
	function u(e) {
		var t, i = s(e), a = i[0], o = i[1], c = new r(l(e, a, o)), u = 0, d = o > 0 ? a - 4 : a, f;
		for (f = 0; f < d; f += 4) t = n[e.charCodeAt(f)] << 18 | n[e.charCodeAt(f + 1)] << 12 | n[e.charCodeAt(f + 2)] << 6 | n[e.charCodeAt(f + 3)], c[u++] = t >> 16 & 255, c[u++] = t >> 8 & 255, c[u++] = t & 255;
		return o === 2 && (t = n[e.charCodeAt(f)] << 2 | n[e.charCodeAt(f + 1)] >> 4, c[u++] = t & 255), o === 1 && (t = n[e.charCodeAt(f)] << 10 | n[e.charCodeAt(f + 1)] << 4 | n[e.charCodeAt(f + 2)] >> 2, c[u++] = t >> 8 & 255, c[u++] = t & 255), c;
	}
	function d(e) {
		return t[e >> 18 & 63] + t[e >> 12 & 63] + t[e >> 6 & 63] + t[e & 63];
	}
	function f(e, t, n) {
		for (var r, i = [], a = t; a < n; a += 3) r = (e[a] << 16 & 16711680) + (e[a + 1] << 8 & 65280) + (e[a + 2] & 255), i.push(d(r));
		return i.join("");
	}
	function p(e) {
		for (var n, r = e.length, i = r % 3, a = [], o = 16383, s = 0, c = r - i; s < c; s += o) a.push(f(e, s, s + o > c ? c : s + o));
		return i === 1 ? (n = e[r - 1], a.push(t[n >> 2] + t[n << 4 & 63] + "==")) : i === 2 && (n = (e[r - 2] << 8) + e[r - 1], a.push(t[n >> 10] + t[n >> 4 & 63] + t[n << 2 & 63] + "=")), a.join("");
	}
})), d = /* @__PURE__ */ o(((e) => {
	e.read = function(e, t, n, r, i) {
		var a, o, s = i * 8 - r - 1, c = (1 << s) - 1, l = c >> 1, u = -7, d = n ? i - 1 : 0, f = n ? -1 : 1, p = e[t + d];
		for (d += f, a = p & (1 << -u) - 1, p >>= -u, u += s; u > 0; a = a * 256 + e[t + d], d += f, u -= 8);
		for (o = a & (1 << -u) - 1, a >>= -u, u += r; u > 0; o = o * 256 + e[t + d], d += f, u -= 8);
		if (a === 0) a = 1 - l;
		else if (a === c) return o ? NaN : (p ? -1 : 1) * Infinity;
		else o += 2 ** r, a -= l;
		return (p ? -1 : 1) * o * 2 ** (a - r);
	}, e.write = function(e, t, n, r, i, a) {
		var o, s, c, l = a * 8 - i - 1, u = (1 << l) - 1, d = u >> 1, f = i === 23 ? 2 ** -24 - 2 ** -77 : 0, p = r ? 0 : a - 1, m = r ? 1 : -1, h = +(t < 0 || t === 0 && 1 / t < 0);
		for (t = Math.abs(t), isNaN(t) || t === Infinity ? (s = +!!isNaN(t), o = u) : (o = Math.floor(Math.log(t) / Math.LN2), t * (c = 2 ** -o) < 1 && (o--, c *= 2), o + d >= 1 ? t += f / c : t += f * 2 ** (1 - d), t * c >= 2 && (o++, c /= 2), o + d >= u ? (s = 0, o = u) : o + d >= 1 ? (s = (t * c - 1) * 2 ** i, o += d) : (s = t * 2 ** (d - 1) * 2 ** i, o = 0)); i >= 8; e[n + p] = s & 255, p += m, s /= 256, i -= 8);
		for (o = o << i | s, l += i; l > 0; e[n + p] = o & 255, p += m, o /= 256, l -= 8);
		e[n + p - m] |= h * 128;
	};
})), f = /* @__PURE__ */ o(((e) => {
	var t = u(), n = d(), r = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
	e.Buffer = s, e.SlowBuffer = b, e.INSPECT_MAX_BYTES = 50;
	var i = 2147483647;
	e.kMaxLength = i, s.TYPED_ARRAY_SUPPORT = a(), !s.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
	function a() {
		try {
			let e = /* @__PURE__ */ new Uint8Array(1), t = { foo: function() {
				return 42;
			} };
			return Object.setPrototypeOf(t, Uint8Array.prototype), Object.setPrototypeOf(e, t), e.foo() === 42;
		} catch {
			return !1;
		}
	}
	Object.defineProperty(s.prototype, "parent", {
		enumerable: !0,
		get: function() {
			if (s.isBuffer(this)) return this.buffer;
		}
	}), Object.defineProperty(s.prototype, "offset", {
		enumerable: !0,
		get: function() {
			if (s.isBuffer(this)) return this.byteOffset;
		}
	});
	function o(e) {
		if (e > i) throw RangeError("The value \"" + e + "\" is invalid for option \"size\"");
		let t = new Uint8Array(e);
		return Object.setPrototypeOf(t, s.prototype), t;
	}
	function s(e, t, n) {
		if (typeof e == "number") {
			if (typeof t == "string") throw TypeError("The \"string\" argument must be of type string. Received type number");
			return p(e);
		}
		return c(e, t, n);
	}
	s.poolSize = 8192;
	function c(e, t, n) {
		if (typeof e == "string") return m(e, t);
		if (ArrayBuffer.isView(e)) return g(e);
		if (e == null) throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e);
		if (U(e, ArrayBuffer) || e && U(e.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (U(e, SharedArrayBuffer) || e && U(e.buffer, SharedArrayBuffer))) return _(e, t, n);
		if (typeof e == "number") throw TypeError("The \"value\" argument must not be of type number. Received type number");
		let r = e.valueOf && e.valueOf();
		if (r != null && r !== e) return s.from(r, t, n);
		let i = v(e);
		if (i) return i;
		if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof e[Symbol.toPrimitive] == "function") return s.from(e[Symbol.toPrimitive]("string"), t, n);
		throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e);
	}
	s.from = function(e, t, n) {
		return c(e, t, n);
	}, Object.setPrototypeOf(s.prototype, Uint8Array.prototype), Object.setPrototypeOf(s, Uint8Array);
	function l(e) {
		if (typeof e != "number") throw TypeError("\"size\" argument must be of type number");
		if (e < 0) throw RangeError("The value \"" + e + "\" is invalid for option \"size\"");
	}
	function f(e, t, n) {
		return l(e), e <= 0 || t === void 0 ? o(e) : typeof n == "string" ? o(e).fill(t, n) : o(e).fill(t);
	}
	s.alloc = function(e, t, n) {
		return f(e, t, n);
	};
	function p(e) {
		return l(e), o(e < 0 ? 0 : y(e) | 0);
	}
	s.allocUnsafe = function(e) {
		return p(e);
	}, s.allocUnsafeSlow = function(e) {
		return p(e);
	};
	function m(e, t) {
		if ((typeof t != "string" || t === "") && (t = "utf8"), !s.isEncoding(t)) throw TypeError("Unknown encoding: " + t);
		let n = x(e, t) | 0, r = o(n), i = r.write(e, t);
		return i !== n && (r = r.slice(0, i)), r;
	}
	function h(e) {
		let t = e.length < 0 ? 0 : y(e.length) | 0, n = o(t);
		for (let r = 0; r < t; r += 1) n[r] = e[r] & 255;
		return n;
	}
	function g(e) {
		if (U(e, Uint8Array)) {
			let t = new Uint8Array(e);
			return _(t.buffer, t.byteOffset, t.byteLength);
		}
		return h(e);
	}
	function _(e, t, n) {
		if (t < 0 || e.byteLength < t) throw RangeError("\"offset\" is outside of buffer bounds");
		if (e.byteLength < t + (n || 0)) throw RangeError("\"length\" is outside of buffer bounds");
		let r;
		return r = t === void 0 && n === void 0 ? new Uint8Array(e) : n === void 0 ? new Uint8Array(e, t) : new Uint8Array(e, t, n), Object.setPrototypeOf(r, s.prototype), r;
	}
	function v(e) {
		if (s.isBuffer(e)) {
			let t = y(e.length) | 0, n = o(t);
			return n.length === 0 || e.copy(n, 0, 0, t), n;
		}
		if (e.length !== void 0) return typeof e.length != "number" || W(e.length) ? o(0) : h(e);
		if (e.type === "Buffer" && Array.isArray(e.data)) return h(e.data);
	}
	function y(e) {
		if (e >= i) throw RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + i.toString(16) + " bytes");
		return e | 0;
	}
	function b(e) {
		return +e != e && (e = 0), s.alloc(+e);
	}
	s.isBuffer = function(e) {
		return e != null && e._isBuffer === !0 && e !== s.prototype;
	}, s.compare = function(e, t) {
		if (U(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)), U(t, Uint8Array) && (t = s.from(t, t.offset, t.byteLength)), !s.isBuffer(e) || !s.isBuffer(t)) throw TypeError("The \"buf1\", \"buf2\" arguments must be one of type Buffer or Uint8Array");
		if (e === t) return 0;
		let n = e.length, r = t.length;
		for (let i = 0, a = Math.min(n, r); i < a; ++i) if (e[i] !== t[i]) {
			n = e[i], r = t[i];
			break;
		}
		return n < r ? -1 : +(r < n);
	}, s.isEncoding = function(e) {
		switch (String(e).toLowerCase()) {
			case "hex":
			case "utf8":
			case "utf-8":
			case "ascii":
			case "latin1":
			case "binary":
			case "base64":
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return !0;
			default: return !1;
		}
	}, s.concat = function(e, t) {
		if (!Array.isArray(e)) throw TypeError("\"list\" argument must be an Array of Buffers");
		if (e.length === 0) return s.alloc(0);
		let n;
		if (t === void 0) for (t = 0, n = 0; n < e.length; ++n) t += e[n].length;
		let r = s.allocUnsafe(t), i = 0;
		for (n = 0; n < e.length; ++n) {
			let t = e[n];
			if (U(t, Uint8Array)) i + t.length > r.length ? (s.isBuffer(t) || (t = s.from(t)), t.copy(r, i)) : Uint8Array.prototype.set.call(r, t, i);
			else if (s.isBuffer(t)) t.copy(r, i);
			else throw TypeError("\"list\" argument must be an Array of Buffers");
			i += t.length;
		}
		return r;
	};
	function x(e, t) {
		if (s.isBuffer(e)) return e.length;
		if (ArrayBuffer.isView(e) || U(e, ArrayBuffer)) return e.byteLength;
		if (typeof e != "string") throw TypeError("The \"string\" argument must be one of type string, Buffer, or ArrayBuffer. Received type " + typeof e);
		let n = e.length, r = arguments.length > 2 && arguments[2] === !0;
		if (!r && n === 0) return 0;
		let i = !1;
		for (;;) switch (t) {
			case "ascii":
			case "latin1":
			case "binary": return n;
			case "utf8":
			case "utf-8": return he(e).length;
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return n * 2;
			case "hex": return n >>> 1;
			case "base64": return V(e).length;
			default:
				if (i) return r ? -1 : he(e).length;
				t = ("" + t).toLowerCase(), i = !0;
		}
	}
	s.byteLength = x;
	function S(e, t, n) {
		let r = !1;
		if ((t === void 0 || t < 0) && (t = 0), t > this.length || ((n === void 0 || n > this.length) && (n = this.length), n <= 0) || (n >>>= 0, t >>>= 0, n <= t)) return "";
		for (e ||= "utf8";;) switch (e) {
			case "hex": return oe(this, t, n);
			case "utf8":
			case "utf-8": return O(this, t, n);
			case "ascii": return ie(this, t, n);
			case "latin1":
			case "binary": return ae(this, t, n);
			case "base64": return D(this, t, n);
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return se(this, t, n);
			default:
				if (r) throw TypeError("Unknown encoding: " + e);
				e = (e + "").toLowerCase(), r = !0;
		}
	}
	s.prototype._isBuffer = !0;
	function C(e, t, n) {
		let r = e[t];
		e[t] = e[n], e[n] = r;
	}
	s.prototype.swap16 = function() {
		let e = this.length;
		if (e % 2 != 0) throw RangeError("Buffer size must be a multiple of 16-bits");
		for (let t = 0; t < e; t += 2) C(this, t, t + 1);
		return this;
	}, s.prototype.swap32 = function() {
		let e = this.length;
		if (e % 4 != 0) throw RangeError("Buffer size must be a multiple of 32-bits");
		for (let t = 0; t < e; t += 4) C(this, t, t + 3), C(this, t + 1, t + 2);
		return this;
	}, s.prototype.swap64 = function() {
		let e = this.length;
		if (e % 8 != 0) throw RangeError("Buffer size must be a multiple of 64-bits");
		for (let t = 0; t < e; t += 8) C(this, t, t + 7), C(this, t + 1, t + 6), C(this, t + 2, t + 5), C(this, t + 3, t + 4);
		return this;
	}, s.prototype.toString = function() {
		let e = this.length;
		return e === 0 ? "" : arguments.length === 0 ? O(this, 0, e) : S.apply(this, arguments);
	}, s.prototype.toLocaleString = s.prototype.toString, s.prototype.equals = function(e) {
		if (!s.isBuffer(e)) throw TypeError("Argument must be a Buffer");
		return this === e || s.compare(this, e) === 0;
	}, s.prototype.inspect = function() {
		let t = "", n = e.INSPECT_MAX_BYTES;
		return t = this.toString("hex", 0, n).replace(/(.{2})/g, "$1 ").trim(), this.length > n && (t += " ... "), "<Buffer " + t + ">";
	}, r && (s.prototype[r] = s.prototype.inspect), s.prototype.compare = function(e, t, n, r, i) {
		if (U(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)), !s.isBuffer(e)) throw TypeError("The \"target\" argument must be one of type Buffer or Uint8Array. Received type " + typeof e);
		if (t === void 0 && (t = 0), n === void 0 && (n = e ? e.length : 0), r === void 0 && (r = 0), i === void 0 && (i = this.length), t < 0 || n > e.length || r < 0 || i > this.length) throw RangeError("out of range index");
		if (r >= i && t >= n) return 0;
		if (r >= i) return -1;
		if (t >= n) return 1;
		if (t >>>= 0, n >>>= 0, r >>>= 0, i >>>= 0, this === e) return 0;
		let a = i - r, o = n - t, c = Math.min(a, o), l = this.slice(r, i), u = e.slice(t, n);
		for (let e = 0; e < c; ++e) if (l[e] !== u[e]) {
			a = l[e], o = u[e];
			break;
		}
		return a < o ? -1 : +(o < a);
	};
	function w(e, t, n, r, i) {
		if (e.length === 0) return -1;
		if (typeof n == "string" ? (r = n, n = 0) : n > 2147483647 ? n = 2147483647 : n < -2147483648 && (n = -2147483648), n = +n, W(n) && (n = i ? 0 : e.length - 1), n < 0 && (n = e.length + n), n >= e.length) {
			if (i) return -1;
			n = e.length - 1;
		} else if (n < 0) if (i) n = 0;
		else return -1;
		if (typeof t == "string" && (t = s.from(t, r)), s.isBuffer(t)) return t.length === 0 ? -1 : T(e, t, n, r, i);
		if (typeof t == "number") return t &= 255, typeof Uint8Array.prototype.indexOf == "function" ? i ? Uint8Array.prototype.indexOf.call(e, t, n) : Uint8Array.prototype.lastIndexOf.call(e, t, n) : T(e, [t], n, r, i);
		throw TypeError("val must be string, number or Buffer");
	}
	function T(e, t, n, r, i) {
		let a = 1, o = e.length, s = t.length;
		if (r !== void 0 && (r = String(r).toLowerCase(), r === "ucs2" || r === "ucs-2" || r === "utf16le" || r === "utf-16le")) {
			if (e.length < 2 || t.length < 2) return -1;
			a = 2, o /= 2, s /= 2, n /= 2;
		}
		function c(e, t) {
			return a === 1 ? e[t] : e.readUInt16BE(t * a);
		}
		let l;
		if (i) {
			let r = -1;
			for (l = n; l < o; l++) if (c(e, l) === c(t, r === -1 ? 0 : l - r)) {
				if (r === -1 && (r = l), l - r + 1 === s) return r * a;
			} else r !== -1 && (l -= l - r), r = -1;
		} else for (n + s > o && (n = o - s), l = n; l >= 0; l--) {
			let n = !0;
			for (let r = 0; r < s; r++) if (c(e, l + r) !== c(t, r)) {
				n = !1;
				break;
			}
			if (n) return l;
		}
		return -1;
	}
	s.prototype.includes = function(e, t, n) {
		return this.indexOf(e, t, n) !== -1;
	}, s.prototype.indexOf = function(e, t, n) {
		return w(this, e, t, n, !0);
	}, s.prototype.lastIndexOf = function(e, t, n) {
		return w(this, e, t, n, !1);
	};
	function E(e, t, n, r) {
		n = Number(n) || 0;
		let i = e.length - n;
		r ? (r = Number(r), r > i && (r = i)) : r = i;
		let a = t.length;
		r > a / 2 && (r = a / 2);
		let o;
		for (o = 0; o < r; ++o) {
			let r = parseInt(t.substr(o * 2, 2), 16);
			if (W(r)) return o;
			e[n + o] = r;
		}
		return o;
	}
	function ee(e, t, n, r) {
		return H(he(t, e.length - n), e, n, r);
	}
	function te(e, t, n, r) {
		return H(ge(t), e, n, r);
	}
	function ne(e, t, n, r) {
		return H(V(t), e, n, r);
	}
	function re(e, t, n, r) {
		return H(B(t, e.length - n), e, n, r);
	}
	s.prototype.write = function(e, t, n, r) {
		if (t === void 0) r = "utf8", n = this.length, t = 0;
		else if (n === void 0 && typeof t == "string") r = t, n = this.length, t = 0;
		else if (isFinite(t)) t >>>= 0, isFinite(n) ? (n >>>= 0, r === void 0 && (r = "utf8")) : (r = n, n = void 0);
		else throw Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
		let i = this.length - t;
		if ((n === void 0 || n > i) && (n = i), e.length > 0 && (n < 0 || t < 0) || t > this.length) throw RangeError("Attempt to write outside buffer bounds");
		r ||= "utf8";
		let a = !1;
		for (;;) switch (r) {
			case "hex": return E(this, e, t, n);
			case "utf8":
			case "utf-8": return ee(this, e, t, n);
			case "ascii":
			case "latin1":
			case "binary": return te(this, e, t, n);
			case "base64": return ne(this, e, t, n);
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return re(this, e, t, n);
			default:
				if (a) throw TypeError("Unknown encoding: " + r);
				r = ("" + r).toLowerCase(), a = !0;
		}
	}, s.prototype.toJSON = function() {
		return {
			type: "Buffer",
			data: Array.prototype.slice.call(this._arr || this, 0)
		};
	};
	function D(e, n, r) {
		return n === 0 && r === e.length ? t.fromByteArray(e) : t.fromByteArray(e.slice(n, r));
	}
	function O(e, t, n) {
		n = Math.min(e.length, n);
		let r = [], i = t;
		for (; i < n;) {
			let t = e[i], a = null, o = t > 239 ? 4 : t > 223 ? 3 : t > 191 ? 2 : 1;
			if (i + o <= n) {
				let n, r, s, c;
				switch (o) {
					case 1:
						t < 128 && (a = t);
						break;
					case 2:
						n = e[i + 1], (n & 192) == 128 && (c = (t & 31) << 6 | n & 63, c > 127 && (a = c));
						break;
					case 3:
						n = e[i + 1], r = e[i + 2], (n & 192) == 128 && (r & 192) == 128 && (c = (t & 15) << 12 | (n & 63) << 6 | r & 63, c > 2047 && (c < 55296 || c > 57343) && (a = c));
						break;
					case 4: n = e[i + 1], r = e[i + 2], s = e[i + 3], (n & 192) == 128 && (r & 192) == 128 && (s & 192) == 128 && (c = (t & 15) << 18 | (n & 63) << 12 | (r & 63) << 6 | s & 63, c > 65535 && c < 1114112 && (a = c));
				}
			}
			a === null ? (a = 65533, o = 1) : a > 65535 && (a -= 65536, r.push(a >>> 10 & 1023 | 55296), a = 56320 | a & 1023), r.push(a), i += o;
		}
		return A(r);
	}
	var k = 4096;
	function A(e) {
		let t = e.length;
		if (t <= k) return String.fromCharCode.apply(String, e);
		let n = "", r = 0;
		for (; r < t;) n += String.fromCharCode.apply(String, e.slice(r, r += k));
		return n;
	}
	function ie(e, t, n) {
		let r = "";
		n = Math.min(e.length, n);
		for (let i = t; i < n; ++i) r += String.fromCharCode(e[i] & 127);
		return r;
	}
	function ae(e, t, n) {
		let r = "";
		n = Math.min(e.length, n);
		for (let i = t; i < n; ++i) r += String.fromCharCode(e[i]);
		return r;
	}
	function oe(e, t, n) {
		let r = e.length;
		(!t || t < 0) && (t = 0), (!n || n < 0 || n > r) && (n = r);
		let i = "";
		for (let r = t; r < n; ++r) i += G[e[r]];
		return i;
	}
	function se(e, t, n) {
		let r = e.slice(t, n), i = "";
		for (let e = 0; e < r.length - 1; e += 2) i += String.fromCharCode(r[e] + r[e + 1] * 256);
		return i;
	}
	s.prototype.slice = function(e, t) {
		let n = this.length;
		e = ~~e, t = t === void 0 ? n : ~~t, e < 0 ? (e += n, e < 0 && (e = 0)) : e > n && (e = n), t < 0 ? (t += n, t < 0 && (t = 0)) : t > n && (t = n), t < e && (t = e);
		let r = this.subarray(e, t);
		return Object.setPrototypeOf(r, s.prototype), r;
	};
	function j(e, t, n) {
		if (e % 1 != 0 || e < 0) throw RangeError("offset is not uint");
		if (e + t > n) throw RangeError("Trying to access beyond buffer length");
	}
	s.prototype.readUintLE = s.prototype.readUIntLE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || j(e, t, this.length);
		let r = this[e], i = 1, a = 0;
		for (; ++a < t && (i *= 256);) r += this[e + a] * i;
		return r;
	}, s.prototype.readUintBE = s.prototype.readUIntBE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || j(e, t, this.length);
		let r = this[e + --t], i = 1;
		for (; t > 0 && (i *= 256);) r += this[e + --t] * i;
		return r;
	}, s.prototype.readUint8 = s.prototype.readUInt8 = function(e, t) {
		return e >>>= 0, t || j(e, 1, this.length), this[e];
	}, s.prototype.readUint16LE = s.prototype.readUInt16LE = function(e, t) {
		return e >>>= 0, t || j(e, 2, this.length), this[e] | this[e + 1] << 8;
	}, s.prototype.readUint16BE = s.prototype.readUInt16BE = function(e, t) {
		return e >>>= 0, t || j(e, 2, this.length), this[e] << 8 | this[e + 1];
	}, s.prototype.readUint32LE = s.prototype.readUInt32LE = function(e, t) {
		return e >>>= 0, t || j(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
	}, s.prototype.readUint32BE = s.prototype.readUInt32BE = function(e, t) {
		return e >>>= 0, t || j(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
	}, s.prototype.readBigUInt64LE = _e(function(e) {
		e >>>= 0, L(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && me(e, this.length - 8);
		let r = t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24, i = this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
		return BigInt(r) + (BigInt(i) << BigInt(32));
	}), s.prototype.readBigUInt64BE = _e(function(e) {
		e >>>= 0, L(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && me(e, this.length - 8);
		let r = t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e], i = this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
		return (BigInt(r) << BigInt(32)) + BigInt(i);
	}), s.prototype.readIntLE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || j(e, t, this.length);
		let r = this[e], i = 1, a = 0;
		for (; ++a < t && (i *= 256);) r += this[e + a] * i;
		return i *= 128, r >= i && (r -= 2 ** (8 * t)), r;
	}, s.prototype.readIntBE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || j(e, t, this.length);
		let r = t, i = 1, a = this[e + --r];
		for (; r > 0 && (i *= 256);) a += this[e + --r] * i;
		return i *= 128, a >= i && (a -= 2 ** (8 * t)), a;
	}, s.prototype.readInt8 = function(e, t) {
		return e >>>= 0, t || j(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
	}, s.prototype.readInt16LE = function(e, t) {
		e >>>= 0, t || j(e, 2, this.length);
		let n = this[e] | this[e + 1] << 8;
		return n & 32768 ? n | 4294901760 : n;
	}, s.prototype.readInt16BE = function(e, t) {
		e >>>= 0, t || j(e, 2, this.length);
		let n = this[e + 1] | this[e] << 8;
		return n & 32768 ? n | 4294901760 : n;
	}, s.prototype.readInt32LE = function(e, t) {
		return e >>>= 0, t || j(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
	}, s.prototype.readInt32BE = function(e, t) {
		return e >>>= 0, t || j(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
	}, s.prototype.readBigInt64LE = _e(function(e) {
		e >>>= 0, L(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && me(e, this.length - 8);
		let r = this[e + 4] + this[e + 5] * 2 ** 8 + this[e + 6] * 2 ** 16 + (n << 24);
		return (BigInt(r) << BigInt(32)) + BigInt(t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24);
	}), s.prototype.readBigInt64BE = _e(function(e) {
		e >>>= 0, L(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && me(e, this.length - 8);
		let r = (t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
		return (BigInt(r) << BigInt(32)) + BigInt(this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n);
	}), s.prototype.readFloatLE = function(e, t) {
		return e >>>= 0, t || j(e, 4, this.length), n.read(this, e, !0, 23, 4);
	}, s.prototype.readFloatBE = function(e, t) {
		return e >>>= 0, t || j(e, 4, this.length), n.read(this, e, !1, 23, 4);
	}, s.prototype.readDoubleLE = function(e, t) {
		return e >>>= 0, t || j(e, 8, this.length), n.read(this, e, !0, 52, 8);
	}, s.prototype.readDoubleBE = function(e, t) {
		return e >>>= 0, t || j(e, 8, this.length), n.read(this, e, !1, 52, 8);
	};
	function ce(e, t, n, r, i, a) {
		if (!s.isBuffer(e)) throw TypeError("\"buffer\" argument must be a Buffer instance");
		if (t > i || t < a) throw RangeError("\"value\" argument is out of bounds");
		if (n + r > e.length) throw RangeError("Index out of range");
	}
	s.prototype.writeUintLE = s.prototype.writeUIntLE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, n >>>= 0, !r) {
			let r = 2 ** (8 * n) - 1;
			ce(this, e, t, n, r, 0);
		}
		let i = 1, a = 0;
		for (this[t] = e & 255; ++a < n && (i *= 256);) this[t + a] = e / i & 255;
		return t + n;
	}, s.prototype.writeUintBE = s.prototype.writeUIntBE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, n >>>= 0, !r) {
			let r = 2 ** (8 * n) - 1;
			ce(this, e, t, n, r, 0);
		}
		let i = n - 1, a = 1;
		for (this[t + i] = e & 255; --i >= 0 && (a *= 256);) this[t + i] = e / a & 255;
		return t + n;
	}, s.prototype.writeUint8 = s.prototype.writeUInt8 = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
	}, s.prototype.writeUint16LE = s.prototype.writeUInt16LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 2, 65535, 0), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
	}, s.prototype.writeUint16BE = s.prototype.writeUInt16BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
	}, s.prototype.writeUint32LE = s.prototype.writeUInt32LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 4, 4294967295, 0), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
	}, s.prototype.writeUint32BE = s.prototype.writeUInt32BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 4, 4294967295, 0), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
	};
	function M(e, t, n, r, i) {
		pe(t, r, i, e, n, 7);
		let a = Number(t & BigInt(4294967295));
		e[n++] = a, a >>= 8, e[n++] = a, a >>= 8, e[n++] = a, a >>= 8, e[n++] = a;
		let o = Number(t >> BigInt(32) & BigInt(4294967295));
		return e[n++] = o, o >>= 8, e[n++] = o, o >>= 8, e[n++] = o, o >>= 8, e[n++] = o, n;
	}
	function N(e, t, n, r, i) {
		pe(t, r, i, e, n, 7);
		let a = Number(t & BigInt(4294967295));
		e[n + 7] = a, a >>= 8, e[n + 6] = a, a >>= 8, e[n + 5] = a, a >>= 8, e[n + 4] = a;
		let o = Number(t >> BigInt(32) & BigInt(4294967295));
		return e[n + 3] = o, o >>= 8, e[n + 2] = o, o >>= 8, e[n + 1] = o, o >>= 8, e[n] = o, n + 8;
	}
	s.prototype.writeBigUInt64LE = _e(function(e, t = 0) {
		return M(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
	}), s.prototype.writeBigUInt64BE = _e(function(e, t = 0) {
		return N(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
	}), s.prototype.writeIntLE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, !r) {
			let r = 2 ** (8 * n - 1);
			ce(this, e, t, n, r - 1, -r);
		}
		let i = 0, a = 1, o = 0;
		for (this[t] = e & 255; ++i < n && (a *= 256);) e < 0 && o === 0 && this[t + i - 1] !== 0 && (o = 1), this[t + i] = (e / a >> 0) - o & 255;
		return t + n;
	}, s.prototype.writeIntBE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, !r) {
			let r = 2 ** (8 * n - 1);
			ce(this, e, t, n, r - 1, -r);
		}
		let i = n - 1, a = 1, o = 0;
		for (this[t + i] = e & 255; --i >= 0 && (a *= 256);) e < 0 && o === 0 && this[t + i + 1] !== 0 && (o = 1), this[t + i] = (e / a >> 0) - o & 255;
		return t + n;
	}, s.prototype.writeInt8 = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
	}, s.prototype.writeInt16LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
	}, s.prototype.writeInt16BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
	}, s.prototype.writeInt32LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 4, 2147483647, -2147483648), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
	}, s.prototype.writeInt32BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || ce(this, e, t, 4, 2147483647, -2147483648), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
	}, s.prototype.writeBigInt64LE = _e(function(e, t = 0) {
		return M(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
	}), s.prototype.writeBigInt64BE = _e(function(e, t = 0) {
		return N(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
	});
	function P(e, t, n, r, i, a) {
		if (n + r > e.length || n < 0) throw RangeError("Index out of range");
	}
	function F(e, t, r, i, a) {
		return t = +t, r >>>= 0, a || P(e, t, r, 4, 34028234663852886e22, -34028234663852886e22), n.write(e, t, r, i, 23, 4), r + 4;
	}
	s.prototype.writeFloatLE = function(e, t, n) {
		return F(this, e, t, !0, n);
	}, s.prototype.writeFloatBE = function(e, t, n) {
		return F(this, e, t, !1, n);
	};
	function le(e, t, r, i, a) {
		return t = +t, r >>>= 0, a || P(e, t, r, 8, 17976931348623157e292, -17976931348623157e292), n.write(e, t, r, i, 52, 8), r + 8;
	}
	s.prototype.writeDoubleLE = function(e, t, n) {
		return le(this, e, t, !0, n);
	}, s.prototype.writeDoubleBE = function(e, t, n) {
		return le(this, e, t, !1, n);
	}, s.prototype.copy = function(e, t, n, r) {
		if (!s.isBuffer(e)) throw TypeError("argument should be a Buffer");
		if (n ||= 0, !r && r !== 0 && (r = this.length), t >= e.length && (t = e.length), t ||= 0, r > 0 && r < n && (r = n), r === n || e.length === 0 || this.length === 0) return 0;
		if (t < 0) throw RangeError("targetStart out of bounds");
		if (n < 0 || n >= this.length) throw RangeError("Index out of range");
		if (r < 0) throw RangeError("sourceEnd out of bounds");
		r > this.length && (r = this.length), e.length - t < r - n && (r = e.length - t + n);
		let i = r - n;
		return this === e && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(t, n, r) : Uint8Array.prototype.set.call(e, this.subarray(n, r), t), i;
	}, s.prototype.fill = function(e, t, n, r) {
		if (typeof e == "string") {
			if (typeof t == "string" ? (r = t, t = 0, n = this.length) : typeof n == "string" && (r = n, n = this.length), r !== void 0 && typeof r != "string") throw TypeError("encoding must be a string");
			if (typeof r == "string" && !s.isEncoding(r)) throw TypeError("Unknown encoding: " + r);
			if (e.length === 1) {
				let t = e.charCodeAt(0);
				(r === "utf8" && t < 128 || r === "latin1") && (e = t);
			}
		} else typeof e == "number" ? e &= 255 : typeof e == "boolean" && (e = Number(e));
		if (t < 0 || this.length < t || this.length < n) throw RangeError("Out of range index");
		if (n <= t) return this;
		t >>>= 0, n = n === void 0 ? this.length : n >>> 0, e ||= 0;
		let i;
		if (typeof e == "number") for (i = t; i < n; ++i) this[i] = e;
		else {
			let a = s.isBuffer(e) ? e : s.from(e, r), o = a.length;
			if (o === 0) throw TypeError("The value \"" + e + "\" is invalid for argument \"value\"");
			for (i = 0; i < n - t; ++i) this[i + t] = a[i % o];
		}
		return this;
	};
	var ue = {};
	function de(e, t, n) {
		ue[e] = class extends n {
			constructor() {
				super(), Object.defineProperty(this, "message", {
					value: t.apply(this, arguments),
					writable: !0,
					configurable: !0
				}), this.name = `${this.name} [${e}]`, this.stack, delete this.name;
			}
			get code() {
				return e;
			}
			set code(e) {
				Object.defineProperty(this, "code", {
					configurable: !0,
					enumerable: !0,
					value: e,
					writable: !0
				});
			}
			toString() {
				return `${this.name} [${e}]: ${this.message}`;
			}
		};
	}
	de("ERR_BUFFER_OUT_OF_BOUNDS", function(e) {
		return e ? `${e} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
	}, RangeError), de("ERR_INVALID_ARG_TYPE", function(e, t) {
		return `The "${e}" argument must be of type number. Received type ${typeof t}`;
	}, TypeError), de("ERR_OUT_OF_RANGE", function(e, t, n) {
		let r = `The value of "${e}" is out of range.`, i = n;
		return Number.isInteger(n) && Math.abs(n) > 2 ** 32 ? i = I(String(n)) : typeof n == "bigint" && (i = String(n), (n > BigInt(2) ** BigInt(32) || n < -(BigInt(2) ** BigInt(32))) && (i = I(i)), i += "n"), r += ` It must be ${t}. Received ${i}`, r;
	}, RangeError);
	function I(e) {
		let t = "", n = e.length, r = +(e[0] === "-");
		for (; n >= r + 4; n -= 3) t = `_${e.slice(n - 3, n)}${t}`;
		return `${e.slice(0, n)}${t}`;
	}
	function fe(e, t, n) {
		L(t, "offset"), (e[t] === void 0 || e[t + n] === void 0) && me(t, e.length - (n + 1));
	}
	function pe(e, t, n, r, i, a) {
		if (e > n || e < t) {
			let r = typeof t == "bigint" ? "n" : "", i;
			throw i = a > 3 ? t === 0 || t === BigInt(0) ? `>= 0${r} and < 2${r} ** ${(a + 1) * 8}${r}` : `>= -(2${r} ** ${(a + 1) * 8 - 1}${r}) and < 2 ** ${(a + 1) * 8 - 1}${r}` : `>= ${t}${r} and <= ${n}${r}`, new ue.ERR_OUT_OF_RANGE("value", i, e);
		}
		fe(r, i, a);
	}
	function L(e, t) {
		if (typeof e != "number") throw new ue.ERR_INVALID_ARG_TYPE(t, "number", e);
	}
	function me(e, t, n) {
		throw Math.floor(e) === e ? t < 0 ? new ue.ERR_BUFFER_OUT_OF_BOUNDS() : new ue.ERR_OUT_OF_RANGE(n || "offset", `>= ${+!!n} and <= ${t}`, e) : (L(e, n), new ue.ERR_OUT_OF_RANGE(n || "offset", "an integer", e));
	}
	var R = /[^+/0-9A-Za-z-_]/g;
	function z(e) {
		if (e = e.split("=")[0], e = e.trim().replace(R, ""), e.length < 2) return "";
		for (; e.length % 4 != 0;) e += "=";
		return e;
	}
	function he(e, t) {
		t ||= Infinity;
		let n, r = e.length, i = null, a = [];
		for (let o = 0; o < r; ++o) {
			if (n = e.charCodeAt(o), n > 55295 && n < 57344) {
				if (!i) {
					if (n > 56319) {
						(t -= 3) > -1 && a.push(239, 191, 189);
						continue;
					} else if (o + 1 === r) {
						(t -= 3) > -1 && a.push(239, 191, 189);
						continue;
					}
					i = n;
					continue;
				}
				if (n < 56320) {
					(t -= 3) > -1 && a.push(239, 191, 189), i = n;
					continue;
				}
				n = (i - 55296 << 10 | n - 56320) + 65536;
			} else i && (t -= 3) > -1 && a.push(239, 191, 189);
			if (i = null, n < 128) {
				if (--t < 0) break;
				a.push(n);
			} else if (n < 2048) {
				if ((t -= 2) < 0) break;
				a.push(n >> 6 | 192, n & 63 | 128);
			} else if (n < 65536) {
				if ((t -= 3) < 0) break;
				a.push(n >> 12 | 224, n >> 6 & 63 | 128, n & 63 | 128);
			} else if (n < 1114112) {
				if ((t -= 4) < 0) break;
				a.push(n >> 18 | 240, n >> 12 & 63 | 128, n >> 6 & 63 | 128, n & 63 | 128);
			} else throw Error("Invalid code point");
		}
		return a;
	}
	function ge(e) {
		let t = [];
		for (let n = 0; n < e.length; ++n) t.push(e.charCodeAt(n) & 255);
		return t;
	}
	function B(e, t) {
		let n, r, i, a = [];
		for (let o = 0; o < e.length && !((t -= 2) < 0); ++o) n = e.charCodeAt(o), r = n >> 8, i = n % 256, a.push(i), a.push(r);
		return a;
	}
	function V(e) {
		return t.toByteArray(z(e));
	}
	function H(e, t, n, r) {
		let i;
		for (i = 0; i < r && !(i + n >= t.length || i >= e.length); ++i) t[i + n] = e[i];
		return i;
	}
	function U(e, t) {
		return e instanceof t || e != null && e.constructor != null && e.constructor.name != null && e.constructor.name === t.name;
	}
	function W(e) {
		return e !== e;
	}
	var G = (function() {
		let e = "0123456789abcdef", t = Array(256);
		for (let n = 0; n < 16; ++n) {
			let r = n * 16;
			for (let i = 0; i < 16; ++i) t[r + i] = e[n] + e[i];
		}
		return t;
	})();
	function _e(e) {
		return typeof BigInt > "u" ? ve : e;
	}
	function ve() {
		throw Error("BigInt not supported");
	}
})), p = f();
function m(e) {
	return e.replace(/\\/g, "/").replace(/^\.\//, "");
}
function h(e) {
	let t = new Map(e.map((e) => [e.id, e])), n = /* @__PURE__ */ new Set(), r = [], i = (e, a) => {
		if (!n.has(e.id)) {
			if (a.has(e.id)) throw Error(`dependency cycle involving ${e.id}`);
			a.add(e.id);
			for (let n of e.deps) {
				let r = t.get(n);
				if (!r) throw Error(`${e.id} depends on unknown feature ${n}`);
				i(r, a);
			}
			a.delete(e.id), n.add(e.id), r.push(e);
		}
	};
	for (let t of e) i(t, /* @__PURE__ */ new Set());
	return r;
}
function g(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = m(n.path), r = t.get(e);
		t.set(e, r ? {
			path: n.path,
			content: `${r.content.trimEnd()}\n\n${n.content}`
		} : n);
	}
	return [...t.values()];
}
function _(e, t) {
	let n = new Set(t.files.map(m)), r = [];
	for (let i of e) {
		let e = m(i.path);
		e.startsWith("tests/") || e.includes("/tests/") ? r.push(`${e}: writes into the frozen IR (tests/)`) : n.has(e) || r.push(`${e}: outside the ownership boundary of ${t.id} (${[...n].join(", ")})`);
	}
	return r;
}
function v(e) {
	let t = new Set(e.features.map((e) => e.id)), n = /* @__PURE__ */ new Map();
	for (let t of e.features) {
		let e = /^F?\d+/i.exec(t.id)?.[0]?.toUpperCase();
		e && n.set(e, n.has(e) ? null : t.id);
	}
	let r = (e) => {
		if (t.has(e)) return e;
		let r = /^F?\d+/i.exec(e.trim())?.[0]?.toUpperCase();
		return (r ? n.get(r) : void 0) ?? null;
	};
	for (let t of e.features) t.deps = [...new Set((t.deps ?? []).map(r).filter((e) => !!e && e !== t.id))];
	for (let t of e.features) {
		t.files = [...new Set(t.files.map(m).filter((e) => e.startsWith("src/")))];
		let e = m(t.testFile || "");
		if (!e.startsWith("tests/")) {
			let n = (t.name || t.id).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "feature";
			e = `tests/${t.id.toLowerCase().replace(/[^a-z0-9.]+/g, "-")}-${n}.test.ts`;
		}
		t.testFile = e, t.stubs = g(t.stubs ?? []);
		let n = new Set(t.stubs.map((e) => m(e.path)));
		for (let e of t.files) {
			let r = m(e);
			if (!n.has(r)) {
				let e = `__rhaStub_${t.id.replace(/\W/g, "_")}`;
				t.stubs.push({
					path: r,
					content: [
						`/** auto-stub for ${r} — mechanical fill for missing interface */`,
						`export function ${e}(): never {`,
						"  throw new Error('stub: not implemented');",
						"}",
						""
					].join("\n")
				}), n.add(r);
			}
		}
		t.stubs = t.stubs.filter((e) => t.files.map(m).includes(m(e.path)));
	}
	b(e);
}
function y(e) {
	let t = /^F?\d+/i.exec(e);
	return t ? t[0] : null;
}
function b(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	for (let r of e.features) {
		t.set(r.id, r.id);
		let e = y(r.id);
		e && (n.has(e) ? n.set(e, null) : n.set(e, r.id));
	}
	let r = (e) => {
		if (t.has(e)) return t.get(e);
		if (n.has(e) && n.get(e) != null) return n.get(e);
		let r = y(e);
		return r && n.has(r) && n.get(r) != null ? n.get(r) : null;
	};
	for (let t of e.features) {
		let e = [], n = /* @__PURE__ */ new Set();
		for (let i of t.deps ?? []) {
			let a = r(i) ?? i;
			a !== t.id && (n.has(a) || (n.add(a), e.push(a)));
		}
		t.deps = e;
	}
}
function x(e, t) {
	let n = new Set(t), r = /* @__PURE__ */ new Set();
	for (let t of e) for (let e of n) (t.startsWith(`${e}:`) || t.startsWith(`${e} `) || t.includes(` ${e} `) || t.includes(` ${e}:`) || t.endsWith(` ${e}`) || t.includes(`both ${e} `) || t.includes(`and ${e}`)) && r.add(e);
	return [...r];
}
function S(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e.features) n.has(r.id) && t.push(`duplicate feature id ${r.id}`), n.add(r.id);
	for (let r of e.features) {
		for (let e of r.deps) n.has(e) || t.push(`${r.id} depends on unknown ${e}`);
		r.files.length === 0 && t.push(`${r.id} owns no implementation files`);
		for (let e of r.files) m(e).startsWith("src/") || t.push(`${r.id}: file ${e} must live under src/`);
		m(r.testFile).startsWith("tests/") || t.push(`${r.id}: test file must live under tests/`);
		let e = new Set(r.stubs.map((e) => m(e.path)));
		for (let n of r.files) e.has(m(n)) || t.push(`${r.id}: no interface stub for owned file ${n}`);
		for (let e of r.stubs) r.files.map(m).includes(m(e.path)) || t.push(`${r.id}: stub ${e.path} is not an owned file`);
		let i = /* @__PURE__ */ new Set();
		for (let e of r.stubs) {
			let n = m(e.path);
			i.has(n) && t.push(`${r.id}: duplicate stub for ${n} — ONE file must have ONE stub entry; merge all of the file's types/classes into a single stub content, each type imported or defined in-file`), i.add(n);
		}
	}
	let r = /* @__PURE__ */ new Map();
	for (let n of e.features) for (let e of n.files) {
		let i = m(e);
		r.has(i) && t.push(`file ${i} owned by both ${r.get(i)} and ${n.id}`), r.set(i, n.id);
	}
	try {
		h(e.features);
	} catch (e) {
		t.push(e.message);
	}
	return t;
}
function C(e) {
	let t = [];
	return /from ['"]vitest['"]/.test(e) || t.push("does not import from vitest"), /\bdescribe\s*\(/.test(e) || t.push("has no describe block"), /\bit\s*\(/.test(e) || t.push("has no test cases"), t;
}
//#endregion
//#region src/core/bounded.ts
var w = 20, T = 4, E = 2;
function ee(e) {
	return Math.max(3, Math.ceil(.05 * e));
}
async function te(e) {
	let t = e.maxPasses ?? w, n = e.stallLimit ?? E, r = e.progressStall ?? T, i = e.metric ?? ((e) => e.length), a = await e.measure(), o = e.signature(a), s = i(a), c = s, l = 0, u = 0, d = 0, f = !1;
	for (; a.length > 0 && d < t;) {
		if (e.abort?.()) return {
			errors: a,
			passes: d,
			stalled: !1
		};
		if (d++, await e.repair(a, d), e.abort?.()) return a = await e.measure(), {
			errors: a,
			passes: d,
			stalled: !1
		};
		a = await e.measure();
		let t = e.signature(a);
		l = t === o ? l + 1 : 0, o = t;
		let p = i(a);
		p < s && (s = p);
		let m = ee(c);
		if (s <= c - m ? (c = s, u = 0) : u++, l >= n || u >= r) {
			if (e.onStall && !f && (f = !0, await e.onStall(a, d))) {
				if (a = await e.measure(), !a.length) return {
					errors: a,
					passes: d,
					stalled: !1
				};
				o = e.signature(a), s = i(a), c = s, l = 0, u = 0;
				continue;
			}
			return {
				errors: a,
				passes: d,
				stalled: !0
			};
		}
	}
	return {
		errors: a,
		passes: d,
		stalled: !1
	};
}
//#endregion
//#region src/core/irScaffold.ts
var ne = {
	behavior: "",
	edge: "edge: ",
	integration: "integration: "
};
function re(e) {
	let t = e.trim().replace(/\.ts$/, "").replace(/^\.\//, "");
	return t.startsWith("src/") && (t = "../" + t), t;
}
function D(e, t, n) {
	return O(e, t, n).content;
}
function O(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = re(e.from);
		if (t.startsWith("../src/")) {
			r.has(t) || r.set(t, /* @__PURE__ */ new Set());
			for (let n of e.symbols) {
				let e = n.trim();
				/^[A-Za-z_$][\w$]*$/.test(e) && r.get(t).add(e);
			}
		}
	}
	let i = [];
	i.push("import { describe, it, expect } from 'vitest';");
	for (let [e, t] of r) t.size && i.push(`import { ${[...t].join(", ")} } from '${e}';`);
	let a = {
		start: 1,
		end: i.length
	};
	i.push(""), i.push(`describe('${e.id}: ${e.name.replace(/'/g, "\\'")}', () => {`);
	let o = [];
	return n.forEach((e, t) => {
		let n = ne[e.kind] ?? "", r = e.name.trim().replace(/\\/g, "\\\\").replace(/'/g, "\\'");
		n && !r.startsWith(n) && (r = n + r);
		let a = /\bawait\b/.test(e.body) ? "async " : "", s = i.length + 1;
		i.push(`  it('${r}', ${a}() => {`);
		for (let t of e.body.replace(/\r\n/g, "\n").split("\n")) i.push(t.trim() ? "    " + t : "");
		i.push("  });"), o.push({
			index: t,
			name: e.name,
			kind: e.kind,
			start: s,
			end: i.length
		}), i.push("");
	}), i.push("});"), i.push(""), {
		content: i.join("\n"),
		importRange: a,
		caseRanges: o
	};
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/keywords.js
var k;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e._abstract = 1] = "_abstract", e[e._accessor = 2] = "_accessor", e[e._as = 3] = "_as", e[e._assert = 4] = "_assert", e[e._asserts = 5] = "_asserts", e[e._async = 6] = "_async", e[e._await = 7] = "_await", e[e._checks = 8] = "_checks", e[e._constructor = 9] = "_constructor", e[e._declare = 10] = "_declare", e[e._enum = 11] = "_enum", e[e._exports = 12] = "_exports", e[e._from = 13] = "_from", e[e._get = 14] = "_get", e[e._global = 15] = "_global", e[e._implements = 16] = "_implements", e[e._infer = 17] = "_infer", e[e._interface = 18] = "_interface", e[e._is = 19] = "_is", e[e._keyof = 20] = "_keyof", e[e._mixins = 21] = "_mixins", e[e._module = 22] = "_module", e[e._namespace = 23] = "_namespace", e[e._of = 24] = "_of", e[e._opaque = 25] = "_opaque", e[e._out = 26] = "_out", e[e._override = 27] = "_override", e[e._private = 28] = "_private", e[e._protected = 29] = "_protected", e[e._proto = 30] = "_proto", e[e._public = 31] = "_public", e[e._readonly = 32] = "_readonly", e[e._require = 33] = "_require", e[e._satisfies = 34] = "_satisfies", e[e._set = 35] = "_set", e[e._static = 36] = "_static", e[e._symbol = 37] = "_symbol", e[e._type = 38] = "_type", e[e._unique = 39] = "_unique", e[e._using = 40] = "_using";
})(k ||= {});
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/types.js
/* istanbul ignore file */
var A;
(function(e) {
	e[e.PRECEDENCE_MASK = 15] = "PRECEDENCE_MASK", e[e.IS_KEYWORD = 16] = "IS_KEYWORD", e[e.IS_ASSIGN = 32] = "IS_ASSIGN", e[e.IS_RIGHT_ASSOCIATIVE = 64] = "IS_RIGHT_ASSOCIATIVE", e[e.IS_PREFIX = 128] = "IS_PREFIX", e[e.IS_POSTFIX = 256] = "IS_POSTFIX", e[e.IS_EXPRESSION_START = 512] = "IS_EXPRESSION_START", e[e.num = 512] = "num", e[e.bigint = 1536] = "bigint", e[e.decimal = 2560] = "decimal", e[e.regexp = 3584] = "regexp", e[e.string = 4608] = "string", e[e.name = 5632] = "name", e[e.eof = 6144] = "eof", e[e.bracketL = 7680] = "bracketL", e[e.bracketR = 8192] = "bracketR", e[e.braceL = 9728] = "braceL", e[e.braceBarL = 10752] = "braceBarL", e[e.braceR = 11264] = "braceR", e[e.braceBarR = 12288] = "braceBarR", e[e.parenL = 13824] = "parenL", e[e.parenR = 14336] = "parenR", e[e.comma = 15360] = "comma", e[e.semi = 16384] = "semi", e[e.colon = 17408] = "colon", e[e.doubleColon = 18432] = "doubleColon", e[e.dot = 19456] = "dot", e[e.question = 20480] = "question", e[e.questionDot = 21504] = "questionDot", e[e.arrow = 22528] = "arrow", e[e.template = 23552] = "template", e[e.ellipsis = 24576] = "ellipsis", e[e.backQuote = 25600] = "backQuote", e[e.dollarBraceL = 27136] = "dollarBraceL", e[e.at = 27648] = "at", e[e.hash = 29184] = "hash", e[e.eq = 29728] = "eq", e[e.assign = 30752] = "assign", e[e.preIncDec = 32640] = "preIncDec", e[e.postIncDec = 33664] = "postIncDec", e[e.bang = 34432] = "bang", e[e.tilde = 35456] = "tilde", e[e.pipeline = 35841] = "pipeline", e[e.nullishCoalescing = 36866] = "nullishCoalescing", e[e.logicalOR = 37890] = "logicalOR", e[e.logicalAND = 38915] = "logicalAND", e[e.bitwiseOR = 39940] = "bitwiseOR", e[e.bitwiseXOR = 40965] = "bitwiseXOR", e[e.bitwiseAND = 41990] = "bitwiseAND", e[e.equality = 43015] = "equality", e[e.lessThan = 44040] = "lessThan", e[e.greaterThan = 45064] = "greaterThan", e[e.relationalOrEqual = 46088] = "relationalOrEqual", e[e.bitShiftL = 47113] = "bitShiftL", e[e.bitShiftR = 48137] = "bitShiftR", e[e.plus = 49802] = "plus", e[e.minus = 50826] = "minus", e[e.modulo = 51723] = "modulo", e[e.star = 52235] = "star", e[e.slash = 53259] = "slash", e[e.exponent = 54348] = "exponent", e[e.jsxName = 55296] = "jsxName", e[e.jsxText = 56320] = "jsxText", e[e.jsxEmptyText = 57344] = "jsxEmptyText", e[e.jsxTagStart = 58880] = "jsxTagStart", e[e.jsxTagEnd = 59392] = "jsxTagEnd", e[e.typeParameterStart = 60928] = "typeParameterStart", e[e.nonNullAssertion = 61440] = "nonNullAssertion", e[e._break = 62480] = "_break", e[e._case = 63504] = "_case", e[e._catch = 64528] = "_catch", e[e._continue = 65552] = "_continue", e[e._debugger = 66576] = "_debugger", e[e._default = 67600] = "_default", e[e._do = 68624] = "_do", e[e._else = 69648] = "_else", e[e._finally = 70672] = "_finally", e[e._for = 71696] = "_for", e[e._function = 73232] = "_function", e[e._if = 73744] = "_if", e[e._return = 74768] = "_return", e[e._switch = 75792] = "_switch", e[e._throw = 77456] = "_throw", e[e._try = 77840] = "_try", e[e._var = 78864] = "_var", e[e._let = 79888] = "_let", e[e._const = 80912] = "_const", e[e._while = 81936] = "_while", e[e._with = 82960] = "_with", e[e._new = 84496] = "_new", e[e._this = 85520] = "_this", e[e._super = 86544] = "_super", e[e._class = 87568] = "_class", e[e._extends = 88080] = "_extends", e[e._export = 89104] = "_export", e[e._import = 90640] = "_import", e[e._yield = 91664] = "_yield", e[e._null = 92688] = "_null", e[e._true = 93712] = "_true", e[e._false = 94736] = "_false", e[e._in = 95256] = "_in", e[e._instanceof = 96280] = "_instanceof", e[e._typeof = 97936] = "_typeof", e[e._void = 98960] = "_void", e[e._delete = 99984] = "_delete", e[e._async = 100880] = "_async", e[e._get = 101904] = "_get", e[e._set = 102928] = "_set", e[e._declare = 103952] = "_declare", e[e._readonly = 104976] = "_readonly", e[e._abstract = 106e3] = "_abstract", e[e._static = 107024] = "_static", e[e._public = 107536] = "_public", e[e._private = 108560] = "_private", e[e._protected = 109584] = "_protected", e[e._override = 110608] = "_override", e[e._as = 112144] = "_as", e[e._enum = 113168] = "_enum", e[e._type = 114192] = "_type", e[e._implements = 115216] = "_implements";
})(A ||= {});
function ie(e) {
	switch (e) {
		case A.num: return "num";
		case A.bigint: return "bigint";
		case A.decimal: return "decimal";
		case A.regexp: return "regexp";
		case A.string: return "string";
		case A.name: return "name";
		case A.eof: return "eof";
		case A.bracketL: return "[";
		case A.bracketR: return "]";
		case A.braceL: return "{";
		case A.braceBarL: return "{|";
		case A.braceR: return "}";
		case A.braceBarR: return "|}";
		case A.parenL: return "(";
		case A.parenR: return ")";
		case A.comma: return ",";
		case A.semi: return ";";
		case A.colon: return ":";
		case A.doubleColon: return "::";
		case A.dot: return ".";
		case A.question: return "?";
		case A.questionDot: return "?.";
		case A.arrow: return "=>";
		case A.template: return "template";
		case A.ellipsis: return "...";
		case A.backQuote: return "`";
		case A.dollarBraceL: return "${";
		case A.at: return "@";
		case A.hash: return "#";
		case A.eq: return "=";
		case A.assign: return "_=";
		case A.preIncDec: return "++/--";
		case A.postIncDec: return "++/--";
		case A.bang: return "!";
		case A.tilde: return "~";
		case A.pipeline: return "|>";
		case A.nullishCoalescing: return "??";
		case A.logicalOR: return "||";
		case A.logicalAND: return "&&";
		case A.bitwiseOR: return "|";
		case A.bitwiseXOR: return "^";
		case A.bitwiseAND: return "&";
		case A.equality: return "==/!=";
		case A.lessThan: return "<";
		case A.greaterThan: return ">";
		case A.relationalOrEqual: return "<=/>=";
		case A.bitShiftL: return "<<";
		case A.bitShiftR: return ">>/>>>";
		case A.plus: return "+";
		case A.minus: return "-";
		case A.modulo: return "%";
		case A.star: return "*";
		case A.slash: return "/";
		case A.exponent: return "**";
		case A.jsxName: return "jsxName";
		case A.jsxText: return "jsxText";
		case A.jsxEmptyText: return "jsxEmptyText";
		case A.jsxTagStart: return "jsxTagStart";
		case A.jsxTagEnd: return "jsxTagEnd";
		case A.typeParameterStart: return "typeParameterStart";
		case A.nonNullAssertion: return "nonNullAssertion";
		case A._break: return "break";
		case A._case: return "case";
		case A._catch: return "catch";
		case A._continue: return "continue";
		case A._debugger: return "debugger";
		case A._default: return "default";
		case A._do: return "do";
		case A._else: return "else";
		case A._finally: return "finally";
		case A._for: return "for";
		case A._function: return "function";
		case A._if: return "if";
		case A._return: return "return";
		case A._switch: return "switch";
		case A._throw: return "throw";
		case A._try: return "try";
		case A._var: return "var";
		case A._let: return "let";
		case A._const: return "const";
		case A._while: return "while";
		case A._with: return "with";
		case A._new: return "new";
		case A._this: return "this";
		case A._super: return "super";
		case A._class: return "class";
		case A._extends: return "extends";
		case A._export: return "export";
		case A._import: return "import";
		case A._yield: return "yield";
		case A._null: return "null";
		case A._true: return "true";
		case A._false: return "false";
		case A._in: return "in";
		case A._instanceof: return "instanceof";
		case A._typeof: return "typeof";
		case A._void: return "void";
		case A._delete: return "delete";
		case A._async: return "async";
		case A._get: return "get";
		case A._set: return "set";
		case A._declare: return "declare";
		case A._readonly: return "readonly";
		case A._abstract: return "abstract";
		case A._static: return "static";
		case A._public: return "public";
		case A._private: return "private";
		case A._protected: return "protected";
		case A._override: return "override";
		case A._as: return "as";
		case A._enum: return "enum";
		case A._type: return "type";
		case A._implements: return "implements";
		default: return "";
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/state.js
var ae = class {
	constructor(e, t, n) {
		this.startTokenIndex = e, this.endTokenIndex = t, this.isFunctionScope = n;
	}
}, oe = class {
	constructor(e, t, n, r, i, a, o, s, c, l, u, d, f) {
		this.potentialArrowAt = e, this.noAnonFunctionType = t, this.inDisallowConditionalTypesContext = n, this.tokensLength = r, this.scopesLength = i, this.pos = a, this.type = o, this.contextualKeyword = s, this.start = c, this.end = l, this.isType = u, this.scopeDepth = d, this.error = f;
	}
}, se = class e {
	constructor() {
		e.prototype.__init.call(this), e.prototype.__init2.call(this), e.prototype.__init3.call(this), e.prototype.__init4.call(this), e.prototype.__init5.call(this), e.prototype.__init6.call(this), e.prototype.__init7.call(this), e.prototype.__init8.call(this), e.prototype.__init9.call(this), e.prototype.__init10.call(this), e.prototype.__init11.call(this), e.prototype.__init12.call(this), e.prototype.__init13.call(this);
	}
	__init() {
		this.potentialArrowAt = -1;
	}
	__init2() {
		this.noAnonFunctionType = !1;
	}
	__init3() {
		this.inDisallowConditionalTypesContext = !1;
	}
	__init4() {
		this.tokens = [];
	}
	__init5() {
		this.scopes = [];
	}
	__init6() {
		this.pos = 0;
	}
	__init7() {
		this.type = A.eof;
	}
	__init8() {
		this.contextualKeyword = k.NONE;
	}
	__init9() {
		this.start = 0;
	}
	__init10() {
		this.end = 0;
	}
	__init11() {
		this.isType = !1;
	}
	__init12() {
		this.scopeDepth = 0;
	}
	__init13() {
		this.error = null;
	}
	snapshot() {
		return new oe(this.potentialArrowAt, this.noAnonFunctionType, this.inDisallowConditionalTypesContext, this.tokens.length, this.scopes.length, this.pos, this.type, this.contextualKeyword, this.start, this.end, this.isType, this.scopeDepth, this.error);
	}
	restoreFromSnapshot(e) {
		this.potentialArrowAt = e.potentialArrowAt, this.noAnonFunctionType = e.noAnonFunctionType, this.inDisallowConditionalTypesContext = e.inDisallowConditionalTypesContext, this.tokens.length = e.tokensLength, this.scopes.length = e.scopesLength, this.pos = e.pos, this.type = e.type, this.contextualKeyword = e.contextualKeyword, this.start = e.start, this.end = e.end, this.isType = e.isType, this.scopeDepth = e.scopeDepth, this.error = e.error;
	}
}, j;
(function(e) {
	e[e.backSpace = 8] = "backSpace", e[e.lineFeed = 10] = "lineFeed", e[e.tab = 9] = "tab", e[e.carriageReturn = 13] = "carriageReturn", e[e.shiftOut = 14] = "shiftOut", e[e.space = 32] = "space", e[e.exclamationMark = 33] = "exclamationMark", e[e.quotationMark = 34] = "quotationMark", e[e.numberSign = 35] = "numberSign", e[e.dollarSign = 36] = "dollarSign", e[e.percentSign = 37] = "percentSign", e[e.ampersand = 38] = "ampersand", e[e.apostrophe = 39] = "apostrophe", e[e.leftParenthesis = 40] = "leftParenthesis", e[e.rightParenthesis = 41] = "rightParenthesis", e[e.asterisk = 42] = "asterisk", e[e.plusSign = 43] = "plusSign", e[e.comma = 44] = "comma", e[e.dash = 45] = "dash", e[e.dot = 46] = "dot", e[e.slash = 47] = "slash", e[e.digit0 = 48] = "digit0", e[e.digit1 = 49] = "digit1", e[e.digit2 = 50] = "digit2", e[e.digit3 = 51] = "digit3", e[e.digit4 = 52] = "digit4", e[e.digit5 = 53] = "digit5", e[e.digit6 = 54] = "digit6", e[e.digit7 = 55] = "digit7", e[e.digit8 = 56] = "digit8", e[e.digit9 = 57] = "digit9", e[e.colon = 58] = "colon", e[e.semicolon = 59] = "semicolon", e[e.lessThan = 60] = "lessThan", e[e.equalsTo = 61] = "equalsTo", e[e.greaterThan = 62] = "greaterThan", e[e.questionMark = 63] = "questionMark", e[e.atSign = 64] = "atSign", e[e.uppercaseA = 65] = "uppercaseA", e[e.uppercaseB = 66] = "uppercaseB", e[e.uppercaseC = 67] = "uppercaseC", e[e.uppercaseD = 68] = "uppercaseD", e[e.uppercaseE = 69] = "uppercaseE", e[e.uppercaseF = 70] = "uppercaseF", e[e.uppercaseG = 71] = "uppercaseG", e[e.uppercaseH = 72] = "uppercaseH", e[e.uppercaseI = 73] = "uppercaseI", e[e.uppercaseJ = 74] = "uppercaseJ", e[e.uppercaseK = 75] = "uppercaseK", e[e.uppercaseL = 76] = "uppercaseL", e[e.uppercaseM = 77] = "uppercaseM", e[e.uppercaseN = 78] = "uppercaseN", e[e.uppercaseO = 79] = "uppercaseO", e[e.uppercaseP = 80] = "uppercaseP", e[e.uppercaseQ = 81] = "uppercaseQ", e[e.uppercaseR = 82] = "uppercaseR", e[e.uppercaseS = 83] = "uppercaseS", e[e.uppercaseT = 84] = "uppercaseT", e[e.uppercaseU = 85] = "uppercaseU", e[e.uppercaseV = 86] = "uppercaseV", e[e.uppercaseW = 87] = "uppercaseW", e[e.uppercaseX = 88] = "uppercaseX", e[e.uppercaseY = 89] = "uppercaseY", e[e.uppercaseZ = 90] = "uppercaseZ", e[e.leftSquareBracket = 91] = "leftSquareBracket", e[e.backslash = 92] = "backslash", e[e.rightSquareBracket = 93] = "rightSquareBracket", e[e.caret = 94] = "caret", e[e.underscore = 95] = "underscore", e[e.graveAccent = 96] = "graveAccent", e[e.lowercaseA = 97] = "lowercaseA", e[e.lowercaseB = 98] = "lowercaseB", e[e.lowercaseC = 99] = "lowercaseC", e[e.lowercaseD = 100] = "lowercaseD", e[e.lowercaseE = 101] = "lowercaseE", e[e.lowercaseF = 102] = "lowercaseF", e[e.lowercaseG = 103] = "lowercaseG", e[e.lowercaseH = 104] = "lowercaseH", e[e.lowercaseI = 105] = "lowercaseI", e[e.lowercaseJ = 106] = "lowercaseJ", e[e.lowercaseK = 107] = "lowercaseK", e[e.lowercaseL = 108] = "lowercaseL", e[e.lowercaseM = 109] = "lowercaseM", e[e.lowercaseN = 110] = "lowercaseN", e[e.lowercaseO = 111] = "lowercaseO", e[e.lowercaseP = 112] = "lowercaseP", e[e.lowercaseQ = 113] = "lowercaseQ", e[e.lowercaseR = 114] = "lowercaseR", e[e.lowercaseS = 115] = "lowercaseS", e[e.lowercaseT = 116] = "lowercaseT", e[e.lowercaseU = 117] = "lowercaseU", e[e.lowercaseV = 118] = "lowercaseV", e[e.lowercaseW = 119] = "lowercaseW", e[e.lowercaseX = 120] = "lowercaseX", e[e.lowercaseY = 121] = "lowercaseY", e[e.lowercaseZ = 122] = "lowercaseZ", e[e.leftCurlyBrace = 123] = "leftCurlyBrace", e[e.verticalBar = 124] = "verticalBar", e[e.rightCurlyBrace = 125] = "rightCurlyBrace", e[e.tilde = 126] = "tilde", e[e.nonBreakingSpace = 160] = "nonBreakingSpace", e[e.oghamSpaceMark = 5760] = "oghamSpaceMark", e[e.lineSeparator = 8232] = "lineSeparator", e[e.paragraphSeparator = 8233] = "paragraphSeparator";
})(j ||= {});
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/base.js
var ce, M, N, P, F, le;
function ue() {
	return le++;
}
function de(e) {
	if ("pos" in e) {
		let t = fe(e.pos);
		e.message += ` (${t.line}:${t.column})`, e.loc = t;
	}
	return e;
}
var I = class {
	constructor(e, t) {
		this.line = e, this.column = t;
	}
};
function fe(e) {
	let t = 1, n = 1;
	for (let r = 0; r < e; r++) F.charCodeAt(r) === j.lineFeed ? (t++, n = 1) : n++;
	return new I(t, n);
}
function pe(e, t, n, r) {
	F = e, P = new se(), le = 1, ce = t, M = n, N = r;
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/util.js
function L(e) {
	return P.contextualKeyword === e;
}
function me(e) {
	let t = Re();
	return t.type === A.name && t.contextualKeyword === e;
}
function R(e) {
	return P.contextualKeyword === e && Y(A.name);
}
function z(e) {
	R(e) || W();
}
function he() {
	return X(A.eof) || X(A.braceR) || ge();
}
function ge() {
	let e = P.tokens[P.tokens.length - 1], t = e ? e.end : 0;
	for (let e = t; e < P.start; e++) {
		let t = F.charCodeAt(e);
		if (t === j.lineFeed || t === j.carriageReturn || t === 8232 || t === 8233) return !0;
	}
	return !1;
}
function B() {
	let e = ze();
	for (let t = P.end; t < e; t++) {
		let e = F.charCodeAt(t);
		if (e === j.lineFeed || e === j.carriageReturn || e === 8232 || e === 8233) return !0;
	}
	return !1;
}
function V() {
	return Y(A.semi) || he();
}
function H() {
	V() || W("Unexpected token, expected \";\"");
}
function U(e) {
	Y(e) || W(`Unexpected token, expected "${ie(e)}"`);
}
function W(e = "Unexpected token", t = P.start) {
	if (P.error) return;
	let n = SyntaxError(e);
	n.pos = t, P.error = n, P.pos = F.length, qe(A.eof);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/util/whitespace.js
var G = [
	9,
	11,
	12,
	j.space,
	j.nonBreakingSpace,
	j.oghamSpaceMark,
	8192,
	8193,
	8194,
	8195,
	8196,
	8197,
	8198,
	8199,
	8200,
	8201,
	8202,
	8239,
	8287,
	12288,
	65279
], _e = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g, ve = /* @__PURE__ */ new Uint8Array(65536);
for (let e of G) ve[e] = 1;
//#endregion
//#region node_modules/sucrase/dist/esm/parser/util/identifier.js
function ye(e) {
	if (e < 48) return e === 36;
	if (e < 58) return !0;
	if (e < 65) return !1;
	if (e < 91) return !0;
	if (e < 97) return e === 95;
	if (e < 123) return !0;
	if (e < 128) return !1;
	throw Error("Should not be called with non-ASCII char code.");
}
var be = /* @__PURE__ */ new Uint8Array(65536);
for (let e = 0; e < 128; e++) be[e] = +!!ye(e);
for (let e = 128; e < 65536; e++) be[e] = 1;
for (let e of G) be[e] = 0;
be[8232] = 0, be[8233] = 0;
var K = be.slice();
for (let e = j.digit0; e <= j.digit9; e++) K[e] = 0;
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/readWordTree.js
var xe = new Int32Array([
	-1,
	27,
	783,
	918,
	1755,
	2376,
	2862,
	3483,
	-1,
	3699,
	-1,
	4617,
	4752,
	4833,
	5130,
	5508,
	5940,
	-1,
	6480,
	6939,
	7749,
	8181,
	8451,
	8613,
	-1,
	8829,
	-1,
	-1,
	-1,
	54,
	243,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	432,
	-1,
	-1,
	-1,
	675,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	81,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	108,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	135,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	162,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	189,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	216,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._abstract << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	270,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	297,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	324,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	351,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	378,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	405,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._accessor << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._as << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	459,
	-1,
	-1,
	-1,
	-1,
	-1,
	594,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	486,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	513,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	540,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._assert << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	567,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._asserts << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	621,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	648,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._async << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	702,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	729,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	756,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._await << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	810,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	837,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	864,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	891,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._break << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	945,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1107,
	-1,
	-1,
	-1,
	1242,
	-1,
	-1,
	1350,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	972,
	1026,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	999,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._case << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1053,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1080,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._catch << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1134,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1161,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1188,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1215,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._checks << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1269,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1296,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1323,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._class << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1377,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1404,
	1620,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1431,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._const << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1458,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1485,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1512,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1539,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1566,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1593,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._constructor << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1647,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1674,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1701,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1728,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._continue << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1782,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2349,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1809,
	1971,
	-1,
	-1,
	2106,
	-1,
	-1,
	-1,
	-1,
	-1,
	2241,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1836,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1863,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1890,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1917,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1944,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._debugger << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	1998,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2025,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2052,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2079,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._declare << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2133,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2160,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2187,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2214,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._default << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2268,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2295,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2322,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._delete << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._do << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2403,
	-1,
	2484,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2565,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2430,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2457,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._else << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2511,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2538,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._enum << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2592,
	-1,
	-1,
	-1,
	2727,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2619,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2646,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2673,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._export << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2700,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._exports << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2754,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2781,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2808,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2835,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._extends << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2889,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2997,
	-1,
	-1,
	-1,
	-1,
	-1,
	3159,
	-1,
	-1,
	3213,
	-1,
	-1,
	3294,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2916,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2943,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	2970,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._false << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3024,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3051,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3078,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3105,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3132,
	-1,
	(A._finally << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3186,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._for << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3240,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3267,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._from << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3321,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3348,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3375,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3402,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3429,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3456,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._function << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3510,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3564,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3537,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._get << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3591,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3618,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3645,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3672,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._global << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3726,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3753,
	4077,
	-1,
	-1,
	-1,
	-1,
	4590,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._if << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3780,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3807,
	-1,
	-1,
	3996,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3834,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3861,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3888,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3915,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3942,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	3969,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._implements << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4023,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4050,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._import << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._in << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4104,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4185,
	4401,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4131,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4158,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._infer << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4212,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4239,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4266,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4293,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4320,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4347,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4374,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._instanceof << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4428,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4455,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4482,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4509,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4536,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4563,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._interface << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._is << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4644,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4671,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4698,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4725,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._keyof << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4779,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4806,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._let << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4860,
	-1,
	-1,
	-1,
	-1,
	-1,
	4995,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4887,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4914,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4941,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	4968,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._mixins << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5022,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5049,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5076,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5103,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._module << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5157,
	-1,
	-1,
	-1,
	5373,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5427,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5184,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5211,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5238,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5265,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5292,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5319,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5346,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._namespace << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5400,
	-1,
	-1,
	-1,
	(A._new << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5454,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5481,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._null << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5535,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5562,
	-1,
	-1,
	-1,
	-1,
	5697,
	5751,
	-1,
	-1,
	-1,
	-1,
	k._of << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5589,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5616,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5643,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5670,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._opaque << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5724,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._out << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5778,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5805,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5832,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5859,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5886,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5913,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._override << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5967,
	-1,
	-1,
	6345,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	5994,
	-1,
	-1,
	-1,
	-1,
	-1,
	6129,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6021,
	-1,
	-1,
	-1,
	-1,
	-1,
	6048,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6075,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6102,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._private << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6156,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6183,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6318,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6210,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6237,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6264,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6291,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._protected << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._proto << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6372,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6399,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6426,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6453,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._public << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6507,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6534,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6696,
	-1,
	-1,
	6831,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6561,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6588,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6615,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6642,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6669,
	-1,
	k._readonly << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6723,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6750,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6777,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6804,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._require << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6858,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6885,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6912,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._return << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6966,
	-1,
	-1,
	-1,
	7182,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7236,
	7371,
	-1,
	7479,
	-1,
	7614,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	6993,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7020,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7047,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7074,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7101,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7128,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7155,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._satisfies << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7209,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._set << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7263,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7290,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7317,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7344,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._static << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7398,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7425,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7452,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._super << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7506,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7533,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7560,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7587,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._switch << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7641,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7668,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7695,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7722,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._symbol << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7776,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7938,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8046,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7803,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7857,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7830,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._this << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7884,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7911,
	-1,
	-1,
	-1,
	(A._throw << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7965,
	-1,
	-1,
	-1,
	8019,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	7992,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._true << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._try << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8073,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8100,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._type << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8127,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8154,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._typeof << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8208,
	-1,
	-1,
	-1,
	-1,
	8343,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8235,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8262,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8289,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8316,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._unique << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8370,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8397,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8424,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	k._using << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8478,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8532,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8505,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._var << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8559,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8586,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._void << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8640,
	8748,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8667,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8694,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8721,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._while << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8775,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8802,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._with << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8856,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8883,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8910,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8937,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(A._yield << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1
]);
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/readWord.js
function Se() {
	let e = 0, t = 0, n = P.pos;
	for (; n < F.length && (t = F.charCodeAt(n), !(t < j.lowercaseA || t > j.lowercaseZ));) {
		let r = xe[e + (t - j.lowercaseA) + 1];
		if (r === -1) break;
		e = r, n++;
	}
	let r = xe[e];
	if (r > -1 && !be[t]) {
		P.pos = n, r & 1 ? qe(r >>> 1) : qe(A.name, r >>> 1);
		return;
	}
	for (; n < F.length;) {
		let e = F.charCodeAt(n);
		if (be[e]) n++;
		else if (e === j.backslash) {
			if (n += 2, F.charCodeAt(n) === j.leftCurlyBrace) {
				for (; n < F.length && F.charCodeAt(n) !== j.rightCurlyBrace;) n++;
				n++;
			}
		} else if (e === j.atSign && F.charCodeAt(n + 1) === j.atSign) n += 2;
		else break;
	}
	P.pos = n, qe(A.name);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/index.js
var q;
(function(e) {
	e[e.Access = 0] = "Access", e[e.ExportAccess = 1] = "ExportAccess", e[e.TopLevelDeclaration = 2] = "TopLevelDeclaration", e[e.FunctionScopedDeclaration = 3] = "FunctionScopedDeclaration", e[e.BlockScopedDeclaration = 4] = "BlockScopedDeclaration", e[e.ObjectShorthandTopLevelDeclaration = 5] = "ObjectShorthandTopLevelDeclaration", e[e.ObjectShorthandFunctionScopedDeclaration = 6] = "ObjectShorthandFunctionScopedDeclaration", e[e.ObjectShorthandBlockScopedDeclaration = 7] = "ObjectShorthandBlockScopedDeclaration", e[e.ObjectShorthand = 8] = "ObjectShorthand", e[e.ImportDeclaration = 9] = "ImportDeclaration", e[e.ObjectKey = 10] = "ObjectKey", e[e.ImportAccess = 11] = "ImportAccess";
})(q ||= {});
var Ce;
(function(e) {
	e[e.NoChildren = 0] = "NoChildren", e[e.OneChild = 1] = "OneChild", e[e.StaticChildren = 2] = "StaticChildren", e[e.KeyAfterPropSpread = 3] = "KeyAfterPropSpread";
})(Ce ||= {});
function we(e) {
	let t = e.identifierRole;
	return t === q.TopLevelDeclaration || t === q.FunctionScopedDeclaration || t === q.BlockScopedDeclaration || t === q.ObjectShorthandTopLevelDeclaration || t === q.ObjectShorthandFunctionScopedDeclaration || t === q.ObjectShorthandBlockScopedDeclaration;
}
function Te(e) {
	let t = e.identifierRole;
	return t === q.FunctionScopedDeclaration || t === q.BlockScopedDeclaration || t === q.ObjectShorthandFunctionScopedDeclaration || t === q.ObjectShorthandBlockScopedDeclaration;
}
function Ee(e) {
	let t = e.identifierRole;
	return t === q.TopLevelDeclaration || t === q.ObjectShorthandTopLevelDeclaration || t === q.ImportDeclaration;
}
function De(e) {
	let t = e.identifierRole;
	return t === q.TopLevelDeclaration || t === q.BlockScopedDeclaration || t === q.ObjectShorthandTopLevelDeclaration || t === q.ObjectShorthandBlockScopedDeclaration;
}
function Oe(e) {
	let t = e.identifierRole;
	return t === q.FunctionScopedDeclaration || t === q.ObjectShorthandFunctionScopedDeclaration;
}
function ke(e) {
	return e.identifierRole === q.ObjectShorthandTopLevelDeclaration || e.identifierRole === q.ObjectShorthandBlockScopedDeclaration || e.identifierRole === q.ObjectShorthandFunctionScopedDeclaration;
}
var Ae = class {
	constructor() {
		this.type = P.type, this.contextualKeyword = P.contextualKeyword, this.start = P.start, this.end = P.end, this.scopeDepth = P.scopeDepth, this.isType = P.isType, this.identifierRole = null, this.jsxRole = null, this.shadowsGlobal = !1, this.isAsyncOperation = !1, this.contextId = null, this.rhsEndIndex = null, this.isExpression = !1, this.numNullishCoalesceStarts = 0, this.numNullishCoalesceEnds = 0, this.isOptionalChainStart = !1, this.isOptionalChainEnd = !1, this.subscriptStartIndex = null, this.nullishStartIndex = null;
	}
};
function J() {
	P.tokens.push(new Ae()), He();
}
function je() {
	P.tokens.push(new Ae()), P.start = P.pos, ft();
}
function Me() {
	P.type === A.assign && --P.pos, st();
}
function Ne(e) {
	for (let t = P.tokens.length - e; t < P.tokens.length; t++) P.tokens[t].isType = !0;
	let t = P.isType;
	return P.isType = !0, t;
}
function Pe(e) {
	P.isType = e;
}
function Y(e) {
	return X(e) ? (J(), !0) : !1;
}
function Fe(e) {
	let t = P.isType;
	P.isType = !0, Y(e), P.isType = t;
}
function X(e) {
	return P.type === e;
}
function Ie() {
	let e = P.snapshot();
	J();
	let t = P.type;
	return P.restoreFromSnapshot(e), t;
}
var Le = class {
	constructor(e, t) {
		this.type = e, this.contextualKeyword = t;
	}
};
function Re() {
	let e = P.snapshot();
	J();
	let t = P.type, n = P.contextualKeyword;
	return P.restoreFromSnapshot(e), new Le(t, n);
}
function ze() {
	return Be(P.pos);
}
function Be(e) {
	return _e.lastIndex = e, e + _e.exec(F)[0].length;
}
function Ve() {
	return F.charCodeAt(ze());
}
function He() {
	if (Ke(), P.start = P.pos, P.pos >= F.length) {
		let e = P.tokens;
		e.length >= 2 && e[e.length - 1].start >= F.length && e[e.length - 2].start >= F.length && W("Unexpectedly reached the end of input."), qe(A.eof);
		return;
	}
	Ue(F.charCodeAt(P.pos));
}
function Ue(e) {
	K[e] || e === j.backslash || e === j.atSign && F.charCodeAt(P.pos + 1) === j.atSign ? Se() : at(e);
}
function We() {
	for (; F.charCodeAt(P.pos) !== j.asterisk || F.charCodeAt(P.pos + 1) !== j.slash;) if (P.pos++, P.pos > F.length) {
		W("Unterminated comment", P.pos - 2);
		return;
	}
	P.pos += 2;
}
function Ge(e) {
	let t = F.charCodeAt(P.pos += e);
	if (P.pos < F.length) for (; t !== j.lineFeed && t !== j.carriageReturn && t !== j.lineSeparator && t !== j.paragraphSeparator && ++P.pos < F.length;) t = F.charCodeAt(P.pos);
}
function Ke() {
	for (; P.pos < F.length;) {
		let e = F.charCodeAt(P.pos);
		switch (e) {
			case j.carriageReturn: F.charCodeAt(P.pos + 1) === j.lineFeed && ++P.pos;
			case j.lineFeed:
			case j.lineSeparator:
			case j.paragraphSeparator:
				++P.pos;
				break;
			case j.slash:
				switch (F.charCodeAt(P.pos + 1)) {
					case j.asterisk:
						P.pos += 2, We();
						break;
					case j.slash:
						Ge(2);
						break;
					default: return;
				}
				break;
			default: if (ve[e]) ++P.pos;
			else return;
		}
	}
}
function qe(e, t = k.NONE) {
	P.end = P.pos, P.type = e, P.contextualKeyword = t;
}
function Je() {
	let e = F.charCodeAt(P.pos + 1);
	if (e >= j.digit0 && e <= j.digit9) {
		ut(!0);
		return;
	}
	e === j.dot && F.charCodeAt(P.pos + 2) === j.dot ? (P.pos += 3, qe(A.ellipsis)) : (++P.pos, qe(A.dot));
}
function Ye() {
	F.charCodeAt(P.pos + 1) === j.equalsTo ? ot(A.assign, 2) : ot(A.slash, 1);
}
function Xe(e) {
	let t = e === j.asterisk ? A.star : A.modulo, n = 1, r = F.charCodeAt(P.pos + 1);
	e === j.asterisk && r === j.asterisk && (n++, r = F.charCodeAt(P.pos + 2), t = A.exponent), r === j.equalsTo && F.charCodeAt(P.pos + 2) !== j.greaterThan && (n++, t = A.assign), ot(t, n);
}
function Ze(e) {
	let t = F.charCodeAt(P.pos + 1);
	if (t === e) {
		F.charCodeAt(P.pos + 2) === j.equalsTo ? ot(A.assign, 3) : ot(e === j.verticalBar ? A.logicalOR : A.logicalAND, 2);
		return;
	}
	if (e === j.verticalBar) {
		if (t === j.greaterThan) {
			ot(A.pipeline, 2);
			return;
		} else if (t === j.rightCurlyBrace && N) {
			ot(A.braceBarR, 2);
			return;
		}
	}
	if (t === j.equalsTo) {
		ot(A.assign, 2);
		return;
	}
	ot(e === j.verticalBar ? A.bitwiseOR : A.bitwiseAND, 1);
}
function Qe() {
	F.charCodeAt(P.pos + 1) === j.equalsTo ? ot(A.assign, 2) : ot(A.bitwiseXOR, 1);
}
function $e(e) {
	let t = F.charCodeAt(P.pos + 1);
	if (t === e) {
		ot(A.preIncDec, 2);
		return;
	}
	t === j.equalsTo ? ot(A.assign, 2) : e === j.plusSign ? ot(A.plus, 1) : ot(A.minus, 1);
}
function et() {
	let e = F.charCodeAt(P.pos + 1);
	if (e === j.lessThan) {
		if (F.charCodeAt(P.pos + 2) === j.equalsTo) {
			ot(A.assign, 3);
			return;
		}
		P.isType ? ot(A.lessThan, 1) : ot(A.bitShiftL, 2);
		return;
	}
	e === j.equalsTo ? ot(A.relationalOrEqual, 2) : ot(A.lessThan, 1);
}
function tt() {
	if (P.isType) {
		ot(A.greaterThan, 1);
		return;
	}
	let e = F.charCodeAt(P.pos + 1);
	if (e === j.greaterThan) {
		let e = F.charCodeAt(P.pos + 2) === j.greaterThan ? 3 : 2;
		if (F.charCodeAt(P.pos + e) === j.equalsTo) {
			ot(A.assign, e + 1);
			return;
		}
		ot(A.bitShiftR, e);
		return;
	}
	e === j.equalsTo ? ot(A.relationalOrEqual, 2) : ot(A.greaterThan, 1);
}
function nt() {
	P.type === A.greaterThan && (--P.pos, tt());
}
function rt(e) {
	let t = F.charCodeAt(P.pos + 1);
	if (t === j.equalsTo) {
		ot(A.equality, F.charCodeAt(P.pos + 2) === j.equalsTo ? 3 : 2);
		return;
	}
	if (e === j.equalsTo && t === j.greaterThan) {
		P.pos += 2, qe(A.arrow);
		return;
	}
	ot(e === j.equalsTo ? A.eq : A.bang, 1);
}
function it() {
	let e = F.charCodeAt(P.pos + 1), t = F.charCodeAt(P.pos + 2);
	e === j.questionMark && !(N && P.isType) ? t === j.equalsTo ? ot(A.assign, 3) : ot(A.nullishCoalescing, 2) : e === j.dot && !(t >= j.digit0 && t <= j.digit9) ? (P.pos += 2, qe(A.questionDot)) : (++P.pos, qe(A.question));
}
function at(e) {
	switch (e) {
		case j.numberSign:
			++P.pos, qe(A.hash);
			return;
		case j.dot:
			Je();
			return;
		case j.leftParenthesis:
			++P.pos, qe(A.parenL);
			return;
		case j.rightParenthesis:
			++P.pos, qe(A.parenR);
			return;
		case j.semicolon:
			++P.pos, qe(A.semi);
			return;
		case j.comma:
			++P.pos, qe(A.comma);
			return;
		case j.leftSquareBracket:
			++P.pos, qe(A.bracketL);
			return;
		case j.rightSquareBracket:
			++P.pos, qe(A.bracketR);
			return;
		case j.leftCurlyBrace:
			N && F.charCodeAt(P.pos + 1) === j.verticalBar ? ot(A.braceBarL, 2) : (++P.pos, qe(A.braceL));
			return;
		case j.rightCurlyBrace:
			++P.pos, qe(A.braceR);
			return;
		case j.colon:
			F.charCodeAt(P.pos + 1) === j.colon ? ot(A.doubleColon, 2) : (++P.pos, qe(A.colon));
			return;
		case j.questionMark:
			it();
			return;
		case j.atSign:
			++P.pos, qe(A.at);
			return;
		case j.graveAccent:
			++P.pos, qe(A.backQuote);
			return;
		case j.digit0: {
			let e = F.charCodeAt(P.pos + 1);
			if (e === j.lowercaseX || e === j.uppercaseX || e === j.lowercaseO || e === j.uppercaseO || e === j.lowercaseB || e === j.uppercaseB) {
				lt();
				return;
			}
		}
		case j.digit1:
		case j.digit2:
		case j.digit3:
		case j.digit4:
		case j.digit5:
		case j.digit6:
		case j.digit7:
		case j.digit8:
		case j.digit9:
			ut(!1);
			return;
		case j.quotationMark:
		case j.apostrophe:
			dt(e);
			return;
		case j.slash:
			Ye();
			return;
		case j.percentSign:
		case j.asterisk:
			Xe(e);
			return;
		case j.verticalBar:
		case j.ampersand:
			Ze(e);
			return;
		case j.caret:
			Qe();
			return;
		case j.plusSign:
		case j.dash:
			$e(e);
			return;
		case j.lessThan:
			et();
			return;
		case j.greaterThan:
			tt();
			return;
		case j.equalsTo:
		case j.exclamationMark:
			rt(e);
			return;
		case j.tilde:
			ot(A.tilde, 1);
			return;
		default: break;
	}
	W(`Unexpected character '${String.fromCharCode(e)}'`, P.pos);
}
function ot(e, t) {
	P.pos += t, qe(e);
}
function st() {
	let e = P.pos, t = !1, n = !1;
	for (;;) {
		if (P.pos >= F.length) {
			W("Unterminated regular expression", e);
			return;
		}
		let r = F.charCodeAt(P.pos);
		if (t) t = !1;
		else {
			if (r === j.leftSquareBracket) n = !0;
			else if (r === j.rightSquareBracket && n) n = !1;
			else if (r === j.slash && !n) break;
			t = r === j.backslash;
		}
		++P.pos;
	}
	++P.pos, pt(), qe(A.regexp);
}
function ct() {
	for (;;) {
		let e = F.charCodeAt(P.pos);
		if (e >= j.digit0 && e <= j.digit9 || e === j.underscore) P.pos++;
		else break;
	}
}
function lt() {
	for (P.pos += 2;;) {
		let e = F.charCodeAt(P.pos);
		if (e >= j.digit0 && e <= j.digit9 || e >= j.lowercaseA && e <= j.lowercaseF || e >= j.uppercaseA && e <= j.uppercaseF || e === j.underscore) P.pos++;
		else break;
	}
	F.charCodeAt(P.pos) === j.lowercaseN ? (++P.pos, qe(A.bigint)) : qe(A.num);
}
function ut(e) {
	let t = !1, n = !1;
	e || ct();
	let r = F.charCodeAt(P.pos);
	if (r === j.dot && (++P.pos, ct(), r = F.charCodeAt(P.pos)), (r === j.uppercaseE || r === j.lowercaseE) && (r = F.charCodeAt(++P.pos), (r === j.plusSign || r === j.dash) && ++P.pos, ct(), r = F.charCodeAt(P.pos)), r === j.lowercaseN ? (++P.pos, t = !0) : r === j.lowercaseM && (++P.pos, n = !0), t) {
		qe(A.bigint);
		return;
	}
	if (n) {
		qe(A.decimal);
		return;
	}
	qe(A.num);
}
function dt(e) {
	for (P.pos++;;) {
		if (P.pos >= F.length) {
			W("Unterminated string constant");
			return;
		}
		let t = F.charCodeAt(P.pos);
		if (t === j.backslash) P.pos++;
		else if (t === e) break;
		P.pos++;
	}
	P.pos++, qe(A.string);
}
function ft() {
	for (;;) {
		if (P.pos >= F.length) {
			W("Unterminated template");
			return;
		}
		let e = F.charCodeAt(P.pos);
		if (e === j.graveAccent || e === j.dollarSign && F.charCodeAt(P.pos + 1) === j.leftCurlyBrace) {
			if (P.pos === P.start && X(A.template)) if (e === j.dollarSign) {
				P.pos += 2, qe(A.dollarBraceL);
				return;
			} else {
				++P.pos, qe(A.backQuote);
				return;
			}
			qe(A.template);
			return;
		}
		e === j.backslash && P.pos++, P.pos++;
	}
}
function pt() {
	for (; P.pos < F.length;) {
		let e = F.charCodeAt(P.pos);
		if (be[e]) P.pos++;
		else if (e === j.backslash) {
			if (P.pos += 2, F.charCodeAt(P.pos) === j.leftCurlyBrace) {
				for (; P.pos < F.length && F.charCodeAt(P.pos) !== j.rightCurlyBrace;) P.pos++;
				P.pos++;
			}
		} else break;
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getImportExportSpecifierInfo.js
function mt(e, t = e.currentIndex()) {
	let n = t + 1;
	if (ht(e, n)) {
		let r = e.identifierNameAtIndex(t);
		return {
			isType: !1,
			leftName: r,
			rightName: r,
			endIndex: n
		};
	}
	if (n++, ht(e, n)) return {
		isType: !0,
		leftName: null,
		rightName: null,
		endIndex: n
	};
	if (n++, ht(e, n)) return {
		isType: !1,
		leftName: e.identifierNameAtIndex(t),
		rightName: e.identifierNameAtIndex(t + 2),
		endIndex: n
	};
	if (n++, ht(e, n)) return {
		isType: !0,
		leftName: null,
		rightName: null,
		endIndex: n
	};
	throw Error(`Unexpected import/export specifier at ${t}`);
}
function ht(e, t) {
	let n = e.tokens[t];
	return n.type === A.braceR || n.type === A.comma;
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/jsx/xhtml.js
var gt = /* @__PURE__ */ new Map([
	["quot", "\""],
	["amp", "&"],
	["apos", "'"],
	["lt", "<"],
	["gt", ">"],
	["nbsp", "\xA0"],
	["iexcl", "¡"],
	["cent", "¢"],
	["pound", "£"],
	["curren", "¤"],
	["yen", "¥"],
	["brvbar", "¦"],
	["sect", "§"],
	["uml", "¨"],
	["copy", "©"],
	["ordf", "ª"],
	["laquo", "«"],
	["not", "¬"],
	["shy", "­"],
	["reg", "®"],
	["macr", "¯"],
	["deg", "°"],
	["plusmn", "±"],
	["sup2", "²"],
	["sup3", "³"],
	["acute", "´"],
	["micro", "µ"],
	["para", "¶"],
	["middot", "·"],
	["cedil", "¸"],
	["sup1", "¹"],
	["ordm", "º"],
	["raquo", "»"],
	["frac14", "¼"],
	["frac12", "½"],
	["frac34", "¾"],
	["iquest", "¿"],
	["Agrave", "À"],
	["Aacute", "Á"],
	["Acirc", "Â"],
	["Atilde", "Ã"],
	["Auml", "Ä"],
	["Aring", "Å"],
	["AElig", "Æ"],
	["Ccedil", "Ç"],
	["Egrave", "È"],
	["Eacute", "É"],
	["Ecirc", "Ê"],
	["Euml", "Ë"],
	["Igrave", "Ì"],
	["Iacute", "Í"],
	["Icirc", "Î"],
	["Iuml", "Ï"],
	["ETH", "Ð"],
	["Ntilde", "Ñ"],
	["Ograve", "Ò"],
	["Oacute", "Ó"],
	["Ocirc", "Ô"],
	["Otilde", "Õ"],
	["Ouml", "Ö"],
	["times", "×"],
	["Oslash", "Ø"],
	["Ugrave", "Ù"],
	["Uacute", "Ú"],
	["Ucirc", "Û"],
	["Uuml", "Ü"],
	["Yacute", "Ý"],
	["THORN", "Þ"],
	["szlig", "ß"],
	["agrave", "à"],
	["aacute", "á"],
	["acirc", "â"],
	["atilde", "ã"],
	["auml", "ä"],
	["aring", "å"],
	["aelig", "æ"],
	["ccedil", "ç"],
	["egrave", "è"],
	["eacute", "é"],
	["ecirc", "ê"],
	["euml", "ë"],
	["igrave", "ì"],
	["iacute", "í"],
	["icirc", "î"],
	["iuml", "ï"],
	["eth", "ð"],
	["ntilde", "ñ"],
	["ograve", "ò"],
	["oacute", "ó"],
	["ocirc", "ô"],
	["otilde", "õ"],
	["ouml", "ö"],
	["divide", "÷"],
	["oslash", "ø"],
	["ugrave", "ù"],
	["uacute", "ú"],
	["ucirc", "û"],
	["uuml", "ü"],
	["yacute", "ý"],
	["thorn", "þ"],
	["yuml", "ÿ"],
	["OElig", "Œ"],
	["oelig", "œ"],
	["Scaron", "Š"],
	["scaron", "š"],
	["Yuml", "Ÿ"],
	["fnof", "ƒ"],
	["circ", "ˆ"],
	["tilde", "˜"],
	["Alpha", "Α"],
	["Beta", "Β"],
	["Gamma", "Γ"],
	["Delta", "Δ"],
	["Epsilon", "Ε"],
	["Zeta", "Ζ"],
	["Eta", "Η"],
	["Theta", "Θ"],
	["Iota", "Ι"],
	["Kappa", "Κ"],
	["Lambda", "Λ"],
	["Mu", "Μ"],
	["Nu", "Ν"],
	["Xi", "Ξ"],
	["Omicron", "Ο"],
	["Pi", "Π"],
	["Rho", "Ρ"],
	["Sigma", "Σ"],
	["Tau", "Τ"],
	["Upsilon", "Υ"],
	["Phi", "Φ"],
	["Chi", "Χ"],
	["Psi", "Ψ"],
	["Omega", "Ω"],
	["alpha", "α"],
	["beta", "β"],
	["gamma", "γ"],
	["delta", "δ"],
	["epsilon", "ε"],
	["zeta", "ζ"],
	["eta", "η"],
	["theta", "θ"],
	["iota", "ι"],
	["kappa", "κ"],
	["lambda", "λ"],
	["mu", "μ"],
	["nu", "ν"],
	["xi", "ξ"],
	["omicron", "ο"],
	["pi", "π"],
	["rho", "ρ"],
	["sigmaf", "ς"],
	["sigma", "σ"],
	["tau", "τ"],
	["upsilon", "υ"],
	["phi", "φ"],
	["chi", "χ"],
	["psi", "ψ"],
	["omega", "ω"],
	["thetasym", "ϑ"],
	["upsih", "ϒ"],
	["piv", "ϖ"],
	["ensp", " "],
	["emsp", " "],
	["thinsp", " "],
	["zwnj", "‌"],
	["zwj", "‍"],
	["lrm", "‎"],
	["rlm", "‏"],
	["ndash", "–"],
	["mdash", "—"],
	["lsquo", "‘"],
	["rsquo", "’"],
	["sbquo", "‚"],
	["ldquo", "“"],
	["rdquo", "”"],
	["bdquo", "„"],
	["dagger", "†"],
	["Dagger", "‡"],
	["bull", "•"],
	["hellip", "…"],
	["permil", "‰"],
	["prime", "′"],
	["Prime", "″"],
	["lsaquo", "‹"],
	["rsaquo", "›"],
	["oline", "‾"],
	["frasl", "⁄"],
	["euro", "€"],
	["image", "ℑ"],
	["weierp", "℘"],
	["real", "ℜ"],
	["trade", "™"],
	["alefsym", "ℵ"],
	["larr", "←"],
	["uarr", "↑"],
	["rarr", "→"],
	["darr", "↓"],
	["harr", "↔"],
	["crarr", "↵"],
	["lArr", "⇐"],
	["uArr", "⇑"],
	["rArr", "⇒"],
	["dArr", "⇓"],
	["hArr", "⇔"],
	["forall", "∀"],
	["part", "∂"],
	["exist", "∃"],
	["empty", "∅"],
	["nabla", "∇"],
	["isin", "∈"],
	["notin", "∉"],
	["ni", "∋"],
	["prod", "∏"],
	["sum", "∑"],
	["minus", "−"],
	["lowast", "∗"],
	["radic", "√"],
	["prop", "∝"],
	["infin", "∞"],
	["ang", "∠"],
	["and", "∧"],
	["or", "∨"],
	["cap", "∩"],
	["cup", "∪"],
	["int", "∫"],
	["there4", "∴"],
	["sim", "∼"],
	["cong", "≅"],
	["asymp", "≈"],
	["ne", "≠"],
	["equiv", "≡"],
	["le", "≤"],
	["ge", "≥"],
	["sub", "⊂"],
	["sup", "⊃"],
	["nsub", "⊄"],
	["sube", "⊆"],
	["supe", "⊇"],
	["oplus", "⊕"],
	["otimes", "⊗"],
	["perp", "⊥"],
	["sdot", "⋅"],
	["lceil", "⌈"],
	["rceil", "⌉"],
	["lfloor", "⌊"],
	["rfloor", "⌋"],
	["lang", "〈"],
	["rang", "〉"],
	["loz", "◊"],
	["spades", "♠"],
	["clubs", "♣"],
	["hearts", "♥"],
	["diams", "♦"]
]);
//#endregion
//#region node_modules/sucrase/dist/esm/util/getJSXPragmaInfo.js
function _t(e) {
	let [t, n] = vt(e.jsxPragma || "React.createElement"), [r, i] = vt(e.jsxFragmentPragma || "React.Fragment");
	return {
		base: t,
		suffix: n,
		fragmentBase: r,
		fragmentSuffix: i
	};
}
function vt(e) {
	let t = e.indexOf(".");
	return t === -1 && (t = e.length), [e.slice(0, t), e.slice(t)];
}
//#endregion
//#region node_modules/sucrase/dist/esm/transformers/Transformer.js
var yt = class {
	getPrefixCode() {
		return "";
	}
	getHoistedCode() {
		return "";
	}
	getSuffixCode() {
		return "";
	}
}, bt = class e extends yt {
	__init() {
		this.lastLineNumber = 1;
	}
	__init2() {
		this.lastIndex = 0;
	}
	__init3() {
		this.filenameVarName = null;
	}
	__init4() {
		this.esmAutomaticImportNameResolutions = {};
	}
	__init5() {
		this.cjsAutomaticModuleNameResolutions = {};
	}
	constructor(t, n, r, i, a) {
		super(), this.rootTransformer = t, this.tokens = n, this.importProcessor = r, this.nameManager = i, this.options = a, e.prototype.__init.call(this), e.prototype.__init2.call(this), e.prototype.__init3.call(this), e.prototype.__init4.call(this), e.prototype.__init5.call(this), this.jsxPragmaInfo = _t(a), this.isAutomaticRuntime = a.jsxRuntime === "automatic", this.jsxImportSource = a.jsxImportSource || "react";
	}
	process() {
		return this.tokens.matches1(A.jsxTagStart) ? (this.processJSXTag(), !0) : !1;
	}
	getPrefixCode() {
		let e = "";
		if (this.filenameVarName && (e += `const ${this.filenameVarName} = ${JSON.stringify(this.options.filePath || "")};`), this.isAutomaticRuntime) if (this.importProcessor) for (let [t, n] of Object.entries(this.cjsAutomaticModuleNameResolutions)) e += `var ${n} = require("${t}");`;
		else {
			let { createElement: t, ...n } = this.esmAutomaticImportNameResolutions;
			t && (e += `import {createElement as ${t}} from "${this.jsxImportSource}";`);
			let r = Object.entries(n).map(([e, t]) => `${e} as ${t}`).join(", ");
			if (r) {
				let t = this.jsxImportSource + (this.options.production ? "/jsx-runtime" : "/jsx-dev-runtime");
				e += `import {${r}} from "${t}";`;
			}
		}
		return e;
	}
	processJSXTag() {
		let { jsxRole: e, start: t } = this.tokens.currentToken(), n = this.options.production ? null : this.getElementLocationCode(t);
		this.isAutomaticRuntime && e !== Ce.KeyAfterPropSpread ? this.transformTagToJSXFunc(n, e) : this.transformTagToCreateElement(n);
	}
	getElementLocationCode(e) {
		return `lineNumber: ${this.getLineNumberForIndex(e)}`;
	}
	getLineNumberForIndex(e) {
		let t = this.tokens.code;
		for (; this.lastIndex < e && this.lastIndex < t.length;) t[this.lastIndex] === "\n" && this.lastLineNumber++, this.lastIndex++;
		return this.lastLineNumber;
	}
	transformTagToJSXFunc(e, t) {
		let n = t === Ce.StaticChildren;
		this.tokens.replaceToken(this.getJSXFuncInvocationCode(n));
		let r = null;
		if (this.tokens.matches1(A.jsxTagEnd)) this.tokens.replaceToken(`${this.getFragmentCode()}, {`), this.processAutomaticChildrenAndEndProps(t);
		else {
			if (this.processTagIntro(), this.tokens.appendCode(", {"), r = this.processProps(!0), this.tokens.matches2(A.slash, A.jsxTagEnd)) this.tokens.appendCode("}");
			else if (this.tokens.matches1(A.jsxTagEnd)) this.tokens.removeToken(), this.processAutomaticChildrenAndEndProps(t);
			else throw Error("Expected either /> or > at the end of the tag.");
			r && this.tokens.appendCode(`, ${r}`);
		}
		for (this.options.production || (r === null && this.tokens.appendCode(", void 0"), this.tokens.appendCode(`, ${n}, ${this.getDevSource(e)}, this`)), this.tokens.removeInitialToken(); !this.tokens.matches1(A.jsxTagEnd);) this.tokens.removeToken();
		this.tokens.replaceToken(")");
	}
	transformTagToCreateElement(e) {
		if (this.tokens.replaceToken(this.getCreateElementInvocationCode()), this.tokens.matches1(A.jsxTagEnd)) this.tokens.replaceToken(`${this.getFragmentCode()}, null`), this.processChildren(!0);
		else if (this.processTagIntro(), this.processPropsObjectWithDevInfo(e), !this.tokens.matches2(A.slash, A.jsxTagEnd)) if (this.tokens.matches1(A.jsxTagEnd)) this.tokens.removeToken(), this.processChildren(!0);
		else throw Error("Expected either /> or > at the end of the tag.");
		for (this.tokens.removeInitialToken(); !this.tokens.matches1(A.jsxTagEnd);) this.tokens.removeToken();
		this.tokens.replaceToken(")");
	}
	getJSXFuncInvocationCode(e) {
		return this.options.production ? e ? this.claimAutoImportedFuncInvocation("jsxs", "/jsx-runtime") : this.claimAutoImportedFuncInvocation("jsx", "/jsx-runtime") : this.claimAutoImportedFuncInvocation("jsxDEV", "/jsx-dev-runtime");
	}
	getCreateElementInvocationCode() {
		if (this.isAutomaticRuntime) return this.claimAutoImportedFuncInvocation("createElement", "");
		{
			let { jsxPragmaInfo: e } = this;
			return `${this.importProcessor && this.importProcessor.getIdentifierReplacement(e.base) || e.base}${e.suffix}(`;
		}
	}
	getFragmentCode() {
		if (this.isAutomaticRuntime) return this.claimAutoImportedName("Fragment", this.options.production ? "/jsx-runtime" : "/jsx-dev-runtime");
		{
			let { jsxPragmaInfo: e } = this;
			return (this.importProcessor && this.importProcessor.getIdentifierReplacement(e.fragmentBase) || e.fragmentBase) + e.fragmentSuffix;
		}
	}
	claimAutoImportedFuncInvocation(e, t) {
		let n = this.claimAutoImportedName(e, t);
		return this.importProcessor ? `${n}.call(void 0, ` : `${n}(`;
	}
	claimAutoImportedName(e, t) {
		if (this.importProcessor) {
			let n = this.jsxImportSource + t;
			return this.cjsAutomaticModuleNameResolutions[n] || (this.cjsAutomaticModuleNameResolutions[n] = this.importProcessor.getFreeIdentifierForPath(n)), `${this.cjsAutomaticModuleNameResolutions[n]}.${e}`;
		} else return this.esmAutomaticImportNameResolutions[e] || (this.esmAutomaticImportNameResolutions[e] = this.nameManager.claimFreeName(`_${e}`)), this.esmAutomaticImportNameResolutions[e];
	}
	processTagIntro() {
		let e = this.tokens.currentIndex() + 1;
		for (; this.tokens.tokens[e].isType || !this.tokens.matches2AtIndex(e - 1, A.jsxName, A.jsxName) && !this.tokens.matches2AtIndex(e - 1, A.greaterThan, A.jsxName) && !this.tokens.matches1AtIndex(e, A.braceL) && !this.tokens.matches1AtIndex(e, A.jsxTagEnd) && !this.tokens.matches2AtIndex(e, A.slash, A.jsxTagEnd);) e++;
		if (e === this.tokens.currentIndex() + 1) {
			let e = this.tokens.identifierName();
			xt(e) && this.tokens.replaceToken(`'${e}'`);
		}
		for (; this.tokens.currentIndex() < e;) this.rootTransformer.processToken();
	}
	processPropsObjectWithDevInfo(e) {
		let t = this.options.production ? "" : `__self: this, __source: ${this.getDevSource(e)}`;
		if (!this.tokens.matches1(A.jsxName) && !this.tokens.matches1(A.braceL)) {
			t ? this.tokens.appendCode(`, {${t}}`) : this.tokens.appendCode(", null");
			return;
		}
		this.tokens.appendCode(", {"), this.processProps(!1), t ? this.tokens.appendCode(` ${t}}`) : this.tokens.appendCode("}");
	}
	processProps(e) {
		let t = null;
		for (;;) {
			if (this.tokens.matches2(A.jsxName, A.eq)) {
				let n = this.tokens.identifierName();
				if (e && n === "key") {
					t !== null && this.tokens.appendCode(t.replace(/[^\n]/g, "")), this.tokens.removeToken(), this.tokens.removeToken();
					let e = this.tokens.snapshot();
					this.processPropValue(), t = this.tokens.dangerouslyGetAndRemoveCodeSinceSnapshot(e);
					continue;
				} else this.processPropName(n), this.tokens.replaceToken(": "), this.processPropValue();
			} else if (this.tokens.matches1(A.jsxName)) {
				let e = this.tokens.identifierName();
				this.processPropName(e), this.tokens.appendCode(": true");
			} else if (this.tokens.matches1(A.braceL)) this.tokens.replaceToken(""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken("");
			else break;
			this.tokens.appendCode(",");
		}
		return t;
	}
	processPropName(e) {
		e.includes("-") ? this.tokens.replaceToken(`'${e}'`) : this.tokens.copyToken();
	}
	processPropValue() {
		this.tokens.matches1(A.braceL) ? (this.tokens.replaceToken(""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken("")) : this.tokens.matches1(A.jsxTagStart) ? this.processJSXTag() : this.processStringPropValue();
	}
	processStringPropValue() {
		let e = this.tokens.currentToken(), t = this.tokens.code.slice(e.start + 1, e.end - 1), n = Ct(t), r = wt(t);
		this.tokens.replaceToken(r + n);
	}
	processAutomaticChildrenAndEndProps(e) {
		e === Ce.StaticChildren ? (this.tokens.appendCode(" children: ["), this.processChildren(!1), this.tokens.appendCode("]}")) : (e === Ce.OneChild && this.tokens.appendCode(" children: "), this.processChildren(!1), this.tokens.appendCode("}"));
	}
	processChildren(e) {
		let t = e;
		for (;;) {
			if (this.tokens.matches2(A.jsxTagStart, A.slash)) return;
			let e = !1;
			if (this.tokens.matches1(A.braceL)) this.tokens.matches2(A.braceL, A.braceR) ? (this.tokens.replaceToken(""), this.tokens.replaceToken("")) : (this.tokens.replaceToken(t ? ", " : ""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken(""), e = !0);
			else if (this.tokens.matches1(A.jsxTagStart)) this.tokens.appendCode(t ? ", " : ""), this.processJSXTag(), e = !0;
			else if (this.tokens.matches1(A.jsxText) || this.tokens.matches1(A.jsxEmptyText)) e = this.processChildTextElement(t);
			else throw Error("Unexpected token when processing JSX children.");
			e && (t = !0);
		}
	}
	processChildTextElement(e) {
		let t = this.tokens.currentToken(), n = this.tokens.code.slice(t.start, t.end), r = Ct(n), i = St(n);
		return i === "\"\"" ? (this.tokens.replaceToken(r), !1) : (this.tokens.replaceToken(`${e ? ", " : ""}${i}${r}`), !0);
	}
	getDevSource(e) {
		return `{fileName: ${this.getFilenameVarName()}, ${e}}`;
	}
	getFilenameVarName() {
		return this.filenameVarName ||= this.nameManager.claimFreeName("_jsxFileName"), this.filenameVarName;
	}
};
function xt(e) {
	let t = e.charCodeAt(0);
	return t >= j.lowercaseA && t <= j.lowercaseZ;
}
function St(e) {
	let t = "", n = "", r = !1, i = !1;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		if (o === " " || o === "	" || o === "\r") r || (n += o);
		else if (o === "\n") n = "", r = !0;
		else {
			if (i && r && (t += " "), t += n, n = "", o === "&") {
				let { entity: n, newI: r } = Tt(e, a + 1);
				a = r - 1, t += n;
			} else t += o;
			i = !0, r = !1;
		}
	}
	return r || (t += n), JSON.stringify(t);
}
function Ct(e) {
	let t = 0, n = 0;
	for (let r of e) r === "\n" ? (t++, n = 0) : r === " " && n++;
	return "\n".repeat(t) + " ".repeat(n);
}
function wt(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\n") if (/\s/.test(e[n + 1])) for (t += " "; n < e.length && /\s/.test(e[n + 1]);) n++;
		else t += "\n";
		else if (r === "&") {
			let { entity: r, newI: i } = Tt(e, n + 1);
			t += r, n = i - 1;
		} else t += r;
	}
	return JSON.stringify(t);
}
function Tt(e, t) {
	let n = "", r = 0, i, a = t;
	if (e[a] === "#") {
		let t = 10;
		a++;
		let n;
		if (e[a] === "x") for (t = 16, a++, n = a; a < e.length && Dt(e.charCodeAt(a));) a++;
		else for (n = a; a < e.length && Et(e.charCodeAt(a));) a++;
		if (e[a] === ";") {
			let r = e.slice(n, a);
			r && (a++, i = String.fromCodePoint(parseInt(r, t)));
		}
	} else for (; a < e.length && r++ < 10;) {
		let t = e[a];
		if (a++, t === ";") {
			i = gt.get(n);
			break;
		}
		n += t;
	}
	return i ? {
		entity: i,
		newI: a
	} : {
		entity: "&",
		newI: t
	};
}
function Et(e) {
	return e >= j.digit0 && e <= j.digit9;
}
function Dt(e) {
	return e >= j.digit0 && e <= j.digit9 || e >= j.lowercaseA && e <= j.lowercaseF || e >= j.uppercaseA && e <= j.uppercaseF;
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getNonTypeIdentifiers.js
function Ot(e, t) {
	let n = _t(t), r = /* @__PURE__ */ new Set();
	for (let t = 0; t < e.tokens.length; t++) {
		let i = e.tokens[t];
		i.type === A.name && !i.isType && (i.identifierRole === q.Access || i.identifierRole === q.ObjectShorthand || i.identifierRole === q.ExportAccess) && !i.shadowsGlobal && r.add(e.identifierNameForToken(i)), i.type === A.jsxTagStart && r.add(n.base), i.type === A.jsxTagStart && t + 1 < e.tokens.length && e.tokens[t + 1].type === A.jsxTagEnd && (r.add(n.base), r.add(n.fragmentBase)), i.type === A.jsxName && i.identifierRole === q.Access && (!xt(e.identifierNameForToken(i)) || e.tokens[t + 1].type === A.dot) && r.add(e.identifierNameForToken(i));
	}
	return r;
}
//#endregion
//#region node_modules/sucrase/dist/esm/CJSImportProcessor.js
var kt = class e {
	__init() {
		this.nonTypeIdentifiers = /* @__PURE__ */ new Set();
	}
	__init2() {
		this.importInfoByPath = /* @__PURE__ */ new Map();
	}
	__init3() {
		this.importsToReplace = /* @__PURE__ */ new Map();
	}
	__init4() {
		this.identifierReplacements = /* @__PURE__ */ new Map();
	}
	__init5() {
		this.exportBindingsByLocalName = /* @__PURE__ */ new Map();
	}
	constructor(t, n, r, i, a, o, s) {
		this.nameManager = t, this.tokens = n, this.enableLegacyTypeScriptModuleInterop = r, this.options = i, this.isTypeScriptTransformEnabled = a, this.keepUnusedImports = o, this.helperManager = s, e.prototype.__init.call(this), e.prototype.__init2.call(this), e.prototype.__init3.call(this), e.prototype.__init4.call(this), e.prototype.__init5.call(this);
	}
	preprocessTokens() {
		for (let e = 0; e < this.tokens.tokens.length; e++) this.tokens.matches1AtIndex(e, A._import) && !this.tokens.matches3AtIndex(e, A._import, A.name, A.eq) && this.preprocessImportAtIndex(e), this.tokens.matches1AtIndex(e, A._export) && !this.tokens.matches2AtIndex(e, A._export, A.eq) && this.preprocessExportAtIndex(e);
		this.generateImportReplacements();
	}
	pruneTypeOnlyImports() {
		this.nonTypeIdentifiers = Ot(this.tokens, this.options);
		for (let [e, t] of this.importInfoByPath.entries()) t.hasBareImport || t.hasStarExport || t.exportStarNames.length > 0 || t.namedExports.length > 0 || [
			...t.defaultNames,
			...t.wildcardNames,
			...t.namedImports.map(({ localName: e }) => e)
		].every((e) => this.shouldAutomaticallyElideImportedName(e)) && this.importsToReplace.set(e, "");
	}
	shouldAutomaticallyElideImportedName(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && !this.nonTypeIdentifiers.has(e);
	}
	generateImportReplacements() {
		for (let [e, t] of this.importInfoByPath.entries()) {
			let { defaultNames: n, wildcardNames: r, namedImports: i, namedExports: a, exportStarNames: o, hasStarExport: s } = t;
			if (n.length === 0 && r.length === 0 && i.length === 0 && a.length === 0 && o.length === 0 && !s) {
				this.importsToReplace.set(e, `require('${e}');`);
				continue;
			}
			let c = this.getFreeIdentifierForPath(e), l;
			l = this.enableLegacyTypeScriptModuleInterop ? c : r.length > 0 ? r[0] : this.getFreeIdentifierForPath(e);
			let u = `var ${c} = require('${e}');`;
			if (r.length > 0) for (let e of r) {
				let t = this.enableLegacyTypeScriptModuleInterop ? c : `${this.helperManager.getHelperName("interopRequireWildcard")}(${c})`;
				u += ` var ${e} = ${t};`;
			}
			else o.length > 0 && l !== c ? u += ` var ${l} = ${this.helperManager.getHelperName("interopRequireWildcard")}(${c});` : n.length > 0 && l !== c && (u += ` var ${l} = ${this.helperManager.getHelperName("interopRequireDefault")}(${c});`);
			for (let { importedName: e, localName: t } of a) u += ` ${this.helperManager.getHelperName("createNamedExportFrom")}(${c}, '${t}', '${e}');`;
			for (let e of o) u += ` exports.${e} = ${l};`;
			s && (u += ` ${this.helperManager.getHelperName("createStarExport")}(${c});`), this.importsToReplace.set(e, u);
			for (let e of n) this.identifierReplacements.set(e, `${l}.default`);
			for (let { importedName: e, localName: t } of i) this.identifierReplacements.set(t, `${c}.${e}`);
		}
	}
	getFreeIdentifierForPath(e) {
		let t = e.split("/"), n = t[t.length - 1].replace(/\W/g, "");
		return this.nameManager.claimFreeName(`_${n}`);
	}
	preprocessImportAtIndex(e) {
		let t = [], n = [], r = [];
		if (e++, (this.tokens.matchesContextualAtIndex(e, k._type) || this.tokens.matches1AtIndex(e, A._typeof)) && !this.tokens.matches1AtIndex(e + 1, A.comma) && !this.tokens.matchesContextualAtIndex(e + 1, k._from) || this.tokens.matches1AtIndex(e, A.parenL)) return;
		if (this.tokens.matches1AtIndex(e, A.name) && (t.push(this.tokens.identifierNameAtIndex(e)), e++, this.tokens.matches1AtIndex(e, A.comma) && e++), this.tokens.matches1AtIndex(e, A.star) && (e += 2, n.push(this.tokens.identifierNameAtIndex(e)), e++), this.tokens.matches1AtIndex(e, A.braceL)) {
			let n = this.getNamedImports(e + 1);
			e = n.newIndex;
			for (let e of n.namedImports) e.importedName === "default" ? t.push(e.localName) : r.push(e);
		}
		if (this.tokens.matchesContextualAtIndex(e, k._from) && e++, !this.tokens.matches1AtIndex(e, A.string)) throw Error("Expected string token at the end of import statement.");
		let i = this.tokens.stringValueAtIndex(e), a = this.getImportInfo(i);
		a.defaultNames.push(...t), a.wildcardNames.push(...n), a.namedImports.push(...r), t.length === 0 && n.length === 0 && r.length === 0 && (a.hasBareImport = !0);
	}
	preprocessExportAtIndex(e) {
		if (this.tokens.matches2AtIndex(e, A._export, A._var) || this.tokens.matches2AtIndex(e, A._export, A._let) || this.tokens.matches2AtIndex(e, A._export, A._const)) this.preprocessVarExportAtIndex(e);
		else if (this.tokens.matches2AtIndex(e, A._export, A._function) || this.tokens.matches2AtIndex(e, A._export, A._class)) {
			let t = this.tokens.identifierNameAtIndex(e + 2);
			this.addExportBinding(t, t);
		} else if (this.tokens.matches3AtIndex(e, A._export, A.name, A._function)) {
			let t = this.tokens.identifierNameAtIndex(e + 3);
			this.addExportBinding(t, t);
		} else this.tokens.matches2AtIndex(e, A._export, A.braceL) ? this.preprocessNamedExportAtIndex(e) : this.tokens.matches2AtIndex(e, A._export, A.star) && this.preprocessExportStarAtIndex(e);
	}
	preprocessVarExportAtIndex(e) {
		let t = 0;
		for (let n = e + 2;; n++) if (this.tokens.matches1AtIndex(n, A.braceL) || this.tokens.matches1AtIndex(n, A.dollarBraceL) || this.tokens.matches1AtIndex(n, A.bracketL)) t++;
		else if (this.tokens.matches1AtIndex(n, A.braceR) || this.tokens.matches1AtIndex(n, A.bracketR)) t--;
		else if (t === 0 && !this.tokens.matches1AtIndex(n, A.name)) break;
		else if (this.tokens.matches1AtIndex(1, A.eq)) {
			let e = this.tokens.currentToken().rhsEndIndex;
			if (e == null) throw Error("Expected = token with an end index.");
			n = e - 1;
		} else {
			let e = this.tokens.tokens[n];
			if (we(e)) {
				let e = this.tokens.identifierNameAtIndex(n);
				this.identifierReplacements.set(e, `exports.${e}`);
			}
		}
	}
	preprocessNamedExportAtIndex(e) {
		e += 2;
		let { newIndex: t, namedImports: n } = this.getNamedImports(e);
		if (e = t, this.tokens.matchesContextualAtIndex(e, k._from)) e++;
		else {
			for (let { importedName: e, localName: t } of n) this.addExportBinding(e, t);
			return;
		}
		if (!this.tokens.matches1AtIndex(e, A.string)) throw Error("Expected string token at the end of import statement.");
		let r = this.tokens.stringValueAtIndex(e);
		this.getImportInfo(r).namedExports.push(...n);
	}
	preprocessExportStarAtIndex(e) {
		let t = null;
		if (this.tokens.matches3AtIndex(e, A._export, A.star, A._as) ? (e += 3, t = this.tokens.identifierNameAtIndex(e), e += 2) : e += 3, !this.tokens.matches1AtIndex(e, A.string)) throw Error("Expected string token at the end of star export statement.");
		let n = this.tokens.stringValueAtIndex(e), r = this.getImportInfo(n);
		t === null ? r.hasStarExport = !0 : r.exportStarNames.push(t);
	}
	getNamedImports(e) {
		let t = [];
		for (;;) {
			if (this.tokens.matches1AtIndex(e, A.braceR)) {
				e++;
				break;
			}
			let n = mt(this.tokens, e);
			if (e = n.endIndex, n.isType || t.push({
				importedName: n.leftName,
				localName: n.rightName
			}), this.tokens.matches2AtIndex(e, A.comma, A.braceR)) {
				e += 2;
				break;
			} else if (this.tokens.matches1AtIndex(e, A.braceR)) {
				e++;
				break;
			} else if (this.tokens.matches1AtIndex(e, A.comma)) e++;
			else throw Error(`Unexpected token: ${JSON.stringify(this.tokens.tokens[e])}`);
		}
		return {
			newIndex: e,
			namedImports: t
		};
	}
	getImportInfo(e) {
		let t = this.importInfoByPath.get(e);
		if (t) return t;
		let n = {
			defaultNames: [],
			wildcardNames: [],
			namedImports: [],
			namedExports: [],
			hasBareImport: !1,
			exportStarNames: [],
			hasStarExport: !1
		};
		return this.importInfoByPath.set(e, n), n;
	}
	addExportBinding(e, t) {
		this.exportBindingsByLocalName.has(e) || this.exportBindingsByLocalName.set(e, []), this.exportBindingsByLocalName.get(e).push(t);
	}
	claimImportCode(e) {
		let t = this.importsToReplace.get(e);
		return this.importsToReplace.set(e, ""), t || "";
	}
	getIdentifierReplacement(e) {
		return this.identifierReplacements.get(e) || null;
	}
	resolveExportBinding(e) {
		let t = this.exportBindingsByLocalName.get(e);
		return !t || t.length === 0 ? null : t.map((e) => `exports.${e}`).join(" = ");
	}
	getGlobalNames() {
		return /* @__PURE__ */ new Set([...this.identifierReplacements.keys(), ...this.exportBindingsByLocalName.keys()]);
	}
}, At = 44, jt = 59, Mt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Nt = /* @__PURE__ */ new Uint8Array(64), Pt = /* @__PURE__ */ new Uint8Array(128);
for (let e = 0; e < Mt.length; e++) {
	let t = Mt.charCodeAt(e);
	Nt[e] = t, Pt[t] = e;
}
function Ft(e, t, n) {
	let r = t - n;
	r = r < 0 ? -r << 1 | 1 : r << 1;
	do {
		let t = r & 31;
		r >>>= 5, r > 0 && (t |= 32), e.write(Nt[t]);
	} while (r > 0);
	return t;
}
var It = 1024 * 16, Lt = typeof TextDecoder < "u" ? /* @__PURE__ */ new TextDecoder() : typeof Buffer < "u" ? { decode(e) {
	return Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString();
} } : { decode(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return t;
} }, Rt = class {
	constructor() {
		this.pos = 0, this.out = "", this.buffer = new Uint8Array(It);
	}
	write(e) {
		let { buffer: t } = this;
		t[this.pos++] = e, this.pos === It && (this.out += Lt.decode(t), this.pos = 0);
	}
	flush() {
		let { buffer: e, out: t, pos: n } = this;
		return n > 0 ? t + Lt.decode(e.subarray(0, n)) : t;
	}
};
function zt(e) {
	let t = new Rt(), n = 0, r = 0, i = 0, a = 0;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if (o > 0 && t.write(jt), s.length === 0) continue;
		let c = 0;
		for (let e = 0; e < s.length; e++) {
			let o = s[e];
			e > 0 && t.write(At), c = Ft(t, o[0], c), o.length !== 1 && (n = Ft(t, o[1], n), r = Ft(t, o[2], r), i = Ft(t, o[3], i), o.length !== 4 && (a = Ft(t, o[4], a)));
		}
	}
	return t.flush();
}
(/* @__PURE__ */ o(((e, t) => {
	(function(n, r) {
		typeof e == "object" && t !== void 0 ? t.exports = r() : typeof define == "function" && define.amd ? define(r) : (n = typeof globalThis < "u" ? globalThis : n || self, n.resolveURI = r());
	})(e, (function() {
		let e = /^[\w+.-]+:\/\//, t = /^([\w+.-]+:)\/\/([^@/#?]*@)?([^:/#?]*)(:\d+)?(\/[^#?]*)?(\?[^#]*)?(#.*)?/, n = /^file:(?:\/\/((?![a-z]:)[^/#?]*)?)?(\/?[^#?]*)(\?[^#]*)?(#.*)?/i;
		function r(t) {
			return e.test(t);
		}
		function i(e) {
			return e.startsWith("//");
		}
		function a(e) {
			return e.startsWith("/");
		}
		function o(e) {
			return e.startsWith("file:");
		}
		function s(e) {
			return /^[.?#]/.test(e);
		}
		function c(e) {
			let n = t.exec(e);
			return u(n[1], n[2] || "", n[3], n[4] || "", n[5] || "/", n[6] || "", n[7] || "");
		}
		function l(e) {
			let t = n.exec(e), r = t[2];
			return u("file:", "", t[1] || "", "", a(r) ? r : "/" + r, t[3] || "", t[4] || "");
		}
		function u(e, t, n, r, i, a, o) {
			return {
				scheme: e,
				user: t,
				host: n,
				port: r,
				path: i,
				query: a,
				hash: o,
				type: 7
			};
		}
		function d(e) {
			if (i(e)) {
				let t = c("http:" + e);
				return t.scheme = "", t.type = 6, t;
			}
			if (a(e)) {
				let t = c("http://foo.com" + e);
				return t.scheme = "", t.host = "", t.type = 5, t;
			}
			if (o(e)) return l(e);
			if (r(e)) return c(e);
			let t = c("http://foo.com/" + e);
			return t.scheme = "", t.host = "", t.type = e ? e.startsWith("?") ? 3 : e.startsWith("#") ? 2 : 4 : 1, t;
		}
		function f(e) {
			if (e.endsWith("/..")) return e;
			let t = e.lastIndexOf("/");
			return e.slice(0, t + 1);
		}
		function p(e, t) {
			m(t, t.type), e.path === "/" ? e.path = t.path : e.path = f(t.path) + e.path;
		}
		function m(e, t) {
			let n = t <= 4, r = e.path.split("/"), i = 1, a = 0, o = !1;
			for (let e = 1; e < r.length; e++) {
				let t = r[e];
				if (!t) {
					o = !0;
					continue;
				}
				if (o = !1, t !== ".") {
					if (t === "..") {
						a ? (o = !0, a--, i--) : n && (r[i++] = t);
						continue;
					}
					r[i++] = t, a++;
				}
			}
			let s = "";
			for (let e = 1; e < i; e++) s += "/" + r[e];
			(!s || o && !s.endsWith("/..")) && (s += "/"), e.path = s;
		}
		function h(e, t) {
			if (!e && !t) return "";
			let n = d(e), r = n.type;
			if (t && r !== 7) {
				let e = d(t), i = e.type;
				switch (r) {
					case 1: n.hash = e.hash;
					case 2: n.query = e.query;
					case 3:
					case 4: p(n, e);
					case 5: n.user = e.user, n.host = e.host, n.port = e.port;
					case 6: n.scheme = e.scheme;
				}
				i > r && (r = i);
			}
			m(n, r);
			let i = n.query + n.hash;
			switch (r) {
				case 2:
				case 3: return i;
				case 4: {
					let r = n.path.slice(1);
					return r ? s(t || e) && !s(r) ? "./" + r + i : r + i : i || ".";
				}
				case 5: return n.path + i;
				default: return n.scheme + "//" + n.user + n.host + n.port + n.path + i;
			}
		}
		return h;
	}));
})))();
//#endregion
//#region node_modules/@jridgewell/gen-mapping/dist/gen-mapping.mjs
var Bt = class {
	constructor() {
		this._indexes = { __proto__: null }, this.array = [];
	}
};
function Vt(e) {
	return e;
}
function Ht(e, t) {
	return Vt(e)._indexes[t];
}
function Ut(e, t) {
	let n = Ht(e, t);
	if (n !== void 0) return n;
	let { array: r, _indexes: i } = Vt(e);
	return i[t] = r.push(t) - 1;
}
var Wt = 0, Gt = 1, Kt = 2, qt = 3, Jt = 4, Yt = -1, Xt = class {
	constructor({ file: e, sourceRoot: t } = {}) {
		this._names = new Bt(), this._sources = new Bt(), this._sourcesContent = [], this._mappings = [], this.file = e, this.sourceRoot = t, this._ignoreList = new Bt();
	}
};
function Zt(e) {
	return e;
}
var Qt = (e, t, n, r, i, a, o, s) => tn(!0, e, t, n, r, i, a, o, s);
function $t(e) {
	let { _mappings: t, _sources: n, _sourcesContent: r, _names: i, _ignoreList: a } = Zt(e);
	return on(t), {
		version: 3,
		file: e.file || void 0,
		names: i.array,
		sourceRoot: e.sourceRoot || void 0,
		sources: n.array,
		sourcesContent: r,
		mappings: t,
		ignoreList: a.array
	};
}
function en(e) {
	let t = $t(e);
	return Object.assign({}, t, { mappings: zt(t.mappings) });
}
function tn(e, t, n, r, i, a, o, s, c) {
	let { _mappings: l, _sources: u, _sourcesContent: d, _names: f } = Zt(t), p = nn(l, n), m = rn(p, r);
	if (!i) return e && sn(p, m) ? void 0 : an(p, m, [r]);
	let h = Ut(u, i), g = s ? Ut(f, s) : Yt;
	if (h === d.length && (d[h] = c ?? null), !(e && cn(p, m, h, a, o, g))) return an(p, m, s ? [
		r,
		h,
		a,
		o,
		g
	] : [
		r,
		h,
		a,
		o
	]);
}
function nn(e, t) {
	for (let n = e.length; n <= t; n++) e[n] = [];
	return e[t];
}
function rn(e, t) {
	let n = e.length;
	for (let r = n - 1; r >= 0 && !(t >= e[r][Wt]); n = r--);
	return n;
}
function an(e, t, n) {
	for (let n = e.length; n > t; n--) e[n] = e[n - 1];
	e[t] = n;
}
function on(e) {
	let { length: t } = e, n = t;
	for (let t = n - 1; t >= 0 && !(e[t].length > 0); n = t, t--);
	n < t && (e.length = n);
}
function sn(e, t) {
	return t === 0 || e[t - 1].length === 1;
}
function cn(e, t, n, r, i, a) {
	if (t === 0) return !1;
	let o = e[t - 1];
	return o.length !== 1 && n === o[Gt] && r === o[Kt] && i === o[qt] && a === (o.length === 5 ? o[Jt] : Yt);
}
//#endregion
//#region node_modules/sucrase/dist/esm/computeSourceMap.js
function ln({ code: e, mappings: t }, n, r, i, a) {
	let o = un(i, a), s = new Xt({ file: r.compiledFilename }), c = 0, l = t[0];
	for (; l === void 0 && c < t.length - 1;) c++, l = t[c];
	let u = 0, d = 0;
	l !== d && Qt(s, u, 0, n, u, 0);
	for (let r = 0; r < e.length; r++) {
		if (r === l) {
			let e = l - d, i = o[c];
			for (Qt(s, u, e, n, u, i); (l === r || l === void 0) && c < t.length - 1;) c++, l = t[c];
		}
		e.charCodeAt(r) === j.lineFeed && (u++, d = r + 1, l !== d && Qt(s, u, 0, n, u, 0));
	}
	let { sourceRoot: f, sourcesContent: p, ...m } = en(s);
	return m;
}
function un(e, t) {
	let n = Array(t.length), r = 0, i = t[r].start, a = 0;
	for (let o = 0; o < e.length; o++) o === i && (n[r] = i - a, r++, i = t[r].start), e.charCodeAt(o) === j.lineFeed && (a = o + 1);
	return n;
}
//#endregion
//#region node_modules/sucrase/dist/esm/HelperManager.js
var dn = {
	require: "\n    import {createRequire as CREATE_REQUIRE_NAME} from \"module\";\n    const require = CREATE_REQUIRE_NAME(import.meta.url);\n  ",
	interopRequireWildcard: "\n    function interopRequireWildcard(obj) {\n      if (obj && obj.__esModule) {\n        return obj;\n      } else {\n        var newObj = {};\n        if (obj != null) {\n          for (var key in obj) {\n            if (Object.prototype.hasOwnProperty.call(obj, key)) {\n              newObj[key] = obj[key];\n            }\n          }\n        }\n        newObj.default = obj;\n        return newObj;\n      }\n    }\n  ",
	interopRequireDefault: "\n    function interopRequireDefault(obj) {\n      return obj && obj.__esModule ? obj : { default: obj };\n    }\n  ",
	createNamedExportFrom: "\n    function createNamedExportFrom(obj, localName, importedName) {\n      Object.defineProperty(exports, localName, {enumerable: true, configurable: true, get: () => obj[importedName]});\n    }\n  ",
	createStarExport: "\n    function createStarExport(obj) {\n      Object.keys(obj)\n        .filter((key) => key !== \"default\" && key !== \"__esModule\")\n        .forEach((key) => {\n          if (exports.hasOwnProperty(key)) {\n            return;\n          }\n          Object.defineProperty(exports, key, {enumerable: true, configurable: true, get: () => obj[key]});\n        });\n    }\n  ",
	nullishCoalesce: "\n    function nullishCoalesce(lhs, rhsFn) {\n      if (lhs != null) {\n        return lhs;\n      } else {\n        return rhsFn();\n      }\n    }\n  ",
	asyncNullishCoalesce: "\n    async function asyncNullishCoalesce(lhs, rhsFn) {\n      if (lhs != null) {\n        return lhs;\n      } else {\n        return await rhsFn();\n      }\n    }\n  ",
	optionalChain: "\n    function optionalChain(ops) {\n      let lastAccessLHS = undefined;\n      let value = ops[0];\n      let i = 1;\n      while (i < ops.length) {\n        const op = ops[i];\n        const fn = ops[i + 1];\n        i += 2;\n        if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) {\n          return undefined;\n        }\n        if (op === 'access' || op === 'optionalAccess') {\n          lastAccessLHS = value;\n          value = fn(value);\n        } else if (op === 'call' || op === 'optionalCall') {\n          value = fn((...args) => value.call(lastAccessLHS, ...args));\n          lastAccessLHS = undefined;\n        }\n      }\n      return value;\n    }\n  ",
	asyncOptionalChain: "\n    async function asyncOptionalChain(ops) {\n      let lastAccessLHS = undefined;\n      let value = ops[0];\n      let i = 1;\n      while (i < ops.length) {\n        const op = ops[i];\n        const fn = ops[i + 1];\n        i += 2;\n        if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) {\n          return undefined;\n        }\n        if (op === 'access' || op === 'optionalAccess') {\n          lastAccessLHS = value;\n          value = await fn(value);\n        } else if (op === 'call' || op === 'optionalCall') {\n          value = await fn((...args) => value.call(lastAccessLHS, ...args));\n          lastAccessLHS = undefined;\n        }\n      }\n      return value;\n    }\n  ",
	optionalChainDelete: "\n    function optionalChainDelete(ops) {\n      const result = OPTIONAL_CHAIN_NAME(ops);\n      return result == null ? true : result;\n    }\n  ",
	asyncOptionalChainDelete: "\n    async function asyncOptionalChainDelete(ops) {\n      const result = await ASYNC_OPTIONAL_CHAIN_NAME(ops);\n      return result == null ? true : result;\n    }\n  "
}, fn = class e {
	__init() {
		this.helperNames = {};
	}
	__init2() {
		this.createRequireName = null;
	}
	constructor(t) {
		this.nameManager = t, e.prototype.__init.call(this), e.prototype.__init2.call(this);
	}
	getHelperName(e) {
		let t = this.helperNames[e];
		return t || (t = this.nameManager.claimFreeName(`_${e}`), this.helperNames[e] = t, t);
	}
	emitHelpers() {
		let e = "";
		this.helperNames.optionalChainDelete && this.getHelperName("optionalChain"), this.helperNames.asyncOptionalChainDelete && this.getHelperName("asyncOptionalChain");
		for (let [t, n] of Object.entries(dn)) {
			let r = this.helperNames[t], i = n;
			t === "optionalChainDelete" ? i = i.replace("OPTIONAL_CHAIN_NAME", this.helperNames.optionalChain) : t === "asyncOptionalChainDelete" ? i = i.replace("ASYNC_OPTIONAL_CHAIN_NAME", this.helperNames.asyncOptionalChain) : t === "require" && (this.createRequireName === null && (this.createRequireName = this.nameManager.claimFreeName("_createRequire")), i = i.replace(/CREATE_REQUIRE_NAME/g, this.createRequireName)), r && (e += " ", e += i.replace(t, r).replace(/\s+/g, " ").trim());
		}
		return e;
	}
};
//#endregion
//#region node_modules/sucrase/dist/esm/identifyShadowedGlobals.js
function pn(e, t, n) {
	mn(e, n) && hn(e, t, n);
}
function mn(e, t) {
	for (let n of e.tokens) if (n.type === A.name && !n.isType && Te(n) && t.has(e.identifierNameForToken(n))) return !0;
	return !1;
}
function hn(e, t, n) {
	let r = [], i = t.length - 1;
	for (let a = e.tokens.length - 1;; a--) {
		for (; r.length > 0 && r[r.length - 1].startTokenIndex === a + 1;) r.pop();
		for (; i >= 0 && t[i].endTokenIndex === a + 1;) r.push(t[i]), i--;
		if (a < 0) break;
		let o = e.tokens[a], s = e.identifierNameForToken(o);
		if (r.length > 1 && !o.isType && o.type === A.name && n.has(s)) {
			if (De(o)) gn(r[r.length - 1], e, s);
			else if (Oe(o)) {
				let t = r.length - 1;
				for (; t > 0 && !r[t].isFunctionScope;) t--;
				if (t < 0) throw Error("Did not find parent function scope.");
				gn(r[t], e, s);
			}
		}
	}
	if (r.length > 0) throw Error("Expected empty scope stack after processing file.");
}
function gn(e, t, n) {
	for (let r = e.startTokenIndex; r < e.endTokenIndex; r++) {
		let e = t.tokens[r];
		(e.type === A.name || e.type === A.jsxName) && t.identifierNameForToken(e) === n && (e.shadowsGlobal = !0);
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getIdentifierNames.js
function _n(e, t) {
	let n = [];
	for (let r of t) r.type === A.name && n.push(e.slice(r.start, r.end));
	return n;
}
//#endregion
//#region node_modules/sucrase/dist/esm/NameManager.js
var vn = class e {
	__init() {
		this.usedNames = /* @__PURE__ */ new Set();
	}
	constructor(t, n) {
		e.prototype.__init.call(this), this.usedNames = new Set(_n(t, n));
	}
	claimFreeName(e) {
		let t = this.findFreeName(e);
		return this.usedNames.add(t), t;
	}
	findFreeName(e) {
		if (!this.usedNames.has(e)) return e;
		let t = 2;
		for (; this.usedNames.has(e + String(t));) t++;
		return e + String(t);
	}
}, yn = /* @__PURE__ */ o(((e) => {
	var t = e && e.__extends || (function() {
		var e = function(t, n) {
			return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
				e.__proto__ = t;
			} || function(e, t) {
				for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
			}, e(t, n);
		};
		return function(t, n) {
			e(t, n);
			function r() {
				this.constructor = t;
			}
			t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
		};
	})();
	Object.defineProperty(e, "__esModule", { value: !0 }), e.DetailContext = e.NoopContext = e.VError = void 0;
	var n = function(e) {
		t(n, e);
		function n(t, r) {
			var i = e.call(this, r) || this;
			return i.path = t, Object.setPrototypeOf(i, n.prototype), i;
		}
		return n;
	}(Error);
	e.VError = n, e.NoopContext = function() {
		function e() {}
		return e.prototype.fail = function(e, t, n) {
			return !1;
		}, e.prototype.unionResolver = function() {
			return this;
		}, e.prototype.createContext = function() {
			return this;
		}, e.prototype.resolveUnion = function(e) {}, e;
	}();
	var r = function() {
		function e() {
			this._propNames = [""], this._messages = [null], this._score = 0;
		}
		return e.prototype.fail = function(e, t, n) {
			return this._propNames.push(e), this._messages.push(t), this._score += n, !1;
		}, e.prototype.unionResolver = function() {
			return new i();
		}, e.prototype.resolveUnion = function(e) {
			for (var t, n, r = e, i = null, a = 0, o = r.contexts; a < o.length; a++) {
				var s = o[a];
				(!i || s._score >= i._score) && (i = s);
			}
			i && i._score > 0 && ((t = this._propNames).push.apply(t, i._propNames), (n = this._messages).push.apply(n, i._messages));
		}, e.prototype.getError = function(e) {
			for (var t = [], r = this._propNames.length - 1; r >= 0; r--) {
				var i = this._propNames[r];
				e += typeof i == "number" ? "[" + i + "]" : i ? "." + i : "";
				var a = this._messages[r];
				a && t.push(e + " " + a);
			}
			return new n(e, t.join("; "));
		}, e.prototype.getErrorDetail = function(e) {
			for (var t = [], n = this._propNames.length - 1; n >= 0; n--) {
				var r = this._propNames[n];
				e += typeof r == "number" ? "[" + r + "]" : r ? "." + r : "";
				var i = this._messages[n];
				i && t.push({
					path: e,
					message: i
				});
			}
			for (var a = null, n = t.length - 1; n >= 0; n--) a && (t[n].nested = [a]), a = t[n];
			return a;
		}, e;
	}();
	e.DetailContext = r;
	var i = function() {
		function e() {
			this.contexts = [];
		}
		return e.prototype.createContext = function() {
			var e = new r();
			return this.contexts.push(e), e;
		}, e;
	}();
})), bn = /* @__PURE__ */ o(((e) => {
	var t = e && e.__extends || (function() {
		var e = function(t, n) {
			return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
				e.__proto__ = t;
			} || function(e, t) {
				for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
			}, e(t, n);
		};
		return function(t, n) {
			e(t, n);
			function r() {
				this.constructor = t;
			}
			t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
		};
	})();
	Object.defineProperty(e, "__esModule", { value: !0 }), e.basicTypes = e.BasicType = e.TParamList = e.TParam = e.param = e.TFunc = e.func = e.TProp = e.TOptional = e.opt = e.TIface = e.iface = e.TEnumLiteral = e.enumlit = e.TEnumType = e.enumtype = e.TIntersection = e.intersection = e.TUnion = e.union = e.TTuple = e.tuple = e.TArray = e.array = e.TLiteral = e.lit = e.TName = e.name = e.TType = void 0;
	var n = yn(), r = function() {
		function e() {}
		return e;
	}();
	e.TType = r;
	function i(e) {
		return typeof e == "string" ? o(e) : e;
	}
	function a(e, t) {
		var n = e[t];
		if (!n) throw Error("Unknown type " + t);
		return n;
	}
	function o(e) {
		return new s(e);
	}
	e.name = o;
	var s = function(e) {
		t(n, e);
		function n(t) {
			var n = e.call(this) || this;
			return n.name = t, n._failMsg = "is not a " + t, n;
		}
		return n.prototype.getChecker = function(e, t, r) {
			var i = this, o = a(e, this.name), s = o.getChecker(e, t, r);
			return o instanceof A || o instanceof n ? s : function(e, t) {
				return s(e, t) ? !0 : t.fail(null, i._failMsg, 0);
			};
		}, n;
	}(r);
	e.TName = s;
	function c(e) {
		return new l(e);
	}
	e.lit = c;
	var l = function(e) {
		t(n, e);
		function n(t) {
			var n = e.call(this) || this;
			return n.value = t, n.name = JSON.stringify(t), n._failMsg = "is not " + n.name, n;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = this;
			return function(e, t) {
				return e === n.value || t.fail(null, n._failMsg, -1);
			};
		}, n;
	}(r);
	e.TLiteral = l;
	function u(e) {
		return new d(i(e));
	}
	e.array = u;
	var d = function(e) {
		t(n, e);
		function n(t) {
			var n = e.call(this) || this;
			return n.ttype = t, n;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = this.ttype.getChecker(e, t);
			return function(e, t) {
				if (!Array.isArray(e)) return t.fail(null, "is not an array", 0);
				for (var r = 0; r < e.length; r++) if (!n(e[r], t)) return t.fail(r, null, 1);
				return !0;
			};
		}, n;
	}(r);
	e.TArray = d;
	function f() {
		return new p([...arguments].map(function(e) {
			return i(e);
		}));
	}
	e.tuple = f;
	var p = function(e) {
		t(n, e);
		function n(t) {
			var n = e.call(this) || this;
			return n.ttypes = t, n;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = this.ttypes.map(function(n) {
				return n.getChecker(e, t);
			}), r = function(e, t) {
				if (!Array.isArray(e)) return t.fail(null, "is not an array", 0);
				for (var r = 0; r < n.length; r++) if (!n[r](e[r], t)) return t.fail(r, null, 1);
				return !0;
			};
			return t ? function(e, t) {
				return r(e, t) ? e.length <= n.length || t.fail(n.length, "is extraneous", 2) : !1;
			} : r;
		}, n;
	}(r);
	e.TTuple = p;
	function m() {
		return new h([...arguments].map(function(e) {
			return i(e);
		}));
	}
	e.union = m;
	var h = function(e) {
		t(n, e);
		function n(t) {
			var n = e.call(this) || this;
			n.ttypes = t;
			var r = t.map(function(e) {
				return e instanceof s || e instanceof l ? e.name : null;
			}).filter(function(e) {
				return e;
			}), i = t.length - r.length;
			return r.length ? (i > 0 && r.push(i + " more"), n._failMsg = "is none of " + r.join(", ")) : n._failMsg = "is none of " + i + " types", n;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = this, r = this.ttypes.map(function(n) {
				return n.getChecker(e, t);
			});
			return function(e, t) {
				for (var i = t.unionResolver(), a = 0; a < r.length; a++) if (r[a](e, i.createContext())) return !0;
				return t.resolveUnion(i), t.fail(null, n._failMsg, 0);
			};
		}, n;
	}(r);
	e.TUnion = h;
	function g() {
		return new _([...arguments].map(function(e) {
			return i(e);
		}));
	}
	e.intersection = g;
	var _ = function(e) {
		t(n, e);
		function n(t) {
			var n = e.call(this) || this;
			return n.ttypes = t, n;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = /* @__PURE__ */ new Set(), r = this.ttypes.map(function(r) {
				return r.getChecker(e, t, n);
			});
			return function(e, t) {
				return r.every(function(n) {
					return n(e, t);
				}) ? !0 : t.fail(null, null, 0);
			};
		}, n;
	}(r);
	e.TIntersection = _;
	function v(e) {
		return new y(e);
	}
	e.enumtype = v;
	var y = function(e) {
		t(n, e);
		function n(t) {
			var n = e.call(this) || this;
			return n.members = t, n.validValues = /* @__PURE__ */ new Set(), n._failMsg = "is not a valid enum value", n.validValues = new Set(Object.keys(t).map(function(e) {
				return t[e];
			})), n;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = this;
			return function(e, t) {
				return n.validValues.has(e) ? !0 : t.fail(null, n._failMsg, 0);
			};
		}, n;
	}(r);
	e.TEnumType = y;
	function b(e, t) {
		return new x(e, t);
	}
	e.enumlit = b;
	var x = function(e) {
		t(n, e);
		function n(t, n) {
			var r = e.call(this) || this;
			return r.enumName = t, r.prop = n, r._failMsg = "is not " + t + "." + n, r;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = this, r = a(e, this.enumName);
			if (!(r instanceof y)) throw Error("Type " + this.enumName + " used in enumlit is not an enum type");
			var i = r.members[this.prop];
			if (!r.members.hasOwnProperty(this.prop)) throw Error("Unknown value " + this.enumName + "." + this.prop + " used in enumlit");
			return function(e, t) {
				return e === i || t.fail(null, n._failMsg, -1);
			};
		}, n;
	}(r);
	e.TEnumLiteral = x;
	function S(e) {
		return Object.keys(e).map(function(t) {
			return C(t, e[t]);
		});
	}
	function C(e, t) {
		return t instanceof ee ? new te(e, t.ttype, !0) : new te(e, i(t), !1);
	}
	function w(e, t) {
		return new T(e, S(t));
	}
	e.iface = w;
	var T = function(e) {
		t(r, e);
		function r(t, n) {
			var r = e.call(this) || this;
			return r.bases = t, r.props = n, r.propSet = new Set(n.map(function(e) {
				return e.name;
			})), r;
		}
		return r.prototype.getChecker = function(e, t, r) {
			var i = this, o = this.bases.map(function(n) {
				return a(e, n).getChecker(e, t);
			}), s = this.props.map(function(n) {
				return n.ttype.getChecker(e, t);
			}), c = new n.NoopContext(), l = this.props.map(function(e, t) {
				return !e.isOpt && !s[t](void 0, c);
			}), u = function(e, t) {
				if (typeof e != "object" || !e) return t.fail(null, "is not an object", 0);
				for (var n = 0; n < o.length; n++) if (!o[n](e, t)) return !1;
				for (var n = 0; n < s.length; n++) {
					var r = i.props[n].name, a = e[r];
					if (a === void 0) {
						if (l[n]) return t.fail(r, "is missing", 1);
					} else if (!s[n](a, t)) return t.fail(r, null, 1);
				}
				return !0;
			};
			if (!t) return u;
			var d = this.propSet;
			return r && (this.propSet.forEach(function(e) {
				return r.add(e);
			}), d = r), function(e, t) {
				if (!u(e, t)) return !1;
				for (var n in e) if (!d.has(n)) return t.fail(n, "is extraneous", 2);
				return !0;
			};
		}, r;
	}(r);
	e.TIface = T;
	function E(e) {
		return new ee(i(e));
	}
	e.opt = E;
	var ee = function(e) {
		t(n, e);
		function n(t) {
			var n = e.call(this) || this;
			return n.ttype = t, n;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = this.ttype.getChecker(e, t);
			return function(e, t) {
				return e === void 0 || n(e, t);
			};
		}, n;
	}(r);
	e.TOptional = ee;
	var te = function() {
		function e(e, t, n) {
			this.name = e, this.ttype = t, this.isOpt = n;
		}
		return e;
	}();
	e.TProp = te;
	function ne(e) {
		return new re(new k([...arguments].slice(1)), i(e));
	}
	e.func = ne;
	var re = function(e) {
		t(n, e);
		function n(t, n) {
			var r = e.call(this) || this;
			return r.paramList = t, r.result = n, r;
		}
		return n.prototype.getChecker = function(e, t) {
			return function(e, t) {
				return typeof e == "function" || t.fail(null, "is not a function", 0);
			};
		}, n;
	}(r);
	e.TFunc = re;
	function D(e, t, n) {
		return new O(e, i(t), !!n);
	}
	e.param = D;
	var O = function() {
		function e(e, t, n) {
			this.name = e, this.ttype = t, this.isOpt = n;
		}
		return e;
	}();
	e.TParam = O;
	var k = function(e) {
		t(r, e);
		function r(t) {
			var n = e.call(this) || this;
			return n.params = t, n;
		}
		return r.prototype.getChecker = function(e, t) {
			var r = this, i = this.params.map(function(n) {
				return n.ttype.getChecker(e, t);
			}), a = new n.NoopContext(), o = this.params.map(function(e, t) {
				return !e.isOpt && !i[t](void 0, a);
			}), s = function(e, t) {
				if (!Array.isArray(e)) return t.fail(null, "is not an array", 0);
				for (var n = 0; n < i.length; n++) {
					var a = r.params[n];
					if (e[n] === void 0) {
						if (o[n]) return t.fail(a.name, "is missing", 1);
					} else if (!i[n](e[n], t)) return t.fail(a.name, null, 1);
				}
				return !0;
			};
			return t ? function(e, t) {
				return s(e, t) ? e.length <= i.length || t.fail(i.length, "is extraneous", 2) : !1;
			} : s;
		}, r;
	}(r);
	e.TParamList = k;
	var A = function(e) {
		t(n, e);
		function n(t, n) {
			var r = e.call(this) || this;
			return r.validator = t, r.message = n, r;
		}
		return n.prototype.getChecker = function(e, t) {
			var n = this;
			return function(e, t) {
				return n.validator(e) ? !0 : t.fail(null, n.message, 0);
			};
		}, n;
	}(r);
	e.BasicType = A, e.basicTypes = {
		any: new A(function(e) {
			return !0;
		}, "is invalid"),
		number: new A(function(e) {
			return typeof e == "number";
		}, "is not a number"),
		object: new A(function(e) {
			return typeof e == "object" && e;
		}, "is not an object"),
		boolean: new A(function(e) {
			return typeof e == "boolean";
		}, "is not a boolean"),
		string: new A(function(e) {
			return typeof e == "string";
		}, "is not a string"),
		symbol: new A(function(e) {
			return typeof e == "symbol";
		}, "is not a symbol"),
		void: new A(function(e) {
			return e == null;
		}, "is not void"),
		undefined: new A(function(e) {
			return e === void 0;
		}, "is not undefined"),
		null: new A(function(e) {
			return e === null;
		}, "is not null"),
		never: new A(function(e) {
			return !1;
		}, "is unexpected"),
		Date: new A(ae("[object Date]"), "is not a Date"),
		RegExp: new A(ae("[object RegExp]"), "is not a RegExp")
	};
	var ie = Object.prototype.toString;
	function ae(e) {
		return function(t) {
			return typeof t == "object" && t && ie.call(t) === e;
		};
	}
	typeof Buffer < "u" && (e.basicTypes.Buffer = new A(function(e) {
		return Buffer.isBuffer(e);
	}, "is not a Buffer"));
	for (var oe = function(t) {
		e.basicTypes[t.name] = new A(function(e) {
			return e instanceof t;
		}, "is not a " + t.name);
	}, se = 0, j = [
		Int8Array,
		Uint8Array,
		Uint8ClampedArray,
		Int16Array,
		Uint16Array,
		Int32Array,
		Uint32Array,
		Float32Array,
		Float64Array,
		ArrayBuffer
	]; se < j.length; se++) {
		var ce = j[se];
		oe(ce);
	}
})), xn = /* @__PURE__ */ l((/* @__PURE__ */ o(((e) => {
	var t = e && e.__spreadArrays || function() {
		for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
		for (var r = Array(e), i = 0, t = 0; t < n; t++) for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++) r[i] = a[o];
		return r;
	};
	Object.defineProperty(e, "__esModule", { value: !0 }), e.Checker = e.createCheckers = void 0;
	var n = bn(), r = yn(), i = bn();
	Object.defineProperty(e, "TArray", {
		enumerable: !0,
		get: function() {
			return i.TArray;
		}
	}), Object.defineProperty(e, "TEnumType", {
		enumerable: !0,
		get: function() {
			return i.TEnumType;
		}
	}), Object.defineProperty(e, "TEnumLiteral", {
		enumerable: !0,
		get: function() {
			return i.TEnumLiteral;
		}
	}), Object.defineProperty(e, "TFunc", {
		enumerable: !0,
		get: function() {
			return i.TFunc;
		}
	}), Object.defineProperty(e, "TIface", {
		enumerable: !0,
		get: function() {
			return i.TIface;
		}
	}), Object.defineProperty(e, "TLiteral", {
		enumerable: !0,
		get: function() {
			return i.TLiteral;
		}
	}), Object.defineProperty(e, "TName", {
		enumerable: !0,
		get: function() {
			return i.TName;
		}
	}), Object.defineProperty(e, "TOptional", {
		enumerable: !0,
		get: function() {
			return i.TOptional;
		}
	}), Object.defineProperty(e, "TParam", {
		enumerable: !0,
		get: function() {
			return i.TParam;
		}
	}), Object.defineProperty(e, "TParamList", {
		enumerable: !0,
		get: function() {
			return i.TParamList;
		}
	}), Object.defineProperty(e, "TProp", {
		enumerable: !0,
		get: function() {
			return i.TProp;
		}
	}), Object.defineProperty(e, "TTuple", {
		enumerable: !0,
		get: function() {
			return i.TTuple;
		}
	}), Object.defineProperty(e, "TType", {
		enumerable: !0,
		get: function() {
			return i.TType;
		}
	}), Object.defineProperty(e, "TUnion", {
		enumerable: !0,
		get: function() {
			return i.TUnion;
		}
	}), Object.defineProperty(e, "TIntersection", {
		enumerable: !0,
		get: function() {
			return i.TIntersection;
		}
	}), Object.defineProperty(e, "array", {
		enumerable: !0,
		get: function() {
			return i.array;
		}
	}), Object.defineProperty(e, "enumlit", {
		enumerable: !0,
		get: function() {
			return i.enumlit;
		}
	}), Object.defineProperty(e, "enumtype", {
		enumerable: !0,
		get: function() {
			return i.enumtype;
		}
	}), Object.defineProperty(e, "func", {
		enumerable: !0,
		get: function() {
			return i.func;
		}
	}), Object.defineProperty(e, "iface", {
		enumerable: !0,
		get: function() {
			return i.iface;
		}
	}), Object.defineProperty(e, "lit", {
		enumerable: !0,
		get: function() {
			return i.lit;
		}
	}), Object.defineProperty(e, "name", {
		enumerable: !0,
		get: function() {
			return i.name;
		}
	}), Object.defineProperty(e, "opt", {
		enumerable: !0,
		get: function() {
			return i.opt;
		}
	}), Object.defineProperty(e, "param", {
		enumerable: !0,
		get: function() {
			return i.param;
		}
	}), Object.defineProperty(e, "tuple", {
		enumerable: !0,
		get: function() {
			return i.tuple;
		}
	}), Object.defineProperty(e, "union", {
		enumerable: !0,
		get: function() {
			return i.union;
		}
	}), Object.defineProperty(e, "intersection", {
		enumerable: !0,
		get: function() {
			return i.intersection;
		}
	}), Object.defineProperty(e, "BasicType", {
		enumerable: !0,
		get: function() {
			return i.BasicType;
		}
	});
	var a = yn();
	Object.defineProperty(e, "VError", {
		enumerable: !0,
		get: function() {
			return a.VError;
		}
	});
	function o() {
		for (var e = [...arguments], r = Object.assign.apply(Object, t([{}, n.basicTypes], e)), i = {}, a = 0, o = e; a < o.length; a++) for (var c = o[a], l = 0, u = Object.keys(c); l < u.length; l++) {
			var d = u[l];
			i[d] = new s(r, c[d]);
		}
		return i;
	}
	e.createCheckers = o;
	var s = function() {
		function e(e, t, r) {
			if (r === void 0 && (r = "value"), this.suite = e, this.ttype = t, this._path = r, this.props = /* @__PURE__ */ new Map(), t instanceof n.TIface) for (var i = 0, a = t.props; i < a.length; i++) {
				var o = a[i];
				this.props.set(o.name, o.ttype);
			}
			this.checkerPlain = this.ttype.getChecker(e, !1), this.checkerStrict = this.ttype.getChecker(e, !0);
		}
		return e.prototype.setReportedPath = function(e) {
			this._path = e;
		}, e.prototype.check = function(e) {
			return this._doCheck(this.checkerPlain, e);
		}, e.prototype.test = function(e) {
			return this.checkerPlain(e, new r.NoopContext());
		}, e.prototype.validate = function(e) {
			return this._doValidate(this.checkerPlain, e);
		}, e.prototype.strictCheck = function(e) {
			return this._doCheck(this.checkerStrict, e);
		}, e.prototype.strictTest = function(e) {
			return this.checkerStrict(e, new r.NoopContext());
		}, e.prototype.strictValidate = function(e) {
			return this._doValidate(this.checkerStrict, e);
		}, e.prototype.getProp = function(t) {
			var n = this.props.get(t);
			if (!n) throw Error("Type has no property " + t);
			return new e(this.suite, n, this._path + "." + t);
		}, e.prototype.methodArgs = function(t) {
			var n = this._getMethod(t);
			return new e(this.suite, n.paramList);
		}, e.prototype.methodResult = function(t) {
			var n = this._getMethod(t);
			return new e(this.suite, n.result);
		}, e.prototype.getArgs = function() {
			if (!(this.ttype instanceof n.TFunc)) throw Error("getArgs() applied to non-function");
			return new e(this.suite, this.ttype.paramList);
		}, e.prototype.getResult = function() {
			if (!(this.ttype instanceof n.TFunc)) throw Error("getResult() applied to non-function");
			return new e(this.suite, this.ttype.result);
		}, e.prototype.getType = function() {
			return this.ttype;
		}, e.prototype._doCheck = function(e, t) {
			if (!e(t, new r.NoopContext())) {
				var n = new r.DetailContext();
				throw e(t, n), n.getError(this._path);
			}
		}, e.prototype._doValidate = function(e, t) {
			if (e(t, new r.NoopContext())) return null;
			var n = new r.DetailContext();
			return e(t, n), n.getErrorDetail(this._path);
		}, e.prototype._getMethod = function(e) {
			var t = this.props.get(e);
			if (!t) throw Error("Type has no property " + e);
			if (!(t instanceof n.TFunc)) throw Error("Property " + e + " is not a method");
			return t;
		}, e;
	}();
	e.Checker = s;
})))()), Sn = {
	Transform: xn.union(xn.lit("jsx"), xn.lit("typescript"), xn.lit("flow"), xn.lit("imports"), xn.lit("react-hot-loader"), xn.lit("jest")),
	SourceMapOptions: xn.iface([], { compiledFilename: "string" }),
	Options: xn.iface([], {
		transforms: xn.array("Transform"),
		disableESTransforms: xn.opt("boolean"),
		jsxRuntime: xn.opt(xn.union(xn.lit("classic"), xn.lit("automatic"), xn.lit("preserve"))),
		production: xn.opt("boolean"),
		jsxImportSource: xn.opt("string"),
		jsxPragma: xn.opt("string"),
		jsxFragmentPragma: xn.opt("string"),
		keepUnusedImports: xn.opt("boolean"),
		preserveDynamicImport: xn.opt("boolean"),
		injectCreateRequireForImportRequire: xn.opt("boolean"),
		enableLegacyTypeScriptModuleInterop: xn.opt("boolean"),
		enableLegacyBabel5ModuleInterop: xn.opt("boolean"),
		sourceMapOptions: xn.opt("SourceMapOptions"),
		filePath: xn.opt("string")
	})
}, { Options: Cn } = (0, xn.createCheckers)(Sn);
function wn(e) {
	Cn.strictCheck(e);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/lval.js
function Tn() {
	J(), Ui(!1);
}
function En(e) {
	J(), An(e);
}
function Dn(e) {
	ja(), kn(e);
}
function On() {
	ja(), P.tokens[P.tokens.length - 1].identifierRole = q.ImportDeclaration;
}
function kn(e) {
	let t;
	t = P.scopeDepth === 0 ? q.TopLevelDeclaration : e ? q.BlockScopedDeclaration : q.FunctionScopedDeclaration, P.tokens[P.tokens.length - 1].identifierRole = t;
}
function An(e) {
	switch (P.type) {
		case A._this: {
			let e = Ne(0);
			J(), Pe(e);
			return;
		}
		case A._yield:
		case A.name:
			P.type = A.name, Dn(e);
			return;
		case A.bracketL:
			J(), jn(A.bracketR, e, !0);
			return;
		case A.braceL:
			ya(!0, e);
			return;
		default: W();
	}
}
function jn(e, t, n = !1, r = !1, i = 0) {
	let a = !0, o = !1, s = P.tokens.length;
	for (; !Y(e) && !P.error;) if (a ? a = !1 : (U(A.comma), P.tokens[P.tokens.length - 1].contextId = i, !o && P.tokens[s].isType && (P.tokens[P.tokens.length - 1].isType = !0, o = !0)), !(n && X(A.comma))) {
		if (Y(e)) break;
		if (X(A.ellipsis)) {
			En(t), Nn(), Y(A.comma), U(e);
			break;
		} else Mn(r, t);
	}
}
function Mn(e, t) {
	e && Rn([
		k._public,
		k._protected,
		k._private,
		k._readonly,
		k._override
	]), Pn(t), Nn(), Pn(t, !0);
}
function Nn() {
	N ? Uo() : M && Ci();
}
function Pn(e, t = !1) {
	if (t || An(e), !Y(A.eq)) return;
	let n = P.tokens.length - 1;
	Ui(), P.tokens[n].rhsEndIndex = P.tokens.length;
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/typescript.js
function Fn() {
	return X(A.name);
}
function In() {
	return X(A.name) || !!(P.type & A.IS_KEYWORD) || X(A.string) || X(A.num) || X(A.bigint) || X(A.decimal);
}
function Ln() {
	let e = P.snapshot();
	return J(), (X(A.bracketL) || X(A.braceL) || X(A.star) || X(A.ellipsis) || X(A.hash) || In()) && !ge() ? !0 : (P.restoreFromSnapshot(e), !1);
}
function Rn(e) {
	for (; zn(e) !== null;);
}
function zn(e) {
	if (!X(A.name)) return null;
	let t = P.contextualKeyword;
	if (e.indexOf(t) !== -1 && Ln()) {
		switch (t) {
			case k._readonly:
				P.tokens[P.tokens.length - 1].type = A._readonly;
				break;
			case k._abstract:
				P.tokens[P.tokens.length - 1].type = A._abstract;
				break;
			case k._static:
				P.tokens[P.tokens.length - 1].type = A._static;
				break;
			case k._public:
				P.tokens[P.tokens.length - 1].type = A._public;
				break;
			case k._private:
				P.tokens[P.tokens.length - 1].type = A._private;
				break;
			case k._protected:
				P.tokens[P.tokens.length - 1].type = A._protected;
				break;
			case k._override:
				P.tokens[P.tokens.length - 1].type = A._override;
				break;
			case k._declare:
				P.tokens[P.tokens.length - 1].type = A._declare;
				break;
			default: break;
		}
		return t;
	}
	return null;
}
function Bn() {
	for (ja(); Y(A.dot);) ja();
}
function Vn() {
	Bn(), !ge() && X(A.lessThan) && ni();
}
function Hn() {
	J(), Ar();
}
function Un() {
	J();
}
function Wn() {
	U(A._typeof), X(A._import) ? Gn() : Bn(), !ge() && X(A.lessThan) && ni();
}
function Gn() {
	U(A._import), U(A.parenL), U(A.string), U(A.parenR), Y(A.dot) && Bn(), X(A.lessThan) && ni();
}
function Kn() {
	Y(A._const);
	let e = Y(A._in), t = R(k._out);
	Y(A._const), (e || t) && !X(A.name) ? P.tokens[P.tokens.length - 1].type = A.name : ja(), Y(A._extends) && jr(), Y(A.eq) && jr();
}
function qn() {
	X(A.lessThan) && Jn();
}
function Jn() {
	let e = Ne(0);
	for (X(A.lessThan) || X(A.typeParameterStart) ? J() : W(); !Y(A.greaterThan) && !P.error;) Kn(), Y(A.comma);
	Pe(e);
}
function Yn(e) {
	let t = e === A.arrow;
	qn(), U(A.parenL), P.scopeDepth++, Xn(!1), P.scopeDepth--, (t || X(e)) && Tr(e);
}
function Xn(e) {
	jn(A.parenR, e);
}
function Zn() {
	Y(A.comma) || H();
}
function Qn() {
	Yn(A.colon), Zn();
}
function $n() {
	let e = P.snapshot();
	J();
	let t = Y(A.name) && X(A.colon);
	return P.restoreFromSnapshot(e), t;
}
function er() {
	if (!(X(A.bracketL) && $n())) return !1;
	let e = Ne(0);
	return U(A.bracketL), ja(), Ar(), U(A.bracketR), Dr(), Zn(), Pe(e), !0;
}
function tr(e) {
	Y(A.question), !e && (X(A.parenL) || X(A.lessThan)) ? (Yn(A.colon), Zn()) : (Dr(), Zn());
}
function nr() {
	if (X(A.parenL) || X(A.lessThan)) {
		Qn();
		return;
	}
	if (X(A._new)) {
		J(), X(A.parenL) || X(A.lessThan) ? Qn() : tr(!1);
		return;
	}
	let e = !!zn([k._readonly]);
	er() || ((L(k._get) || L(k._set)) && Ln(), wa(-1), tr(e));
}
function rr() {
	ir();
}
function ir() {
	for (U(A.braceL); !Y(A.braceR) && !P.error;) nr();
}
function ar() {
	let e = P.snapshot(), t = or();
	return P.restoreFromSnapshot(e), t;
}
function or() {
	return J(), Y(A.plus) || Y(A.minus) ? L(k._readonly) : (L(k._readonly) && J(), !X(A.bracketL) || (J(), !Fn()) ? !1 : (J(), X(A._in)));
}
function sr() {
	ja(), U(A._in), jr();
}
function cr() {
	U(A.braceL), X(A.plus) || X(A.minus) ? (J(), z(k._readonly)) : R(k._readonly), U(A.bracketL), sr(), R(k._as) && jr(), U(A.bracketR), X(A.plus) || X(A.minus) ? (J(), U(A.question)) : Y(A.question), Or(), H(), U(A.braceR);
}
function lr() {
	for (U(A.bracketL); !Y(A.bracketR) && !P.error;) ur(), Y(A.comma);
}
function ur() {
	Y(A.ellipsis) ? jr() : (jr(), Y(A.question)), Y(A.colon) && jr();
}
function dr() {
	U(A.parenL), jr(), U(A.parenR);
}
function fr() {
	for (je(), je(); !X(A.backQuote) && !P.error;) U(A.dollarBraceL), jr(), je(), je();
	J();
}
var pr;
(function(e) {
	e[e.TSFunctionType = 0] = "TSFunctionType", e[e.TSConstructorType = 1] = "TSConstructorType", e[e.TSAbstractConstructorType = 2] = "TSAbstractConstructorType";
})(pr ||= {});
function mr(e) {
	e === pr.TSAbstractConstructorType && z(k._abstract), (e === pr.TSConstructorType || e === pr.TSAbstractConstructorType) && U(A._new);
	let t = P.inDisallowConditionalTypesContext;
	P.inDisallowConditionalTypesContext = !1, Yn(A.arrow), P.inDisallowConditionalTypesContext = t;
}
function hr() {
	switch (P.type) {
		case A.name:
			Vn();
			return;
		case A._void:
		case A._null:
			J();
			return;
		case A.string:
		case A.num:
		case A.bigint:
		case A.decimal:
		case A._true:
		case A._false:
			ua();
			return;
		case A.minus:
			J(), ua();
			return;
		case A._this:
			Un(), L(k._is) && !ge() && Hn();
			return;
		case A._typeof:
			Wn();
			return;
		case A._import:
			Gn();
			return;
		case A.braceL:
			ar() ? cr() : rr();
			return;
		case A.bracketL:
			lr();
			return;
		case A.parenL:
			dr();
			return;
		case A.backQuote:
			fr();
			return;
		default:
			if (P.type & A.IS_KEYWORD) {
				J(), P.tokens[P.tokens.length - 1].type = A.name;
				return;
			}
			break;
	}
	W();
}
function gr() {
	for (hr(); !ge() && Y(A.bracketL);) Y(A.bracketR) || (jr(), U(A.bracketR));
}
function _r() {
	if (z(k._infer), ja(), X(A._extends)) {
		let e = P.snapshot();
		U(A._extends);
		let t = P.inDisallowConditionalTypesContext;
		P.inDisallowConditionalTypesContext = !0, jr(), P.inDisallowConditionalTypesContext = t, (P.error || !P.inDisallowConditionalTypesContext && X(A.question)) && P.restoreFromSnapshot(e);
	}
}
function vr() {
	if (L(k._keyof) || L(k._unique) || L(k._readonly)) J(), vr();
	else if (L(k._infer)) _r();
	else {
		let e = P.inDisallowConditionalTypesContext;
		P.inDisallowConditionalTypesContext = !1, gr(), P.inDisallowConditionalTypesContext = e;
	}
}
function yr() {
	if (Y(A.bitwiseAND), vr(), X(A.bitwiseAND)) for (; Y(A.bitwiseAND);) vr();
}
function br() {
	if (Y(A.bitwiseOR), yr(), X(A.bitwiseOR)) for (; Y(A.bitwiseOR);) yr();
}
function xr() {
	return X(A.lessThan) ? !0 : X(A.parenL) && Cr();
}
function Sr() {
	if (X(A.name) || X(A._this)) return J(), !0;
	if (X(A.braceL) || X(A.bracketL)) {
		let e = 1;
		for (J(); e > 0 && !P.error;) X(A.braceL) || X(A.bracketL) ? e++ : (X(A.braceR) || X(A.bracketR)) && e--, J();
		return !0;
	}
	return !1;
}
function Cr() {
	let e = P.snapshot(), t = wr();
	return P.restoreFromSnapshot(e), t;
}
function wr() {
	return J(), !!(X(A.parenR) || X(A.ellipsis) || Sr() && (X(A.colon) || X(A.comma) || X(A.question) || X(A.eq) || X(A.parenR) && (J(), X(A.arrow))));
}
function Tr(e) {
	let t = Ne(0);
	U(e), kr() || jr(), Pe(t);
}
function Er() {
	X(A.colon) && Tr(A.colon);
}
function Dr() {
	X(A.colon) && Ar();
}
function Or() {
	Y(A.colon) && jr();
}
function kr() {
	let e = P.snapshot();
	return L(k._asserts) ? (J(), R(k._is) ? (jr(), !0) : Fn() || X(A._this) ? (J(), R(k._is) && jr(), !0) : (P.restoreFromSnapshot(e), !1)) : Fn() || X(A._this) ? (J(), L(k._is) && !ge() ? (J(), jr(), !0) : (P.restoreFromSnapshot(e), !1)) : !1;
}
function Ar() {
	let e = Ne(0);
	U(A.colon), jr(), Pe(e);
}
function jr() {
	if (Nr(), P.inDisallowConditionalTypesContext || ge() || !Y(A._extends)) return;
	let e = P.inDisallowConditionalTypesContext;
	P.inDisallowConditionalTypesContext = !0, Nr(), P.inDisallowConditionalTypesContext = e, U(A.question), jr(), U(A.colon), jr();
}
function Mr() {
	return L(k._abstract) && Ie() === A._new;
}
function Nr() {
	if (xr()) {
		mr(pr.TSFunctionType);
		return;
	}
	if (X(A._new)) {
		mr(pr.TSConstructorType);
		return;
	} else if (Mr()) {
		mr(pr.TSAbstractConstructorType);
		return;
	}
	br();
}
function Pr() {
	let e = Ne(1);
	jr(), U(A.greaterThan), Pe(e), Xi();
}
function Fr() {
	if (Y(A.jsxTagStart)) {
		P.tokens[P.tokens.length - 1].type = A.typeParameterStart;
		let e = Ne(1);
		for (; !X(A.greaterThan) && !P.error;) jr(), Y(A.comma);
		Li(), Pe(e);
	}
}
function Ir() {
	for (; !X(A.braceL) && !P.error;) Lr(), Y(A.comma);
}
function Lr() {
	Bn(), X(A.lessThan) && ni();
}
function Rr() {
	Dn(!1), qn(), Y(A._extends) && Ir(), ir();
}
function zr() {
	Dn(!1), qn(), U(A.eq), jr(), H();
}
function Br() {
	if (X(A.string) ? ua() : ja(), Y(A.eq)) {
		let e = P.tokens.length - 1;
		Ui(), P.tokens[e].rhsEndIndex = P.tokens.length;
	}
}
function Vr() {
	for (Dn(!1), U(A.braceL); !Y(A.braceR) && !P.error;) Br(), Y(A.comma);
}
function Hr() {
	U(A.braceL), As(A.braceR);
}
function Ur() {
	Dn(!1), Y(A.dot) ? Ur() : Hr();
}
function Wr() {
	L(k._global) ? ja() : X(A.string) ? sa() : W(), X(A.braceL) ? Hr() : H();
}
function Gr() {
	On(), U(A.eq), qr(), H();
}
function Kr() {
	return L(k._require) && Ie() === A.parenL;
}
function qr() {
	Kr() ? Jr() : Bn();
}
function Jr() {
	z(k._require), U(A.parenL), X(A.string) || W(), ua(), U(A.parenR);
}
function Yr() {
	if (V()) return !1;
	switch (P.type) {
		case A._function: {
			let e = Ne(1);
			J();
			let t = P.start;
			return Fs(t, !0), Pe(e), !0;
		}
		case A._class: {
			let e = Ne(1);
			return Ls(!0, !1), Pe(e), !0;
		}
		case A._const: if (X(A._const) && me(k._enum)) {
			let e = Ne(1);
			return U(A._const), z(k._enum), P.tokens[P.tokens.length - 1].type = A._enum, Vr(), Pe(e), !0;
		}
		case A._var:
		case A._let: {
			let e = Ne(1);
			return ws(P.type !== A._var), Pe(e), !0;
		}
		case A.name: {
			let e = Ne(1), t = P.contextualKeyword, n = !1;
			return t === k._global ? (Wr(), n = !0) : n = Qr(t, !0), Pe(e), n;
		}
		default: return !1;
	}
}
function Xr() {
	return Qr(P.contextualKeyword, !0);
}
function Zr(e) {
	switch (e) {
		case k._declare: {
			let e = P.tokens.length - 1;
			if (Yr()) return P.tokens[e].type = A._declare, !0;
			break;
		}
		case k._global:
			if (X(A.braceL)) return Hr(), !0;
			break;
		default: return Qr(e, !1);
	}
	return !1;
}
function Qr(e, t) {
	switch (e) {
		case k._abstract:
			if ($r(t) && X(A._class)) return P.tokens[P.tokens.length - 1].type = A._abstract, Ls(!0, !1), !0;
			break;
		case k._enum:
			if ($r(t) && X(A.name)) return P.tokens[P.tokens.length - 1].type = A._enum, Vr(), !0;
			break;
		case k._interface:
			if ($r(t) && X(A.name)) {
				let e = Ne(t ? 2 : 1);
				return Rr(), Pe(e), !0;
			}
			break;
		case k._module:
			if ($r(t)) {
				if (X(A.string)) {
					let e = Ne(t ? 2 : 1);
					return Wr(), Pe(e), !0;
				} else if (X(A.name)) {
					let e = Ne(t ? 2 : 1);
					return Ur(), Pe(e), !0;
				}
			}
			break;
		case k._namespace:
			if ($r(t) && X(A.name)) {
				let e = Ne(t ? 2 : 1);
				return Ur(), Pe(e), !0;
			}
			break;
		case k._type:
			if ($r(t) && X(A.name)) {
				let e = Ne(t ? 2 : 1);
				return zr(), Pe(e), !0;
			}
			break;
		default: break;
	}
	return !1;
}
function $r(e) {
	return e ? (J(), !0) : !V();
}
function ei() {
	let e = P.snapshot();
	return Jn(), Is(), Er(), U(A.arrow), P.error ? (P.restoreFromSnapshot(e), !1) : (Oa(!0), !0);
}
function ti() {
	P.type === A.bitShiftL && (--P.pos, qe(A.lessThan)), ni();
}
function ni() {
	let e = Ne(0);
	for (U(A.lessThan); !X(A.greaterThan) && !P.error;) jr(), Y(A.comma);
	e ? (U(A.greaterThan), Pe(e)) : (Pe(e), nt(), U(A.greaterThan), P.tokens[P.tokens.length - 1].isType = !0);
}
function ri() {
	if (X(A.name)) switch (P.contextualKeyword) {
		case k._abstract:
		case k._declare:
		case k._enum:
		case k._interface:
		case k._module:
		case k._namespace:
		case k._type: return !0;
		default: break;
	}
	return !1;
}
function ii(e, t) {
	if (X(A.colon) && Tr(A.colon), !X(A.braceL) && V()) {
		let t = P.tokens.length - 1;
		for (; t >= 0 && (P.tokens[t].start >= e || P.tokens[t].type === A._default || P.tokens[t].type === A._export);) P.tokens[t].isType = !0, t--;
		return;
	}
	Oa(!1, t);
}
function ai(e, t, n) {
	if (!ge() && Y(A.bang)) {
		P.tokens[P.tokens.length - 1].type = A.nonNullAssertion;
		return;
	}
	if (X(A.lessThan) || X(A.bitShiftL)) {
		let n = P.snapshot();
		if (!t && na() && ei()) return;
		if (ti(), !t && Y(A.parenL) ? (P.tokens[P.tokens.length - 1].subscriptStartIndex = e, ra()) : X(A.backQuote) ? va() : (P.type === A.greaterThan || P.type !== A.parenL && P.type & A.IS_EXPRESSION_START && !ge()) && W(), P.error) P.restoreFromSnapshot(n);
		else return;
	} else !t && X(A.questionDot) && Ie() === A.lessThan && (J(), P.tokens[e].isOptionalChainStart = !0, P.tokens[P.tokens.length - 1].subscriptStartIndex = e, ni(), U(A.parenL), ra());
	ta(e, t, n);
}
function oi() {
	if (Y(A._import)) return L(k._type) && Ie() !== A.eq && z(k._type), Gr(), !0;
	if (Y(A.eq)) return Hi(), H(), !0;
	if (R(k._as)) return z(k._namespace), ja(), H(), !0;
	if (L(k._type)) {
		let e = Ie();
		(e === A.braceL || e === A.star) && J();
	}
	return !1;
}
function si() {
	if (ja(), X(A.comma) || X(A.braceR)) {
		P.tokens[P.tokens.length - 1].identifierRole = q.ImportDeclaration;
		return;
	}
	if (ja(), X(A.comma) || X(A.braceR)) {
		P.tokens[P.tokens.length - 1].identifierRole = q.ImportDeclaration, P.tokens[P.tokens.length - 2].isType = !0, P.tokens[P.tokens.length - 1].isType = !0;
		return;
	}
	if (ja(), X(A.comma) || X(A.braceR)) {
		P.tokens[P.tokens.length - 3].identifierRole = q.ImportAccess, P.tokens[P.tokens.length - 1].identifierRole = q.ImportDeclaration;
		return;
	}
	ja(), P.tokens[P.tokens.length - 3].identifierRole = q.ImportAccess, P.tokens[P.tokens.length - 1].identifierRole = q.ImportDeclaration, P.tokens[P.tokens.length - 4].isType = !0, P.tokens[P.tokens.length - 3].isType = !0, P.tokens[P.tokens.length - 2].isType = !0, P.tokens[P.tokens.length - 1].isType = !0;
}
function ci() {
	if (ja(), X(A.comma) || X(A.braceR)) {
		P.tokens[P.tokens.length - 1].identifierRole = q.ExportAccess;
		return;
	}
	if (ja(), X(A.comma) || X(A.braceR)) {
		P.tokens[P.tokens.length - 1].identifierRole = q.ExportAccess, P.tokens[P.tokens.length - 2].isType = !0, P.tokens[P.tokens.length - 1].isType = !0;
		return;
	}
	if (ja(), X(A.comma) || X(A.braceR)) {
		P.tokens[P.tokens.length - 3].identifierRole = q.ExportAccess;
		return;
	}
	ja(), P.tokens[P.tokens.length - 3].identifierRole = q.ExportAccess, P.tokens[P.tokens.length - 4].isType = !0, P.tokens[P.tokens.length - 3].isType = !0, P.tokens[P.tokens.length - 2].isType = !0, P.tokens[P.tokens.length - 1].isType = !0;
}
function li() {
	if (L(k._abstract) && Ie() === A._class) return P.type = A._abstract, J(), Ls(!0, !0), !0;
	if (L(k._interface)) {
		let e = Ne(2);
		return Qr(k._interface, !0), Pe(e), !0;
	}
	return !1;
}
function ui() {
	if (P.type === A._const) {
		let e = Re();
		if (e.type === A.name && e.contextualKeyword === k._enum) return U(A._const), z(k._enum), P.tokens[P.tokens.length - 1].type = A._enum, Vr(), !0;
	}
	return !1;
}
function di(e) {
	let t = P.tokens.length;
	Rn([
		k._abstract,
		k._readonly,
		k._declare,
		k._static,
		k._override
	]);
	let n = P.tokens.length;
	if (er()) {
		let r = e ? t - 1 : t;
		for (let e = r; e < n; e++) P.tokens[e].isType = !0;
		return !0;
	}
	return !1;
}
function fi(e) {
	Zr(e) || H();
}
function pi() {
	let e = R(k._declare);
	e && (P.tokens[P.tokens.length - 1].type = A._declare);
	let t = !1;
	if (X(A.name)) if (e) {
		let e = Ne(2);
		t = Xr(), Pe(e);
	} else t = Xr();
	if (!t) if (e) {
		let e = Ne(2);
		is(!0), Pe(e);
	} else is(!0);
}
function mi(e) {
	if (e && (X(A.lessThan) || X(A.bitShiftL)) && ti(), R(k._implements)) {
		P.tokens[P.tokens.length - 1].type = A._implements;
		let e = Ne(1);
		Ir(), Pe(e);
	}
}
function hi() {
	qn();
}
function gi() {
	qn();
}
function _i() {
	let e = Ne(0);
	ge() || Y(A.bang), Dr(), Pe(e);
}
function vi() {
	X(A.colon) && Ar();
}
function yi(e, t) {
	return ce ? bi(e, t) : xi(e, t);
}
function bi(e, t) {
	if (!X(A.lessThan)) return Wi(e, t);
	let n = P.snapshot(), r = Wi(e, t);
	if (P.error) P.restoreFromSnapshot(n);
	else return r;
	return P.type = A.typeParameterStart, Jn(), r = Wi(e, t), r || W(), r;
}
function xi(e, t) {
	if (!X(A.lessThan)) return Wi(e, t);
	let n = P.snapshot();
	Jn();
	let r = Wi(e, t);
	if (r || W(), P.error) P.restoreFromSnapshot(n);
	else return r;
	return Wi(e, t);
}
function Si() {
	if (X(A.colon)) {
		let e = P.snapshot();
		Tr(A.colon), he() && W(), X(A.arrow) || W(), P.error && P.restoreFromSnapshot(e);
	}
	return Y(A.arrow);
}
function Ci() {
	let e = Ne(0);
	Y(A.question), Dr(), Pe(e);
}
function wi() {
	(X(A.lessThan) || X(A.bitShiftL)) && ti(), us();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/jsx/index.js
function Ti() {
	let e = !1, t = !1;
	for (;;) {
		if (P.pos >= F.length) {
			W("Unterminated JSX contents");
			return;
		}
		let n = F.charCodeAt(P.pos);
		if (n === j.lessThan || n === j.leftCurlyBrace) {
			if (P.pos === P.start) {
				if (n === j.lessThan) {
					P.pos++, qe(A.jsxTagStart);
					return;
				}
				at(n);
				return;
			}
			qe(e && !t ? A.jsxEmptyText : A.jsxText);
			return;
		}
		n === j.lineFeed ? e = !0 : n !== j.space && n !== j.carriageReturn && n !== j.tab && (t = !0), P.pos++;
	}
}
function Ei(e) {
	for (P.pos++;;) {
		if (P.pos >= F.length) {
			W("Unterminated string constant");
			return;
		}
		if (F.charCodeAt(P.pos) === e) {
			P.pos++;
			break;
		}
		P.pos++;
	}
	qe(A.string);
}
function Di() {
	let e;
	do {
		if (P.pos > F.length) {
			W("Unexpectedly reached the end of input.");
			return;
		}
		e = F.charCodeAt(++P.pos);
	} while (be[e] || e === j.dash);
	qe(A.jsxName);
}
function Oi() {
	Li();
}
function ki(e) {
	if (Oi(), !Y(A.colon)) {
		P.tokens[P.tokens.length - 1].identifierRole = e;
		return;
	}
	Oi();
}
function Ai() {
	let e = P.tokens.length;
	ki(q.Access);
	let t = !1;
	for (; X(A.dot);) t = !0, Li(), Oi();
	if (!t) {
		let t = P.tokens[e], n = F.charCodeAt(t.start);
		n >= j.lowercaseA && n <= j.lowercaseZ && (t.identifierRole = null);
	}
}
function ji() {
	switch (P.type) {
		case A.braceL:
			J(), Hi(), Li();
			return;
		case A.jsxTagStart:
			Ii(), Li();
			return;
		case A.string:
			Li();
			return;
		default: W("JSX value should be either an expression or a quoted JSX text");
	}
}
function Mi() {
	U(A.ellipsis), Hi();
}
function Ni(e) {
	if (X(A.jsxTagEnd)) return !1;
	Ai(), M && Fr();
	let t = !1;
	for (; !X(A.slash) && !X(A.jsxTagEnd) && !P.error;) {
		if (Y(A.braceL)) {
			t = !0, U(A.ellipsis), Ui(), Li();
			continue;
		}
		t && P.end - P.start === 3 && F.charCodeAt(P.start) === j.lowercaseK && F.charCodeAt(P.start + 1) === j.lowercaseE && F.charCodeAt(P.start + 2) === j.lowercaseY && (P.tokens[e].jsxRole = Ce.KeyAfterPropSpread), ki(q.ObjectKey), X(A.eq) && (Li(), ji());
	}
	let n = X(A.slash);
	return n && Li(), n;
}
function Pi() {
	X(A.jsxTagEnd) || Ai();
}
function Fi() {
	let e = P.tokens.length - 1;
	P.tokens[e].jsxRole = Ce.NoChildren;
	let t = 0;
	if (!Ni(e)) for (Ri();;) switch (P.type) {
		case A.jsxTagStart:
			if (Li(), X(A.slash)) {
				Li(), Pi(), P.tokens[e].jsxRole !== Ce.KeyAfterPropSpread && (t === 1 ? P.tokens[e].jsxRole = Ce.OneChild : t > 1 && (P.tokens[e].jsxRole = Ce.StaticChildren));
				return;
			}
			t++, Fi(), Ri();
			break;
		case A.jsxText:
			t++, Ri();
			break;
		case A.jsxEmptyText:
			Ri();
			break;
		case A.braceL:
			J(), X(A.ellipsis) ? (Mi(), Ri(), t += 2) : (X(A.braceR) || (t++, Hi()), Ri());
			break;
		// istanbul ignore next - should never happen
		default:
			W();
			return;
	}
}
function Ii() {
	Li(), Fi();
}
function Li() {
	P.tokens.push(new Ae()), Ke(), P.start = P.pos;
	let e = F.charCodeAt(P.pos);
	if (K[e]) Di();
	else if (e === j.quotationMark || e === j.apostrophe) Ei(e);
	else switch (++P.pos, e) {
		case j.greaterThan:
			qe(A.jsxTagEnd);
			break;
		case j.lessThan:
			qe(A.jsxTagStart);
			break;
		case j.slash:
			qe(A.slash);
			break;
		case j.equalsTo:
			qe(A.eq);
			break;
		case j.leftCurlyBrace:
			qe(A.braceL);
			break;
		case j.dot:
			qe(A.dot);
			break;
		case j.colon:
			qe(A.colon);
			break;
		default: W();
	}
}
function Ri() {
	P.tokens.push(new Ae()), P.start = P.pos, Ti();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/types.js
function zi(e) {
	if (X(A.question)) {
		let e = Ie();
		if (e === A.colon || e === A.comma || e === A.parenR) return;
	}
	qi(e);
}
function Bi() {
	Fe(A.question), X(A.colon) && (M ? Ar() : N && Do());
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/expression.js
var Vi = class {
	constructor(e) {
		this.stop = e;
	}
};
function Hi(e = !1) {
	if (Ui(e), X(A.comma)) for (; Y(A.comma);) Ui(e);
}
function Ui(e = !1, t = !1) {
	return M ? yi(e, t) : N ? Yo(e, t) : Wi(e, t);
}
function Wi(e, t) {
	if (X(A._yield)) return Na(), !1;
	(X(A.parenL) || X(A.name) || X(A._yield)) && (P.potentialArrowAt = P.start);
	let n = Gi(e);
	return t && ha(), P.type & A.IS_ASSIGN ? (J(), Ui(e), !1) : n;
}
function Gi(e) {
	return Ji(e) ? !0 : (Ki(e), !1);
}
function Ki(e) {
	M || N ? zi(e) : qi(e);
}
function qi(e) {
	Y(A.question) && (Ui(), U(A.colon), Ui(e));
}
function Ji(e) {
	let t = P.tokens.length;
	return Xi() ? !0 : (Yi(t, -1, e), !1);
}
function Yi(e, t, n) {
	if (M && (A._in & A.PRECEDENCE_MASK) > t && !ge() && (R(k._as) || R(k._satisfies))) {
		let r = Ne(1);
		jr(), Pe(r), nt(), Yi(e, t, n);
		return;
	}
	let r = P.type & A.PRECEDENCE_MASK;
	if (r > 0 && (!n || !X(A._in)) && r > t) {
		let i = P.type;
		J(), i === A.nullishCoalescing && (P.tokens[P.tokens.length - 1].nullishStartIndex = e);
		let a = P.tokens.length;
		Xi(), Yi(a, i & A.IS_RIGHT_ASSOCIATIVE ? r - 1 : r, n), i === A.nullishCoalescing && (P.tokens[e].numNullishCoalesceStarts++, P.tokens[P.tokens.length - 1].numNullishCoalesceEnds++), Yi(e, t, n);
	}
}
function Xi() {
	if (M && !ce && Y(A.lessThan)) return Pr(), !1;
	if (L(k._module) && Ve() === j.leftCurlyBrace && !B()) return Pa(), !1;
	if (P.type & A.IS_PREFIX) return J(), Xi(), !1;
	if (Zi()) return !0;
	for (; P.type & A.IS_POSTFIX && !he();) P.type === A.preIncDec && (P.type = A.postIncDec), J();
	return !1;
}
function Zi() {
	let e = P.tokens.length;
	return sa() ? !0 : (Qi(e), P.tokens.length > e && P.tokens[e].isOptionalChainStart && (P.tokens[P.tokens.length - 1].isOptionalChainEnd = !0), !1);
}
function Qi(e, t = !1) {
	N ? Zo(e, t) : $i(e, t);
}
function $i(e, t = !1) {
	let n = new Vi(!1);
	do
		ea(e, t, n);
	while (!n.stop && !P.error);
}
function ea(e, t, n) {
	M ? ai(e, t, n) : N ? jo(e, t, n) : ta(e, t, n);
}
function ta(e, t, n) {
	if (!t && Y(A.doubleColon)) oa(), n.stop = !0, Qi(e, t);
	else if (X(A.questionDot)) {
		if (P.tokens[e].isOptionalChainStart = !0, t && Ie() === A.parenL) {
			n.stop = !0;
			return;
		}
		J(), P.tokens[P.tokens.length - 1].subscriptStartIndex = e, Y(A.bracketL) ? (Hi(), U(A.bracketR)) : Y(A.parenL) ? ra() : ca();
	} else if (Y(A.dot)) P.tokens[P.tokens.length - 1].subscriptStartIndex = e, ca();
	else if (Y(A.bracketL)) P.tokens[P.tokens.length - 1].subscriptStartIndex = e, Hi(), U(A.bracketR);
	else if (!t && X(A.parenL)) if (na()) {
		let t = P.snapshot(), r = P.tokens.length;
		J(), P.tokens[P.tokens.length - 1].subscriptStartIndex = e;
		let i = ue();
		P.tokens[P.tokens.length - 1].contextId = i, ra(), P.tokens[P.tokens.length - 1].contextId = i, ia() && (P.restoreFromSnapshot(t), n.stop = !0, P.scopeDepth++, Is(), aa(r));
	} else {
		J(), P.tokens[P.tokens.length - 1].subscriptStartIndex = e;
		let t = ue();
		P.tokens[P.tokens.length - 1].contextId = t, ra(), P.tokens[P.tokens.length - 1].contextId = t;
	}
	else X(A.backQuote) ? va() : n.stop = !0;
}
function na() {
	return P.tokens[P.tokens.length - 1].contextualKeyword === k._async && !he();
}
function ra() {
	let e = !0;
	for (; !Y(A.parenR) && !P.error;) {
		if (e) e = !1;
		else if (U(A.comma), Y(A.parenR)) break;
		Aa(!1);
	}
}
function ia() {
	return X(A.colon) || X(A.arrow);
}
function aa(e) {
	M ? vi() : N && Jo(), U(A.arrow), Ea(e);
}
function oa() {
	let e = P.tokens.length;
	sa(), Qi(e, !0);
}
function sa() {
	if (Y(A.modulo)) return ja(), !1;
	if (X(A.jsxText) || X(A.jsxEmptyText)) return ua(), !1;
	if (X(A.lessThan) && ce) return P.type = A.jsxTagStart, Ii(), J(), !1;
	let e = P.potentialArrowAt === P.start;
	switch (P.type) {
		case A.slash:
		case A.assign: Me();
		case A._super:
		case A._this:
		case A.regexp:
		case A.num:
		case A.bigint:
		case A.decimal:
		case A.string:
		case A._null:
		case A._true:
		case A._false: return J(), !1;
		case A._import: return J(), X(A.dot) && (P.tokens[P.tokens.length - 1].type = A.name, J(), ja()), !1;
		case A.name: {
			let t = P.tokens.length, n = P.start, r = P.contextualKeyword;
			return ja(), r === k._await ? (Ma(), !1) : r === k._async && X(A._function) && !he() ? (J(), Fs(n, !1), !1) : e && r === k._async && !he() && X(A.name) ? (P.scopeDepth++, Dn(!1), U(A.arrow), Ea(t), !0) : X(A._do) && !he() ? (J(), ks(), !1) : e && !he() && X(A.arrow) ? (P.scopeDepth++, kn(!1), U(A.arrow), Ea(t), !0) : (P.tokens[P.tokens.length - 1].identifierRole = q.Access, !1);
		}
		case A._do: return J(), ks(), !1;
		case A.parenL: return fa(e);
		case A.bracketL: return J(), ka(A.bracketR, !0), !1;
		case A.braceL: return ya(!1, !1), !1;
		case A._function: return la(), !1;
		case A.at: ss();
		case A._class: return Ls(!1), !1;
		case A._new: return ga(), !1;
		case A.backQuote: return va(), !1;
		case A.doubleColon: return J(), oa(), !1;
		case A.hash: {
			let e = Ve();
			return K[e] || e === j.backslash ? ca() : J(), !1;
		}
		default: return W(), !1;
	}
}
function ca() {
	Y(A.hash), ja();
}
function la() {
	let e = P.start;
	ja(), Y(A.dot) && ja(), Fs(e, !1);
}
function ua() {
	J();
}
function da() {
	U(A.parenL), Hi(), U(A.parenR);
}
function fa(e) {
	let t = P.snapshot(), n = P.tokens.length;
	U(A.parenL);
	let r = !0;
	for (; !X(A.parenR) && !P.error;) {
		if (r) r = !1;
		else if (U(A.comma), X(A.parenR)) break;
		if (X(A.ellipsis)) {
			En(!1), ha();
			break;
		} else Ui(!1, !0);
	}
	return U(A.parenR), e && pa() && ma() ? (P.restoreFromSnapshot(t), P.scopeDepth++, Is(), ma(), Ea(n), P.error ? (P.restoreFromSnapshot(t), fa(!1), !1) : !0) : !1;
}
function pa() {
	return X(A.colon) || !he();
}
function ma() {
	return M ? Si() : N ? Xo() : Y(A.arrow);
}
function ha() {
	(M || N) && Bi();
}
function ga() {
	if (U(A._new), Y(A.dot)) {
		ja();
		return;
	}
	_a(), N && Mo(), Y(A.parenL) && ka(A.parenR);
}
function _a() {
	oa(), Y(A.questionDot);
}
function va() {
	for (je(), je(); !X(A.backQuote) && !P.error;) U(A.dollarBraceL), Hi(), je(), je();
	J();
}
function ya(e, t) {
	let n = ue(), r = !0;
	for (J(), P.tokens[P.tokens.length - 1].contextId = n; !Y(A.braceR) && !P.error;) {
		if (r) r = !1;
		else if (U(A.comma), Y(A.braceR)) break;
		let i = !1;
		if (X(A.ellipsis)) {
			let n = P.tokens.length;
			if (Tn(), e && (P.tokens.length === n + 2 && kn(t), Y(A.braceR))) break;
			continue;
		}
		e || (i = Y(A.star)), !e && L(k._async) ? (i && W(), ja(), X(A.colon) || X(A.parenL) || X(A.braceR) || X(A.eq) || X(A.comma) || (X(A.star) && (J(), i = !0), wa(n))) : wa(n), Ca(e, t, n);
	}
	P.tokens[P.tokens.length - 1].contextId = n;
}
function ba(e) {
	return !e && (X(A.string) || X(A.num) || X(A.bracketL) || X(A.name) || !!(P.type & A.IS_KEYWORD));
}
function xa(e, t) {
	let n = P.start;
	return X(A.parenL) ? (e && W(), Ta(n, !1), !0) : ba(e) ? (wa(t), Ta(n, !1), !0) : !1;
}
function Sa(e, t) {
	if (Y(A.colon)) {
		e ? Pn(t) : Ui(!1);
		return;
	}
	let n;
	n = e ? P.scopeDepth === 0 ? q.ObjectShorthandTopLevelDeclaration : t ? q.ObjectShorthandBlockScopedDeclaration : q.ObjectShorthandFunctionScopedDeclaration : q.ObjectShorthand, P.tokens[P.tokens.length - 1].identifierRole = n, Pn(t, !0);
}
function Ca(e, t, n) {
	M ? hi() : N && Ho(), xa(e, n) || Sa(e, t);
}
function wa(e) {
	N && ko(), Y(A.bracketL) ? (P.tokens[P.tokens.length - 1].contextId = e, Ui(), U(A.bracketR), P.tokens[P.tokens.length - 1].contextId = e) : (X(A.num) || X(A.string) || X(A.bigint) || X(A.decimal) ? sa() : ca(), P.tokens[P.tokens.length - 1].identifierRole = q.ObjectKey, P.tokens[P.tokens.length - 1].contextId = e);
}
function Ta(e, t) {
	let n = ue();
	P.scopeDepth++;
	let r = P.tokens.length;
	Is(t, n), Da(e, n);
	let i = P.tokens.length;
	P.scopes.push(new ae(r, i, !0)), P.scopeDepth--;
}
function Ea(e) {
	Oa(!0);
	let t = P.tokens.length;
	P.scopes.push(new ae(e, t, !0)), P.scopeDepth--;
}
function Da(e, t = 0) {
	M ? ii(e, t) : N ? Ao(t) : Oa(!1, t);
}
function Oa(e, t = 0) {
	e && !X(A.braceL) ? Ui() : ks(!0, t);
}
function ka(e, t = !1) {
	let n = !0;
	for (; !Y(e) && !P.error;) {
		if (n) n = !1;
		else if (U(A.comma), Y(e)) break;
		Aa(t);
	}
}
function Aa(e) {
	e && X(A.comma) || (X(A.ellipsis) ? (Tn(), ha()) : X(A.question) ? J() : Ui(!1, !0));
}
function ja() {
	J(), P.tokens[P.tokens.length - 1].type = A.name;
}
function Ma() {
	Xi();
}
function Na() {
	J(), !X(A.semi) && !he() && (Y(A.star), Ui());
}
function Pa() {
	z(k._module), U(A.braceL), As(A.braceR);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/flow.js
function Fa(e) {
	return (e.type === A.name || !!(e.type & A.IS_KEYWORD)) && e.contextualKeyword !== k._from;
}
function Ia(e) {
	let t = Ne(0);
	U(e || A.colon), Eo(), Pe(t);
}
function La() {
	U(A.modulo), z(k._checks), Y(A.parenL) && (Hi(), U(A.parenR));
}
function Ra() {
	let e = Ne(0);
	U(A.colon), X(A.modulo) ? La() : (Eo(), X(A.modulo) && La()), Pe(e);
}
function za() {
	J(), Ya(!0);
}
function Ba() {
	J(), ja(), X(A.lessThan) && no(), U(A.parenL), yo(), U(A.parenR), Ra(), H();
}
function Va() {
	X(A._class) ? za() : X(A._function) ? Ba() : X(A._var) ? Ha() : R(k._module) ? Y(A.dot) ? Ga() : Ua() : L(k._type) ? Ka() : L(k._opaque) ? qa() : L(k._interface) ? Ja() : X(A._export) ? Wa() : W();
}
function Ha() {
	J(), Oo(), H();
}
function Ua() {
	for (X(A.string) ? sa() : ja(), U(A.braceL); !X(A.braceR) && !P.error;) X(A._import) ? (J(), uc()) : W();
	U(A.braceR);
}
function Wa() {
	U(A._export), Y(A._default) ? X(A._function) || X(A._class) ? Va() : (Eo(), H()) : X(A._var) || X(A._function) || X(A._class) || L(k._opaque) ? Va() : X(A.star) || X(A.braceL) || L(k._interface) || L(k._type) || L(k._opaque) ? Ys() : W();
}
function Ga() {
	z(k._exports), Do(), H();
}
function Ka() {
	J(), $a();
}
function qa() {
	J(), eo(!0);
}
function Ja() {
	J(), Ya();
}
function Ya(e = !1) {
	if (Qa(), X(A.lessThan) && no(), Y(A._extends)) do
		Xa();
	while (!e && Y(A.comma));
	if (L(k._mixins)) {
		J();
		do
			Xa();
		while (Y(A.comma));
	}
	if (L(k._implements)) {
		J();
		do
			Xa();
		while (Y(A.comma));
	}
	uo(e, !1, e);
}
function Xa() {
	mo(!1), X(A.lessThan) && ro();
}
function Za() {
	Ya();
}
function Qa() {
	ja();
}
function $a() {
	Qa(), X(A.lessThan) && no(), Ia(A.eq), H();
}
function eo(e) {
	z(k._type), Qa(), X(A.lessThan) && no(), X(A.colon) && Ia(A.colon), e || Ia(A.eq), H();
}
function to() {
	ko(), Oo(), Y(A.eq) && Eo();
}
function no() {
	let e = Ne(0);
	// istanbul ignore else: this condition is already checked at all call sites
	X(A.lessThan) || X(A.typeParameterStart) ? J() : W();
	do
		to(), X(A.greaterThan) || U(A.comma);
	while (!X(A.greaterThan) && !P.error);
	U(A.greaterThan), Pe(e);
}
function ro() {
	let e = Ne(0);
	for (U(A.lessThan); !X(A.greaterThan) && !P.error;) Eo(), X(A.greaterThan) || U(A.comma);
	U(A.greaterThan), Pe(e);
}
function io() {
	if (z(k._interface), Y(A._extends)) do
		Xa();
	while (Y(A.comma));
	uo(!1, !1, !1);
}
function ao() {
	X(A.num) || X(A.string) ? sa() : ja();
}
function oo() {
	Ie() === A.colon ? (ao(), Ia()) : Eo(), U(A.bracketR), Ia();
}
function so() {
	ao(), U(A.bracketR), U(A.bracketR), X(A.lessThan) || X(A.parenL) ? co() : (Y(A.question), Ia());
}
function co() {
	for (X(A.lessThan) && no(), U(A.parenL); !X(A.parenR) && !X(A.ellipsis) && !P.error;) vo(), X(A.parenR) || U(A.comma);
	Y(A.ellipsis) && vo(), U(A.parenR), Ia();
}
function lo() {
	co();
}
function uo(e, t, n) {
	let r;
	for (t && X(A.braceBarL) ? (U(A.braceBarL), r = A.braceBarR) : (U(A.braceL), r = A.braceR); !X(r) && !P.error;) {
		if (n && L(k._proto)) {
			let t = Ie();
			t !== A.colon && t !== A.question && (J(), e = !1);
		}
		if (e && L(k._static)) {
			let e = Ie();
			e !== A.colon && e !== A.question && J();
		}
		if (ko(), Y(A.bracketL)) Y(A.bracketL) ? so() : oo();
		else if (X(A.parenL) || X(A.lessThan)) lo();
		else {
			if (L(k._get) || L(k._set)) {
				let e = Ie();
				(e === A.name || e === A.string || e === A.num) && J();
			}
			fo();
		}
		po();
	}
	U(r);
}
function fo() {
	if (X(A.ellipsis)) {
		if (U(A.ellipsis), Y(A.comma) || Y(A.semi), X(A.braceR)) return;
		Eo();
	} else ao(), X(A.lessThan) || X(A.parenL) ? co() : (Y(A.question), Ia());
}
function po() {
	!Y(A.semi) && !Y(A.comma) && !X(A.braceR) && !X(A.braceBarR) && W();
}
function mo(e) {
	for (e || ja(); Y(A.dot);) ja();
}
function ho() {
	mo(!0), X(A.lessThan) && ro();
}
function go() {
	U(A._typeof), bo();
}
function _o() {
	for (U(A.bracketL); P.pos < F.length && !X(A.bracketR) && (Eo(), !X(A.bracketR));) U(A.comma);
	U(A.bracketR);
}
function vo() {
	let e = Ie();
	e === A.colon || e === A.question ? (ja(), Y(A.question), Ia()) : Eo();
}
function yo() {
	for (; !X(A.parenR) && !X(A.ellipsis) && !P.error;) vo(), X(A.parenR) || U(A.comma);
	Y(A.ellipsis) && vo();
}
function bo() {
	let e = !1, t = P.noAnonFunctionType;
	switch (P.type) {
		case A.name:
			if (L(k._interface)) {
				io();
				return;
			}
			ja(), ho();
			return;
		case A.braceL:
			uo(!1, !1, !1);
			return;
		case A.braceBarL:
			uo(!1, !0, !1);
			return;
		case A.bracketL:
			_o();
			return;
		case A.lessThan:
			no(), U(A.parenL), yo(), U(A.parenR), U(A.arrow), Eo();
			return;
		case A.parenL:
			if (J(), !X(A.parenR) && !X(A.ellipsis)) if (X(A.name)) {
				let t = Ie();
				e = t !== A.question && t !== A.colon;
			} else e = !0;
			if (e) if (P.noAnonFunctionType = !1, Eo(), P.noAnonFunctionType = t, P.noAnonFunctionType || !(X(A.comma) || X(A.parenR) && Ie() === A.arrow)) {
				U(A.parenR);
				return;
			} else Y(A.comma);
			yo(), U(A.parenR), U(A.arrow), Eo();
			return;
		case A.minus:
			J(), ua();
			return;
		case A.string:
		case A.num:
		case A._true:
		case A._false:
		case A._null:
		case A._this:
		case A._void:
		case A.star:
			J();
			return;
		default: if (P.type === A._typeof) {
			go();
			return;
		} else if (P.type & A.IS_KEYWORD) {
			J(), P.tokens[P.tokens.length - 1].type = A.name;
			return;
		}
	}
	W();
}
function xo() {
	for (bo(); !he() && (X(A.bracketL) || X(A.questionDot));) Y(A.questionDot), U(A.bracketL), Y(A.bracketR) || (Eo(), U(A.bracketR));
}
function So() {
	Y(A.question) ? So() : xo();
}
function Co() {
	So(), !P.noAnonFunctionType && Y(A.arrow) && Eo();
}
function wo() {
	for (Y(A.bitwiseAND), Co(); Y(A.bitwiseAND);) Co();
}
function To() {
	for (Y(A.bitwiseOR), wo(); Y(A.bitwiseOR);) wo();
}
function Eo() {
	To();
}
function Do() {
	Ia();
}
function Oo() {
	ja(), X(A.colon) && Do();
}
function ko() {
	(X(A.plus) || X(A.minus)) && (J(), P.tokens[P.tokens.length - 1].isType = !0);
}
function Ao(e) {
	X(A.colon) && Ra(), Oa(!1, e);
}
function jo(e, t, n) {
	if (X(A.questionDot) && Ie() === A.lessThan) {
		if (t) {
			n.stop = !0;
			return;
		}
		J(), ro(), U(A.parenL), ra();
		return;
	} else if (!t && X(A.lessThan)) {
		let e = P.snapshot();
		if (ro(), U(A.parenL), ra(), P.error) P.restoreFromSnapshot(e);
		else return;
	}
	ta(e, t, n);
}
function Mo() {
	if (X(A.lessThan)) {
		let e = P.snapshot();
		ro(), P.error && P.restoreFromSnapshot(e);
	}
}
function No() {
	if (X(A.name) && P.contextualKeyword === k._interface) {
		let e = Ne(0);
		return J(), Za(), Pe(e), !0;
	} else if (L(k._enum)) return $o(), !0;
	return !1;
}
function Po() {
	return L(k._enum) ? ($o(), !0) : !1;
}
function Fo(e) {
	if (e === k._declare) {
		if (X(A._class) || X(A.name) || X(A._function) || X(A._var) || X(A._export)) {
			let e = Ne(1);
			Va(), Pe(e);
		}
	} else if (X(A.name)) {
		if (e === k._interface) {
			let e = Ne(1);
			Za(), Pe(e);
		} else if (e === k._type) {
			let e = Ne(1);
			$a(), Pe(e);
		} else if (e === k._opaque) {
			let e = Ne(1);
			eo(!1), Pe(e);
		}
	}
	H();
}
function Io() {
	return L(k._type) || L(k._interface) || L(k._opaque) || L(k._enum);
}
function Lo() {
	return X(A.name) && (P.contextualKeyword === k._type || P.contextualKeyword === k._interface || P.contextualKeyword === k._opaque || P.contextualKeyword === k._enum);
}
function Ro() {
	if (L(k._type)) {
		let e = Ne(1);
		J(), X(A.braceL) ? (oc(), ec()) : $a(), Pe(e);
	} else if (L(k._opaque)) {
		let e = Ne(1);
		J(), eo(!1), Pe(e);
	} else if (L(k._interface)) {
		let e = Ne(1);
		J(), Za(), Pe(e);
	} else is(!0);
}
function zo() {
	return X(A.star) || L(k._type) && Ie() === A.star;
}
function Bo() {
	if (R(k._type)) {
		let e = Ne(2);
		rc(), Pe(e);
	} else rc();
}
function Vo(e) {
	if (e && X(A.lessThan) && ro(), L(k._implements)) {
		let e = Ne(0);
		J(), P.tokens[P.tokens.length - 1].type = A._implements;
		do
			Qa(), X(A.lessThan) && ro();
		while (Y(A.comma));
		Pe(e);
	}
}
function Ho() {
	X(A.lessThan) && (no(), X(A.parenL) || W());
}
function Uo() {
	let e = Ne(0);
	Y(A.question), X(A.colon) && Do(), Pe(e);
}
function Wo() {
	if (X(A._typeof) || L(k._type)) {
		let e = Re();
		(Fa(e) || e.type === A.braceL || e.type === A.star) && J();
	}
}
function Go() {
	let e = P.contextualKeyword === k._type || P.type === A._typeof;
	e ? J() : ja(), L(k._as) && !me(k._as) ? (ja(), e && !X(A.name) && !(P.type & A.IS_KEYWORD) || ja()) : (e && (X(A.name) || P.type & A.IS_KEYWORD) && ja(), R(k._as) && ja());
}
function Ko() {
	if (X(A.lessThan)) {
		let e = Ne(0);
		no(), Pe(e);
	}
}
function qo() {
	X(A.colon) && Do();
}
function Jo() {
	if (X(A.colon)) {
		let e = P.noAnonFunctionType;
		P.noAnonFunctionType = !0, Do(), P.noAnonFunctionType = e;
	}
}
function Yo(e, t) {
	if (X(A.lessThan)) {
		let n = P.snapshot(), r = Wi(e, t);
		if (P.error) P.restoreFromSnapshot(n), P.type = A.typeParameterStart;
		else return r;
		let i = Ne(0);
		if (no(), Pe(i), r = Wi(e, t), r) return !0;
		W();
	}
	return Wi(e, t);
}
function Xo() {
	if (X(A.colon)) {
		let e = Ne(0), t = P.snapshot(), n = P.noAnonFunctionType;
		P.noAnonFunctionType = !0, Ra(), P.noAnonFunctionType = n, he() && W(), X(A.arrow) || W(), P.error && P.restoreFromSnapshot(t), Pe(e);
	}
	return Y(A.arrow);
}
function Zo(e, t = !1) {
	if (P.tokens[P.tokens.length - 1].contextualKeyword === k._async && X(A.lessThan)) {
		let e = P.snapshot();
		if (Qo() && !P.error) return;
		P.restoreFromSnapshot(e);
	}
	$i(e, t);
}
function Qo() {
	P.scopeDepth++;
	let e = P.tokens.length;
	return Is(), ma() ? (Ea(e), !0) : !1;
}
function $o() {
	z(k._enum), P.tokens[P.tokens.length - 1].type = A._enum, ja(), es();
}
function es() {
	R(k._of) && J(), U(A.braceL), ts(), U(A.braceR);
}
function ts() {
	for (; !X(A.braceR) && !P.error && !Y(A.ellipsis);) ns(), X(A.braceR) || U(A.comma);
}
function ns() {
	ja(), Y(A.eq) && J();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/statement.js
function rs() {
	if (As(A.eof), P.scopes.push(new ae(0, P.tokens.length, !0)), P.scopeDepth !== 0) throw Error(`Invalid scope depth at end of file: ${P.scopeDepth}`);
	return new _c(P.tokens, P.scopes);
}
function is(e) {
	N && No() || (X(A.at) && ss(), as(e));
}
function as(e) {
	if (M && ui()) return;
	let t = P.type;
	switch (t) {
		case A._break:
		case A._continue:
			ds();
			return;
		case A._debugger:
			fs();
			return;
		case A._do:
			ps();
			return;
		case A._for:
			ms();
			return;
		case A._function:
			if (Ie() === A.dot) break;
			e || W(), _s();
			return;
		case A._class:
			e || W(), Ls(!0);
			return;
		case A._if:
			vs();
			return;
		case A._return:
			ys();
			return;
		case A._switch:
			bs();
			return;
		case A._throw:
			xs();
			return;
		case A._try:
			Cs();
			return;
		case A._let:
		case A._const: e || W();
		case A._var:
			ws(t !== A._var);
			return;
		case A._while:
			Ts();
			return;
		case A.braceL:
			ks();
			return;
		case A.semi:
			Es();
			return;
		case A._export:
		case A._import: {
			let e = Ie();
			if (e === A.parenL || e === A.dot) break;
			J(), t === A._import ? uc() : Ys();
			return;
		}
		case A.name: if (P.contextualKeyword === k._async) {
			let e = P.start, t = P.snapshot();
			if (J(), X(A._function) && !he()) {
				U(A._function), Fs(e, !0);
				return;
			} else P.restoreFromSnapshot(t);
		} else if (P.contextualKeyword === k._using && !B() && Ie() === A.name) {
			ws(!0);
			return;
		} else if (os()) {
			z(k._await), ws(!0);
			return;
		}
		default: break;
	}
	let n = P.tokens.length;
	Hi();
	let r = null;
	if (P.tokens.length === n + 1) {
		let e = P.tokens[P.tokens.length - 1];
		e.type === A.name && (r = e.contextualKeyword);
	}
	if (r == null) {
		H();
		return;
	}
	Y(A.colon) ? Ds() : Os(r);
}
function os() {
	if (!L(k._await)) return !1;
	let e = P.snapshot();
	return J(), !L(k._using) || ge() || (J(), !X(A.name) || ge()) ? (P.restoreFromSnapshot(e), !1) : (P.restoreFromSnapshot(e), !0);
}
function ss() {
	for (; X(A.at);) cs();
}
function cs() {
	if (J(), Y(A.parenL)) Hi(), U(A.parenR);
	else {
		for (ja(); Y(A.dot);) ja();
		ls();
	}
}
function ls() {
	M ? wi() : us();
}
function us() {
	Y(A.parenL) && ra();
}
function ds() {
	J(), V() || (ja(), H());
}
function fs() {
	J(), H();
}
function ps() {
	J(), is(!1), U(A._while), da(), Y(A.semi);
}
function ms() {
	P.scopeDepth++;
	let e = P.tokens.length;
	gs();
	let t = P.tokens.length;
	P.scopes.push(new ae(e, t, !1)), P.scopeDepth--;
}
function hs() {
	return !(!L(k._using) || me(k._of));
}
function gs() {
	J();
	let e = !1;
	if (L(k._await) && (e = !0, J()), U(A.parenL), X(A.semi)) {
		e && W(), js();
		return;
	}
	let t = os();
	if (t || X(A._var) || X(A._let) || X(A._const) || hs()) {
		if (t && z(k._await), J(), Ns(!0, P.type !== A._var), X(A._in) || L(k._of)) {
			Ms(e);
			return;
		}
		js();
		return;
	}
	if (Hi(!0), X(A._in) || L(k._of)) {
		Ms(e);
		return;
	}
	e && W(), js();
}
function _s() {
	let e = P.start;
	J(), Fs(e, !0);
}
function vs() {
	J(), da(), is(!1), Y(A._else) && is(!1);
}
function ys() {
	J(), V() || (Hi(), H());
}
function bs() {
	J(), da(), P.scopeDepth++;
	let e = P.tokens.length;
	for (U(A.braceL); !X(A.braceR) && !P.error;) if (X(A._case) || X(A._default)) {
		let e = X(A._case);
		J(), e && Hi(), U(A.colon);
	} else is(!0);
	J();
	let t = P.tokens.length;
	P.scopes.push(new ae(e, t, !1)), P.scopeDepth--;
}
function xs() {
	J(), Hi(), H();
}
function Ss() {
	An(!0), M && Dr();
}
function Cs() {
	if (J(), ks(), X(A._catch)) {
		J();
		let e = null;
		if (X(A.parenL) && (P.scopeDepth++, e = P.tokens.length, U(A.parenL), Ss(), U(A.parenR)), ks(), e != null) {
			let t = P.tokens.length;
			P.scopes.push(new ae(e, t, !1)), P.scopeDepth--;
		}
	}
	Y(A._finally) && ks();
}
function ws(e) {
	J(), Ns(!1, e), H();
}
function Ts() {
	J(), da(), is(!1);
}
function Es() {
	J();
}
function Ds() {
	is(!0);
}
function Os(e) {
	M ? fi(e) : N ? Fo(e) : H();
}
function ks(e = !1, t = 0) {
	let n = P.tokens.length;
	P.scopeDepth++, U(A.braceL), t && (P.tokens[P.tokens.length - 1].contextId = t), As(A.braceR), t && (P.tokens[P.tokens.length - 1].contextId = t);
	let r = P.tokens.length;
	P.scopes.push(new ae(n, r, e)), P.scopeDepth--;
}
function As(e) {
	for (; !Y(e) && !P.error;) is(!0);
}
function js() {
	U(A.semi), X(A.semi) || Hi(), U(A.semi), X(A.parenR) || Hi(), U(A.parenR), is(!1);
}
function Ms(e) {
	e ? R(k._of) : J(), Hi(), U(A.parenR), is(!1);
}
function Ns(e, t) {
	for (;;) {
		if (Ps(t), Y(A.eq)) {
			let t = P.tokens.length - 1;
			Ui(e), P.tokens[t].rhsEndIndex = P.tokens.length;
		}
		if (!Y(A.comma)) break;
	}
}
function Ps(e) {
	An(e), M ? _i() : N && qo();
}
function Fs(e, t, n = !1) {
	X(A.star) && J(), t && !n && !X(A.name) && !X(A._yield) && W();
	let r = null;
	X(A.name) && (t || (r = P.tokens.length, P.scopeDepth++), Dn(!1));
	let i = P.tokens.length;
	P.scopeDepth++, Is(), Da(e);
	let a = P.tokens.length;
	P.scopes.push(new ae(i, a, !0)), P.scopeDepth--, r !== null && (P.scopes.push(new ae(r, a, !0)), P.scopeDepth--);
}
function Is(e = !1, t = 0) {
	M ? gi() : N && Ko(), U(A.parenL), t && (P.tokens[P.tokens.length - 1].contextId = t), jn(A.parenR, !1, !1, e, t), t && (P.tokens[P.tokens.length - 1].contextId = t);
}
function Ls(e, t = !1) {
	let n = ue();
	J(), P.tokens[P.tokens.length - 1].contextId = n, P.tokens[P.tokens.length - 1].isExpression = !e;
	let r = null;
	e || (r = P.tokens.length, P.scopeDepth++), qs(e, t), Js();
	let i = P.tokens.length;
	if (Bs(n), !P.error && (P.tokens[i].contextId = n, P.tokens[P.tokens.length - 1].contextId = n, r !== null)) {
		let e = P.tokens.length;
		P.scopes.push(new ae(r, e, !1)), P.scopeDepth--;
	}
}
function Rs() {
	return X(A.eq) || X(A.semi) || X(A.braceR) || X(A.bang) || X(A.colon);
}
function zs() {
	return X(A.parenL) || X(A.lessThan);
}
function Bs(e) {
	for (U(A.braceL); !Y(A.braceR) && !P.error;) {
		if (Y(A.semi)) continue;
		if (X(A.at)) {
			cs();
			continue;
		}
		let t = P.start;
		Vs(t, e);
	}
}
function Vs(e, t) {
	M && Rn([
		k._declare,
		k._public,
		k._protected,
		k._private,
		k._override
	]);
	let n = !1;
	if (X(A.name) && P.contextualKeyword === k._static) {
		if (ja(), zs()) {
			Us(e, !1);
			return;
		} else if (Rs()) {
			Ks();
			return;
		}
		if (P.tokens[P.tokens.length - 1].type = A._static, n = !0, X(A.braceL)) {
			P.tokens[P.tokens.length - 1].contextId = t, ks();
			return;
		}
	}
	Hs(e, n, t);
}
function Hs(e, t, n) {
	if (M && di(t)) return;
	if (Y(A.star)) {
		Ws(n), Us(e, !1);
		return;
	}
	Ws(n);
	let r = !1, i = P.tokens[P.tokens.length - 1];
	i.contextualKeyword === k._constructor && (r = !0), Gs(), zs() ? Us(e, r) : Rs() ? Ks() : i.contextualKeyword === k._async && !V() ? (P.tokens[P.tokens.length - 1].type = A._async, X(A.star) && J(), Ws(n), Gs(), Us(e, !1)) : (i.contextualKeyword === k._get || i.contextualKeyword === k._set) && !(V() && X(A.star)) ? (i.contextualKeyword === k._get ? P.tokens[P.tokens.length - 1].type = A._get : P.tokens[P.tokens.length - 1].type = A._set, Ws(n), Us(e, !1)) : i.contextualKeyword === k._accessor && !V() ? (Ws(n), Ks()) : V() ? Ks() : W();
}
function Us(e, t) {
	M ? qn() : N && X(A.lessThan) && no(), Ta(e, t);
}
function Ws(e) {
	wa(e);
}
function Gs() {
	if (M) {
		let e = Ne(0);
		Y(A.question), Pe(e);
	}
}
function Ks() {
	if (M ? (Fe(A.bang), Dr()) : N && X(A.colon) && Do(), X(A.eq)) {
		let e = P.tokens.length;
		J(), Ui(), P.tokens[e].rhsEndIndex = P.tokens.length;
	}
	H();
}
function qs(e, t = !1) {
	M && (!e || t) && L(k._implements) || (X(A.name) && Dn(!0), M ? qn() : N && X(A.lessThan) && no());
}
function Js() {
	let e = !1;
	Y(A._extends) ? (Zi(), e = !0) : e = !1, M ? mi(e) : N && Vo(e);
}
function Ys() {
	let e = P.tokens.length - 1;
	M && oi() || (tc() ? nc() : Qs() ? (ja(), X(A.comma) && Ie() === A.star ? (U(A.comma), U(A.star), z(k._as), ja()) : $s(), ec()) : Y(A._default) ? Xs() : ac() ? Zs() : (oc(), ec()), P.tokens[e].rhsEndIndex = P.tokens.length);
}
function Xs() {
	if (M && li() || N && Po()) return;
	let e = P.start;
	Y(A._function) ? Fs(e, !0, !0) : L(k._async) && Ie() === A._function ? (R(k._async), Y(A._function), Fs(e, !0, !0)) : X(A._class) ? Ls(!0, !0) : X(A.at) ? (ss(), Ls(!0, !0)) : (Ui(), H());
}
function Zs() {
	M ? pi() : N ? Ro() : is(!0);
}
function Qs() {
	if (M && ri() || N && Lo()) return !1;
	if (X(A.name)) return P.contextualKeyword !== k._async;
	if (!X(A._default)) return !1;
	let e = ze(), t = Re(), n = t.type === A.name && t.contextualKeyword === k._from;
	if (t.type === A.comma) return !0;
	if (n) {
		let t = F.charCodeAt(Be(e + 4));
		return t === j.quotationMark || t === j.apostrophe;
	}
	return !1;
}
function $s() {
	Y(A.comma) && oc();
}
function ec() {
	R(k._from) && (sa(), hc()), H();
}
function tc() {
	return N ? zo() : X(A.star);
}
function nc() {
	N ? Bo() : rc();
}
function rc() {
	U(A.star), L(k._as) ? ic() : ec();
}
function ic() {
	J(), P.tokens[P.tokens.length - 1].type = A._as, ja(), $s(), ec();
}
function ac() {
	return M && ri() || N && Io() || P.type === A._var || P.type === A._const || P.type === A._let || P.type === A._function || P.type === A._class || L(k._async) || X(A.at);
}
function oc() {
	let e = !0;
	for (U(A.braceL); !Y(A.braceR) && !P.error;) {
		if (e) e = !1;
		else if (U(A.comma), Y(A.braceR)) break;
		sc();
	}
}
function sc() {
	if (M) {
		ci();
		return;
	}
	ja(), P.tokens[P.tokens.length - 1].identifierRole = q.ExportAccess, R(k._as) && ja();
}
function cc() {
	let e = P.snapshot();
	return z(k._module), R(k._from) ? L(k._from) ? (P.restoreFromSnapshot(e), !0) : (P.restoreFromSnapshot(e), !1) : X(A.comma) ? (P.restoreFromSnapshot(e), !1) : (P.restoreFromSnapshot(e), !0);
}
function lc() {
	L(k._module) && cc() && J();
}
function uc() {
	if (M && X(A.name) && Ie() === A.eq) {
		Gr();
		return;
	}
	if (M && L(k._type)) {
		let e = Re();
		if (e.type === A.name && e.contextualKeyword !== k._from) {
			if (z(k._type), Ie() === A.eq) {
				Gr();
				return;
			}
		} else (e.type === A.star || e.type === A.braceL) && z(k._type);
	}
	X(A.string) ? sa() : (lc(), pc(), z(k._from), sa()), hc(), H();
}
function dc() {
	return X(A.name);
}
function fc() {
	On();
}
function pc() {
	N && Wo();
	let e = !0;
	if (!(dc() && (fc(), !Y(A.comma)))) {
		if (X(A.star)) {
			J(), z(k._as), fc();
			return;
		}
		for (U(A.braceL); !Y(A.braceR) && !P.error;) {
			if (e) e = !1;
			else if (Y(A.colon) && W("ES2015 named imports do not destructure. Use another statement for destructuring after the import."), U(A.comma), Y(A.braceR)) break;
			mc();
		}
	}
}
function mc() {
	if (M) {
		si();
		return;
	}
	if (N) {
		Go();
		return;
	}
	On(), L(k._as) && (P.tokens[P.tokens.length - 1].identifierRole = q.ImportAccess, J(), On());
}
function hc() {
	(X(A._with) || L(k._assert) && !ge()) && (J(), ya(!1, !1));
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/index.js
function gc() {
	return P.pos === 0 && F.charCodeAt(0) === j.numberSign && F.charCodeAt(1) === j.exclamationMark && Ge(2), He(), rs();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/index.js
var _c = class {
	constructor(e, t) {
		this.tokens = e, this.scopes = t;
	}
};
function vc(e, t, n, r) {
	if (r && n) throw Error("Cannot combine flow and typescript plugins.");
	pe(e, t, n, r);
	let i = gc();
	if (P.error) throw de(P.error);
	return i;
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/isAsyncOperation.js
function yc(e) {
	let t = e.currentIndex(), n = 0, r = e.currentToken();
	do {
		let i = e.tokens[t];
		if (i.isOptionalChainStart && n++, i.isOptionalChainEnd && n--, n += i.numNullishCoalesceStarts, n -= i.numNullishCoalesceEnds, i.contextualKeyword === k._await && i.identifierRole == null && i.scopeDepth === r.scopeDepth) return !0;
		t += 1;
	} while (n > 0 && t < e.tokens.length);
	return !1;
}
//#endregion
//#region node_modules/sucrase/dist/esm/TokenProcessor.js
var bc = class e {
	__init() {
		this.resultCode = "";
	}
	__init2() {
		this.resultMappings = Array(this.tokens.length);
	}
	__init3() {
		this.tokenIndex = 0;
	}
	constructor(t, n, r, i, a) {
		this.code = t, this.tokens = n, this.isFlowEnabled = r, this.disableESTransforms = i, this.helperManager = a, e.prototype.__init.call(this), e.prototype.__init2.call(this), e.prototype.__init3.call(this);
	}
	snapshot() {
		return {
			resultCode: this.resultCode,
			tokenIndex: this.tokenIndex
		};
	}
	restoreToSnapshot(e) {
		this.resultCode = e.resultCode, this.tokenIndex = e.tokenIndex;
	}
	dangerouslyGetAndRemoveCodeSinceSnapshot(e) {
		let t = this.resultCode.slice(e.resultCode.length);
		return this.resultCode = e.resultCode, t;
	}
	reset() {
		this.resultCode = "", this.resultMappings = Array(this.tokens.length), this.tokenIndex = 0;
	}
	matchesContextualAtIndex(e, t) {
		return this.matches1AtIndex(e, A.name) && this.tokens[e].contextualKeyword === t;
	}
	identifierNameAtIndex(e) {
		return this.identifierNameForToken(this.tokens[e]);
	}
	identifierNameAtRelativeIndex(e) {
		return this.identifierNameForToken(this.tokenAtRelativeIndex(e));
	}
	identifierName() {
		return this.identifierNameForToken(this.currentToken());
	}
	identifierNameForToken(e) {
		return this.code.slice(e.start, e.end);
	}
	rawCodeForToken(e) {
		return this.code.slice(e.start, e.end);
	}
	stringValueAtIndex(e) {
		return this.stringValueForToken(this.tokens[e]);
	}
	stringValue() {
		return this.stringValueForToken(this.currentToken());
	}
	stringValueForToken(e) {
		return this.code.slice(e.start + 1, e.end - 1);
	}
	matches1AtIndex(e, t) {
		return this.tokens[e].type === t;
	}
	matches2AtIndex(e, t, n) {
		return this.tokens[e].type === t && this.tokens[e + 1].type === n;
	}
	matches3AtIndex(e, t, n, r) {
		return this.tokens[e].type === t && this.tokens[e + 1].type === n && this.tokens[e + 2].type === r;
	}
	matches1(e) {
		return this.tokens[this.tokenIndex].type === e;
	}
	matches2(e, t) {
		return this.tokens[this.tokenIndex].type === e && this.tokens[this.tokenIndex + 1].type === t;
	}
	matches3(e, t, n) {
		return this.tokens[this.tokenIndex].type === e && this.tokens[this.tokenIndex + 1].type === t && this.tokens[this.tokenIndex + 2].type === n;
	}
	matches4(e, t, n, r) {
		return this.tokens[this.tokenIndex].type === e && this.tokens[this.tokenIndex + 1].type === t && this.tokens[this.tokenIndex + 2].type === n && this.tokens[this.tokenIndex + 3].type === r;
	}
	matches5(e, t, n, r, i) {
		return this.tokens[this.tokenIndex].type === e && this.tokens[this.tokenIndex + 1].type === t && this.tokens[this.tokenIndex + 2].type === n && this.tokens[this.tokenIndex + 3].type === r && this.tokens[this.tokenIndex + 4].type === i;
	}
	matchesContextual(e) {
		return this.matchesContextualAtIndex(this.tokenIndex, e);
	}
	matchesContextIdAndLabel(e, t) {
		return this.matches1(e) && this.currentToken().contextId === t;
	}
	previousWhitespaceAndComments() {
		let e = this.code.slice(this.tokenIndex > 0 ? this.tokens[this.tokenIndex - 1].end : 0, this.tokenIndex < this.tokens.length ? this.tokens[this.tokenIndex].start : this.code.length);
		return this.isFlowEnabled && (e = e.replace(/@flow/g, "")), e;
	}
	replaceToken(e) {
		this.resultCode += this.previousWhitespaceAndComments(), this.appendTokenPrefix(), this.resultMappings[this.tokenIndex] = this.resultCode.length, this.resultCode += e, this.appendTokenSuffix(), this.tokenIndex++;
	}
	replaceTokenTrimmingLeftWhitespace(e) {
		this.resultCode += this.previousWhitespaceAndComments().replace(/[^\r\n]/g, ""), this.appendTokenPrefix(), this.resultMappings[this.tokenIndex] = this.resultCode.length, this.resultCode += e, this.appendTokenSuffix(), this.tokenIndex++;
	}
	removeInitialToken() {
		this.replaceToken("");
	}
	removeToken() {
		this.replaceTokenTrimmingLeftWhitespace("");
	}
	removeBalancedCode() {
		let e = 0;
		for (; !this.isAtEnd();) {
			if (this.matches1(A.braceL)) e++;
			else if (this.matches1(A.braceR)) {
				if (e === 0) return;
				e--;
			}
			this.removeToken();
		}
	}
	copyExpectedToken(e) {
		if (this.tokens[this.tokenIndex].type !== e) throw Error(`Expected token ${e}`);
		this.copyToken();
	}
	copyToken() {
		this.resultCode += this.previousWhitespaceAndComments(), this.appendTokenPrefix(), this.resultMappings[this.tokenIndex] = this.resultCode.length, this.resultCode += this.code.slice(this.tokens[this.tokenIndex].start, this.tokens[this.tokenIndex].end), this.appendTokenSuffix(), this.tokenIndex++;
	}
	copyTokenWithPrefix(e) {
		this.resultCode += this.previousWhitespaceAndComments(), this.appendTokenPrefix(), this.resultCode += e, this.resultMappings[this.tokenIndex] = this.resultCode.length, this.resultCode += this.code.slice(this.tokens[this.tokenIndex].start, this.tokens[this.tokenIndex].end), this.appendTokenSuffix(), this.tokenIndex++;
	}
	appendTokenPrefix() {
		let e = this.currentToken();
		if ((e.numNullishCoalesceStarts || e.isOptionalChainStart) && (e.isAsyncOperation = yc(this)), !this.disableESTransforms) {
			if (e.numNullishCoalesceStarts) for (let t = 0; t < e.numNullishCoalesceStarts; t++) e.isAsyncOperation ? (this.resultCode += "await ", this.resultCode += this.helperManager.getHelperName("asyncNullishCoalesce")) : this.resultCode += this.helperManager.getHelperName("nullishCoalesce"), this.resultCode += "(";
			e.isOptionalChainStart && (e.isAsyncOperation && (this.resultCode += "await "), this.tokenIndex > 0 && this.tokenAtRelativeIndex(-1).type === A._delete ? e.isAsyncOperation ? this.resultCode += this.helperManager.getHelperName("asyncOptionalChainDelete") : this.resultCode += this.helperManager.getHelperName("optionalChainDelete") : e.isAsyncOperation ? this.resultCode += this.helperManager.getHelperName("asyncOptionalChain") : this.resultCode += this.helperManager.getHelperName("optionalChain"), this.resultCode += "([");
		}
	}
	appendTokenSuffix() {
		let e = this.currentToken();
		if (e.isOptionalChainEnd && !this.disableESTransforms && (this.resultCode += "])"), e.numNullishCoalesceEnds && !this.disableESTransforms) for (let t = 0; t < e.numNullishCoalesceEnds; t++) this.resultCode += "))";
	}
	appendCode(e) {
		this.resultCode += e;
	}
	currentToken() {
		return this.tokens[this.tokenIndex];
	}
	currentTokenCode() {
		let e = this.currentToken();
		return this.code.slice(e.start, e.end);
	}
	tokenAtRelativeIndex(e) {
		return this.tokens[this.tokenIndex + e];
	}
	currentIndex() {
		return this.tokenIndex;
	}
	nextToken() {
		if (this.tokenIndex === this.tokens.length) throw Error("Unexpectedly reached end of input.");
		this.tokenIndex++;
	}
	previousToken() {
		this.tokenIndex--;
	}
	finish() {
		if (this.tokenIndex !== this.tokens.length) throw Error("Tried to finish processing tokens before reaching the end.");
		return this.resultCode += this.previousWhitespaceAndComments(), {
			code: this.resultCode,
			mappings: this.resultMappings
		};
	}
	isAtEnd() {
		return this.tokenIndex === this.tokens.length;
	}
};
//#endregion
//#region node_modules/sucrase/dist/esm/util/getClassInfo.js
function xc(e, t, n, r) {
	let i = t.snapshot(), a = Cc(t), o = [], s = [], c = [], l = null, u = [], d = [], f = t.currentToken().contextId;
	if (f == null) throw Error("Expected non-null class context ID on class open-brace.");
	for (t.nextToken(); !t.matchesContextIdAndLabel(A.braceR, f);) if (t.matchesContextual(k._constructor) && !t.currentToken().isType) ({constructorInitializerStatements: o, constructorInsertPos: l} = wc(t));
	else if (t.matches1(A.semi)) r || d.push({
		start: t.currentIndex(),
		end: t.currentIndex() + 1
	}), t.nextToken();
	else if (t.currentToken().isType) t.nextToken();
	else {
		let i = t.currentIndex(), a = !1, p = !1, m = !1;
		for (; Tc(t.currentToken());) t.matches1(A._static) && (a = !0), t.matches1(A.hash) && (p = !0), (t.matches1(A._declare) || t.matches1(A._abstract)) && (m = !0), t.nextToken();
		if (a && t.matches1(A.braceL)) {
			Sc(t, f);
			continue;
		}
		if (p) {
			Sc(t, f);
			continue;
		}
		if (t.matchesContextual(k._constructor) && !t.currentToken().isType) {
			({constructorInitializerStatements: o, constructorInsertPos: l} = wc(t));
			continue;
		}
		let h = t.currentIndex();
		if (Ec(t), t.matches1(A.lessThan) || t.matches1(A.parenL)) {
			Sc(t, f);
			continue;
		}
		for (; t.currentToken().isType;) t.nextToken();
		if (t.matches1(A.eq)) {
			let r = t.currentIndex(), i = t.currentToken().rhsEndIndex;
			if (i == null) throw Error("Expected rhsEndIndex on class field assignment.");
			for (t.nextToken(); t.currentIndex() < i;) e.processToken();
			let o;
			a ? (o = n.claimFreeName("__initStatic"), c.push(o)) : (o = n.claimFreeName("__init"), s.push(o)), u.push({
				initializerName: o,
				equalsIndex: r,
				start: h,
				end: t.currentIndex()
			});
		} else (!r || m) && d.push({
			start: i,
			end: t.currentIndex()
		});
	}
	return t.restoreToSnapshot(i), r ? {
		headerInfo: a,
		constructorInitializerStatements: o,
		instanceInitializerNames: [],
		staticInitializerNames: [],
		constructorInsertPos: l,
		fields: [],
		rangesToRemove: d
	} : {
		headerInfo: a,
		constructorInitializerStatements: o,
		instanceInitializerNames: s,
		staticInitializerNames: c,
		constructorInsertPos: l,
		fields: u,
		rangesToRemove: d
	};
}
function Sc(e, t) {
	for (e.nextToken(); e.currentToken().contextId !== t;) e.nextToken();
	for (; Tc(e.tokenAtRelativeIndex(-1));) e.previousToken();
}
function Cc(e) {
	let t = e.currentToken(), n = t.contextId;
	if (n == null) throw Error("Expected context ID on class token.");
	let r = t.isExpression;
	if (r == null) throw Error("Expected isExpression on class token.");
	let i = null, a = !1;
	for (e.nextToken(), e.matches1(A.name) && (i = e.identifierName()); !e.matchesContextIdAndLabel(A.braceL, n);) e.matches1(A._extends) && !e.currentToken().isType && (a = !0), e.nextToken();
	return {
		isExpression: r,
		className: i,
		hasSuperclass: a
	};
}
function wc(e) {
	let t = [];
	e.nextToken();
	let n = e.currentToken().contextId;
	if (n == null) throw Error("Expected context ID on open-paren starting constructor params.");
	for (; !e.matchesContextIdAndLabel(A.parenR, n);) if (e.currentToken().contextId === n) {
		if (e.nextToken(), Tc(e.currentToken())) {
			for (e.nextToken(); Tc(e.currentToken());) e.nextToken();
			let n = e.currentToken();
			if (n.type !== A.name) throw Error("Expected identifier after access modifiers in constructor arg.");
			let r = e.identifierNameForToken(n);
			t.push(`this.${r} = ${r}`);
		}
	} else e.nextToken();
	for (e.nextToken(); e.currentToken().isType;) e.nextToken();
	let r = e.currentIndex(), i = !1;
	for (; !e.matchesContextIdAndLabel(A.braceR, n);) {
		if (!i && e.matches2(A._super, A.parenL)) {
			e.nextToken();
			let t = e.currentToken().contextId;
			if (t == null) throw Error("Expected a context ID on the super call");
			for (; !e.matchesContextIdAndLabel(A.parenR, t);) e.nextToken();
			r = e.currentIndex(), i = !0;
		}
		e.nextToken();
	}
	return e.nextToken(), {
		constructorInitializerStatements: t,
		constructorInsertPos: r
	};
}
function Tc(e) {
	return [
		A._async,
		A._get,
		A._set,
		A.plus,
		A.minus,
		A._readonly,
		A._static,
		A._public,
		A._private,
		A._protected,
		A._override,
		A._abstract,
		A.star,
		A._declare,
		A.hash
	].includes(e.type);
}
function Ec(e) {
	if (e.matches1(A.bracketL)) {
		let t = e.currentToken().contextId;
		if (t == null) throw Error("Expected class context ID on computed name open bracket.");
		for (; !e.matchesContextIdAndLabel(A.bracketR, t);) e.nextToken();
		e.nextToken();
	} else e.nextToken();
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/elideImportEquals.js
function Dc(e) {
	if (e.removeInitialToken(), e.removeToken(), e.removeToken(), e.removeToken(), e.matches1(A.parenL)) e.removeToken(), e.removeToken(), e.removeToken();
	else for (; e.matches1(A.dot);) e.removeToken(), e.removeToken();
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getDeclarationInfo.js
var Oc = {
	typeDeclarations: /* @__PURE__ */ new Set(),
	valueDeclarations: /* @__PURE__ */ new Set()
};
function kc(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let r = 0; r < e.tokens.length; r++) {
		let i = e.tokens[r];
		i.type === A.name && Ee(i) && (i.isType ? t.add(e.identifierNameForToken(i)) : n.add(e.identifierNameForToken(i)));
	}
	return {
		typeDeclarations: t,
		valueDeclarations: n
	};
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/isExportFrom.js
function Ac(e) {
	let t = e.currentIndex();
	for (; !e.matches1AtIndex(t, A.braceR);) t++;
	return e.matchesContextualAtIndex(t + 1, k._from) && e.matches1AtIndex(t + 2, A.string);
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/removeMaybeImportAttributes.js
function jc(e) {
	(e.matches2(A._with, A.braceL) || e.matches2(A.name, A.braceL) && e.matchesContextual(k._assert)) && (e.removeToken(), e.removeToken(), e.removeBalancedCode(), e.removeToken());
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/shouldElideDefaultExport.js
function Mc(e, t, n, r) {
	if (!e || t) return !1;
	let i = n.currentToken();
	if (i.rhsEndIndex == null) throw Error("Expected non-null rhsEndIndex on export token.");
	let a = i.rhsEndIndex - n.currentIndex();
	if (a !== 3 && !(a === 4 && n.matches1AtIndex(i.rhsEndIndex - 1, A.semi))) return !1;
	let o = n.tokenAtRelativeIndex(2);
	if (o.type !== A.name) return !1;
	let s = n.identifierNameForToken(o);
	return r.typeDeclarations.has(s) && !r.valueDeclarations.has(s);
}
//#endregion
//#region node_modules/sucrase/dist/esm/transformers/CJSImportTransformer.js
var Nc = class e extends yt {
	__init() {
		this.hadExport = !1;
	}
	__init2() {
		this.hadNamedExport = !1;
	}
	__init3() {
		this.hadDefaultExport = !1;
	}
	constructor(t, n, r, i, a, o, s, c, l, u, d, f) {
		super(), this.rootTransformer = t, this.tokens = n, this.importProcessor = r, this.nameManager = i, this.helperManager = a, this.reactHotLoaderTransformer = o, this.enableLegacyBabel5ModuleInterop = s, this.enableLegacyTypeScriptModuleInterop = c, this.isTypeScriptTransformEnabled = l, this.isFlowTransformEnabled = u, this.preserveDynamicImport = d, this.keepUnusedImports = f, e.prototype.__init.call(this), e.prototype.__init2.call(this), e.prototype.__init3.call(this), this.declarationInfo = l ? kc(n) : Oc;
	}
	getPrefixCode() {
		let e = "";
		return this.hadExport && (e += "Object.defineProperty(exports, \"__esModule\", {value: true});"), e;
	}
	getSuffixCode() {
		return this.enableLegacyBabel5ModuleInterop && this.hadDefaultExport && !this.hadNamedExport ? "\nmodule.exports = exports.default;\n" : "";
	}
	process() {
		return this.tokens.matches3(A._import, A.name, A.eq) ? this.processImportEquals() : this.tokens.matches1(A._import) ? (this.processImport(), !0) : this.tokens.matches2(A._export, A.eq) ? (this.tokens.replaceToken("module.exports"), !0) : this.tokens.matches1(A._export) && !this.tokens.currentToken().isType ? (this.hadExport = !0, this.processExport()) : this.tokens.matches2(A.name, A.postIncDec) && this.processPostIncDec() ? !0 : this.tokens.matches1(A.name) || this.tokens.matches1(A.jsxName) ? this.processIdentifier() : this.tokens.matches1(A.eq) ? this.processAssignment() : this.tokens.matches1(A.assign) ? this.processComplexAssignment() : this.tokens.matches1(A.preIncDec) ? this.processPreIncDec() : !1;
	}
	processImportEquals() {
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.importProcessor.shouldAutomaticallyElideImportedName(e) ? Dc(this.tokens) : this.tokens.replaceToken("const"), !0;
	}
	processImport() {
		if (this.tokens.matches2(A._import, A.parenL)) {
			if (this.preserveDynamicImport) {
				this.tokens.copyToken();
				return;
			}
			let e = this.enableLegacyTypeScriptModuleInterop ? "" : `${this.helperManager.getHelperName("interopRequireWildcard")}(`;
			this.tokens.replaceToken(`Promise.resolve().then(() => ${e}require`);
			let t = this.tokens.currentToken().contextId;
			if (t == null) throw Error("Expected context ID on dynamic import invocation.");
			for (this.tokens.copyToken(); !this.tokens.matchesContextIdAndLabel(A.parenR, t);) this.rootTransformer.processToken();
			this.tokens.replaceToken(e ? ")))" : "))");
			return;
		}
		if (this.removeImportAndDetectIfShouldElide()) this.tokens.removeToken();
		else {
			let e = this.tokens.stringValue();
			this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), this.tokens.appendCode(this.importProcessor.claimImportCode(e));
		}
		jc(this.tokens), this.tokens.matches1(A.semi) && this.tokens.removeToken();
	}
	removeImportAndDetectIfShouldElide() {
		if (this.tokens.removeInitialToken(), this.tokens.matchesContextual(k._type) && !this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, A.comma) && !this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, k._from)) return this.removeRemainingImport(), !0;
		if (this.tokens.matches1(A.name) || this.tokens.matches1(A.star)) return this.removeRemainingImport(), !1;
		if (this.tokens.matches1(A.string)) return !1;
		let e = !1, t = !1;
		for (; !this.tokens.matches1(A.string);) (!e && this.tokens.matches1(A.braceL) || this.tokens.matches1(A.comma)) && (this.tokens.removeToken(), this.tokens.matches1(A.braceR) || (t = !0), (this.tokens.matches2(A.name, A.comma) || this.tokens.matches2(A.name, A.braceR) || this.tokens.matches4(A.name, A.name, A.name, A.comma) || this.tokens.matches4(A.name, A.name, A.name, A.braceR)) && (e = !0)), this.tokens.removeToken();
		return this.keepUnusedImports ? !1 : this.isTypeScriptTransformEnabled ? !e : this.isFlowTransformEnabled ? t && !e : !1;
	}
	removeRemainingImport() {
		for (; !this.tokens.matches1(A.string);) this.tokens.removeToken();
	}
	processIdentifier() {
		let e = this.tokens.currentToken();
		if (e.shadowsGlobal) return !1;
		if (e.identifierRole === q.ObjectShorthand) return this.processObjectShorthand();
		if (e.identifierRole !== q.Access) return !1;
		let t = this.importProcessor.getIdentifierReplacement(this.tokens.identifierNameForToken(e));
		if (!t) return !1;
		let n = this.tokens.currentIndex() + 1;
		for (; n < this.tokens.tokens.length && this.tokens.tokens[n].type === A.parenR;) n++;
		return this.tokens.tokens[n].type === A.parenL ? this.tokens.tokenAtRelativeIndex(1).type === A.parenL && this.tokens.tokenAtRelativeIndex(-1).type !== A._new ? (this.tokens.replaceToken(`${t}.call(void 0, `), this.tokens.removeToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(A.parenR)) : this.tokens.replaceToken(`(0, ${t})`) : this.tokens.replaceToken(t), !0;
	}
	processObjectShorthand() {
		let e = this.tokens.identifierName(), t = this.importProcessor.getIdentifierReplacement(e);
		return t ? (this.tokens.replaceToken(`${e}: ${t}`), !0) : !1;
	}
	processExport() {
		if (this.tokens.matches2(A._export, A._enum) || this.tokens.matches3(A._export, A._const, A._enum)) return this.hadNamedExport = !0, !1;
		if (this.tokens.matches2(A._export, A._default)) return this.tokens.matches3(A._export, A._default, A._enum) ? (this.hadDefaultExport = !0, !1) : (this.processExportDefault(), !0);
		if (this.tokens.matches2(A._export, A.braceL)) return this.processExportBindings(), !0;
		if (this.tokens.matches2(A._export, A.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, k._type)) {
			if (this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.matches1(A.braceL)) {
				for (; !this.tokens.matches1(A.braceR);) this.tokens.removeToken();
				this.tokens.removeToken();
			} else this.tokens.removeToken(), this.tokens.matches1(A._as) && (this.tokens.removeToken(), this.tokens.removeToken());
			return this.tokens.matchesContextual(k._from) && this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, A.string) && (this.tokens.removeToken(), this.tokens.removeToken(), jc(this.tokens)), !0;
		}
		if (this.hadNamedExport = !0, this.tokens.matches2(A._export, A._var) || this.tokens.matches2(A._export, A._let) || this.tokens.matches2(A._export, A._const)) return this.processExportVar(), !0;
		if (this.tokens.matches2(A._export, A._function) || this.tokens.matches3(A._export, A.name, A._function)) return this.processExportFunction(), !0;
		if (this.tokens.matches2(A._export, A._class) || this.tokens.matches3(A._export, A._abstract, A._class) || this.tokens.matches2(A._export, A.at)) return this.processExportClass(), !0;
		if (this.tokens.matches2(A._export, A.star)) return this.processExportStar(), !0;
		throw Error("Unrecognized export syntax.");
	}
	processAssignment() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e - 1];
		if (t.isType || t.type !== A.name || t.shadowsGlobal || e >= 2 && this.tokens.matches1AtIndex(e - 2, A.dot) || e >= 2 && [
			A._var,
			A._let,
			A._const
		].includes(this.tokens.tokens[e - 2].type)) return !1;
		let n = this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(t));
		return n ? (this.tokens.copyToken(), this.tokens.appendCode(` ${n} =`), !0) : !1;
	}
	processComplexAssignment() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e - 1];
		if (t.type !== A.name || t.shadowsGlobal || e >= 2 && this.tokens.matches1AtIndex(e - 2, A.dot)) return !1;
		let n = this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(t));
		return n ? (this.tokens.appendCode(` = ${n}`), this.tokens.copyToken(), !0) : !1;
	}
	processPreIncDec() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e + 1];
		if (t.type !== A.name || t.shadowsGlobal || e + 2 < this.tokens.tokens.length && (this.tokens.matches1AtIndex(e + 2, A.dot) || this.tokens.matches1AtIndex(e + 2, A.bracketL) || this.tokens.matches1AtIndex(e + 2, A.parenL))) return !1;
		let n = this.tokens.identifierNameForToken(t), r = this.importProcessor.resolveExportBinding(n);
		return r ? (this.tokens.appendCode(`${r} = `), this.tokens.copyToken(), !0) : !1;
	}
	processPostIncDec() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e], n = this.tokens.tokens[e + 1];
		if (t.type !== A.name || t.shadowsGlobal || e >= 1 && this.tokens.matches1AtIndex(e - 1, A.dot)) return !1;
		let r = this.tokens.identifierNameForToken(t), i = this.importProcessor.resolveExportBinding(r);
		if (!i) return !1;
		let a = this.tokens.rawCodeForToken(n), o = this.importProcessor.getIdentifierReplacement(r) || r;
		if (a === "++") this.tokens.replaceToken(`(${o} = ${i} = ${o} + 1, ${o} - 1)`);
		else if (a === "--") this.tokens.replaceToken(`(${o} = ${i} = ${o} - 1, ${o} + 1)`);
		else throw Error(`Unexpected operator: ${a}`);
		return this.tokens.removeToken(), !0;
	}
	processExportDefault() {
		let e = !0;
		if (this.tokens.matches4(A._export, A._default, A._function, A.name) || this.tokens.matches5(A._export, A._default, A.name, A._function, A.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, k._async)) {
			this.tokens.removeInitialToken(), this.tokens.removeToken();
			let e = this.processNamedFunction();
			this.tokens.appendCode(` exports.default = ${e};`);
		} else if (this.tokens.matches4(A._export, A._default, A._class, A.name) || this.tokens.matches5(A._export, A._default, A._abstract, A._class, A.name) || this.tokens.matches3(A._export, A._default, A.at)) {
			this.tokens.removeInitialToken(), this.tokens.removeToken(), this.copyDecorators(), this.tokens.matches1(A._abstract) && this.tokens.removeToken();
			let e = this.rootTransformer.processNamedClass();
			this.tokens.appendCode(` exports.default = ${e};`);
		} else if (Mc(this.isTypeScriptTransformEnabled, this.keepUnusedImports, this.tokens, this.declarationInfo)) e = !1, this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.removeToken();
		else if (this.reactHotLoaderTransformer) {
			let e = this.nameManager.claimFreeName("_default");
			this.tokens.replaceToken(`let ${e}; exports.`), this.tokens.copyToken(), this.tokens.appendCode(` = ${e} =`), this.reactHotLoaderTransformer.setExtractedDefaultExportName(e);
		} else this.tokens.replaceToken("exports."), this.tokens.copyToken(), this.tokens.appendCode(" =");
		e && (this.hadDefaultExport = !0);
	}
	copyDecorators() {
		for (; this.tokens.matches1(A.at);) if (this.tokens.copyToken(), this.tokens.matches1(A.parenL)) this.tokens.copyExpectedToken(A.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(A.parenR);
		else {
			for (this.tokens.copyExpectedToken(A.name); this.tokens.matches1(A.dot);) this.tokens.copyExpectedToken(A.dot), this.tokens.copyExpectedToken(A.name);
			this.tokens.matches1(A.parenL) && (this.tokens.copyExpectedToken(A.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(A.parenR));
		}
	}
	processExportVar() {
		this.isSimpleExportVar() ? this.processSimpleExportVar() : this.processComplexExportVar();
	}
	isSimpleExportVar() {
		let e = this.tokens.currentIndex();
		if (e++, e++, !this.tokens.matches1AtIndex(e, A.name)) return !1;
		for (e++; e < this.tokens.tokens.length && this.tokens.tokens[e].isType;) e++;
		return !!this.tokens.matches1AtIndex(e, A.eq);
	}
	processSimpleExportVar() {
		this.tokens.removeInitialToken(), this.tokens.copyToken();
		let e = this.tokens.identifierName();
		for (; !this.tokens.matches1(A.eq);) this.rootTransformer.processToken();
		let t = this.tokens.currentToken().rhsEndIndex;
		if (t == null) throw Error("Expected = token with an end index.");
		for (; this.tokens.currentIndex() < t;) this.rootTransformer.processToken();
		this.tokens.appendCode(`; exports.${e} = ${e}`);
	}
	processComplexExportVar() {
		this.tokens.removeInitialToken(), this.tokens.removeToken();
		let e = this.tokens.matches1(A.braceL);
		e && this.tokens.appendCode("(");
		let t = 0;
		for (;;) if (this.tokens.matches1(A.braceL) || this.tokens.matches1(A.dollarBraceL) || this.tokens.matches1(A.bracketL)) t++, this.tokens.copyToken();
		else if (this.tokens.matches1(A.braceR) || this.tokens.matches1(A.bracketR)) t--, this.tokens.copyToken();
		else if (t === 0 && !this.tokens.matches1(A.name) && !this.tokens.currentToken().isType) break;
		else if (this.tokens.matches1(A.eq)) {
			let e = this.tokens.currentToken().rhsEndIndex;
			if (e == null) throw Error("Expected = token with an end index.");
			for (; this.tokens.currentIndex() < e;) this.rootTransformer.processToken();
		} else {
			let e = this.tokens.currentToken();
			if (we(e)) {
				let t = this.tokens.identifierName(), n = this.importProcessor.getIdentifierReplacement(t);
				if (n === null) throw Error(`Expected a replacement for ${t} in \`export var\` syntax.`);
				ke(e) && (n = `${t}: ${n}`), this.tokens.replaceToken(n);
			} else this.rootTransformer.processToken();
		}
		if (e) {
			let e = this.tokens.currentToken().rhsEndIndex;
			if (e == null) throw Error("Expected = token with an end index.");
			for (; this.tokens.currentIndex() < e;) this.rootTransformer.processToken();
			this.tokens.appendCode(")");
		}
	}
	processExportFunction() {
		this.tokens.replaceToken("");
		let e = this.processNamedFunction();
		this.tokens.appendCode(` exports.${e} = ${e};`);
	}
	processNamedFunction() {
		if (this.tokens.matches1(A._function)) this.tokens.copyToken();
		else if (this.tokens.matches2(A.name, A._function)) {
			if (!this.tokens.matchesContextual(k._async)) throw Error("Expected async keyword in function export.");
			this.tokens.copyToken(), this.tokens.copyToken();
		}
		if (this.tokens.matches1(A.star) && this.tokens.copyToken(), !this.tokens.matches1(A.name)) throw Error("Expected identifier for exported function name.");
		let e = this.tokens.identifierName();
		if (this.tokens.copyToken(), this.tokens.currentToken().isType) for (this.tokens.removeInitialToken(); this.tokens.currentToken().isType;) this.tokens.removeToken();
		return this.tokens.copyExpectedToken(A.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(A.parenR), this.rootTransformer.processPossibleTypeRange(), this.tokens.copyExpectedToken(A.braceL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(A.braceR), e;
	}
	processExportClass() {
		this.tokens.removeInitialToken(), this.copyDecorators(), this.tokens.matches1(A._abstract) && this.tokens.removeToken();
		let e = this.rootTransformer.processNamedClass();
		this.tokens.appendCode(` exports.${e} = ${e};`);
	}
	processExportBindings() {
		this.tokens.removeInitialToken(), this.tokens.removeToken();
		let e = Ac(this.tokens), t = [];
		for (;;) {
			if (this.tokens.matches1(A.braceR)) {
				this.tokens.removeToken();
				break;
			}
			let n = mt(this.tokens);
			for (; this.tokens.currentIndex() < n.endIndex;) this.tokens.removeToken();
			if (!(n.isType || !e && this.shouldElideExportedIdentifier(n.leftName))) {
				let e = n.rightName;
				e === "default" ? this.hadDefaultExport = !0 : this.hadNamedExport = !0;
				let r = n.leftName, i = this.importProcessor.getIdentifierReplacement(r);
				t.push(`exports.${e} = ${i || r};`);
			}
			if (this.tokens.matches1(A.braceR)) {
				this.tokens.removeToken();
				break;
			}
			if (this.tokens.matches2(A.comma, A.braceR)) {
				this.tokens.removeToken(), this.tokens.removeToken();
				break;
			} else if (this.tokens.matches1(A.comma)) this.tokens.removeToken();
			else throw Error(`Unexpected token: ${JSON.stringify(this.tokens.currentToken())}`);
		}
		if (this.tokens.matchesContextual(k._from)) {
			this.tokens.removeToken();
			let e = this.tokens.stringValue();
			this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), jc(this.tokens);
		} else this.tokens.appendCode(t.join(" "));
		this.tokens.matches1(A.semi) && this.tokens.removeToken();
	}
	processExportStar() {
		for (this.tokens.removeInitialToken(); !this.tokens.matches1(A.string);) this.tokens.removeToken();
		let e = this.tokens.stringValue();
		this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), jc(this.tokens), this.tokens.matches1(A.semi) && this.tokens.removeToken();
	}
	shouldElideExportedIdentifier(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && !this.declarationInfo.valueDeclarations.has(e);
	}
}, Pc = class extends yt {
	constructor(e, t, n, r, i, a, o, s) {
		super(), this.tokens = e, this.nameManager = t, this.helperManager = n, this.reactHotLoaderTransformer = r, this.isTypeScriptTransformEnabled = i, this.isFlowTransformEnabled = a, this.keepUnusedImports = o, this.nonTypeIdentifiers = i && !o ? Ot(e, s) : /* @__PURE__ */ new Set(), this.declarationInfo = i && !o ? kc(e) : Oc, this.injectCreateRequireForImportRequire = !!s.injectCreateRequireForImportRequire;
	}
	process() {
		if (this.tokens.matches3(A._import, A.name, A.eq)) return this.processImportEquals();
		if (this.tokens.matches4(A._import, A.name, A.name, A.eq) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, k._type)) {
			this.tokens.removeInitialToken();
			for (let e = 0; e < 7; e++) this.tokens.removeToken();
			return !0;
		}
		if (this.tokens.matches2(A._export, A.eq)) return this.tokens.replaceToken("module.exports"), !0;
		if (this.tokens.matches5(A._export, A._import, A.name, A.name, A.eq) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, k._type)) {
			this.tokens.removeInitialToken();
			for (let e = 0; e < 8; e++) this.tokens.removeToken();
			return !0;
		}
		if (this.tokens.matches1(A._import)) return this.processImport();
		if (this.tokens.matches2(A._export, A._default)) return this.processExportDefault();
		if (this.tokens.matches2(A._export, A.braceL)) return this.processNamedExports();
		if (this.tokens.matches2(A._export, A.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, k._type)) {
			if (this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.matches1(A.braceL)) {
				for (; !this.tokens.matches1(A.braceR);) this.tokens.removeToken();
				this.tokens.removeToken();
			} else this.tokens.removeToken(), this.tokens.matches1(A._as) && (this.tokens.removeToken(), this.tokens.removeToken());
			return this.tokens.matchesContextual(k._from) && this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, A.string) && (this.tokens.removeToken(), this.tokens.removeToken(), jc(this.tokens)), !0;
		}
		return !1;
	}
	processImportEquals() {
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.shouldAutomaticallyElideImportedName(e) ? Dc(this.tokens) : this.injectCreateRequireForImportRequire ? (this.tokens.replaceToken("const"), this.tokens.copyToken(), this.tokens.copyToken(), this.tokens.replaceToken(this.helperManager.getHelperName("require"))) : this.tokens.replaceToken("const"), !0;
	}
	processImport() {
		if (this.tokens.matches2(A._import, A.parenL)) return !1;
		let e = this.tokens.snapshot();
		if (this.removeImportTypeBindings()) {
			for (this.tokens.restoreToSnapshot(e); !this.tokens.matches1(A.string);) this.tokens.removeToken();
			this.tokens.removeToken(), jc(this.tokens), this.tokens.matches1(A.semi) && this.tokens.removeToken();
		}
		return !0;
	}
	removeImportTypeBindings() {
		if (this.tokens.copyExpectedToken(A._import), this.tokens.matchesContextual(k._type) && !this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, A.comma) && !this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, k._from)) return !0;
		if (this.tokens.matches1(A.string)) return this.tokens.copyToken(), !1;
		this.tokens.matchesContextual(k._module) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, k._from) && this.tokens.copyToken();
		let e = !1, t = !1, n = !1;
		if (this.tokens.matches1(A.name) && (this.shouldAutomaticallyElideImportedName(this.tokens.identifierName()) ? (this.tokens.removeToken(), this.tokens.matches1(A.comma) && this.tokens.removeToken()) : (e = !0, this.tokens.copyToken(), this.tokens.matches1(A.comma) && (n = !0, this.tokens.removeToken()))), this.tokens.matches1(A.star)) this.shouldAutomaticallyElideImportedName(this.tokens.identifierNameAtRelativeIndex(2)) ? (this.tokens.removeToken(), this.tokens.removeToken(), this.tokens.removeToken()) : (n && this.tokens.appendCode(","), e = !0, this.tokens.copyExpectedToken(A.star), this.tokens.copyExpectedToken(A.name), this.tokens.copyExpectedToken(A.name));
		else if (this.tokens.matches1(A.braceL)) {
			for (n && this.tokens.appendCode(","), this.tokens.copyToken(); !this.tokens.matches1(A.braceR);) {
				t = !0;
				let n = mt(this.tokens);
				if (n.isType || this.shouldAutomaticallyElideImportedName(n.rightName)) {
					for (; this.tokens.currentIndex() < n.endIndex;) this.tokens.removeToken();
					this.tokens.matches1(A.comma) && this.tokens.removeToken();
				} else {
					for (e = !0; this.tokens.currentIndex() < n.endIndex;) this.tokens.copyToken();
					this.tokens.matches1(A.comma) && this.tokens.copyToken();
				}
			}
			this.tokens.copyExpectedToken(A.braceR);
		}
		return this.keepUnusedImports ? !1 : this.isTypeScriptTransformEnabled ? !e : this.isFlowTransformEnabled ? t && !e : !1;
	}
	shouldAutomaticallyElideImportedName(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && !this.nonTypeIdentifiers.has(e);
	}
	processExportDefault() {
		if (Mc(this.isTypeScriptTransformEnabled, this.keepUnusedImports, this.tokens, this.declarationInfo)) return this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.removeToken(), !0;
		if (!(this.tokens.matches4(A._export, A._default, A._function, A.name) || this.tokens.matches5(A._export, A._default, A.name, A._function, A.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, k._async) || this.tokens.matches4(A._export, A._default, A._class, A.name) || this.tokens.matches5(A._export, A._default, A._abstract, A._class, A.name)) && this.reactHotLoaderTransformer) {
			let e = this.nameManager.claimFreeName("_default");
			return this.tokens.replaceToken(`let ${e}; export`), this.tokens.copyToken(), this.tokens.appendCode(` ${e} =`), this.reactHotLoaderTransformer.setExtractedDefaultExportName(e), !0;
		}
		return !1;
	}
	processNamedExports() {
		if (!this.isTypeScriptTransformEnabled) return !1;
		this.tokens.copyExpectedToken(A._export), this.tokens.copyExpectedToken(A.braceL);
		let e = Ac(this.tokens), t = !1;
		for (; !this.tokens.matches1(A.braceR);) {
			let n = mt(this.tokens);
			if (n.isType || !e && this.shouldElideExportedName(n.leftName)) {
				for (; this.tokens.currentIndex() < n.endIndex;) this.tokens.removeToken();
				this.tokens.matches1(A.comma) && this.tokens.removeToken();
			} else {
				for (t = !0; this.tokens.currentIndex() < n.endIndex;) this.tokens.copyToken();
				this.tokens.matches1(A.comma) && this.tokens.copyToken();
			}
		}
		return this.tokens.copyExpectedToken(A.braceR), !this.keepUnusedImports && e && !t && (this.tokens.removeToken(), this.tokens.removeToken(), jc(this.tokens)), !0;
	}
	shouldElideExportedName(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && this.declarationInfo.typeDeclarations.has(e) && !this.declarationInfo.valueDeclarations.has(e);
	}
}, Fc = class extends yt {
	constructor(e, t, n) {
		super(), this.rootTransformer = e, this.tokens = t, this.isImportsTransformEnabled = n;
	}
	process() {
		return this.rootTransformer.processPossibleArrowParamEnd() || this.rootTransformer.processPossibleAsyncArrowWithTypeParams() || this.rootTransformer.processPossibleTypeRange() ? !0 : this.tokens.matches1(A._enum) ? (this.processEnum(), !0) : this.tokens.matches2(A._export, A._enum) ? (this.processNamedExportEnum(), !0) : this.tokens.matches3(A._export, A._default, A._enum) ? (this.processDefaultExportEnum(), !0) : !1;
	}
	processNamedExportEnum() {
		if (this.isImportsTransformEnabled) {
			this.tokens.removeInitialToken();
			let e = this.tokens.identifierNameAtRelativeIndex(1);
			this.processEnum(), this.tokens.appendCode(` exports.${e} = ${e};`);
		} else this.tokens.copyToken(), this.processEnum();
	}
	processDefaultExportEnum() {
		this.tokens.removeInitialToken(), this.tokens.removeToken();
		let e = this.tokens.identifierNameAtRelativeIndex(1);
		this.processEnum(), this.isImportsTransformEnabled ? this.tokens.appendCode(` exports.default = ${e};`) : this.tokens.appendCode(` export default ${e};`);
	}
	processEnum() {
		this.tokens.replaceToken("const"), this.tokens.copyExpectedToken(A.name);
		let e = !1;
		this.tokens.matchesContextual(k._of) && (this.tokens.removeToken(), e = this.tokens.matchesContextual(k._symbol), this.tokens.removeToken());
		let t = this.tokens.matches3(A.braceL, A.name, A.eq);
		this.tokens.appendCode(" = require(\"flow-enums-runtime\")");
		let n = !e && !t;
		for (this.tokens.replaceTokenTrimmingLeftWhitespace(n ? ".Mirrored([" : "({"); !this.tokens.matches1(A.braceR);) {
			if (this.tokens.matches1(A.ellipsis)) {
				this.tokens.removeToken();
				break;
			}
			this.processEnumElement(e, t), this.tokens.matches1(A.comma) && this.tokens.copyToken();
		}
		this.tokens.replaceToken(n ? "]);" : "});");
	}
	processEnumElement(e, t) {
		if (e) {
			let e = this.tokens.identifierName();
			this.tokens.copyToken(), this.tokens.appendCode(`: Symbol("${e}")`);
		} else t ? (this.tokens.copyToken(), this.tokens.replaceTokenTrimmingLeftWhitespace(":"), this.tokens.copyToken()) : this.tokens.replaceToken(`"${this.tokens.identifierName()}"`);
	}
};
//#endregion
//#region node_modules/sucrase/dist/esm/transformers/JestHoistTransformer.js
function Ic(e) {
	let t, n = e[0], r = 1;
	for (; r < e.length;) {
		let i = e[r], a = e[r + 1];
		if (r += 2, (i === "optionalAccess" || i === "optionalCall") && n == null) return;
		i === "access" || i === "optionalAccess" ? (t = n, n = a(n)) : (i === "call" || i === "optionalCall") && (n = a((...e) => n.call(t, ...e)), t = void 0);
	}
	return n;
}
var Lc = "jest", Rc = [
	"mock",
	"unmock",
	"enableAutomock",
	"disableAutomock"
], zc = class e extends yt {
	__init() {
		this.hoistedFunctionNames = [];
	}
	constructor(t, n, r, i) {
		super(), this.rootTransformer = t, this.tokens = n, this.nameManager = r, this.importProcessor = i, e.prototype.__init.call(this);
	}
	process() {
		return this.tokens.currentToken().scopeDepth === 0 && this.tokens.matches4(A.name, A.dot, A.name, A.parenL) && this.tokens.identifierName() === Lc ? !Ic([
			this,
			"access",
			(e) => e.importProcessor,
			"optionalAccess",
			(e) => e.getGlobalNames,
			"call",
			(e) => e(),
			"optionalAccess",
			(e) => e.has,
			"call",
			(e) => e(Lc)
		]) && this.extractHoistedCalls() : !1;
	}
	getHoistedCode() {
		return this.hoistedFunctionNames.length > 0 ? this.hoistedFunctionNames.map((e) => `${e}();`).join("") : "";
	}
	extractHoistedCalls() {
		this.tokens.removeToken();
		let e = !1;
		for (; this.tokens.matches3(A.dot, A.name, A.parenL);) {
			let t = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
			if (Rc.includes(t)) {
				let t = this.nameManager.claimFreeName("__jestHoist");
				this.hoistedFunctionNames.push(t), this.tokens.replaceToken(`function ${t}(){${Lc}.`), this.tokens.copyToken(), this.tokens.copyToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(A.parenR), this.tokens.appendCode(";}"), e = !1;
			} else e ? this.tokens.copyToken() : this.tokens.replaceToken(`${Lc}.`), this.tokens.copyToken(), this.tokens.copyToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(A.parenR), e = !0;
		}
		return !0;
	}
}, Bc = class extends yt {
	constructor(e) {
		super(), this.tokens = e;
	}
	process() {
		if (this.tokens.matches1(A.num)) {
			let e = this.tokens.currentTokenCode();
			if (e.includes("_")) return this.tokens.replaceToken(e.replace(/_/g, "")), !0;
		}
		return !1;
	}
}, Vc = class extends yt {
	constructor(e, t) {
		super(), this.tokens = e, this.nameManager = t;
	}
	process() {
		return this.tokens.matches2(A._catch, A.braceL) ? (this.tokens.copyToken(), this.tokens.appendCode(` (${this.nameManager.claimFreeName("e")})`), !0) : !1;
	}
}, Hc = class extends yt {
	constructor(e, t) {
		super(), this.tokens = e, this.nameManager = t;
	}
	process() {
		if (this.tokens.matches1(A.nullishCoalescing)) {
			let e = this.tokens.currentToken();
			return this.tokens.tokens[e.nullishStartIndex].isAsyncOperation ? this.tokens.replaceTokenTrimmingLeftWhitespace(", async () => (") : this.tokens.replaceTokenTrimmingLeftWhitespace(", () => ("), !0;
		}
		if (this.tokens.matches1(A._delete) && this.tokens.tokenAtRelativeIndex(1).isOptionalChainStart) return this.tokens.removeInitialToken(), !0;
		let e = this.tokens.currentToken().subscriptStartIndex;
		if (e != null && this.tokens.tokens[e].isOptionalChainStart && this.tokens.tokenAtRelativeIndex(-1).type !== A._super) {
			let t = this.nameManager.claimFreeName("_"), n;
			if (n = e > 0 && this.tokens.matches1AtIndex(e - 1, A._delete) && this.isLastSubscriptInChain() ? `${t} => delete ${t}` : `${t} => ${t}`, this.tokens.tokens[e].isAsyncOperation && (n = `async ${n}`), this.tokens.matches2(A.questionDot, A.parenL) || this.tokens.matches2(A.questionDot, A.lessThan)) this.justSkippedSuper() && this.tokens.appendCode(".bind(this)"), this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalCall', ${n}`);
			else if (this.tokens.matches2(A.questionDot, A.bracketL)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${n}`);
			else if (this.tokens.matches1(A.questionDot)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${n}.`);
			else if (this.tokens.matches1(A.dot)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${n}.`);
			else if (this.tokens.matches1(A.bracketL)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${n}[`);
			else if (this.tokens.matches1(A.parenL)) this.justSkippedSuper() && this.tokens.appendCode(".bind(this)"), this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'call', ${n}(`);
			else throw Error("Unexpected subscript operator in optional chain.");
			return !0;
		}
		return !1;
	}
	isLastSubscriptInChain() {
		let e = 0;
		for (let t = this.tokens.currentIndex() + 1;; t++) {
			if (t >= this.tokens.tokens.length) throw Error("Reached the end of the code while finding the end of the access chain.");
			if (this.tokens.tokens[t].isOptionalChainStart ? e++ : this.tokens.tokens[t].isOptionalChainEnd && e--, e < 0) return !0;
			if (e === 0 && this.tokens.tokens[t].subscriptStartIndex != null) return !1;
		}
	}
	justSkippedSuper() {
		let e = 0, t = this.tokens.currentIndex() - 1;
		for (;;) {
			if (t < 0) throw Error("Reached the start of the code while finding the start of the access chain.");
			if (this.tokens.tokens[t].isOptionalChainStart ? e-- : this.tokens.tokens[t].isOptionalChainEnd && e++, e < 0) return !1;
			if (e === 0 && this.tokens.tokens[t].subscriptStartIndex != null) return this.tokens.tokens[t - 1].type === A._super;
			t--;
		}
	}
}, Uc = class extends yt {
	constructor(e, t, n, r) {
		super(), this.rootTransformer = e, this.tokens = t, this.importProcessor = n, this.options = r;
	}
	process() {
		let e = this.tokens.currentIndex();
		if (this.tokens.identifierName() === "createReactClass") {
			let t = this.importProcessor && this.importProcessor.getIdentifierReplacement("createReactClass");
			return t ? this.tokens.replaceToken(`(0, ${t})`) : this.tokens.copyToken(), this.tryProcessCreateClassCall(e), !0;
		}
		if (this.tokens.matches3(A.name, A.dot, A.name) && this.tokens.identifierName() === "React" && this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 2) === "createClass") {
			let t = this.importProcessor && this.importProcessor.getIdentifierReplacement("React") || "React";
			return t ? (this.tokens.replaceToken(t), this.tokens.copyToken(), this.tokens.copyToken()) : (this.tokens.copyToken(), this.tokens.copyToken(), this.tokens.copyToken()), this.tryProcessCreateClassCall(e), !0;
		}
		return !1;
	}
	tryProcessCreateClassCall(e) {
		let t = this.findDisplayName(e);
		t && this.classNeedsDisplayName() && (this.tokens.copyExpectedToken(A.parenL), this.tokens.copyExpectedToken(A.braceL), this.tokens.appendCode(`displayName: '${t}',`), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(A.braceR), this.tokens.copyExpectedToken(A.parenR));
	}
	findDisplayName(e) {
		return e < 2 ? null : this.tokens.matches2AtIndex(e - 2, A.name, A.eq) || e >= 2 && this.tokens.tokens[e - 2].identifierRole === q.ObjectKey ? this.tokens.identifierNameAtIndex(e - 2) : this.tokens.matches2AtIndex(e - 2, A._export, A._default) ? this.getDisplayNameFromFilename() : null;
	}
	getDisplayNameFromFilename() {
		let e = (this.options.filePath || "unknown").split("/"), t = e[e.length - 1], n = t.lastIndexOf("."), r = n === -1 ? t : t.slice(0, n);
		return r === "index" && e[e.length - 2] ? e[e.length - 2] : r;
	}
	classNeedsDisplayName() {
		let e = this.tokens.currentIndex();
		if (!this.tokens.matches2(A.parenL, A.braceL)) return !1;
		let t = e + 1, n = this.tokens.tokens[t].contextId;
		if (n == null) throw Error("Expected non-null context ID on object open-brace.");
		for (; e < this.tokens.tokens.length; e++) {
			let t = this.tokens.tokens[e];
			if (t.type === A.braceR && t.contextId === n) {
				e++;
				break;
			}
			if (this.tokens.identifierNameAtIndex(e) === "displayName" && this.tokens.tokens[e].identifierRole === q.ObjectKey && t.contextId === n) return !1;
		}
		if (e === this.tokens.tokens.length) throw Error("Unexpected end of input when processing React class.");
		return this.tokens.matches1AtIndex(e, A.parenR) || this.tokens.matches2AtIndex(e, A.comma, A.parenR);
	}
}, Wc = class e extends yt {
	__init() {
		this.extractedDefaultExportName = null;
	}
	constructor(t, n) {
		super(), this.tokens = t, this.filePath = n, e.prototype.__init.call(this);
	}
	setExtractedDefaultExportName(e) {
		this.extractedDefaultExportName = e;
	}
	getPrefixCode() {
		return "\n      (function () {\n        var enterModule = require('react-hot-loader').enterModule;\n        enterModule && enterModule(module);\n      })();".replace(/\s+/g, " ").trim();
	}
	getSuffixCode() {
		let e = /* @__PURE__ */ new Set();
		for (let t of this.tokens.tokens) !t.isType && Ee(t) && t.identifierRole !== q.ImportDeclaration && e.add(this.tokens.identifierNameForToken(t));
		let t = Array.from(e).map((e) => ({
			variableName: e,
			uniqueLocalName: e
		}));
		return this.extractedDefaultExportName && t.push({
			variableName: this.extractedDefaultExportName,
			uniqueLocalName: "default"
		}), `
;(function () {
  var reactHotLoader = require('react-hot-loader').default;
  var leaveModule = require('react-hot-loader').leaveModule;
  if (!reactHotLoader) {
    return;
  }
${t.map(({ variableName: e, uniqueLocalName: t }) => `  reactHotLoader.register(${e}, "${t}", ${JSON.stringify(this.filePath || "")});`).join("\n")}
  leaveModule(module);
})();`;
	}
	process() {
		return !1;
	}
}, Gc = /* @__PURE__ */ new Set(/* @__PURE__ */ "break.case.catch.class.const.continue.debugger.default.delete.do.else.export.extends.finally.for.function.if.import.in.instanceof.new.return.super.switch.this.throw.try.typeof.var.void.while.with.yield.enum.implements.interface.let.package.private.protected.public.static.await.false.null.true".split("."));
function Kc(e) {
	if (e.length === 0 || !K[e.charCodeAt(0)]) return !1;
	for (let t = 1; t < e.length; t++) if (!be[e.charCodeAt(t)]) return !1;
	return !Gc.has(e);
}
//#endregion
//#region node_modules/sucrase/dist/esm/transformers/TypeScriptTransformer.js
var qc = class extends yt {
	constructor(e, t, n) {
		super(), this.rootTransformer = e, this.tokens = t, this.isImportsTransformEnabled = n;
	}
	process() {
		return this.rootTransformer.processPossibleArrowParamEnd() || this.rootTransformer.processPossibleAsyncArrowWithTypeParams() || this.rootTransformer.processPossibleTypeRange() ? !0 : this.tokens.matches1(A._public) || this.tokens.matches1(A._protected) || this.tokens.matches1(A._private) || this.tokens.matches1(A._abstract) || this.tokens.matches1(A._readonly) || this.tokens.matches1(A._override) || this.tokens.matches1(A.nonNullAssertion) ? (this.tokens.removeInitialToken(), !0) : this.tokens.matches1(A._enum) || this.tokens.matches2(A._const, A._enum) ? (this.processEnum(), !0) : this.tokens.matches2(A._export, A._enum) || this.tokens.matches3(A._export, A._const, A._enum) ? (this.processEnum(!0), !0) : !1;
	}
	processEnum(e = !1) {
		for (this.tokens.removeInitialToken(); this.tokens.matches1(A._const) || this.tokens.matches1(A._enum);) this.tokens.removeToken();
		let t = this.tokens.identifierName();
		this.tokens.removeToken(), e && !this.isImportsTransformEnabled && this.tokens.appendCode("export "), this.tokens.appendCode(`var ${t}; (function (${t})`), this.tokens.copyExpectedToken(A.braceL), this.processEnumBody(t), this.tokens.copyExpectedToken(A.braceR), e && this.isImportsTransformEnabled ? this.tokens.appendCode(`)(${t} || (exports.${t} = ${t} = {}));`) : this.tokens.appendCode(`)(${t} || (${t} = {}));`);
	}
	processEnumBody(e) {
		let t = null;
		for (; !this.tokens.matches1(A.braceR);) {
			let { nameStringCode: n, variableName: r } = this.extractEnumKeyInfo(this.tokens.currentToken());
			this.tokens.removeInitialToken(), this.tokens.matches3(A.eq, A.string, A.comma) || this.tokens.matches3(A.eq, A.string, A.braceR) ? this.processStringLiteralEnumMember(e, n, r) : this.tokens.matches1(A.eq) ? this.processExplicitValueEnumMember(e, n, r) : this.processImplicitValueEnumMember(e, n, r, t), this.tokens.matches1(A.comma) && this.tokens.removeToken(), t = r ?? `${e}[${n}]`;
		}
	}
	extractEnumKeyInfo(e) {
		if (e.type === A.name) {
			let t = this.tokens.identifierNameForToken(e);
			return {
				nameStringCode: `"${t}"`,
				variableName: Kc(t) ? t : null
			};
		} else if (e.type === A.string) {
			let t = this.tokens.stringValueForToken(e);
			return {
				nameStringCode: this.tokens.code.slice(e.start, e.end),
				variableName: Kc(t) ? t : null
			};
		} else throw Error("Expected name or string at beginning of enum element.");
	}
	processStringLiteralEnumMember(e, t, n) {
		n == null ? (this.tokens.appendCode(`${e}[${t}]`), this.tokens.copyToken(), this.tokens.copyToken(), this.tokens.appendCode(";")) : (this.tokens.appendCode(`const ${n}`), this.tokens.copyToken(), this.tokens.copyToken(), this.tokens.appendCode(`; ${e}[${t}] = ${n};`));
	}
	processExplicitValueEnumMember(e, t, n) {
		let r = this.tokens.currentToken().rhsEndIndex;
		if (r == null) throw Error("Expected rhsEndIndex on enum assign.");
		if (n != null) {
			for (this.tokens.appendCode(`const ${n}`), this.tokens.copyToken(); this.tokens.currentIndex() < r;) this.rootTransformer.processToken();
			this.tokens.appendCode(`; ${e}[${e}[${t}] = ${n}] = ${t};`);
		} else {
			for (this.tokens.appendCode(`${e}[${e}[${t}]`), this.tokens.copyToken(); this.tokens.currentIndex() < r;) this.rootTransformer.processToken();
			this.tokens.appendCode(`] = ${t};`);
		}
	}
	processImplicitValueEnumMember(e, t, n, r) {
		let i = r == null ? "0" : `${r} + 1`;
		n != null && (this.tokens.appendCode(`const ${n} = ${i}; `), i = n), this.tokens.appendCode(`${e}[${e}[${t}] = ${i}] = ${t};`);
	}
}, Jc = class e {
	__init() {
		this.transformers = [];
	}
	__init2() {
		this.generatedVariables = [];
	}
	constructor(t, n, r, i) {
		e.prototype.__init.call(this), e.prototype.__init2.call(this), this.nameManager = t.nameManager, this.helperManager = t.helperManager;
		let { tokenProcessor: a, importProcessor: o } = t;
		this.tokens = a, this.isImportsTransformEnabled = n.includes("imports"), this.isReactHotLoaderTransformEnabled = n.includes("react-hot-loader"), this.disableESTransforms = !!i.disableESTransforms, i.disableESTransforms || (this.transformers.push(new Hc(a, this.nameManager)), this.transformers.push(new Bc(a)), this.transformers.push(new Vc(a, this.nameManager))), n.includes("jsx") && (i.jsxRuntime !== "preserve" && this.transformers.push(new bt(this, a, o, this.nameManager, i)), this.transformers.push(new Uc(this, a, o, i)));
		let s = null;
		if (n.includes("react-hot-loader")) {
			if (!i.filePath) throw Error("filePath is required when using the react-hot-loader transform.");
			s = new Wc(a, i.filePath), this.transformers.push(s);
		}
		if (n.includes("imports")) {
			if (o === null) throw Error("Expected non-null importProcessor with imports transform enabled.");
			this.transformers.push(new Nc(this, a, o, this.nameManager, this.helperManager, s, r, !!i.enableLegacyTypeScriptModuleInterop, n.includes("typescript"), n.includes("flow"), !!i.preserveDynamicImport, !!i.keepUnusedImports));
		} else this.transformers.push(new Pc(a, this.nameManager, this.helperManager, s, n.includes("typescript"), n.includes("flow"), !!i.keepUnusedImports, i));
		n.includes("flow") && this.transformers.push(new Fc(this, a, n.includes("imports"))), n.includes("typescript") && this.transformers.push(new qc(this, a, n.includes("imports"))), n.includes("jest") && this.transformers.push(new zc(this, a, this.nameManager, o));
	}
	transform() {
		this.tokens.reset(), this.processBalancedCode();
		let e = this.isImportsTransformEnabled ? "\"use strict\";" : "";
		for (let t of this.transformers) e += t.getPrefixCode();
		e += this.helperManager.emitHelpers(), e += this.generatedVariables.map((e) => ` var ${e};`).join("");
		for (let t of this.transformers) e += t.getHoistedCode();
		let t = "";
		for (let e of this.transformers) t += e.getSuffixCode();
		let n = this.tokens.finish(), { code: r } = n;
		if (r.startsWith("#!")) {
			let i = r.indexOf("\n");
			return i === -1 && (i = r.length, r += "\n"), {
				code: r.slice(0, i + 1) + e + r.slice(i + 1) + t,
				mappings: this.shiftMappings(n.mappings, e.length)
			};
		} else return {
			code: e + r + t,
			mappings: this.shiftMappings(n.mappings, e.length)
		};
	}
	processBalancedCode() {
		let e = 0, t = 0;
		for (; !this.tokens.isAtEnd();) {
			if (this.tokens.matches1(A.braceL) || this.tokens.matches1(A.dollarBraceL)) e++;
			else if (this.tokens.matches1(A.braceR)) {
				if (e === 0) return;
				e--;
			}
			if (this.tokens.matches1(A.parenL)) t++;
			else if (this.tokens.matches1(A.parenR)) {
				if (t === 0) return;
				t--;
			}
			this.processToken();
		}
	}
	processToken() {
		if (this.tokens.matches1(A._class)) {
			this.processClass();
			return;
		}
		for (let e of this.transformers) if (e.process()) return;
		this.tokens.copyToken();
	}
	processNamedClass() {
		if (!this.tokens.matches2(A._class, A.name)) throw Error("Expected identifier for exported class name.");
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.processClass(), e;
	}
	processClass() {
		let e = xc(this, this.tokens, this.nameManager, this.disableESTransforms), t = (e.headerInfo.isExpression || !e.headerInfo.className) && e.staticInitializerNames.length + e.instanceInitializerNames.length > 0, n = e.headerInfo.className;
		t && (n = this.nameManager.claimFreeName("_class"), this.generatedVariables.push(n), this.tokens.appendCode(` (${n} =`));
		let r = this.tokens.currentToken().contextId;
		if (r == null) throw Error("Expected class to have a context ID.");
		for (this.tokens.copyExpectedToken(A._class); !this.tokens.matchesContextIdAndLabel(A.braceL, r);) this.processToken();
		this.processClassBody(e, n);
		let i = e.staticInitializerNames.map((e) => `${n}.${e}()`);
		t ? this.tokens.appendCode(`, ${i.map((e) => `${e}, `).join("")}${n})`) : e.staticInitializerNames.length > 0 && this.tokens.appendCode(` ${i.map((e) => `${e};`).join(" ")}`);
	}
	processClassBody(e, t) {
		let { headerInfo: n, constructorInsertPos: r, constructorInitializerStatements: i, fields: a, instanceInitializerNames: o, rangesToRemove: s } = e, c = 0, l = 0, u = this.tokens.currentToken().contextId;
		if (u == null) throw Error("Expected non-null context ID on class.");
		this.tokens.copyExpectedToken(A.braceL), this.isReactHotLoaderTransformEnabled && this.tokens.appendCode("__reactstandin__regenerateByEval(key, code) {this[key] = eval(code);}");
		let d = i.length + o.length > 0;
		if (r === null && d) {
			let e = this.makeConstructorInitCode(i, o, t);
			if (n.hasSuperclass) {
				let t = this.nameManager.claimFreeName("args");
				this.tokens.appendCode(`constructor(...${t}) { super(...${t}); ${e}; }`);
			} else this.tokens.appendCode(`constructor() { ${e}; }`);
		}
		for (; !this.tokens.matchesContextIdAndLabel(A.braceR, u);) if (c < a.length && this.tokens.currentIndex() === a[c].start) {
			let e = !1;
			for (this.tokens.matches1(A.bracketL) ? this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this`) : this.tokens.matches1(A.string) || this.tokens.matches1(A.num) ? (this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this[`), e = !0) : this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this.`); this.tokens.currentIndex() < a[c].end;) e && this.tokens.currentIndex() === a[c].equalsIndex && this.tokens.appendCode("]"), this.processToken();
			this.tokens.appendCode("}"), c++;
		} else if (l < s.length && this.tokens.currentIndex() >= s[l].start) {
			for (this.tokens.currentIndex() < s[l].end && this.tokens.removeInitialToken(); this.tokens.currentIndex() < s[l].end;) this.tokens.removeToken();
			l++;
		} else this.tokens.currentIndex() === r ? (this.tokens.copyToken(), d && this.tokens.appendCode(`;${this.makeConstructorInitCode(i, o, t)};`), this.processToken()) : this.processToken();
		this.tokens.copyExpectedToken(A.braceR);
	}
	makeConstructorInitCode(e, t, n) {
		return [...e, ...t.map((e) => `${n}.prototype.${e}.call(this)`)].join(";");
	}
	processPossibleArrowParamEnd() {
		if (this.tokens.matches2(A.parenR, A.colon) && this.tokens.tokenAtRelativeIndex(1).isType) {
			let e = this.tokens.currentIndex() + 1;
			for (; this.tokens.tokens[e].isType;) e++;
			if (this.tokens.matches1AtIndex(e, A.arrow)) {
				for (this.tokens.removeInitialToken(); this.tokens.currentIndex() < e;) this.tokens.removeToken();
				return this.tokens.replaceTokenTrimmingLeftWhitespace(") =>"), !0;
			}
		}
		return !1;
	}
	processPossibleAsyncArrowWithTypeParams() {
		if (!this.tokens.matchesContextual(k._async) && !this.tokens.matches1(A._async)) return !1;
		let e = this.tokens.tokenAtRelativeIndex(1);
		if (e.type !== A.lessThan || !e.isType) return !1;
		let t = this.tokens.currentIndex() + 1;
		for (; this.tokens.tokens[t].isType;) t++;
		if (this.tokens.matches1AtIndex(t, A.parenL)) {
			for (this.tokens.replaceToken("async ("), this.tokens.removeInitialToken(); this.tokens.currentIndex() < t;) this.tokens.removeToken();
			return this.tokens.removeToken(), this.processBalancedCode(), this.processToken(), !0;
		}
		return !1;
	}
	processPossibleTypeRange() {
		if (this.tokens.currentToken().isType) {
			for (this.tokens.removeInitialToken(); this.tokens.currentToken().isType;) this.tokens.removeToken();
			return !0;
		}
		return !1;
	}
	shiftMappings(e, t) {
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			r !== void 0 && (e[n] = r + t);
		}
		return e;
	}
};
(/* @__PURE__ */ o(((e) => {
	e.__esModule = !0, e.LinesAndColumns = void 0;
	var t = "\n", n = "\r";
	e.LinesAndColumns = function() {
		function e(e) {
			this.string = e;
			for (var r = [0], i = 0; i < e.length;) switch (e[i]) {
				case t:
					i += t.length, r.push(i);
					break;
				case n:
					i += n.length, e[i] === t && (i += t.length), r.push(i);
					break;
				default:
					i++;
					break;
			}
			this.offsets = r;
		}
		return e.prototype.locationForIndex = function(e) {
			if (e < 0 || e > this.string.length) return null;
			for (var t = 0, n = this.offsets; n[t + 1] <= e;) t++;
			var r = e - n[t];
			return {
				line: t,
				column: r
			};
		}, e.prototype.indexForLocation = function(e) {
			var t = e.line, n = e.column;
			return t < 0 || t >= this.offsets.length || n < 0 || n > this.lengthOfLine(t) ? null : this.offsets[t] + n;
		}, e.prototype.lengthOfLine = function(e) {
			var t = this.offsets[e];
			return (e === this.offsets.length - 1 ? this.string.length : this.offsets[e + 1]) - t;
		}, e;
	}();
})))();
//#endregion
//#region node_modules/sucrase/dist/esm/util/getTSImportedNames.js
function Yc(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n = 0; n < e.tokens.length; n++) e.matches1AtIndex(n, A._import) && !e.matches3AtIndex(n, A._import, A.name, A.eq) && Xc(e, n, t);
	return t;
}
function Xc(e, t, n) {
	t++, !e.matches1AtIndex(t, A.parenL) && (e.matches1AtIndex(t, A.name) && (n.add(e.identifierNameAtIndex(t)), t++, e.matches1AtIndex(t, A.comma) && t++), e.matches1AtIndex(t, A.star) && (t += 2, n.add(e.identifierNameAtIndex(t)), t++), e.matches1AtIndex(t, A.braceL) && (t++, Zc(e, t, n)));
}
function Zc(e, t, n) {
	for (;;) {
		if (e.matches1AtIndex(t, A.braceR)) return;
		let r = mt(e, t);
		if (t = r.endIndex, r.isType || n.add(r.rightName), e.matches2AtIndex(t, A.comma, A.braceR) || e.matches1AtIndex(t, A.braceR)) return;
		if (e.matches1AtIndex(t, A.comma)) t++;
		else throw Error(`Unexpected token: ${JSON.stringify(e.tokens[t])}`);
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/index.js
function Qc(e, t) {
	wn(t);
	try {
		let n = $c(e, t), r = new Jc(n, t.transforms, !!t.enableLegacyBabel5ModuleInterop, t).transform(), i = { code: r.code };
		if (t.sourceMapOptions) {
			if (!t.filePath) throw Error("filePath must be specified when generating a source map.");
			i = {
				...i,
				sourceMap: ln(r, t.filePath, t.sourceMapOptions, e, n.tokenProcessor.tokens)
			};
		}
		return i;
	} catch (e) {
		throw t.filePath && (e.message = `Error transforming ${t.filePath}: ${e.message}`), e;
	}
}
function $c(e, t) {
	let n = t.transforms.includes("jsx"), r = t.transforms.includes("typescript"), i = t.transforms.includes("flow"), a = t.disableESTransforms === !0, o = vc(e, n, r, i), s = o.tokens, c = o.scopes, l = new vn(e, s), u = new fn(l), d = new bc(e, s, i, a, u), f = !!t.enableLegacyTypeScriptModuleInterop, p = null;
	return t.transforms.includes("imports") ? (p = new kt(l, d, f, t, t.transforms.includes("typescript"), !!t.keepUnusedImports, u), p.preprocessTokens(), pn(d, c, p.getGlobalNames()), t.transforms.includes("typescript") && !t.keepUnusedImports && p.pruneTypeOnlyImports()) : t.transforms.includes("typescript") && !t.keepUnusedImports && pn(d, c, Yc(d)), {
		tokenProcessor: d,
		scopes: c,
		nameManager: l,
		importProcessor: p,
		helperManager: u
	};
}
//#endregion
//#region src/tier1/ddmin.ts
function el(e, t) {
	let n = Math.max(1, Math.floor(e.length / t)), r = [], i = 0;
	for (let a = 0; a < t && i < e.length; a++) {
		let o = a === t - 1 ? e.length : Math.min(e.length, i + n);
		r.push(e.slice(i, o)), i = o;
	}
	return r.filter((e) => e.length > 0);
}
function tl(e, t) {
	if (e.length === 0 || !t(e)) return [];
	let n = (e, r) => {
		if (e.length <= 1) return e;
		let i = el(e, Math.min(r, e.length));
		for (let e of i) if (e.length > 0 && t(e)) return n(e, 2);
		for (let r = 0; r < i.length; r++) {
			let a = e.filter((e) => !i[r].includes(e));
			if (a.length > 0 && a.length < e.length && t(a)) return n(a, Math.max(i.length - 1, 2));
		}
		return r < e.length ? n(e, Math.min(e.length, 2 * r)) : e;
	};
	return n(e, 2);
}
function nl(e) {
	return `minimal failing set: [${e.join(", ")}]`;
}
function rl(e) {
	return e && e.length > 0 ? `ddmin-failure: ${e}` : "ddmin-failure";
}
function il(e, t, n) {
	try {
		if (e.length === 0) return {
			set: [],
			event: rl("empty module set")
		};
		let r = (e) => {
			let r = t(e);
			return r == null ? !1 : !n || al(r, n);
		};
		if (!r(e)) return {
			set: [],
			event: rl("universe not interesting")
		};
		let i = tl(e, r);
		if (i.length === 0) return {
			set: [],
			event: rl("empty result")
		};
		let a = i.map((e) => e.path);
		return {
			set: a,
			event: nl(a)
		};
	} catch (e) {
		return {
			set: [],
			event: rl((e instanceof Error ? e.message : String(e)).slice(0, 120))
		};
	}
}
function al(e, t) {
	if (/Invalid regular expression/i.test(e) && /Invalid regular expression/i.test(t)) return !0;
	let n = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(e), r = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(t);
	return n && r ? n[1] === r[1] : (e.split("\n")[0] ?? "").slice(0, 60) === (t.split("\n")[0] ?? "").slice(0, 60);
}
function ol(e, t, n, r) {
	let i = [];
	for (let a of t) {
		let t = e.find((e) => e.path === a);
		if (!t) continue;
		let o = n(t.content, r);
		!o || o.content === t.content || i.push({
			path: a,
			content: o.content,
			note: `ddmin delimiter-oracle full-text heal (${o.classKey}, ${o.edits} edit${o.edits === 1 ? "" : "s"}) on ${a}`
		});
	}
	return i;
}
//#endregion
//#region src/tier1/testgenOracle.generated.ts
var sl = [
	{
		id: "smoke-binary-number",
		family: "determinism",
		branch: "algebraic",
		paramCount: 2,
		paramTypes: ["number", "number"],
		returnType: "number",
		license: "export",
		body: "expect(typeof SYM(1, 2)).toBe('number');\nexpect(Number.isFinite(SYM(1, 2))).toBe(true);"
	},
	{
		id: "smoke-unary-string",
		family: "determinism",
		branch: "algebraic",
		paramCount: 1,
		paramTypes: ["string"],
		returnType: "string",
		license: "export",
		body: "expect(typeof SYM('x')).toBe('string');"
	},
	{
		id: "rejects-empty-string",
		family: "rejects-empty",
		branch: "contract",
		paramCount: 1,
		paramTypes: ["string"],
		returnType: "string",
		license: "empty",
		body: "expect(() => SYM('')).toThrow();"
	},
	{
		id: "roundtrip-string",
		family: "roundtrip",
		branch: "algebraic",
		paramCount: 1,
		paramTypes: ["string"],
		returnType: "string",
		license: "roundtrip",
		body: "expect(SYM('  ab  ')).toBe('ab');\nexpect(SYM('ab')).toBe('ab');"
	},
	{
		id: "model-schema-construct",
		family: "model-schema",
		branch: "state",
		paramCount: 1,
		paramTypes: ["Record<string, unknown>"],
		returnType: "ArticleModel",
		license: "model-schema",
		body: "expect(() => new SYM({})).not.toThrow();\nexpect(new SYM({})).toBeInstanceOf(SYM);"
	},
	{
		id: "uses-dep-seam",
		family: "uses-dep",
		branch: "contract",
		paramCount: 0,
		paramTypes: [],
		returnType: "unknown",
		license: "uses-dep",
		body: "expect(SYM).toBeDefined();\nexpect(typeof SYM).toBe('function');"
	}
], cl = [
	{
		id: "undefined-symbol-jest",
		classKeyPattern: "^undefined-symbol\\|jest$",
		category: "mechanical",
		route: "ir",
		hint: "undefined-symbol|jest mechanical fix (0 tok, never model): 1) harness provides jest as an alias of vi — prefer that 2) or rewrite jest. → vi. in the suite (accept iff re-parse + no other diffs) 3) do not ask the model to invent a jest shim"
	},
	{
		id: "undefined-symbol-fn",
		classKeyPattern: "^undefined-symbol\\|fn$",
		category: "mechanical",
		route: "ir",
		hint: "undefined-symbol|fn mechanical fix (0 tok, never model): 1) harness binds bare fn → vi.fn 2) or rewrite fn( → vi.fn( in the suite when safe 3) do not ask the model to invent a mock shim"
	},
	{
		id: "is-not-a-function-spyOn",
		classKeyPattern: "^is-not-a-function\\|spyOn$",
		category: "mechanical",
		route: "ir",
		hint: "is-not-a-function|spyOn mechanical fix (0 tok, never model): 1) harness binds spyOn → vi.spyOn 2) or rewrite spyOn( → vi.spyOn( in the suite when safe 3) do not ask the model to invent a spy shim"
	},
	{
		id: "undefined-symbol",
		classKeyPattern: "^undefined-symbol\\|",
		category: "mechanical",
		route: "impl",
		hint: "undefined-symbol playbook (apply in order): 1) check export/import wiring — is the symbol exported from the owning module and imported by the caller? 2) verify signature arity and name spelling against the stub 3) add null-guards only if the contract allows undefined inputs 4) implement the missing export if the stub declares it but the body was omitted"
	},
	{
		id: "is-not-a-function",
		classKeyPattern: "^is-not-a-function\\|",
		category: "semantic",
		route: "impl",
		hint: "is-not-a-function playbook (apply in order): 1) confirm the binding is a function export (not a value/object) matching the stub 2) check import { name } vs default/namespace mismatch 3) verify call arity and that the callee is not shadowed by a non-function 4) restore the function export if it was replaced by a constant"
	},
	{
		id: "empty-draw",
		classKeyPattern: "^empty-draw$",
		category: "mechanical",
		route: "ir",
		hint: "empty-draw mechanical path (0 tok, never count as attempt): 1) model returned an empty body — classify as empty-draw, not unparseable 2) route method-anchor cases to the clade template (registerUser/createArticle/…) 3) drop messaging says N empty draws — do not burn attempt budget"
	},
	{
		id: "nullread",
		classKeyPattern: "^runtime\\|nullread\\|",
		category: "semantic",
		route: "impl",
		hint: "nullread playbook (apply in order): 1) identify which receiver is null/undefined at the property access 2) add a guard or early return matching the frozen contract 3) ensure upstream builders initialize the object before use 4) do not weaken tests — make the implementation satisfy them"
	},
	{
		id: "assertion-toBe",
		classKeyPattern: "^assertion\\|toBe$",
		category: "semantic",
		route: "impl",
		hint: "assertion|toBe value-shape playbook (apply in order): 1) compare actual vs expected primitives from the failure message 2) check type coercion (string vs number), Object.is edge cases (-0, NaN) 3) align return shape with the stub contract and frozen expect().toBe 4) prefer fixing implementation; do not weaken the frozen expected value"
	},
	{
		id: "assertion-toHaveProperty",
		classKeyPattern: "^assertion\\|toHaveProperty$",
		category: "semantic",
		route: "impl",
		hint: "assertion|toHaveProperty playbook (apply in order): 1) confirm the object is non-null and the path exists on the return value 2) check nested path segments and optional value equality when asserted 3) align the returned object shape with the stub / frozen suite 4) prefer fixing implementation builders over deleting properties in tests"
	},
	{
		id: "assertion",
		classKeyPattern: "^assertion\\|",
		category: "semantic",
		route: "impl",
		hint: "assertion playbook (apply in order): 1) compare actual vs expected from the failure message 2) check operator direction, off-by-one, and type coercion 3) align return shape with the stub and frozen expect() 4) prefer fixing implementation; IR surgery only after persistent multi-pass failure"
	},
	{
		id: "regex-literal",
		classKeyPattern: "^regex-literal\\|",
		category: "mechanical",
		route: "impl",
		hint: "regex-literal playbook (apply in order): 1) locate the Invalid regular expression site (attributed file) 2) close unterminated /…/ literals and escape intentional slashes 3) prefer mechanical close-slash when the line has an odd unescaped / count 4) if the offender is the suite, route to IR-side case surgery"
	},
	{
		id: "throw-mismatch",
		classKeyPattern: "^throw-mismatch\\|",
		category: "semantic",
		route: "impl",
		hint: "throw-mismatch playbook (apply in order): 1) read whether the test expects throw vs not.toThrow 2) check impl validation branch vs case expectation (throw on the named edge) 3) match error TYPE vs message only when the frozen suite asserts them 4) check stub contract — do not swallow errors the suite requires"
	},
	{
		id: "runtime-generic",
		classKeyPattern: "^runtime\\|(?!nullread\\|).+",
		category: "semantic",
		route: "impl",
		hint: "runtime playbook (apply in order): 1) read the thrown message class first (TypeError/RangeError/custom) 2) locate the throw site from the attributed file / stack 3) satisfy the frozen contract with a guard or correct branch — do not catch-and-swallow 4) if the suite synthesizes code at runtime, route to IR-case surgery (dynamic-eval lint)"
	},
	{
		id: "undefined-symbol-fn",
		classKeyPattern: "^undefined-symbol\\|fn$",
		category: "mechanical",
		route: "ir",
		hint: "undefined-symbol|fn mechanical fix (0 tok, never model): 1) harness binds bare fn to vi.fn 2) or rewrite fn( → vi.fn( in the suite when safe 3) do not ask the model to invent a jest/fn shim"
	},
	{
		id: "is-not-a-function-spyOn",
		classKeyPattern: "^is-not-a-function\\|spyOn$",
		category: "mechanical",
		route: "ir",
		hint: "is-not-a-function|spyOn mechanical fix (0 tok, never model): 1) harness binds spyOn to vi.spyOn 2) or rewrite spyOn( → vi.spyOn( in the suite when safe 3) do not ask the model to invent a spyOn shim"
	},
	{
		id: "empty-draw",
		classKeyPattern: "^empty-draw$",
		category: "mechanical",
		route: "ir",
		hint: "empty-draw playbook (0 tok, never count as attempt): 1) model returned an empty body — route to method-anchor / clade template 2) do not spend a repair draw on nothing 3) drop messaging says N empty draws, not N attempts"
	},
	{
		id: "dynamic-eval-impl",
		classKeyPattern: "^dynamic-eval\\|",
		category: "semantic",
		route: "impl",
		hint: "dynamic-eval playbook (apply in order): 1) replace eval / new Function / dynamic new RegExp with direct logic 2) prefer literal RegExp / static parsers matching the frozen contract 3) never synthesize code at runtime in this artifact class"
	}
];
function ll(e) {
	if (!e) return null;
	for (let t of cl) if (new RegExp(t.classKeyPattern).test(e)) return t;
	return null;
}
function ul(e) {
	let t = ll(e);
	return t ? `Repair oracle [${t.id} | ${t.category}/${t.route}]: ${t.hint}` : "Repair oracle: catalog-drift (no-handler) — no enumerated strategy for this classKey; enumerate candidates bounded by the frozen contract.";
}
//#endregion
//#region src/tier1/substrateHandoff.ts
function dl(e) {
	let t = (e.action || "substrate").trim() || "substrate", n = (e.candidateSites ?? []).map((e) => e.trim()).filter(Boolean);
	return n.length ? `${t}: refused — ${n.length} candidate site${n.length === 1 ? "" : "s"}: ${n.join(", ")}` : `${t}: refused — ${(e.reason ?? "unproven").trim() || "unproven"}`;
}
function fl(e) {
	return e ? !!e.classKey || e.attempts.length > 0 || (e.refusals?.length ?? 0) > 0 || (e.rejectedCandidates?.length ?? 0) > 0 || (e.ruledOutPlaybook?.length ?? 0) > 0 || (e.constants?.length ?? 0) > 0 : !1;
}
function pl(e) {
	let t = e.candidateSites?.filter(Boolean) ?? [];
	if (e.status === "refused" && t.length) return `${e.handler}: refused — ${t.length} candidate site${t.length === 1 ? "" : "s"}: ${t.join(", ")}`;
	let n = e.reason ? ` — ${e.reason}` : "", r = e.note ? ` — ${e.note}` : "";
	return `${e.handler}: ${e.status}${n}${r}`;
}
function ml(e) {
	if (!fl(e) || !e) return "";
	let t = ["Page substrate — deterministic handoff (finish this investigation):", `classification: ${e.classKey}${e.stratum ? ` · stratum=${e.stratum}` : ""}`];
	if (e.attempts.length) {
		t.push("mechanical attempts:");
		for (let n of e.attempts) t.push(`  - ${pl(n)}`);
	}
	let n = e.refusals?.length ? e.refusals : e.attempts.filter((e) => e.status === "refused").map(pl);
	if (n.length) {
		t.push("refusals (with reason):");
		for (let e of n) t.push(`  - ${e}`);
	}
	if (e.rejectedCandidates?.length) {
		t.push("candidate edits considered-but-rejected:");
		for (let n of e.rejectedCandidates) t.push(`  - ${n}`);
	}
	if (e.ruledOutPlaybook?.length) {
		t.push("playbook steps ruled out:");
		for (let n of e.ruledOutPlaybook) t.push(`  - ${n}`);
	}
	if (e.constants?.length) {
		t.push("constants (spec literals):");
		for (let n of e.constants) t.push(`  - ${n}`);
	}
	return t.join("\n");
}
function hl(e) {
	let t = e.refusals?.length ? e.refusals : e.attempts.filter((e) => e.status === "refused").map((e) => dl({
		action: e.handler,
		reason: e.reason,
		candidateSites: e.candidateSites
	})), n = {
		classKey: e.classKey,
		stratum: e.stratum,
		attempts: e.attempts,
		refusals: t.length ? t : void 0,
		rejectedCandidates: e.rejectedCandidates,
		ruledOutPlaybook: e.ruledOutPlaybook,
		constants: e.constants?.length ? e.constants : void 0
	};
	return fl(n) ? n : null;
}
//#endregion
//#region src/tier1/superbuffer.ts
var gl = 1200, _l = {
	fill: [
		"substrate",
		"spec",
		"contract",
		"corpus",
		"siblings"
	],
	build: [
		"spec",
		"contract",
		"constants",
		"frozen",
		"concept",
		"corpus"
	],
	repair: [
		"substrate",
		"finding-evidence",
		"exhibit",
		"trace",
		"constants",
		"contract",
		"frozen",
		"lessons",
		"concept"
	]
}, vl = 24;
function yl(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.matchAll(/"([^"\n]{1,80})"/g)) {
		let e = n[1].trim();
		e && t.add(e);
	}
	for (let n of e.matchAll(/'([^'\n]{1,80})'/g)) {
		let e = n[1].trim();
		e && t.add(e);
	}
	for (let n of e.matchAll(/`([^`\n]{1,80})`/g)) {
		let e = n[1].trim();
		e && t.add(e);
	}
	for (let n of e.matchAll(/\b[A-Z][A-Z0-9_]{1,}\b/g)) {
		let e = n[0];
		/^[A-Z]\d+$/.test(e) || t.add(e);
	}
	for (let n of e.matchAll(/\b(?:status(?:es)?|code|limit|max(?:imum)?|min(?:imum)?|size|width|height|depth|timeout|retries?|port|capacity|threshold|ttl|len(?:gth)?|dim(?:ension)?s?)\s*[:=]?\s*(-?\d+(?:\.\d+)?)\b/gi)) t.add(n[1]);
	for (let n of e.matchAll(/\b(\d{2,})\s*[x×]\s*(\d{2,})\b/gi)) t.add(`${n[1]}x${n[2]}`);
	return [...t].filter((e) => e.length > 0).sort((e, t) => e.localeCompare(t)).slice(0, vl);
}
function bl(e, t) {
	let n = (e) => new Set(e.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean)), r = n(e), i = n(t);
	if (!r.size || !i.size) return 0;
	let a = 0;
	for (let e of r) i.has(e) && a++;
	return a / (r.size + i.size - a);
}
function xl(e, t, n) {
	if (!e) return n ? bl(n, t.family) * .3 : 0;
	let r = e.params.length === t.paramCount ? 1 : 1 - Math.min(1, Math.abs(e.params.length - t.paramCount) / 3), i = 0, a = Math.min(e.params.length, t.paramTypes.length);
	if (a > 0) {
		let n = 0;
		for (let r = 0; r < a; r++) {
			let i = e.params[r].toLowerCase().replace(/\s+/g, ""), a = t.paramTypes[r].toLowerCase().replace(/\s+/g, "");
			(i === a || i.includes(a) || a.includes(i)) && n++;
		}
		i = n / Math.max(e.params.length, t.paramTypes.length);
	} else e.params.length === 0 && t.paramCount === 0 && (i = 1);
	let o = e.returnType.toLowerCase().replace(/\s+/g, ""), s = t.returnType.toLowerCase().replace(/\s+/g, ""), c = o === s || o.includes(s) || s.includes(o) ? 1 : 0, l = Math.max(bl(e.name, t.family), bl(e.name, t.id), n ? bl(n, t.family) : 0);
	return .35 * r + .3 * i + .15 * c + .2 * l;
}
function Sl(e) {
	return Math.ceil(e.length / 4);
}
function Cl(e) {
	let t = e.trimEnd();
	return {
		chars: t.length,
		text: t,
		approxTokens: Sl(t)
	};
}
function wl(e, t) {
	let n = [
		`Feature ${e.id}: ${e.name}`,
		`Description: ${e.description}`,
		`Edge cases: ${e.edgeCases.join(" | ") || "(none)"}`,
		`Exports: ${e.exports.map((e) => `${e.symbol} from ${e.file}`).join("; ") || "(none)"}`,
		`Files: ${e.files.join(", ")}`,
		`Deps: ${e.deps.join(", ") || "(none)"}`,
		`Test file: ${e.testFile}`
	];
	return t?.title && n.unshift(`Product: ${t.title}`), t?.prompt && n.push(`Prompt span: ${t.prompt.slice(0, 400)}`), n.join("\n");
}
function Tl(e) {
	let t = e.trim();
	return t = t.replace(/```[\s\S]*?```/g, "[code omitted — concept is prose context only]"), t = t.replace(/^export\s+.+$/gm, "[export omitted]"), t.slice(0, 1600);
}
function El(e, t) {
	return `concept draw: ${e} (${t} chars, context only)`;
}
function Dl(e) {
	let t = e.stage ?? "fill", n = _l[t], r = wl(e.feature, e.spec), i = (e.parts?.cases ?? []).map((e) => ({
		name: e.name,
		body: e.body.slice(0, 240)
	})), a = [], o = [], s = /* @__PURE__ */ new Set(), c = (e, t) => {
		s.has(e) || (s.add(e), a.push(t));
	};
	for (let t of e.stubs) {
		o.push(`--- ${t.path} ---\n${t.content.slice(0, 400)}`);
		for (let e of t.content.matchAll(/export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*:\s*([^{;]+)/g)) c(e[1], `${e[1]}(${e[2]}): ${e[3].trim()}`);
		for (let e of t.content.matchAll(/export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/g)) c(e[1], `${e[1]}(${e[2]})`);
		for (let e of t.content.matchAll(/export\s+const\s+([A-Za-z_$][\w$]*)\s*(?::\s*[^=]+)?=\s*(?:async\s*)?\(([^)]*)\)\s*(?::\s*[^=]+)?=>/g)) c(e[1], `${e[1]}(${e[2]}) =>`);
		for (let e of t.content.matchAll(/export\s+class\s+([A-Za-z_$][\w$]*)/g)) {
			let n = e[1];
			c(n, `class ${n}`);
			let r = t.content.indexOf("{", e.index);
			if (r < 0) continue;
			let i = 0, a = t.content.length;
			for (let e = r; e < t.content.length; e++) if (t.content[e] === "{") i++;
			else if (t.content[e] === "}" && (i--, i === 0)) {
				a = e;
				break;
			}
			let o = t.content.slice(r + 1, a);
			for (let e of o.matchAll(/^\s*(?:public\s+|private\s+|protected\s+|static\s+)*(?:async\s+)?([A-Za-z_$][\w$]*)\s*\(([^)]*)\)(?:\s*:\s*([^{\n]+))?\s*\{/gm)) {
				let t = e[1];
				[
					"if",
					"for",
					"while",
					"switch",
					"catch",
					"return"
				].includes(t) || c(`${n}.${t}`, `${n}.${t}(${e[2]})${e[3] ? `: ${e[3].trim()}` : ""}`);
			}
		}
		for (let e of t.content.matchAll(/export\s+interface\s+([A-Za-z_$][\w$]*)/g)) c(`interface ${e[1]}`, `interface ${e[1]}`);
		for (let e of t.content.matchAll(/export\s+type\s+([A-Za-z_$][\w$]*)\s*=\s*([^;]+);/g)) c(`type ${e[1]}`, `type ${e[1]} = ${e[2].trim()}`);
		for (let e of t.content.matchAll(/export\s+const\s+([A-Za-z_$][\w$]*)\s*:\s*([^=]+)=/g)) c(e[1], `${e[1]}: ${e[2].trim()}`);
	}
	let l = e.signature?.name ?? e.feature.exports[0]?.symbol ?? e.target, u = sl.map((t) => ({
		id: t.id,
		family: t.family,
		body: t.body.replace(/SYM/g, l).slice(0, 200),
		score: xl(e.signature, t, l)
	})).filter((e) => e.score > .15).sort((e, t) => t.score - e.score).slice(0, 6), d = e.target.split("|")[0] ?? e.target, f = e.lessons.filter((t) => {
		let n = t.classKey.split("|")[0] ?? "";
		return n === d || t.classKey.startsWith(d) || d.startsWith(n) || bl(t.classKey, e.target) > .2;
	}).slice(0, 8), p = [];
	for (let [t, n] of e.siblingParts) if (t !== e.feature.id) for (let r of n.cases) {
		let n = Math.max(bl(r.name, e.target), bl(r.clade?.family ?? "", e.target), r.clade?.branch === "freeform" ? .1 : .05);
		n < .12 || p.push({
			featureId: t,
			name: r.name,
			body: r.body.slice(0, 200),
			score: n
		});
	}
	p.sort((e, t) => t.score - e.score);
	let m = p.slice(0, 6), h = (e.siblingImpls ?? []).filter((t) => !e.feature.files.includes(t.path)).map((t) => ({
		path: t.path,
		body: t.content.slice(0, 280),
		score: Math.max(bl(t.path, e.target), bl(t.path, l), bl(t.content.slice(0, 120), l))
	})).filter((t) => t.score > .05 || (e.siblingImpls?.length ?? 0) <= 4).sort((e, t) => t.score - e.score).slice(0, 4), g = [
		"Page contract — stubs + signatures:",
		a.length ? a.slice(0, 12).map((e) => `- ${e}`).join("\n") : "(no signatures extracted)",
		o.slice(0, 4).join("\n")
	].join("\n"), _ = ["Page frozen — own cases:", ...i.map((e) => `"${e.name}":\n${e.body}`)].join("\n"), v = [
		"Page corpus — templates + lessons:",
		...u.map((e) => `Clade template ${e.id} (${e.family}, score=${e.score.toFixed(2)}):\n${e.body}`),
		...f.map((e) => `Lesson [${e.classKey}]: ${e.idiom} → ${e.resolution}`)
	].join("\n"), y = ["Page lessons:", ...f.map((e) => `Lesson [${e.classKey}]: ${e.idiom} → ${e.resolution}`)].join("\n"), b = [
		"Page siblings:",
		...m.map((e) => `Sibling ${e.featureId} "${e.name}":\n${e.body}`),
		...h.map((e) => `Sibling impl ${e.path}:\n${e.body}`)
	].join("\n"), x = (e.conceptText ?? "").trim(), S = x ? `Page concept — ideation (CONTEXT ONLY, never extract code):\n${Tl(x)}` : "", C = (e.findingEvidence ?? "").trim() ? `Page finding-evidence:\n${(e.findingEvidence ?? "").trim().slice(0, 600)}` : "", w = yl(r), T = w.length ? ["Page constants — spec literals (intent oracle):", ...w.map((e) => `- ${e}`)].join("\n") : "", E = {
		substrate: fl(e.substrateHandoff) ? ml(e.substrateHandoff) : "",
		spec: `Page spec — encoded feature text:\n${r}`,
		contract: g,
		constants: T,
		frozen: _,
		corpus: v,
		siblings: b,
		concept: S,
		"finding-evidence": C,
		exhibit: (e.exhibitText ?? "").trim(),
		trace: (e.traceText ?? "").trim(),
		lessons: y
	}, ee = [
		"Superbuffer — verified correctness algorithms for similar structures.",
		`Stage: ${t}. Enumerate / apply the analogous strategy to THIS node.`,
		""
	].join("\n"), te = Sl(ee), ne = [ee.trimEnd()], re = {}, D = [], O = [], k = [], A = [], ie = [], ae = 0, oe = (e) => {
		let t = Sl(e);
		if (te + t > 1200) {
			let t = Math.max(0, (gl - te) * 4 - 8);
			if (t < 40) return !1;
			let n = e.slice(0, t) + "\n…";
			return ne.push(n), te += Sl(n), !0;
		}
		return ne.push(e), te += t, !0;
	};
	for (let e of n) {
		let t = E[e];
		!t || !t.trim() || oe(t) && (re[e] = Cl(t.slice(0, Math.min(t.length, gl * 4))), e === "contract" && (ae = Math.min(a.length, 12)), e === "frozen" && k.push(...i), e === "corpus" && (D.push(...u), O.push(...f)), e === "lessons" && O.push(...f), e === "siblings" && (A.push(...m), ie.push(...h.map((e) => ({
			path: e.path,
			body: e.body
		})))));
	}
	let se = ne.join("\n"), j = [...new Set(D.map((e) => e.family))], ce = [...new Set(O.map((e) => (e.classKey.split("|")[0] ?? e.classKey).slice(0, 48)))], M = Object.entries(re).map(([e, t]) => `${e}:${t.chars}`).join(", "), N = D.length ? `${D.length} templates [${j.join(", ")}]` : `${D.length} templates`, P = O.length ? `${O.length} lessons [${ce.join(", ")}]` : `${O.length} lessons`, F = ie.length ? `, ${ie.length} impls` : "", le = `superbuffer: assembled (${ae} stubs, ${k.length} frozen, ${N}, ${P}, ${A.length} siblings${F}; pages [${M || "none"}]) stage=${t} for "${e.target}"`;
	return {
		templates: D,
		lessons: O,
		siblingCases: A,
		siblingImpls: ie,
		frozenCases: k,
		stubSignatures: a,
		packedStubCount: ae,
		approxTokens: te,
		promptBlock: se,
		logLine: le,
		pages: re,
		stage: t,
		specText: r
	};
}
function Ol(e) {
	return e.promptBlock;
}
function kl(e) {
	return e.cladeFamily && e.cladeFamily !== "freeform" ? `family:${e.cladeFamily}` : e.classKey ? `class:${e.classKey.split("|").slice(0, 2).join("|")}` : e.caseName ? `case:${e.caseName.toLowerCase().replace(/\s+/g, "-")}` : "freeform:unknown";
}
function Al(e) {
	return e >= 3;
}
function jl(e) {
	let t = {
		family: e.patternKey.replace(/^(family|class|case):/, "").slice(0, 48) || "freeform-promoted",
		patternKey: e.patternKey,
		wins: e.wins,
		draft: {
			stubSketch: (e.stubSketch ?? "export function SYM(...args: unknown[]): unknown { throw new Error(\"stub\"); }").slice(0, 400),
			caseBody: (e.caseBody ?? "expect(SYM()).toBeDefined();").slice(0, 400)
		},
		featureId: e.featureId,
		ts: (/* @__PURE__ */ new Date()).toISOString()
	};
	return e.source && (t.source = e.source), e.runIds && (t.runIds = e.runIds), t;
}
function Ml(e) {
	return e.source === "in-run-win" ? `clade-candidate: "${e.family}" (won ${e.wins} times this run)` : `clade-candidate: "${e.family}" (failed ${e.wins} consecutive runs)`;
}
var Nl = [
	{
		family: "response-shape",
		re: /Status|ErrorBody|error\s*bod/i
	},
	{
		family: "format-string",
		re: /LogFormat|json\s*log|structured\s*json\s*log/i
	},
	{
		family: "pagination",
		re: /Page|Offset|LinkHeader|\bLink\b/i
	}
];
function Pl(e) {
	if (!e) return null;
	for (let { family: t, re: n } of Nl) if (n.test(e)) return t;
	return null;
}
//#endregion
//#region src/tier1/clades.ts
var Fl = {
	roundtrip: "algebraic",
	idempotency: "algebraic",
	determinism: "algebraic",
	involution: "algebraic",
	commutativity: "algebraic",
	"throws-on-invalid": "contract",
	"rejects-empty": "contract",
	"null-safety": "contract",
	"uses-dep": "contract",
	"method-anchor": "contract",
	"response-shape": "contract",
	"crud-lifecycle": "state",
	expiry: "state",
	"collision-uniqueness": "state",
	ordering: "state",
	"model-schema": "state",
	pagination: "state",
	"empty-input": "representation",
	"boundary-values": "representation",
	unicode: "representation",
	"format-string": "representation"
}, Il = "model-schema", Ll = "uses-dep", Rl = "method-anchor", zl = "response-shape", Bl = "format-string", Vl = "pagination", Hl = /^[A-Z][A-Za-z0-9_]*Model$/, Ul = /^(register|create|check|update|delete|get|set|find|list|add|remove|validate|authenticate|authorize)[A-Z][A-Za-z0-9_]*$/;
function Wl(e) {
	return Hl.test(e);
}
function Gl(e) {
	return Ul.test(e);
}
function Kl(e, t) {
	let n = e || "fn", r = (t ?? "").toLowerCase();
	return /string|slug|id|token/.test(r) ? `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();\nexpect(typeof __got).toBe('string');` : /number|count|limit/.test(r) ? `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();\nexpect(typeof __got).toBe('number');` : /bool|ok|valid/.test(r) ? `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();\nexpect(typeof __got).toBe('boolean');` : /object|record|article|user|session/.test(r) ? `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();\nexpect(typeof __got).toBe('object');` : `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();`;
}
function ql(e) {
	return e.cladeFamily ? e.cladeFamily : Wl(e.name) || e.symbol != null && Wl(e.symbol) ? Il : e.kind === "integration" || e.source === "dep" || /^uses\s+/i.test(e.name) ? Ll : Gl(e.name) || e.symbol != null && Gl(e.symbol) ? Rl : (Pl(e.name) ?? (e.symbol == null ? null : Pl(e.symbol))) || null;
}
function Jl(e, t) {
	return {
		branch: e.branch,
		family: e.family,
		bindings: { symbol: t }
	};
}
function Yl(e, t) {
	let n = e.body, r = `${e.name} ${e.kind}`.toLowerCase(), i = t ? { symbol: t } : {};
	return Wl(e.name) || e.clade?.family === "model-schema" ? {
		branch: "state",
		family: Il,
		bindings: i
	} : e.kind === "integration" || /^uses\s+/i.test(e.name) || e.clade?.family === "uses-dep" ? {
		branch: "contract",
		family: Ll,
		bindings: i
	} : Gl(e.name) || e.clade?.family === "method-anchor" ? {
		branch: "contract",
		family: Rl,
		bindings: i
	} : /decode\s*\(\s*encode|encode\s*\(\s*decode|SYM\s*\(\s*SYM/.test(n) || /round.?trip/.test(r) ? {
		branch: "algebraic",
		family: "roundtrip",
		bindings: i
	} : /\.toThrow\s*\(/.test(n) && /invalid|reject|throw/.test(r) ? {
		branch: "contract",
		family: "throws-on-invalid",
		bindings: i
	} : /\.toThrow\s*\(/.test(n) && /empty|''|""/.test(n + r) ? {
		branch: "contract",
		family: "rejects-empty",
		bindings: i
	} : /null|undefined/.test(r) && /\.toThrow|\.toBeNull|\.toBeUndefined/.test(n) ? {
		branch: "contract",
		family: "null-safety",
		bindings: i
	} : /expir|ttl|clock/.test(r) ? {
		branch: "state",
		family: "expiry",
		bindings: i
	} : /unique|collision|duplicate/.test(r) ? {
		branch: "state",
		family: "collision-uniqueness",
		bindings: i
	} : /order|sort|lexicograph/.test(r) ? {
		branch: "state",
		family: "ordering",
		bindings: i
	} : /empty/.test(r) ? {
		branch: "representation",
		family: "empty-input",
		bindings: i
	} : /boundary|zero|negative|max/.test(r) ? {
		branch: "representation",
		family: "boundary-values",
		bindings: i
	} : /unicode|emoji|utf/.test(r) ? {
		branch: "representation",
		family: "unicode",
		bindings: i
	} : Fl[e.clade?.family ?? ""] ? e.clade : {
		branch: "freeform",
		family: "freeform",
		bindings: i
	};
}
function Xl(e) {
	let t = e.clade ?? Yl(e), n = t.bindings.symbol || "fn";
	switch (t.family) {
		case "rejects-empty": return `expect(() => ${n}('')).toThrow();`;
		case "roundtrip": return `expect(${n}(${n}('abc'))).toBe(${n}('abc'));`;
		case "determinism": return `expect(${n}(1, 2)).toBe(${n}(1, 2));`;
		case "throws-on-invalid": return `expect(() => ${n}(null as unknown as string)).toThrow();`;
		case "empty-input": return `expect(() => ${n}('')).toThrow();`;
		case Il: return `expect(() => new ${n}({})).not.toThrow();\nexpect(new ${n}({})).toBeInstanceOf(${n});`;
		case Ll: return `expect(${n}).toBeDefined();\nexpect(typeof ${n}).toBe('function');`;
		case Rl: return Kl(n);
		default: return null;
	}
}
function Zl(e) {
	let t = 0, n = 0;
	for (let r of e) (r.clade ?? Yl(r)).branch === "freeform" ? n++ : t++;
	return {
		schemad: t,
		freeform: n
	};
}
var Ql = "model-schema:*Model", $l = /case "([^"]+)"\s+(?:dropped|unfilled)/;
function eu(e) {
	if (!e?.length) return [];
	let t = [];
	for (let n of e) {
		let e = $l.exec(n);
		e && t.push(e[1]);
	}
	return t;
}
function tu(e) {
	return Wl(e) ? Ql : /^uses\s+/i.test(e) ? Ll : Gl(e) ? Rl : e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "freeform";
}
function nu(e, t) {
	return !e || !t ? !1 : e === t || bl(e, t) >= .5;
}
function ru(e) {
	let t = /* @__PURE__ */ new Map(), n = [];
	for (let r of e) if (r.projectId) {
		let e = t.get(r.projectId) ?? [];
		e.push(r), t.set(r.projectId, e);
	} else n.push(r);
	let r = [];
	for (let e of n) {
		let t = r.find((t) => nu(t[0].prompt, e.prompt));
		t ? t.push(e) : r.push([e]);
	}
	let i = [...t.values(), ...r];
	for (let e of i) e.sort((e, t) => (e.ts || "").localeCompare(t.ts || ""));
	return i;
}
function iu(e, t = {}) {
	let n = t.minConsecutive ?? 3, r = [];
	for (let t of ru(e)) {
		if (t.length < n) continue;
		let e = t.map((e) => {
			let t = eu(e.problems), n = /* @__PURE__ */ new Map();
			for (let e of t) n.has(tu(e)) || n.set(tu(e), e);
			return n;
		}), i = /* @__PURE__ */ new Set();
		for (let t of e) for (let e of t.keys()) i.add(e);
		for (let a of i) {
			let i = 0, o = a, s = [];
			for (let n = e.length - 1; n >= 0; n--) {
				let r = e[n].get(a);
				if (!r) break;
				i === 0 && (o = r), i++, s.unshift(t[n].id);
			}
			if (i < n) continue;
			let c = a === Ql;
			r.push(jl({
				patternKey: `family:${a}`,
				featureId: t[t.length - 1].id,
				wins: i,
				source: "cross-run-failure",
				runIds: s,
				stubSketch: c ? `export class ${o} { constructor(_fields: Record<string, unknown>) { throw new Error('stub'); } }` : void 0,
				caseBody: c ? `expect(() => new ${o}({} as never)).not.toThrow();` : void 0
			}));
		}
	}
	return r;
}
//#endregion
//#region src/tier1/planSuite.ts
var au = [
	"determinism",
	"rejects-empty",
	"roundtrip",
	"model-schema",
	"uses-dep"
];
function ou(e) {
	let t = e.toLowerCase();
	if (/round.?trip/.test(t)) return "roundtrip";
	if (/rejects?-?empty|empty\s*input|\bempty\b/.test(t) && !/boundary/.test(t)) return "rejects-empty";
	if (/determin|idempot|same\s*input|repeatable/.test(t)) return "determinism";
	if (Wl(e.trim())) return "model-schema";
}
function su(e, t) {
	let n = t.replace(/[$]/g, "\\$&");
	for (let t of e.stubs) {
		let e = RegExp(`export\\s+(?:async\\s+)?function\\s+(${n})\\s*\\(([^)]*)\\)\\s*:\\s*([^{;]+)`).exec(t.content);
		if (e) {
			let t = e[2].split(",").map((e) => e.trim()).filter(Boolean).map((e) => {
				let [t, n] = e.split(":").map((e) => e.trim());
				return {
					name: t || "arg",
					type: (n || "unknown").replace(/\s+/g, " ")
				};
			});
			return {
				name: e[1],
				params: t,
				returnType: e[3].trim()
			};
		}
		let r = RegExp(`export\\s+class\\s+(${n})\\b([^]*?)(?:\\n\\}|$)`).exec(t.content);
		if (r) {
			let e = r[2] ?? "", t = /constructor\s*\(([^)]*)\)/.exec(e), n = (t ? t[1] : "").split(",").map((e) => e.trim()).filter(Boolean).map((e) => {
				let [t, n] = e.split(":").map((e) => e.trim());
				return {
					name: t || "arg",
					type: (n || "unknown").replace(/\s+/g, " ")
				};
			});
			return {
				name: r[1],
				params: n,
				returnType: r[1]
			};
		}
	}
	return null;
}
function cu(e) {
	let t = /* @__PURE__ */ new Set(), n = /export\s+(?:async\s+)?(?:function|class|const|let|interface|type)\s+([A-Za-z_$][\w$]*)/g;
	for (let r of e.stubs) for (let e of r.content.matchAll(n)) t.add(e[1]);
	for (let n of e.exports) t.add(n.symbol);
	return [...t];
}
function lu(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (e, t) => {
		let r = e.replace(/\.(ts|js)$/, "");
		n.has(r) || n.set(r, /* @__PURE__ */ new Set()), n.get(r).add(t);
	};
	for (let e of t.exports) r(e.file, e.symbol);
	for (let n of t.deps) {
		let t = e.features.find((e) => e.id === n);
		if (t) for (let e of t.exports) r(e.file, e.symbol);
	}
	return [...n.entries()].map(([e, t]) => ({
		from: e,
		symbols: [...t]
	}));
}
function uu(e, t) {
	let n = [];
	for (let e of t.exports) {
		let r = Wl(e.symbol) ? Il : void 0;
		n.push({
			name: e.symbol,
			kind: "behavior",
			license: e.symbol,
			source: "export",
			symbol: e.symbol,
			signature: su(t, e.symbol),
			cladeFamily: r
		});
	}
	let r = t.exports[0], i = r ? su(t, r.symbol) : null;
	for (let e of t.edgeCases) {
		let t = e.trim();
		if (!t) continue;
		let a = ou(t) ?? ql({
			name: t,
			kind: "edge",
			source: "edge",
			symbol: r?.symbol
		}) ?? void 0;
		n.push({
			name: t,
			kind: "edge",
			license: t,
			source: "edge",
			symbol: r?.symbol,
			signature: i,
			cladeFamily: a
		});
	}
	for (let r of t.deps) {
		let t = e.features.find((e) => e.id === r);
		t && n.push({
			name: `uses ${t.name}`,
			kind: "integration",
			license: t.id,
			source: "dep",
			symbol: t.exports[0]?.symbol,
			cladeFamily: Ll
		});
	}
	return {
		imports: lu(e, t),
		cases: n
	};
}
function du(e, t) {
	let n = cu(t);
	if (!n.length) return {
		plan: e,
		injected: null
	};
	let r = new Set(e.cases.map((e) => e.name));
	if (n.some((e) => r.has(e))) return {
		plan: e,
		injected: null
	};
	let i = n[0], a = {
		name: i,
		kind: "behavior",
		license: i,
		source: "export",
		symbol: i,
		signature: su(t, i),
		cladeFamily: Wl(i) ? Il : void 0
	};
	return {
		plan: {
			imports: e.imports,
			cases: [a, ...e.cases]
		},
		injected: a
	};
}
function fu(e, t) {
	let n = /* @__PURE__ */ new Set(/* @__PURE__ */ "expect.describe.it.test.beforeEach.afterEach.async.await.return.throw.new.typeof.instanceof.if.else.for.while.const.let.var.function.true.false.null.undefined.String.Number.Boolean.Array.Object.Error.Math.JSON.Promise.Date.toBe.toEqual.toThrow.toMatch.toContain.toBeTruthy.toBeFalsy.toBeNull.toBeUndefined.toBeDefined.toBeCloseTo.toHaveLength.toBeInstanceOf.toStrictEqual.not.resolves.rejects".split(".")), r = [], i = /(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(/g, a, o = /* @__PURE__ */ new Set();
	for (; a = i.exec(e);) {
		let e = a[1];
		n.has(e) || o.has(e) || (o.add(e), t.has(e) || r.push(`undeclared symbol "${e}" — not in wiring contract`));
	}
	return r;
}
function pu(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let t of e.imports) for (let e of t.symbols) n.add(e);
	for (let e of t.exports) n.add(e.symbol);
	for (let e of t.stubs) for (let t of e.content.matchAll(/export\s+(?:async\s+)?(?:function|class|const)\s+([A-Za-z_$][\w$]*)/g)) n.add(t[1]);
	return n;
}
//#endregion
//#region src/core/providerWatch.ts
function mu(e) {
	if (!e.length) return 0;
	let t = [...e].sort((e, t) => e - t), n = Math.floor(t.length / 2);
	return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
function hu(e, t, n) {
	return ((Number(t) || 0) + (Number(e) || 0)) / Math.max(.001, (Number(n) || 0) / 1e3);
}
function gu(e) {
	let t = Math.max(0, Math.round(e / 1e3));
	if (t < 60) return `${t}s`;
	let n = Math.floor(t / 60), r = t % 60;
	return r ? `${n}m ${r}s` : `${n}m`;
}
function _u() {
	return {
		samples: [],
		baseline: null,
		degraded: !1
	};
}
function vu(e, t) {
	if (!Number.isFinite(t) || t < 0) return null;
	if (e.samples.push(t), e.samples.length > 32 && e.samples.shift(), e.baseline == null) return e.samples.length < 5 ? null : (e.baseline = mu(e.samples.slice(0, 5)), e.baseline <= 0 && (e.baseline = t || 1), null);
	let n = e.samples.slice(-3);
	if (n.length < 3) return null;
	let r = mu(n), i = e.baseline;
	return !e.degraded && r < i * .25 ? (e.degraded = !0, `provider degraded: ${Math.round(r)} tok/s vs ${Math.round(i)} baseline — check host (GPU fallback?)`) : e.degraded && r >= i * .6 ? (e.degraded = !1, `provider recovered: ${Math.round(r)} tok/s (baseline ${Math.round(i)})`) : null;
}
function yu(e) {
	return {
		estimate: e?.estimate && e.estimate > 0 ? e.estimate : 0,
		multiplier: e?.multiplier && e.multiplier > 0 ? e.multiplier : 3,
		forcedEstimate: e?.estimate && e.estimate > 0 ? e.estimate : null,
		paused: !1,
		calls: 0,
		tokens: 0
	};
}
function bu(e, t, n = 40) {
	if (e.calls += 1, e.tokens += Math.max(0, t), e.forcedEstimate != null) e.estimate = e.forcedEstimate;
	else if (e.estimate <= 0 && e.calls >= 5) {
		let t = e.tokens / e.calls;
		e.estimate = Math.max(e.tokens, t * n);
	} else if (e.estimate > 0 && e.forcedEstimate == null) {
		let t = e.tokens * 1.15;
		t < e.estimate * e.multiplier * .5 && (e.estimate = Math.max(e.estimate, t));
	}
	if (e.estimate <= 0) return {
		pause: !1,
		message: null
	};
	let r = e.estimate * e.multiplier;
	return !e.paused && e.tokens > r ? (e.paused = !0, {
		pause: !0,
		message: "run paused: runaway token burn — Resume / Cancel"
	}) : {
		pause: e.paused,
		message: null
	};
}
function xu(e, t) {
	let n = gu(t);
	return e === "busy" ? `still generating (probed host: busy, ${n})` : e === "unreachable" ? `provider unreachable (${n}) — waiting` : `provider desync: host idle with call in-flight (${n}) — reissuing`;
}
function Su(e, t) {
	return `provider connection lost — retry ${e}/${t}`;
}
function Cu(e) {
	return `provider recovered after ${gu(e)}`;
}
var wu = 45e3, Tu = 9e4;
function Eu(e) {
	return e === "encode" ? Tu : wu;
}
function Du(e, t) {
	let n = Eu(e);
	return t == null || !Number.isFinite(t) || t <= 0 ? n : Math.max(n, 3 * t);
}
function Ou(e, t, n, r) {
	let i = Math.max(1, Math.round(Math.max(0, n) / 1e3));
	return `hang: ${e}:${(t || e).replace(/\s+/g, " ").trim().slice(0, 64)} stalled ${i}s (resolved: ${r})`;
}
//#endregion
//#region src/tier1/reportEvidence.ts
var ku = [
	{
		classKey: "assertion",
		strategy: "reset",
		findingsShare: .4,
		resolutionRate: .5
	},
	{
		classKey: "throw-mismatch",
		strategy: "oracle-hint",
		findingsShare: .25,
		resolutionRate: .6
	},
	{
		classKey: "mock-API",
		strategy: "mechanical",
		findingsShare: .15,
		resolutionRate: 0
	},
	{
		classKey: "transpile",
		strategy: "oracle-hint",
		findingsShare: .08,
		resolutionRate: .55
	},
	{
		classKey: "surgery",
		strategy: "surgery",
		findingsShare: .12,
		resolutionRate: .7
	}
];
function Au(e) {
	return `seam-dump: ${e.leftPath} ⨝ ${e.rightPath} · «${e.snippet}»`;
}
function ju(e, t) {
	let n = [...e, t].map((e) => `${e.path}\0${e.content}`).join("\n"), r = 2166136261;
	for (let e = 0; e < n.length; e++) r ^= n.charCodeAt(e), r = Math.imul(r, 16777619);
	return (r >>> 0).toString(16).padStart(8, "0");
}
function Mu(e) {
	let t = (e.split("\n")[0] ?? "").trim();
	return !(/^crash while loading /.test(t) || /^crash while executing /.test(t) || /\bat\s+.+:\d+/.test(e) && /Invalid regular expression|is not defined|TypeError|ReferenceError/i.test(e));
}
function Nu(e) {
	let t = e.crashMessage.replace(/\s+/g, " ").trim().slice(0, 240), n = [e.miss, `crash: ${t}`];
	return e.suppressSeams || !Mu(e.crashMessage) ? n : e.seamRefHash ? (n.push(`seam-dump: (see program ${e.seamRefHash})`), n) : (e.programHash && n.push(`seam-dump-program: ${e.programHash}`), n.push(...e.seams.map(Au)), n);
}
function Pu(e, t) {
	let n = (e.split("\n")[0] ?? "unparseable").trim().slice(0, 120), r = /\((\d+):(\d+)\)/.exec(e), i;
	if (r) {
		let e = t.split("\n"), n = Math.max(0, parseInt(r[1], 10) - 1), a = Math.max(0, parseInt(r[2], 10) - 1), o = e[n] ?? t, s = Math.max(0, a - 40);
		i = o.slice(s, s + 80);
	} else i = t.replace(/\s+/g, " ").trim().slice(0, 80);
	return i ||= "(empty)", {
		firstLine: n,
		snippet: i
	};
}
function Fu(e, t) {
	let { firstLine: n, snippet: r } = Pu(e, t);
	return `dropped — unparseable: ${n} at "${r}"`;
}
function Iu(e) {
	return JSON.stringify({
		title: e.title,
		features: e.features.map((e) => ({
			id: e.id,
			name: e.name,
			description: e.description,
			deps: [...e.deps],
			edgeCases: [...e.edgeCases],
			exports: e.exports.map((e) => ({
				file: e.file,
				symbol: e.symbol
			})),
			files: [...e.files],
			testFile: e.testFile
		}))
	});
}
async function Lu(e) {
	let t = globalThis.crypto?.subtle;
	if (!t) throw Error("crypto.subtle required for SET 34c spec hash");
	let n = await t.digest("SHA-256", new TextEncoder().encode(e));
	return [...new Uint8Array(n)].map((e) => e.toString(16).padStart(2, "0")).join("").slice(0, 8);
}
function Ru(e, t) {
	return `spec: ${e} of encode output — ${t ? `matches run ${t}` : "NEW carve"}`;
}
function zu(e, t) {
	return t?.length ? t.find((t) => t.hash === e)?.runId ?? null : null;
}
function Bu(e, t) {
	let n = (e, t) => t === 0 ? 0 : Math.round(100 * e / t), r = e, i = t;
	return `buffer had templates: ${r.cases} cases, ${r.filled} filled (${n(r.filled, r.cases)}%) · no templates: ${i.cases} cases, ${i.filled} filled (${n(i.filled, i.cases)}%)`;
}
function Vu(e) {
	return `planner bypass: ${e} matching templates unused`;
}
function Hu(e, t) {
	return e.length === t.length && e.every((e, n) => {
		let r = e.replace(/\s+/g, ""), i = t[n].replace(/\s+/g, "");
		return r === i || r.startsWith(i) || i.startsWith(r);
	});
}
function Uu(e) {
	let t = e.cladeFamily ?? ql(e);
	if (t === "model-schema" || t === "uses-dep") return sl.find((e) => e.family === t) ?? null;
	let n = e.cladeFamily ?? ou(e.license);
	if (n && n !== "model-schema" && n !== "uses-dep") {
		let t = sl.filter((e) => e.family === n);
		if (e.signature) {
			let n = e.signature;
			for (let e of t) if (n.params.length === e.paramCount && Hu(n.params.map((e) => e.type), e.paramTypes)) return e;
		}
		return t[0] ?? null;
	}
	if ((e.cladeFamily === "determinism" || /determin/i.test(e.license) || /determin/i.test(e.name)) && e.signature) {
		let t = e.signature;
		for (let e of sl) {
			if (e.family !== "determinism" || t.params.length !== e.paramCount || !Hu(t.params.map((e) => e.type), e.paramTypes)) continue;
			let n = t.returnType.replace(/\s+/g, ""), r = e.returnType.replace(/\s+/g, "");
			if (!(!n.startsWith(r) && !r.startsWith(n))) return e;
		}
	}
	if (e.kind === "edge" || e.source === "edge") {
		for (let t of sl) if (au.includes(t.family) && !(t.license === "export" || t.license === "model-schema" || t.license === "uses-dep") && e.license.toLowerCase().includes(t.license.toLowerCase()) && e.signature) {
			let n = e.signature;
			if (n.params.length === t.paramCount && Hu(n.params.map((e) => e.type), t.paramTypes)) return t;
		}
	}
	return null;
}
function Wu(e, t = []) {
	if (!e.length) return 0;
	let n = /* @__PURE__ */ new Set();
	for (let t of e) {
		let e = Uu(t);
		e && n.add(e.id);
	}
	return n.size;
}
function Gu(e) {
	return `excluded — requires ${e}; not testable in this runtime`;
}
function Ku(e) {
	if (!e.length) return [];
	let t = ["## Excluded (untested — no runtime capability)", ""];
	for (let n of e) {
		let e = n.line == null ? "" : `line ${n.line} · `, r = n.partial ? "partially excluded · " : "", i = n.partial && n.clause ? n.clause : n.item;
		t.push(`- ${e}${r}**${n.capability}**: ${i}`);
	}
	return t.push("", "Note: computed-style is the sole excluded capability technically reachable in a browser runtime; others require infrastructure this product does not ship.", ""), t;
}
function qu(e) {
	return e <= 0 ? "continue-project: no prior dropped cases to replan first" : `continue-project: replan ${e} previously-dropped case${e === 1 ? "" : "s"} FIRST (coverage backfill) before new features`;
}
function Ju(e, t) {
	return `parse-poison incidents: ${e} (prior run: ${t})`;
}
function Yu(e) {
	let t = (e, t) => t === 0 ? 0 : Math.round(100 * e / t), n = [`substrate hit-rate: ${e.fixes}/${e.attempts} fixes (${t(e.fixes, e.attempts)}%) · refusals ${e.refusals} · no-handler ${e.noHandler}`];
	if (e.byStage) for (let r of Object.keys(e.byStage).sort()) {
		let i = e.byStage[r];
		n.push(`  ${r}: ${i.fixes}/${i.attempts} fixes (${t(i.fixes, i.attempts)}%)`);
	}
	return n.join("\n");
}
function Xu(e) {
	let t = e.filter((e) => e.count >= 3).slice().sort((e, t) => t.count - e.count || e.classKey.localeCompare(t.classKey)), n = ["classKey coverage: (≥3 sightings → mechanical | mechanical-candidate | semantic-impossibility; else UNCOVERED)"];
	for (let e of t) {
		let t = e.stratum ?? "uncovered", r = t === "uncovered" ? "UNCOVERED" : t, i = e.note?.trim() ? ` — ${e.note.trim()}` : "";
		n.push(`  ${e.classKey}: ${e.count} · ${r}${i}`);
	}
	return n;
}
function Zu(e = ku) {
	let t = [...e].sort((e, t) => t.resolutionRate - e.resolutionRate), n = ["solution-strata (router order by observed resolution rate):"];
	for (let e of t) {
		let t = Math.round(e.findingsShare * 100), r = Math.round(e.resolutionRate * 100);
		n.push(`  ${e.classKey}: prefer ${e.strategy} (${t}% findings @ ${r}% resolved)`);
	}
	return n;
}
async function Qu() {
	try {
		let e = await Promise.resolve().then(() => Bp), t = e.SOLUTION_STRATA ?? e.SEED_SOLUTION_STRATA ?? e.default;
		if (Array.isArray(t) && t.length && typeof t[0]?.classKey == "string") return t;
		if (Array.isArray(t) && t.length && typeof t[0]?.classFamily == "string") {
			let n = e.strategyOrderForClass;
			return t.map((e) => {
				let t = (n?.(e.classFamily) ?? Object.entries(e.resolutionByStrategy ?? {}).sort((e, t) => (t[1] ?? 0) - (e[1] ?? 0)).map(([e]) => e))[0] ?? "mechanical";
				return {
					classKey: e.classFamily,
					strategy: t,
					findingsShare: e.findingShare ?? 0,
					resolutionRate: e.resolutionByStrategy?.[t] ?? 0
				};
			});
		}
	} catch {}
	return ku;
}
//#endregion
//#region src/tier1/testExec.ts
var $u = String.raw`
const __cases = [];
const __beforeEach = [];
const __afterEach = [];
const __names = [];
// SET 35a — execution-position cursor (module + case); 0 tokens.
globalThis.__RHA_CURRENT__ = null;
function __caseName(name) { return [...__names, name].join(' > '); }
function __pushCase(name, fn, skipped) {
  const full = __caseName(name);
  __cases.push({
    name: full,
    fn: async () => {
      if (skipped) return;
      const prev = globalThis.__RHA_CURRENT__;
      globalThis.__RHA_CURRENT__ = {
        module: (prev && prev.module)
          || globalThis.__RHA_SUITE_MODULE__
          || '(suite)',
        caseName: full,
      };
      try { return await fn(); }
      finally { globalThis.__RHA_CURRENT__ = prev; }
    },
  });
}
function __fmtEachName(template, row, index) {
  if (typeof template !== 'string') return String(template) + ' [' + index + ']';
  var name = template;
  if (row && typeof row === 'object' && !Array.isArray(row)) {
    name = name.replace(/\$([A-Za-z_]\w*)/g, function (_, k) {
      return row[k] == null ? '' : String(row[k]);
    });
  } else if (Array.isArray(row)) {
    var i = 0;
    name = name.replace(/%[isdfoj]/g, function () {
      var v = row[i++];
      return v == null ? '' : String(v);
    });
  }
  return name;
}
function __eachBinder(register) {
  return function (table) {
    return function (name, fn) {
      var rows = Array.isArray(table) ? table : [];
      for (var i = 0; i < rows.length; i++) {
        (function (row, index) {
          var caseName = __fmtEachName(name, row, index);
          if (Array.isArray(row)) register(caseName, function () { return fn.apply(null, row); });
          else register(caseName, function () { return fn(row); });
        })(rows[i], i);
      }
    };
  };
}
function describe(name, fn) { __names.push(name); try { fn(); } finally { __names.pop(); } }
// SET 40e — vitest surface: .skip/.todo/.only/.each must be callable (no .call crash).
describe.skip = function (name, _fn) { /* omit body — section skipped */ };
describe.todo = function (name) { describe.skip(name, function () {}); };
describe.only = function (name, fn) { return describe(name, fn); };
describe.each = function (table) {
  return function (name, fn) {
    var rows = Array.isArray(table) ? table : [];
    for (var i = 0; i < rows.length; i++) {
      (function (row, index) {
        var caseName = __fmtEachName(name, row, index);
        if (Array.isArray(row)) describe(caseName, function () { fn.apply(null, row); });
        else describe(caseName, function () { fn(row); });
      })(rows[i], i);
    }
  };
};
function it(name, fn) { __pushCase(name, fn, false); }
it.skip = function (name, fn) { __pushCase(name, fn || function () {}, true); };
it.todo = function (name) { __pushCase(name || 'todo', function () {}, true); };
it.only = function (name, fn) { return it(name, fn); };
it.each = __eachBinder(it);
const test = it;
function beforeEach(fn) { __beforeEach.push(fn); }
function afterEach(fn) { __afterEach.push(fn); }

function __fmt(v) {
  try {
    if (typeof v === 'string') return JSON.stringify(v);
    if (v instanceof Error) return String(v);
    return JSON.stringify(v, (_k, x) => x instanceof Map ? { __map: [...x] } : x instanceof Set ? { __set: [...x] } : x);
  } catch { return String(v); }
}
function __deepEq(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b) return false;
  if (a == null || b == null) return a === b;
  if (typeof a !== 'object') return false;
  if (a instanceof Date || b instanceof Date) return a instanceof Date && b instanceof Date && a.getTime() === b.getTime();
  if (a instanceof Map || b instanceof Map) {
    if (!(a instanceof Map && b instanceof Map) || a.size !== b.size) return false;
    for (const [k, v] of a) { if (!b.has(k) || !__deepEq(v, b.get(k))) return false; }
    return true;
  }
  if (a instanceof Set || b instanceof Set) {
    if (!(a instanceof Set && b instanceof Set) || a.size !== b.size) return false;
    for (const v of a) { if (![...b].some(x => __deepEq(v, x))) return false; }
    return true;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every(k => __deepEq(a[k], b[k]));
}
function __matchObj(actual, sub) {
  if (typeof sub !== 'object' || sub == null) return __deepEq(actual, sub);
  if (typeof actual !== 'object' || actual == null) return false;
  return Object.keys(sub).every(k => k in actual && __matchObj(actual[k], sub[k]));
}
class __Fail extends Error {}
function __throwFail(op, actual, expected) {
  throw new __Fail('expect(...).' + op + ' failed — actual: ' + __fmt(actual) + (expected === undefined ? '' : ', expected: ' + __fmt(expected)));
}
function __makeExpect(actual, negate) {
  const check = (ok, op, expected) => {
    if (negate ? ok : !ok) __throwFail((negate ? 'not.' : '') + op, actual, expected);
  };
  const m = {
    toBe: (e) => check(Object.is(actual, e), 'toBe', e),
    toEqual: (e) => check(__deepEq(actual, e), 'toEqual', e),
    toStrictEqual: (e) => check(__deepEq(actual, e), 'toStrictEqual', e),
    toBeTruthy: () => check(!!actual, 'toBeTruthy'),
    toBeFalsy: () => check(!actual, 'toBeFalsy'),
    toBeNull: () => check(actual === null, 'toBeNull'),
    toBeUndefined: () => check(actual === undefined, 'toBeUndefined'),
    toBeDefined: () => check(actual !== undefined, 'toBeDefined'),
    toBeNaN: () => check(Number.isNaN(actual), 'toBeNaN'),
    toBeInstanceOf: (e) => check(actual instanceof e, 'toBeInstanceOf', e && e.name),
    toBeGreaterThan: (e) => check(actual > e, 'toBeGreaterThan', e),
    toBeGreaterThanOrEqual: (e) => check(actual >= e, 'toBeGreaterThanOrEqual', e),
    toBeLessThan: (e) => check(actual < e, 'toBeLessThan', e),
    toBeLessThanOrEqual: (e) => check(actual <= e, 'toBeLessThanOrEqual', e),
    toBeCloseTo: (e, digits = 2) => check(Math.abs(actual - e) < Math.pow(10, -digits) / 2, 'toBeCloseTo', e),
    toHaveLength: (e) => check(actual != null && actual.length === e, 'toHaveLength', e),
    toContain: (e) => check(
      typeof actual === 'string' ? actual.includes(e)
        : actual instanceof Set ? actual.has(e)
        : Array.isArray(actual) && actual.some(x => Object.is(x, e)),
      'toContain', e),
    toContainEqual: (e) => check(Array.isArray(actual) && actual.some(x => __deepEq(x, e)), 'toContainEqual', e),
    toMatch: (e) => check(typeof actual === 'string' && (e instanceof RegExp ? e.test(actual) : actual.includes(e)), 'toMatch', e),
    toMatchObject: (e) => check(__matchObj(actual, e), 'toMatchObject', e),
    toHaveProperty: (path, value) => {
      const parts = Array.isArray(path) ? path : String(path).split('.');
      let cur = actual, present = true;
      for (const p of parts) {
        if (cur != null && (typeof cur === 'object' || typeof cur === 'function') && p in cur) cur = cur[p];
        else { present = false; break; }
      }
      const ok = present && (value === undefined || __deepEq(cur, value));
      check(ok, 'toHaveProperty', path);
    },
    toThrow: (e) => {
      if (typeof actual !== 'function') __throwFail('toThrow(non-function)', actual, e);
      let threw = false, err;
      try { actual(); } catch (x) { threw = true; err = x; }
      let ok = threw;
      if (threw && e !== undefined) {
        const msg = err instanceof Error ? err.message : String(err);
        ok = e instanceof RegExp ? e.test(msg) : typeof e === 'string' ? msg.includes(e) : true;
      }
      check(ok, 'toThrow', e);
    },
  };
  m.toThrowError = m.toThrow;
  Object.defineProperty(m, 'not', { get: () => __makeExpect(actual, !negate) });
  m.resolves = new Proxy({}, { get: (_t, k) => async (...args) => {
    const v = await actual;
    return __makeExpect(v, negate)[k](...args);
  } });
  m.rejects = new Proxy({}, { get: (_t, k) => async (...args) => {
    let err, rejected = false;
    try { await actual; } catch (x) { rejected = true; err = x; }
    if (!rejected) __throwFail('rejects', '(resolved)', undefined);
    if (k === 'toThrow' || k === 'toThrowError') {
      const msg = err instanceof Error ? err.message : String(err);
      const e = args[0];
      const ok = e === undefined ? true : e instanceof RegExp ? e.test(msg) : typeof e === 'string' ? msg.includes(e) : true;
      if (negate ? ok : !ok) __throwFail('rejects.toThrow', msg, e);
      return;
    }
    return __makeExpect(err, negate)[k](...args);
  } });
  return m;
}
function expect(actual) { return __makeExpect(actual, false); }
const vi = {
  fn: (impl) => {
    const calls = [];
    const f = (...args) => { calls.push(args); return impl ? impl(...args) : undefined; };
    f.mock = { calls };
    f.mockImplementation = (i) => { impl = i; return f; };
    f.mockReturnValue = (v) => { impl = () => v; return f; };
    return f;
  },
  spyOn: (obj, method) => {
    const original = obj[method];
    const calls = [];
    let impl = typeof original === 'function' ? original.bind(obj) : undefined;
    const f = (...args) => { calls.push(args); return impl ? impl(...args) : undefined; };
    f.mock = { calls };
    f.mockImplementation = (i) => { impl = i; return f; };
    f.mockReturnValue = (v) => { impl = () => v; return f; };
    f.mockRestore = () => { obj[method] = original; };
    obj[method] = f;
    return f;
  },
};
// SET 35d — suites that call jest.fn under vitest get a harness alias (0 tok).
const jest = vi;
// SET 37c — bare spyOn/fn in the suite sandbox (0 tok; no import required).
const fn = (...args) => vi.fn(...args);
const spyOn = (...args) => vi.spyOn(...args);
`, ed = String.raw`
function __resolve(from, spec) {
  if (spec === 'vitest') return 'vitest';
  let p = spec.replace(/\.(ts|js|mjs|cjs)$/, '');
  if (!p.startsWith('.')) return p; // bare — looked up as-is
  const base = from.split('/').slice(0, -1);
  for (const part of p.split('/')) {
    if (part === '.' || part === '') continue;
    else if (part === '..') base.pop();
    else base.push(part);
  }
  return base.join('/');
}
`;
function td(e, t) {
	try {
		return Qc(t, { transforms: ["typescript", "imports"] }).code;
	} catch (t) {
		return `throw new Error(${JSON.stringify(`transpile ${e}: ${t instanceof Error ? t.message : String(t)}`)});`;
	}
}
function nd(e, t) {
	return `;(function(){ __register(${JSON.stringify(e)}, function (require, module, exports) {
var __rhaPrev = globalThis.__RHA_CURRENT__;
globalThis.__RHA_CURRENT__ = { module: ${JSON.stringify(e)}, caseName: ( __rhaPrev && __rhaPrev.caseName) || null };
try {
${t}
} catch (__rhaE) {
  globalThis.__RHA_LAST__ = globalThis.__RHA_CURRENT__;
  throw __rhaE;
} finally {
  globalThis.__RHA_CURRENT__ = __rhaPrev;
}
}); })();`;
}
function rd(e) {
	for (let t of [
		/<anonymous>:(\d+)/,
		/eval\s*(?:at\s+[^\n]*?)?:(\d+)/,
		/\(eval[^)]*:(\d+):\d+\)/
	]) {
		let n = t.exec(e);
		if (n) return parseInt(n[1], 10);
	}
	return null;
}
function id(e, t) {
	for (let n of e) if (t >= n.startLine && t <= n.endLine) return {
		path: n.path,
		localLine: t - n.startLine + 1
	};
	return null;
}
function ad(e, t) {
	let n = [
		"\"use strict\";",
		$u,
		ed,
		String.raw`
const __registry = new Map();
const __instances = new Map();
function __register(key, factory) { __registry.set(key, factory); }
function __nl() { return String.fromCharCode(10); }
function __stackTop3(err) {
  if (!err || !err.stack) return [];
  return String(err.stack).split(__nl()).slice(1).map(function (l) { return l.trim(); }).filter(Boolean).slice(0, 3);
}
function __locateFromFrames(frames, table) {
  if (!table || !table.length) return null;
  for (var i = 0; i < frames.length; i++) {
    var m = /<anonymous>:(\d+)/.exec(frames[i]) || /:(\d+):\d+/.exec(frames[i]);
    if (!m) continue;
    var line = parseInt(m[1], 10);
    for (var j = 0; j < table.length; j++) {
      var s = table[j];
      if (line >= s.startLine && line <= s.endLine) {
        return { path: s.path, localLine: line - s.startLine + 1 };
      }
    }
  }
  return null;
}
function __formatExecCrash(err) {
  var cur = globalThis.__RHA_CURRENT__ || globalThis.__RHA_LAST__;
  var mod = (cur && cur.module) || '(unknown)';
  var caseLabel = (cur && cur.caseName) ? ('"' + cur.caseName + '"') : '"(load)"';
  var frames = __stackTop3(err);
  var msg = err instanceof Error ? err.message : String(err);
  var nl = __nl();
  var table = globalThis.__RHA_LINE_TABLE__;
  // SET 36a — load-time / cleared-cursor: map program line → file:localLine.
  if ((!cur || !cur.caseName) && (mod === '(unknown)' || !cur || !cur.caseName)) {
    var loc = __locateFromFrames(frames, table);
    if (loc) {
      var headLoad = 'crash while loading ' + loc.path + ':' + loc.localLine;
      return frames.length ? (headLoad + nl + '  ' + frames.join(nl + '  ') + nl + msg) : (headLoad + nl + msg);
    }
  }
  var head = 'crash while executing ' + mod + ' # ' + caseLabel;
  return frames.length ? (head + nl + '  ' + frames.join(nl + '  ') + nl + msg) : (head + nl + msg);
}
function __isAssertFail(e) {
  return e && e.constructor && e.constructor.name === '__Fail';
}
function __isRuntimePoison(e) {
  if (!e) return false;
  if (e.name === 'SyntaxError') return true;
  var msg = e instanceof Error ? e.message : String(e);
  return /Invalid regular expression|Invalid or unexpected token/i.test(msg);
}
function __require(from, spec) {
  const key = __resolve(from, spec);
  if (key === 'vitest') return { describe, it, test, expect, beforeEach, afterEach, vi, jest, spyOn, fn };
  if (__instances.has(key)) return __instances.get(key).exports;
  const factory = __registry.get(key);
  if (!factory) throw new Error('unresolved import ' + spec + ' (from ' + from + ')');
  const module = { exports: {} };
  __instances.set(key, module);
  factory((s) => __require(key, s), module, module.exports);
  return module.exports;
}
`
	].join("\n"), r = [], i = (e, t) => {
		let n = e.replace(/\.(ts|js)$/, "");
		r.push(nd(n, td(e, t)));
	};
	for (let t of e) i(t.path, t.content);
	i(t.path, t.content);
	let a = t.path.replace(/\.(ts|js)$/, ""), o = String.raw`
globalThis.__RHA_LINE_TABLE__ = [];
globalThis.__RHA_RUN__ = async function () {
  const failures = [];
  globalThis.__RHA_SUITE_MODULE__ = ${JSON.stringify(a)};
  globalThis.__RHA_LAST__ = null;
  try {
    __require('.', ${JSON.stringify("./" + a)});
  } catch (e) {
    return { total: 0, failures: [], crashed: __formatExecCrash(e) };
  }
  for (const c of __cases) {
    // SET 35a — set cursor in the runner loop so finally-blocks inside case
    // wrappers cannot clear it before we format a crash.
    globalThis.__RHA_CURRENT__ = {
      module: globalThis.__RHA_SUITE_MODULE__ || '(suite)',
      caseName: c.name,
    };
    try {
      for (const b of __beforeEach) await b();
      await c.fn();
      for (const a of __afterEach) await a();
    } catch (e) {
      // SET 35a — runtime-poison detonations escalate to program crash with
      // execution-position attribution (assertions stay soft failures).
      if (!__isAssertFail(e) && __isRuntimePoison(e)) {
        return { total: __cases.length, failures, crashed: __formatExecCrash(e) };
      }
      failures.push({ name: c.name, message: e instanceof Error ? e.message : String(e) });
    } finally {
      globalThis.__RHA_CURRENT__ = null;
    }
  }
  return { total: __cases.length, failures };
};
`, s = [
		n,
		r.join("\n"),
		o
	].join("\n"), c = [], l = 0;
	for (let n = 0; n < r.length; n++) {
		let i = r[n], a = s.indexOf(i, l);
		if (a < 0) continue;
		let o = s.slice(0, a).split("\n").length, u = o + i.split("\n").length - 1, d = n < e.length ? e[n].path : t.path, f = d.replace(/\.(ts|js)$/, "");
		c.push({
			path: d,
			key: f,
			startLine: o,
			endLine: u
		}), l = a + i.length;
	}
	return {
		program: s.replace(/globalThis\.__RHA_LINE_TABLE__ = \[\];/, `globalThis.__RHA_LINE_TABLE__ = ${JSON.stringify(c.map((e) => ({
			path: e.path,
			startLine: e.startLine,
			endLine: e.endLine
		})))};`),
		spans: c
	};
}
function od(e, t) {
	return ad(e, t).program;
}
function sd(e, t, n) {
	let r = e instanceof Error ? e.message : String(e), i = e instanceof Error && e.stack ? e.stack.split("\n").slice(1).map((e) => e.trim()).filter(Boolean).slice(0, 3) : [], a = [e instanceof Error ? e.stack ?? "" : "", ...i].join("\n"), o = t?.module || "(unknown)", s = t?.caseName ?? null;
	if ((!s || o === "(unknown)") && n?.length) {
		let e = rd(a), t = e == null ? null : id(n, e);
		if (t) {
			let e = `crash while loading ${t.path}:${t.localLine}`;
			return i.length ? `${e}\n  ${i.join("\n  ")}\n${r}` : `${e}\n${r}`;
		}
	}
	let c = `crash while executing ${o} # ${s ? `"${s}"` : "\"(load)\""}`;
	return i.length ? `${c}\n  ${i.join("\n  ")}\n${r}` : `${c}\n${r}`;
}
function cd(e) {
	let t = e.split("\n")[0] ?? "", n = /^crash while loading (.+):(\d+)\s*$/.exec(t);
	if (n) return {
		module: n[1],
		caseName: null,
		localLine: parseInt(n[2], 10)
	};
	let r = /^crash while executing (.+?) # "([^"]*)"/.exec(t);
	if (!r) return null;
	let i = r[2] === "(load)" ? null : r[2];
	return {
		module: r[1],
		caseName: i
	};
}
function ld(e, t) {
	try {
		return Qc(t, { transforms: ["typescript", "imports"] }), !1;
	} catch {
		return !0;
	}
}
function ud(e) {
	return e.filter((e) => !/\.test\.(ts|js)$/.test(e.path) && ld(e.path, e.content));
}
async function dd(e, t, n = "full") {
	let r = [], i = [], a = !1, o = new Set(e.map((e) => e.path));
	for (let s of e) {
		let e = [
			...t.filter((e) => e.path !== s.path && !o.has(e.path)),
			...r,
			s
		], c = Dd(s.content);
		if (c) {
			i.push({
				path: s.path,
				reason: c
			});
			continue;
		}
		let l = kd(s.content);
		if (l) {
			if (n === "build") {
				r.push(s);
				continue;
			}
			i.push({
				path: s.path,
				reason: `transpile failed: ${l.split("\n")[0].slice(0, 120)}`
			});
			continue;
		}
		if (n === "full") {
			let t = await Pd(e, s.path);
			if (t === "GATE_UNAVAILABLE") {
				a = !0, r.push(s);
				continue;
			}
			if (t) {
				i.push({
					path: s.path,
					reason: `module probe: ${t.split("\n")[0].slice(0, 120)}`
				});
				continue;
			}
		}
		r.push(s);
	}
	return {
		ok: r,
		rejected: i,
		gateUnavailable: a || void 0
	};
}
function fd(e) {
	let t = e.map((e) => nd(e.path.replace(/\.(ts|js)$/, ""), td(e.path, e.content)));
	return [
		"\"use strict\";",
		$u,
		ed,
		String.raw`
const __registry = new Map();
function __register(key, factory) { __registry.set(key, factory); }
`,
		t.join("\n")
	].join("\n");
}
var pd = "GATE_UNAVAILABLE";
function md(e) {
	if (e instanceof EvalError) return !0;
	let t = e instanceof Error ? e.message : String(e);
	return /unsafe-eval/i.test(t);
}
function hd(e) {
	return md(e) ? pd : e instanceof Error ? e.message : String(e);
}
function gd(e, t) {
	if (t) return ad(e, t).program;
	let n = e.find((e) => /\.test\.(ts|js)$/.test(e.path));
	return n ? ad(e.filter((e) => e.path !== n.path), n).program : fd(e);
}
var _d = null;
function vd(e) {
	_d = e;
}
var yd = null;
function bd(e) {
	yd = e;
}
function xd(e, t) {
	try {
		let n = gd(e, t);
		return Function(n), null;
	} catch (e) {
		return hd(e);
	}
}
async function Sd(e, t) {
	let n = gd(e, t);
	if (_d) try {
		return await _d(n);
	} catch (e) {
		return hd(e);
	}
	try {
		return Function(n), null;
	} catch (e) {
		return hd(e);
	}
}
function Cd(e, t) {
	return e == null ? { ok: !0 } : e === "GATE_UNAVAILABLE" ? {
		ok: !0,
		gateUnavailable: !0
	} : {
		ok: !1,
		message: e,
		event: `program-parse regression: ${t} rejected (crash: ${e})`
	};
}
async function wd(e, t) {
	return Cd(await Sd(e), t);
}
async function Td(e, t) {
	return wd(t, e.path);
}
function Ed(e, t) {
	return `program-parse|${e}|${(t.split("\n")[0] ?? t).slice(0, 80)}`;
}
function Dd(e) {
	if (/\beval\s*\(/.test(e)) return "dynamic-eval: eval( is forbidden in frozen tests/impls";
	if (/\bnew\s+Function\s*\(/.test(e)) return "dynamic-eval: new Function( is forbidden in frozen tests/impls";
	let t = /\bnew\s+RegExp\s*\(\s*([^)\n]+)/g, n;
	for (; (n = t.exec(e)) !== null;) {
		let e = (n[1] ?? "").trim();
		if (e && !/^(['"`]|\/)/.test(e)) return "dynamic-eval: new RegExp( with non-literal argument is forbidden";
	}
	return null;
}
function Od(e) {
	if (!/\bjest\s*\./.test(e) && !/\bjest\b/.test(e)) return null;
	let t = e.replace(/\bjest\s*\./g, "vi.").replace(/(\{[^}]*)\bjest\b(\s*,)/g, "$1vi$2").replace(/(,\s*)\bjest\b(\s*\})/g, "$1vi$2").replace(/import\s*\{\s*jest\s*\}\s*from\s*['"]vitest['"]/, "import { vi } from 'vitest'").replace(/import\s*\{\s*([^}]*)\bjest\b([^}]*)\}\s*from\s*['"]vitest['"]/, (e, t, n) => `import { ${`${t}vi${n}`.replace(/,\s*,/g, ",").replace(/^\s*,|,\s*$/g, "")} } from 'vitest'`);
	return t === e ? null : t;
}
function kd(e) {
	try {
		return Qc(e, { transforms: ["typescript", "imports"] }), null;
	} catch (e) {
		return e instanceof Error ? e.message : String(e);
	}
}
function Ad(e) {
	return e.flatMap((e) => {
		try {
			return Qc(`async function __t() {
${e.body}
}`, { transforms: ["typescript"] }), [];
		} catch (t) {
			return [{
				name: e.name,
				error: t instanceof Error ? t.message : String(t)
			}];
		}
	});
}
function jd() {
	return async (e, t) => {
		let { program: n, spans: r } = ad(e, t), i = globalThis;
		delete i.__RHA_RUN__, delete i.__RHA_LINE_TABLE__, delete i.__RHA_LAST__;
		try {
			Function(n)();
		} catch (e) {
			return md(e) ? {
				total: 0,
				failures: [],
				crashed: pd
			} : {
				total: 0,
				failures: [],
				crashed: sd(e, null, r)
			};
		}
		let a = i.__RHA_RUN__;
		if (!a) return {
			total: 0,
			failures: [],
			crashed: "program did not define __RHA_RUN__"
		};
		try {
			return await a();
		} finally {
			delete i.__RHA_RUN__, delete i.__RHA_LINE_TABLE__, delete i.__RHA_LAST__;
		}
	};
}
function Md(e, t) {
	let n = t.replace(/\.(ts|js)$/, ""), r = [], i = (e, t) => {
		let n = e.replace(/\.(ts|js)$/, "");
		r.push(nd(n, td(e, t)));
	};
	for (let t of e) i(t.path, t.content);
	return [
		"\"use strict\";",
		$u,
		ed,
		String.raw`
const __registry = new Map();
const __instances = new Map();
function __register(key, factory) { __registry.set(key, factory); }
function __require(from, spec) {
  const key = __resolve(from, spec);
  if (key === 'vitest') return { describe, it, test, expect, beforeEach, afterEach, vi, jest, spyOn, fn };
  if (__instances.has(key)) return __instances.get(key).exports;
  const factory = __registry.get(key);
  if (!factory) throw new Error('unresolved import ' + spec + ' (from ' + from + ')');
  const module = { exports: {} };
  __instances.set(key, module);
  factory((s) => __require(key, s), module, module.exports);
  return module.exports;
}
`,
		r.join("\n"),
		`globalThis.__RHA_PROBE__ = function () {
  try { __require('.', ${JSON.stringify("./" + n)}); return null; }
  catch (e) { return e instanceof Error ? e.message : String(e); }
};`
	].join("\n");
}
function Nd(e, t) {
	let n = Md(e, t), r = globalThis;
	delete r.__RHA_PROBE__;
	try {
		Function(n)();
		let e = r.__RHA_PROBE__;
		return e ? e() : "probe did not define __RHA_PROBE__";
	} catch (e) {
		return hd(e);
	} finally {
		delete r.__RHA_PROBE__;
	}
}
async function Pd(e, t) {
	let n = Md(e, t);
	if (yd) try {
		return await yd(n);
	} catch (e) {
		return hd(e);
	}
	return Nd(e, t);
}
function Fd(e) {
	return e == null || e === "GATE_UNAVAILABLE" ? null : e;
}
var Id = "TRACE:";
function Ld(e, t, n) {
	let r = Md(e, t), i = t.replace(/\.(ts|js)$/, "");
	return r + String.raw`
globalThis.__RHA_PROBE__ = function () {
  const CALLS = ${JSON.stringify(n)};
  const MARK = ${JSON.stringify(Id)};
  const out = [];
  function ser(v) {
    if (typeof v === 'function') return '(function)';
    if (v && typeof v.then === 'function') return '(promise)';
    if (typeof v === 'bigint') return String(v) + 'n';
    try {
      const s = JSON.stringify(v, function (k, x) {
        if (typeof x === 'function') return '(function)';
        if (typeof x === 'bigint') return String(x) + 'n';
        return x;
      });
      return String(s).slice(0, 80);
    } catch (e) { return '(unserializable)'; }
  }
  let mod;
  try { mod = __require('.', ${JSON.stringify("./" + i)}); }
  catch (e) {
    return MARK + JSON.stringify([{ call: '(module load)', outcome: 'threw ' + (e && e.message ? e.message : String(e)).slice(0, 120) }]);
  }
  for (const c of CALLS) {
    const call = c.symbol + '(' + c.argsSrc + ')';
    try {
      const args = (0, eval)('[' + c.argsSrc + ']');
      const fn = mod[c.symbol];
      if (typeof fn !== 'function') { out.push({ call: call, outcome: 'is not a function (' + typeof fn + ')' }); continue; }
      out.push({ call: call, outcome: '→ ' + ser(fn.apply(null, args)) });
    } catch (e) {
      out.push({ call: call, outcome: '→ threw ' + (e && e.message ? e.message : String(e)).slice(0, 120) });
    }
  }
  return MARK + JSON.stringify(out);
};`;
}
function Rd(e) {
	if (!e || !e.startsWith(Id)) return null;
	try {
		let t = JSON.parse(e.slice(6));
		return Array.isArray(t) ? t : null;
	} catch {
		return null;
	}
}
function zd(e, t, n) {
	if (!n.length) return null;
	let r = Ld(e, t, n), i = globalThis;
	delete i.__RHA_PROBE__;
	try {
		Function(r)();
		let e = i.__RHA_PROBE__;
		return e ? Rd(e()) : null;
	} catch {
		return null;
	} finally {
		delete i.__RHA_PROBE__;
	}
}
async function Bd(e, t, n) {
	if (!n.length) return null;
	if (yd) try {
		return Rd(await yd(Ld(e, t, n)));
	} catch {
		return null;
	}
	return zd(e, t, n);
}
function Vd(e) {
	let t = e.split("\n")[0] ?? "";
	return /^crash while (?:executing|loading) /.test(t) && e.split("\n").filter((e) => !/^crash while (?:executing|loading) /.test(e) && !/^\s*at\s/.test(e)).join("\n").trim() || e;
}
function Hd(e, t) {
	let n = Vd(e), r = Vd(t);
	if (/Invalid regular expression/i.test(n) && /Invalid regular expression/i.test(r)) return !0;
	let i = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(n), a = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(r);
	return i && a ? i[1] === a[1] : n.split("\n")[0].slice(0, 60) === r.split("\n")[0].slice(0, 60);
}
function Ud(e) {
	for (let t of e) {
		if (/\.test\.(ts|js)$/.test(t.path)) continue;
		let n = Fd(Nd(e, t.path));
		if (n) return n;
	}
	return null;
}
function Wd(e, t) {
	let n = new Map(e.map((e) => [e.path.replace(/\.(ts|js)$/, ""), e])), r = /* @__PURE__ */ new Map(), i = (t) => {
		if (r.has(t)) return;
		let a = e.find((e) => e.path === t);
		if (!a) return;
		r.set(t, a);
		let o = t.replace(/\.(ts|js)$/, "");
		for (let e of a.content.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
			let t = e[1].replace(/\.(ts|js)$/, ""), r = o.includes("/") ? o.slice(0, o.lastIndexOf("/")) : "", a = t;
			if (t.startsWith("./")) a = r ? `${r}/${t.slice(2)}` : t.slice(2);
			else if (t.startsWith("../")) {
				let e = t.match(/^(?:\.\.\/)+/)[0].length / 3, n = t.replace(/^(?:\.\.\/)+/, ""), i = r.split("/").filter(Boolean);
				a = [...i.slice(0, Math.max(0, i.length - e)), n].join("/");
			}
			let s = n.get(a);
			s && i(s.path);
		}
	};
	return i(t), [...r.values()];
}
function Gd(e, t, n) {
	let r = [...e, t], i = /* @__PURE__ */ new Set(), a = ud(e);
	if (a.length === 1) return { file: a[0].path };
	let o = cd(n);
	if (o?.localLine != null && o.module) {
		let e = o.module.endsWith(".ts") || o.module.endsWith(".js") ? o.module : `${o.module}.ts`, t = r.find((t) => t.path === e || t.path.replace(/\.(ts|js)$/, "") === o.module);
		if (t) return { file: t.path };
	}
	let s = rd(n);
	if (s != null) {
		let { spans: n } = ad(e, t), i = id(n, s);
		if (i) {
			let e = r.find((e) => e.path === i.path);
			if (e) return { file: e.path };
		}
	}
	if (a.length > 1) {
		if (o?.module && o.module !== "(unknown)") {
			let e = o.module.endsWith(".ts") || o.module.endsWith(".js") ? o.module : `${o.module}.ts`, t = a.find((t) => t.path === e || t.path.replace(/\.(ts|js)$/, "") === o.module);
			if (t) return { file: t.path };
		}
		return { file: a[0].path };
	}
	if (o?.module && o.module !== "(unknown)" && o.module !== "(suite)") {
		let e = o.module.endsWith(".ts") || o.module.endsWith(".js") ? o.module : `${o.module}.ts`, t = r.find((t) => t.path === e || t.path.replace(/\.(ts|js)$/, "") === o.module);
		if (t) {
			i.add(t.path);
			let e = Nd(Wd(r, t.path), t.path);
			if (!e || Hd(e, n) || o.caseName) return { file: t.path };
		}
	}
	let c = (e) => {
		i.add(e.path);
		let t = Wd(r, e.path), a = Nd(t.length ? t : [e], e.path);
		if (a && Hd(a, n)) return !0;
		if (a != null && /^unresolved import /.test(a)) {
			let t = Nd(r, e.path);
			if (t && Hd(t, n)) return !0;
		}
		return !1;
	};
	for (let t of e) if (c(t)) return { file: t.path };
	if (c(t)) return { file: t.path };
	let l = r.map((e) => e.path), u = l.filter((e) => !i.has(e)), d = u.length ? u.join(", ") : "none (all probed clean)";
	return {
		file: null,
		miss: `attribution-miss: program crashed, ${i.size}/${l.length} probes clean — probe set diff: ${d}`
	};
}
function Kd(e, t, n) {
	return Gd(e, t, n).file;
}
function qd(e, t) {
	if (e.length < 2 || t([e[0]]) != null) return null;
	let n = t(e);
	if (n == null) return null;
	let r = 1, i = e.length;
	for (; i - r > 1;) {
		let n = r + i >>> 1;
		t(e.slice(0, n)) == null ? r = n : i = n;
	}
	return {
		left: r - 1,
		right: r,
		leftCleanPrefix: e.slice(0, r),
		crashMessage: n
	};
}
function Jd(e) {
	let t = e.map((e) => `__register(${JSON.stringify(e.key)}, function (require, module, exports) {\n${e.js}\n});`).join("\n");
	return [
		"\"use strict\";",
		$u,
		ed,
		String.raw`
const __registry = new Map();
const __instances = new Map();
function __register(key, factory) { __registry.set(key, factory); }
`,
		t
	].join("\n");
}
function Yd(e, t, n, r) {
	let i = [...e, t];
	if (i.length < 2) return null;
	let a = i.map((e) => ({
		path: e.path,
		key: e.path.replace(/\.(ts|js)$/, ""),
		js: td(e.path, e.content)
	})), o = (e) => {
		try {
			return Function(Jd(e)), null;
		} catch (e) {
			return hd(e);
		}
	}, s = qd(a, o);
	if (!s) return null;
	let c = i[s.left], l = i[s.right], u = s.crashMessage, d = `boundary-fault: ${c.path} ⨝ ${l.path}`;
	if (!r) return {
		pair: [c.path, l.path],
		event: d
	};
	let f = (e) => {
		let n = i.map((t) => {
			let n = e.find((e) => e.path === t.path);
			return n ? {
				path: t.path,
				content: n.content
			} : t;
		}), r = Nd(n, t.path);
		if (r && Hd(r, u)) return !1;
		let a = n.map((e) => ({
			path: e.path,
			key: e.path.replace(/\.(ts|js)$/, ""),
			js: td(e.path, e.content)
		})), s = o(a);
		return !(s && Hd(s, u));
	}, p = r(c.content, u), m = r(l.content, u), h = (e, t, n) => ({
		path: e.path,
		content: t.content,
		note: `delimiter oracle seam-heal (${t.classKey}, ${t.edits} edit${t.edits === 1 ? "" : "s"}) on ${e.path} ${n}`
	});
	if (p) {
		let e = h(c, p, "tail");
		if (f([e])) return {
			pair: [c.path, l.path],
			fixes: [e],
			event: d
		};
	}
	if (m) {
		let e = h(l, m, "head");
		if (f([e])) return {
			pair: [c.path, l.path],
			fixes: [e],
			event: d
		};
	}
	if (p && m) {
		let e = [h(c, p, "tail"), h(l, m, "head")];
		if (f(e)) return {
			pair: [c.path, l.path],
			fixes: e,
			event: d
		};
	}
	return {
		pair: [c.path, l.path],
		event: d
	};
}
function Xd(e, t, n) {
	let r = n?.radius ?? 120, i = n?.isolated !== !1, a = [...e, t];
	if (a.length < 2) return [];
	let o = a.map((e) => {
		let t = e.path.replace(/\.(ts|js)$/, ""), n = td(e.path, e.content);
		return i ? nd(t, n) : `__register(${JSON.stringify(t)}, function (require, module, exports) {\n${n}\n});`;
	}), s = o.join("\n"), c = [], l = 0;
	for (let e = 0; e < o.length - 1; e++) {
		l += o[e].length;
		let t = Math.max(0, l - r), n = Math.min(s.length, l + 1 + r), i = s.slice(t, n);
		t > 0 && (i = "…" + i), n < s.length && (i += "…"), c.push({
			leftPath: a[e].path,
			rightPath: a[e + 1].path,
			snippet: i
		}), l += 1;
	}
	return c;
}
function Zd(e, t) {
	return il(e, (t) => {
		let n = xd(t.map((t) => e.find((e) => e.path === t.path)).filter((e) => !!e));
		return n === "GATE_UNAVAILABLE" ? null : n;
	}, t);
}
function Qd(e, t, n) {
	if (!n) return !1;
	let r = [...e, t];
	return r.every((e) => Nd(r, e.path) == null);
}
function $d(e, t, n) {
	if (!Qd(e, t, n)) return null;
	let r = Zd([...e, t], n);
	return /^minimal failing set:|^ddmin-failure/.test(r.event) ? r : {
		set: [],
		event: rl("emission contract violated")
	};
}
function ef(e, t, n, r) {
	let i = ol(e, t, n, r);
	return i.length === 0 ? [] : xd(e.map((e) => {
		let t = i.find((t) => t.path === e.path);
		return t ? {
			path: e.path,
			content: t.content
		} : e;
	})) == null ? i : i.filter((t) => {
		let n = e.map((e) => e.path === t.path ? {
			path: t.path,
			content: t.content
		} : e), r = xd(e), i = xd(n);
		return r != null && i == null;
	});
}
function tf(e) {
	return e.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:])\/\/[^\n]*/g, "$1").replace(/\s+/g, " ").trim();
}
function nf(e) {
	return rf(e.map((e) => `${e.path}\n${e.content}`).join("\n\0\n"));
}
function rf(e) {
	let t = tf(e), n = 2166136261;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return `${(n >>> 0).toString(16).padStart(8, "0")}-${t.length.toString(36)}`;
}
function af(e, t, n) {
	return t.has(e) ? "run" : n.has(e) ? "meta" : null;
}
function of(e, t) {
	return `corpse detected [${e || "unclassified"}]: identical draw rejected without execution (${t === "run" ? "this run" : "metasupercache"}) — forced escalation`;
}
//#endregion
//#region src/tier1/exhibit.ts
var sf = "flawed exhibit — evidence of the defect, not a base to patch; produce the correct node from the contract";
function cf(e, t) {
	let n = t.replace(/^.*\//, "").replace(/\./g, "\\."), r = RegExp(`${n}:(\\d+)`).exec(e);
	if (r) return parseInt(r[1], 10);
	let i = /\bline (\d+)\b/.exec(e);
	return i ? parseInt(i[1], 10) : null;
}
function lf(e, t) {
	let n = e.split("\n");
	if (t < 1 || t > n.length) return null;
	let r = t - 1;
	for (let e = t - 1; e >= 0; e--) if (/(^|\s)(export\s+)?(async\s+)?function\s|=>\s*\{|(^|\s)const\s+\w+\s*=|(^|\s)class\s+\w+/.test(n[e])) {
		r = e;
		break;
	}
	let i = 0, a = t - 1, o = !1;
	for (let e = r; e < n.length; e++) {
		for (let t of n[e]) t === "{" ? (i++, o = !0) : t === "}" && i--;
		if (a = e, o && i <= 0 || e - r > 24) break;
	}
	let s = n.slice(r, a + 1).join("\n").trim();
	return s ? df(s) : null;
}
function uf(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`(export\\s+)?(async\\s+)?(function\\s+${n}\\s*\\(|const\\s+${n}\\s*[:=]|class\\s+${n}\\b|${n}\\s*\\([^)]*\\)\\s*\\{)`).exec(e);
	if (!r) return null;
	let i = e.lastIndexOf("\n", r.index) + 1, a = 0, o = !1, s = e.length;
	for (let t = r.index; t < e.length; t++) {
		let n = e[t];
		if (n === "{") a++, o = !0;
		else if (n === "}") {
			if (a--, o && a <= 0) {
				s = t + 1;
				break;
			}
		} else if (!o && (n === ";" || n === "\n") && t > r.index + r[0].length) {
			s = t + 1;
			break;
		}
	}
	return df(e.slice(i, s).trim());
}
function df(e) {
	return e.length > 300 ? `${e.slice(0, 300)}…` : e;
}
function ff(e) {
	let t = e.cls, n = t?.detail.file && !/\.test\./.test(t.detail.file) ? t.detail.file : e.fallbackFile ?? null, r = n ? e.files.find((e) => e.path === n) ?? null : null;
	if (r && t) {
		let e = cf(t.message, r.path);
		if (e != null) {
			let t = lf(r.content, e);
			if (t) return pf(`[${r.path}:${e}]\n${t}`, "position");
		}
	}
	let i = t?.detail.symbol ?? e.symbol ?? null;
	if (i) {
		for (let t of r ? [r] : e.files) {
			let e = uf(t.content, i);
			if (e) return pf(`[${t.path} · ${i}]\n${e}`, "symbol-span");
		}
		return pf(`symbol "${i}" is provably absent from ${r?.path ?? e.files.map((e) => e.path).join(", ") ?? "(no artifact)"}`, "symbol-absent");
	}
	return null;
}
function pf(e, t) {
	return {
		text: `Page exhibit — ${sf}:\n${e}`,
		hash: rf(e),
		source: t
	};
}
function mf(e) {
	return e === "assertion" || e === "throw-mismatch" || e === "catalog-drift";
}
function hf(e) {
	if (e.includes("(") || e.includes("`")) return !1;
	let t = e.replace(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"/g, "\"\"");
	for (let e of t.matchAll(/[A-Za-z_$][\w$]*/g)) {
		let n = e[0];
		if ([
			"true",
			"false",
			"null",
			"undefined",
			"NaN",
			"Infinity"
		].includes(n)) continue;
		let r = t.slice(e.index + n.length);
		if (!/^\s*:/.test(r)) return !1;
	}
	return !0;
}
function gf(e, t, n = 6) {
	let r = [], i = /* @__PURE__ */ new Set();
	for (let a of t) {
		let t = a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), o = RegExp(`(?<![\\w$.])${t}\\s*\\(`, "g");
		for (let t of e.matchAll(o)) {
			let o = 1, s = t.index + t[0].length, c = s;
			for (; c < e.length && o > 0; c++) {
				let t = e[c];
				t === "(" ? o++ : t === ")" && o--;
			}
			if (o !== 0) continue;
			let l = e.slice(s, c - 1).trim(), u = `${a}(${l})`;
			if (!(i.has(u) || !hf(l)) && (i.add(u), r.push({
				symbol: a,
				argsSrc: l
			}), r.length >= n)) return r;
		}
	}
	return r;
}
var _f = "Page trace — observed values at the symbol boundary (deterministic replay of the failing case’s calls):";
function vf(e) {
	if (!e || !e.length) return null;
	let t = "";
	for (let n of e) {
		let e = `${t}${t ? "\n" : ""}${n.call} ${n.outcome}`;
		if (e.length > 400) break;
		t = e;
	}
	return t ? `${_f}\n${t}` : null;
}
//#endregion
//#region src/tier1/grammar.ts
var yf = (e) => `⟨${e}⟩`, bf = {
	existence: `expect(typeof SYM(${yf("ARGS")})).toBe(${yf("EXPECT")});`,
	determinism: `expect(SYM(${yf("ARGS")})).toEqual(SYM(${yf("ARGS")}));`,
	idempotence: `expect(SYM(SYM(${yf("ARGS")}))).toEqual(SYM(${yf("ARGS")}));`,
	boundary: `expect(SYM(${yf("ARGS")})).toEqual(${yf("EXPECT")});`,
	rejection: `expect(() => SYM(${yf("ARGS")})).toThrow();`,
	"error-contract": `expect(() => SYM(${yf("ARGS")})).toThrow(${yf("EXPECT")});`,
	ordering: `expect(SYM(${yf("ARGS")})).toEqual(${yf("EXPECT")});`,
	"referential-integrity": `const input = ${yf("ARGS")};\nexpect(SYM(input)).not.toBe(input);`,
	"state-transition": `expect(SYM(${yf("ARGS")})).toEqual(${yf("EXPECT")});\nexpect(SYM(${yf("ARGS2")})).toEqual(${yf("EXPECT2")});`,
	roundtrip: `expect(SYM(${yf("ARGS")})).toEqual(${yf("EXPECT")});`,
	"uses-dep": `expect(SYM(${yf("ARGS")})).toEqual(${yf("EXPECT")});`,
	"rate-window": [
		"let now = 0;",
		"const clock = () => now;",
		`const limited = SYM(${yf("ARGS")}, clock);`,
		`expect(limited(${yf("KEY")})).toEqual(${yf("EXPECT")});`,
		`now += ${yf("ADVANCE")};`,
		`expect(limited(${yf("KEY")})).toEqual(${yf("EXPECT2")});`
	].join("\n")
};
function xf(e) {
	let t = `${e.name} ${e.license ?? ""}`.toLowerCase(), n = [];
	return /rate.?limit|sliding\s+window|throttl|per\s+(second|minute|hour|day)/.test(t) && n.push("rate-window"), /throw|invalid|reject|error|fail|refuse/.test(t) && n.push("rejection", "error-contract"), /idempotent|twice|re-appl|stable under/.test(t) && n.push("idempotence"), /sort|order|sequence|rank/.test(t) && n.push("ordering"), /determinis|same input|consistent|repeatab/.test(t) && n.push("determinism"), /clone|copy|mutat|immutab|reference/.test(t) && n.push("referential-integrity"), /round.?trip|encode.*decode|parse.*format/.test(t) && n.push("roundtrip"), /state|transition|then|after/.test(t) && /sequence|second|next/.test(t) && n.push("state-transition"), e.kind === "edge" && n.push("boundary"), n.push("boundary"), [...new Set(n)];
}
function Sf(e, t) {
	let n = bf[e].replace(/SYM/g, t);
	return {
		invariant: e,
		symbol: t,
		body: n,
		holes: [...n.matchAll(/⟨([A-Z0-9]+)⟩/g)].map((e) => e[1])
	};
}
function Cf(e) {
	return [`Synthesis grammar — invariant "${e.invariant}". Emit EXACTLY this skeleton with each ⟨HOLE⟩ replaced by a literal value; every other character verbatim. No imports, no prose.`, e.body].join("\n");
}
function wf(e, t) {
	let n = t.body.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s*").replace(/(\\\(|\\\)|\\\.|;|,)/g, (e) => `\\s*${e}\\s*`).replace(/⟨([A-Z0-9]+)⟩/g, "([\\s\\S]{1,160}?)"), r = new RegExp(n).exec(e.trim());
	if (!r) return null;
	let i = {};
	for (let e = 0; e < t.holes.length; e++) {
		let n = t.holes[e], a = (r[e + 1] ?? "").trim();
		if (!a || !hf(a) || i[n] != null && i[n] !== a) return null;
		i[n] = a;
	}
	let a = t.body;
	for (let [e, t] of Object.entries(i)) a = a.split(`⟨${e}⟩`).join(t);
	return {
		fills: i,
		body: a
	};
}
function Tf(e, t) {
	return `grammar: case "${e}" conformed to ${t} skeleton (holes-only, reassembled)`;
}
function Ef(e) {
	return `grammar fallback: case "${e}" accepted freeform (draw did not conform to skeleton)`;
}
//#endregion
//#region src/tier1/shellLock.ts
function Df(e) {
	let t = [];
	for (let n of e.matchAll(/export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g)) {
		let r = n.index, i = e.indexOf("{", r);
		if (i < 0) continue;
		let a = 0, o = -1;
		for (let t = i; t < e.length; t++) {
			let n = e[t];
			if (n === "{") a++;
			else if (n === "}" && (a--, a === 0)) {
				o = t;
				break;
			}
		}
		o < 0 || t.push({
			symbol: n[1],
			head: e.slice(r, i).trimEnd(),
			body: e.slice(i + 1, o),
			start: r,
			end: o + 1
		});
	}
	return t;
}
function Of(e) {
	let t = Df(e.content);
	if (!t.length) return null;
	let n = e.content;
	for (let e of [...t].sort((e, t) => t.start - e.start)) n = n.slice(0, e.start) + n.slice(e.end);
	return {
		path: e.path,
		header: n.trim(),
		slots: t.map((e) => ({
			symbol: e.symbol,
			head: e.head,
			stubBody: e.body.trim()
		}))
	};
}
function kf(e, t) {
	let n = Df(e).find((e) => e.symbol === t);
	if (n) return n.body.trim();
	let r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = RegExp(`(?:export\\s+)?const\\s+${r}\\s*=[^=>{;\\n]*=>\\s*`).exec(e);
	if (i) {
		let t = i.index + i[0].length;
		if (e[t] === "{") {
			let n = 0;
			for (let r = t; r < e.length; r++) if (e[r] === "{") n++;
			else if (e[r] === "}" && (n--, n === 0)) return e.slice(t + 1, r).trim();
			return null;
		}
		let n = e.indexOf(";", t), r = e.slice(t, n < 0 ? void 0 : n).trim();
		return r ? `return ${r};` : null;
	}
	return null;
}
var Af = /^\s*import\s+(?:type\s+)?(?:[\w${},*\s]+\s+from\s+)?['"][^'"\n]+['"]\s*;?\s*$/;
function jf(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e.split("\n")) {
		if (!Af.test(r)) continue;
		let e = r.trim();
		n.has(e) || (n.add(e), t.push(e));
	}
	return t;
}
function Mf(e) {
	let t = [], n = {
		")": "(",
		"]": "[",
		"}": "{"
	}, r = null;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (r) {
			if (a === "\\") {
				i++;
				continue;
			}
			a === r && (r = null);
			continue;
		}
		if (a === "'" || a === "\"" || a === "`") {
			r = a;
			continue;
		}
		if (a === "(" || a === "[" || a === "{") {
			t.push(a);
			continue;
		}
		if ((a === ")" || a === "]" || a === "}") && t.pop() !== n[a]) return !1;
	}
	return t.length === 0 && r == null;
}
function Nf(e, t, n) {
	let r = [], i = /* @__PURE__ */ new Set();
	for (let a of e.matchAll(/^(?:export\s+)?(?:declare\s+)?(?:async\s+)?(function|class|const|let|var|type|interface|enum)\s+([A-Za-z_$][\w$]*)/gm)) {
		let o = a[1], s = a[2];
		if (t.has(s) || i.has(s)) continue;
		let c = a.index, l, u = e.indexOf("{", c), d = e.indexOf(";", c), f = e.indexOf("\n", c);
		if ((o === "function" || o === "class" || o === "interface" || o === "enum") && u >= 0 && (d < 0 || u < d)) {
			let t = 0;
			l = e.length;
			for (let n = u; n < e.length; n++) if (e[n] === "{") t++;
			else if (e[n] === "}" && (t--, t === 0)) {
				l = n + 1;
				break;
			}
		} else if (u >= 0 && d >= 0 && u < d && o !== "type") {
			let t = 0;
			l = e.length;
			for (let n = u; n < e.length; n++) if (e[n] === "{") t++;
			else if (e[n] === "}" && (t--, t === 0)) {
				l = Math.min(n + 2, e.length);
				break;
			}
		} else l = d >= 0 ? d + 1 : f >= 0 ? f : e.length;
		let p = e.slice(c, l).trim();
		if (p) {
			if (!Mf(p)) {
				n?.push(s);
				continue;
			}
			i.add(s), r.push({
				symbol: s,
				text: p
			});
		}
	}
	return r;
}
function Pf(e, t) {
	let n = [], r = [], i = jf(t).filter((t) => !e.header.includes(t));
	i.length && r.push(i.join("\n")), e.header && r.push(e.header);
	let a = new Set(e.slots.map((e) => e.symbol)), o = [], s = Nf(t, a, o).filter((t) => !e.header.includes(t.text));
	for (let e of s) r.push(e.text);
	for (let i of e.slots) {
		let e = kf(t, i.symbol);
		e ?? n.push(i.symbol);
		let a = (e ?? i.stubBody).split("\n").map((e) => e.trim() ? `  ${e.replace(/^ {0,4}/, "")}` : e).join("\n");
		r.push(`${i.head} {\n${a}\n}`);
	}
	return {
		content: `${r.join("\n\n")}\n`,
		missing: n,
		dropped: o
	};
}
function Ff(e, t) {
	return `shell-lock: ${e} — parse poison PREVENTED at the frame: dropped unbalanced declaration(s) [${t.join(", ")}] (0 tok)`;
}
function If(e, t) {
	return `shell-lock: ${e} re-emitted through deterministic frame (${t} slot${t === 1 ? "" : "s"}, draw bodies only)`;
}
function Lf(e, t) {
	return `shell-lock: ${e} — draw missing bodies [${t.join(", ")}]; stub bodies kept for those slots`;
}
//#endregion
//#region src/tier1/judgment.ts
function Rf(e) {
	return e.toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length >= 4 && ![
		"this",
		"that",
		"with",
		"from",
		"expect",
		"toequal",
		"tobe",
		"const",
		"return",
		"true",
		"false",
		"null"
	].includes(e));
}
function zf(e) {
	let t = [
		...e.feature.edgeCases ?? [],
		e.feature.description ?? "",
		...(e.feature.exports ?? []).map((e) => e.symbol),
		e.prompt
	].join("\n").toLowerCase(), n = [], r = (e.expected ?? "").trim().replace(/^["']|["']$/g, ""), i = r.length >= 2 && !/^(true|false|null|undefined)$/.test(r);
	if (i && t.includes(r.toLowerCase())) return {
		licensed: !0,
		searched: `expected literal "${r}" found in intent chain`
	};
	i && n.push(`expected literal "${r}"`);
	let a = Rf(e.caseName), o = a.filter((e) => t.includes(e)), s = a.length > 0 ? o.length === a.length : t.includes(e.caseName.toLowerCase().trim());
	n.push(a.length ? `case tokens [${a.join(", ")}] → ${o.length}/${a.length} in chain` : `case name "${e.caseName}" → ${s ? "found" : "absent"} in chain`);
	let c = s && !i;
	return {
		licensed: c,
		searched: `license search (case → edge/export → description → prompt): ${n.join("; ")} — ${c ? "chain found" : "NO licensing chain"}`
	};
}
function Bf(e) {
	return [
		"JUDGMENT GATE — the following expectation has no licensing chain to the prompt, and honest implementations keep failing it. This is a spec decision, not a bug.",
		`feature: ${e.featureId}`,
		`case: "${e.caseName}" [${e.classKey}]`,
		`assertion:\n${e.assertion}`,
		e.expected == null ? "" : `expected: ${e.expected}`,
		e.received == null ? "" : `received: ${e.received}`,
		e.exhibit ?? "",
		e.trace ?? "",
		e.licenseSearch,
		"Rule with EXACTLY this format (no prose):",
		"ACTION: amend | direct | drop",
		"INTENT: <one line — required for direct: the missing intent that licenses the expectation; otherwise leave empty>"
	].filter(Boolean).join("\n\n");
}
function Vf(e) {
	let t = /^\s*ACTION:\s*(amend|direct|drop)\s*$/im.exec(e);
	if (!t) return null;
	let n = t[1].toLowerCase(), r = /^\s*INTENT:\s*(.*)$/im.exec(e)?.[1]?.trim() || void 0;
	return n === "direct" && !r ? null : {
		action: n,
		intentText: n === "direct" ? r : void 0
	};
}
function Hf(e, t) {
	return e === "operator" ? `operator decision @ ${t}` : `llm ruling @ ${t} (provisional)`;
}
function Uf(e, t) {
	let n = e.action === "amend" ? "amend case to accept implementation behavior" : e.action === "direct" ? `direct repair — licensed intent addendum: "${e.intentText ?? ""}"` : "drop case (coverage reduced, honest)";
	return `judgment: case "${e.caseName}" — ${n} [${Hf(e.source, t)}]`;
}
//#endregion
//#region src/tier1/bornRed.ts
function Wf(e) {
	return e.features.flatMap((e) => e.stubs);
}
function Gf(e) {
	if (e.crashed) return {
		total: Math.max(e.total, 1),
		red: 1,
		vacuous: 0,
		isRed: !0
	};
	let t = e.total, n = e.failures.length;
	return {
		total: t,
		red: n,
		vacuous: Math.max(0, t - n),
		isRed: n >= 1
	};
}
function Kf(e) {
	return `born-red check: ${e.red}/${e.total} cases red (${e.vacuous} vacuous → surgery)`;
}
function qf(e) {
	return /\.(?:rejects\.)?toThrow\w*\s*\(/.test(e);
}
function Jf(e) {
	return `born-red: ${e} throw-expecting case(s) retained (undecidable vs throwing stubs — verified rejection clade)`;
}
var Yf = "case passes with no implementation — assert observable behavior", Xf = /^[A-Za-z_$][\w$]*$/;
function Zf(e) {
	return e.replace(/\\/g, "/").replace(/^\.\//, "");
}
function Qf(e) {
	let t = Zf(e), n = t.lastIndexOf("/");
	return n >= 0 ? t.slice(n + 1) : t;
}
function $f(e) {
	let t = Zf(e), n = t.lastIndexOf("/");
	return n >= 0 ? t.slice(0, n) : "";
}
function ep(e, t) {
	$f(e);
	let n = Zf(t).replace(/\.(ts|tsx|js|jsx)$/, ""), r = Qf(n);
	return $f(n), `./${r}`;
}
function tp(e, t) {
	let n = e.length, r = t.length;
	if (n === 0) return r;
	if (r === 0) return n;
	let i = Array(r + 1), a = Array(r + 1);
	for (let e = 0; e <= r; e++) i[e] = e;
	for (let o = 1; o <= n; o++) {
		a[0] = o;
		for (let n = 1; n <= r; n++) {
			let r = e[o - 1] === t[n - 1] ? 0 : 1;
			a[n] = Math.min(i[n] + 1, a[n - 1] + 1, i[n - 1] + r);
		}
		for (let e = 0; e <= r; e++) i[e] = a[e];
	}
	return i[r];
}
function np(e, t) {
	if (e === t) return !0;
	let n = e.toLowerCase(), r = t.toLowerCase();
	if (n === r) return !0;
	let i = (e) => e.replace(/(impl|fn|func|handler|export|_)+$/i, "");
	if (i(n) === i(r) && i(n).length > 0) return !0;
	if (r.startsWith(n) || n.startsWith(r)) {
		let e = n.length >= r.length ? n : r, t = n.length >= r.length ? r : n;
		if (t.length >= 2 && e.length - t.length <= 4) return !0;
	}
	let a = Math.max(1, Math.min(3, Math.floor(Math.max(n.length, r.length) / 3)));
	return tp(n, r) <= a;
}
function rp(e) {
	let t = [], n = "", r = 0, i = null;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		if (i) {
			if (n += o, o === "\\") {
				a++, a < e.length && (n += e[a]);
				continue;
			}
			o === i && (i = null);
			continue;
		}
		if (o === "\"" || o === "'" || o === "`") {
			i = o, n += o;
			continue;
		}
		if (o === "(" || o === "[" || o === "{") {
			r++, n += o;
			continue;
		}
		if (o === ")" || o === "]" || o === "}") {
			if (r--, r < 0) return null;
			n += o;
			continue;
		}
		if (o === "," && r === 0) {
			n.trim() && t.push(n.trim()), n = "";
			continue;
		}
		n += o;
	}
	return r === 0 ? (n.trim() && t.push(n.trim()), t) : null;
}
function ip(e) {
	let t = e.trim();
	if (!t) return 0;
	let n = rp(t);
	return !n || n.length === 1 && /^\.\.\./.test(n[0]) ? null : n.length;
}
function ap(e, t) {
	if (e[t] !== "(") return null;
	let n = 0, r = null;
	for (let i = t; i < e.length; i++) {
		let a = e[i];
		if (r) {
			if (a === "\\") {
				i++;
				continue;
			}
			a === r && (r = null);
			continue;
		}
		if (a === "\"" || a === "'" || a === "`") {
			r = a;
			continue;
		}
		if (a === "(") n++;
		else if (a === ")" && (n--, n === 0)) return {
			inner: e.slice(t + 1, i),
			end: i
		};
	}
	return null;
}
function op(e, t, n) {
	!Xf.test(n.symbol) || t.has(n.symbol) || (t.add(n.symbol), e.push(n));
}
function sp(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = 0, i = null, a = 0;
	for (; a < e.length;) {
		let o = e[a];
		if (i) {
			if (o === "\\") {
				a += 2;
				continue;
			}
			o === i && (i = null), a++;
			continue;
		}
		if (o === "\"" || o === "'" || o === "`") {
			i = o, a++;
			continue;
		}
		if (o === "/" && e[a + 1] === "/") {
			for (; a < e.length && e[a] !== "\n";) a++;
			continue;
		}
		if (o === "/" && e[a + 1] === "*") {
			for (a += 2; a < e.length && !(e[a] === "*" && e[a + 1] === "/");) a++;
			a += 2;
			continue;
		}
		if (o === "{") {
			r++, a++;
			continue;
		}
		if (o === "}") {
			r = Math.max(0, r - 1), a++;
			continue;
		}
		if (r !== 0) {
			a++;
			continue;
		}
		let s = e.slice(a), c = /^export\s*\{([^}]*)\}/.exec(s);
		if (c) {
			let e = c[1];
			for (let r of e.split(",")) {
				let e = r.trim();
				if (!e || e === "type") continue;
				let i = /^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)$/.exec(e);
				if (i) op(t, n, {
					symbol: i[2],
					arity: null,
					kind: "reexport"
				});
				else {
					let r = /^([A-Za-z_$][\w$]*)$/.exec(e);
					r && op(t, n, {
						symbol: r[1],
						arity: null,
						kind: "reexport"
					});
				}
			}
			a += c[0].length;
			continue;
		}
		let l = /^export\s+(?:default\s+)?(?:async\s+)?function\*?\s+([A-Za-z_$][\w$]*)\s*\(/.exec(s);
		if (l) {
			let r = l[1], i = ap(e, a + l[0].length - 1);
			op(t, n, {
				symbol: r,
				arity: i ? ip(i.inner) : null,
				kind: "function"
			}), a = i ? i.end + 1 : a + l[0].length;
			continue;
		}
		let u = /^export\s+const\s+([A-Za-z_$][\w$]*)\s*=\s*/.exec(s);
		if (u) {
			let r = u[1], i = a + u[0].length, o = e.slice(i), s = /^async\s*\(/.exec(o), c = /^\(/.exec(o), l = /^async\s+function\*?\s*(?:[A-Za-z_$][\w$]*)?\s*\(/.exec(o), d = /^function\*?\s*(?:[A-Za-z_$][\w$]*)?\s*\(/.exec(o), f = /^([A-Za-z_$][\w$]*)\s*;?/.exec(o), p = null, m = "const";
			if (s || c || l || d) {
				let t = s ?? c ?? l ?? d, n = ap(e, i + t[0].length - 1);
				p = n ? ip(n.inner) : null, m = "const-function", i = n ? n.end + 1 : i + t[0].length;
			} else f && (p = null, m = "alias", i += f[0].length);
			op(t, n, {
				symbol: r,
				arity: p,
				kind: m
			}), a = i;
			continue;
		}
		a++;
	}
	return t;
}
function cp(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = [...e].sort((e, t) => Zf(e.path).localeCompare(Zf(t.path)));
	for (let e of r) {
		let r = Zf(e.path);
		for (let i of sp(e.content)) {
			let e = `${r}::${i.symbol}`;
			n.has(e) || (n.add(e), t.push({
				file: r,
				symbol: i.symbol,
				arity: i.arity
			}));
		}
	}
	return t;
}
function lp(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [...e].sort((e, t) => Zf(e.path).localeCompare(Zf(t.path)));
	for (let e of r) {
		let r = Zf(e.path), i = sp(e.content);
		n.set(r, i);
		for (let e of i) {
			let n = {
				file: r,
				symbol: e.symbol,
				arity: e.arity,
				kind: e.kind
			}, i = t.get(e.symbol) ?? [];
			i.push(n), t.set(e.symbol, i);
		}
	}
	return {
		bySymbol: t,
		byFile: n
	};
}
function up(e) {
	return new Set(e.map((e) => e.symbol));
}
function dp(e, t, n, r, i) {
	let a = [];
	for (let [e, t] of n) for (let n of t) i.has(n.symbol) || r.has(n.symbol) || a.push({
		file: e,
		symbol: n.symbol,
		arity: n.arity,
		kind: n.kind
	});
	if (!a.length) return null;
	let o = a.filter((e) => e.file === t), s = o.length ? o : a;
	if (s.length === 1) return s[0];
	let c = s.filter((t) => np(e, t.symbol)).map((n) => ({
		c: n,
		dist: tp(e.toLowerCase(), n.symbol.toLowerCase()),
		same: n.file === t ? 0 : 1
	})).sort((e, t) => e.dist - t.dist || e.same - t.same || e.c.symbol.localeCompare(t.c.symbol));
	return !c.length || c.length > 1 && c[0].dist === c[1].dist && c[0].same === c[1].same ? null : c[0].c;
}
function fp(e, t) {
	let n = cp(t), { bySymbol: r, byFile: i } = lp(e), a = up(n), o = /* @__PURE__ */ new Set(), s = [];
	for (let e of n) {
		let t = r.get(e.symbol) ?? [], n = t.find((t) => t.file === e.file) ?? t[0];
		if (n) {
			o.add(n.symbol);
			let t = e.arity, r = n.arity;
			t != null && r != null && t !== r && s.push({
				kind: "arity-mismatch",
				symbol: e.symbol,
				file: n.file,
				stubArity: t,
				implArity: r
			});
			continue;
		}
		let c = dp(e.symbol, e.file, i, o, a);
		if (c) {
			o.add(c.symbol), s.push({
				kind: "renamed",
				stubSymbol: e.symbol,
				implSymbol: c.symbol,
				stubFile: e.file,
				implFile: c.file
			});
			continue;
		}
		s.push({
			kind: "missing",
			symbol: e.symbol,
			stubFile: e.file,
			arity: e.arity ?? null
		});
	}
	let c = {
		missing: 0,
		renamed: 1,
		"arity-mismatch": 2
	};
	return s.sort((e, t) => {
		let n = c[e.kind] - c[t.kind];
		return n === 0 ? e.kind === "missing" && t.kind === "missing" ? e.stubFile.localeCompare(t.stubFile) || e.symbol.localeCompare(t.symbol) : e.kind === "renamed" && t.kind === "renamed" ? e.stubFile.localeCompare(t.stubFile) || e.stubSymbol.localeCompare(t.stubSymbol) : e.kind === "arity-mismatch" && t.kind === "arity-mismatch" ? e.file.localeCompare(t.file) || e.symbol.localeCompare(t.symbol) : 0 : n;
	}), s;
}
function pp(e) {
	return e.endsWith("\n") ? e : `${e}\n`;
}
function mp(e, t) {
	let n = e.replace(/\s*$/, "");
	return pp(n ? `${n}\n${t}` : t);
}
function hp(e) {
	return `export function ${e}(...args: unknown[]): unknown { throw new Error('stub'); }`;
}
function gp(e, t) {
	return `export { ${e} as ${t} };`;
}
function _p(e, t) {
	let n = Zf(t);
	if (e.has(n)) return n;
	for (let t of e.keys()) if (Zf(t) === n) return t;
}
function vp(e, t, n, r) {
	if (n === r) return e;
	let i = RegExp(`(export\\s+(?:async\\s+)?function\\*?\\s+${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*)\\(([^)]*)\\)`).exec(e);
	if (!i) return null;
	let a = rp(i[2] ?? "");
	if (!a || a.some((e) => /[{[]/.test(e))) return null;
	let o;
	if (r < n) if (n - r >= 3 && a.every((e) => !/^\.\.\./.test(e))) o = [...a, "...args: unknown[]"];
	else {
		o = [...a];
		for (let e = r; e < n; e++) o.push(`_a${e}?: unknown`);
	}
	else {
		if (a.some((e) => /^\.\.\./.test(e))) return null;
		o = a.map((e, t) => {
			if (t < n || /\?/.test(e.split(":")[0] ?? "") || /=/.test(e)) return e;
			let r = /^(\s*)([A-Za-z_$][\w$]*)(\s*)(:.*)?$/.exec(e);
			return r ? `${r[1]}${r[2]}?${r[3] ?? ""}${r[4] ?? ": unknown"}` : e;
		});
	}
	let s = `${i[1]}(${o.join(", ")})`;
	return e.slice(0, i.index) + s + e.slice(i.index + i[0].length);
}
function yp(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of [...e].sort((e, t) => Zf(e.path).localeCompare(Zf(t.path)))) n.set(Zf(t.path), t.content);
	let r = [], i = cp(t).length + 2;
	for (let e = 0; e < i; e++) {
		let e = fp([...n.entries()].map(([e, t]) => ({
			path: e,
			content: t
		})), t);
		if (!e.length) break;
		let i = !1;
		for (let t of e) {
			if (t.kind === "renamed") {
				let e = _p(n, t.stubFile) ?? Zf(t.stubFile), a = n.get(e) ?? "";
				if (Zf(t.implFile) === Zf(t.stubFile)) {
					let i = gp(t.implSymbol, t.stubSymbol);
					if (a.includes(i) || RegExp(`\\bexport\\s*\\{[^}]*\\bas\\s+${t.stubSymbol}\\b`).test(a)) continue;
					n.set(e, mp(a, i)), r.push({
						path: e,
						note: `aliased ${t.implSymbol} as ${t.stubSymbol}`
					});
				} else {
					let i = ep(t.stubFile, t.implFile), o = `export { ${t.implSymbol} as ${t.stubSymbol} } from '${i}';`;
					if (a.includes(o)) continue;
					n.set(e, mp(a, o)), r.push({
						path: e,
						note: `re-exported ${t.implSymbol} as ${t.stubSymbol} from ${i}`
					});
				}
				i = !0;
				continue;
			}
			if (t.kind === "missing") {
				let e = _p(n, t.stubFile) ?? Zf(t.stubFile), a = n.get(e);
				a === void 0 && (a = "", n.set(e, a));
				let o = sp(a).filter((e) => e.symbol !== t.symbol && np(t.symbol, e.symbol)).sort((e, n) => tp(t.symbol.toLowerCase(), e.symbol.toLowerCase()) - tp(t.symbol.toLowerCase(), n.symbol.toLowerCase()) || e.symbol.localeCompare(n.symbol));
				if (o.length === 1 || o.length > 1 && tp(t.symbol.toLowerCase(), o[0].symbol.toLowerCase()) < tp(t.symbol.toLowerCase(), o[1].symbol.toLowerCase())) {
					let s = o[0].symbol, c = gp(s, t.symbol);
					if (!a.includes(c)) {
						n.set(e, mp(a, c)), r.push({
							path: e,
							note: `aliased ${s} as ${t.symbol}`
						}), i = !0;
						continue;
					}
				}
				let s = [...n.entries()].filter(([e]) => Zf(e) !== Zf(t.stubFile)).map(([e, n]) => ({
					path: e,
					hit: sp(n).find((e) => e.symbol === t.symbol)
				})).filter((e) => !!e.hit).sort((e, t) => e.path.localeCompare(t.path));
				if (s.length === 1) {
					let o = ep(t.stubFile, s[0].path), c = `export { ${t.symbol} } from '${o}';`;
					if (!a.includes(c)) {
						n.set(e, mp(a, c)), r.push({
							path: e,
							note: `re-exported ${t.symbol} from ${o}`
						}), i = !0;
						continue;
					}
				}
				let c = hp(t.symbol);
				sp(a).some((e) => e.symbol === t.symbol) || (n.set(e, mp(a, c)), r.push({
					path: e,
					note: `added missing export ${t.symbol}`
				}), i = !0);
				continue;
			}
			if (t.kind === "arity-mismatch") {
				let e = _p(n, t.file);
				if (!e) {
					r.push({
						path: t.file,
						note: `skipped arity fix for ${t.symbol}: file missing`
					});
					continue;
				}
				let a = n.get(e), o = vp(a, t.symbol, t.stubArity, t.implArity);
				if (o == null || o === a) {
					r.push({
						path: e,
						note: `skipped arity fix for ${t.symbol}: unsafe (${t.implArity}→${t.stubArity})`
					});
					continue;
				}
				n.set(e, pp(o)), r.push({
					path: e,
					note: `widened arity of ${t.symbol} ${t.implArity}→${t.stubArity}`
				}), i = !0;
			}
		}
		if (!i) break;
	}
	let a = [...n.entries()].sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => ({
		path: e,
		content: t
	})), o = /* @__PURE__ */ new Set(), s = [];
	for (let e of r) {
		let t = `${Zf(e.path)}\0${e.note}`;
		o.has(t) || (o.add(t), s.push(e));
	}
	return {
		files: a,
		fixes: s
	};
}
//#endregion
//#region src/tier1/suiteScaffoldWire.ts
var bp = /* @__PURE__ */ new Set(/* @__PURE__ */ "break.case.catch.class.const.continue.debugger.default.delete.do.else.enum.export.extends.false.finally.for.function.if.import.in.instanceof.let.new.null.return.super.switch.this.throw.true.try.typeof.undefined.var.void.while.with.yield.await.async.of.as.from.type.interface.implements.private.public.protected.readonly.static.get.set.describe.it.test.expect.beforeEach.afterEach.vi.jest.spyOn.fn".split("."));
function xp(e) {
	return e.replace(/\\/g, "/").replace(/^\.\//, "").replace(/\.(ts|tsx|js|jsx)$/, "");
}
function Sp(e, t) {
	let n = xp(e), r = xp(t), i = n.split("/").slice(0, -1), a = r.split("/").slice(0, -1);
	if (i.join("/") === a.join("/")) return `./${r.split("/").pop()}`;
	let o = i.length;
	return `${"../".repeat(o)}${r}`;
}
function Cp(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.features) for (let e of n.exports ?? []) e.symbol && e.file && !t.has(e.symbol) && t.set(e.symbol, e.file);
	let n = (e) => RegExp(`export\\s+(?:default\\s+)?(?:async\\s+)?(?:function\\*?|class|const|let|var|type|interface|enum)\\s+${e}\\b`);
	for (let r of e.features) for (let e of r.stubs ?? []) for (let r of e.content.matchAll(/export\s+(?:default\s+)?(?:async\s+)?(?:function\*?|class|const|let|var|type|interface|enum)\s+([A-Za-z_$][\w$]*)\b/g)) {
		let i = r[1];
		!t.has(i) && n(i).test(e.content) && t.set(i, e.path);
	}
	return t;
}
function wp(e, t) {
	return Cp(e).has(t);
}
function Tp(e) {
	let t = "", n = 0;
	for (; n < e.length;) {
		let r = e[n];
		if (r === "/" && e[n + 1] === "/") {
			for (t += " ", n += 2; n < e.length && e[n] !== "\n";) t += " ", n++;
			continue;
		}
		if (r === "/" && e[n + 1] === "*") {
			for (t += "  ", n += 2; n < e.length && !(e[n] === "*" && e[n + 1] === "/");) t += e[n] === "\n" ? "\n" : " ", n++;
			n < e.length && (t += "  ", n += 2);
			continue;
		}
		if (r === "\"" || r === "'" || r === "`") {
			let i = r;
			for (t += " ", n++; n < e.length && e[n] !== i;) {
				if (e[n] === "\\") {
					t += "  ", n += 2;
					continue;
				}
				t += e[n] === "\n" ? "\n" : " ", n++;
			}
			n < e.length && (t += " ", n++);
			continue;
		}
		t += r, n++;
	}
	return t;
}
function Ep(e, t) {
	let n = RegExp(`import\\s*(?:type\\s*)?\\{[^}]*\\b${t}\\b[^}]*\\}\\s*from\\s*['"][^'"]+['"]`), r = RegExp(`import\\s+${t}\\b\\s*from\\s*['"][^'"]+['"]`);
	return n.test(e) || r.test(e);
}
function Dp(e) {
	let t = Tp(e), n = /* @__PURE__ */ new Set();
	for (let e of t.matchAll(/\b([A-Za-z_$][\w$]*)\b/g)) {
		let t = e[1];
		bp.has(t) || n.add(t);
	}
	return n;
}
function Op(e, t, n) {
	let r = Cp(n);
	if (!r.size) return {
		content: e,
		injected: []
	};
	let i = Dp(e), a = [];
	for (let [t, n] of [...r.entries()].sort((e, t) => e[0].localeCompare(t[0]))) i.has(t) && (Ep(e, t) || a.push({
		symbol: t,
		file: n
	}));
	if (!a.length) return {
		content: e,
		injected: []
	};
	let o = /* @__PURE__ */ new Map();
	for (let e of a) {
		let t = o.get(e.file) ?? [];
		t.push(e.symbol), o.set(e.file, t);
	}
	let s = [], c = [];
	for (let e of [...o.keys()].sort((e, t) => e.localeCompare(t))) {
		let n = o.get(e).slice().sort((e, t) => e.localeCompare(t)), r = Sp(t, e);
		s.push(`import { ${n.join(", ")} } from '${r}';`);
		for (let e of n) c.push({
			symbol: e,
			from: r
		});
	}
	return {
		content: `${s.join("\n")}\n${e}`,
		injected: c
	};
}
//#endregion
//#region src/tier1/handlerCandidate.ts
function kp(e, t) {
	return `${e}\u0000${t}`;
}
function Ap(e, t, n) {
	return `mechanical-candidate: when classKey="${e}" and editShape="${t}" (support=${n}), apply the healed before→after transform. Admission requires mutation-oracle verification — not auto-admitted.`;
}
function jp(e, t = 3) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (!t.classKey || !t.editShape) continue;
		let e = kp(t.classKey, t.editShape), r = n.get(e) ?? [];
		r.push(t), n.set(e, r);
	}
	let r = [...n.keys()].sort(), i = [];
	for (let e of r) {
		let r = n.get(e);
		if (r.length < t) continue;
		let a = r[0].classKey, o = r[0].editShape, s = [];
		for (let e of r) e.beforeSnippet != null && e.afterSnippet != null && s.push({
			before: e.beforeSnippet,
			after: e.afterSnippet
		});
		i.push({
			classKey: a,
			editShape: o,
			support: r.length,
			draftRule: Ap(a, o, r.length),
			fixtures: s,
			status: "handler-candidate",
			ts: "1970-01-01T00:00:00.000Z"
		});
	}
	return i;
}
function Mp(e, t) {
	let n = (e) => new Set(e.match(/[A-Za-z_$][\w$]{2,}/g) ?? []), r = n(e), i = n(t), a = [...i].filter((e) => !r.has(e)).sort().slice(0, 5), o = [...r].filter((e) => !i.has(e)).sort().slice(0, 5);
	return `Δ${t.length > e.length ? "+" : t.length < e.length ? "-" : "="} +[${a.join(",")}] -[${o.join(",")}]`;
}
//#endregion
//#region src/tier1/statsAggregate.ts
function Np() {
	return {
		withPage: {
			cases: 0,
			filled: 0
		},
		withoutPage: {
			cases: 0,
			filled: 0
		}
	};
}
function Pp(e, t, n) {
	let r = t ? e.withPage : e.withoutPage;
	r.cases++, n && r.filled++;
}
function Fp(e, t) {
	let n = (e, t) => t === 0 ? 0 : Math.round(100 * e / t), r = e, i = t;
	return `substrate page: ${r.cases} cases, ${r.filled} filled (${n(r.filled, r.cases)}%) · no substrate page: ${i.cases} cases, ${i.filled} filled (${n(i.filled, i.cases)}%)`;
}
//#endregion
//#region src/tier1/errorCatalog.generated.ts
var Ip = [
	{
		id: "harness-unresolved-import",
		pattern: "^unresolved import (.+?) \\(from (.+?)\\)$",
		stratum: "mechanical-first",
		classKey: "unresolved-import|$1",
		source: "harness",
		fixture: "unresolved import ./addr (from src/calc)"
	},
	{
		id: "harness-transpile",
		pattern: "^transpile ([^:]+):",
		stratum: "mechanical-first",
		classKey: "transpile|$1",
		source: "harness",
		fixture: "transpile src/a.ts: Unexpected token"
	},
	{
		id: "harness-dynamic-eval",
		pattern: "^dynamic-eval:",
		stratum: "playbook",
		classKey: "dynamic-eval|$0",
		source: "harness",
		fixture: "dynamic-eval: eval( is forbidden in frozen tests/impls"
	},
	{
		id: "harness-stub",
		pattern: "stub: not implemented",
		stratum: "playbook",
		classKey: "runtime|stub-not-implemented",
		source: "harness",
		fixture: "stub: not implemented"
	},
	{
		id: "harness-placeholder",
		pattern: "PLACEHOLDER|__RHA_PLACEHOLDER__",
		stratum: "mechanical-first",
		classKey: "transpile|placeholder",
		source: "harness",
		fixture: "__RHA_PLACEHOLDER__ unresolved"
	},
	{
		id: "harness-crash-loading",
		pattern: "^crash while loading ",
		stratum: "mechanical-first",
		classKey: "crash|load|$0",
		source: "harness",
		fixture: "crash while loading src/a.ts:1"
	},
	{
		id: "harness-crash-exec",
		pattern: "^crash while executing ",
		stratum: "mechanical-first",
		classKey: "crash|exec|$0",
		source: "harness",
		fixture: "crash while executing case \"adds\""
	},
	{
		id: "harness-empty-draw",
		pattern: "unparseable at \"\\(empty\\)\"|unparseable:.*at \"\\(empty\\)\"|^\\(empty\\)$",
		stratum: "mechanical-first",
		classKey: "empty-draw",
		source: "harness",
		fixture: "dropped — unparseable: Unexpected end of input at \"(empty)\""
	},
	{
		id: "harness-provider-desync",
		pattern: "provider desync|desync:|model returned empty",
		stratum: "mechanical-first",
		classKey: "empty-draw",
		source: "harness",
		fixture: "model returned empty"
	},
	{
		id: "harness-boundary-fault",
		pattern: "boundary-fault|seam (?:fault|mismatch)",
		stratum: "mechanical-first",
		classKey: "boundary-fault|$0",
		source: "harness",
		fixture: "boundary-fault seam mismatch"
	},
	{
		id: "harness-vitest-surface",
		pattern: "_vitest\\.(?:it|test|describe)\\.call\\(\\.\\.\\.\\) is not a function|(?:it|test|describe)\\.(?:each|skip|todo|only) is not a function|_vitest\\.(?:it|test|describe)\\.(?:each|skip|todo|only)",
		stratum: "mechanical-first",
		classKey: "harness-vitest-surface",
		source: "harness",
		fixture: "_vitest.it.call(...) is not a function"
	},
	{
		id: "assert-not-toBe",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBe\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBe",
		source: "assertion",
		fixture: "expect(...).not.toBe failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toEqual",
		source: "assertion",
		fixture: "expect(...).not.toEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toStrictEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toStrictEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toStrictEqual",
		source: "assertion",
		fixture: "expect(...).not.toStrictEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toThrow",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toThrow\\b failed",
		stratum: "semantic-procedure",
		classKey: "throw-mismatch|not.toThrow",
		source: "assertion",
		fixture: "expect(...).not.toThrow failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toThrowError",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toThrowError\\b failed",
		stratum: "semantic-procedure",
		classKey: "throw-mismatch|not.toThrowError",
		source: "assertion",
		fixture: "expect(...).not.toThrowError failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toMatch",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toMatch\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toMatch",
		source: "assertion",
		fixture: "expect(...).not.toMatch failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toMatchObject",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toMatchObject\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toMatchObject",
		source: "assertion",
		fixture: "expect(...).not.toMatchObject failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toContain",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toContain\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toContain",
		source: "assertion",
		fixture: "expect(...).not.toContain failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toContainEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toContainEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toContainEqual",
		source: "assertion",
		fixture: "expect(...).not.toContainEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toHaveProperty",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toHaveProperty\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toHaveProperty",
		source: "assertion",
		fixture: "expect(...).not.toHaveProperty failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeDefined",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeDefined\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeDefined",
		source: "assertion",
		fixture: "expect(...).not.toBeDefined failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeUndefined",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeUndefined\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeUndefined",
		source: "assertion",
		fixture: "expect(...).not.toBeUndefined failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeNull",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeNull\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeNull",
		source: "assertion",
		fixture: "expect(...).not.toBeNull failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeTruthy",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeTruthy\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeTruthy",
		source: "assertion",
		fixture: "expect(...).not.toBeTruthy failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeFalsy",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeFalsy\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeFalsy",
		source: "assertion",
		fixture: "expect(...).not.toBeFalsy failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeGreaterThan",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeGreaterThan\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeGreaterThan",
		source: "assertion",
		fixture: "expect(...).not.toBeGreaterThan failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeGreaterThanOrEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeGreaterThanOrEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeGreaterThanOrEqual",
		source: "assertion",
		fixture: "expect(...).not.toBeGreaterThanOrEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeLessThan",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeLessThan\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeLessThan",
		source: "assertion",
		fixture: "expect(...).not.toBeLessThan failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeLessThanOrEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeLessThanOrEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeLessThanOrEqual",
		source: "assertion",
		fixture: "expect(...).not.toBeLessThanOrEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeCloseTo",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeCloseTo\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeCloseTo",
		source: "assertion",
		fixture: "expect(...).not.toBeCloseTo failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toBeInstanceOf",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toBeInstanceOf\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toBeInstanceOf",
		source: "assertion",
		fixture: "expect(...).not.toBeInstanceOf failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toHaveLength",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toHaveLength\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toHaveLength",
		source: "assertion",
		fixture: "expect(...).not.toHaveLength failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toHaveBeenCalled",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toHaveBeenCalled\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toHaveBeenCalled",
		source: "assertion",
		fixture: "expect(...).not.toHaveBeenCalled failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toHaveBeenCalledTimes",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toHaveBeenCalledTimes\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toHaveBeenCalledTimes",
		source: "assertion",
		fixture: "expect(...).not.toHaveBeenCalledTimes failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toHaveBeenCalledWith",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toHaveBeenCalledWith\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toHaveBeenCalledWith",
		source: "assertion",
		fixture: "expect(...).not.toHaveBeenCalledWith failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toHaveBeenLastCalledWith",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toHaveBeenLastCalledWith\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toHaveBeenLastCalledWith",
		source: "assertion",
		fixture: "expect(...).not.toHaveBeenLastCalledWith failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toHaveReturned",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toHaveReturned\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toHaveReturned",
		source: "assertion",
		fixture: "expect(...).not.toHaveReturned failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toHaveReturnedWith",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toHaveReturnedWith\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toHaveReturnedWith",
		source: "assertion",
		fixture: "expect(...).not.toHaveReturnedWith failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toSatisfy",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toSatisfy\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toSatisfy",
		source: "assertion",
		fixture: "expect(...).not.toSatisfy failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toMatchSnapshot",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toMatchSnapshot\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toMatchSnapshot",
		source: "assertion",
		fixture: "expect(...).not.toMatchSnapshot failed — actual: 1, expected: 2"
	},
	{
		id: "assert-not-toMatchInlineSnapshot",
		pattern: "expect\\(\\.\\.\\.\\)\\.not\\.toMatchInlineSnapshot\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|not.toMatchInlineSnapshot",
		source: "assertion",
		fixture: "expect(...).not.toMatchInlineSnapshot failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBe",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBe\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBe",
		source: "assertion",
		fixture: "expect(...).toBe failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.toEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toEqual",
		source: "assertion",
		fixture: "expect(...).toEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toStrictEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.toStrictEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toStrictEqual",
		source: "assertion",
		fixture: "expect(...).toStrictEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toThrow",
		pattern: "expect\\(\\.\\.\\.\\)\\.toThrow\\b failed",
		stratum: "semantic-procedure",
		classKey: "throw-mismatch|toThrow",
		source: "assertion",
		fixture: "expect(...).toThrow failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toThrowError",
		pattern: "expect\\(\\.\\.\\.\\)\\.toThrowError\\b failed",
		stratum: "semantic-procedure",
		classKey: "throw-mismatch|toThrowError",
		source: "assertion",
		fixture: "expect(...).toThrowError failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toMatch",
		pattern: "expect\\(\\.\\.\\.\\)\\.toMatch\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toMatch",
		source: "assertion",
		fixture: "expect(...).toMatch failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toMatchObject",
		pattern: "expect\\(\\.\\.\\.\\)\\.toMatchObject\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toMatchObject",
		source: "assertion",
		fixture: "expect(...).toMatchObject failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toContain",
		pattern: "expect\\(\\.\\.\\.\\)\\.toContain\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toContain",
		source: "assertion",
		fixture: "expect(...).toContain failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toContainEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.toContainEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toContainEqual",
		source: "assertion",
		fixture: "expect(...).toContainEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toHaveProperty",
		pattern: "expect\\(\\.\\.\\.\\)\\.toHaveProperty\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toHaveProperty",
		source: "assertion",
		fixture: "expect(...).toHaveProperty failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeDefined",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeDefined\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeDefined",
		source: "assertion",
		fixture: "expect(...).toBeDefined failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeUndefined",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeUndefined\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeUndefined",
		source: "assertion",
		fixture: "expect(...).toBeUndefined failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeNull",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeNull\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeNull",
		source: "assertion",
		fixture: "expect(...).toBeNull failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeTruthy",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeTruthy\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeTruthy",
		source: "assertion",
		fixture: "expect(...).toBeTruthy failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeFalsy",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeFalsy\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeFalsy",
		source: "assertion",
		fixture: "expect(...).toBeFalsy failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeGreaterThan",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeGreaterThan\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeGreaterThan",
		source: "assertion",
		fixture: "expect(...).toBeGreaterThan failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeGreaterThanOrEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeGreaterThanOrEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeGreaterThanOrEqual",
		source: "assertion",
		fixture: "expect(...).toBeGreaterThanOrEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeLessThan",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeLessThan\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeLessThan",
		source: "assertion",
		fixture: "expect(...).toBeLessThan failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeLessThanOrEqual",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeLessThanOrEqual\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeLessThanOrEqual",
		source: "assertion",
		fixture: "expect(...).toBeLessThanOrEqual failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeCloseTo",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeCloseTo\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeCloseTo",
		source: "assertion",
		fixture: "expect(...).toBeCloseTo failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toBeInstanceOf",
		pattern: "expect\\(\\.\\.\\.\\)\\.toBeInstanceOf\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toBeInstanceOf",
		source: "assertion",
		fixture: "expect(...).toBeInstanceOf failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toHaveLength",
		pattern: "expect\\(\\.\\.\\.\\)\\.toHaveLength\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toHaveLength",
		source: "assertion",
		fixture: "expect(...).toHaveLength failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toHaveBeenCalled",
		pattern: "expect\\(\\.\\.\\.\\)\\.toHaveBeenCalled\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toHaveBeenCalled",
		source: "assertion",
		fixture: "expect(...).toHaveBeenCalled failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toHaveBeenCalledTimes",
		pattern: "expect\\(\\.\\.\\.\\)\\.toHaveBeenCalledTimes\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toHaveBeenCalledTimes",
		source: "assertion",
		fixture: "expect(...).toHaveBeenCalledTimes failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toHaveBeenCalledWith",
		pattern: "expect\\(\\.\\.\\.\\)\\.toHaveBeenCalledWith\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toHaveBeenCalledWith",
		source: "assertion",
		fixture: "expect(...).toHaveBeenCalledWith failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toHaveBeenLastCalledWith",
		pattern: "expect\\(\\.\\.\\.\\)\\.toHaveBeenLastCalledWith\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toHaveBeenLastCalledWith",
		source: "assertion",
		fixture: "expect(...).toHaveBeenLastCalledWith failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toHaveReturned",
		pattern: "expect\\(\\.\\.\\.\\)\\.toHaveReturned\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toHaveReturned",
		source: "assertion",
		fixture: "expect(...).toHaveReturned failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toHaveReturnedWith",
		pattern: "expect\\(\\.\\.\\.\\)\\.toHaveReturnedWith\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toHaveReturnedWith",
		source: "assertion",
		fixture: "expect(...).toHaveReturnedWith failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toSatisfy",
		pattern: "expect\\(\\.\\.\\.\\)\\.toSatisfy\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toSatisfy",
		source: "assertion",
		fixture: "expect(...).toSatisfy failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toMatchSnapshot",
		pattern: "expect\\(\\.\\.\\.\\)\\.toMatchSnapshot\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toMatchSnapshot",
		source: "assertion",
		fixture: "expect(...).toMatchSnapshot failed — actual: 1, expected: 2"
	},
	{
		id: "assert-toMatchInlineSnapshot",
		pattern: "expect\\(\\.\\.\\.\\)\\.toMatchInlineSnapshot\\b failed",
		stratum: "semantic-procedure",
		classKey: "assertion|toMatchInlineSnapshot",
		source: "assertion",
		fixture: "expect(...).toMatchInlineSnapshot failed — actual: 1, expected: 2"
	},
	{
		id: "assert-generic",
		pattern: "expect\\(\\.\\.\\.\\)\\.((?:not\\.)?[A-Za-z]+) failed",
		stratum: "semantic-procedure",
		classKey: "assertion|$1",
		source: "assertion",
		fixture: "expect(...).customMatcher failed — actual: false, expected: true"
	},
	{
		id: "v8-invalid-unexpected-token",
		pattern: "Invalid or unexpected token",
		stratum: "mechanical-first",
		classKey: "crash|token|Invalid or unexpected token",
		source: "v8-syntax",
		fixture: "Invalid or unexpected token"
	},
	{
		id: "v8-unexpected-end",
		pattern: "Unexpected end of input",
		stratum: "mechanical-first",
		classKey: "crash|token|Unexpected end of input",
		source: "v8-syntax",
		fixture: "Unexpected end of input"
	},
	{
		id: "v8-unexpected-identifier",
		pattern: "Unexpected identifier",
		stratum: "mechanical-first",
		classKey: "crash|token|Unexpected identifier",
		source: "v8-syntax",
		fixture: "Unexpected identifier"
	},
	{
		id: "v8-unexpected-string",
		pattern: "Unexpected string",
		stratum: "mechanical-first",
		classKey: "crash|token|Unexpected string",
		source: "v8-syntax",
		fixture: "Unexpected string"
	},
	{
		id: "v8-unexpected-number",
		pattern: "Unexpected number",
		stratum: "mechanical-first",
		classKey: "crash|token|Unexpected number",
		source: "v8-syntax",
		fixture: "Unexpected number"
	},
	{
		id: "v8-reserved-strict",
		pattern: "Unexpected reserved word",
		stratum: "mechanical-first",
		classKey: "crash|token|Unexpected reserved word",
		source: "v8-syntax",
		fixture: "Unexpected reserved word"
	},
	{
		id: "v8-unexpected-token",
		pattern: "Unexpected token",
		stratum: "mechanical-first",
		classKey: "crash|token|Unexpected token",
		source: "v8-syntax",
		fixture: "Unexpected token '}'"
	},
	{
		id: "v8-invalid-regex",
		pattern: "Invalid regular expression",
		stratum: "mechanical-first",
		classKey: "regex-literal|$0",
		source: "v8-syntax",
		fixture: "Invalid regular expression: missing /"
	},
	{
		id: "v8-unterminated-regex",
		pattern: "Unterminated regular expression",
		stratum: "mechanical-first",
		classKey: "regex-literal|$0",
		source: "v8-syntax",
		fixture: "Unterminated regular expression literal"
	},
	{
		id: "v8-unterminated-template",
		pattern: "Unterminated template",
		stratum: "mechanical-first",
		classKey: "crash|token|Unterminated template",
		source: "v8-syntax",
		fixture: "Unterminated template"
	},
	{
		id: "v8-unterminated-string",
		pattern: "Unterminated string",
		stratum: "mechanical-first",
		classKey: "crash|token|Unterminated string",
		source: "v8-syntax",
		fixture: "Unterminated string constant"
	},
	{
		id: "v8-already-declared",
		pattern: "Identifier '([^']+)' has already been declared",
		stratum: "mechanical-first",
		classKey: "duplicate-decl|$1",
		source: "v8-syntax",
		fixture: "Identifier 'Foo' has already been declared"
	},
	{
		id: "v8-missing-paren-arglist",
		pattern: "missing \\) after argument list",
		stratum: "mechanical-first",
		classKey: "crash|token|missing ) after argument list",
		source: "v8-syntax",
		fixture: "missing ) after argument list"
	},
	{
		id: "v8-missing-catch-finally",
		pattern: "Missing catch or finally after try",
		stratum: "mechanical-first",
		classKey: "crash|token|Missing catch or finally",
		source: "v8-syntax",
		fixture: "Missing catch or finally after try"
	},
	{
		id: "v8-illegal-return",
		pattern: "Illegal return statement",
		stratum: "mechanical-first",
		classKey: "crash|token|Illegal return statement",
		source: "v8-syntax",
		fixture: "Illegal return statement"
	},
	{
		id: "v8-invalid-lhs",
		pattern: "Invalid left-hand side",
		stratum: "mechanical-first",
		classKey: "crash|token|Invalid left-hand side",
		source: "v8-syntax",
		fixture: "Invalid left-hand side in assignment"
	},
	{
		id: "v8-missing-initializer",
		pattern: "Missing initializer in (const|let) declaration",
		stratum: "mechanical-first",
		classKey: "crash|token|Missing initializer",
		source: "v8-syntax",
		fixture: "Missing initializer in const declaration"
	},
	{
		id: "v8-await-outside",
		pattern: "await is only valid in async",
		stratum: "mechanical-first",
		classKey: "crash|token|await outside async",
		source: "v8-syntax",
		fixture: "await is only valid in async functions"
	},
	{
		id: "v8-octal",
		pattern: "Octal literals are not allowed",
		stratum: "mechanical-first",
		classKey: "crash|token|Octal literals",
		source: "v8-syntax",
		fixture: "Octal literals are not allowed in strict mode"
	},
	{
		id: "v8-missing-colon",
		pattern: "missing : in conditional",
		stratum: "mechanical-first",
		classKey: "crash|token|missing colon",
		source: "v8-syntax",
		fixture: "missing : in conditional expression"
	},
	{
		id: "v8-not-defined-jest",
		pattern: "^jest is not defined",
		stratum: "mechanical-first",
		classKey: "undefined-symbol|jest",
		source: "v8-runtime",
		fixture: "jest is not defined"
	},
	{
		id: "v8-not-defined-fn",
		pattern: "^fn is not defined",
		stratum: "mechanical-first",
		classKey: "undefined-symbol|fn",
		source: "v8-runtime",
		fixture: "fn is not defined"
	},
	{
		id: "v8-not-a-function-spyOn",
		pattern: "(?:^|\\.)spyOn is not a function|vi\\.spyOn is not a function|spyOn is not a function",
		stratum: "mechanical-first",
		classKey: "is-not-a-function|spyOn",
		source: "v8-runtime",
		fixture: "spyOn is not a function"
	},
	{
		id: "v8-not-defined",
		pattern: "^([A-Za-z_$][\\w$]*) is not defined",
		stratum: "playbook",
		classKey: "undefined-symbol|$1",
		source: "v8-runtime",
		fixture: "slugify is not defined"
	},
	{
		id: "v8-before-init",
		pattern: "Cannot access '([^']+)' before initialization",
		stratum: "playbook",
		classKey: "runtime|before-init|$1",
		source: "v8-runtime",
		fixture: "Cannot access 'x' before initialization"
	},
	{
		id: "v8-not-a-function",
		pattern: "([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)*) is not a function",
		stratum: "playbook",
		classKey: "is-not-a-function|$1",
		source: "v8-runtime",
		fixture: "parse is not a function"
	},
	{
		id: "v8-nullread-undef",
		pattern: "Cannot read propert(?:y|ies) of undefined \\(reading '([^']+)'\\)",
		stratum: "playbook",
		classKey: "runtime|nullread|$1",
		source: "v8-runtime",
		fixture: "Cannot read properties of undefined (reading 'id')"
	},
	{
		id: "v8-nullread-null",
		pattern: "Cannot read propert(?:y|ies) of null \\(reading '([^']+)'\\)",
		stratum: "playbook",
		classKey: "runtime|nullread|$1",
		source: "v8-runtime",
		fixture: "Cannot read properties of null (reading 'id')"
	},
	{
		id: "v8-set-undef",
		pattern: "Cannot set propert(?:y|ies) of undefined",
		stratum: "playbook",
		classKey: "runtime|nullwrite|undefined",
		source: "v8-runtime",
		fixture: "Cannot set properties of undefined (setting 'x')"
	},
	{
		id: "v8-set-null",
		pattern: "Cannot set propert(?:y|ies) of null",
		stratum: "playbook",
		classKey: "runtime|nullwrite|null",
		source: "v8-runtime",
		fixture: "Cannot set properties of null (setting 'x')"
	},
	{
		id: "v8-not-constructor",
		pattern: "([A-Za-z_$][\\w$]*) is not a constructor",
		stratum: "playbook",
		classKey: "runtime|not-constructor|$1",
		source: "v8-runtime",
		fixture: "Foo is not a constructor"
	},
	{
		id: "v8-not-iterable",
		pattern: "([A-Za-z_$][\\w$]*) is not iterable",
		stratum: "playbook",
		classKey: "runtime|not-iterable|$1",
		source: "v8-runtime",
		fixture: "x is not iterable"
	},
	{
		id: "v8-object-not-iterable",
		pattern: "object is not iterable|is not iterable \\(cannot read",
		stratum: "playbook",
		classKey: "runtime|not-iterable|object",
		source: "v8-runtime",
		fixture: "object is not iterable (cannot read property Symbol(Symbol.iterator))"
	},
	{
		id: "v8-max-stack",
		pattern: "Maximum call stack size exceeded",
		stratum: "playbook",
		classKey: "runtime|max-stack",
		source: "v8-runtime",
		fixture: "Maximum call stack size exceeded"
	},
	{
		id: "v8-cannot-convert",
		pattern: "Cannot convert undefined or null to object",
		stratum: "playbook",
		classKey: "runtime|cannot-convert",
		source: "v8-runtime",
		fixture: "Cannot convert undefined or null to object"
	},
	{
		id: "v8-assign-const",
		pattern: "Assignment to constant variable",
		stratum: "playbook",
		classKey: "runtime|assign-const",
		source: "v8-runtime",
		fixture: "Assignment to constant variable"
	},
	{
		id: "v8-reduce-empty",
		pattern: "Reduce of empty array with no initial value",
		stratum: "playbook",
		classKey: "runtime|reduce-empty",
		source: "v8-runtime",
		fixture: "Reduce of empty array with no initial value"
	},
	{
		id: "v8-invalid-array-length",
		pattern: "Invalid array length",
		stratum: "playbook",
		classKey: "runtime|invalid-array-length",
		source: "v8-runtime",
		fixture: "Invalid array length"
	},
	{
		id: "v8-precision-range",
		pattern: "precision .* out of range|toFixed\\(\\) digits argument must",
		stratum: "playbook",
		classKey: "runtime|range|precision",
		source: "v8-runtime",
		fixture: "toFixed() digits argument must be between 0 and 100"
	},
	{
		id: "v8-in-operator",
		pattern: "Cannot use 'in' operator",
		stratum: "playbook",
		classKey: "runtime|in-operator",
		source: "v8-runtime",
		fixture: "Cannot use 'in' operator to search for 'x' in undefined"
	},
	{
		id: "v8-spread-non-iterable",
		pattern: "Found non-callable @@iterator|is not iterable \\(cannot read property Symbol",
		stratum: "playbook",
		classKey: "runtime|spread-non-iterable",
		source: "v8-runtime",
		fixture: "Found non-callable @@iterator"
	},
	{
		id: "v8-instanceof",
		pattern: "Right-hand side of 'instanceof' is not",
		stratum: "playbook",
		classKey: "runtime|instanceof",
		source: "v8-runtime",
		fixture: "Right-hand side of 'instanceof' is not an object"
	},
	{
		id: "v8-promise-cycle",
		pattern: "Chaining cycle detected for promise",
		stratum: "playbook",
		classKey: "runtime|promise-cycle",
		source: "v8-runtime",
		fixture: "Chaining cycle detected for promise #<Promise>"
	},
	{
		id: "ts-1002",
		pattern: "TS1002\\b|error TS1002\\b|Unterminated string literal\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1002",
		source: "typescript",
		fixture: "error TS1002: Unterminated string literal."
	},
	{
		id: "ts-1003",
		pattern: "TS1003\\b|error TS1003\\b|Identifier expected\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1003",
		source: "typescript",
		fixture: "error TS1003: Identifier expected."
	},
	{
		id: "ts-1005",
		pattern: "TS1005\\b|error TS1005\\b",
		stratum: "mechanical-first",
		classKey: "transpile|TS1005",
		source: "typescript",
		fixture: "error TS1005: 'Foo' expected."
	},
	{
		id: "ts-1009",
		pattern: "TS1009\\b|error TS1009\\b|Trailing comma not allowed\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1009",
		source: "typescript",
		fixture: "error TS1009: Trailing comma not allowed."
	},
	{
		id: "ts-1010",
		pattern: "TS1010\\b|error TS1010\\b|\\'\\*/\\' expected\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1010",
		source: "typescript",
		fixture: "error TS1010: '*/' expected."
	},
	{
		id: "ts-1012",
		pattern: "TS1012\\b|error TS1012\\b|Unexpected token\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1012",
		source: "typescript",
		fixture: "error TS1012: Unexpected token."
	},
	{
		id: "ts-1068",
		pattern: "TS1068\\b|error TS1068\\b|Unexpected token\\. A constructor, method,",
		stratum: "mechanical-first",
		classKey: "transpile|TS1068",
		source: "typescript",
		fixture: "error TS1068: Unexpected token. A constructor, method, accessor, or property was expected."
	},
	{
		id: "ts-1109",
		pattern: "TS1109\\b|error TS1109\\b|Expression expected\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1109",
		source: "typescript",
		fixture: "error TS1109: Expression expected."
	},
	{
		id: "ts-1128",
		pattern: "TS1128\\b|error TS1128\\b|Declaration or statement expected\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1128",
		source: "typescript",
		fixture: "error TS1128: Declaration or statement expected."
	},
	{
		id: "ts-1160",
		pattern: "TS1160\\b|error TS1160\\b|Unterminated template literal\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1160",
		source: "typescript",
		fixture: "error TS1160: Unterminated template literal."
	},
	{
		id: "ts-1161",
		pattern: "TS1161\\b|error TS1161\\b|Unterminated regular expression literal\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1161",
		source: "typescript",
		fixture: "error TS1161: Unterminated regular expression literal."
	},
	{
		id: "ts-1434",
		pattern: "TS1434\\b|error TS1434\\b|Unexpected keyword or identifier\\.",
		stratum: "mechanical-first",
		classKey: "transpile|TS1434",
		source: "typescript",
		fixture: "error TS1434: Unexpected keyword or identifier."
	},
	{
		id: "ts-2304",
		pattern: "TS2304\\b|error TS2304\\b|Cannot find name \\'",
		stratum: "playbook",
		classKey: "undefined-symbol|TS2304",
		source: "typescript",
		fixture: "error TS2304: Cannot find name 'Foo'."
	},
	{
		id: "ts-2305",
		pattern: "TS2305\\b|error TS2305\\b",
		stratum: "playbook",
		classKey: "unresolved-import|TS2305",
		source: "typescript",
		fixture: "error TS2305: Module 'Foo' has no exported member 'Bar'."
	},
	{
		id: "ts-2306",
		pattern: "TS2306\\b|error TS2306\\b",
		stratum: "semantic-procedure",
		classKey: "runtime|TS2306",
		source: "typescript",
		fixture: "error TS2306: File 'Foo' is not a module."
	},
	{
		id: "ts-2307",
		pattern: "TS2307\\b|error TS2307\\b|Cannot find module \\'",
		stratum: "playbook",
		classKey: "unresolved-import|TS2307",
		source: "typescript",
		fixture: "error TS2307: Cannot find module 'Foo' or its corresponding type declarations."
	},
	{
		id: "ts-2322",
		pattern: "TS2322\\b|error TS2322\\b",
		stratum: "semantic-procedure",
		classKey: "runtime|TS2322",
		source: "typescript",
		fixture: "error TS2322: Type 'Foo' is not assignable to type 'Bar'."
	},
	{
		id: "ts-2339",
		pattern: "TS2339\\b|error TS2339\\b",
		stratum: "semantic-procedure",
		classKey: "runtime|TS2339",
		source: "typescript",
		fixture: "error TS2339: Property 'Foo' does not exist on type 'Bar'."
	},
	{
		id: "ts-2345",
		pattern: "TS2345\\b|error TS2345\\b|Argument of type \\'",
		stratum: "semantic-procedure",
		classKey: "runtime|TS2345",
		source: "typescript",
		fixture: "error TS2345: Argument of type 'Foo' is not assignable to parameter of type 'Bar'."
	},
	{
		id: "ts-2459",
		pattern: "TS2459\\b|error TS2459\\b",
		stratum: "playbook",
		classKey: "unresolved-import|TS2459",
		source: "typescript",
		fixture: "error TS2459: Module 'Foo' declares 'Bar' locally, but it is not exported."
	},
	{
		id: "ts-2551",
		pattern: "TS2551\\b|error TS2551\\b",
		stratum: "semantic-procedure",
		classKey: "runtime|TS2551",
		source: "typescript",
		fixture: "error TS2551: Property 'Foo' does not exist on type 'Bar'. Did you mean '{2}'?"
	},
	{
		id: "ts-2552",
		pattern: "TS2552\\b|error TS2552\\b|Cannot find name \\'",
		stratum: "playbook",
		classKey: "undefined-symbol|TS2552",
		source: "typescript",
		fixture: "error TS2552: Cannot find name 'Foo'. Did you mean 'Bar'?"
	},
	{
		id: "ts-2554",
		pattern: "TS2554\\b|error TS2554\\b",
		stratum: "semantic-procedure",
		classKey: "runtime|TS2554",
		source: "typescript",
		fixture: "error TS2554: Expected Foo arguments, but got Bar."
	},
	{
		id: "ts-7006",
		pattern: "TS7006\\b|error TS7006\\b",
		stratum: "semantic-procedure",
		classKey: "runtime|TS7006",
		source: "typescript",
		fixture: "error TS7006: Parameter 'Foo' implicitly has an 'Bar' type."
	}
];
function Lp(e, t, n) {
	let r = e;
	for (let e = 1; e < t.length; e++) r = r.split("$" + e).join(t[e] ?? "");
	return r = r.split("$0").join(n.slice(0, 40)), r.startsWith("is-not-a-function|") && t[1] && (r = "is-not-a-function|" + (t[1].split(".").pop() ?? t[1])), r;
}
function Rp(e) {
	let t = e ?? "";
	if (t.trim() === "") return {
		templateId: "harness-empty-draw",
		stratum: "mechanical-first",
		classKey: "empty-draw"
	};
	let n = t.split("\n")[0] ?? "";
	for (let e of Ip) {
		let r = new RegExp(e.pattern, "i"), i = r.exec(n);
		if (i ||= r.exec(t), i) return {
			templateId: e.id,
			stratum: e.stratum,
			classKey: Lp(e.classKey, i, n)
		};
	}
	return {
		templateId: "catalog-drift",
		stratum: "catalog-drift",
		classKey: "catalog-drift"
	};
}
function zp(e) {
	return "catalog-drift: \"" + ((e ?? "").split("\n")[0] ?? "").slice(0, 120).replace(/"/g, "'") + "\" matches no template";
}
//#endregion
//#region src/tier1/solutionStrata.generated.ts
var Bp = /* @__PURE__ */ s({
	SOLUTION_STRATA: () => Vp,
	strategyOrderForClass: () => Wp
}), Vp = [
	{
		classFamily: "assertion",
		findingShare: .4,
		resolutionByStrategy: {
			draws: .5,
			"oracle-hint-repair": .35,
			surgery: .7,
			mechanical: .05,
			"lessons-repair": .25,
			reset: .1
		},
		note: "~40% of findings; ~50% resolve via draws"
	},
	{
		classFamily: "throw-mismatch",
		findingShare: .25,
		resolutionByStrategy: {
			draws: .6,
			"oracle-hint-repair": .4,
			surgery: .7,
			mechanical: .02,
			"lessons-repair": .2,
			reset: .1
		},
		note: "~25% of findings; ~60% resolve via draws"
	},
	{
		classFamily: "undefined-symbol|jest",
		findingShare: .05,
		resolutionByStrategy: {
			mechanical: .95,
			draws: 0,
			"oracle-hint-repair": 0,
			surgery: 0,
			"lessons-repair": 0,
			reset: 0
		},
		note: "mock-API mechanical only — 0% via draws"
	},
	{
		classFamily: "undefined-symbol|fn",
		findingShare: .05,
		resolutionByStrategy: {
			mechanical: .95,
			draws: 0,
			"oracle-hint-repair": 0,
			surgery: 0,
			"lessons-repair": 0,
			reset: 0
		},
		note: "mock-API mechanical only — 0% via draws"
	},
	{
		classFamily: "is-not-a-function|spyOn",
		findingShare: .05,
		resolutionByStrategy: {
			mechanical: .95,
			draws: 0,
			"oracle-hint-repair": 0,
			surgery: 0,
			"lessons-repair": 0,
			reset: 0
		},
		note: "mock-API mechanical only — 0% via draws"
	},
	{
		classFamily: "mock-api",
		findingShare: .15,
		resolutionByStrategy: {
			mechanical: .95,
			draws: 0,
			"oracle-hint-repair": 0,
			surgery: 0,
			"lessons-repair": 0,
			reset: 0
		},
		note: "aggregate mock-API family (~15% findings, 0% draws)"
	},
	{
		classFamily: "transpile",
		findingShare: .08,
		resolutionByStrategy: {
			"lessons-repair": .55,
			mechanical: .4,
			surgery: .7,
			"oracle-hint-repair": .25,
			draws: .15,
			reset: .1
		},
		note: "~8% of findings; ~55% via lessons-repair"
	},
	{
		classFamily: "undefined-symbol",
		findingShare: .1,
		resolutionByStrategy: {
			mechanical: .7,
			"oracle-hint-repair": .4,
			draws: .3,
			"lessons-repair": .25,
			surgery: .7,
			reset: .1
		}
	},
	{
		classFamily: "is-not-a-function",
		findingShare: .05,
		resolutionByStrategy: {
			mechanical: .2,
			"oracle-hint-repair": .45,
			draws: .4,
			surgery: .7,
			"lessons-repair": .2,
			reset: .1
		}
	},
	{
		classFamily: "regex-literal",
		findingShare: .03,
		resolutionByStrategy: {
			mechanical: .8,
			surgery: .7,
			"lessons-repair": .3,
			draws: .1,
			"oracle-hint-repair": .2,
			reset: .05
		}
	},
	{
		classFamily: "empty-draw",
		findingShare: .04,
		resolutionByStrategy: {
			mechanical: .6,
			reset: .2,
			draws: 0,
			surgery: .4,
			"oracle-hint-repair": 0,
			"lessons-repair": .1
		},
		note: "empty draws skip model attempts; clade/template first"
	},
	{
		classFamily: "runtime",
		findingShare: .08,
		resolutionByStrategy: {
			"oracle-hint-repair": .4,
			draws: .35,
			surgery: .7,
			mechanical: .1,
			"lessons-repair": .25,
			reset: .15
		}
	},
	{
		classFamily: "crash",
		findingShare: .05,
		resolutionByStrategy: {
			mechanical: .5,
			surgery: .7,
			"lessons-repair": .3,
			draws: .15,
			"oracle-hint-repair": .2,
			reset: .1
		}
	},
	{
		classFamily: "catalog-drift",
		findingShare: 0,
		resolutionByStrategy: {
			surgery: .7,
			reset: .3,
			draws: .1,
			mechanical: 0,
			"oracle-hint-repair": .05,
			"lessons-repair": .05
		},
		note: "tripwire residual — escalate only after catalog miss"
	}
], Hp = [
	"mechanical",
	"oracle-hint-repair",
	"lessons-repair",
	"draws",
	"surgery",
	"reset"
];
function Up(e) {
	if (!e) return;
	let t = Vp.find((t) => t.classFamily === e);
	if (t) return t;
	let n = e.split("|")[0], r = Vp.find((e) => e.classFamily === n);
	if (r) return r;
	if (e === "undefined-symbol|jest" || e === "undefined-symbol|fn" || e === "is-not-a-function|spyOn") return Vp.find((e) => e.classFamily === "mock-api");
}
function Wp(e) {
	let t = Up(e);
	if (!t) return [...Hp];
	let n = t.resolutionByStrategy;
	return [...Hp].sort((e, t) => (n[t] ?? 0) - (n[e] ?? 0));
}
//#endregion
//#region src/tier1/substrate.ts
function Gp(e) {
	return e === "crash" || e === "duplicate-decl" || e === "regex-literal";
}
function Kp(e) {
	return e.kind === "assertion" ? e.detail.expected == null && e.detail.received == null ? null : `assertion diff (${e.detail.matcher ?? "matcher"}): expected ${e.detail.expected ?? "(missing)"} , received ${e.detail.received ?? "(missing)"}` : e.kind === "throw-mismatch" ? `throw-mismatch: expected ${e.detail.expectedThrow === !1 ? "no-throw" : "throw"} vs actual ${e.detail.threw ? `threw: ${e.detail.thrownMessage ?? e.detail.received ?? "(unknown)"}` : "no-throw"}` + (e.detail.expected == null ? "" : ` (matcher expected: ${e.detail.expected})`) : null;
}
function qp(e) {
	return nm("__suite__", e).classKey;
}
function Jp(e, t, n) {
	let r = e.detail.file;
	if (!r) return !1;
	let i = n ? [...t, n] : t, a = i.find((e) => e.path === r) ?? i.find((e) => fm(e.path) === fm(r));
	if (!a) return !1;
	let o = e.detail.symbol;
	return !o || RegExp(`\\b${o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(a.content);
}
var Yp = /^(undefined-symbol\|(jest|fn)|is-not-a-function\|spyOn)$/;
function Xp(e) {
	return e ? Yp.test(e) || e === "empty-draw" : !1;
}
function Zp(e, t) {
	if (!e || !/^undefined-symbol\|/.test(e)) return !1;
	let n = e.slice(17);
	return !n || n === "jest" || n === "fn" ? !1 : bm(t, n) != null;
}
function Qp(e) {
	let t = Math.max(0, Math.floor(e));
	return `${t} empty draw${t === 1 ? "" : "s"}`;
}
function $p(e) {
	let t = e ?? "";
	return !!(/unparseable at "\(empty\)"/i.test(t) || /unparseable:.*at "\(empty\)"/i.test(t) || /^model returned empty$/i.test(t.trim()) || t.trim() === "" || t.trim() === "(empty)");
}
function em(e, t) {
	let n = Rp(t);
	return {
		...e,
		templateId: n.templateId,
		stratum: n.stratum
	};
}
function tm(e) {
	let t = e.split("|")[0] ?? "runtime";
	return [
		"unresolved-import",
		"undefined-symbol",
		"is-not-a-function",
		"transpile",
		"regex-literal",
		"duplicate-decl",
		"assertion",
		"throw-mismatch",
		"runtime",
		"crash",
		"empty-draw",
		"catalog-drift"
	].includes(t) ? t : "runtime";
}
function nm(e, t) {
	return em(rm(e, t), t);
}
function rm(e, t) {
	let n = t.split("\n")[0];
	if ($p(t)) return {
		kind: "empty-draw",
		classKey: "empty-draw",
		name: e,
		message: t,
		detail: {}
	};
	let r = cd(t);
	if (r) {
		let n = t.split("\n").filter((e) => !/^\s*at\s/.test(e) && !/^crash while executing /.test(e) && !/^crash while loading /.test(e)).join("\n").trim(), i = n ? nm(e, n) : null, a = r.localLine == null ? r.caseName ? r.module.endsWith(".test") || /tests?\//.test(r.module) ? r.module.endsWith(".ts") ? r.module : `${r.module}.ts` : void 0 : r.module !== "(unknown)" && r.module !== "(suite)" ? r.module.endsWith(".ts") ? r.module : `${r.module}.ts` : void 0 : r.module.endsWith(".ts") || r.module.endsWith(".js") ? r.module : `${r.module}.ts`;
		return i && i.kind !== "runtime" && i.kind !== "crash" ? {
			...i,
			message: t,
			detail: {
				...i.detail,
				file: i.detail.file ?? a,
				caseName: r.caseName ?? void 0
			}
		} : {
			kind: "crash",
			classKey: r.localLine == null ? r.caseName ? `crash|exec|${r.caseName.slice(0, 40)}` : `crash|exec|${r.module.slice(0, 40)}` : `crash|load|${(a ?? r.module).slice(0, 40)}`,
			name: e,
			message: t,
			detail: {
				file: a,
				caseName: r.caseName ?? void 0
			}
		};
	}
	if (/^dynamic-eval:/.test(n)) return {
		kind: "runtime",
		classKey: `dynamic-eval|${n.replace(/^dynamic-eval:\s*/, "").slice(0, 40)}`,
		name: e,
		message: t,
		detail: {}
	};
	let i = /^unresolved import (.+?) \(from (.+?)\)$/.exec(n);
	if (i) return {
		kind: "unresolved-import",
		classKey: `unresolved-import|${i[1]}`,
		name: e,
		message: t,
		detail: {
			spec: i[1],
			importer: i[2]
		}
	};
	if (i = /^transpile ([^:]+):/.exec(n), i) return {
		kind: "transpile",
		classKey: `transpile|${i[1]}`,
		name: e,
		message: t,
		detail: { file: i[1] }
	};
	if (i = /expect\(\.\.\.\)\.((?:not\.)?[A-Za-z]+) failed/.exec(n), i) {
		let r = i[1], a = r.includes("toThrow") ? "throw-mismatch" : "assertion", o = /actual:\s*(.*?)(?:,\s*expected:|$)/.exec(n), s = /,\s*expected:\s*(.*)$/.exec(n), c = o ? o[1].trim() : void 0, l = {
			matcher: r,
			expected: s ? s[1].trim() : void 0,
			received: c
		};
		return a === "throw-mismatch" && (l.expectedThrow = !r.startsWith("not."), c && c !== "undefined" && c !== "(resolved)" ? (l.threw = !0, l.thrownMessage = c) : l.threw = !1), {
			kind: a,
			classKey: `${a}|${r}`,
			name: e,
			message: t,
			detail: l
		};
	}
	if (i = /^([A-Za-z_$][\w$]*) is not defined/.exec(n), i) return {
		kind: "undefined-symbol",
		classKey: `undefined-symbol|${i[1]}`,
		name: e,
		message: t,
		detail: { symbol: i[1] }
	};
	if (i = /\(0\s*,\s*([A-Za-z_$][\w$]*)\)\s+is not a function/.exec(n), i) return {
		kind: "is-not-a-function",
		classKey: `is-not-a-function|${i[1]}`,
		name: e,
		message: t,
		detail: { symbol: i[1] }
	};
	if (i = /([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*) is not a function/.exec(n), i) {
		let n = i[1].split(".").pop();
		return {
			kind: "is-not-a-function",
			classKey: `is-not-a-function|${n}`,
			name: e,
			message: t,
			detail: { symbol: n }
		};
	}
	if (i = /Cannot read propert(?:y|ies) of (?:undefined|null) \(reading '([^']+)'\)/.exec(n), i) return {
		kind: "runtime",
		classKey: `runtime|nullread|${i[1]}`,
		name: e,
		message: t,
		detail: { symbol: i[1] }
	};
	if (i = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(n), i) return {
		kind: "duplicate-decl",
		classKey: `duplicate-decl|${i[1]}`,
		name: e,
		message: t,
		detail: { symbol: i[1] }
	};
	if (/Invalid regular expression/i.test(n)) return {
		kind: "regex-literal",
		classKey: `regex-literal|${n.slice(0, 40)}`,
		name: e,
		message: t,
		detail: {}
	};
	if (/Invalid or unexpected token|Unexpected token|Unexpected end of input|Unexpected identifier/i.test(n)) return {
		kind: "crash",
		classKey: `crash|token|${n.slice(0, 40)}`,
		name: e,
		message: t,
		detail: {}
	};
	if (e === "__suite__") return {
		kind: "crash",
		classKey: "crash|suite",
		name: e,
		message: t,
		detail: {}
	};
	let a = Rp(t);
	return a.templateId === "catalog-drift" ? {
		kind: "catalog-drift",
		classKey: "catalog-drift",
		name: e,
		message: t,
		detail: {}
	} : {
		kind: tm(a.classKey),
		classKey: a.classKey,
		name: e,
		message: t,
		detail: {}
	};
}
function im(e, t) {
	if (e.length === 0) return {
		status: "refused",
		reason: "zero candidates"
	};
	if (e.length > 4) return {
		status: "refused",
		reason: `>4 candidates (${e.length})`
	};
	let n = e.map((e) => ({
		c: e,
		fit: t(e)
	})), r = (e, t) => e.parseClean === t.parseClean ? e.filesTouched === t.filesTouched ? e.pathOrderKey < t.pathOrderKey ? -1 : +(e.pathOrderKey > t.pathOrderKey) : e.filesTouched - t.filesTouched : e.parseClean ? -1 : 1;
	n.sort((e, t) => r(e.fit, t.fit));
	let i = n[0], a = n.filter((e) => r(e.fit, i.fit) === 0);
	return a.length > 1 ? {
		status: "refused",
		reason: `fitness tie among ${a.length} candidates`
	} : {
		status: "picked",
		winner: i.c
	};
}
function am(e) {
	if (e == null) return !1;
	let t = e.trim();
	if (t === "true" || t === "false" || t === "null" || /^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(t)) return !0;
	if (t.length >= 2) {
		let e = t[0];
		if ((e === "\"" || e === "'") && t[t.length - 1] === e) {
			if (e === "\"") try {
				return JSON.parse(t), !0;
			} catch {
				return !1;
			}
			return !0;
		}
	}
	return !1;
}
function om(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function sm(e) {
	let t = e.trim();
	if (t.length >= 2 && (t[0] === "\"" || t[0] === "'") && t[t.length - 1] === t[0]) {
		let e = t.slice(1, -1);
		return [`"${e}"`, `'${e}'`];
	}
	return [t];
}
function cm(e, t) {
	let n = e.trim();
	if ((t.startsWith("'") || t.startsWith("\"")) && (n.startsWith("\"") || n.startsWith("'")) && n.length >= 2) {
		let e = t[0];
		return `${e}${n.slice(1, -1)}${e}`;
	}
	return n;
}
function lm(e, t) {
	let n = t.trim(), r = [], i = /^(true|false|null|-?\d+(\.\d+)?([eE][+-]?\d+)?)$/.test(n);
	for (let t of e) if (i) {
		let e = RegExp(`(?<![A-Za-z0-9_$])${om(n)}(?![A-Za-z0-9_$])`, "g"), i;
		for (; (i = e.exec(t.content)) !== null;) r.push({
			path: t.path,
			index: i.index,
			form: i[0],
			content: t.content
		});
	} else {
		let e = /* @__PURE__ */ new Set();
		for (let i of sm(n)) {
			let n = 0;
			for (; n <= t.content.length;) {
				let a = t.content.indexOf(i, n);
				if (a < 0) break;
				e.has(a) || (e.add(a), r.push({
					path: t.path,
					index: a,
					form: i,
					content: t.content
				})), n = a + i.length;
			}
		}
	}
	return r;
}
function um(e, t) {
	let n = e.detail.matcher ?? "";
	if (e.kind !== "assertion" || !(n === "toBe" || e.classKey === "assertion|toBe")) return null;
	let r = e.detail.received, i = e.detail.expected;
	if (!am(r) || !am(i)) return null;
	let a = lm(t, r);
	if (a.length === 0) return null;
	if (a.length > 1) return {
		fix: null,
		status: "refused",
		reason: "ambiguous literal occurrence"
	};
	let o = a[0], s = cm(i, o.form), c = o.content.slice(0, o.index) + s + o.content.slice(o.index + o.form.length);
	return c === o.content ? null : kd(c) == null ? {
		status: "fixed",
		fix: {
			path: o.path,
			content: c,
			note: `spec-constant: replaced received ${o.form} → ${s} in ${o.path} (0 tok)`,
			classKey: e.classKey
		}
	} : {
		fix: null,
		status: "refused",
		reason: "spec-constant replace not parse-clean"
	};
}
var dm = (e) => e.toLowerCase().replace(/[-_]/g, ""), fm = (e) => e.replace(/\.(ts|js|mjs|cjs)$/, ""), pm = (e) => e.replace(/\.(ts|js|mjs|cjs)$/, "");
function mm(e, t) {
	let n = pm(t);
	return e.find((e) => fm(e.path) === n) ?? e.find((e) => e.path === t) ?? e.find((e) => fm(e.path).endsWith(`/${n.split("/").pop()}`));
}
function hm(e, t) {
	let n = pm(e).split("/").slice(0, -1);
	if (n.join("/") === t.split("/").slice(0, -1).join("/")) return `./${t.split("/").pop()}`;
	let r = n.length;
	return `${"../".repeat(r)}${t}`;
}
function gm(e, t, n) {
	for (let r of ["'", "\""]) {
		let i = `from ${r}${t}${r}`;
		if (e.includes(i)) return e.split(i).join(`from ${r}${n}${r}`);
		let a = `import ${r}${t}${r}`;
		if (e.includes(a)) return e.split(a).join(`import ${r}${n}${r}`);
	}
	return null;
}
function _m(e) {
	return e.status === "catalog-drift" ? "catalog-drift" : e.status === "cataloged" || e.status === "no-handler" ? `cataloged (stratum: ${e.stratum ?? e.reason?.match(/stratum:\s*([^)]+)/)?.[1]?.trim() ?? "unknown"})` : e.status;
}
var vm = /* @__PURE__ */ new Set([
	"unresolved-import",
	"undefined-symbol",
	"regex-literal",
	"duplicate-decl",
	"transpile",
	"crash"
]);
function ym(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = 0, i = null, a = 0, o = (e) => {
		n.has(e) || (n.add(e), t.push(e));
	};
	for (; a < e.length;) {
		let t = e[a];
		if (i) {
			if (t === "\\") {
				a += 2;
				continue;
			}
			t === i && (i = null), a++;
			continue;
		}
		if (t === "\"" || t === "'" || t === "`") {
			i = t, a++;
			continue;
		}
		if (t === "/" && e[a + 1] === "/") {
			for (; a < e.length && e[a] !== "\n";) a++;
			continue;
		}
		if (t === "/" && e[a + 1] === "*") {
			for (a += 2; a < e.length && !(e[a] === "*" && e[a + 1] === "/");) a++;
			a += 2;
			continue;
		}
		if (t === "{") {
			r++, a++;
			continue;
		}
		if (t === "}") {
			r = Math.max(0, r - 1), a++;
			continue;
		}
		if (r !== 0) {
			a++;
			continue;
		}
		let n = e.slice(a), s = /^(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:function\*?|class|const|let|var|type|interface|enum)\s+([A-Za-z_$][\w$]*)/.exec(n);
		if (s) {
			o(s[1]), a += s[0].length;
			continue;
		}
		a++;
	}
	return t;
}
function bm(e, t) {
	let n = RegExp(`export\\s+(?:default\\s+)?(?:async\\s+)?(?:function\\*?|class|const|let|var|type|interface|enum)\\s+${t}\\b`);
	for (let n of e.features) for (let e of n.exports) if (e.symbol === t) return e.file;
	for (let t of e.features) for (let e of t.stubs) if (n.test(e.content)) return e.path;
	return null;
}
function xm(e, t) {
	let n = 0, r = null, i = 0;
	for (; i < e.length;) {
		let a = e[i];
		if (r) {
			if (a === "\\") {
				i += 2;
				continue;
			}
			a === r && (r = null), i++;
			continue;
		}
		if (a === "\"" || a === "'" || a === "`") {
			r = a, i++;
			continue;
		}
		if (a === "/" && e[i + 1] === "/") {
			for (; i < e.length && e[i] !== "\n";) i++;
			continue;
		}
		if (a === "/" && e[i + 1] === "*") {
			for (i += 2; i < e.length && !(e[i] === "*" && e[i + 1] === "/");) i++;
			i += 2;
			continue;
		}
		if (a === "{") {
			n++, i++;
			continue;
		}
		if (a === "}") {
			n = Math.max(0, n - 1), i++;
			continue;
		}
		if (n !== 0) {
			i++;
			continue;
		}
		let o = e.slice(i), s = /^(export\s+)?(?:default\s+)?(?:async\s+)?(function\*?|class|const|let|var)\s+([A-Za-z_$][\w$]*)/.exec(o);
		if (s && s[3] === t) {
			let t = i, n = s[2];
			if (s[1], i += s[0].length, n === "class" || n.startsWith("function")) {
				for (; i < e.length && e[i] !== "{";) {
					if (e[i] === "\"" || e[i] === "'" || e[i] === "`") {
						let t = e[i];
						for (i++; i < e.length && e[i] !== t;) e[i] === "\\" && i++, i++;
						i++;
						continue;
					}
					i++;
				}
				if (e[i] === "{") {
					let t = 0;
					for (; i < e.length; i++) {
						let n = e[i];
						if (n === "\"" || n === "'" || n === "`") {
							let t = n;
							for (i++; i < e.length && e[i] !== t;) e[i] === "\\" && i++, i++;
							continue;
						}
						if (n === "{") t++;
						else if (n === "}" && (t--, t === 0)) {
							i++;
							break;
						}
					}
				}
			} else {
				let t = 0;
				for (; i < e.length;) {
					let n = e[i];
					if (n === "\"" || n === "'" || n === "`") {
						let t = n;
						for (i++; i < e.length && e[i] !== t;) e[i] === "\\" && i++, i++;
						i++;
						continue;
					}
					if (n === "{") t++;
					else if (n === "}") t = Math.max(0, t - 1);
					else if (t === 0 && (n === ";" || n === "\n")) {
						i++;
						break;
					}
					i++;
				}
			}
			for (; i < e.length && (e[i] === "\n" || e[i] === ";");) i++;
			return e.slice(0, t) + e.slice(i);
		}
		i++;
	}
	return null;
}
function Sm(e, t, n, r) {
	return RegExp(`import\\s*(?:type\\s*)?\\{[^}]*\\b${t}\\b[^}]*\\}\\s*from\\s*['"]${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}['"]`).test(e) ? r && !RegExp(`export\\s*\\{[^}]*\\b${t}\\b`).test(e) ? `export { ${t} };\n${e}` : e : r ? `export { ${t} } from '${n}';\n${e}` : `import { ${t} } from '${n}';\n${e}`;
}
function Cm(e, t, n) {
	let r = e.detail.symbol;
	if (!r || !/^[A-Za-z_$][\w$]*$/.test(r)) return null;
	let i = n.content, a = RegExp(`\\b([A-Za-z_$][\\w$]*)\\s*\\.\\s*${r}\\s*\\(`).exec(i), o = null;
	if (a) {
		let e = a[1], t = RegExp(`(?:const|let|var)\\s+${e}\\s*=\\s*(?:await\\s+)?new\\s+([A-Za-z_$][\\w$]*)\\s*\\(`).exec(i);
		t ? o = {
			kind: "instance",
			klass: t[1]
		} : /^[A-Z]/.test(e) && (o = {
			kind: "static",
			klass: e
		});
	} else RegExp(`(?:^|[^.\\w$])${r}\\s*\\(`).test(i) && (o = { kind: "bare" });
	if (!o) return null;
	let s = RegExp(`(?:^|\\n)[ \\t]*(?:export\\s+)?(?:async\\s+)?function\\s+${r}\\b|(?:^|\\n)[ \\t]*(?:export\\s+)?const\\s+${r}\\s*=`), c = (e) => RegExp(`(?:^|\\n)[ \\t]*export\\s+(?:default\\s+)?class\\s+${e}\\b`), l = RegExp(`\\n[ \\t]+(?:public\\s+|private\\s+|protected\\s+)?(?:static\\s+)?(?:async\\s+)?${r}\\s*\\(`), u = (e, t) => {
		let n = e.slice(e.search(c(t))), r = /constructor\s*\(([^)]*)\)/.exec(n);
		if (!r) return !0;
		let i = r[1].trim();
		return i === "" || /^\.\.\./.test(i) || /=/.test(i.split(",")[0] ?? "");
	}, d = (e) => `member-conformance: ${e} (exact-name delegation, 0 tok)`, f = (t, n, r) => ({
		status: "fixed",
		fix: {
			path: t.path,
			content: `${t.content}\n// SET 61 — mechanical member conformance (0 tok)\n${n}\n`,
			note: d(r),
			classKey: e.classKey
		},
		fixes: void 0
	});
	if (o.kind === "instance" || o.kind === "static") {
		let e = o.klass, n = t.filter((t) => c(e).test(t.content));
		if (n.length !== 1) return {
			fix: null,
			status: "refused",
			reason: `class ${e} declared in ${n.length} files`
		};
		let i = n[0];
		if (o.kind === "instance") {
			if (s.test(i.content)) return f(i, `(${e}.prototype as unknown as Record<string, unknown>)["${r}"] = function (...args: unknown[]) { return (${r} as unknown as (...a: unknown[]) => unknown)(...args); };`, `prototype ${e}.${r} → module ${r} (same file)`);
			let n = t.filter((e) => e.path !== i.path && s.test(e.content) && RegExp(`export\\s+(?:async\\s+)?(?:function|const)\\s+${r}\\b`).test(e.content));
			return n.length === 1 ? f(i, `import { ${r} as __rha61_${r} } from '${hm(fm(i.path), fm(n[0].path))}';\n(${e}.prototype as unknown as Record<string, unknown>)["${r}"] = function (...args: unknown[]) { return (__rha61_${r} as unknown as (...a: unknown[]) => unknown)(...args); };`, `prototype ${e}.${r} → ${n[0].path} export ${r}`) : n.length > 1 ? {
				fix: null,
				status: "refused",
				reason: `ambiguous: ${n.length} exported '${r}' donors`
			} : l.test(i.content) === !1 ? {
				fix: null,
				status: "refused",
				reason: `no exact-name donor for '${r}'`
			} : null;
		}
		return s.test(i.content) ? f(i, `(${e} as unknown as Record<string, unknown>)["${r}"] = function (...args: unknown[]) { return (${r} as unknown as (...a: unknown[]) => unknown)(...args); };`, `static ${e}.${r} → module ${r}`) : l.test(i.content) && u(i.content, e) ? f(i, `(${e} as unknown as Record<string, unknown>)["${r}"] = function (...args: unknown[]) { return ((new ${e}()) as unknown as Record<string, (...a: unknown[]) => unknown>)["${r}"](...args); };`, `static ${e}.${r} → instance method (zero-arg ctor)`) : {
			fix: null,
			status: "refused",
			reason: `no provable donor for static ${e}.${r}`
		};
	}
	let p = t.filter((e) => /(?:^|\n)[ \t]*export\s+(?:default\s+)?class\s+[A-Za-z_$][\w$]*/.test(e.content) && l.test(e.content));
	if (p.length !== 1) return p.length === 0 ? {
		fix: null,
		status: "refused",
		reason: `no exact-name donor for bare '${r}'`
	} : {
		fix: null,
		status: "refused",
		reason: `ambiguous: ${p.length} class donors for '${r}'`
	};
	let m = p[0], h = /(?:^|\n)[ \t]*export\s+(?:default\s+)?class\s+([A-Za-z_$][\w$]*)/.exec(m.content)?.[1];
	return !h || !u(m.content, h) ? {
		fix: null,
		status: "refused",
		reason: "donor class constructor not provably zero-arg"
	} : f(m, `export const ${r} = (...args: unknown[]) => (((new ${h}()) as unknown as Record<string, (...a: unknown[]) => unknown>)["${r}"])(...args);`, `module ${r} → ${h}.${r} (zero-arg ctor)`);
}
function wm(e, t, n, r) {
	if (e.kind === "empty-draw" || e.classKey === "empty-draw") return {
		fix: null,
		status: "cataloged",
		stratum: "mechanical-first",
		reason: "cataloged (stratum: mechanical-first) — empty-draw routes to clade template, not model"
	};
	if (!Xp(e.classKey)) {
		if (e.kind === "assertion") {
			let n = um(e, t);
			if (n) return n;
			let r = Rp(e.message);
			return r.templateId === "catalog-drift" || e.templateId === "catalog-drift" ? {
				fix: null,
				status: "catalog-drift",
				stratum: "catalog-drift",
				reason: zp(e.message)
			} : {
				fix: null,
				status: "cataloged",
				stratum: r.stratum === "catalog-drift" ? "semantic-procedure" : r.stratum,
				reason: `cataloged (stratum: ${r.stratum})`
			};
		} else if (!vm.has(e.kind) && e.kind !== "is-not-a-function") {
			let t = Rp(e.message);
			return t.templateId === "catalog-drift" || e.kind === "catalog-drift" || e.templateId === "catalog-drift" ? {
				fix: null,
				status: "catalog-drift",
				stratum: "catalog-drift",
				reason: zp(e.message)
			} : {
				fix: null,
				status: "cataloged",
				stratum: t.stratum === "catalog-drift" ? "semantic-procedure" : t.stratum,
				reason: `cataloged (stratum: ${t.stratum})`
			};
		} else if (!vm.has(e.kind) && e.kind === "is-not-a-function" && !Xp(e.classKey)) {
			let r = Cm(e, t, n);
			if (r) return r;
			let i = Rp(e.message);
			return {
				fix: null,
				status: "cataloged",
				stratum: i.stratum === "catalog-drift" ? "playbook" : i.stratum,
				reason: `cataloged (stratum: ${i.stratum === "catalog-drift" ? "playbook" : i.stratum})`
			};
		}
	}
	let i = [...t, n];
	if (e.kind === "duplicate-decl" && e.detail.symbol) {
		let n = e.detail.symbol, i = t.filter((e) => ym(e.content).includes(n));
		if (i.length < 2) return {
			fix: null,
			status: "refused",
			reason: "identifier not declared in ≥2 modules"
		};
		let a = bm(r, n);
		if (!a) return {
			fix: null,
			status: "refused",
			reason: "no stub owner for identifier"
		};
		let o = fm(a);
		if (!t.find((e) => fm(e.path) === o || e.path === a)) return {
			fix: null,
			status: "refused",
			reason: "owner module not in artifact"
		};
		let s = [];
		for (let t of i) {
			if (fm(t.path) === o) continue;
			let r = RegExp(`export\\s+(?:default\\s+)?(?:async\\s+)?(?:function\\*?|class|const|let|var)\\s+${n}\\b`).test(t.content), i = xm(t.content, n);
			if (i == null || i === t.content) return {
				fix: null,
				status: "refused",
				reason: "could not strip non-owner redeclaration"
			};
			let a = hm(fm(t.path), o), c = Sm(i, n, a, r);
			s.push({
				path: t.path,
				content: c,
				note: `stripped duplicate '${n}' in ${t.path}; rewired to import from '${a}'`,
				classKey: e.classKey
			});
		}
		return s.length ? {
			status: "fixed",
			fix: s[0],
			fixes: s
		} : {
			fix: null,
			status: "refused",
			reason: "no non-owner redeclaration to strip"
		};
	}
	if (e.kind === "unresolved-import" && e.detail.spec && e.detail.importer) {
		let r = dm(e.detail.spec.replace(/^(\.\.?\/)+/, "").replace(/\.(ts|js)$/, "").split("/").pop() ?? ""), a = [...new Set(t.map((e) => fm(e.path)).filter((e) => dm(e.split("/").pop() ?? "") === r))].sort((e, t) => e.localeCompare(t));
		if (a.length === 0) return {
			fix: null,
			status: "refused",
			reason: "no matching export module"
		};
		let o = mm(i, e.detail.importer) ?? (/\.test\b|tests?\//i.test(e.detail.importer) ? i.find((e) => /\.test\.(ts|js)$/.test(e.path) || e.path === n.path) : void 0);
		if (!o) return {
			fix: null,
			status: "refused",
			reason: "importer file not in artifact"
		};
		let s = fm(o.path), c = [];
		for (let t of a) {
			let n = hm(s, t), r = gm(o.content, e.detail.spec, n);
			r == null || r === o.content || c.push({ fix: {
				path: o.path,
				content: r,
				note: `rewired import '${e.detail.spec}' → '${n}' in ${o.path}`,
				classKey: e.classKey
			} });
		}
		if (c.length === 0) return {
			fix: null,
			status: "refused",
			reason: "import spec rewrite failed"
		};
		if (c.length > 4) return {
			fix: null,
			status: "refused",
			reason: `ambiguous export module (>4 candidates: ${c.length})`,
			candidateSites: a
		};
		let l = im(c, (e) => ({
			parseClean: kd(e.fix.content) == null,
			filesTouched: 1,
			pathOrderKey: fm(e.fix.path)
		}));
		return l.status === "refused" ? {
			fix: null,
			status: "refused",
			reason: l.reason.includes("tie") ? `ambiguous export module (${l.reason})` : l.reason,
			candidateSites: a
		} : {
			status: "fixed",
			fix: l.winner.fix
		};
	}
	if (e.kind === "undefined-symbol" && e.detail.symbol) {
		let a = e.detail.symbol;
		if (a === "jest") {
			let t = Od(n.content);
			return t && kd(t) == null && !Dd(t) && (((e) => e.replace(/\bjest\b/g, "vi"))(n.content) === t || t.includes("vi.")) ? {
				status: "fixed",
				fix: {
					path: n.path,
					content: t,
					note: `rewrote jest → vi in ${n.path} (0 tok)`,
					classKey: e.classKey
				}
			} : {
				fix: null,
				status: "refused",
				reason: "jest rewrite unsafe or unnecessary (harness aliases jest)"
			};
		}
		if (a === "fn") return {
			fix: null,
			status: "refused",
			reason: "mock-API mechanical only — harness binds fn→vi.fn (Stream B); never model"
		};
		let o = bm(r, a), s = [];
		if (o) {
			let e = i.find((e) => fm(e.path) === fm(o) || e.path === o) ?? t.find((e) => fm(e.path) === fm(o) || e.path === o);
			e && (s = [e]);
		}
		if (s.length === 0 && (s = t.filter((e) => RegExp(`export (?:async )?(?:function|class|const|interface|type|enum)\\s+${a}\\b`).test(e.content)).sort((e, t) => fm(e.path).localeCompare(fm(t.path)))), s.length === 0) return {
			fix: null,
			status: "refused",
			reason: "symbol not exported uniquely"
		};
		let c = new Set(s.map((e) => e.path)), l = i.filter((e) => !c.has(e.path) && RegExp(`\\b${a}\\b`).test(e.content) && !RegExp(`import\\s*(?:type\\s*)?\\{[^}]*\\b${a}\\b[^}]*\\}`).test(e.content)).sort((e, t) => fm(e.path).localeCompare(fm(t.path)));
		if (l.length === 0) return {
			fix: null,
			status: "refused",
			reason: "no unique import site"
		};
		let u = [];
		for (let t of s) {
			let n = fm(t.path);
			for (let t of l) {
				let r = hm(fm(t.path), n), i = `import { ${a} } from '${r}';\n${t.content}`;
				u.push({ fix: {
					path: t.path,
					content: i,
					note: `added missing import { ${a} } from '${r}' to ${t.path}`,
					classKey: e.classKey
				} });
			}
		}
		if (u.length > 4) return {
			fix: null,
			status: "refused",
			reason: `${s.length > 1 && l.length > 1 ? "ambiguous exporter×import site" : s.length > 1 ? "ambiguous exporter" : "ambiguous import site"} (>4 candidates: ${u.length})`,
			candidateSites: u.map((e) => e.fix.path)
		};
		let d = im(u, (e) => ({
			parseClean: kd(e.fix.content) == null,
			filesTouched: 1,
			pathOrderKey: fm(e.fix.path)
		}));
		if (d.status === "refused") {
			let e = s.length > 1 ? "ambiguous exporter" : l.length > 1 ? "ambiguous import site" : "mechanical permutation";
			return {
				fix: null,
				status: "refused",
				reason: d.reason.includes("tie") ? `${e} (${d.reason})` : d.reason,
				candidateSites: u.map((e) => e.fix.path)
			};
		}
		return {
			status: "fixed",
			fix: d.winner.fix
		};
	}
	if (e.kind === "is-not-a-function" && e.detail.symbol === "spyOn") return {
		fix: null,
		status: "refused",
		reason: "mock-API mechanical only — harness binds spyOn→vi.spyOn (Stream B); never model"
	};
	if (e.kind === "regex-literal") {
		let t = i.find((t) => t.path === e.detail.file) ?? null;
		if (!t) return {
			fix: null,
			status: "refused",
			reason: "regex offender file not attributed"
		};
		let n = Dm(t.content);
		if (n && kd(n) == null) return {
			status: "fixed",
			fix: {
				path: t.path,
				content: n,
				note: `appended missing '/' to unterminated regex literal in ${t.path}`,
				classKey: e.classKey
			}
		};
		let r = qm(t.content, e.message);
		return r ? {
			status: "fixed",
			fix: {
				path: t.path,
				content: r.content,
				note: `delimiter oracle heal (${r.classKey}) for regex literal in ${t.path}`,
				classKey: e.classKey
			}
		} : {
			fix: null,
			status: "refused",
			reason: "no unterminated regex literal on a line"
		};
	}
	if ((e.kind === "transpile" || e.kind === "crash") && e.detail.file) {
		let t = i.find((t) => t.path === e.detail.file) ?? null;
		if (!t) return {
			fix: null,
			status: "refused",
			reason: "offender file not in artifact"
		};
		let r = e.kind === "transpile" ? e.message.replace(/^transpile [^:]+:\s*/, "") : e.message;
		if (t.path === n.path || /\.test\.(ts|js)$/.test(t.path)) {
			let n = qm(t.content, r);
			return n ? {
				status: "fixed",
				fix: {
					path: t.path,
					content: n.content,
					note: `delimiter oracle spot-heal (${n.classKey}) on frozen suite ${t.path}`,
					classKey: e.classKey
				}
			} : {
				fix: null,
				status: "refused",
				reason: "suite-side crash — IR surgery"
			};
		}
		let a = Um(t.content, r);
		if (a) return {
			status: "fixed",
			fix: {
				path: t.path,
				content: a.content,
				note: `parser-guided impl repair (${a.token}) in ${t.path}`,
				classKey: e.classKey
			}
		};
		let o = qm(t.content, r);
		return o ? {
			status: "fixed",
			fix: {
				path: t.path,
				content: o.content,
				note: `delimiter oracle heal (${o.classKey}) in ${t.path}`,
				classKey: e.classKey
			}
		} : {
			fix: null,
			status: "refused",
			reason: "parser-guided impl repair exhausted"
		};
	}
	return {
		fix: null,
		status: "refused",
		reason: "handler preconditions unmet"
	};
}
function Tm(e, t, n, r) {
	return wm(e, t, n, r).fix;
}
function Em(e) {
	let t = 0, n = null;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (n) {
			if (i === "\\") {
				r++;
				continue;
			}
			i === n && (n = null);
			continue;
		}
		if (i === "\"" || i === "'" || i === "`") {
			n = i;
			continue;
		}
		if (i === "/" && e[r + 1] === "/" || i === "/" && e[r + 1] === "*") break;
		if (i === "\\") {
			r++;
			continue;
		}
		i === "/" && t++;
	}
	return t > 0 && t % 2 == 1;
}
function Dm(e) {
	let t = e.split("\n"), n = !1, r = t.map((e) => {
		if (!Em(e)) return e;
		let t = e.replace(/\s+$/, "");
		return t.endsWith("/") ? e : (n = !0, `${t}/`);
	});
	return n ? r.join("\n") : null;
}
function Om(e) {
	return !e.includes("expect(") || Dd(e) ? !1 : Ad([{
		name: "_",
		body: e
	}]).length === 0;
}
function km(e) {
	return e.replace(/[\u2018\u2019\u201A\u201B]/g, "'").replace(/[\u201C\u201D\u201E\u201F]/g, "\"");
}
function Am(e) {
	return e.replace(/,(\s*[)\]}])/g, "$1");
}
function jm(e) {
	let t = [], n = {
		")": "(",
		"]": "[",
		"}": "{"
	}, r = {
		"(": ")",
		"[": "]",
		"{": "}"
	}, i = null;
	for (let r = 0; r < e.length; r++) {
		let a = e[r];
		if (i) {
			if (a === "\\") {
				r++;
				continue;
			}
			a === i && (i = null);
			continue;
		}
		if (a === "\"" || a === "'" || a === "`") {
			i = a;
			continue;
		}
		a === "(" || a === "[" || a === "{" ? t.push(a) : a in n && t.length && t[t.length - 1] === n[a] && t.pop();
	}
	let a = e;
	for (; t.length;) a += r[t.pop()];
	return a;
}
function Mm(e) {
	let t = km(e), n = t === e ? "noop" : "quotes";
	if (Om(t) && t !== e) return {
		body: t,
		token: "quotes"
	};
	if (Om(t)) return {
		body: t,
		token: "already-clean"
	};
	let r = jm(t);
	r !== t && (t = r, n = "closers");
	let i = Am(t);
	return i !== t && (t = i, n = "trailing-comma"), t = Am(jm(t)), t !== e && Om(t) ? {
		body: t,
		token: n === "noop" ? "combined" : n
	} : null;
}
function Nm(e, t) {
	let n = /(?:expected ["']([^"']+)["'][^\(]*)?\((\d+):(\d+)\)/i.exec(e);
	if (!n) return null;
	let r = n[1], i = Number(n[2]), a = Number(n[3]), o = t.replace(/\r\n/g, "\n").split("\n"), s = i - 2;
	if (s < 0 || s >= o.length) return i === 1 ? {
		offset: Math.min(Math.max(a, 0), t.length),
		expected: r
	} : null;
	let c = 0;
	for (let e = 0; e < s; e++) c += o[e].length + 1;
	return c += Math.min(a, o[s].length), {
		offset: Math.min(c, t.length),
		expected: r
	};
}
function Pm(e, t, n, r) {
	return t < 0 || t > e.length ? null : n === "insert" ? r ? e.slice(0, t) + r + e.slice(t) : null : t >= e.length ? null : e.slice(0, t) + e.slice(t + 1);
}
function Fm(e) {
	let t = [], n = 0, r = null;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (r) {
			if (a === "\\") {
				i++;
				continue;
			}
			a === r && (r = null);
			continue;
		}
		if (a === "\"" || a === "'" || a === "`") {
			r = a;
			continue;
		}
		a === "(" || a === "[" || a === "{" ? n++ : a === ")" || a === "]" || a === "}" ? n = Math.max(0, n - 1) : a === "." && n > 0 && t.push(i);
	}
	return t;
}
function Im(e) {
	let t = null;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (t) {
			if (r === "\\") {
				n++;
				continue;
			}
			r === t && (t = null);
			continue;
		}
		(r === "\"" || r === "'" || r === "`") && (t = r);
	}
	if (!t) return null;
	let n = t === "`" ? "template" : "string";
	return {
		next: e + t,
		token: `close-${n}`
	};
}
function Lm(e) {
	let t = 0, n = null;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (n) {
			if (i === "\\") {
				r++;
				continue;
			}
			i === n && (n = null);
			continue;
		}
		if (i === "\"" || i === "'" || i === "`") {
			n = i;
			continue;
		}
		i === "{" ? t++ : i === "}" && (t = Math.max(0, t - 1));
	}
	return t <= 0 ? null : {
		next: e + "}".repeat(t),
		token: `close-braces:${t}`
	};
}
function Rm(e, t) {
	let n = [], r = (t, r) => {
		if (t < 0 || t >= e.length) return;
		let i = e[t];
		i !== "\"" && i !== "'" && i !== "`" || n.push({
			next: e.slice(0, t) + e.slice(t + 1),
			token: `delete-stray:${r}`
		});
	};
	t != null && (r(t, "at"), r(t - 1, "before"), r(t + 1, "after"));
	for (let t = e.length - 1; t >= 0; t--) {
		let r = e[t];
		if (r === "\"" || r === "'" || r === "`") {
			n.push({
				next: e.slice(0, t) + e.slice(t + 1),
				token: "delete-stray:last"
			});
			break;
		}
	}
	return n;
}
function zm(e, t, n = 3) {
	if (Om(e)) return {
		body: e,
		token: "already-clean"
	};
	let r = [{
		body: e,
		depth: 0,
		lastErr: t
	}], i = /* @__PURE__ */ new Set([e]);
	for (; r.length;) {
		let e = r.shift();
		if (e.depth >= n) continue;
		let t = Nm(e.lastErr, e.body), a = [];
		if (t) {
			if (t.expected) {
				let n = Pm(e.body, t.offset, "insert", t.expected);
				n && a.push({
					next: n,
					token: `insert:${t.expected}`
				});
			}
			for (let n of [
				")",
				"]",
				"}",
				"\"",
				"'",
				"`"
			]) {
				let r = Pm(e.body, t.offset, "insert", n);
				r && a.push({
					next: r,
					token: `insert:${n}`
				});
			}
			let n = Pm(e.body, t.offset, "delete");
			n && a.push({
				next: n,
				token: "delete"
			}), a.push(...Rm(e.body, t.offset));
		}
		for (let t of Fm(e.body)) {
			let n = Pm(e.body, t, "insert", ")");
			n && a.push({
				next: n,
				token: "insert:)-before-dot"
			});
		}
		let o = Im(e.body);
		o && a.push(o);
		let s = Lm(e.body);
		s && a.push(s), a.push(...Rm(e.body, null));
		let c = jm(Am(e.body));
		c !== e.body && a.push({
			next: c,
			token: "balance"
		});
		for (let t of a) {
			if (i.has(t.next)) continue;
			if (i.add(t.next), Om(t.next)) return {
				body: t.next,
				token: t.token
			};
			let n = Ad([{
				name: "_",
				body: t.next
			}])[0]?.error;
			n && r.push({
				body: t.next,
				depth: e.depth + 1,
				lastErr: n
			});
		}
	}
	return null;
}
function Bm(e, t) {
	let n = Mm(e);
	if (n && n.token !== "already-clean" || n?.token === "already-clean") return {
		body: n.body,
		token: n.token,
		via: "mechanical"
	};
	let r = t ?? Ad([{
		name: "_",
		body: e
	}])[0]?.error;
	if (!r) return null;
	let i = zm(e, r);
	return i ? {
		body: i.body,
		token: i.token,
		via: "parser-guided"
	} : null;
}
function Vm(e) {
	return kd(e) == null;
}
function Hm(e, t) {
	let n = /(?:expected ["']([^"']+)["'][^\(]*)?\((\d+):(\d+)\)/i.exec(e);
	if (!n) return null;
	let r = n[1], i = Number(n[2]), a = Number(n[3]), o = t.replace(/\r\n/g, "\n").split("\n"), s = i - 1;
	if (s < 0 || s >= o.length) return i === 1 ? {
		offset: Math.min(Math.max(a, 0), t.length),
		expected: r
	} : null;
	let c = 0;
	for (let e = 0; e < s; e++) c += o[e].length + 1;
	return c += Math.min(a, o[s].length), {
		offset: Math.min(c, t.length),
		expected: r
	};
}
function Um(e, t, n = 3) {
	if (Vm(e)) return {
		content: e,
		token: "already-clean"
	};
	let r = km(e);
	r = Am(jm(r));
	let i = Im(r);
	if (i && (r = i.next), r !== e && Vm(r)) return {
		content: r,
		token: "mechanical-prepass"
	};
	let a = kd(r) ?? t, o = [{
		content: r,
		depth: 0,
		lastErr: a
	}], s = /* @__PURE__ */ new Set([e, r]);
	for (; o.length;) {
		let e = o.shift();
		if (e.depth >= n) continue;
		let t = Hm(e.lastErr, e.content), r = [];
		if (t) {
			if (t.expected) {
				let n = Pm(e.content, t.offset, "insert", t.expected);
				n && r.push({
					next: n,
					token: `insert:${t.expected}`
				});
			}
			for (let n of [
				")",
				"]",
				"}",
				"\"",
				"'",
				"`",
				";"
			]) {
				let i = Pm(e.content, t.offset, "insert", n);
				i && r.push({
					next: i,
					token: `insert:${n}`
				});
			}
			let n = Pm(e.content, t.offset, "delete");
			n && r.push({
				next: n,
				token: "delete"
			}), r.push(...Rm(e.content, t.offset));
		}
		for (let t of Fm(e.content)) {
			let n = Pm(e.content, t, "insert", ")");
			n && r.push({
				next: n,
				token: "insert:)-before-dot"
			});
		}
		let i = Im(e.content);
		i && r.push(i);
		let a = Lm(e.content);
		a && r.push(a);
		let c = jm(Am(e.content));
		c !== e.content && r.push({
			next: c,
			token: "balance"
		});
		let l = Dm(e.content);
		l && r.push({
			next: l,
			token: "regex-slash"
		});
		for (let t of r) {
			if (s.has(t.next)) continue;
			if (s.add(t.next), Vm(t.next)) return {
				content: t.next,
				token: t.token
			};
			let n = kd(t.next);
			n && o.push({
				content: t.next,
				depth: e.depth + 1,
				lastErr: n
			});
		}
	}
	return null;
}
function Wm(e, t, n) {
	let r = /\.test\.(ts|js)$/.test(e) ? n : n.replace(/^transpile [^:]+:\s*/, ""), i = qm(t, r), a = i?.content ?? t, o = Um(a, r), s = o && o.token !== "already-clean", c = s ? o.content : a, l = s ? i ? `delimiter+guided:${o.token}` : o.token : i ? `delimiter:${i.classKey}` : "";
	if (c === t && !i && !s) return null;
	let u = kd(c);
	if (u != null) {
		let e = qm(c, u);
		e && e.content !== c && (c = e.content, l = l ? `${l}+delimiter:${e.classKey}` : `delimiter:${e.classKey}`);
	}
	return c === t ? null : {
		content: c,
		token: l || "delimiter"
	};
}
var Gm = null;
function Km(e) {
	Gm = e;
}
function qm(e, t) {
	if (!Gm) return null;
	let n = Gm(e, t);
	return n ? {
		content: n.content,
		classKey: n.classKey
	} : null;
}
var Jm = /^\s*(?:\d+[.)]\s+|[-*•]\s+)/, Ym = /\b(?:computed(?:\s*styles?)?|getComputedStyle|viewport\s*[≥≤<>]=?\s*\d*|axe-core|axe\.run|focus\s*ring|\d+px(?:\s*(?:at|@|wide|breakpoint))?)\b/i, Xm = [
	{
		capability: "computed-style",
		re: /\b(computed\s*styles?|getComputedStyle|viewport|focus\s*ring|\d+px\b|axe-core|axe\.run)\b/i
	},
	{
		capability: "browser",
		re: /\b(document\.|window\.|localStorage|sessionStorage|DOMContentLoaded|querySelector|playwright|puppeteer|jsdom|browsers?\b)\b/i
	},
	{
		capability: "database",
		re: /\b(CREATE\s+TABLE|ALTER\s+TABLE|BIGSERIAL|tsvector|postgres|postgresql|mysql|sqlite|prisma|drizzle|SELECT\s+.+\s+FROM)\b/i
	},
	{
		capability: "redis",
		re: /\b(redis|ioredis|sliding\s+window)\b/i
	},
	{
		capability: "network",
		re: /\b(SMTP|sendmail|nodemailer|TCP\b|WebSocket|favicon|Content-Type:\s*(image|font|audio|video)\/|fetch\(|axios|http\.createServer|listen\(\s*\d+)\b/i
	},
	{
		capability: "filesystem",
		re: /\b(fs\.promises|readFileSync|writeFileSync|createWriteStream|path\.join\([^)]*process\.cwd)\b/i
	}
];
function Zm(e) {
	let t = "", n = "", r = 0;
	for (; r < e.length;) {
		let i = e[r];
		if (i === "`") {
			let i = e.indexOf("`", r + 1);
			if (i < 0) {
				t += e.slice(r);
				break;
			}
			n += ` ${e.slice(r + 1, i)}`, t += " ", r = i + 1;
			continue;
		}
		if (i === "\"" || i === "'") {
			let a = i, o = e.indexOf(a, r + 1);
			if (o > r && /<\/?[A-Za-z]/.test(e.slice(r, o + 1))) {
				n += ` ${e.slice(r + 1, o)}`, t += " ", r = o + 1;
				continue;
			}
		}
		t += i, r++;
	}
	return {
		plain: t,
		code: n
	};
}
function Qm(e) {
	return !!(/`[^`]*<\/?[A-Za-z][^`]*>/.test(e) || /\b(?:returns?\s+(?:an?\s+)?HTML|innerHTML|outerHTML|textContent|markup|DOM\s+structure|className|data-[\w-]+)\b/i.test(e) || /\b(?:renders?|contains?|includes?)\s+[`'"<\w]/i.test(e));
}
function $m(e, t) {
	let n = e.replace(Jm, "").trim(), r = [];
	if (t === "computed-style") r.push(/(?:when\s+)?viewport\s*[≥≤<>]=?\s*\d+\s*px[^.;]*/i, /computed\s*styles?[^.;]*/i, /getComputedStyle[^.;]*/i, /focus\s*ring[^.;]*/i, /axe-core[^.;]*/i, /\d+px(?:\s*(?:at|@|wide|breakpoint)[^.;]*)?/i);
	else {
		let e = Xm.find((e) => e.capability === t);
		e && r.push(e.re);
	}
	for (let e of r) {
		let t = e.exec(n);
		if (t) return t[0].trim().slice(0, 120);
	}
	return n.slice(0, 120);
}
var eh = /\s*(?:using|with|via|backed\s+by|persisted\s+(?:in|to)|stored\s+in|in)\s+(?:an?\s+)?(?:redis|ioredis|postgres(?:ql)?|mysql|sqlite|(?:the\s+)?database|prisma|drizzle)(?:\s+(?:sorted\s+sets?|sliding\s+window|tables?|schema))?/gi, th = /\b(?:redis|ioredis|postgres(?:ql)?|mysql|sqlite|database|prisma|drizzle)\b/gi, nh = /\b(?:rate.?limit|sliding\s+window|throttl\w*|quota|at\s+most\s+\d+|per\s+(?:second|minute|hour|day)|dedup\w*|cache|session|counter|token|expir\w*|returns?|rejects?|allows?|blocks?|enforces?|limits?|tracks?|computes?)\b/i, rh = /\b(?:sliding\s+window|per\s+(?:second|minute|hour|day)|window|expir\w*|ttl|timeout|time-?based|seconds?|minutes?)\b/i;
function ih(e, t) {
	if (t !== "redis" && t !== "database") return null;
	let n = e.replace(Jm, "").trim(), r = $m(e, t), i = n.replace(eh, "").replace(th, "").trim().replace(/\s{2,}/g, " ").replace(/\s+([,;.])/g, "$1").replace(/^[,;.\s]+|[,;.\s]+$/g, "");
	if (i.length < 15 || !nh.test(i)) return null;
	let a = rh.test(n) ? "sim-clock" : "sim-store";
	return i += a === "sim-clock" ? " [binding excised — simulate with an injected clock; no real timers]" : " [binding excised — simulate with an in-memory store]", {
		behavior: i,
		binding: r,
		simClade: a
	};
}
function ah(e, t) {
	let { plain: n, code: r } = Zm(e);
	return t.test(n) ? !0 : !r.trim() || !Ym.test(e) ? !1 : t.test(n + " " + r) && Ym.test(n + " " + r);
}
function oh(e, t) {
	let n = t.trim();
	if (!n) return;
	let r = e.split(/\r?\n/);
	for (let e = 0; e < r.length; e++) {
		let t = r[e], i = t.replace(Jm, "").trim();
		if (t.includes(n) || i === n || i.includes(n) || n.includes(i) && i.length >= 8) return e + 1;
	}
}
function sh(e) {
	let t = [], n = e.split(/\r?\n/), r = n.length > 1;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (i.trim() && !(r && !Jm.test(i))) for (let { capability: n, re: r } of Xm) {
			if (!ah(i, r)) continue;
			let a = i.trim().slice(0, 80);
			if (Qm(i)) t.push({
				item: a,
				capability: n,
				line: e + 1,
				partial: !0,
				clause: $m(i, n)
			});
			else {
				let r = ih(i, n);
				r ? t.push({
					item: a,
					capability: n,
					line: e + 1,
					partial: !0,
					clause: r.binding,
					behavioralSplit: r
				}) : t.push({
					item: a,
					capability: n,
					line: e + 1
				});
			}
			break;
		}
	}
	return t;
}
function ch(e) {
	let t = e.trim();
	t = t.replace(/^\[\d+\]\s*/, ""), t = t.replace(/\s*kind=(behavior|edge|integration)\s*$/i, ""), t = t.trim();
	let n = t.match(/^(?:it|test)\s*\(\s*(['"`])([\s\S]*?)\1\s*\)\s*$/);
	if (n) t = n[2];
	else {
		let e = t.match(/^(?:it|test)\s*\(\s*(['"`])([\s\S]*?)\1\s*\)\s*/);
		e && (t = e[2]);
	}
	if (t = t.trim(), t.length >= 2) {
		let e = t[0], n = t[t.length - 1];
		(e === "'" && n === "'" || e === "\"" && n === "\"") && (t = t.slice(1, -1));
	}
	return t.trim();
}
function lh(e, t) {
	return e === t || ch(e) === ch(t);
}
function uh(e) {
	let t = e.trim().replace(/;?\s*$/, ""), n = /^(?:it|test)\s*\(\s*(['"`])/.exec(t);
	if (!n) return {
		body: e,
		unwrapped: !1
	};
	let r = n.index + n[0].length, i = n[1];
	for (; r < t.length;) {
		let e = t[r];
		if (e === "\\") {
			r += 2;
			continue;
		}
		if (e === i) {
			r++;
			break;
		}
		r++;
	}
	let a = t.slice(r), o = a.match(/^\s*,\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*\{/), s = a.match(/^\s*,\s*(?:async\s+)?function\s*(?:[A-Za-z_$][\w$]*)?\s*\([^)]*\)\s*\{/), c = o || s;
	if (!c) return {
		body: e,
		unwrapped: !1
	};
	let l = r + c[0].length - 1, u = 0, d = null;
	for (let n = l; n < t.length; n++) {
		let r = t[n];
		if (d) {
			if (r === "\\") {
				n++;
				continue;
			}
			r === d && (d = null);
			continue;
		}
		if (r === "\"" || r === "'" || r === "`") {
			d = r;
			continue;
		}
		if (r === "{") u++;
		else if (r === "}" && (u--, u === 0)) {
			let r = t.slice(n + 1).trim();
			if (r !== "" && !/^\)\s*;?\s*$/.test(r)) return {
				body: e,
				unwrapped: !1
			};
			let i = t.slice(l + 1, n).trim();
			return Ad([{
				name: "_",
				body: i
			}]).length ? {
				body: e,
				unwrapped: !1
			} : {
				body: i,
				unwrapped: !0
			};
		}
	}
	return {
		body: e,
		unwrapped: !1
	};
}
function dh(e, t) {
	let n = Math.min(e.length, t.length), r = [], i = 0;
	for (let a = 0; a < n; a++) {
		let n = e[a], o = t[a], s = uh(o.body);
		s.unwrapped && i++, r.push({
			...o,
			name: n.name,
			kind: n.kind,
			body: s.body
		});
	}
	return {
		cases: r,
		unwrapFixes: i
	};
}
function fh(e, t, n = 200) {
	let r = /* @__PURE__ */ new Set(), i = [];
	for (let n of [...e, ...t]) {
		if (!n?.classKey || !n?.idiom) continue;
		let e = `${n.classKey}|${n.idiom}`;
		r.has(e) || (r.add(e), i.push(n));
	}
	return i.slice(0, n);
}
function ph(e, t) {
	let n = new Set(t), r = new Set(t.map((e) => e.split("|")[0])), i = /* @__PURE__ */ new Set(), a = [];
	for (let t of e) {
		let e = n.has(t.classKey) || r.has(t.classKey.split("|")[0]), o = `${t.classKey}|${t.idiom}`;
		e && !i.has(o) && (i.add(o), a.push(t));
	}
	return a.slice(0, 12);
}
function mh(e) {
	return e.length ? ["Checked idioms from prior runs (apply mechanically when they match — do not rediscover):", ...e.map((e) => `- ${e.idiom} → ${e.resolution}`)].join("\n") : "";
}
function hh(e, t, n) {
	return {
		classKey: e,
		idiom: t.split("\n")[0].slice(0, 160),
		resolution: n.slice(0, 200),
		ts: (/* @__PURE__ */ new Date()).toISOString()
	};
}
var gh = [
	"transpile",
	"duplicate-decl",
	"regex-literal",
	"crash",
	"unresolved-import",
	"undefined-symbol",
	"is-not-a-function",
	"empty-draw",
	"catalog-drift",
	"runtime",
	"throw-mismatch",
	"assertion"
];
function _h(e) {
	if (!e.length) return [];
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.classKey, [...t.get(n.classKey) ?? [], n]);
	return [...t.values()].sort((e, t) => {
		let n = gh.indexOf(e[0].kind), r = gh.indexOf(t[0].kind);
		return n === r ? t.length - e.length : n - r;
	})[0];
}
//#endregion
//#region src/tier1/delimiterOracle.generated.ts
var vh = [
	{
		id: "regex-literal",
		kind: "eval-crash",
		detectPattern: "Invalid regular expression|Unterminated regular expression",
		candidateEdits: "heal unterminated /…/: append trailing / on lines with odd unescaped slash count; close char-class ] before the final /; escape intentional slashes",
		fixtureBefore: "const re = /[a-z+;\n",
		fixtureAfter: "const re = /[a-z+;]/;\n",
		evalErrorSample: "Invalid regular expression: missing /"
	},
	{
		id: "quote-single",
		kind: "parse-fail",
		detectPattern: "Unterminated string|Unexpected token",
		candidateEdits: "close unterminated single-quoted string with matching '; strip stray leading/trailing quote when the run is un-paired",
		fixtureBefore: "const x = 'hello\n",
		fixtureAfter: "const x = 'hello';\n"
	},
	{
		id: "quote-double",
		kind: "parse-fail",
		detectPattern: "Unterminated string|Unexpected token",
		candidateEdits: "close unterminated double-quoted string with matching \"; strip stray leading/trailing quote when the run is un-paired",
		fixtureBefore: "const x = \"hello\n",
		fixtureAfter: "const x = \"hello\";\n"
	},
	{
		id: "template-backtick",
		kind: "parse-fail",
		detectPattern: "Unterminated (?:template|string)|Unexpected token",
		candidateEdits: "close unterminated template literal with matching `; balance `${…}` interpolation braces before closing",
		fixtureBefore: "const x = `hello\n",
		fixtureAfter: "const x = `hello`;\n"
	},
	{
		id: "brace",
		kind: "parse-fail",
		detectPattern: "Unexpected token|Unexpected end of input|expected .?\\}.?",
		candidateEdits: "append missing } for unclosed block; strip surplus } via parser-guided delete",
		fixtureBefore: "function f() { return 1;\n",
		fixtureAfter: "function f() { return 1; }\n"
	},
	{
		id: "bracket",
		kind: "parse-fail",
		detectPattern: "Unexpected token|Unexpected end of input|expected .?\\].?",
		candidateEdits: "append missing ] for unclosed array/index; balance closer stack against ] openers",
		fixtureBefore: "const a = [1, 2, 3\n",
		fixtureAfter: "const a = [1, 2, 3];\n"
	},
	{
		id: "paren",
		kind: "parse-fail",
		detectPattern: "Unexpected token|Unexpected end of input|expected .?\\).?",
		candidateEdits: "append missing ) for unclosed call/group; insert ) before .prop when depth > 0 (missing-closer-before-dot)",
		fixtureBefore: "const x = Math.max(1, 2\n",
		fixtureAfter: "const x = Math.max(1, 2);\n"
	},
	{
		id: "comma",
		kind: "parse-fail",
		detectPattern: "Unexpected (?:token|number)|expected .?,.?",
		candidateEdits: "insert missing , between call args / array/object elements at the error offset; strip trailing , before closers",
		fixtureBefore: "const x = Math.max(1 2);\n",
		fixtureAfter: "const x = Math.max(1, 2);\n"
	},
	{
		id: "colon-object",
		kind: "parse-fail",
		detectPattern: "Unexpected token|expected .?:.?",
		candidateEdits: "insert missing : between object property key and value at the error offset",
		fixtureBefore: "const obj = { a 1 };\n",
		fixtureAfter: "const obj = { a: 1 };\n"
	},
	{
		id: "arrow",
		kind: "parse-fail",
		detectPattern: "Unexpected token|expected .?=>.?",
		candidateEdits: "insert missing => between arrow parameter list and body block",
		fixtureBefore: "const f = () { return 1; };\n",
		fixtureAfter: "const f = () => { return 1; };\n"
	},
	{
		id: "block-comment",
		kind: "parse-fail",
		detectPattern: "Unterminated comment|Unexpected end of input",
		candidateEdits: "append */ to unclosed /* comment when it runs to EOF",
		fixtureBefore: "/* hello\nconst x = 1;\n",
		fixtureAfter: "/* hello */\nconst x = 1;\n"
	}
];
function yh(e) {
	if (!e) return null;
	for (let t of vh) if (new RegExp(t.detectPattern).test(e)) return t;
	return null;
}
//#endregion
//#region src/tier1/delimiterOracle.ts
var bh = 5;
function xh(e) {
	let t = 0, n = null;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (n) {
			if (i === "\\") {
				r++;
				continue;
			}
			i === n && (n = null);
			continue;
		}
		if (i === "\"" || i === "'" || i === "`") {
			n = i;
			continue;
		}
		if (i === "/" && e[r + 1] === "/" || i === "/" && e[r + 1] === "*") break;
		if (i === "\\") {
			r++;
			continue;
		}
		i === "/" && t++;
	}
	return t > 0 && t % 2 == 1;
}
function Sh(e) {
	let t = e.split("\n"), n = !1, r = t.map((e) => {
		let t = Ch(e);
		if (t < 0) return e;
		let r = t + 1, i = !1, a = !1;
		for (; r < e.length;) {
			let t = e[r];
			if (t === "\\") {
				r += 2;
				continue;
			}
			if (!i && t === "/") {
				a = !0;
				break;
			}
			!i && t === "[" ? i = !0 : i && t === "]" && (i = !1), r++;
		}
		return a ? e : (n = !0, e + (i ? "]/" : "/"));
	});
	return n ? r.join("\n") : null;
}
function Ch(e) {
	let t = null;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (t) {
			if (r === "\\") {
				n++;
				continue;
			}
			r === t && (t = null);
			continue;
		}
		if (r === "\"" || r === "'" || r === "`") {
			t = r;
			continue;
		}
		if (r === "/" && e[n + 1] === "/" || r === "/" && e[n + 1] === "*") return -1;
		if (r === "/") {
			let t = e.slice(0, n).replace(/\s+$/, ""), r = t[t.length - 1];
			return r == null || /[=(,\[!&|?:;+\-*<>~]/.test(r) || /(return|typeof|in|of|void|delete)\s*$/.test(t) ? n : -1;
		}
	}
	return -1;
}
function wh(e) {
	let t = 0, n = null;
	for (; t < e.length;) {
		let r = e[t];
		if (n) {
			if (r === "\\") {
				t += 2;
				continue;
			}
			r === n && (n = null), t++;
			continue;
		}
		if (r === "\"" || r === "'" || r === "`") {
			n = r, t++;
			continue;
		}
		if (r === "/" && e[t + 1] === "/") {
			for (; t < e.length && e[t] !== "\n";) t++;
			continue;
		}
		if (r === "/" && e[t + 1] === "*") {
			let n = e.indexOf("*/", t + 2);
			if (n < 0) return e + "*/";
			t = n + 2;
			continue;
		}
		t++;
	}
	return null;
}
function Th(e) {
	let t = null;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (t) {
			if (r === "\\") {
				n++;
				continue;
			}
			r === t && (t = null);
			continue;
		}
		if (r === "\"" || r === "'" || r === "`") {
			t = r;
			continue;
		}
		if (r === "/" && e[n + 1] === "/") {
			for (; n < e.length && e[n] !== "\n";) n++;
			continue;
		}
		if (r === "/" && e[n + 1] === "*") {
			let t = e.indexOf("*/", n + 2);
			if (t < 0) break;
			n = t + 1;
			continue;
		}
	}
	return t == null ? null : e + t;
}
function Eh(e) {
	let t = 0, n = null, r = 0;
	for (; r < e.length;) {
		let i = e[r];
		if (n) {
			if (i === "\\") {
				r += 2;
				continue;
			}
			i === n && (n = null), r++;
			continue;
		}
		if (i === "\"" || i === "'" || i === "`") {
			n = i, r++;
			continue;
		}
		if (i === "/" && e[r + 1] === "/") {
			for (; r < e.length && e[r] !== "\n";) r++;
			continue;
		}
		if (i === "/" && e[r + 1] === "*") {
			let t = e.indexOf("*/", r + 2);
			r = t < 0 ? e.length : t + 2;
			continue;
		}
		i === "{" ? t++ : i === "}" && (t = Math.max(0, t - 1)), r++;
	}
	return t > 0 ? e + "}".repeat(t) : null;
}
function Dh(e, t) {
	return kd(e) == null ? t && /Invalid regular expression/i.test(t) && (e.split("\n").some(xh) || /\/\[[^\]]*$/m.test(e)) ? 1 : 0 : 2;
}
function Oh(e, t) {
	let n = [], r = (t, r) => {
		t && t !== e && n.push({
			next: t,
			classKey: r
		});
	};
	r(Sh(e), "regex-literal"), r(Dm(e), "regex-literal"), r(Th(e), "quote"), r(wh(e), "block-comment"), r(jm(e), "balance"), r(Eh(e), "brace");
	let i = kd(e);
	if (i) {
		let t = Um(e, i, 1);
		if (t && t.content !== e) {
			let e = yh(i);
			r(t.content, `parser-guided:${e?.id ?? t.token}`);
		}
	} else if (t) {
		let n = Um(e, t, 1);
		n && n.content !== e && r(n.content, `parser-guided:${n.token}`);
	}
	return n;
}
function kh(e, t) {
	if (Dh(e, t) === 0) return null;
	let n = e, r = 0, i = null;
	for (let e = 0; e < bh; e++) {
		let e = Dh(n, t);
		if (e === 0) break;
		let a = Oh(n, t), o = null, s = e;
		for (let e of a) {
			let n = Dh(e.next, t);
			n < s && (o = e, s = n);
		}
		if (!o) break;
		i ??= o.classKey, n = o.next, r++;
	}
	return r === 0 || n === e ? null : {
		content: n,
		classKey: i ?? "unknown",
		edits: r
	};
}
Km(kh);
//#endregion
//#region src/tier1/testgen.ts
function Ah(e, t) {
	return e.length === t.length && e.every((e, n) => {
		let r = e.replace(/\s+/g, ""), i = t[n].replace(/\s+/g, "");
		return r === i || r.startsWith(i) || i.startsWith(r);
	});
}
function jh(e, t, n) {
	if (e.license === "export" || e.license === "model-schema" || e.license === "uses-dep" || t.kind !== "edge" && t.source !== "edge") return !1;
	let r = e.license.toLowerCase();
	return t.license.toLowerCase().includes(r);
}
function Mh(e) {
	let t = ql(e) ?? e.cladeFamily ?? null;
	return t !== "model-schema" && t !== "uses-dep" ? null : sl.find((e) => e.family === t) ?? null;
}
function Nh(e) {
	let t = e.cladeFamily ?? (e.kind === "edge" ? ou(e.license) : void 0);
	if (!t || t === "model-schema" || t === "uses-dep") return null;
	let n = sl.filter((e) => e.family === t);
	if (!n.length) return null;
	if (!e.signature) return n[0] ?? null;
	let r = e.signature;
	for (let e of n) if (r.params.length === e.paramCount && Ah(r.params.map((e) => e.type), e.paramTypes)) return e;
	return n.find((e) => e.paramCount === r.params.length) ?? n[0] ?? null;
}
function Ph(e) {
	if (!(e.cladeFamily === "determinism" || /determin/i.test(e.license) || /determin/i.test(e.name))) return null;
	if (!e.signature) return sl.find((e) => e.family === "determinism") ?? null;
	let t = e.signature;
	for (let e of sl) {
		if (e.family !== "determinism" || t.params.length !== e.paramCount || !Ah(t.params.map((e) => e.type), e.paramTypes)) continue;
		let n = t.returnType.replace(/\s+/g, ""), r = e.returnType.replace(/\s+/g, "");
		if (!(!n.startsWith(r) && !r.startsWith(n))) return e;
	}
	return sl.find((e) => e.family === "determinism") ?? null;
}
function Fh(e, t) {
	let n = Mh(e);
	if (n) return n;
	let r = Nh(e);
	if (r) return r;
	let i = Ph(e);
	if (i) return i;
	if (e.kind === "integration") return null;
	for (let n of sl) if (jh(n, e, t)) {
		if (e.kind === "behavior" && e.signature) {
			let t = e.signature;
			if (t.params.length !== n.paramCount || !Ah(t.params.map((e) => e.type), n.paramTypes) || !t.returnType.replace(/\s+/g, "").startsWith(n.returnType.replace(/\s+/g, ""))) continue;
			return n;
		}
		if (e.kind === "edge" && jh(n, e, t) && n.license !== "export" && e.symbol && e.signature) {
			let t = e.signature;
			if (t.params.length === n.paramCount && Ah(t.params.map((e) => e.type), n.paramTypes)) return n;
		}
	}
	return null;
}
function Ih(e, t, n) {
	let r = [], i = [], a = [], o = 0;
	for (let n of e.cases) {
		let e = Fh(n, t);
		if (e && n.symbol) {
			let t = e.body.replace(/SYM/g, n.symbol);
			if (Om(t)) {
				r.push({
					name: n.name,
					kind: n.kind,
					body: t,
					clade: Jl(e, n.symbol)
				}), o++, a.push(`templated ${n.name} via ${e.id}`);
				continue;
			}
		}
		i.push(n);
	}
	return {
		cases: r,
		templated: o,
		holes: i,
		events: a
	};
}
//#endregion
//#region src/tier1/fillHonesty.ts
function Lh(e, t) {
	return `fill batch: targets [${e.map((e) => `"${e}"`).join(", ")}]${t ? ` (${t})` : ""}`;
}
function Rh(e, t, n, r) {
	if (t <= 0) return `planned case "${e}" never drawn — dropped (plan exceeded fill budget)`;
	let i = [];
	return i.push(`${n} candidate batch${n === 1 ? "" : "es"}`), i.push(`${r} fallback batch${r === 1 ? "" : "es"}`), `planned case "${e}" unfilled after ${t} draw${t === 1 ? "" : "s"} (${i.join(" + ")}) — dropped`;
}
//#endregion
//#region src/tier1/fillRelay.ts
function zh(e) {
	let t = 0;
	for (let n of e.irPartsByFeature.values()) t += n.cases.length;
	return {
		frozenCount: e.frozenByFeature.size,
		lessonCount: e.lessonKeys.size,
		siblingCaseCount: t
	};
}
function Bh(e, t) {
	return t.frozenCount > e.frozenCount || t.lessonCount > e.lessonCount || t.siblingCaseCount > e.siblingCaseCount;
}
function Vh(e, t, n) {
	let r = n?.base ?? 2, i = n?.cap ?? 4, a = 0;
	for (let n of t) n.deps?.includes(e.id) && a++;
	return Math.min(i, r + a);
}
function Hh(e) {
	return `feature deferred to end-of-phase retry (${e.frozenCount} frozen exemplars, ${e.siblingCaseCount} sibling cases now available)`;
}
function Uh(e, t) {
	return `replan (substrate-anchored): ${e} cases (${t} templated)`;
}
function Wh(e) {
	return `metaloop 2: retrying [${e.join(", ")}] (deferred)`;
}
function Gh(e) {
	return `metaloop 3: bracket pass [${e.join(", ")}]`;
}
function Kh() {
	return "retry skipped: no new track to lay";
}
function qh(e) {
	return `${e}: no-coverage (abandoned after metaloop 3)`;
}
function Jh(e, t) {
	return `${e}: uses ${t} — dependency uncovered`;
}
function Yh(e) {
	return `${e} feature${e === 1 ? "" : "s"} uncovered`;
}
function Xh(e, t) {
	let n = new Map(t.map((e) => [e.id, e])), r = /* @__PURE__ */ new Map(), i = (e) => {
		let t = r.get(e);
		if (t != null) return t;
		let a = n.get(e);
		if (!a || !a.deps.length) return r.set(e, 0), 0;
		let o = 1 + Math.max(...a.deps.map(i));
		return r.set(e, o), o;
	};
	return [...e].sort((e, t) => {
		let n = i(e), r = i(t);
		return n === r ? e.localeCompare(t) : n - r;
	});
}
//#endregion
//#region src/tier1/permutation.ts
var Zh = [
	.3,
	.7,
	1
], Qh = 1.2;
function $h() {
	return {
		temps: [...Zh],
		k: Zh.length,
		escalated: !1
	};
}
function eg(e) {
	let t = e.temps.includes(1.2) ? [...e.temps] : [...e.temps, Qh], n = Math.max(t.length, e.k + 1);
	for (; t.length < n;) t.push(Qh);
	return {
		temps: t.slice(0, n),
		k: n,
		escalated: !0
	};
}
function tg(e, t = "spread widened") {
	return `pass ${e}: escalating entropy (${t})`;
}
function ng(e) {
	if (!e.length) throw Error("permutation-select: no candidates");
	return {
		picked: [...e].sort((e, t) => t.score === e.score ? e.findings === t.findings ? e.temp - t.temp : e.findings - t.findings : t.score - e.score)[0],
		candidates: e
	};
}
function rg(e) {
	let t = e.picked.label ?? `${e.picked.score}`;
	return `permutation-select: ${e.candidates.length} candidates, picked t=${e.picked.temp} (${t})`;
}
function ig(e) {
	return `pass ${e}: no improvement — incumbent kept`;
}
function ag(e, t) {
	return e > t;
}
function og(e, t) {
	let n = (t?.salt ?? Date.now() % 997 + 1) + (t?.instance ?? 0) * 17, r = (e?.temps?.length ? [...e.temps] : [...Zh]).map((e, t) => {
		let r = n * (t + 1) % 17 * .01;
		return Math.min(2, Math.max(.05, Number((e + r).toFixed(3))));
	});
	e && r.length === e.temps.length && r.every((t, n) => t === e.temps[n]) && (r[r.length - 1] = Math.min(2, (r[r.length - 1] ?? 1) + .05));
	let i = t?.k ?? Math.max(r.length, e?.k ?? Zh.length);
	for (; r.length < i;) r.push(Math.min(2, Qh + n % 5 * .02));
	return {
		temps: r.slice(0, i),
		k: i,
		escalated: !!e?.escalated
	};
}
function sg() {
	return {
		queue: [],
		instancesByKey: {},
		metaloopUsed: 0,
		lastWorldByKey: {}
	};
}
function cg(e) {
	return `${e.featureId}|${e.caseName}`;
}
function lg(e, t) {
	return e === "empty-draw" || !t.trim();
}
function ug(e, t) {
	return (e.instancesByKey[t] ?? 0) < 3;
}
function dg(e) {
	return e.metaloopUsed < 1;
}
function fg(e, t) {
	return Bh(e, t);
}
function pg(e, t) {
	if (lg(t.kind, t.brokenDraw)) return {
		state: e,
		pushed: null,
		reason: "empty-draw skips stack"
	};
	let n = cg(t);
	if (!ug(e, n)) return {
		state: e,
		pushed: null,
		reason: "instance cap 3"
	};
	let r = t.instance ?? (e.instancesByKey[n] ?? 0) + 1, i = {
		...t,
		instance: r,
		stackedAt: t.stackedAt ?? (/* @__PURE__ */ new Date()).toISOString()
	};
	return {
		state: {
			...e,
			queue: [...e.queue, i],
			instancesByKey: {
				...e.instancesByKey,
				[n]: r
			}
		},
		pushed: i
	};
}
function mg(e) {
	if (!e.queue.length) return {
		state: e,
		entry: null
	};
	let [t, ...n] = e.queue;
	return {
		state: {
			...e,
			queue: n
		},
		entry: t ?? null
	};
}
function hg(e, t, n) {
	return {
		...e,
		lastWorldByKey: {
			...e.lastWorldByKey,
			[t]: n
		}
	};
}
function gg(e, t, n) {
	if (!ug(e, t) && (e.instancesByKey[t] ?? 0) >= 3 && !dg(e)) return {
		ok: !1,
		reason: "instance + metaloop caps exhausted"
	};
	let r = e.lastWorldByKey[t];
	return r && !fg(r, n) ? {
		ok: !1,
		reason: "world unchanged"
	} : { ok: !0 };
}
function _g(e) {
	let t = e?.oraclePass !== !1, n = e?.warmRedraw !== !1, r = [];
	return t && r.push("1 oracle pass"), n && r.push("1 warm targeted redraw"), `dropped after parse-loop (${r.join(", ")})`;
}
function vg(e) {
	return [
		`your draw, broken at ${e.position?.line == null ? "unknown position" : `line ${e.position.line}${e.position.col == null ? "" : `:${e.position.col}`}`}: \`${e.snippet}\` — repair it.`,
		`parse error: ${e.parseError}`,
		"Broken draw (repair in place; preserve assertion intent):",
		e.brokenDraw.slice(0, 800)
	].join("\n");
}
function yg(e) {
	let t = e.instanceCap ?? 3, n = e.healsDelta ?? 0, r = e.lessonsDelta ?? 0, i = e.worldChanged === !1 ? "world unchanged" : `world changed: +${n} heals, +${r} lessons`;
	return `relay: ${e.featureId} re-entering (instance ${e.instance}/${t}, ${i})`;
}
function bg(e, t) {
	return {
		heals: Math.max(0, t.frozenCount - e.frozenCount),
		lessons: Math.max(0, t.lessonCount - e.lessonCount),
		siblings: Math.max(0, t.siblingCaseCount - e.siblingCaseCount)
	};
}
//#endregion
//#region src/tier1/runner.ts
function xg(e) {
	return e.map((e) => {
		let t = nm(e.name, e.errors[0] ?? "").classKey;
		return {
			...e,
			errors: [ul(t), ...e.errors]
		};
	});
}
var Sg = {
	gateRounds: 3,
	irAttempts: 2,
	maxPasses: 8,
	stallLimit: 2,
	progressStall: 4,
	grammarEnabled: !0,
	shellLock: !0
}, Cg = [
	void 0,
	.5,
	.75,
	1
], wg = [
	.3,
	.7,
	1
];
async function Tg(e) {
	let t = {
		...Sg,
		...e.gates
	}, n = Date.now(), r = !1, i = {
		elapsedMs: 0,
		passesTotal: 0,
		passesPerFeature: {},
		repairDraws: 0,
		freshDraws: 0,
		irSurgeries: 0,
		irGenAttempts: 0,
		mechanicalFixes: 0,
		substrateAttempts: 0,
		substrateFixes: 0,
		substrateRefusals: 0,
		substrateNoHandler: 0,
		templatedCases: 0,
		permutationDraws: 0,
		permutationWins: 0,
		permBatches: 0,
		permCandidates: 0,
		permImproved: 0,
		superbufferDraws: 0,
		superbufferWins: 0,
		conceptDraws: 0,
		parsePoisonIncidents: 0,
		bugsObserved: 0,
		bugsPatched: 0,
		bugsRemaining: 0,
		artifactFaults: 0,
		artifactFaultsRemaining: 0,
		artifactFaultsAffectedFeatures: 0,
		featuresTotal: 0,
		featuresFrozenWithoutRedraw: 0,
		irRedraws: 0,
		nodesTotal: 0,
		nodesBuiltCleanFirstPass: 0,
		boundedLoopNodes: 0,
		boundedLoopIterations: 0,
		candidatesDrawn: 0,
		candidatesAccepted: 0,
		fillCandidatesDrawn: 0,
		repairCandidatesDrawn: 0,
		salvagedCases: 0,
		sickRedCases: 0,
		testRhaSubstrateFixes: 0,
		testRhaDraws: 0,
		irSurgeriesInRha: 0,
		reEnqueuedCases: 0,
		recoveredCases: 0,
		l2Draws: 0,
		l2Wins: 0,
		l2Bullseyes: 0,
		fixesL1: 0,
		fixesL2: 0,
		fixesL3: 0,
		fixesL4: 0,
		corpseRejections: 0,
		classifyAttempts: 0,
		classifyCataloged: 0,
		grammarConformant: 0,
		grammarFallbacks: 0,
		shellLockApplied: 0,
		shellLockFallbacks: 0,
		judgmentGates: 0,
		judgmentOperator: 0,
		judgmentLlm: 0,
		judgmentDropped: 0,
		errorsTotal: 0,
		errorsParse: 0,
		errorsConformance: 0,
		errorsExecution: 0,
		errorsCrash: 0,
		deferredTotal: 0,
		deferredRelitigated: 0,
		deferredResolvedAfterRelitigation: 0,
		deferredPermanent: 0,
		nodesHealed: 0,
		fixesUnsuccessful: 0,
		fixesUnparseable: 0
	}, a = (e) => {
		i.errorsTotal++, e === "parse" ? i.errorsParse++ : e === "conformance" ? i.errorsConformance++ : e === "execution" ? i.errorsExecution++ : i.errorsCrash++;
	}, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = (e) => {
		!s.has(e) || l.has(e) || (l.add(e), i.nodesHealed++);
	}, d = [], f = [], p = [], m = [], g = [], y = [], w = /* @__PURE__ */ new Map(), T = (e, t = "seen") => {
		if (!e) return;
		let n = w.get(e) ?? {
			count: 0,
			fixed: !1,
			mechanicalCandidate: !1
		};
		t === "seen" && (n.count += 1), t === "fixed" && (n.fixed = !0), t === "mechanical-candidate" && (n.mechanicalCandidate = !0), w.set(e, n);
	}, E = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), ne = (e) => {
		let t = E.get(e) ?? [], n = ee.get(e);
		return hl({
			classKey: n?.classKey ?? "unknown",
			stratum: n?.stratum,
			attempts: t
		});
	}, re = (e, t, n) => {
		if (T(e, "seen"), t.status === "fixed" ? T(e, "fixed") : t.status === "refused" && /ambiguous|fitness tie|>4 candidates/i.test(t.reason ?? "") && T(e, "mechanical-candidate"), n) {
			ee.set(n, {
				classKey: e,
				stratum: typeof t.stratum == "string" ? t.stratum : void 0
			});
			let r = /^unresolved-import\b/.test(e) ? "import-rewire" : e.split("|")[0] ?? e, i = E.get(n) ?? [];
			i.push({
				handler: r,
				status: t.status,
				reason: t.reason,
				candidateSites: t.candidateSites,
				note: t.fix?.note
			}), E.set(n, i);
		}
	}, O = sg(), k = /* @__PURE__ */ new Map(), A = [...new Set(e.priorDroppedCaseNames ?? [])].filter(Boolean);
	A.length && g.push(qu(A.length));
	let ie = {
		cases: 0,
		filled: 0
	}, ae = {
		cases: 0,
		filled: 0
	}, oe = (e, t) => {
		let n = e ? ie : ae;
		n.cases++, t && n.filled++;
	}, se = Np(), j = 0, ce = 0, M = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Set(), P = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Set(), ue = () => {
		if (e.isCancelled?.()) throw Error("cancelled by user");
	}, de = (e) => {
		let t = e.stubs?.[0]?.content ?? "", n = /export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/.exec(t);
		if (!n) return null;
		let r = n[1], i = n[2].trim(), a = i ? i.split(",").map((e) => {
			let t = (e.split(":")[1] ?? "").trim().toLowerCase();
			return t.startsWith("number") ? "1" : t.startsWith("string") ? "'x'" : t.startsWith("boolean") ? "true" : t.endsWith("[]") ? "[]" : "{} as never";
		}).join(", ") : "";
		return {
			name: `${r} anchor (callable)`,
			kind: "behavior",
			body: `expect(() => ${r}(${a})).not.toThrow();`
		};
	}, I = (t, r, a) => {
		let o = {
			ts: (/* @__PURE__ */ new Date()).toISOString(),
			phase: t,
			featureId: r,
			message: a
		};
		f.push(o), i.fixesL1 = i.substrateFixes, e.onEvent?.(o), e.onMetrics?.({
			...i,
			passesPerFeature: { ...i.passesPerFeature },
			elapsedMs: Date.now() - n
		});
	}, fe = /* @__PURE__ */ new Set(), pe = new Set(e.metaSb?.corpseHashes ?? []), L = (t) => {
		try {
			e.onMetaCandidate?.(t);
		} catch {}
	}, me = (e, t) => {
		r || (r = !0, I(e, t, "parse-gate unavailable (CSP) — check skipped"));
	}, R = !1, z = (e, t) => {
		R || (R = !0, I(e, t, "module-probe unavailable (CSP) — check skipped"));
	}, he = (e, t, n) => {
		for (let r of n) g.push(r), I(e, t, r);
	}, ge = e.rawPrompt ?? e.prompt, B = (e) => e == null ? "" : ` (line ${e})`;
	for (let e of sh(ge)) {
		if (p.push(e), e.behavioralSplit) {
			i.deferredTotal++, I("encode", null, `behavior/binding split: "${e.behavioralSplit.binding}" excised — behavioral invariant kept (${e.behavioralSplit.simClade})${B(e.line)}`);
			continue;
		}
		i.deferredTotal++, e.partial ? I("encode", null, `partially excluded: ${e.clause ?? e.item}${B(e.line)} — ${e.capability} (0 tok)`) : I("encode", null, `excluded: "${e.item}" — requires ${e.capability}; not testable in this runtime${B(e.line)}`);
	}
	I("encode", null, "encoding prompt into feature-coded spec");
	let V = await e.llm.encodeFeatures(e.encodePrompt ?? e.prompt, void 0, { temperature: 0 });
	v(V), b(V);
	let H = S(V);
	for (let n = 0; H.length && n < t.gateRounds; n++) {
		let t = x(H, V.features.map((e) => e.id));
		if (!t.length) break;
		I("gate", null, `round ${n + 1}: repairing ${t.join(", ")} (${H.length} problems)`);
		let r = await e.llm.repairFeatures(V, t, H);
		for (let e of r) {
			let t = V.features.findIndex((t) => t.id === e.id);
			t >= 0 && (V.features[t] = e);
		}
		v(V), b(V), H = S(V);
	}
	I("gate", null, H.length ? `spec gate exhausted with ${H.length} unresolved problems` : "spec gate clean");
	{
		let t = await Lu(Iu(V));
		he("encode", null, [Ru(t, zu(t, e.priorSpecHashes))]);
	}
	let U = h(V.features);
	i.featuresTotal = U.length;
	let W = [], G = /* @__PURE__ */ new Map(), _e = /* @__PURE__ */ new Map(), ve = new Set((e.lessons ?? []).map((e) => e.classKey)), ye = e.onLesson, be = (e) => {
		ve.add(e.classKey), ye?.(e);
	};
	e = {
		...e,
		onLesson: be
	};
	let K = async (n, r) => {
		let a = null, s, c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), f = uu(V, n), h = du(f, n);
		f = h.plan, h.injected && I("ir", n.id, `plan: injected class-anchor case "${h.injected.name}" (from owned stub)`);
		let g = [];
		for (let e of f.cases) {
			let t = sh(e.license).map((t) => {
				let n = oh(ge, e.license), r = {
					...t,
					item: e.license.slice(0, 80)
				};
				return n == null ? delete r.line : r.line = n, r;
			}), r = t.filter((e) => !e.partial), a = t.filter((e) => e.partial);
			if (r.length) {
				for (let e of r) p.push(e), i.deferredTotal++, I("ir", n.id, `excluded: "${e.item}" — requires ${e.capability}; not testable in this runtime${B(e.line)}`);
				H.push(`${n.id}: case "${e.name}" excluded — requires ${r[0].capability}`);
				continue;
			}
			for (let t of a) p.push(t), i.deferredTotal++, t.behavioralSplit ? I("ir", n.id, `behavior/binding split: case "${e.name}" kept — binding "${t.behavioralSplit.binding}" excised (${t.behavioralSplit.simClade})${B(t.line)}`) : I("ir", n.id, `partially excluded: ${t.clause ?? t.item}${B(t.line)}`);
			let o = a.find((e) => e.behavioralSplit);
			g.push(o?.behavioralSplit ? {
				...e,
				license: o.behavioralSplit.behavior
			} : e);
		}
		if (f = {
			...f,
			cases: g
		}, !f.cases.length) return H.push(`${n.id}: abandoned — all planned cases excluded`), I("ir", n.id, "abandoned — all planned cases excluded"), {
			status: "skipped",
			reason: "all planned cases out-of-scope"
		};
		let _ = Ih(f, n.edgeCases);
		i.templatedCases += _.templated, I("ir", n.id, `plan: ${f.cases.length} cases (${_.templated} substrate-templated, ${_.holes.length} model draws)`);
		for (let e of _.events) I("ir", n.id, e);
		if (_.templated === 0 && Wu(f.cases, n.edgeCases) >= 1) {
			let e = [], t = [];
			for (let r of _.holes) {
				let a = r.symbol ? Uu(r) : null, o = a && r.symbol ? a.body.replace(/SYM/g, r.symbol) : "";
				a && r.symbol && Om(o) ? (e.push({
					name: r.name,
					kind: r.kind,
					body: o,
					clade: Yl({
						name: r.name,
						kind: r.kind,
						body: o
					}, r.symbol)
				}), i.templatedCases++, I("ir", n.id, `templated ${r.name} via ${a.id} (planner-bypass closed, 0 tok)`)) : t.push(r);
			}
			e.length && (_ = {
				..._,
				cases: [..._.cases, ...e],
				templated: _.templated + e.length,
				holes: t
			});
			let r = Wu(t, n.edgeCases);
			r >= 1 && he("ir", n.id, [Vu(r)]);
		}
		for (let t of f.cases) d.push({
			caseName: t.name,
			kind: t.kind,
			license: t.license,
			source: t.source,
			featureId: n.id,
			featureDescription: n.description,
			prompt: e.prompt
		});
		let v = {
			imports: f.imports.map((e) => ({
				...e,
				symbols: [...e.symbols]
			})),
			cases: _.cases.map((e) => ({ ...e }))
		}, y = pu(f, n), b = Vh(n, U), x = 0;
		for (; x < b;) {
			if (x++, x > 1) {
				let e = du(uu(V, n), n), t = e.plan.cases.filter((t) => g.some((e) => e.name === t.name) || t.name === e.injected?.name), r = {
					...e.plan,
					cases: t
				}, a = Ih(r, n.edgeCases), o = Math.max(0, a.templated - _.templated);
				i.templatedCases += o, f = r, _ = a, y = pu(f, n);
				for (let e of a.cases) v.cases.some((t) => lh(t.name, e.name)) || v.cases.push({ ...e });
				I("ir", n.id, Uh(r.cases.length, a.templated));
			}
			let r = _.holes.filter((e) => !v.cases.some((t) => lh(t.name, e.name))).sort((e, t) => !A.some((t) => lh(t, e.name)) - +!A.some((e) => lh(e, t.name)));
			for (let a = 0; a < r.length; a += 1) {
				ue();
				let o = r.slice(a, a + 1);
				for (let e of o) l.set(e.name, (l.get(e.name) ?? 0) + 1);
				I("ir", n.id, Lh(o.map((e) => e.name)));
				let s = "";
				{
					let t = o.find((e) => !e.signature || e.kind === "edge");
					if (t) {
						let r = Dl({
							spec: V,
							feature: n,
							parts: v,
							stubs: n.stubs,
							lessons: e.lessons ?? [],
							siblingParts: _e,
							target: t.name,
							stage: "fill",
							conceptText: k.get(n.id) ?? null,
							substrateHandoff: ne(n.id),
							signature: t.signature ? {
								name: t.signature.name,
								params: t.signature.params.map((e) => e.type),
								returnType: t.signature.returnType
							} : null
						});
						I("ir", n.id, r.logLine), s = Ol(r), i.superbufferDraws++, r.templates.length;
					}
				}
				let u = null;
				if (t.grammarEnabled) {
					let e = o[0], t = e?.symbol ?? n.exports[0]?.symbol;
					e && t && (u = Sf(xf({
						name: e.name,
						kind: e.kind,
						license: e.license
					})[0], t));
				}
				let d = o.map((e) => ({
					name: e.name,
					kind: e.kind,
					errors: [
						`Fill ONLY this ${e.kind} case.`,
						e.symbol ? `Symbol under test: ${e.symbol}` : "",
						e.signature ? `Signature: ${e.signature.name}(${e.signature.params.map((e) => `${e.name}: ${e.type}`).join(", ")}): ${e.signature.returnType}` : "",
						e.source === "edge" ? `Edge text (license): ${e.license}` : "",
						u ? Cf(u) : "",
						s,
						"Prior case bodies withheld. Assert behavior — no existence-only checks."
					].filter(Boolean)
				}));
				try {
					let t = [], r = /* @__PURE__ */ new Set();
					i.permBatches++;
					for (let a = 0; a < Zh.length; a++) {
						let s = Zh[a];
						ue(), i.permutationDraws++, i.permCandidates++, i.candidatesDrawn++, i.fillCandidatesDrawn++, i.irGenAttempts++;
						for (let e of o) c.set(e.name, (c.get(e.name) ?? 0) + 1);
						let l = await e.llm.fixTestCases(V, n, d, [], v.imports, {
							temperature: s,
							candidate: {
								n: a + 1,
								k: Zh.length
							}
						}), f = dh(o.map((e) => ({
							name: e.name,
							kind: e.kind
						})), l.cases);
						i.mechanicalFixes += f.unwrapFixes;
						let p = 0, m = 0, h = [];
						for (let t = 0; t < f.cases.length; t++) {
							let a = f.cases[t], s = o[t], c = a.body, l = !1;
							if (u) {
								let e = wf(c, u);
								e && (c = e.body, l = !0);
							}
							let d = Ad([{
								name: s.name,
								body: c
							}])[0];
							if (d) {
								let t = Bm(c, d.error);
								t && (c = t.body, i.mechanicalFixes++, e.onLesson?.(hh(`ir-syntax|${t.token}`, d.error, `${t.via} repair of case body (${t.token})`)), I("ir", n.id, `case "${s.name}" healed via ${t.via} (${t.token}, 0 tok)`));
							}
							if (fu(c, y).length || !Om(c)) {
								m++;
								continue;
							}
							p++, l && r.add(c), h.push({
								name: s.name,
								kind: s.kind,
								body: c,
								clade: Yl({
									name: s.name,
									kind: s.kind,
									body: c
								}, s.symbol)
							});
						}
						t.push({
							value: h,
							temp: s,
							score: p,
							findings: m,
							label: `${p}/${o.length} passing`
						});
					}
					if (t.length) {
						let a = ng(t);
						if (i.permutationWins++, a.picked.score > 0 && (i.permImproved++, i.candidatesAccepted++), s && a.picked.score > 0) {
							i.superbufferWins++;
							let t = kl({ caseName: o[0]?.name }), r = (M.get(t) ?? 0) + 1;
							if (M.set(t, r), Al(r)) {
								let i = jl({
									patternKey: t,
									featureId: n.id,
									wins: r,
									stubSketch: n.stubs[0]?.content,
									caseBody: a.picked.value[0]?.body,
									source: "in-run-win"
								});
								I("ir", n.id, Ml(i)), e.onCladeCandidate?.(i);
							}
						}
						if (I("ir", n.id, rg(a)), a.picked.score > 0) {
							for (let e of a.picked.value) v.cases.some((t) => lh(t.name, e.name)) || (v.cases.push(e), I("ir", n.id, `case "${e.name}" filled by model`), u && (r.has(e.body) ? (i.grammarConformant++, I("ir", n.id, Tf(e.name, u.invariant))) : (i.grammarFallbacks++, I("ir", n.id, Ef(e.name)))));
							{
								let e = t.filter((e) => e !== a.picked).sort((e, t) => t.score - e.score || e.temp - t.temp);
								for (let t of o) if (!v.cases.some((e) => lh(e.name, t.name))) for (let r of e) {
									let e = r.value.find((e) => lh(e.name, t.name));
									if (e) {
										v.cases.push(e), i.salvagedCases++, I("ir", n.id, `case "${t.name}" salvaged from candidate t=${r.temp} (cross-candidate, 0 extra tok)`);
										break;
									}
								}
							}
							for (let e of o) {
								if (v.cases.some((t) => lh(t.name, e.name))) continue;
								let t = Xl({
									name: e.name,
									kind: e.kind,
									body: "",
									clade: Yl({
										name: e.name,
										kind: e.kind,
										body: ""
									}, e.symbol)
								});
								if (t && Om(t) && !fu(t, y).length) {
									v.cases.push({
										name: e.name,
										kind: e.kind,
										body: t,
										clade: Yl({
											name: e.name,
											kind: e.kind,
											body: t
										}, e.symbol)
									}), i.mechanicalFixes++, I("ir", n.id, `case "${e.name}" rebound via clade (0 tok)`);
									continue;
								}
								I("ir", n.id, `case "${e.name}" empty in all candidates — queued for single-target rescue (0 tok)`);
							}
						}
					}
				} catch (e) {
					I("ir", n.id, `per-case fill failed for [${o.map((e) => `"${e.name}"`).join(", ")}]: ${e instanceof Error ? e.message : String(e)}`);
				}
			}
			if (v.cases.length > 0) break;
		}
		let S = new Set(v.cases.map((e) => e.name)), w = f.cases.filter((e) => !S.has(e.name)), T = null;
		if (w.length) {
			I("ir", n.id, Lh(w.map((e) => e.name), "fallback")), o.add(n.id);
			for (let e of w) u.set(e.name, (u.get(e.name) ?? 0) + 1);
			let r = Dl({
				spec: V,
				feature: n,
				parts: v,
				stubs: n.stubs,
				lessons: e.lessons ?? [],
				siblingParts: _e,
				target: w.map((e) => e.name).join(" | ") || n.id,
				stage: "fill",
				conceptText: k.get(n.id) ?? null,
				substrateHandoff: ne(n.id),
				signature: n.exports[0] ? {
					name: n.exports[0].symbol,
					params: [],
					returnType: "unknown"
				} : null
			});
			I("ir", n.id, r.logLine), i.superbufferDraws++;
			let a = Ol(r), s = Math.max(t.irAttempts, Zh.length);
			for (let t = 0; t < s; t++) {
				ue(), t > 0 && i.irRedraws++;
				for (let e of w) c.set(e.name, (c.get(e.name) ?? 0) + 1);
				let r = await e.llm.generateTests(V, n, [`Plan-bound fallback. Required cases: ${f.cases.map((e) => `${e.kind}:${e.name}`).join(", ")}`, a].filter(Boolean).join("\n\n"), {
					attempt: t + 1,
					temperature: Zh[Math.min(t, Zh.length - 1)],
					candidate: {
						n: t + 1,
						k: s
					}
				});
				if (r.parts?.cases.length) {
					for (let e of r.parts.cases) {
						let t = f.cases.find((t) => lh(t.name, e.name));
						if (!t) continue;
						let r = e.body, a = uh(r);
						if (a.unwrapped && (r = a.body, i.mechanicalFixes++), !Om(r)) {
							let e = Dd(r);
							e && (H.push(`${n.id}: case "${t.name}" dropped — ${e} (coverage reduced)`), I("ir", n.id, `case "${t.name}" dropped — ${e} (coverage reduced)`), S.add(t.name));
							continue;
						}
						fu(r, y).length || S.has(t.name) || (v.cases.push({
							...e,
							name: t.name,
							kind: t.kind,
							body: r
						}), S.add(t.name));
					}
					if (r.parts.imports.length && (v.imports = f.imports), !f.cases.some((e) => !S.has(e.name))) break;
				} else if (r.content && !C(r.content).length && !kd(r.content)) {
					T = r.content;
					break;
				}
				if (!w.some((e) => !S.has(e.name))) break;
			}
		}
		if (T) {
			if (e.runSuite) {
				let t = Gf(await e.runSuite(Wf(V), {
					path: n.testFile,
					content: T
				}));
				if (I("ir", n.id, Kf(t)), !t.isRed) return I("ir", n.id, "born-red: all-vacuous fixture suite — freeze refused (assert observable behavior)"), {
					status: "deferred",
					reason: "born-red vacuous suite"
				};
			}
			let t = Op(T, n.testFile, V);
			return T = t.content, t.injected.length && (I("ir", n.id, `suite scaffold-wire: injected ${t.injected.map((e) => e.symbol).join(", ")} (0 tok)`), i.mechanicalFixes += t.injected.length, i.substrateFixes += t.injected.length), W.push({
				path: n.testFile,
				content: T
			}), G.set(n.id, T), (xe.get(n.id) ?? 1) <= 1 && !o.has(n.id) && i.featuresFrozenWithoutRedraw++, I("ir", n.id, `frozen suite ${n.testFile} (fixture fallback; ${f.cases.length} planned)`), { status: "frozen" };
		}
		let E = Ad(v.cases);
		if (E.length) {
			I("ir", n.id, `syntax — ${E.length} broken case(s) pinpointed`);
			for (let t of E) {
				let r = v.cases.findIndex((e) => lh(e.name, t.name));
				if (r < 0) continue;
				let a = Bm(v.cases[r].body, t.error);
				a && (v.cases[r] = {
					...v.cases[r],
					body: a.body
				}, i.mechanicalFixes++, e.onLesson?.(hh(`ir-syntax|${a.token}`, t.error, `${a.via} repair of case body (${a.token})`)), I("ir", n.id, `case "${t.name}" healed via ${a.via} (${a.token}, 0 tok)`));
			}
			if (E = Ad(v.cases), E.length) {
				for (let e of E) {
					let t = v.cases.find((t) => lh(t.name, e.name))?.body ?? "";
					if ($p(e.error) || !t.trim()) {
						if (Gl(e.name)) {
							let t = Kl(e.name), r = v.cases.findIndex((t) => lh(t.name, e.name));
							if (r >= 0 && Om(t) && !fu(t, y).length) {
								v.cases[r] = {
									...v.cases[r],
									body: t,
									clade: Yl({
										name: e.name,
										kind: v.cases[r].kind,
										body: t
									}, e.name)
								}, i.templatedCases++, i.mechanicalFixes++, I("ir", n.id, `case "${e.name}" filled via ${Rl} (0 tok, empty-draw)`);
								continue;
							}
						}
						I("ir", n.id, `case "${e.name}" ${Qp(1)} — skipped failure stack`);
						continue;
					}
					let r = t.replace(/\s+/g, " ").slice(0, 80), a = pg(O, {
						featureId: n.id,
						caseName: e.name,
						kind: "parse",
						brokenDraw: t,
						parseError: e.error,
						snippet: r
					});
					if (O = a.state, a.pushed) I("ir", n.id, `case "${e.name}" deferred to failure stack (instance ${a.pushed.instance}/3)`);
					else {
						let r = Fu(e.error, t);
						H.push(`${n.id}: case "${e.name}" ${r} (coverage reduced)`), I("ir", n.id, `case "${e.name}" ${r} (coverage reduced)`);
					}
				}
				for (; O.queue.some((e) => e.featureId === n.id);) {
					ue();
					let t = mg(O);
					O = t.state;
					let r = t.entry;
					if (!r || r.featureId !== n.id) {
						r && (O = pg(O, r).state);
						break;
					}
					try {
						let t = Dl({
							spec: V,
							feature: n,
							parts: v,
							stubs: n.stubs,
							lessons: e.lessons ?? [],
							siblingParts: _e,
							target: r.caseName,
							stage: "fill",
							conceptText: k.get(n.id) ?? null,
							findingEvidence: vg(r)
						});
						I("ir", n.id, t.logLine), c.set(r.caseName, (c.get(r.caseName) ?? 0) + 1);
						let a = v.cases.find((e) => lh(e.name, r.caseName));
						if (!a) continue;
						let o = await e.llm.fixTestCases(V, n, [{
							name: a.name,
							kind: a.kind,
							errors: [vg(r), Ol(t)]
						}], [], v.imports, {
							temperature: Cg[Cg.length - 1],
							attempt: r.instance
						});
						i.irGenAttempts++;
						let s = dh([{
							name: a.name,
							kind: a.kind
						}], o.cases);
						i.mechanicalFixes += s.unwrapFixes;
						let l = s.cases[0]?.body ?? "", u = Ad([{
							name: a.name,
							body: l
						}])[0];
						if (u) {
							let e = Bm(l, u.error);
							e && (l = e.body, i.mechanicalFixes++);
						}
						let d = v.cases.findIndex((e) => lh(e.name, r.caseName));
						if (d >= 0 && Om(l) && !Ad([{
							name: a.name,
							body: l
						}]).length && !fu(l, y).length) v.cases[d] = {
							...v.cases[d],
							body: l
						}, I("ir", n.id, `case "${r.caseName}" warm-repaired from failure stack`);
						else {
							let e = _g({
								oraclePass: !0,
								warmRedraw: !0
							});
							H.push(`${n.id}: case "${r.caseName}" ${e} (coverage reduced)`), I("ir", n.id, `case "${r.caseName}" ${e} (coverage reduced)`), v = {
								...v,
								cases: v.cases.filter((e) => !lh(e.name, r.caseName))
							};
						}
					} catch {
						let e = _g({
							oraclePass: !0,
							warmRedraw: !0
						});
						H.push(`${n.id}: case "${r.caseName}" ${e} (coverage reduced)`), I("ir", n.id, `case "${r.caseName}" ${e} (coverage reduced)`), v = {
							...v,
							cases: v.cases.filter((e) => !lh(e.name, r.caseName))
						};
					}
				}
				if (E = Ad(v.cases), E.length) {
					let e = new Set(E.map((e) => e.name));
					v = {
						...v,
						cases: v.cases.filter((t) => !e.has(t.name) && Om(t.body))
					};
				}
			}
		}
		for (let t of f.cases.filter((e) => !v.cases.some((t) => t.name === e.name))) {
			let r = Rh(t.name, c.get(t.name) ?? 0, l.get(t.name) ?? 0, u.get(t.name) ?? 0);
			e.runSuite && m.length < 8 ? (m.push({
				featureId: n.id,
				name: t.name,
				kind: t.kind,
				reason: r.replace(/^planned case "[^"]*" /, "")
			}), i.reEnqueuedCases++, I("ir", n.id, `planned case "${t.name}" re-enqueued to end-of-run stack (${c.get(t.name) ?? 0} cold draws spent — warm retry pending)`)) : (H.push(`${n.id}: ${r}`), I("ir", n.id, r));
		}
		if (!v.cases.length) {
			let e = zh({
				frozenByFeature: G,
				lessonKeys: ve,
				irPartsByFeature: _e
			});
			return I("ir", n.id, Hh({
				frozenCount: e.frozenCount,
				siblingCaseCount: e.siblingCaseCount
			})), {
				status: "deferred",
				reason: `fill exhaustion (cycles=${x}, floor=${b}, metaloop=${r})`
			};
		}
		let ee = D(n, v.imports, v.cases), te = C(ee), re = te.length ? null : kd(ee);
		if (!te.length && !re) {
			let e = v.cases.filter((e) => Dd(e.body));
			if (e.length) {
				for (let t of e) {
					let e = Dd(t.body);
					H.push(`${n.id}: case "${t.name}" dropped — ${e} (coverage reduced)`), I("ir", n.id, `case "${t.name}" dropped — ${e} (coverage reduced)`);
				}
				v = {
					imports: v.imports,
					cases: v.cases.filter((e) => !Dd(e.body))
				}, ee = D(n, v.imports, v.cases), v.cases.length || (re = "dynamic-eval: all cases rejected (runtime code synthesis)");
			}
		}
		if (!te.length && re) {
			let e = kh(ee, re);
			e && !kd(e.content) && (ee = e.content, re = null, i.mechanicalFixes++, I("ir", n.id, `pre-freeze delimiter oracle heal (${e.classKey}, ${e.edits} edit${e.edits === 1 ? "" : "s"}, 0 tok)`));
		}
		if (te.length || re) {
			let e = zh({
				frozenByFeature: G,
				lessonKeys: ve,
				irPartsByFeature: _e
			});
			return I("ir", n.id, `IR suite invalid (${te.length || 1} shape/syntax finding) — ${Hh({
				frozenCount: e.frozenCount,
				siblingCaseCount: e.siblingCaseCount
			})}`), {
				status: "deferred",
				reason: "suite failed validation"
			};
		}
		a = ee, s = {
			...v,
			cases: v.cases.map((e) => ({
				...e,
				clade: e.clade ?? Yl(e)
			}))
		};
		{
			let e = Op(a, n.testFile, V);
			e.injected.length && (a = e.content, I("ir", n.id, `suite scaffold-wire: injected ${e.injected.map((e) => e.symbol).join(", ")} (0 tok)`), i.mechanicalFixes += e.injected.length, i.substrateFixes += e.injected.length);
		}
		if (e.runSuite && s.cases.length > 0) {
			let t = Wf(V), r = await e.runSuite(t, {
				path: n.testFile,
				content: a
			}), o = Gf(r);
			if (!o.isRed) {
				let c = s.cases.filter((e) => !r.failures.some((t) => t.name.includes(e.name)) && qf(e.body)).length;
				c && I("ir", n.id, Jf(c));
				let l = new Set(s.cases.filter((e) => !r.failures.some((t) => t.name.includes(e.name))).filter((e) => !qf(e.body)).map((e) => e.name)), u = s.cases.filter((e) => l.has(e.name)).map((e) => ({
					name: e.name,
					kind: e.kind,
					errors: [Yf]
				}));
				if (u.length) {
					I("ir", n.id, `born-red: ${u.length} vacuous case(s) → surgery (${Yf})`);
					for (let c = 0; c < Zh.length && !o.isRed; c++) {
						let l = s.cases.filter((e) => !r.failures.some((t) => t.name.includes(e.name))).filter((e) => !qf(e.body)).map((e) => ({
							name: e.name,
							kind: e.kind,
							errors: [Yf]
						}));
						if (!l.length) break;
						try {
							let u = dh(l, (await e.llm.fixTestCases(V, n, l, [], s.imports, {
								purpose: `born-red surgery: ${n.id}`,
								temperature: Zh[c],
								candidate: {
									n: c + 1,
									k: Zh.length
								}
							})).cases);
							i.mechanicalFixes += u.unwrapFixes;
							let d = s.cases.map((e) => {
								let t = l.findIndex((t) => lh(t.name, e.name));
								return t >= 0 && u.cases[t] ? {
									...e,
									...u.cases[t],
									name: l[t].name,
									kind: l[t].kind,
									clade: e.clade
								} : e;
							}), f = D(n, s.imports, d);
							if (C(f).length || kd(f)) {
								I("ir", n.id, `born-red surgery try ${c + 1}/${Zh.length}: invalid suite — discarded`);
								continue;
							}
							s = {
								imports: s.imports,
								cases: d
							}, a = Op(f, n.testFile, V).content, ee = a, i.irSurgeries++, r = await e.runSuite(t, {
								path: n.testFile,
								content: a
							}), o = Gf(r), !o.isRed && c < Zh.length - 1 && I("ir", n.id, `born-red surgery try ${c + 1}/${Zh.length}: still vacuous — retrying hotter`);
						} catch (e) {
							I("ir", n.id, `born-red surgery try ${c + 1}/${Zh.length} failed: ${e instanceof Error ? e.message : String(e)}`);
						}
					}
				}
			}
			if (I("ir", n.id, Kf(o)), !o.isRed) {
				let c = !1, l = de(n);
				if (l) {
					let u = s.cases.filter((e) => qf(e.body)), d = {
						imports: s.imports,
						cases: [l, ...u]
					}, f = Op(D(n, d.imports, d.cases), n.testFile, V).content;
					if (!C(f).length && !kd(f)) {
						let p = await e.runSuite(t, {
							path: n.testFile,
							content: f
						});
						if (Gf(p).isRed) {
							let e = 0;
							for (let t of s.cases) qf(t.body) || m.length < 8 && (m.push({
								featureId: n.id,
								name: t.name,
								kind: t.kind,
								reason: "vacuous at born-red — dropped (coverage reduced)"
							}), i.reEnqueuedCases++, e++);
							s = d, a = f, r = p, o = Gf(p), c = !0, I("ir", n.id, `born-red: deterministic anchor frozen ("${l.name}", 0 tok) — ${e} vacuous case(s) re-enqueued` + (u.length ? `, ${u.length} throw-expecting retained` : ""));
						}
					}
				}
				if (!c) return I("ir", n.id, "born-red: suite still vacuous after surgery — freeze refused"), {
					status: "deferred",
					reason: "born-red vacuous suite"
				};
			}
			let c = /* @__PURE__ */ new Set([
				"is-not-a-function",
				"unresolved-import",
				"undefined-symbol"
			]), l = () => {
				let e = [];
				if (r.crashed) {
					let t = nm("__suite__", r.crashed);
					return (c.has(t.kind) || t.kind === "transpile") && e.push({
						caseName: null,
						cls: t
					}), e;
				}
				for (let t of r.failures) {
					let n = nm(t.name, t.message);
					c.has(n.kind) && !/not implemented|stub/i.test(n.message) && e.push({
						caseName: t.name,
						cls: n
					});
				}
				return e;
			}, u = l(), d = (e) => {
				if (!e) return;
				let t;
				for (let n of s.cases) e.includes(n.name) && (!t || n.name.length > t.name.length) && (t = n);
				return t;
			}, f = /* @__PURE__ */ new Set();
			u.length && (i.sickRedCases += u.length, I("ir", n.id, `test-rha: ${u.length} sick-red case(s) [${[...new Set(u.map((e) => e.cls.classKey))].join(", ")}] — freeze-gate repair`));
			for (let c = 0; c < 2 && u.length; c++) {
				let c = !1;
				for (let { cls: e } of u) {
					let r = wm(e, t, {
						path: n.testFile,
						content: a
					}, V), o = r.status === "fixed" ? r.fixes?.length ? r.fixes : r.fix ? [r.fix] : [] : [];
					for (let t of o) t.path !== n.testFile || t.content === a || (a = t.content, c = !0, i.testRhaSubstrateFixes++, I("ir", n.id, `test-rha: ${e.classKey} → suite-side fix (0 tok)`));
				}
				if (!c && u[0]) {
					let c = u.find((e) => {
						let t = d(e.caseName);
						return t && !f.has(t.name);
					}) ?? u[0], p = d(c.caseName);
					if (p && !f.has(p.name)) {
						f.add(p.name);
						for (let f = 0; f < Zh.length; f++) {
							i.testRhaDraws++;
							try {
								let i = (await e.llm.fixTestCases(V, n, [{
									name: p.name,
									kind: p.kind,
									errors: [`Sick-red at freeze: ${c.cls.classKey} — ${c.cls.message.split("\n")[0]}`, "The frozen contract is the stub: call ONLY symbols and shapes the stubs export."]
								}], [], s.imports, {
									purpose: `test-rha: ${n.id}`,
									rescue: !0,
									temperature: Zh[f],
									candidate: {
										n: f + 1,
										k: Zh.length
									}
								})).cases[0]?.body ?? "";
								if (!i.trim() || !Om(i)) continue;
								if (s = {
									imports: s.imports,
									cases: s.cases.map((e) => e.name === p.name ? {
										...e,
										body: i
									} : e)
								}, a = Op(D(n, s.imports, s.cases), n.testFile, V).content, I("ir", n.id, `test-rha: case "${p.name}" redrawn at freeze-gate (try ${f + 1}/${Zh.length})`), r = await e.runSuite(t, {
									path: n.testFile,
									content: a
								}), o = Gf(r), u = l(), !u.some((e) => d(e.caseName)?.name === p.name)) break;
							} catch {}
						}
					}
				}
				r = await e.runSuite(t, {
					path: n.testFile,
					content: a
				}), o = Gf(r), u = l();
			}
			if (u.length) {
				let i = new Set(u.map((e) => d(e.caseName)?.name).filter((e) => !!e));
				for (let e of i) H.push(`${n.id}: case "${e}" dropped at freeze-gate — sick-red unrepairable`), I("ir", n.id, `test-rha: case "${e}" dropped at freeze-gate — sick-red unrepairable`);
				if (i.size) {
					if (s = {
						imports: s.imports,
						cases: s.cases.filter((e) => !i.has(e.name))
					}, !s.cases.length) return {
						status: "deferred",
						reason: "all cases sick-red at freeze"
					};
					a = Op(D(n, s.imports, s.cases), n.testFile, V).content, r = await e.runSuite(t, {
						path: n.testFile,
						content: a
					}), o = Gf(r);
				} else if (r.crashed) return {
					status: "deferred",
					reason: `sick-red suite crash at freeze: ${r.crashed.slice(0, 80)}`
				};
				else I("ir", n.id, `test-rha: ${u.length} sick-red case(s) unattributed — freezing with disclosure`);
				if (!o.isRed) return I("ir", n.id, "born-red: suite not red after freeze-gate repair — freeze refused"), {
					status: "deferred",
					reason: "born-red vacuous suite"
				};
			}
		}
		let ie = Zl(s.cases);
		j += ie.schemad, ce += ie.freeform, i.cladeRatio = `${j}:${ce}`, W.push({
			path: n.testFile,
			content: a
		}), G.set(n.id, a), s && _e.set(n.id, s), (xe.get(n.id) ?? 1) <= 1 && !o.has(n.id) && i.featuresFrozenWithoutRedraw++;
		{
			let e = f.cases.length, t = s.cases.length, r = Math.max(0, e - t);
			I("ir", n.id, `frozen suite ${n.testFile} (${e} planned → ${t} filled${r ? `, ${r} unfilled→re-enqueued` : ""}; clades ${ie.schemad}:${ie.freeform}; aggregate ${i.cladeRatio})`);
		}
		return { status: "frozen" };
	}, xe = /* @__PURE__ */ new Map(), Se = /* @__PURE__ */ new Map(), q = (e) => {
		let t = (xe.get(e) ?? 0) + 1;
		return xe.set(e, t), t;
	}, Ce = (e) => {
		Se.set(e, zh({
			frozenByFeature: G,
			lessonKeys: ve,
			irPartsByFeature: _e
		}));
	}, we = (e) => {
		let t = Se.get(e);
		return !t || Bh(t, zh({
			frozenByFeature: G,
			lessonKeys: ve,
			irPartsByFeature: _e
		}));
	}, Te = [];
	for (let e of U) ue(), q(e.id), Ce(e.id), (await K(e, 1)).status === "deferred" && (Te.push(e.id), i.deferredTotal++);
	let Ee = [];
	if (Te.length) {
		let e = Xh(Te, V.features);
		I("ir", null, Wh(e));
		for (let t of e) {
			ue();
			let e = U.find((e) => e.id === t);
			if (e) {
				if (!we(t)) {
					I("ir", t, Kh()), Ee.push(t);
					continue;
				}
				q(t), Ce(t), c.has(t) || (c.add(t), i.deferredRelitigated++), (await K(e, 2)).status === "frozen" ? i.deferredResolvedAfterRelitigation++ : Ee.push(t);
			}
		}
	}
	let De = [];
	if (Ee.length) {
		let e = Xh(Ee, V.features);
		I("ir", null, Gh(e));
		for (let t of e) {
			ue();
			let e = U.find((e) => e.id === t);
			if (!e) {
				De.push(t);
				continue;
			}
			if (!we(t)) {
				I("ir", t, Kh()), De.push(t);
				continue;
			}
			q(t), Ce(t), c.has(t) || (c.add(t), i.deferredRelitigated++), (await K(e, 3)).status === "frozen" ? i.deferredResolvedAfterRelitigation++ : De.push(t);
		}
	}
	for (let e of De) {
		H.some((t) => t.startsWith(`${e}: no-coverage`)) || H.push(qh(e)), I("ir", e, "no-coverage — abandoned after metaloop 3");
		for (let t of V.features) {
			if (!t.deps.includes(e)) continue;
			let n = Jh(t.id, e);
			H.some((e) => e === n) || H.push(n), I("ir", t.id, `uses ${e} — dependency uncovered`);
		}
	}
	await e.onPhaseGate?.("ir-contract"), ue();
	let Oe = /* @__PURE__ */ new Map();
	for (let n of U) {
		ue();
		let r = G.get(n.id);
		if (r == null) continue;
		let o = n.deps.flatMap((e) => V.features.find((t) => t.id === e)?.files ?? []).map((e) => Oe.get(e)).filter((e) => e != null);
		if (typeof e.llm.drawConcept == "function" && !k.has(n.id)) try {
			let t = wl(n, V), r = await e.llm.drawConcept(t, n, {
				temperature: 1.1,
				purpose: `concept: ${n.id}`
			});
			r?.trim() && (k.set(n.id, r.trim()), i.conceptDraws++, I("build", n.id, El(n.id, r.trim().length)));
		} catch (e) {
			I("build", n.id, `concept draw failed: ${e instanceof Error ? e.message : String(e)}`);
		}
		let s = [...Oe.values()].filter((e) => !n.files.includes(e.path)), c = Dl({
			spec: V,
			feature: n,
			parts: _e.get(n.id) ?? null,
			stubs: n.stubs,
			lessons: e.lessons ?? [],
			siblingParts: _e,
			siblingImpls: s,
			target: `build|${n.id}`,
			stage: "build",
			conceptText: k.get(n.id) ?? null,
			signature: n.exports[0] ? {
				name: n.exports[0].symbol,
				params: [],
				returnType: "unknown"
			} : null
		});
		I("build", n.id, c.logLine), i.superbufferDraws++;
		let l = [
			void 0,
			.75,
			1
		];
		for (let s = 0; s < l.length; s++) {
			let u = await e.llm.generateImplementation(V, n, r, o, {
				context: Ol(c),
				purpose: `build: ${n.files.join(", ")}`,
				temperature: l[s],
				attempt: s + 1,
				attemptLabel: "attempt"
			});
			t.shellLock && (u = u.map((t) => {
				let r = n.stubs.find((e) => e.path === t.path);
				if (!r) return t;
				let a = Of(r);
				if (!a) return t;
				let o = Pf(a, t.content);
				return o.missing.length ? (i.shellLockFallbacks++, I("build", n.id, Lf(t.path, o.missing))) : (i.shellLockApplied++, I("build", n.id, If(t.path, a.slots.length))), o.dropped.length && (i.mechanicalFixes += o.dropped.length, i.substrateFixes += o.dropped.length, I("build", n.id, Ff(t.path, o.dropped)), e.onLesson?.(hh("shell-lock|unbalanced-decl", `unbalanced top-level declaration(s): ${o.dropped.join(", ")}`, "shell-lock frame excluded the declaration before it could poison the program"))), {
					...t,
					content: o.content
				};
			}));
			let d = _(u, n);
			d.length && I("build", n.id, `boundary violations dropped: ${d.join("; ")}`);
			let f = u.filter((e) => n.files.includes(e.path)), p = [...Oe.values()], m = await dd(f, p, "build");
			m.gateUnavailable && z("build", n.id);
			for (let e of m.rejected) a("conformance"), I("build", n.id, `build draw rejected: ${e.reason} in ${e.path}`);
			let h = 0;
			for (let t of m.ok) {
				let r = await Td(t, [...p.filter((e) => e.path !== t.path), t]);
				if (r.ok && r.gateUnavailable && me("build", n.id), !r.ok) {
					i.parsePoisonIncidents++, a("parse"), I("build", n.id, r.event), e.onLesson?.(hh(Ed(t.path, r.message), r.message, "program-parse rejection — incumbent kept"));
					continue;
				}
				Oe.set(t.path, t), p.push(t), h++;
			}
			if (h > 0) break;
			s < l.length - 1 && I("build", n.id, `build draw yielded 0 accepted files — retry ${s + 2}/${l.length} (hotter)`);
		}
		let u = n.files.map((e) => Oe.get(e)).filter((e) => e != null);
		if (u.length) {
			let e = yp(u, n.stubs), t = /* @__PURE__ */ new Set();
			for (let r of e.fixes) {
				let e = `${r.path}\0${r.note}`;
				t.has(e) || (t.add(e), I("build", n.id, `export-conformance: ${r.note} (0 tok)`), i.mechanicalFixes++, i.substrateFixes++);
			}
			for (let t of e.files) Oe.set(t.path, t);
		}
		I("build", n.id, `built ${n.files.filter((e) => Oe.has(e)).length}/${n.files.length} owned files`);
	}
	let ke = /* @__PURE__ */ new Set(), Ae = 0;
	for (let e of U) G.has(e.id) && e.files.length !== 0 && (Ae += 1, e.files.filter((e) => Oe.has(e)).length === 0 && (ke.add(e.id), I("build", e.id, `build-failed: 0/${e.files.length} owned files — RHA ladder skipped`), H.push(`${e.id}: build-failed (0/${e.files.length} owned files)`)));
	let J = Ae > 0 && ke.size === Ae;
	if (J) {
		let e = U.reduce((e, t) => e + (G.has(t.id) ? t.files.length : 0), 0);
		I("build", null, `build phase failed: 0/${e} files — RHA skipped`), H.push(`build phase failed: 0/${e} files — RHA skipped`);
	}
	let je = () => {
		let e = [];
		for (let t of U) for (let n of t.stubs) e.push(Oe.get(n.path) ?? n);
		return e;
	}, Me = (e) => e.deps.flatMap((e) => V.features.find((t) => t.id === e)?.files ?? []).map((e) => Oe.get(e)).filter((e) => e != null);
	if (e.runSuite && !J) {
		let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), o = (e, t) => e[0]?.crash ? `suite crashed: ${e[0].message.slice(0, 160)}` : `${t - e.length}/${t} passing`, c = (e, t, n) => (t.crashed ? [{
			name: "__suite__",
			message: t.crashed,
			crash: !0
		}] : t.failures.map((e) => ({
			name: e.name,
			message: e.message
		}))).map((t) => {
			let a = nm(t.name, t.message);
			i.classifyAttempts++, a.stratum !== "catalog-drift" && i.classifyCataloged++;
			let o = "crash" in t && !!t.crash;
			if (o && !a.detail.file) {
				let i = ud(je());
				i.length === 1 && (a.detail.file = i[0].path, a.kind = "transpile", a.classKey = `transpile|${i[0].path}`);
				let o = Gd(je(), {
					path: e.testFile,
					content: n
				}, t.message);
				if (o.file) a.detail.file = o.file, i.some((e) => e.path === o.file) && (a.kind = "transpile", a.classKey = `transpile|${o.file}`);
				else if (o.miss) {
					let i = {
						path: e.testFile,
						content: n
					}, s = je(), c = ju(s, i), l = !Mu(t.message), u = l ? [] : Xd(s, i), d = !l && r.has(c) ? c : void 0;
					!l && !d && r.add(c), he("rha", e.id, Nu({
						miss: o.miss,
						crashMessage: t.message,
						seams: d ? [] : u,
						programHash: d ? void 0 : c,
						suppressSeams: l,
						seamRefHash: d
					}));
					let f = Yd(s, i, t.message, null);
					f && (I("rha", e.id, f.event), f.pair && (a.detail.file = f.pair[0]));
				}
			}
			return {
				...t,
				crash: o,
				cls: a
			};
		}), l = (e, t, n) => {
			for (let r of e) {
				if (r.path === n) {
					G.set(t, r.content);
					let e = W.findIndex((e) => e.path === n);
					e >= 0 && (W[e] = {
						path: n,
						content: r.content
					});
				} else Oe.set(r.path, {
					path: r.path,
					content: r.content
				});
				i.mechanicalFixes++, i.substrateFixes++, T(r.classKey, "fixed");
				let e = r.note.replace(/\s+/g, " ").trim().slice(0, 120);
				y.push({
					classKey: r.classKey,
					editShape: e,
					afterSnippet: r.content.slice(0, 240),
					path: r.path
				});
			}
		}, f = (t, n, r, i) => {
			let a = {
				path: n,
				content: r
			}, o = Yd(je(), a, i, kh);
			if (!o || (I("rha", t, o.event), !o.fixes || !o.fixes.length)) return !1;
			let s = `boundary-fault|${o.pair ? o.pair.join("⨝") : ""}`;
			return l(o.fixes.map((e) => ({
				...e,
				classKey: s
			})), t, n), I("rha", t, `substrate: ${s} → fixed (0 tok)`), e.onLesson?.(hh(s, i, `boundary seam-heal ${o.pair?.join(" ⨝ ") ?? ""}`)), !0;
		}, p = (e) => {
			let t = 0;
			for (let [r, i] of [...n]) {
				if (i.sig !== e) continue;
				n.delete(r);
				let a = H.findIndex((e) => e === `${r}: crash|unattributed`);
				a >= 0 && H.splice(a, 1), I("auth", r, `unparked — delimiter oracle cleared ${e}`), t++;
			}
			return t;
		}, h = (e, t, n, r) => {
			let i = 0;
			for (let n of e) {
				if (n === t) continue;
				let e = U.find((e) => e.id === n), a = e ? G.get(n) : void 0;
				if (!e || a == null) continue;
				let o = kh(a, r);
				o && (l([{
					path: e.testFile,
					content: o.content,
					note: `propagated frozen-suite spot-heal (${o.classKey}) to ${e.testFile}`,
					classKey: `regex-literal|${r.slice(0, 40)}`
				}], n, e.testFile), I("rha", n, `frozen-suite spot-heal: ${e.testFile} (delimiter:${o.classKey}, ${o.edits} edit${o.edits === 1 ? "" : "s"}, 0 tok)`), I("ir", n, "suite re-frozen after quarantine spot-heal — parses clean"), i++);
			}
			return i;
		}, g = async (t, n) => {
			let a = n[0], o = U.find((e) => e.id === a), s = o ? G.get(o.id) : void 0;
			if (!o || s == null) return !1;
			let c = await e.runSuite(je(), {
				path: o.testFile,
				content: s
			});
			if (!c.crashed) return !1;
			let u = nm("__suite__", c.crashed);
			if (!u.detail.file) {
				let e = Gd(je(), {
					path: o.testFile,
					content: s
				}, c.crashed);
				if (e.file) u.detail.file = e.file;
				else if (e.miss) {
					let n = {
						path: o.testFile,
						content: s
					}, i = je(), a = ju(i, n), l = !Mu(c.crashed), u = l ? [] : Xd(i, n), d = !l && r.has(a) ? a : void 0;
					if (!l && !d && r.add(a), he("rha", null, Nu({
						miss: e.miss,
						crashMessage: c.crashed,
						seams: d ? [] : u,
						programHash: d ? void 0 : a,
						suppressSeams: l,
						seamRefHash: d
					})), f(o.id, o.testFile, s, c.crashed)) return p(t), !0;
				}
			}
			let d = {
				path: o.testFile,
				content: s
			};
			i.substrateAttempts++;
			let m = wm(u, je(), d, V);
			re(u.classKey, m, o.id);
			let g;
			if (m.status === "fixed" && m.fix) g = m.fixes?.length ? m.fixes : [m.fix];
			else {
				m.status === "refused" ? i.substrateRefusals++ : (m.status === "cataloged" || m.status === "catalog-drift" || m.status === "no-handler") && (i.substrateNoHandler++, I("rha", null, `substrate: ${u.classKey} → ${_m(m)} (0 tok)`), m.status === "catalog-drift" && he("rha", null, [zp(u.message)]));
				let e = [{
					path: o.testFile,
					content: s
				}];
				if (u.detail.file && u.detail.file !== o.testFile) {
					let t = je().find((e) => e.path === u.detail.file);
					t && e.push({
						path: t.path,
						content: t.content
					});
				}
				let t = [];
				for (let n of e) {
					let e = kh(n.content, c.crashed);
					e && e.content !== n.content && t.push({
						path: n.path,
						content: e.content,
						note: `delimiter oracle last-sweep (${e.classKey}, ${e.edits} edit${e.edits === 1 ? "" : "s"}) on ${n.path}`,
						classKey: u.classKey
					});
				}
				if (!t.length) return I("rha", null, `crash quarantine diagnosis: ${u.classKey} → ${m.status}(${m.reason ?? ""})`), !1;
				g = t;
			}
			if (u.kind === "duplicate-decl" || u.kind === "regex-literal" || u.kind === "transpile" || u.kind === "crash") {
				let e = je().map((e) => {
					let t = g.find((t) => t.path === e.path);
					return t ? {
						path: e.path,
						content: t.content
					} : e;
				});
				for (let t of g) e.some((e) => e.path === t.path) || (e = [...e, {
					path: t.path,
					content: t.content
				}]);
				let t = !1;
				if (u.kind === "duplicate-decl") {
					let n = Ud(e);
					n && /has already been declared/i.test(n) && (t = !0);
					for (let n of g) if (n.path !== o.testFile && Fd(Nd(e, n.path))) {
						t = !0;
						break;
					}
				} else for (let n of g) if (n.path !== o.testFile && Fd(Nd(e, n.path))) {
					t = !0;
					break;
				}
				if (t) return i.substrateRefusals++, I("rha", null, `crash quarantine diagnosis: ${u.classKey} → refused(probe-failed)`), !1;
			}
			l(g, o.id, o.testFile);
			let _ = g.find((e) => e.path === o.testFile), v = _ != null;
			v && (I("rha", o.id, `frozen-suite spot-heal: ${o.testFile} (delimiter:${u.classKey.split("|")[0]}, 0 tok)`), I("ir", o.id, "suite re-frozen after quarantine spot-heal — parses clean"));
			for (let t of g) e.onLesson?.(hh(t.classKey, u.message, t.note));
			return I("rha", null, `crash quarantine diagnosis: ${u.classKey} → fixed (0 tok)`), v && h(n, o.id, _, c.crashed), p(t), !0;
		}, v = async () => {
			let t = /* @__PURE__ */ new Map();
			for (let n of U) {
				let r = G.get(n.id);
				if (r == null) continue;
				ue();
				let i = await e.runSuite(je(), {
					path: n.testFile,
					content: r
				});
				if (!i.crashed) continue;
				let a = qp(i.crashed);
				t.set(a, [...t.get(a) ?? [], n.id]);
			}
			for (let [e, n] of t) n.length < 2 || (a("crash"), I("rha", null, `crash quarantine: ${e} across ${n.length} features — ladders frozen`), await g(e, n));
		};
		await e.onPhaseGate?.("build"), ue(), await v();
		let b = async () => {
			for (let [t] of [...n]) {
				let r = U.find((e) => e.id === t), i = r ? G.get(t) : void 0;
				if (!r || i == null) continue;
				let a = await e.runSuite(je(), {
					path: r.testFile,
					content: i
				});
				!a.crashed && a.failures.length === 0 && (n.delete(t), I("auth", t, "unparked — shared artifact change cleared crash"));
			}
		};
		for (let r of U) {
			let m = G.get(r.id);
			if (m == null || n.has(r.id) || ke.has(r.id)) continue;
			i.nodesTotal++;
			let h = _e.get(r.id) ?? null, g = /* @__PURE__ */ new Set(), x = { cur: null }, S = /* @__PURE__ */ new Map(), w = !1, T = 0, E = !1, ee = 0, A = /* @__PURE__ */ new Map(), ie = "", ae = $h(), j = 0, ce = "", de = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Set(), ge = [];
			{
				ue();
				let t = await e.runSuite(je(), {
					path: r.testFile,
					content: m
				});
				if (ee = t.total, !t.crashed && t.failures.length === 0) {
					i.passesPerFeature[r.id] = 0, i.nodesBuiltCleanFirstPass++, I("auth", r.id, "converged in 0 passes");
					continue;
				}
				if (t.crashed) {
					a("execution");
					let o = c(r, t, m)[0]?.cls;
					if (o && Gp(o.kind)) {
						let a = {
							path: r.testFile,
							content: m
						};
						if (!Jp(o, je(), a)) {
							i.substrateAttempts++;
							let s = wm(o, je(), a, V);
							if (re(o.classKey, s, r.id), s.status === "fixed" && s.fix) {
								let t = s.fixes?.length ? s.fixes : [s.fix], n = !0;
								if (o.kind === "duplicate-decl") {
									let e = je().map((e) => {
										let n = t.find((t) => t.path === e.path);
										return n ? {
											path: e.path,
											content: n.content
										} : e;
									}), r = Ud(e);
									r && /has already been declared/i.test(r) && (n = !1);
									for (let r of t) if (Fd(Nd(e, r.path))) {
										n = !1;
										break;
									}
								}
								if (n) {
									l(t, r.id, r.testFile), m = G.get(r.id) ?? m;
									for (let n of t) {
										ie = `substrate: ${n.note}`;
										let t = /delimiter oracle/.test(n.note) ? " [delimiter oracle heal]" : "";
										I("rha", r.id, `substrate: ${o.classKey} → fixed (0 tok)${t}`), e.onLesson?.(hh(n.classKey, o.message, n.note));
									}
									let n = await e.runSuite(je(), {
										path: r.testFile,
										content: m
									});
									if (!n.crashed && n.failures.length === 0) {
										i.passesPerFeature[r.id] = 0, I("auth", r.id, "converged in 0 passes"), await b();
										continue;
									}
								} else i.substrateRefusals++;
							} else s.status === "refused" ? (i.substrateRefusals++, I("rha", r.id, `substrate: ${o.classKey} → refused(${s.reason ?? "unproven"}) (0 tok)`)) : (s.status === "cataloged" || s.status === "catalog-drift" || s.status === "no-handler") && (i.substrateNoHandler++, I("rha", r.id, `substrate: ${o.classKey} → ${_m(s)} (0 tok)`), s.status === "catalog-drift" && he("rha", r.id, [zp(o.message)]));
							let u = await e.runSuite(je(), {
								path: r.testFile,
								content: m
							});
							if (!Jp(c(r, u, m)[0]?.cls ?? o, je(), a)) if (f(r.id, r.testFile, m, u.crashed ?? t.crashed)) {
								m = G.get(r.id) ?? m;
								let t = await e.runSuite(je(), {
									path: r.testFile,
									content: m
								});
								if (!t.crashed && t.failures.length === 0) {
									i.passesPerFeature[r.id] = 0, I("auth", r.id, "converged in 0 passes"), await b();
									continue;
								}
							} else {
								n.set(r.id, { sig: qp(t.crashed) }), H.push(`${r.id}: crash|unattributed`), i.passesPerFeature[r.id] = 0, I("rha", r.id, "blocked-crash: parked (crash|unattributed)");
								continue;
							}
						}
					}
				}
			}
			let B = async () => {
				ue();
				let t = await e.runSuite(je(), {
					path: r.testFile,
					content: m
				});
				ee = t.total;
				let n = c(r, t, m), i = new Set(n.map((e) => e.cls.classKey));
				for (let [t, n] of A) !i.has(t) && ie && e.onLesson?.(hh(t, n, ie));
				A = new Map(n.map((e) => [e.cls.classKey, e.message]));
				let a = new Set(n.map((e) => e.name));
				for (let e of a) S.set(e, (S.get(e) ?? 0) + 1);
				for (let e of [...S.keys()]) a.has(e) || S.delete(e);
				for (let e of n) g.add(`${e.name === "__suite__" ? "" : e.name + ": "}${e.message.split("\n")[0].slice(0, 160)}`);
				for (let e of n) if (e.crash) {
					let t = qp(e.message);
					N.add(`crash-sig|${t}`);
					let n = F.get(t);
					n || (n = /* @__PURE__ */ new Set(), F.set(t, n)), n.add(r.id);
				} else N.add(`${r.id}|${e.name}`);
				return I("auth", r.id, o(n, t.total)), n;
			}, U = async (t, n) => {
				let o = _(t, r);
				o.length && I("rha", r.id, `boundary violations dropped: ${o.join("; ")}`);
				let s = t.filter((e) => r.files.includes(e.path)), c = async (t, n) => {
					let o = await Td(t, [...n.filter((e) => e.path !== t.path), t]);
					return o.ok && o.gateUnavailable && me("rha", r.id), o.ok ? (Oe.set(t.path, t), !0) : (i.parsePoisonIncidents++, a("parse"), I("rha", r.id, o.event), e.onLesson?.(hh(Ed(t.path, o.message), o.message, "program-parse rejection — incumbent kept")), !1);
				};
				if (n?.vet) {
					let e = je().filter((e) => !s.some((t) => t.path === e.path)), t = yp(s, r.stubs), a = /* @__PURE__ */ new Set();
					for (let e of t.fixes) {
						let t = `${e.path}\0${e.note}`;
						a.has(t) || (a.add(t), I("rha", r.id, `export-conformance: ${e.note} (0 tok)`), i.mechanicalFixes++, i.substrateFixes++);
					}
					let o = t.files, { ok: l, rejected: u, gateUnavailable: d } = await dd(o, e);
					d && z("rha", r.id);
					for (let e of u) I("rha", r.id, `${n.label ?? "draw"} rejected: ${e.reason} in ${e.path}`);
					let f = u.length === 0, p = [];
					for (let t of l) {
						if (!await c(t, [...e, ...p])) {
							f = !1;
							continue;
						}
						p.push(t);
					}
					return f;
				}
				let l = !0;
				for (let e of s) await c(e, je()) || (l = !1);
				return l;
			}, ve = (e) => e.map((e) => {
				let t = e.cls?.detail.file || r.files[0] || "", n = e.crash || e.cls?.kind === "regex-literal" || e.cls?.kind === "duplicate-decl" || e.cls?.kind === "transpile" || e.cls?.kind === "crash" && !!e.cls.detail.file, i = e.cls ? Kp(e.cls) : null, a = i && !e.message.includes(i) ? `${e.message}\n${i}` : e.message;
				return n ? {
					bugClass: "syntax",
					file: t,
					line: null,
					message: a,
					featureId: r.id
				} : {
					bugClass: "test-failure",
					file: r.files[0] ?? "",
					line: null,
					message: a,
					featureId: r.id,
					testName: e.name
				};
			}), ye = (e) => {
				let t = [...A.entries()].filter(([t]) => t === e || t.startsWith("boundary-fault|") || t === "crash|suite").map(([, e]) => e)[0] ?? [...A.values()][0];
				if (t && f(r.id, r.testFile, m, t)) return m = G.get(r.id) ?? m, !0;
				if (t) {
					let i = {
						path: r.testFile,
						content: m
					}, a = $d(je(), i, t);
					if (a && (I("rha", r.id, a.event), he("rha", r.id, [a.event]), a.set.length)) {
						let o = ef([...je(), i], a.set, kh, t);
						if (o.length) return l(o.map((e) => ({
							...e,
							classKey: `ddmin|${a.set.join("⨝")}`
						})), r.id, r.testFile), m = G.get(r.id) ?? m, I("rha", r.id, `ddmin heal applied on [${a.set.join(", ")}] (0 tok)`), p(e), !0;
						E = !0, n.set(r.id, { sig: e });
						let s = `crash|unattributed — ${a.event}`;
						return H.some((e) => e.startsWith(`${r.id}: crash|unattributed`)) || H.push(`${r.id}: ${s}`), I("rha", r.id, `blocked-crash: parked (${a.event})`), !1;
					}
				}
				return E = !0, n.set(r.id, { sig: e }), H.some((e) => e.startsWith(`${r.id}: crash|unattributed`)) || H.push(`${r.id}: crash|unattributed`), I("rha", r.id, "blocked-crash: parked (crash|unattributed)"), !1;
			}, be = await te({
				measure: B,
				signature: (e) => e.map((e) => `${e.name}|${e.message.split("\n")[0]}`).sort().join("~"),
				maxPasses: t.maxPasses,
				stallLimit: t.stallLimit,
				progressStall: t.progressStall,
				abort: () => E,
				repair: async (t, n) => {
					if (ue(), E) return;
					let o = t.map((e) => e.cls).filter(Boolean), l = {
						path: r.testFile,
						content: m
					}, u = !1, f = !1, p = !1;
					for (let t of o) {
						i.substrateAttempts++;
						let n = wm(t, je(), l, V);
						if (re(t.classKey, n, r.id), n.status === "cataloged" || n.status === "catalog-drift" || n.status === "no-handler") {
							i.substrateNoHandler++, I("rha", r.id, `substrate: ${t.classKey} → ${_m(n)} (0 tok)`), n.status === "catalog-drift" && he("rha", r.id, [zp(t.message)]);
							continue;
						}
						if (n.status === "refused" || !n.fix) {
							if (i.substrateRefusals++, I("rha", r.id, `substrate: ${t.classKey} → refused(${n.reason ?? "unproven"}) (0 tok)`), Gp(t.kind)) {
								if (!t.detail.file) {
									let e = Kd(je(), l, t.message);
									e && (t.detail.file = e);
								}
								if (!Jp(t, je(), l)) {
									if (ye(t.classKey)) {
										u = !0;
										continue;
									}
									f = !0;
									break;
								}
								p = !0, f = !0;
							}
							continue;
						}
						let a = n.fixes?.length ? n.fixes : [n.fix];
						if (t.kind === "regex-literal" || t.kind === "transpile" || t.kind === "crash" || t.kind === "duplicate-decl") {
							let e = je().map((e) => {
								let t = a.find((t) => t.path === e.path);
								return t ? {
									path: e.path,
									content: t.content
								} : e;
							});
							for (let t of a) e.some((e) => e.path === t.path) || (e = [...e, {
								path: t.path,
								content: t.content
							}]);
							let n = !1;
							if (t.kind === "duplicate-decl") {
								let t = Ud(e);
								t && /has already been declared/i.test(t) && (n = !0);
								for (let t of a) if (Fd(Nd(e, t.path))) {
									n = !0;
									break;
								}
							} else for (let t of a) if (Fd(Nd(e, t.path))) {
								n = !0;
								break;
							}
							if (n) {
								if (i.substrateRefusals++, I("rha", r.id, `substrate: ${t.classKey} → refused(probe-failed) (0 tok)`), Gp(t.kind) && !Jp(t, je(), l)) {
									if (ye(t.classKey)) {
										u = !0;
										continue;
									}
									f = !0;
									break;
								}
								Gp(t.kind) && (p = Jp(t, je(), l), f = !0);
								continue;
							}
						}
						for (let n of a) {
							if (n.path === r.testFile) {
								m = n.content, G.set(r.id, n.content);
								let e = W.findIndex((e) => e.path === r.testFile);
								e >= 0 && (W[e] = {
									path: r.testFile,
									content: n.content
								});
							} else Oe.set(n.path, {
								path: n.path,
								content: n.content
							});
							i.mechanicalFixes++, i.substrateFixes++, ie = `substrate: ${n.note}`;
							let a = /delimiter oracle/.test(n.note) ? " [delimiter oracle heal]" : "";
							I("rha", r.id, `substrate: ${t.classKey} → fixed (0 tok)${a}`), e.onLesson?.(hh(n.classKey, t.message, n.note));
						}
						u = !0;
					}
					if (u || f && !p || E) return;
					let _ = t[0]?.cls, b = (!!_?.detail.file && (_.detail.file === r.testFile || _.detail.file.replace(/\.(ts|js)$/, "") === r.testFile.replace(/\.(ts|js)$/, "")) || !!_?.detail.caseName) && (_.kind === "transpile" || _.kind === "regex-literal" || _.kind === "crash" || !!t[0]?.crash);
					if (h && T < 2 && b) {
						T++;
						let n = Ad(h.cases).map((e) => {
							let t = h.cases.find((t) => t.name === e.name);
							return {
								name: t.name,
								kind: t.kind,
								errors: [e.error]
							};
						});
						if (!n.length && _?.detail.caseName) {
							let e = h.cases.find((e) => e.name === _.detail.caseName || lh(e.name, _.detail.caseName) || _.detail.caseName.endsWith(e.name));
							e && (n = [{
								name: e.name,
								kind: e.kind,
								errors: [t[0]?.message ?? "execution-position crash"]
							}]);
						}
						if (n.length || (n = h.cases.filter((e) => Dd(e.body)).map((e) => ({
							name: e.name,
							kind: e.kind,
							errors: [Dd(e.body)]
						}))), n.length) {
							I("rha", r.id, `substrate: pinpointed ${n.length} unparseable case(s) — IR-side regeneration (impl untouched)`);
							try {
								let t = h.cases.map((e) => {
									if (!n.some((t) => t.name === e.name)) return e;
									let t = Xl(e);
									return t && Om(t) ? (i.mechanicalFixes++, {
										...e,
										body: t,
										clade: e.clade ?? Yl(e)
									}) : e;
								}), a = n.filter((e) => Ad(t.filter((t) => t.name === e.name)).length > 0);
								if (a.length) {
									let n = xg(a), o = [];
									for (let s = 0; s < Zh.length; s++) {
										let c = Zh[s];
										ue(), i.permutationDraws++;
										let l = dh(a, (await e.llm.fixTestCases(V, r, n, [], h.imports, {
											temperature: c,
											candidate: {
												n: s + 1,
												k: Zh.length
											}
										})).cases);
										i.mechanicalFixes += l.unwrapFixes;
										let u = t.map((e) => {
											let t = a.findIndex((t) => lh(t.name, e.name));
											return t >= 0 && l.cases[t] ? {
												...e,
												...l.cases[t],
												name: a[t].name,
												kind: a[t].kind
											} : e;
										}), d = D(r, h.imports, u), f = !!kd(d) || !!C(d).length, p = Ad(u.filter((e) => a.some((t) => lh(t.name, e.name)))).length;
										o.push({
											value: u,
											temp: c,
											score: f ? 0 : Math.max(0, a.length - p),
											findings: f ? a.length + 1 : p,
											label: f ? "unparseable" : `${a.length - p}/${a.length} healed`
										});
									}
									if (o.length) {
										let e = ng(o);
										i.permutationWins++, I("rha", r.id, rg(e)), t = e.picked.value;
									}
								}
								h = {
									imports: h.imports,
									cases: t
								};
								let o = D(r, h.imports, h.cases);
								if (!C(o).length && !kd(o)) {
									m = o, G.set(r.id, o);
									let e = W.findIndex((e) => e.path === r.testFile);
									e >= 0 && (W[e] = {
										path: r.testFile,
										content: o
									}), _e.set(r.id, h), i.irSurgeries++, ie = "IR-side case regeneration (suite did not parse)", I("rha", r.id, "suite re-frozen — parses clean");
									return;
								}
								I("rha", r.id, "case regeneration still does not parse — discarded");
							} catch (e) {
								I("rha", r.id, `IR-side regeneration failed: ${e instanceof Error ? e.message : String(e)}`);
							}
						}
					}
					let x = [...S.entries()].filter(([, e]) => e >= 3).map(([e]) => e);
					if (!w && h && n >= 3 && x.length && !t[0]?.crash) {
						w = !0;
						let n = h.cases.filter((e) => x.some((t) => t.includes(e.name))).map((e) => ({
							name: e.name,
							kind: e.kind,
							errors: t.filter((t) => t.name.includes(e.name)).map((e) => e.message.slice(0, 300))
						})).filter((e) => e.errors.length);
						if (n.length) {
							I("rha", r.id, `IR-case surgery: ${n.length} cases fail every pass — bounded conform-to-stub redraw`);
							try {
								let t = new Map(h.cases.map((e) => [e.name, e.body])), a = h.cases.map((e) => {
									if (!n.some((t) => t.name === e.name)) return e;
									let t = Xl(e);
									return t && Om(t) ? (i.mechanicalFixes++, I("rha", r.id, `case "${e.name}" rebound via clade (0 tok)`), {
										...e,
										body: t,
										clade: e.clade ?? Yl(e)
									}) : e;
								}), o = n.filter((e) => a.find((t) => t.name === e.name)?.body === h.cases.find((t) => t.name === e.name)?.body);
								if (o.length) {
									let t = xg(o), n = [];
									for (let s = 0; s < Zh.length; s++) {
										let c = Zh[s];
										ue(), i.permutationDraws++;
										let l = dh(o, (await e.llm.fixTestCases(V, r, t, [], h.imports, {
											temperature: c,
											candidate: {
												n: s + 1,
												k: Zh.length
											}
										})).cases);
										i.mechanicalFixes += l.unwrapFixes;
										let u = a.map((e) => {
											let t = o.findIndex((t) => lh(t.name, e.name));
											return t >= 0 && l.cases[t] ? {
												...e,
												...l.cases[t],
												name: o[t].name,
												kind: o[t].kind,
												clade: e.clade
											} : e;
										}), d = D(r, h.imports, u), f = !!C(d).length || !!kd(d);
										n.push({
											value: u,
											temp: c,
											score: f ? 0 : o.length,
											findings: +!!f,
											label: f ? "invalid suite" : `${o.length} redrawn`
										});
									}
									if (n.length) {
										let e = ng(n);
										i.permutationWins++, I("rha", r.id, rg(e)), a = e.picked.value;
									}
								}
								h = {
									imports: h.imports,
									cases: a
								};
								let s = Op(D(r, h.imports, h.cases), r.testFile, V).content;
								if (!C(s).length) {
									m = s, G.set(r.id, s);
									let e = W.findIndex((e) => e.path === r.testFile);
									e >= 0 && (W[e] = {
										path: r.testFile,
										content: s
									}), _e.set(r.id, h), i.irSurgeries++, i.irSurgeriesInRha++;
									for (let e of n) {
										let n = t.get(e.name) ?? "", i = h.cases.find((t) => t.name === e.name)?.body ?? "";
										if (!i || i === n) continue;
										let a = nm(e.name, e.errors[0] ?? "");
										y.push({
											classKey: a.classKey,
											editShape: `surgery ${Mp(n, i)}`,
											beforeSnippet: n.slice(0, 240),
											afterSnippet: i.slice(0, 240),
											path: r.testFile
										});
									}
									I("rha", r.id, "suite re-frozen after case surgery");
									return;
								}
								I("rha", r.id, "case surgery produced an invalid suite — discarded");
							} catch (e) {
								I("rha", r.id, `IR-case surgery failed: ${e instanceof Error ? e.message : String(e)}`);
							}
						}
					}
					let te = o.find((e) => Gp(e.kind));
					if (te && !Jp(te, je(), l)) return ye(te.classKey), void 0;
					let O = _h(o), A = O.length ? t.filter((e) => e.cls && e.cls.classKey === O[0].classKey) : t, N = mh(ph(e.lessons ?? [], O.map((e) => e.classKey))), P = O[0]?.classKey ?? "", F = P ? Wp(P) : [], le = [ul(P), F.length ? `solution-strata order: ${F.join(" → ")}` : ""].filter(Boolean).join("\n"), me = A.map((e) => e.cls ? Kp(e.cls) : null).filter((e) => !!e), z = "", B = null, H = null, be = O[0] ? Gp(O[0].kind) : !1;
					if (P && Xp(P)) {
						I("rha", r.id, `repair skipped: ${P} is mechanical-only (0 model draws)`);
						return;
					}
					if (P && Zp(P, V)) {
						I("rha", r.id, `repair skipped: ${P} is suite-scaffold-owned (0 impl draws)`);
						return;
					}
					P && P === ce && j >= 2 && !ae.escalated && (ae = eg(ae), I("rha", r.id, tg(n, "spread widened")));
					let K = ff({
						cls: O[0] ?? _ ?? null,
						files: je(),
						symbol: r.exports[0]?.symbol ?? null,
						fallbackFile: r.files[0] ?? null
					}), xe = null;
					if (O[0] && mf(O[0].kind) && h) {
						let e = h.cases.find((e) => A.some((t) => t.name === e.name || t.name.endsWith(`> ${e.name}`) || t.name.endsWith(`: ${e.name}`))), t = r.exports[0]?.file ?? r.files[0];
						if (e && t) {
							let n = gf(e.body, r.exports.map((e) => e.symbol));
							xe = vf(await Bd(je(), t, n));
						}
					}
					{
						let t = Dl({
							spec: V,
							feature: r,
							parts: h,
							stubs: r.stubs,
							lessons: e.lessons ?? [],
							siblingParts: _e,
							siblingImpls: je().filter((e) => !r.files.includes(e.path)),
							target: P || A[0]?.name || "freeform",
							stage: "repair",
							conceptText: k.get(r.id) ?? null,
							substrateHandoff: ne(r.id),
							findingEvidence: [...me, ...A.map((e) => e.message.split("\n")[0] ?? "")].filter(Boolean).join("\n"),
							exhibitText: K?.text ?? null,
							traceText: xe,
							signature: r.exports[0] ? {
								name: r.exports[0].symbol,
								params: [],
								returnType: "unknown"
							} : null
						});
						I("rha", r.id, t.logLine), z = Ol(t), i.superbufferDraws++, be || (B = t.templates.length > 0, H = !!t.pages.substrate);
					}
					s.has(r.id) || (s.add(r.id), i.boundedLoopNodes++), i.boundedLoopIterations++;
					let Se = de.get(P) ?? 0;
					if (P && Se < wg.length) {
						de.set(P, Se + 1);
						let a = wg[Se], o = Math.max(0, ee - t.length), s = [
							"L2 procedure dossier — schema-guided interpretation. Execute the playbook below against the finding; do not ideate beyond it.",
							`bug schema: classKey=${P}; kind=${O[0]?.kind ?? "unknown"}; stratum=${O[0]?.stratum ?? "(uncataloged)"}${O[0]?.templateId ? `; template=${O[0].templateId}` : ""}`,
							le,
							...me,
							...ge.map((e) => `licensed intent addendum: ${e}`),
							N,
							z,
							[...g].slice(-15).join("\n")
						].filter(Boolean).join("\n\n");
						i.l2Draws++, i.repairDraws++, i.candidatesDrawn++, i.repairCandidatesDrawn++, ie = `L2 procedure loop ${Se + 1}/${wg.length} on ${P}`, I("rha", r.id, `L2 procedure loop ${Se + 1}/${wg.length} [${P}] t=${a} (K=1)`);
						let l = {
							spec: V,
							feature: r,
							findings: ve(A),
							parallelInstances: [],
							frozenTest: m,
							ownedFiles: [],
							dependencyContext: Me(r),
							failureOutput: s,
							attempt: n,
							lineage: [`tier1 L2 loop ${Se + 1}: ${P}`]
						}, u = new Map(r.files.map((e) => [e, Oe.get(e)])), d = () => {
							for (let e of r.files) {
								let t = u.get(e);
								t ? Oe.set(e, t) : Oe.delete(e);
							}
						};
						try {
							let t = await e.llm.repair(l, {
								temperature: a,
								candidate: {
									n: 1,
									k: 1
								},
								attempt: n,
								attemptLabel: "pass",
								purpose: `L2 procedure: ${P}`
							}), s = nf(t.filter((e) => r.files.includes(e.path))), u = af(s, fe, pe);
							if (u) {
								i.corpseRejections++, i.fixesUnsuccessful++, I("rha", r.id, of(P, u) + (Se + 1 >= wg.length ? " (L2 exhausted → L3 permutation next)" : "")), ae.escalated || (ae = eg(ae));
								return;
							}
							fe.add(s), await U(t);
							let f = await e.runSuite(je(), {
								path: r.testFile,
								content: m
							}), p = c(r, f, m), h = !f.crashed && !p.some((e) => e.cls?.classKey === P), g = f.crashed ? 0 : Math.max(0, f.total - f.failures.length);
							if (L({
								classKey: P,
								layer: "L2",
								temp: a,
								score: g,
								findings: f.crashed ? 1 : f.failures.length,
								parseStatus: f.crashed ? "crashed" : "parsed",
								hash: s,
								exhibitHash: K?.hash
							}), h || ag(g, o)) {
								d(), await U(t, {
									vet: !0,
									label: "L2 winner"
								}), i.l2Wins++, i.fixesL2++, i.candidatesAccepted++, j = 0, ce = P, h ? (i.l2Bullseyes++, ae = $h(), I("rha", r.id, `L2 bullseye: ${P} resolved (loop ${Se + 1}, ${g}/${f.total} passing)`)) : I("rha", r.id, `L2 improvement kept: ${g}/${f.total} passing — re-enters L1`);
								return;
							}
							d(), i.fixesUnsuccessful++, P === ce ? j++ : (ce = P, j = 1), I("rha", r.id, `L2 loop ${Se + 1}/${wg.length} no improvement — incumbent kept` + (Se + 1 >= wg.length ? " (L2 exhausted → L3 permutation next)" : ""));
							return;
						} catch (e) {
							d(), i.fixesUnsuccessful++, I("rha", r.id, `L2 draw failed: ${e instanceof Error ? e.message : String(e)}`);
							return;
						}
					}
					if (e.onJudgment && O[0] && (O[0].kind === "assertion" || O[0].kind === "throw-mismatch") && h) {
						let t = (e, t) => e === t || e.endsWith(`> ${t}`) || e.endsWith(`: ${t}`), n = (() => {
							for (let n of h.cases) {
								let i = A.find((e) => t(e.name, n.name));
								if (!i || R.has(n.name)) continue;
								let a = zf({
									caseName: n.name,
									expected: i.cls?.detail.expected ?? O[0].detail.expected,
									feature: r,
									prompt: e.rawPrompt ?? e.prompt
								});
								if (!a.licensed) return {
									judgeCase: n,
									chain: a,
									err: i
								};
							}
							return null;
						})();
						if (n) {
							let { judgeCase: t, chain: a } = n;
							{
								R.add(t.name), i.judgmentGates++;
								let o = n.err.cls?.detail ?? O[0].detail, s = {
									featureId: r.id,
									caseName: t.name,
									classKey: P,
									assertion: t.body.slice(0, 400),
									expected: o.expected,
									received: o.received,
									exhibit: K?.text,
									trace: xe ?? void 0,
									licenseSearch: a.searched
								};
								I("rha", r.id, `judgment gate: case "${t.name}" [${P}] — ${a.searched}`);
								let c = null;
								try {
									c = await e.onJudgment(s);
								} catch (e) {
									I("rha", r.id, `judgment resolver failed: ${e instanceof Error ? e.message : String(e)} — ladder continues`);
								}
								if (c) {
									let n = (/* @__PURE__ */ new Date()).toISOString();
									c.source === "operator" ? i.judgmentOperator++ : i.judgmentLlm++, I("rha", r.id, Uf(c, n));
									let a = d.find((e) => e.featureId === r.id && e.caseName === t.name);
									a && (a.license = `${a.license} → ${Hf(c.source, n)}`);
									let s = (e) => {
										let t = Op(D(r, h.imports, e), r.testFile, V).content;
										if (C(t).length) return !1;
										h = {
											imports: h.imports,
											cases: e
										}, m = t, G.set(r.id, t);
										let n = W.findIndex((e) => e.path === r.testFile);
										return n >= 0 && (W[n] = {
											path: r.testFile,
											content: t
										}), _e.set(r.id, h), !0;
									}, l = () => s(h.cases.filter((e) => e.name !== t.name)) ? (i.judgmentDropped++, I("rha", r.id, `judgment: case "${t.name}" dropped — suite re-frozen (coverage reduced, honest)`), !0) : !1;
									if (c.action === "drop") {
										if (l()) return;
										I("rha", r.id, "judgment drop produced invalid suite — ruling voided, ladder continues");
									} else if (c.action === "amend") {
										let n = !1;
										for (let i = 0; i < Zh.length && !n; i++) try {
											let a = [{
												name: t.name,
												kind: t.kind,
												errors: [
													"JUDGMENT RULING: amend this case to accept the implementation's observed behavior.",
													o.expected == null ? "" : `previously expected: ${o.expected}`,
													o.received == null ? "" : `observed (accept this): ${o.received}`,
													xe ?? ""
												].filter(Boolean)
											}], c = await e.llm.fixTestCases(V, r, a, [], h.imports, {
												temperature: Zh[i],
												candidate: {
													n: i + 1,
													k: Zh.length
												},
												purpose: `judgment-amend: ${r.id}`
											}), l = dh(a.map((e) => ({
												name: e.name,
												kind: e.kind
											})), c.cases).cases[0]?.body;
											if (!l || !Om(l) || Ad([{
												name: t.name,
												body: l
											}]).length) {
												I("rha", r.id, `judgment amend try ${i + 1}/${Zh.length}: draw unusable`);
												continue;
											}
											let u = h.cases.map((e) => e.name === t.name ? {
												...e,
												body: l
											} : e), d = Op(D(r, h.imports, u), r.testFile, V).content, f = await e.runSuite(Wf(V), {
												path: r.testFile,
												content: d
											});
											if ((f.crashed != null || f.failures.some((e) => e.name === t.name || e.name.endsWith(`> ${t.name}`) || e.name.endsWith(`: ${t.name}`))) && s(u)) {
												n = !0, I("rha", r.id, `judgment: case "${t.name}" amended and re-frozen (born-red honest) — re-measuring`);
												return;
											}
											I("rha", r.id, `judgment amend try ${i + 1}/${Zh.length} refused: amended case vacuous vs stubs`);
										} catch (e) {
											I("rha", r.id, `judgment amend try ${i + 1}/${Zh.length} failed: ${e instanceof Error ? e.message : String(e)}`);
										}
										if (I("rha", r.id, "judgment amend exhausted — dropping instead"), l()) return;
									} else if (c.action === "direct" && c.intentText) {
										ge.push(`${c.intentText} [${Hf(c.source, n)}]`), de.set(P, wg.length - 1), I("rha", r.id, "judgment: repair now carries the licensed intent addendum — ladder continues directed");
										return;
									}
								}
							}
						}
					}
					ie = `LLM repair pass ${n} (permutation) on ${O[0]?.classKey ?? "all"}`, I("rha", r.id, `repair pass ${n}: ${A.length}/${t.length} findings${O[0] ? ` [${O[0].classKey}]` : ""}${N ? " + checked idioms" : ""}${z ? " + superbuffer" : ""}, permutation K=${ae.k}`);
					let q = {
						spec: V,
						feature: r,
						findings: ve(A),
						parallelInstances: [],
						frozenTest: m,
						ownedFiles: [],
						dependencyContext: Me(r),
						failureOutput: [
							le,
							...me,
							...ge.map((e) => `licensed intent addendum: ${e}`),
							z,
							N,
							[...g].slice(-30).join("\n")
						].filter(Boolean).join("\n\n"),
						attempt: n,
						lineage: [`tier1 authenticate pass ${n}: ${t.length} findings`]
					}, Ce = new Map(r.files.map((e) => [e, Oe.get(e)])), we = () => {
						for (let e of r.files) {
							let t = Ce.get(e);
							t ? Oe.set(e, t) : Oe.delete(e);
						}
					}, Te = [], Ee = [], De = Math.max(0, ee - t.length), ke = t[0]?.crash ? qp(t[0].message) : null;
					try {
						i.permBatches++;
						for (let t = 0; t < ae.k; t++) {
							let o = ae.temps[t] ?? ae.temps[ae.temps.length - 1];
							ue(), we(), i.permutationDraws++, i.permCandidates++, i.candidatesDrawn++, i.repairCandidatesDrawn++, i.repairDraws++;
							let s = await e.llm.repair(q, {
								temperature: o,
								candidate: {
									n: t + 1,
									k: ae.k
								},
								attempt: n,
								attemptLabel: "pass",
								purpose: P || "all"
							}), c = nf(s.filter((e) => r.files.includes(e.path))), l = af(c, fe, pe);
							if (l) {
								i.corpseRejections++, I("rha", r.id, of(P, l)), ae.escalated || (ae = eg(ae));
								continue;
							}
							fe.add(c), await U(s);
							let u = await e.runSuite(je(), {
								path: r.testFile,
								content: m
							});
							if (u.crashed && /transpile |Invalid or unexpected token|Unexpected token|Invalid regular expression/i.test(u.crashed)) {
								let t = !1;
								s = s.map((e) => {
									let n = kd(e.content), r = n ?? u.crashed;
									if (!n && !/Invalid|Unexpected/i.test(u.crashed)) return e;
									let i = Wm(e.path, e.content, r);
									return i ? (t = !0, {
										...e,
										content: i.content
									}) : e;
								}), t && (await U(s), u = await e.runSuite(je(), {
									path: r.testFile,
									content: m
								}), (!u.crashed || !/transpile |Invalid or unexpected token|Unexpected token/i.test(u.crashed)) && (i.mechanicalFixes++, i.substrateFixes++, I("rha", r.id, `substrate: polished permutation candidate t=${o} (0 tok)`))), u.crashed && /transpile |Invalid or unexpected token|Unexpected token|Invalid regular expression/i.test(u.crashed) && (i.fixesUnparseable++, a("parse"));
							}
							let d = u.crashed ? 1 : u.failures.length, f = u.crashed ? 0 : Math.max(0, u.total - u.failures.length);
							Ee.push(u.crashed ? qp(u.crashed) : null), Te.push({
								value: s,
								temp: o,
								score: f,
								findings: d,
								label: u.crashed ? "crashed" : `${f}/${u.total} passing`
							}), L({
								classKey: P || "freeform",
								layer: "L3",
								temp: o,
								score: f,
								findings: d,
								parseStatus: u.crashed ? /transpile |Invalid or unexpected token|Unexpected token/i.test(u.crashed) ? "unparseable" : "crashed" : "parsed",
								hash: c,
								exhibitHash: K?.hash
							});
						}
						if (ke && Te.length > 0 && Ee.length === Te.length && Ee.every((e) => e === ke)) {
							we(), I("rha", r.id, "external-fault inferred"), await v();
							return;
						}
						if (Te.length) {
							let t = ng(Te);
							if (i.permutationWins++, !ag(t.picked.score, De)) we(), i.fixesUnsuccessful++, I("rha", r.id, rg(t)), I("rha", r.id, ig(n)), B != null && oe(B, !1), H != null && Pp(se, H, !1), P === ce ? j++ : (ce = P, j = 1);
							else {
								if (i.permImproved++, i.candidatesAccepted++, i.fixesL3++, I("rha", r.id, rg(t)), we(), await U(t.picked.value, {
									vet: !0,
									label: "repair winner"
								}), j = 0, ce = P, ae = $h(), z) {
									i.superbufferWins++;
									let t = kl({
										classKey: P,
										caseName: A[0]?.name
									}), n = (M.get(t) ?? 0) + 1;
									if (M.set(t, n), Al(n)) {
										let i = jl({
											patternKey: t,
											featureId: r.id,
											wins: n,
											stubSketch: r.stubs[0]?.content,
											source: "in-run-win"
										});
										e.onCladeCandidate?.(i), I("rha", r.id, Ml(i));
									}
								}
								B != null && oe(B, !0), H != null && Pp(se, H, !0);
							}
						}
					} catch (e) {
						we(), i.fixesUnsuccessful++, I("rha", r.id, `repair draw failed: ${e instanceof Error ? e.message : String(e)}`);
					}
				},
				onStall: async (t, n) => {
					let a = t.filter((e) => e.crash || e.cls?.kind === "crash" || e.cls?.kind === "transpile" || e.cls?.kind === "duplicate-decl" || e.cls?.kind === "regex-literal");
					if (a.length > 0 && !a.some((e) => {
						let t = e.cls?.detail.file;
						return !!t && r.files.includes(t);
					})) return I("rha", r.id, `entropy reset skipped @ pass ${n}: failure not attributed to owned file`), !1;
					I("rha", r.id, `entropy reset @ pass ${n}: fresh implementation from frozen contract`);
					try {
						i.freshDraws++;
						let a = Dl({
							spec: V,
							feature: r,
							parts: h,
							stubs: r.stubs,
							lessons: e.lessons ?? [],
							siblingParts: _e,
							siblingImpls: je().filter((e) => !r.files.includes(e.path)),
							target: `entropy-reset|${r.id}`,
							stage: "build",
							conceptText: k.get(r.id) ?? null,
							signature: r.exports[0] ? {
								name: r.exports[0].symbol,
								params: [],
								returnType: "unknown"
							} : null
						}), o = [
							1,
							1.1,
							Qh
						];
						for (let s = 0; s < o.length; s++) {
							let c = o[s], l = await e.llm.generateImplementation(V, r, m, Me(r), {
								temperature: c,
								avoid: [...g].slice(-20).map((e) => `- ${e}`).join("\n"),
								context: Ol(a),
								purpose: `entropy reset: ${r.files.join(", ")}`,
								attempt: n,
								attemptLabel: "pass",
								candidate: {
									n: s + 1,
									k: o.length
								}
							}), u = nf(l.filter((e) => r.files.includes(e.path))), d = af(u, fe, pe);
							if (d) {
								i.corpseRejections++, I("rha", r.id, of(t[0]?.cls?.classKey ?? "entropy-reset", d) + (s < o.length - 1 ? ` — reset retry ${s + 2}/${o.length} (t=${o[s + 1]})` : ""));
								continue;
							}
							fe.add(u), L({
								classKey: t[0]?.cls?.classKey ?? "entropy-reset",
								layer: "L4",
								temp: c,
								score: 0,
								findings: t.length,
								parseStatus: "parsed",
								hash: u
							});
							let f = l.filter((e) => r.files.includes(e.path)), { rejected: p, gateUnavailable: h } = await dd(f, je().filter((e) => !f.some((t) => t.path === e.path)));
							if (h && z("rha", r.id), p.length) {
								let e = p[0];
								I("rha", r.id, `reset draw rejected: ${e.reason} in ${e.path}`), I("rha", r.id, `entropy reset rejected @ pass ${n}: ${e.reason} in ${e.path}` + (s < o.length - 1 ? ` — reset retry ${s + 2}/${o.length}` : ""));
								continue;
							}
							{
								let e = f[0]?.path ?? r.files[0], n = Oe.get(e)?.content ?? "", i = f[0]?.content ?? "";
								x.cur = {
									classKey: t[0]?.cls?.classKey ?? "entropy-reset",
									before: n,
									after: i,
									path: e
								};
							}
							return await U(l, {
								vet: !0,
								label: "reset draw"
							}), ae = $h(), j = 0, !0;
						}
						return !1;
					} catch (e) {
						return I("rha", r.id, `entropy reset draw failed: ${e instanceof Error ? e.message : String(e)}`), !1;
					}
				}
			});
			i.passesTotal += be.passes, i.passesPerFeature[r.id] = be.passes;
			for (let e of be.errors) if (e.crash) {
				let t = qp(e.message);
				P.add(`crash-sig|${t}`), le.add(t);
				let n = F.get(t);
				n || (n = /* @__PURE__ */ new Set(), F.set(t, n)), n.add(r.id);
			} else P.add(`${r.id}|${e.name}`);
			if (!n.has(r.id)) if (be.errors.length) H.push(`${r.id}: ${o(be.errors, ee)} after ${be.passes} passes${be.stalled ? " (stalled)" : ""}`), be.stalled && (O = pg(O, {
				featureId: r.id,
				caseName: "__feature__",
				kind: "stalled",
				brokenDraw: "(stalled ladder)",
				parseError: o(be.errors, ee),
				snippet: o(be.errors, ee).slice(0, 80)
			}).state);
			else {
				u(r.id);
				let e = x.cur;
				e && be.passes > 0 && e.after && (i.fixesL4++, y.push({
					classKey: e.classKey,
					editShape: `reset ${Mp(e.before, e.after)}`,
					beforeSnippet: e.before.slice(0, 240),
					afterSnippet: e.after.slice(0, 240),
					path: e.path
				}), x.cur = null), I("auth", r.id, `converged in ${be.passes} pass${be.passes === 1 ? "" : "es"}`);
			}
			await b();
		}
		{
			let t = zh({
				frozenByFeature: G,
				lessonKeys: ve,
				irPartsByFeature: _e
			}), r = null;
			for (let a = 1; a <= 3; a++) {
				let o = [...new Set(H.filter((e) => /\(stalled\)/.test(e)).map((e) => e.split(":")[0].trim()).filter(Boolean))];
				if (!o.length) break;
				let s = zh({
					frozenByFeature: G,
					lessonKeys: ve,
					irPartsByFeature: _e
				}), d = bg(t, s), f = !1;
				for (let t of o) {
					let o = gg(O, t, s);
					if (!o.ok && a > 1) if (o.reason === "world unchanged") I("rha", t, `relay instance ${a} proceeding on fresh entropy (world unchanged, salted temps)`);
					else {
						I("rha", t, `relay skipped: ${o.reason ?? "blocked"}`);
						continue;
					}
					let p = U.find((e) => e.id === t), m = p ? G.get(t) : void 0;
					if (!p || m == null || n.has(t)) continue;
					I("rha", t, yg({
						featureId: t,
						instance: a,
						healsDelta: d.heals,
						lessonsDelta: d.lessons,
						worldChanged: a === 1 || d.heals + d.lessons + d.siblings > 0
					})), O = hg(O, t, s), f = !0, r = og(r, {
						instance: a,
						salt: a * 31
					}), ue();
					let h = await e.runSuite(je(), {
						path: p.testFile,
						content: m
					});
					if (!h.crashed && h.failures.length === 0) {
						for (let e = H.length - 1; e >= 0; e--) H[e].startsWith(`${t}:`) && /\(stalled\)/.test(H[e]) && H.splice(e, 1);
						u(t), I("auth", t, `relay converged (instance ${a})`);
						continue;
					}
					let g = c(p, h, m), _ = {
						path: p.testFile,
						content: m
					};
					for (let e of g) {
						if (!e.cls) continue;
						let n = wm(e.cls, je(), _, V);
						i.substrateAttempts++, re(e.cls.classKey, n, t), n.status === "fixed" && n.fix && (l((n.fixes?.length ? n.fixes : [n.fix]).map((t) => ({
							...t,
							classKey: e.cls.classKey
						})), t, p.testFile), I("rha", t, `relay substrate: ${e.cls.classKey} → fixed (0 tok)`));
					}
					let v = await e.runSuite(je(), {
						path: p.testFile,
						content: G.get(t) ?? m
					});
					if (!v.crashed && v.failures.length === 0) {
						for (let e = H.length - 1; e >= 0; e--) H[e].startsWith(`${t}:`) && /\(stalled\)/.test(H[e]) && H.splice(e, 1);
						u(t), I("auth", t, `relay converged after mechanical (instance ${a})`);
					}
				}
				if (t = s, !f) break;
			}
			let a = [...new Set(H.filter((e) => /\(stalled\)/.test(e)).map((e) => e.split(":")[0].trim()))];
			if (a.length) {
				I("rha", null, `relay metaloop: [${a.join(", ")}]`);
				for (let t of a) {
					let n = U.find((e) => e.id === t), r = n ? G.get(t) : void 0;
					if (!n || r == null) continue;
					ue();
					let i = await e.runSuite(je(), {
						path: n.testFile,
						content: r
					});
					if (!i.crashed && i.failures.length === 0) {
						for (let e = H.length - 1; e >= 0; e--) H[e].startsWith(`${t}:`) && /\(stalled\)/.test(H[e]) && H.splice(e, 1);
						I("auth", t, "relay metaloop converged");
					}
				}
			}
		}
		if (m.length) {
			I("rha", null, `case-relay: ${m.length} re-enqueued case(s) — warm-world refill`);
			for (let t of m) {
				ue();
				let r = U.find((e) => e.id === t.featureId), a = r ? _e.get(r.id) : null, o = r ? G.get(r.id) : null, s = !1;
				if (r && a && o != null && !n.has(r.id)) try {
					for (let n = 0; n < Zh.length && !s; n++) {
						let o = Zh[n];
						i.permutationDraws++, i.permCandidates++, i.candidatesDrawn++, i.fillCandidatesDrawn++;
						let c = (await e.llm.fixTestCases(V, r, [{
							name: t.name,
							kind: t.kind,
							errors: ["End-of-run refill: siblings are frozen and implementations are built.", "Write the COMPLETE case body now — assert observable behavior."]
						}], [], a.imports, {
							temperature: o,
							candidate: {
								n: n + 1,
								k: Zh.length
							},
							rescue: !0,
							purpose: `case-relay: ${r.id}`
						})).cases[0]?.body ?? "";
						if (!c.trim()) continue;
						let l = Ad([{
							name: t.name,
							body: c
						}])[0];
						if (l) {
							let e = Bm(c, l.error);
							e && (c = e.body, i.mechanicalFixes++);
						}
						if (!Om(c)) continue;
						let u = {
							name: t.name,
							kind: t.kind,
							body: c,
							clade: Yl({
								name: t.name,
								kind: t.kind,
								body: c
							})
						}, d = {
							imports: a.imports,
							cases: [...a.cases, u]
						}, f = Op(D(r, d.imports, d.cases), r.testFile, V).content;
						if (C(f).length || kd(f)) continue;
						let p = await e.runSuite(Wf(V), {
							path: r.testFile,
							content: f
						});
						if (!(!p.crashed && p.failures.some((e) => e.name.includes(t.name)))) {
							I("rha", r.id, `case-relay: "${t.name}" candidate vacuous vs stubs — rejected`);
							continue;
						}
						let m = await e.runSuite(je(), {
							path: r.testFile,
							content: f
						});
						if (m.crashed || m.failures.some((e) => e.name.includes(t.name))) continue;
						_e.set(r.id, d), G.set(r.id, f);
						let h = W.findIndex((e) => e.path === r.testFile);
						h >= 0 && (W[h] = {
							path: r.testFile,
							content: f
						}), i.recoveredCases++, s = !0, I("rha", r.id, `case-relay: case "${t.name}" recovered at end-of-run (warm world, candidate t=${o})`);
					}
				} catch (e) {
					I("rha", t.featureId, `case-relay draw failed: ${e instanceof Error ? e.message : String(e)}`);
				}
				s || (H.push(`${t.featureId}: planned case "${t.name}" ${t.reason}`), I("rha", t.featureId, `case-relay: case "${t.name}" final drop — ${t.reason}`));
			}
		}
		await b();
		for (let [e, t] of n) {
			H.some((t) => t.startsWith(`${e}: crash|unattributed`)) || H.push(`${e}: crash|unattributed`);
			let n = t.sig;
			P.add(`crash-sig|${n}`), N.add(`crash-sig|${n}`), le.add(n);
			let r = F.get(n);
			r || (r = /* @__PURE__ */ new Set(), F.set(n, r)), r.add(e);
		}
	} else e.runSuite || (I("auth", null, "no suite runner available — artifact NOT authenticated (frozen suites were not executed)"), H.push("artifact not authenticated: no suite runner in this environment"));
	let Ne = je();
	i.elapsedMs = Date.now() - n, i.fixesL1 = i.substrateFixes, i.bugsObserved = N.size, i.bugsRemaining = P.size, i.bugsPatched = Math.max(0, i.bugsObserved - i.bugsRemaining), i.artifactFaults = F.size, i.artifactFaultsRemaining = le.size, i.artifactFaultsAffectedFeatures = [...F.values()].reduce((e, t) => e + t.size, 0);
	let Pe = [...le].reduce((e, t) => e + (F.get(t)?.size ?? 0), 0), Y = i.artifactFaultsRemaining > 0 ? `, ${i.artifactFaultsRemaining} artifact fault${i.artifactFaultsRemaining === 1 ? "" : "s"} affecting ${Pe} feature${Pe === 1 ? "" : "s"}` : "", Fe = De.length > 0 ? `, ${Yh(De.length)}` : "";
	ie.cases + ae.cases > 0 && he("done", null, [Bu(ie, ae)]), se.withPage.cases + se.withoutPage.cases > 0 && he("done", null, [Fp(se.withPage, se.withoutPage)]), i.deferredPermanent = p.length + De.length, I("done", null, `${Oe.size} files built, ${W.length} suites frozen, ${H.length} problems — ${i.passesTotal} cycles, ${i.bugsPatched}/${i.bugsObserved} bugs patched${Y}${Fe}, ${Math.round(i.elapsedMs / 1e3)}s`);
	for (let e of jp(y)) I("done", null, `handler-candidate: ${e.classKey} support=${e.support} shape="${e.editShape}"`);
	let X = [...w.entries()].map(([e, t]) => {
		let n = "uncovered";
		return t.fixed ? n = "mechanical" : t.mechanicalCandidate && (n = "mechanical-candidate"), {
			classKey: e,
			count: t.count,
			stratum: n
		};
	});
	he("done", null, [
		Ju(i.parsePoisonIncidents, e.priorParsePoisonIncidents ?? 0),
		...Zu(await Qu().catch(() => void 0)),
		Yu({
			attempts: i.substrateAttempts,
			fixes: i.substrateFixes,
			refusals: i.substrateRefusals,
			noHandler: i.substrateNoHandler
		}),
		...Xu(X)
	]);
	let Ie = p.filter((e) => !e.behavioralSplit);
	if (Ie.length) {
		for (let e of Ie) H.push(Gu(e.capability));
		let e = [...new Set(Ie.map((e) => e.capability))].sort().join(", ");
		H.push(`${Ie.length} prompt items excluded (capabilities: ${e}) — see TRACEABILITY.md`);
	}
	let Le = p.filter((e) => e.behavioralSplit);
	return Le.length && H.push(`${Le.length} infra binding${Le.length === 1 ? "" : "s"} excised (behavioral invariants kept under simulated dependencies) — see TRACEABILITY.md`), {
		spec: V,
		files: Ne,
		frozenTests: W,
		problems: H,
		metrics: i,
		log: f,
		provenance: d,
		contractVersion: e.contractVersion,
		deferred: p,
		evidence: g
	};
}
//#endregion
//#region src/tier1/corpus.ts
var Eg = "https://rha.software/corpus/v1";
async function Dg(e) {
	let t = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e));
	return [...new Uint8Array(t)].map((e) => e.toString(16).padStart(2, "0")).join("");
}
async function Og(e = Eg, t = fetch) {
	let n = e.replace(/\/$/, ""), r = async (e) => {
		let r = await t(`${n}/${e}`);
		if (!r.ok) throw Error(`corpus fetch ${e}: HTTP ${r.status}`);
		return r.text();
	}, i = JSON.parse(await r("manifest.json"));
	if (i.corpusVersion !== 1) throw Error(`unsupported corpusVersion ${i.corpusVersion} (runner speaks v1)`);
	let a = {};
	for (let e of i.files) {
		let t = await r(e.name), n = await Dg(t);
		if (n !== e.sha256) throw Error(`corpus integrity failure: ${e.name} sha256 ${n} != manifest ${e.sha256}`);
		a[e.name] = t;
	}
	return {
		manifest: i,
		prompts: JSON.parse(a["prompts.json"] ?? "{}").stages ?? {},
		gates: JSON.parse(a["gates.json"] ?? "{}"),
		lessons: JSON.parse(a["lessons.json"] ?? "{}").lessons ?? []
	};
}
//#endregion
//#region node_modules/async-lock/lib/index.js
var kg = /* @__PURE__ */ o(((e, t) => {
	var n = function(e) {
		if (e ||= {}, this.Promise = e.Promise || Promise, this.queues = Object.create(null), this.domainReentrant = e.domainReentrant || !1, this.domainReentrant) {
			if (typeof process > "u" || process.domain === void 0) throw Error("Domain-reentrant locks require `process.domain` to exist. Please flip `opts.domainReentrant = false`, use a NodeJS version that still implements Domain, or install a browser polyfill.");
			this.domains = Object.create(null);
		}
		this.timeout = e.timeout || n.DEFAULT_TIMEOUT, this.maxOccupationTime = e.maxOccupationTime || n.DEFAULT_MAX_OCCUPATION_TIME, this.maxExecutionTime = e.maxExecutionTime || n.DEFAULT_MAX_EXECUTION_TIME, e.maxPending === Infinity || Number.isInteger(e.maxPending) && e.maxPending >= 0 ? this.maxPending = e.maxPending : this.maxPending = n.DEFAULT_MAX_PENDING;
	};
	n.DEFAULT_TIMEOUT = 0, n.DEFAULT_MAX_OCCUPATION_TIME = 0, n.DEFAULT_MAX_EXECUTION_TIME = 0, n.DEFAULT_MAX_PENDING = 1e3, n.prototype.acquire = function(e, t, n, r) {
		if (Array.isArray(e)) return this._acquireBatch(e, t, n, r);
		if (typeof t != "function") throw Error("You must pass a function to execute");
		var i = null, a = null, o = null;
		typeof n != "function" && (r = n, n = null, o = new this.Promise(function(e, t) {
			i = e, a = t;
		})), r ||= {};
		var s = !1, c = null, l = null, u = null, d = this, f = function(t, r, c) {
			l &&= (clearTimeout(l), null), u &&= (clearTimeout(u), null), t && (d.queues[e] && d.queues[e].length === 0 && delete d.queues[e], d.domainReentrant && delete d.domains[e]), s ||= (o ? r ? a(r) : i(c) : typeof n == "function" && n(r, c), !0), t && d.queues[e] && d.queues[e].length > 0 && d.queues[e].shift()();
		}, p = function(n) {
			if (s) return f(n);
			c &&= (clearTimeout(c), null), d.domainReentrant && n && (d.domains[e] = process.domain);
			var i = r.maxExecutionTime || d.maxExecutionTime;
			if (i && (u = setTimeout(function() {
				d.queues[e] && f(n, /* @__PURE__ */ Error("Maximum execution time is exceeded " + e));
			}, i)), t.length === 1) {
				var a = !1;
				try {
					t(function(e, t) {
						a || (a = !0, f(n, e, t));
					});
				} catch (e) {
					a || (a = !0, f(n, e));
				}
			} else d._promiseTry(function() {
				return t();
			}).then(function(e) {
				f(n, void 0, e);
			}, function(e) {
				f(n, e);
			});
		};
		d.domainReentrant && process.domain && (p = process.domain.bind(p));
		var m = r.maxPending || d.maxPending;
		if (!d.queues[e]) d.queues[e] = [], p(!0);
		else if (d.domainReentrant && process.domain && process.domain === d.domains[e]) p(!1);
		else if (d.queues[e].length >= m) f(!1, /* @__PURE__ */ Error("Too many pending tasks in queue " + e));
		else {
			var h = function() {
				p(!0);
			};
			r.skipQueue ? d.queues[e].unshift(h) : d.queues[e].push(h);
			var g = r.timeout || d.timeout;
			g && (c = setTimeout(function() {
				c = null, f(!1, /* @__PURE__ */ Error("async-lock timed out in queue " + e));
			}, g));
		}
		var _ = r.maxOccupationTime || d.maxOccupationTime;
		if (_ && (l = setTimeout(function() {
			d.queues[e] && f(!1, /* @__PURE__ */ Error("Maximum occupation time is exceeded in queue " + e));
		}, _)), o) return o;
	}, n.prototype._acquireBatch = function(e, t, n, r) {
		typeof n != "function" && (r = n, n = null);
		var i = this, a = function(e, t) {
			return function(n) {
				i.acquire(e, t, n, r);
			};
		}, o = e.reduceRight(function(e, t) {
			return a(t, e);
		}, t);
		if (typeof n == "function") o(n);
		else return new this.Promise(function(e, t) {
			o.length === 1 ? o(function(n, r) {
				n ? t(n) : e(r);
			}) : e(o());
		});
	}, n.prototype.isBusy = function(e) {
		return e ? !!this.queues[e] : Object.keys(this.queues).length > 0;
	}, n.prototype._promiseTry = function(e) {
		try {
			return this.Promise.resolve(e());
		} catch (e) {
			return this.Promise.reject(e);
		}
	}, t.exports = n;
})), Ag = /* @__PURE__ */ o(((e, t) => {
	t.exports = kg();
})), jg = /* @__PURE__ */ o(((e, t) => {
	typeof Object.create == "function" ? t.exports = function(e, t) {
		t && (e.super_ = t, e.prototype = Object.create(t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }));
	} : t.exports = function(e, t) {
		if (t) {
			e.super_ = t;
			var n = function() {};
			n.prototype = t.prototype, e.prototype = new n(), e.prototype.constructor = e;
		}
	};
})), Mg = /* @__PURE__ */ o(((e, t) => {
	var n = f(), r = n.Buffer;
	function i(e, t) {
		for (var n in e) t[n] = e[n];
	}
	r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow ? t.exports = n : (i(n, e), e.Buffer = a);
	function a(e, t, n) {
		return r(e, t, n);
	}
	a.prototype = Object.create(r.prototype), i(r, a), a.from = function(e, t, n) {
		if (typeof e == "number") throw TypeError("Argument must not be a number");
		return r(e, t, n);
	}, a.alloc = function(e, t, n) {
		if (typeof e != "number") throw TypeError("Argument must be a number");
		var i = r(e);
		return t === void 0 ? i.fill(0) : typeof n == "string" ? i.fill(t, n) : i.fill(t), i;
	}, a.allocUnsafe = function(e) {
		if (typeof e != "number") throw TypeError("Argument must be a number");
		return r(e);
	}, a.allocUnsafeSlow = function(e) {
		if (typeof e != "number") throw TypeError("Argument must be a number");
		return n.SlowBuffer(e);
	};
})), Ng = /* @__PURE__ */ o(((e, t) => {
	var n = {}.toString;
	t.exports = Array.isArray || function(e) {
		return n.call(e) == "[object Array]";
	};
})), Pg = /* @__PURE__ */ o(((e, t) => {
	t.exports = TypeError;
})), Fg = /* @__PURE__ */ o(((e, t) => {
	t.exports = Object;
})), Ig = /* @__PURE__ */ o(((e, t) => {
	t.exports = Error;
})), Lg = /* @__PURE__ */ o(((e, t) => {
	t.exports = EvalError;
})), Rg = /* @__PURE__ */ o(((e, t) => {
	t.exports = RangeError;
})), zg = /* @__PURE__ */ o(((e, t) => {
	t.exports = ReferenceError;
})), Bg = /* @__PURE__ */ o(((e, t) => {
	t.exports = SyntaxError;
})), Vg = /* @__PURE__ */ o(((e, t) => {
	t.exports = URIError;
})), Hg = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.abs;
})), Ug = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.floor;
})), Wg = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.max;
})), Gg = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.min;
})), Kg = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.pow;
})), qg = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.round;
})), Jg = /* @__PURE__ */ o(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), Yg = /* @__PURE__ */ o(((e, t) => {
	var n = Jg();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), Xg = /* @__PURE__ */ o(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), Zg = /* @__PURE__ */ o(((e, t) => {
	var n = Xg();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), Qg = /* @__PURE__ */ o(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), $g = /* @__PURE__ */ o(((e, t) => {
	t.exports = function() {
		if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
		if (typeof Symbol.iterator == "symbol") return !0;
		var e = {}, t = Symbol("test"), n = Object(t);
		if (typeof t == "string" || Object.prototype.toString.call(t) !== "[object Symbol]" || Object.prototype.toString.call(n) !== "[object Symbol]") return !1;
		var r = 42;
		for (var i in e[t] = r, e) return !1;
		if (typeof Object.keys == "function" && Object.keys(e).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(e).length !== 0) return !1;
		var a = Object.getOwnPropertySymbols(e);
		if (a.length !== 1 || a[0] !== t || !Object.prototype.propertyIsEnumerable.call(e, t)) return !1;
		if (typeof Object.getOwnPropertyDescriptor == "function") {
			var o = Object.getOwnPropertyDescriptor(e, t);
			if (o.value !== r || o.enumerable !== !0) return !1;
		}
		return !0;
	};
})), e_ = /* @__PURE__ */ o(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = $g();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), t_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), n_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = Fg().getPrototypeOf || null;
})), r_ = /* @__PURE__ */ o(((e, t) => {
	var n = Object.prototype.toString, r = Math.max, i = "[object Function]", a = function(e, t) {
		for (var n = [], r = 0; r < e.length; r += 1) n[r] = e[r];
		for (var i = 0; i < t.length; i += 1) n[i + e.length] = t[i];
		return n;
	}, o = function(e, t) {
		for (var n = [], r = t || 0, i = 0; r < e.length; r += 1, i += 1) n[i] = e[r];
		return n;
	}, s = function(e, t) {
		for (var n = "", r = 0; r < e.length; r += 1) n += e[r], r + 1 < e.length && (n += t);
		return n;
	};
	t.exports = function(e) {
		var t = this;
		if (typeof t != "function" || n.apply(t) !== i) throw TypeError("Function.prototype.bind called on incompatible " + t);
		for (var c = o(arguments, 1), l, u = function() {
			if (this instanceof l) {
				var n = t.apply(this, a(c, arguments));
				return Object(n) === n ? n : this;
			}
			return t.apply(e, a(c, arguments));
		}, d = r(0, t.length - c.length), f = [], p = 0; p < d; p++) f[p] = "$" + p;
		if (l = Function("binder", "return function (" + s(f, ",") + "){ return binder.apply(this,arguments); }")(u), t.prototype) {
			var m = function() {};
			m.prototype = t.prototype, l.prototype = new m(), m.prototype = null;
		}
		return l;
	};
})), i_ = /* @__PURE__ */ o(((e, t) => {
	var n = r_();
	t.exports = Function.prototype.bind || n;
})), a_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = Function.prototype.call;
})), o_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = Function.prototype.apply;
})), s_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), c_ = /* @__PURE__ */ o(((e, t) => {
	var n = i_(), r = o_(), i = a_();
	t.exports = s_() || n.call(i, r);
})), l_ = /* @__PURE__ */ o(((e, t) => {
	var n = i_(), r = Pg(), i = a_(), a = c_();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), u_ = /* @__PURE__ */ o(((e, t) => {
	var n = l_(), r = Zg(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), d_ = /* @__PURE__ */ o(((e, t) => {
	var n = t_(), r = n_(), i = u_();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), f_ = /* @__PURE__ */ o(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = i_().call(n, r);
})), p_ = /* @__PURE__ */ o(((e, t) => {
	var n, r = Fg(), i = Ig(), a = Lg(), o = Rg(), s = zg(), c = Bg(), l = Pg(), u = Vg(), d = Hg(), f = Ug(), p = Wg(), m = Gg(), h = Kg(), g = qg(), _ = Yg(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = Zg(), x = Qg(), S = function() {
		throw new l();
	}, C = b ? function() {
		try {
			return arguments.callee, S;
		} catch {
			try {
				return b(arguments, "callee").get;
			} catch {
				return S;
			}
		}
	}() : S, w = e_()(), T = d_(), E = n_(), ee = t_(), te = o_(), ne = a_(), re = {}, D = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), O = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": re,
		"%AsyncGenerator%": re,
		"%AsyncGeneratorFunction%": re,
		"%AsyncIteratorPrototype%": re,
		"%Atomics%": typeof Atomics > "u" ? n : Atomics,
		"%BigInt%": typeof BigInt > "u" ? n : BigInt,
		"%BigInt64Array%": typeof BigInt64Array > "u" ? n : BigInt64Array,
		"%BigUint64Array%": typeof BigUint64Array > "u" ? n : BigUint64Array,
		"%Boolean%": Boolean,
		"%DataView%": typeof DataView > "u" ? n : DataView,
		"%Date%": Date,
		"%decodeURI%": decodeURI,
		"%decodeURIComponent%": decodeURIComponent,
		"%encodeURI%": encodeURI,
		"%encodeURIComponent%": encodeURIComponent,
		"%Error%": i,
		"%eval%": eval,
		"%EvalError%": a,
		"%Float16Array%": typeof Float16Array > "u" ? n : Float16Array,
		"%Float32Array%": typeof Float32Array > "u" ? n : Float32Array,
		"%Float64Array%": typeof Float64Array > "u" ? n : Float64Array,
		"%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? n : FinalizationRegistry,
		"%Function%": v,
		"%GeneratorFunction%": re,
		"%Int8Array%": typeof Int8Array > "u" ? n : Int8Array,
		"%Int16Array%": typeof Int16Array > "u" ? n : Int16Array,
		"%Int32Array%": typeof Int32Array > "u" ? n : Int32Array,
		"%isFinite%": isFinite,
		"%isNaN%": isNaN,
		"%IteratorPrototype%": w && T ? T(T([][Symbol.iterator]())) : n,
		"%JSON%": typeof JSON == "object" ? JSON : n,
		"%Map%": typeof Map > "u" ? n : Map,
		"%MapIteratorPrototype%": typeof Map > "u" || !w || !T ? n : T((/* @__PURE__ */ new Map())[Symbol.iterator]()),
		"%Math%": Math,
		"%Number%": Number,
		"%Object%": r,
		"%Object.getOwnPropertyDescriptor%": b,
		"%parseFloat%": parseFloat,
		"%parseInt%": parseInt,
		"%Promise%": typeof Promise > "u" ? n : Promise,
		"%Proxy%": typeof Proxy > "u" ? n : Proxy,
		"%RangeError%": o,
		"%ReferenceError%": s,
		"%Reflect%": typeof Reflect > "u" ? n : Reflect,
		"%RegExp%": RegExp,
		"%Set%": typeof Set > "u" ? n : Set,
		"%SetIteratorPrototype%": typeof Set > "u" || !w || !T ? n : T((/* @__PURE__ */ new Set())[Symbol.iterator]()),
		"%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? n : SharedArrayBuffer,
		"%String%": String,
		"%StringIteratorPrototype%": w && T ? T(""[Symbol.iterator]()) : n,
		"%Symbol%": w ? Symbol : n,
		"%SyntaxError%": c,
		"%ThrowTypeError%": C,
		"%TypedArray%": D,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": ne,
		"%Function.prototype.apply%": te,
		"%Object.defineProperty%": x,
		"%Object.getPrototypeOf%": E,
		"%Math.abs%": d,
		"%Math.floor%": f,
		"%Math.max%": p,
		"%Math.min%": m,
		"%Math.pow%": h,
		"%Math.round%": g,
		"%Math.sign%": _,
		"%Reflect.getPrototypeOf%": ee
	};
	if (T) try {
		null.error;
	} catch (e) {
		O["%Error.prototype%"] = T(T(e));
	}
	var k = function e(t) {
		var n;
		if (t === "%AsyncFunction%") n = y("async function () {}");
		else if (t === "%GeneratorFunction%") n = y("function* () {}");
		else if (t === "%AsyncGeneratorFunction%") n = y("async function* () {}");
		else if (t === "%AsyncGenerator%") {
			var r = e("%AsyncGeneratorFunction%");
			r && (n = r.prototype);
		} else if (t === "%AsyncIteratorPrototype%") {
			var i = e("%AsyncGenerator%");
			i && T && (n = T(i.prototype));
		}
		return O[t] = n, n;
	}, A = {
		__proto__: null,
		"%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
		"%ArrayPrototype%": ["Array", "prototype"],
		"%ArrayProto_entries%": [
			"Array",
			"prototype",
			"entries"
		],
		"%ArrayProto_forEach%": [
			"Array",
			"prototype",
			"forEach"
		],
		"%ArrayProto_keys%": [
			"Array",
			"prototype",
			"keys"
		],
		"%ArrayProto_values%": [
			"Array",
			"prototype",
			"values"
		],
		"%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
		"%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
		"%AsyncGeneratorPrototype%": [
			"AsyncGeneratorFunction",
			"prototype",
			"prototype"
		],
		"%BooleanPrototype%": ["Boolean", "prototype"],
		"%DataViewPrototype%": ["DataView", "prototype"],
		"%DatePrototype%": ["Date", "prototype"],
		"%ErrorPrototype%": ["Error", "prototype"],
		"%EvalErrorPrototype%": ["EvalError", "prototype"],
		"%Float32ArrayPrototype%": ["Float32Array", "prototype"],
		"%Float64ArrayPrototype%": ["Float64Array", "prototype"],
		"%FunctionPrototype%": ["Function", "prototype"],
		"%Generator%": ["GeneratorFunction", "prototype"],
		"%GeneratorPrototype%": [
			"GeneratorFunction",
			"prototype",
			"prototype"
		],
		"%Int8ArrayPrototype%": ["Int8Array", "prototype"],
		"%Int16ArrayPrototype%": ["Int16Array", "prototype"],
		"%Int32ArrayPrototype%": ["Int32Array", "prototype"],
		"%JSONParse%": ["JSON", "parse"],
		"%JSONStringify%": ["JSON", "stringify"],
		"%MapPrototype%": ["Map", "prototype"],
		"%NumberPrototype%": ["Number", "prototype"],
		"%ObjectPrototype%": ["Object", "prototype"],
		"%ObjProto_toString%": [
			"Object",
			"prototype",
			"toString"
		],
		"%ObjProto_valueOf%": [
			"Object",
			"prototype",
			"valueOf"
		],
		"%PromisePrototype%": ["Promise", "prototype"],
		"%PromiseProto_then%": [
			"Promise",
			"prototype",
			"then"
		],
		"%Promise_all%": ["Promise", "all"],
		"%Promise_reject%": ["Promise", "reject"],
		"%Promise_resolve%": ["Promise", "resolve"],
		"%RangeErrorPrototype%": ["RangeError", "prototype"],
		"%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
		"%RegExpPrototype%": ["RegExp", "prototype"],
		"%SetPrototype%": ["Set", "prototype"],
		"%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
		"%StringPrototype%": ["String", "prototype"],
		"%SymbolPrototype%": ["Symbol", "prototype"],
		"%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
		"%TypedArrayPrototype%": ["TypedArray", "prototype"],
		"%TypeErrorPrototype%": ["TypeError", "prototype"],
		"%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
		"%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
		"%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
		"%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
		"%URIErrorPrototype%": ["URIError", "prototype"],
		"%WeakMapPrototype%": ["WeakMap", "prototype"],
		"%WeakSetPrototype%": ["WeakSet", "prototype"]
	}, ie = i_(), ae = f_(), oe = ie.call(ne, Array.prototype.concat), se = ie.call(te, Array.prototype.splice), j = ie.call(ne, String.prototype.replace), ce = ie.call(ne, String.prototype.slice), M = ie.call(ne, RegExp.prototype.exec), N = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, P = /\\(\\)?/g, F = function(e) {
		var t = ce(e, 0, 1), n = ce(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return j(e, N, function(e, t, n, i) {
			r[r.length] = n ? j(i, P, "$1") : t || e;
		}), r;
	}, le = function(e, t) {
		var n = e, r;
		if (ae(A, n) && (r = A[n], n = "%" + r[0] + "%"), ae(O, n)) {
			var i = O[n];
			if (i === re && (i = k(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
			return {
				alias: r,
				name: n,
				value: i
			};
		}
		throw new c("intrinsic " + e + " does not exist!");
	};
	t.exports = function(e, t) {
		if (typeof e != "string" || e.length === 0) throw new l("intrinsic name must be a non-empty string");
		if (arguments.length > 1 && typeof t != "boolean") throw new l("\"allowMissing\" argument must be a boolean");
		if (M(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = F(e), r = n.length > 0 ? n[0] : "", i = le("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], se(n, oe([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = ce(p, 0, 1), h = ce(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if ((p === "constructor" || !f) && (s = !0), r += "." + p, a = "%" + r + "%", ae(O, a)) o = O[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = ae(o, p), o = o[p];
				f && !s && (O[a] = o);
			}
		}
		return o;
	};
})), m_ = /* @__PURE__ */ o(((e, t) => {
	var n = p_(), r = l_(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), h_ = /* @__PURE__ */ o(((e, t) => {
	var n = Function.prototype.toString, r = typeof Reflect == "object" && Reflect !== null && Reflect.apply, i, a;
	if (typeof r == "function" && typeof Object.defineProperty == "function") try {
		i = Object.defineProperty({}, "length", { get: function() {
			throw a;
		} }), a = {}, r(function() {
			throw 42;
		}, null, i);
	} catch (e) {
		e !== a && (r = null);
	}
	else r = null;
	var o = /^\s*class\b/, s = function(e) {
		try {
			var t = n.call(e);
			return o.test(t);
		} catch {
			return !1;
		}
	}, c = function(e) {
		try {
			return s(e) ? !1 : (n.call(e), !0);
		} catch {
			return !1;
		}
	}, l = Object.prototype.toString, u = "[object Object]", d = "[object Function]", f = "[object GeneratorFunction]", p = "[object HTMLAllCollection]", m = "[object HTML document.all class]", h = "[object HTMLCollection]", g = typeof Symbol == "function" && !!Symbol.toStringTag, _ = !(0 in [,]), v = function() {
		return !1;
	};
	if (typeof document == "object") {
		var y = document.all;
		l.call(y) === l.call(document.all) && (v = function(e) {
			if ((_ || !e) && (e === void 0 || typeof e == "object")) try {
				var t = l.call(e);
				return (t === p || t === m || t === h || t === u) && e("") == null;
			} catch {}
			return !1;
		});
	}
	t.exports = r ? function(e) {
		if (v(e)) return !0;
		if (!e || typeof e != "function" && typeof e != "object") return !1;
		try {
			r(e, null, i);
		} catch (e) {
			if (e !== a) return !1;
		}
		return !s(e) && c(e);
	} : function(e) {
		if (v(e)) return !0;
		if (!e || typeof e != "function" && typeof e != "object") return !1;
		if (g) return c(e);
		if (s(e)) return !1;
		var t = l.call(e);
		return t !== d && t !== f && !/^\[object HTML/.test(t) ? !1 : c(e);
	};
})), g_ = /* @__PURE__ */ o(((e, t) => {
	var n = h_(), r = Object.prototype.toString, i = Object.prototype.hasOwnProperty, a = function(e, t, n) {
		for (var r = 0, a = e.length; r < a; r++) i.call(e, r) && (n == null ? t(e[r], r, e) : t.call(n, e[r], r, e));
	}, o = function(e, t, n) {
		for (var r = 0, i = e.length; r < i; r++) n == null ? t(e.charAt(r), r, e) : t.call(n, e.charAt(r), r, e);
	}, s = function(e, t, n) {
		for (var r in e) i.call(e, r) && (n == null ? t(e[r], r, e) : t.call(n, e[r], r, e));
	};
	function c(e) {
		return r.call(e) === "[object Array]";
	}
	t.exports = function(e, t, r) {
		if (!n(t)) throw TypeError("iterator must be a function");
		var i;
		arguments.length >= 3 && (i = r), c(e) ? a(e, t, i) : typeof e == "string" ? o(e, t, i) : s(e, t, i);
	};
})), __ = /* @__PURE__ */ o(((e, t) => {
	t.exports = [
		"Float16Array",
		"Float32Array",
		"Float64Array",
		"Int8Array",
		"Int16Array",
		"Int32Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Uint16Array",
		"Uint32Array",
		"BigInt64Array",
		"BigUint64Array"
	];
})), v_ = /* @__PURE__ */ o(((e, t) => {
	var n = __(), r = typeof globalThis > "u" ? global : globalThis;
	t.exports = function() {
		for (var e = [], t = 0; t < n.length; t++) typeof r[n[t]] == "function" && (e[e.length] = n[t]);
		return e;
	};
})), y_ = /* @__PURE__ */ o(((e, t) => {
	var n = Qg(), r = Bg(), i = Pg(), a = Zg();
	t.exports = function(e, t, o) {
		if (!e || typeof e != "object" && typeof e != "function") throw new i("`obj` must be an object or a function`");
		if (typeof t != "string" && typeof t != "symbol") throw new i("`property` must be a string or a symbol`");
		if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null) throw new i("`nonEnumerable`, if provided, must be a boolean or null");
		if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null) throw new i("`nonWritable`, if provided, must be a boolean or null");
		if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null) throw new i("`nonConfigurable`, if provided, must be a boolean or null");
		if (arguments.length > 6 && typeof arguments[6] != "boolean") throw new i("`loose`, if provided, must be a boolean");
		var s = arguments.length > 3 ? arguments[3] : null, c = arguments.length > 4 ? arguments[4] : null, l = arguments.length > 5 ? arguments[5] : null, u = arguments.length > 6 && arguments[6], d = !!a && a(e, t);
		if (n) n(e, t, {
			configurable: l === null && d ? d.configurable : !l,
			enumerable: s === null && d ? d.enumerable : !s,
			value: o,
			writable: c === null && d ? d.writable : !c
		});
		else if (u || !s && !c && !l) e[t] = o;
		else throw new r("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
	};
})), b_ = /* @__PURE__ */ o(((e, t) => {
	var n = Qg(), r = function() {
		return !!n;
	};
	r.hasArrayLengthDefineBug = function() {
		if (!n) return null;
		try {
			return n([], "length", { value: 1 }).length !== 1;
		} catch {
			return !0;
		}
	}, t.exports = r;
})), x_ = /* @__PURE__ */ o(((e, t) => {
	var n = p_(), r = y_(), i = b_()(), a = Zg(), o = Pg(), s = n("%Math.floor%");
	t.exports = function(e, t) {
		if (typeof e != "function") throw new o("`fn` is not a function");
		if (typeof t != "number" || t < 0 || t > 4294967295 || s(t) !== t) throw new o("`length` must be a positive 32-bit integer");
		var n = arguments.length > 2 && !!arguments[2], c = !0, l = !0;
		if ("length" in e && a) {
			var u = a(e, "length");
			u && !u.configurable && (c = !1), u && !u.writable && (l = !1);
		}
		return (c || l || !n) && (i ? r(e, "length", t, !0, !0) : r(e, "length", t)), e;
	};
})), S_ = /* @__PURE__ */ o(((e, t) => {
	var n = i_(), r = o_(), i = c_();
	t.exports = function() {
		return i(n, r, arguments);
	};
})), C_ = /* @__PURE__ */ o(((e, t) => {
	var n = x_(), r = Qg(), i = l_(), a = S_();
	t.exports = function(e) {
		var t = i(arguments), r = 1 + e.length - (arguments.length - 1);
		return n(t, r > 0 ? r : 0, !0);
	}, r ? r(t.exports, "apply", { value: a }) : t.exports.apply = a;
})), w_ = /* @__PURE__ */ o(((e, t) => {
	var n = $g();
	t.exports = function() {
		return n() && !!Symbol.toStringTag;
	};
})), T_ = /* @__PURE__ */ o(((e, t) => {
	var n = g_(), r = v_(), i = C_(), a = m_(), o = Zg(), s = d_(), c = a("Object.prototype.toString"), l = w_()(), u = typeof globalThis > "u" ? global : globalThis, d = r(), f = a("String.prototype.slice"), p = a("Array.prototype.indexOf", !0) || function(e, t) {
		for (var n = 0; n < e.length; n += 1) if (e[n] === t) return n;
		return -1;
	}, m = { __proto__: null };
	l && o && s ? n(d, function(e) {
		var t = new u[e]();
		if (Symbol.toStringTag in t && s) {
			var n = s(t), r = o(n, Symbol.toStringTag);
			if (!r && n && (r = o(s(n), Symbol.toStringTag)), r && r.get) {
				var a = i(r.get);
				m["$" + e] = a;
			}
		}
	}) : n(d, function(e) {
		var t = new u[e](), n = t.slice || t.set;
		if (n) {
			var r = i(n);
			m["$" + e] = r;
		}
	});
	function h(e) {
		var t = !1;
		return n(m, function(n, r) {
			if (!t) try {
				"$" + n(e) === r && (t = f(r, 1));
			} catch {}
		}), t;
	}
	function g(e) {
		var t = !1;
		return n(m, function(n, r) {
			if (!t) try {
				n(e), t = f(r, 1);
			} catch {}
		}), t;
	}
	function _(e) {
		return p(d, e) > -1;
	}
	t.exports = function(e) {
		if (!e || typeof e != "object") return !1;
		if (!l) {
			var t = f(c(e), 8, -1);
			return _(t) ? t : t === "Object" && g(e);
		}
		return o ? h(e) : null;
	};
})), E_ = /* @__PURE__ */ o(((e, t) => {
	var n = T_();
	t.exports = function(e) {
		return !!n(e);
	};
})), D_ = /* @__PURE__ */ o(((e, t) => {
	var n = Pg(), r = m_()("TypedArray.prototype.buffer", !0), i = E_();
	t.exports = r || function(e) {
		if (!i(e)) throw new n("Not a Typed Array");
		return e.buffer;
	};
})), O_ = /* @__PURE__ */ o(((e, t) => {
	var n = Mg().Buffer, r = Ng(), i = D_(), a = ArrayBuffer.isView || function(e) {
		try {
			return i(e), !0;
		} catch {
			return !1;
		}
	}, o = typeof Uint8Array < "u", s = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", c = s && (n.prototype instanceof Uint8Array || n.TYPED_ARRAY_SUPPORT);
	t.exports = function(e, t) {
		if (n.isBuffer(e)) return e.constructor && !("isBuffer" in e) ? n.from(e) : e;
		if (typeof e == "string") return n.from(e, t);
		if (s && a(e)) {
			if (e.byteLength === 0) return n.alloc(0);
			if (c) {
				var i = n.from(e.buffer, e.byteOffset, e.byteLength);
				if (i.byteLength === e.byteLength) return i;
			}
			var l = e instanceof Uint8Array ? e : new Uint8Array(e.buffer, e.byteOffset, e.byteLength), u = n.from(l);
			if (u.length === e.byteLength) return u;
		}
		if (o && e instanceof Uint8Array) return n.from(e);
		var d = r(e);
		if (d) for (var f = 0; f < e.length; f += 1) {
			var p = e[f];
			if (typeof p != "number" || p < 0 || p > 255 || ~~p !== p) throw RangeError("Array items must be numbers in the range 0-255.");
		}
		if (d || n.isBuffer(e) && e.constructor && typeof e.constructor.isBuffer == "function" && e.constructor.isBuffer(e)) return n.from(e);
		throw TypeError("The \"data\" argument must be a string, an Array, a Buffer, a Uint8Array, or a DataView.");
	};
})), k_ = /* @__PURE__ */ o(((e, t) => {
	var n = Mg().Buffer, r = O_();
	function i(e, t) {
		this._block = n.alloc(e), this._finalSize = t, this._blockSize = e, this._len = 0;
	}
	i.prototype.update = function(e, t) {
		e = r(e, t || "utf8");
		for (var n = this._block, i = this._blockSize, a = e.length, o = this._len, s = 0; s < a;) {
			for (var c = o % i, l = Math.min(a - s, i - c), u = 0; u < l; u++) n[c + u] = e[s + u];
			o += l, s += l, o % i === 0 && this._update(n);
		}
		return this._len += a, this;
	}, i.prototype.digest = function(e) {
		var t = this._len % this._blockSize;
		this._block[t] = 128, this._block.fill(0, t + 1), t >= this._finalSize && (this._update(this._block), this._block.fill(0));
		var n = this._len * 8;
		if (n <= 4294967295) this._block.writeUInt32BE(n, this._blockSize - 4);
		else {
			var r = (n & 4294967295) >>> 0, i = (n - r) / 4294967296;
			this._block.writeUInt32BE(i, this._blockSize - 8), this._block.writeUInt32BE(r, this._blockSize - 4);
		}
		this._update(this._block);
		var a = this._hash();
		return e ? a.toString(e) : a;
	}, i.prototype._update = function() {
		throw Error("_update must be implemented by subclass");
	}, t.exports = i;
})), A_ = /* @__PURE__ */ o(((e, t) => {
	var n = jg(), r = k_(), i = Mg().Buffer, a = [
		1518500249,
		1859775393,
		-1894007588,
		-899497514
	], o = Array(80);
	function s() {
		this.init(), this._w = o, r.call(this, 64, 56);
	}
	n(s, r), s.prototype.init = function() {
		return this._a = 1732584193, this._b = 4023233417, this._c = 2562383102, this._d = 271733878, this._e = 3285377520, this;
	};
	function c(e) {
		return e << 1 | e >>> 31;
	}
	function l(e) {
		return e << 5 | e >>> 27;
	}
	function u(e) {
		return e << 30 | e >>> 2;
	}
	function d(e, t, n, r) {
		return e === 0 ? t & n | ~t & r : e === 2 ? t & n | t & r | n & r : t ^ n ^ r;
	}
	s.prototype._update = function(e) {
		for (var t = this._w, n = this._a | 0, r = this._b | 0, i = this._c | 0, o = this._d | 0, s = this._e | 0, f = 0; f < 16; ++f) t[f] = e.readInt32BE(f * 4);
		for (; f < 80; ++f) t[f] = c(t[f - 3] ^ t[f - 8] ^ t[f - 14] ^ t[f - 16]);
		for (var p = 0; p < 80; ++p) {
			var m = ~~(p / 20), h = l(n) + d(m, r, i, o) + s + t[p] + a[m] | 0;
			s = o, o = i, i = u(r), r = n, n = h;
		}
		this._a = n + this._a | 0, this._b = r + this._b | 0, this._c = i + this._c | 0, this._d = o + this._d | 0, this._e = s + this._e | 0;
	}, s.prototype._hash = function() {
		var e = i.allocUnsafe(20);
		return e.writeInt32BE(this._a | 0, 0), e.writeInt32BE(this._b | 0, 4), e.writeInt32BE(this._c | 0, 8), e.writeInt32BE(this._d | 0, 12), e.writeInt32BE(this._e | 0, 16), e;
	}, t.exports = s;
})), j_ = /* @__PURE__ */ o(((e) => {
	(function(t) {
		typeof DO_NOT_EXPORT_CRC > "u" ? typeof e == "object" ? t(e) : typeof define == "function" && define.amd ? define(function() {
			var e = {};
			return t(e), e;
		}) : t({}) : t({});
	})(function(e) {
		e.version = "1.2.2";
		function t() {
			for (var e = 0, t = Array(256), n = 0; n != 256; ++n) e = n, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, t[n] = e;
			return typeof Int32Array < "u" ? new Int32Array(t) : t;
		}
		var n = t();
		function r(e) {
			var t = 0, n = 0, r = 0, i = typeof Int32Array < "u" ? /* @__PURE__ */ new Int32Array(4096) : Array(4096);
			for (r = 0; r != 256; ++r) i[r] = e[r];
			for (r = 0; r != 256; ++r) for (n = e[r], t = 256 + r; t < 4096; t += 256) n = i[t] = n >>> 8 ^ e[n & 255];
			var a = [];
			for (r = 1; r != 16; ++r) a[r - 1] = typeof Int32Array < "u" ? i.subarray(r * 256, r * 256 + 256) : i.slice(r * 256, r * 256 + 256);
			return a;
		}
		var i = r(n), a = i[0], o = i[1], s = i[2], c = i[3], l = i[4], u = i[5], d = i[6], f = i[7], p = i[8], m = i[9], h = i[10], g = i[11], _ = i[12], v = i[13], y = i[14];
		function b(e, t) {
			for (var r = t ^ -1, i = 0, a = e.length; i < a;) r = r >>> 8 ^ n[(r ^ e.charCodeAt(i++)) & 255];
			return ~r;
		}
		function x(e, t) {
			for (var r = t ^ -1, i = e.length - 15, b = 0; b < i;) r = y[e[b++] ^ r & 255] ^ v[e[b++] ^ r >> 8 & 255] ^ _[e[b++] ^ r >> 16 & 255] ^ g[e[b++] ^ r >>> 24] ^ h[e[b++]] ^ m[e[b++]] ^ p[e[b++]] ^ f[e[b++]] ^ d[e[b++]] ^ u[e[b++]] ^ l[e[b++]] ^ c[e[b++]] ^ s[e[b++]] ^ o[e[b++]] ^ a[e[b++]] ^ n[e[b++]];
			for (i += 15; b < i;) r = r >>> 8 ^ n[(r ^ e[b++]) & 255];
			return ~r;
		}
		function S(e, t) {
			for (var r = t ^ -1, i = 0, a = e.length, o = 0, s = 0; i < a;) o = e.charCodeAt(i++), o < 128 ? r = r >>> 8 ^ n[(r ^ o) & 255] : o < 2048 ? (r = r >>> 8 ^ n[(r ^ (192 | o >> 6 & 31)) & 255], r = r >>> 8 ^ n[(r ^ (128 | o & 63)) & 255]) : o >= 55296 && o < 57344 ? (o = (o & 1023) + 64, s = e.charCodeAt(i++) & 1023, r = r >>> 8 ^ n[(r ^ (240 | o >> 8 & 7)) & 255], r = r >>> 8 ^ n[(r ^ (128 | o >> 2 & 63)) & 255], r = r >>> 8 ^ n[(r ^ (128 | s >> 6 & 15 | (o & 3) << 4)) & 255], r = r >>> 8 ^ n[(r ^ (128 | s & 63)) & 255]) : (r = r >>> 8 ^ n[(r ^ (224 | o >> 12 & 15)) & 255], r = r >>> 8 ^ n[(r ^ (128 | o >> 6 & 63)) & 255], r = r >>> 8 ^ n[(r ^ (128 | o & 63)) & 255]);
			return ~r;
		}
		e.table = n, e.bstr = b, e.buf = x, e.str = S;
	});
})), M_ = /* @__PURE__ */ o(((e) => {
	var t = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
	function n(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}
	e.assign = function(e) {
		for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
			var r = t.shift();
			if (r) {
				if (typeof r != "object") throw TypeError(r + "must be non-object");
				for (var i in r) n(r, i) && (e[i] = r[i]);
			}
		}
		return e;
	}, e.shrinkBuf = function(e, t) {
		return e.length === t ? e : e.subarray ? e.subarray(0, t) : (e.length = t, e);
	};
	var r = {
		arraySet: function(e, t, n, r, i) {
			if (t.subarray && e.subarray) {
				e.set(t.subarray(n, n + r), i);
				return;
			}
			for (var a = 0; a < r; a++) e[i + a] = t[n + a];
		},
		flattenChunks: function(e) {
			var t, n, r = 0, i, a, o;
			for (t = 0, n = e.length; t < n; t++) r += e[t].length;
			for (o = new Uint8Array(r), i = 0, t = 0, n = e.length; t < n; t++) a = e[t], o.set(a, i), i += a.length;
			return o;
		}
	}, i = {
		arraySet: function(e, t, n, r, i) {
			for (var a = 0; a < r; a++) e[i + a] = t[n + a];
		},
		flattenChunks: function(e) {
			return [].concat.apply([], e);
		}
	};
	e.setTyped = function(t) {
		t ? (e.Buf8 = Uint8Array, e.Buf16 = Uint16Array, e.Buf32 = Int32Array, e.assign(e, r)) : (e.Buf8 = Array, e.Buf16 = Array, e.Buf32 = Array, e.assign(e, i));
	}, e.setTyped(t);
})), N_ = /* @__PURE__ */ o(((e) => {
	var t = M_(), n = 4, r = 0, i = 1, a = 2;
	function o(e) {
		for (var t = e.length; --t >= 0;) e[t] = 0;
	}
	var s = 0, c = 1, l = 2, u = 3, d = 258, f = 29, p = 256, m = p + 1 + f, h = 30, g = 19, _ = 2 * m + 1, v = 15, y = 16, b = 7, x = 256, S = 16, C = 17, w = 18, T = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		0
	], E = [
		0,
		0,
		0,
		0,
		1,
		1,
		2,
		2,
		3,
		3,
		4,
		4,
		5,
		5,
		6,
		6,
		7,
		7,
		8,
		8,
		9,
		9,
		10,
		10,
		11,
		11,
		12,
		12,
		13,
		13
	], ee = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		3,
		7
	], te = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	], ne = 512, re = Array((m + 2) * 2);
	o(re);
	var D = Array(h * 2);
	o(D);
	var O = Array(ne);
	o(O);
	var k = Array(d - u + 1);
	o(k);
	var A = Array(f);
	o(A);
	var ie = Array(h);
	o(ie);
	function ae(e, t, n, r, i) {
		this.static_tree = e, this.extra_bits = t, this.extra_base = n, this.elems = r, this.max_length = i, this.has_stree = e && e.length;
	}
	var oe, se, j;
	function ce(e, t) {
		this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
	}
	function M(e) {
		return e < 256 ? O[e] : O[256 + (e >>> 7)];
	}
	function N(e, t) {
		e.pending_buf[e.pending++] = t & 255, e.pending_buf[e.pending++] = t >>> 8 & 255;
	}
	function P(e, t, n) {
		e.bi_valid > y - n ? (e.bi_buf |= t << e.bi_valid & 65535, N(e, e.bi_buf), e.bi_buf = t >> y - e.bi_valid, e.bi_valid += n - y) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += n);
	}
	function F(e, t, n) {
		P(e, n[t * 2], n[t * 2 + 1]);
	}
	function le(e, t) {
		var n = 0;
		do
			n |= e & 1, e >>>= 1, n <<= 1;
		while (--t > 0);
		return n >>> 1;
	}
	function ue(e) {
		e.bi_valid === 16 ? (N(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = e.bi_buf & 255, e.bi_buf >>= 8, e.bi_valid -= 8);
	}
	function de(e, t) {
		var n = t.dyn_tree, r = t.max_code, i = t.stat_desc.static_tree, a = t.stat_desc.has_stree, o = t.stat_desc.extra_bits, s = t.stat_desc.extra_base, c = t.stat_desc.max_length, l, u, d, f, p, m, h = 0;
		for (f = 0; f <= v; f++) e.bl_count[f] = 0;
		for (n[e.heap[e.heap_max] * 2 + 1] = 0, l = e.heap_max + 1; l < _; l++) u = e.heap[l], f = n[n[u * 2 + 1] * 2 + 1] + 1, f > c && (f = c, h++), n[u * 2 + 1] = f, !(u > r) && (e.bl_count[f]++, p = 0, u >= s && (p = o[u - s]), m = n[u * 2], e.opt_len += m * (f + p), a && (e.static_len += m * (i[u * 2 + 1] + p)));
		if (h !== 0) {
			do {
				for (f = c - 1; e.bl_count[f] === 0;) f--;
				e.bl_count[f]--, e.bl_count[f + 1] += 2, e.bl_count[c]--, h -= 2;
			} while (h > 0);
			for (f = c; f !== 0; f--) for (u = e.bl_count[f]; u !== 0;) d = e.heap[--l], !(d > r) && (n[d * 2 + 1] !== f && (e.opt_len += (f - n[d * 2 + 1]) * n[d * 2], n[d * 2 + 1] = f), u--);
		}
	}
	function I(e, t, n) {
		var r = Array(v + 1), i = 0, a, o;
		for (a = 1; a <= v; a++) r[a] = i = i + n[a - 1] << 1;
		for (o = 0; o <= t; o++) {
			var s = e[o * 2 + 1];
			s !== 0 && (e[o * 2] = le(r[s]++, s));
		}
	}
	function fe() {
		var e, t, n, r, i, a = Array(v + 1);
		for (n = 0, r = 0; r < f - 1; r++) for (A[r] = n, e = 0; e < 1 << T[r]; e++) k[n++] = r;
		for (k[n - 1] = r, i = 0, r = 0; r < 16; r++) for (ie[r] = i, e = 0; e < 1 << E[r]; e++) O[i++] = r;
		for (i >>= 7; r < h; r++) for (ie[r] = i << 7, e = 0; e < 1 << E[r] - 7; e++) O[256 + i++] = r;
		for (t = 0; t <= v; t++) a[t] = 0;
		for (e = 0; e <= 143;) re[e * 2 + 1] = 8, e++, a[8]++;
		for (; e <= 255;) re[e * 2 + 1] = 9, e++, a[9]++;
		for (; e <= 279;) re[e * 2 + 1] = 7, e++, a[7]++;
		for (; e <= 287;) re[e * 2 + 1] = 8, e++, a[8]++;
		for (I(re, m + 1, a), e = 0; e < h; e++) D[e * 2 + 1] = 5, D[e * 2] = le(e, 5);
		oe = new ae(re, T, p + 1, m, v), se = new ae(D, E, 0, h, v), j = new ae([], ee, 0, g, b);
	}
	function pe(e) {
		var t;
		for (t = 0; t < m; t++) e.dyn_ltree[t * 2] = 0;
		for (t = 0; t < h; t++) e.dyn_dtree[t * 2] = 0;
		for (t = 0; t < g; t++) e.bl_tree[t * 2] = 0;
		e.dyn_ltree[x * 2] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
	}
	function L(e) {
		e.bi_valid > 8 ? N(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
	}
	function me(e, n, r, i) {
		L(e), i && (N(e, r), N(e, ~r)), t.arraySet(e.pending_buf, e.window, n, r, e.pending), e.pending += r;
	}
	function R(e, t, n, r) {
		var i = t * 2, a = n * 2;
		return e[i] < e[a] || e[i] === e[a] && r[t] <= r[n];
	}
	function z(e, t, n) {
		for (var r = e.heap[n], i = n << 1; i <= e.heap_len && (i < e.heap_len && R(t, e.heap[i + 1], e.heap[i], e.depth) && i++, !R(t, r, e.heap[i], e.depth));) e.heap[n] = e.heap[i], n = i, i <<= 1;
		e.heap[n] = r;
	}
	function he(e, t, n) {
		var r, i, a = 0, o, s;
		if (e.last_lit !== 0) do
			r = e.pending_buf[e.d_buf + a * 2] << 8 | e.pending_buf[e.d_buf + a * 2 + 1], i = e.pending_buf[e.l_buf + a], a++, r === 0 ? F(e, i, t) : (o = k[i], F(e, o + p + 1, t), s = T[o], s !== 0 && (i -= A[o], P(e, i, s)), r--, o = M(r), F(e, o, n), s = E[o], s !== 0 && (r -= ie[o], P(e, r, s)));
		while (a < e.last_lit);
		F(e, x, t);
	}
	function ge(e, t) {
		var n = t.dyn_tree, r = t.stat_desc.static_tree, i = t.stat_desc.has_stree, a = t.stat_desc.elems, o, s, c = -1, l;
		for (e.heap_len = 0, e.heap_max = _, o = 0; o < a; o++) n[o * 2] === 0 ? n[o * 2 + 1] = 0 : (e.heap[++e.heap_len] = c = o, e.depth[o] = 0);
		for (; e.heap_len < 2;) l = e.heap[++e.heap_len] = c < 2 ? ++c : 0, n[l * 2] = 1, e.depth[l] = 0, e.opt_len--, i && (e.static_len -= r[l * 2 + 1]);
		for (t.max_code = c, o = e.heap_len >> 1; o >= 1; o--) z(e, n, o);
		l = a;
		do
			o = e.heap[1], e.heap[1] = e.heap[e.heap_len--], z(e, n, 1), s = e.heap[1], e.heap[--e.heap_max] = o, e.heap[--e.heap_max] = s, n[l * 2] = n[o * 2] + n[s * 2], e.depth[l] = (e.depth[o] >= e.depth[s] ? e.depth[o] : e.depth[s]) + 1, n[o * 2 + 1] = n[s * 2 + 1] = l, e.heap[1] = l++, z(e, n, 1);
		while (e.heap_len >= 2);
		e.heap[--e.heap_max] = e.heap[1], de(e, t), I(n, c, e.bl_count);
	}
	function B(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), t[(n + 1) * 2 + 1] = 65535, r = 0; r <= n; r++) a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o) && (s < l ? e.bl_tree[a * 2] += s : a === 0 ? s <= 10 ? e.bl_tree[C * 2]++ : e.bl_tree[w * 2]++ : (a !== i && e.bl_tree[a * 2]++, e.bl_tree[S * 2]++), s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4));
	}
	function V(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), r = 0; r <= n; r++) if (a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o)) {
			if (s < l) do
				F(e, a, e.bl_tree);
			while (--s !== 0);
			else a === 0 ? s <= 10 ? (F(e, C, e.bl_tree), P(e, s - 3, 3)) : (F(e, w, e.bl_tree), P(e, s - 11, 7)) : (a !== i && (F(e, a, e.bl_tree), s--), F(e, S, e.bl_tree), P(e, s - 3, 2));
			s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4);
		}
	}
	function H(e) {
		var t;
		for (B(e, e.dyn_ltree, e.l_desc.max_code), B(e, e.dyn_dtree, e.d_desc.max_code), ge(e, e.bl_desc), t = g - 1; t >= 3 && e.bl_tree[te[t] * 2 + 1] === 0; t--);
		return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
	}
	function U(e, t, n, r) {
		var i;
		for (P(e, t - 257, 5), P(e, n - 1, 5), P(e, r - 4, 4), i = 0; i < r; i++) P(e, e.bl_tree[te[i] * 2 + 1], 3);
		V(e, e.dyn_ltree, t - 1), V(e, e.dyn_dtree, n - 1);
	}
	function W(e) {
		var t = 4093624447, n;
		for (n = 0; n <= 31; n++, t >>>= 1) if (t & 1 && e.dyn_ltree[n * 2] !== 0) return r;
		if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0) return i;
		for (n = 32; n < p; n++) if (e.dyn_ltree[n * 2] !== 0) return i;
		return r;
	}
	var G = !1;
	function _e(e) {
		G ||= (fe(), !0), e.l_desc = new ce(e.dyn_ltree, oe), e.d_desc = new ce(e.dyn_dtree, se), e.bl_desc = new ce(e.bl_tree, j), e.bi_buf = 0, e.bi_valid = 0, pe(e);
	}
	function ve(e, t, n, r) {
		P(e, (s << 1) + +!!r, 3), me(e, t, n, !0);
	}
	function ye(e) {
		P(e, c << 1, 3), F(e, x, re), ue(e);
	}
	function be(e, t, r, i) {
		var o, s, u = 0;
		e.level > 0 ? (e.strm.data_type === a && (e.strm.data_type = W(e)), ge(e, e.l_desc), ge(e, e.d_desc), u = H(e), o = e.opt_len + 3 + 7 >>> 3, s = e.static_len + 3 + 7 >>> 3, s <= o && (o = s)) : o = s = r + 5, r + 4 <= o && t !== -1 ? ve(e, t, r, i) : e.strategy === n || s === o ? (P(e, (c << 1) + +!!i, 3), he(e, re, D)) : (P(e, (l << 1) + +!!i, 3), U(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, u + 1), he(e, e.dyn_ltree, e.dyn_dtree)), pe(e), i && L(e);
	}
	function K(e, t, n) {
		return e.pending_buf[e.d_buf + e.last_lit * 2] = t >>> 8 & 255, e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = t & 255, e.pending_buf[e.l_buf + e.last_lit] = n & 255, e.last_lit++, t === 0 ? e.dyn_ltree[n * 2]++ : (e.matches++, t--, e.dyn_ltree[(k[n] + p + 1) * 2]++, e.dyn_dtree[M(t) * 2]++), e.last_lit === e.lit_bufsize - 1;
	}
	e._tr_init = _e, e._tr_stored_block = ve, e._tr_flush_block = be, e._tr_tally = K, e._tr_align = ye;
})), P_ = /* @__PURE__ */ o(((e, t) => {
	function n(e, t, n, r) {
		for (var i = e & 65535 | 0, a = e >>> 16 & 65535 | 0, o = 0; n !== 0;) {
			o = n > 2e3 ? 2e3 : n, n -= o;
			do
				i = i + t[r++] | 0, a = a + i | 0;
			while (--o);
			i %= 65521, a %= 65521;
		}
		return i | a << 16 | 0;
	}
	t.exports = n;
})), F_ = /* @__PURE__ */ o(((e, t) => {
	function n() {
		for (var e, t = [], n = 0; n < 256; n++) {
			e = n;
			for (var r = 0; r < 8; r++) e = e & 1 ? 3988292384 ^ e >>> 1 : e >>> 1;
			t[n] = e;
		}
		return t;
	}
	var r = n();
	function i(e, t, n, i) {
		var a = r, o = i + n;
		e ^= -1;
		for (var s = i; s < o; s++) e = e >>> 8 ^ a[(e ^ t[s]) & 255];
		return e ^ -1;
	}
	t.exports = i;
})), I_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = {
		2: "need dictionary",
		1: "stream end",
		0: "",
		"-1": "file error",
		"-2": "stream error",
		"-3": "data error",
		"-4": "insufficient memory",
		"-5": "buffer error",
		"-6": "incompatible version"
	};
})), L_ = /* @__PURE__ */ o(((e) => {
	var t = M_(), n = N_(), r = P_(), i = F_(), a = I_(), o = 0, s = 1, c = 3, l = 4, u = 5, d = 0, f = 1, p = -2, m = -3, h = -5, g = -1, _ = 1, v = 2, y = 3, b = 4, x = 0, S = 2, C = 8, w = 9, T = 15, E = 8, ee = 286, te = 30, ne = 19, re = 2 * ee + 1, D = 15, O = 3, k = 258, A = k + O + 1, ie = 32, ae = 42, oe = 69, se = 73, j = 91, ce = 103, M = 113, N = 666, P = 1, F = 2, le = 3, ue = 4, de = 3;
	function I(e, t) {
		return e.msg = a[t], t;
	}
	function fe(e) {
		return (e << 1) - (e > 4 ? 9 : 0);
	}
	function pe(e) {
		for (var t = e.length; --t >= 0;) e[t] = 0;
	}
	function L(e) {
		var n = e.state, r = n.pending;
		r > e.avail_out && (r = e.avail_out), r !== 0 && (t.arraySet(e.output, n.pending_buf, n.pending_out, r, e.next_out), e.next_out += r, n.pending_out += r, e.total_out += r, e.avail_out -= r, n.pending -= r, n.pending === 0 && (n.pending_out = 0));
	}
	function me(e, t) {
		n._tr_flush_block(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, L(e.strm);
	}
	function R(e, t) {
		e.pending_buf[e.pending++] = t;
	}
	function z(e, t) {
		e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = t & 255;
	}
	function he(e, n, a, o) {
		var s = e.avail_in;
		return s > o && (s = o), s === 0 ? 0 : (e.avail_in -= s, t.arraySet(n, e.input, e.next_in, s, a), e.state.wrap === 1 ? e.adler = r(e.adler, n, s, a) : e.state.wrap === 2 && (e.adler = i(e.adler, n, s, a)), e.next_in += s, e.total_in += s, s);
	}
	function ge(e, t) {
		var n = e.max_chain_length, r = e.strstart, i, a, o = e.prev_length, s = e.nice_match, c = e.strstart > e.w_size - A ? e.strstart - (e.w_size - A) : 0, l = e.window, u = e.w_mask, d = e.prev, f = e.strstart + k, p = l[r + o - 1], m = l[r + o];
		e.prev_length >= e.good_match && (n >>= 2), s > e.lookahead && (s = e.lookahead);
		do {
			if (i = t, l[i + o] !== m || l[i + o - 1] !== p || l[i] !== l[r] || l[++i] !== l[r + 1]) continue;
			r += 2, i++;
			do			;
while (l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && r < f);
			if (a = k - (f - r), r = f - k, a > o) {
				if (e.match_start = t, o = a, a >= s) break;
				p = l[r + o - 1], m = l[r + o];
			}
		} while ((t = d[t & u]) > c && --n !== 0);
		return o <= e.lookahead ? o : e.lookahead;
	}
	function B(e) {
		var n = e.w_size, r, i, a, o, s;
		do {
			if (o = e.window_size - e.lookahead - e.strstart, e.strstart >= n + (n - A)) {
				t.arraySet(e.window, e.window, n, n, 0), e.match_start -= n, e.strstart -= n, e.block_start -= n, i = e.hash_size, r = i;
				do
					a = e.head[--r], e.head[r] = a >= n ? a - n : 0;
				while (--i);
				i = n, r = i;
				do
					a = e.prev[--r], e.prev[r] = a >= n ? a - n : 0;
				while (--i);
				o += n;
			}
			if (e.strm.avail_in === 0) break;
			if (i = he(e.strm, e.window, e.strstart + e.lookahead, o), e.lookahead += i, e.lookahead + e.insert >= O) for (s = e.strstart - e.insert, e.ins_h = e.window[s], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + O - 1]) & e.hash_mask, e.prev[s & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = s, s++, e.insert--, !(e.lookahead + e.insert < O)););
		} while (e.lookahead < A && e.strm.avail_in !== 0);
	}
	function V(e, t) {
		var n = 65535;
		for (n > e.pending_buf_size - 5 && (n = e.pending_buf_size - 5);;) {
			if (e.lookahead <= 1) {
				if (B(e), e.lookahead === 0 && t === o) return P;
				if (e.lookahead === 0) break;
			}
			e.strstart += e.lookahead, e.lookahead = 0;
			var r = e.block_start + n;
			if ((e.strstart === 0 || e.strstart >= r) && (e.lookahead = e.strstart - r, e.strstart = r, me(e, !1), e.strm.avail_out === 0) || e.strstart - e.block_start >= e.w_size - A && (me(e, !1), e.strm.avail_out === 0)) return P;
		}
		return e.insert = 0, t === l ? (me(e, !0), e.strm.avail_out === 0 ? le : ue) : (e.strstart > e.block_start && (me(e, !1), e.strm.avail_out), P);
	}
	function H(e, t) {
		for (var r, i;;) {
			if (e.lookahead < A) {
				if (B(e), e.lookahead < A && t === o) return P;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= O && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + O - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), r !== 0 && e.strstart - r <= e.w_size - A && (e.match_length = ge(e, r)), e.match_length >= O) if (i = n._tr_tally(e, e.strstart - e.match_start, e.match_length - O), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= O) {
				e.match_length--;
				do
					e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + O - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart;
				while (--e.match_length !== 0);
				e.strstart++;
			} else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
			else i = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
			if (i && (me(e, !1), e.strm.avail_out === 0)) return P;
		}
		return e.insert = e.strstart < O - 1 ? e.strstart : O - 1, t === l ? (me(e, !0), e.strm.avail_out === 0 ? le : ue) : e.last_lit && (me(e, !1), e.strm.avail_out === 0) ? P : F;
	}
	function U(e, t) {
		for (var r, i, a;;) {
			if (e.lookahead < A) {
				if (B(e), e.lookahead < A && t === o) return P;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= O && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + O - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = O - 1, r !== 0 && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - A && (e.match_length = ge(e, r), e.match_length <= 5 && (e.strategy === _ || e.match_length === O && e.strstart - e.match_start > 4096) && (e.match_length = O - 1)), e.prev_length >= O && e.match_length <= e.prev_length) {
				a = e.strstart + e.lookahead - O, i = n._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - O), e.lookahead -= e.prev_length - 1, e.prev_length -= 2;
				do
					++e.strstart <= a && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + O - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart);
				while (--e.prev_length !== 0);
				if (e.match_available = 0, e.match_length = O - 1, e.strstart++, i && (me(e, !1), e.strm.avail_out === 0)) return P;
			} else if (e.match_available) {
				if (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), i && me(e, !1), e.strstart++, e.lookahead--, e.strm.avail_out === 0) return P;
			} else e.match_available = 1, e.strstart++, e.lookahead--;
		}
		return e.match_available &&= (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), 0), e.insert = e.strstart < O - 1 ? e.strstart : O - 1, t === l ? (me(e, !0), e.strm.avail_out === 0 ? le : ue) : e.last_lit && (me(e, !1), e.strm.avail_out === 0) ? P : F;
	}
	function W(e, t) {
		for (var r, i, a, s, c = e.window;;) {
			if (e.lookahead <= k) {
				if (B(e), e.lookahead <= k && t === o) return P;
				if (e.lookahead === 0) break;
			}
			if (e.match_length = 0, e.lookahead >= O && e.strstart > 0 && (a = e.strstart - 1, i = c[a], i === c[++a] && i === c[++a] && i === c[++a])) {
				s = e.strstart + k;
				do				;
while (i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && a < s);
				e.match_length = k - (s - a), e.match_length > e.lookahead && (e.match_length = e.lookahead);
			}
			if (e.match_length >= O ? (r = n._tr_tally(e, 1, e.match_length - O), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (me(e, !1), e.strm.avail_out === 0)) return P;
		}
		return e.insert = 0, t === l ? (me(e, !0), e.strm.avail_out === 0 ? le : ue) : e.last_lit && (me(e, !1), e.strm.avail_out === 0) ? P : F;
	}
	function G(e, t) {
		for (var r;;) {
			if (e.lookahead === 0 && (B(e), e.lookahead === 0)) {
				if (t === o) return P;
				break;
			}
			if (e.match_length = 0, r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (me(e, !1), e.strm.avail_out === 0)) return P;
		}
		return e.insert = 0, t === l ? (me(e, !0), e.strm.avail_out === 0 ? le : ue) : e.last_lit && (me(e, !1), e.strm.avail_out === 0) ? P : F;
	}
	function _e(e, t, n, r, i) {
		this.good_length = e, this.max_lazy = t, this.nice_length = n, this.max_chain = r, this.func = i;
	}
	var ve = [
		new _e(0, 0, 0, 0, V),
		new _e(4, 4, 8, 4, H),
		new _e(4, 5, 16, 8, H),
		new _e(4, 6, 32, 32, H),
		new _e(4, 4, 16, 16, U),
		new _e(8, 16, 32, 32, U),
		new _e(8, 16, 128, 128, U),
		new _e(8, 32, 128, 256, U),
		new _e(32, 128, 258, 1024, U),
		new _e(32, 258, 258, 4096, U)
	];
	function ye(e) {
		e.window_size = 2 * e.w_size, pe(e.head), e.max_lazy_match = ve[e.level].max_lazy, e.good_match = ve[e.level].good_length, e.nice_match = ve[e.level].nice_length, e.max_chain_length = ve[e.level].max_chain, e.strstart = 0, e.block_start = 0, e.lookahead = 0, e.insert = 0, e.match_length = e.prev_length = O - 1, e.match_available = 0, e.ins_h = 0;
	}
	function be() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = C, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new t.Buf16(re * 2), this.dyn_dtree = new t.Buf16((2 * te + 1) * 2), this.bl_tree = new t.Buf16((2 * ne + 1) * 2), pe(this.dyn_ltree), pe(this.dyn_dtree), pe(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new t.Buf16(D + 1), this.heap = new t.Buf16(2 * ee + 1), pe(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new t.Buf16(2 * ee + 1), pe(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function K(e) {
		var t;
		return !e || !e.state ? I(e, p) : (e.total_in = e.total_out = 0, e.data_type = S, t = e.state, t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? ae : M, e.adler = t.wrap === 2 ? 0 : 1, t.last_flush = o, n._tr_init(t), d);
	}
	function xe(e) {
		var t = K(e);
		return t === d && ye(e.state), t;
	}
	function Se(e, t) {
		return !e || !e.state || e.state.wrap !== 2 ? p : (e.state.gzhead = t, d);
	}
	function q(e, n, r, i, a, o) {
		if (!e) return p;
		var s = 1;
		if (n === g && (n = 6), i < 0 ? (s = 0, i = -i) : i > 15 && (s = 2, i -= 16), a < 1 || a > w || r !== C || i < 8 || i > 15 || n < 0 || n > 9 || o < 0 || o > b) return I(e, p);
		i === 8 && (i = 9);
		var c = new be();
		return e.state = c, c.strm = e, c.wrap = s, c.gzhead = null, c.w_bits = i, c.w_size = 1 << c.w_bits, c.w_mask = c.w_size - 1, c.hash_bits = a + 7, c.hash_size = 1 << c.hash_bits, c.hash_mask = c.hash_size - 1, c.hash_shift = ~~((c.hash_bits + O - 1) / O), c.window = new t.Buf8(c.w_size * 2), c.head = new t.Buf16(c.hash_size), c.prev = new t.Buf16(c.w_size), c.lit_bufsize = 1 << a + 6, c.pending_buf_size = c.lit_bufsize * 4, c.pending_buf = new t.Buf8(c.pending_buf_size), c.d_buf = 1 * c.lit_bufsize, c.l_buf = 3 * c.lit_bufsize, c.level = n, c.strategy = o, c.method = r, xe(e);
	}
	function Ce(e, t) {
		return q(e, t, C, T, E, x);
	}
	function we(e, t) {
		var r, a, m, g;
		if (!e || !e.state || t > u || t < 0) return e ? I(e, p) : p;
		if (a = e.state, !e.output || !e.input && e.avail_in !== 0 || a.status === N && t !== l) return I(e, e.avail_out === 0 ? h : p);
		if (a.strm = e, r = a.last_flush, a.last_flush = t, a.status === ae) if (a.wrap === 2) e.adler = 0, R(a, 31), R(a, 139), R(a, 8), a.gzhead ? (R(a, +!!a.gzhead.text + (a.gzhead.hcrc ? 2 : 0) + (a.gzhead.extra ? 4 : 0) + (a.gzhead.name ? 8 : 0) + (a.gzhead.comment ? 16 : 0)), R(a, a.gzhead.time & 255), R(a, a.gzhead.time >> 8 & 255), R(a, a.gzhead.time >> 16 & 255), R(a, a.gzhead.time >> 24 & 255), R(a, a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0), R(a, a.gzhead.os & 255), a.gzhead.extra && a.gzhead.extra.length && (R(a, a.gzhead.extra.length & 255), R(a, a.gzhead.extra.length >> 8 & 255)), a.gzhead.hcrc && (e.adler = i(e.adler, a.pending_buf, a.pending, 0)), a.gzindex = 0, a.status = oe) : (R(a, 0), R(a, 0), R(a, 0), R(a, 0), R(a, 0), R(a, a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0), R(a, de), a.status = M);
		else {
			var _ = C + (a.w_bits - 8 << 4) << 8, b = -1;
			b = a.strategy >= v || a.level < 2 ? 0 : a.level < 6 ? 1 : a.level === 6 ? 2 : 3, _ |= b << 6, a.strstart !== 0 && (_ |= ie), _ += 31 - _ % 31, a.status = M, z(a, _), a.strstart !== 0 && (z(a, e.adler >>> 16), z(a, e.adler & 65535)), e.adler = 1;
		}
		if (a.status === oe) if (a.gzhead.extra) {
			for (m = a.pending; a.gzindex < (a.gzhead.extra.length & 65535) && !(a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), L(e), m = a.pending, a.pending === a.pending_buf_size));) R(a, a.gzhead.extra[a.gzindex] & 255), a.gzindex++;
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), a.gzindex === a.gzhead.extra.length && (a.gzindex = 0, a.status = se);
		} else a.status = se;
		if (a.status === se) if (a.gzhead.name) {
			m = a.pending;
			do {
				if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), L(e), m = a.pending, a.pending === a.pending_buf_size)) {
					g = 1;
					break;
				}
				g = a.gzindex < a.gzhead.name.length ? a.gzhead.name.charCodeAt(a.gzindex++) & 255 : 0, R(a, g);
			} while (g !== 0);
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), g === 0 && (a.gzindex = 0, a.status = j);
		} else a.status = j;
		if (a.status === j) if (a.gzhead.comment) {
			m = a.pending;
			do {
				if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), L(e), m = a.pending, a.pending === a.pending_buf_size)) {
					g = 1;
					break;
				}
				g = a.gzindex < a.gzhead.comment.length ? a.gzhead.comment.charCodeAt(a.gzindex++) & 255 : 0, R(a, g);
			} while (g !== 0);
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), g === 0 && (a.status = ce);
		} else a.status = ce;
		if (a.status === ce && (a.gzhead.hcrc ? (a.pending + 2 > a.pending_buf_size && L(e), a.pending + 2 <= a.pending_buf_size && (R(a, e.adler & 255), R(a, e.adler >> 8 & 255), e.adler = 0, a.status = M)) : a.status = M), a.pending !== 0) {
			if (L(e), e.avail_out === 0) return a.last_flush = -1, d;
		} else if (e.avail_in === 0 && fe(t) <= fe(r) && t !== l) return I(e, h);
		if (a.status === N && e.avail_in !== 0) return I(e, h);
		if (e.avail_in !== 0 || a.lookahead !== 0 || t !== o && a.status !== N) {
			var x = a.strategy === v ? G(a, t) : a.strategy === y ? W(a, t) : ve[a.level].func(a, t);
			if ((x === le || x === ue) && (a.status = N), x === P || x === le) return e.avail_out === 0 && (a.last_flush = -1), d;
			if (x === F && (t === s ? n._tr_align(a) : t !== u && (n._tr_stored_block(a, 0, 0, !1), t === c && (pe(a.head), a.lookahead === 0 && (a.strstart = 0, a.block_start = 0, a.insert = 0))), L(e), e.avail_out === 0)) return a.last_flush = -1, d;
		}
		return t === l ? a.wrap <= 0 ? f : (a.wrap === 2 ? (R(a, e.adler & 255), R(a, e.adler >> 8 & 255), R(a, e.adler >> 16 & 255), R(a, e.adler >> 24 & 255), R(a, e.total_in & 255), R(a, e.total_in >> 8 & 255), R(a, e.total_in >> 16 & 255), R(a, e.total_in >> 24 & 255)) : (z(a, e.adler >>> 16), z(a, e.adler & 65535)), L(e), a.wrap > 0 && (a.wrap = -a.wrap), a.pending === 0 ? f : d) : d;
	}
	function Te(e) {
		var t;
		return !e || !e.state ? p : (t = e.state.status, t !== ae && t !== oe && t !== se && t !== j && t !== ce && t !== M && t !== N ? I(e, p) : (e.state = null, t === M ? I(e, m) : d));
	}
	function Ee(e, n) {
		var i = n.length, a, o, s, c, l, u, f, m;
		if (!e || !e.state || (a = e.state, c = a.wrap, c === 2 || c === 1 && a.status !== ae || a.lookahead)) return p;
		for (c === 1 && (e.adler = r(e.adler, n, i, 0)), a.wrap = 0, i >= a.w_size && (c === 0 && (pe(a.head), a.strstart = 0, a.block_start = 0, a.insert = 0), m = new t.Buf8(a.w_size), t.arraySet(m, n, i - a.w_size, a.w_size, 0), n = m, i = a.w_size), l = e.avail_in, u = e.next_in, f = e.input, e.avail_in = i, e.next_in = 0, e.input = n, B(a); a.lookahead >= O;) {
			o = a.strstart, s = a.lookahead - (O - 1);
			do
				a.ins_h = (a.ins_h << a.hash_shift ^ a.window[o + O - 1]) & a.hash_mask, a.prev[o & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = o, o++;
			while (--s);
			a.strstart = o, a.lookahead = O - 1, B(a);
		}
		return a.strstart += a.lookahead, a.block_start = a.strstart, a.insert = a.lookahead, a.lookahead = 0, a.match_length = a.prev_length = O - 1, a.match_available = 0, e.next_in = u, e.input = f, e.avail_in = l, a.wrap = c, d;
	}
	e.deflateInit = Ce, e.deflateInit2 = q, e.deflateReset = xe, e.deflateResetKeep = K, e.deflateSetHeader = Se, e.deflate = we, e.deflateEnd = Te, e.deflateSetDictionary = Ee, e.deflateInfo = "pako deflate (from Nodeca project)";
})), R_ = /* @__PURE__ */ o(((e) => {
	var t = M_(), n = !0, r = !0;
	try {
		String.fromCharCode.apply(null, [0]);
	} catch {
		n = !1;
	}
	try {
		String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
	} catch {
		r = !1;
	}
	for (var i = new t.Buf8(256), a = 0; a < 256; a++) i[a] = a >= 252 ? 6 : a >= 248 ? 5 : a >= 240 ? 4 : a >= 224 ? 3 : a >= 192 ? 2 : 1;
	i[254] = i[254] = 1, e.string2buf = function(e) {
		var n, r, i, a, o, s = e.length, c = 0;
		for (a = 0; a < s; a++) r = e.charCodeAt(a), (r & 64512) == 55296 && a + 1 < s && (i = e.charCodeAt(a + 1), (i & 64512) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++)), c += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
		for (n = new t.Buf8(c), o = 0, a = 0; o < c; a++) r = e.charCodeAt(a), (r & 64512) == 55296 && a + 1 < s && (i = e.charCodeAt(a + 1), (i & 64512) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++)), r < 128 ? n[o++] = r : r < 2048 ? (n[o++] = 192 | r >>> 6, n[o++] = 128 | r & 63) : r < 65536 ? (n[o++] = 224 | r >>> 12, n[o++] = 128 | r >>> 6 & 63, n[o++] = 128 | r & 63) : (n[o++] = 240 | r >>> 18, n[o++] = 128 | r >>> 12 & 63, n[o++] = 128 | r >>> 6 & 63, n[o++] = 128 | r & 63);
		return n;
	};
	function o(e, i) {
		if (i < 65534 && (e.subarray && r || !e.subarray && n)) return String.fromCharCode.apply(null, t.shrinkBuf(e, i));
		for (var a = "", o = 0; o < i; o++) a += String.fromCharCode(e[o]);
		return a;
	}
	e.buf2binstring = function(e) {
		return o(e, e.length);
	}, e.binstring2buf = function(e) {
		for (var n = new t.Buf8(e.length), r = 0, i = n.length; r < i; r++) n[r] = e.charCodeAt(r);
		return n;
	}, e.buf2string = function(e, t) {
		var n, r, a, s, c = t || e.length, l = Array(c * 2);
		for (r = 0, n = 0; n < c;) {
			if (a = e[n++], a < 128) {
				l[r++] = a;
				continue;
			}
			if (s = i[a], s > 4) {
				l[r++] = 65533, n += s - 1;
				continue;
			}
			for (a &= s === 2 ? 31 : s === 3 ? 15 : 7; s > 1 && n < c;) a = a << 6 | e[n++] & 63, s--;
			if (s > 1) {
				l[r++] = 65533;
				continue;
			}
			a < 65536 ? l[r++] = a : (a -= 65536, l[r++] = 55296 | a >> 10 & 1023, l[r++] = 56320 | a & 1023);
		}
		return o(l, r);
	}, e.utf8border = function(e, t) {
		var n;
		for (t ||= e.length, t > e.length && (t = e.length), n = t - 1; n >= 0 && (e[n] & 192) == 128;) n--;
		return n < 0 || n === 0 ? t : n + i[e[n]] > t ? n : t;
	};
})), z_ = /* @__PURE__ */ o(((e, t) => {
	function n() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	t.exports = n;
})), B_ = /* @__PURE__ */ o(((e) => {
	var t = L_(), n = M_(), r = R_(), i = I_(), a = z_(), o = Object.prototype.toString, s = 0, c = 4, l = 0, u = 1, d = 2, f = -1, p = 0, m = 8;
	function h(e) {
		if (!(this instanceof h)) return new h(e);
		this.options = n.assign({
			level: f,
			method: m,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: p,
			to: ""
		}, e || {});
		var s = this.options;
		s.raw && s.windowBits > 0 ? s.windowBits = -s.windowBits : s.gzip && s.windowBits > 0 && s.windowBits < 16 && (s.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new a(), this.strm.avail_out = 0;
		var c = t.deflateInit2(this.strm, s.level, s.method, s.windowBits, s.memLevel, s.strategy);
		if (c !== l) throw Error(i[c]);
		if (s.header && t.deflateSetHeader(this.strm, s.header), s.dictionary) {
			var u = typeof s.dictionary == "string" ? r.string2buf(s.dictionary) : o.call(s.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(s.dictionary) : s.dictionary;
			if (c = t.deflateSetDictionary(this.strm, u), c !== l) throw Error(i[c]);
			this._dict_set = !0;
		}
	}
	h.prototype.push = function(e, i) {
		var a = this.strm, f = this.options.chunkSize, p, m;
		if (this.ended) return !1;
		m = i === ~~i ? i : i === !0 ? c : s, typeof e == "string" ? a.input = r.string2buf(e) : o.call(e) === "[object ArrayBuffer]" ? a.input = new Uint8Array(e) : a.input = e, a.next_in = 0, a.avail_in = a.input.length;
		do {
			if (a.avail_out === 0 && (a.output = new n.Buf8(f), a.next_out = 0, a.avail_out = f), p = t.deflate(a, m), p !== u && p !== l) return this.onEnd(p), this.ended = !0, !1;
			(a.avail_out === 0 || a.avail_in === 0 && (m === c || m === d)) && (this.options.to === "string" ? this.onData(r.buf2binstring(n.shrinkBuf(a.output, a.next_out))) : this.onData(n.shrinkBuf(a.output, a.next_out)));
		} while ((a.avail_in > 0 || a.avail_out === 0) && p !== u);
		return m === c ? (p = t.deflateEnd(this.strm), this.onEnd(p), this.ended = !0, p === l) : m === d ? (this.onEnd(l), a.avail_out = 0, !0) : !0;
	}, h.prototype.onData = function(e) {
		this.chunks.push(e);
	}, h.prototype.onEnd = function(e) {
		e === l && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = n.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
	};
	function g(e, t) {
		var n = new h(t);
		if (n.push(e, !0), n.err) throw n.msg || i[n.err];
		return n.result;
	}
	function _(e, t) {
		return t ||= {}, t.raw = !0, g(e, t);
	}
	function v(e, t) {
		return t ||= {}, t.gzip = !0, g(e, t);
	}
	e.Deflate = h, e.deflate = g, e.deflateRaw = _, e.gzip = v;
})), V_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e, t) {
		var n = e.state, r = e.next_in, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T = e.input, E;
		i = r + (e.avail_in - 5), a = e.next_out, E = e.output, o = a - (t - e.avail_out), s = a + (e.avail_out - 257), c = n.dmax, l = n.wsize, u = n.whave, d = n.wnext, f = n.window, p = n.hold, m = n.bits, h = n.lencode, g = n.distcode, _ = (1 << n.lenbits) - 1, v = (1 << n.distbits) - 1;
		top: do {
			m < 15 && (p += T[r++] << m, m += 8, p += T[r++] << m, m += 8), y = h[p & _];
			dolen: for (;;) {
				if (b = y >>> 24, p >>>= b, m -= b, b = y >>> 16 & 255, b === 0) E[a++] = y & 65535;
				else if (b & 16) {
					x = y & 65535, b &= 15, b && (m < b && (p += T[r++] << m, m += 8), x += p & (1 << b) - 1, p >>>= b, m -= b), m < 15 && (p += T[r++] << m, m += 8, p += T[r++] << m, m += 8), y = g[p & v];
					dodist: for (;;) {
						if (b = y >>> 24, p >>>= b, m -= b, b = y >>> 16 & 255, b & 16) {
							if (S = y & 65535, b &= 15, m < b && (p += T[r++] << m, m += 8, m < b && (p += T[r++] << m, m += 8)), S += p & (1 << b) - 1, S > c) {
								e.msg = "invalid distance too far back", n.mode = 30;
								break top;
							}
							if (p >>>= b, m -= b, b = a - o, S > b) {
								if (b = S - b, b > u && n.sane) {
									e.msg = "invalid distance too far back", n.mode = 30;
									break top;
								}
								if (C = 0, w = f, d === 0) {
									if (C += l - b, b < x) {
										x -= b;
										do
											E[a++] = f[C++];
										while (--b);
										C = a - S, w = E;
									}
								} else if (d < b) {
									if (C += l + d - b, b -= d, b < x) {
										x -= b;
										do
											E[a++] = f[C++];
										while (--b);
										if (C = 0, d < x) {
											b = d, x -= b;
											do
												E[a++] = f[C++];
											while (--b);
											C = a - S, w = E;
										}
									}
								} else if (C += d - b, b < x) {
									x -= b;
									do
										E[a++] = f[C++];
									while (--b);
									C = a - S, w = E;
								}
								for (; x > 2;) E[a++] = w[C++], E[a++] = w[C++], E[a++] = w[C++], x -= 3;
								x && (E[a++] = w[C++], x > 1 && (E[a++] = w[C++]));
							} else {
								C = a - S;
								do
									E[a++] = E[C++], E[a++] = E[C++], E[a++] = E[C++], x -= 3;
								while (x > 2);
								x && (E[a++] = E[C++], x > 1 && (E[a++] = E[C++]));
							}
						} else if (b & 64) {
							e.msg = "invalid distance code", n.mode = 30;
							break top;
						} else {
							y = g[(y & 65535) + (p & (1 << b) - 1)];
							continue dodist;
						}
						break;
					}
				} else if (!(b & 64)) {
					y = h[(y & 65535) + (p & (1 << b) - 1)];
					continue dolen;
				} else if (b & 32) {
					n.mode = 12;
					break top;
				} else {
					e.msg = "invalid literal/length code", n.mode = 30;
					break top;
				}
				break;
			}
		} while (r < i && a < s);
		x = m >> 3, r -= x, m -= x << 3, p &= (1 << m) - 1, e.next_in = r, e.next_out = a, e.avail_in = r < i ? 5 + (i - r) : 5 - (r - i), e.avail_out = a < s ? 257 + (s - a) : 257 - (a - s), n.hold = p, n.bits = m;
	};
})), H_ = /* @__PURE__ */ o(((e, t) => {
	var n = M_(), r = 15, i = 852, a = 592, o = 0, s = 1, c = 2, l = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258,
		0,
		0
	], u = [
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		17,
		17,
		17,
		17,
		18,
		18,
		18,
		18,
		19,
		19,
		19,
		19,
		20,
		20,
		20,
		20,
		21,
		21,
		21,
		21,
		16,
		72,
		78
	], d = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577,
		0,
		0
	], f = [
		16,
		16,
		16,
		16,
		17,
		17,
		18,
		18,
		19,
		19,
		20,
		20,
		21,
		21,
		22,
		22,
		23,
		23,
		24,
		24,
		25,
		25,
		26,
		26,
		27,
		27,
		28,
		28,
		29,
		29,
		64,
		64
	];
	t.exports = function(e, t, p, m, h, g, _, v) {
		var y = v.bits, b = 0, x = 0, S = 0, C = 0, w = 0, T = 0, E = 0, ee = 0, te = 0, ne = 0, re, D, O, k, A, ie = null, ae = 0, oe, se = new n.Buf16(r + 1), j = new n.Buf16(r + 1), ce = null, M = 0, N, P, F;
		for (b = 0; b <= r; b++) se[b] = 0;
		for (x = 0; x < m; x++) se[t[p + x]]++;
		for (w = y, C = r; C >= 1 && se[C] === 0; C--);
		if (w > C && (w = C), C === 0) return h[g++] = 20971520, h[g++] = 20971520, v.bits = 1, 0;
		for (S = 1; S < C && se[S] === 0; S++);
		for (w < S && (w = S), ee = 1, b = 1; b <= r; b++) if (ee <<= 1, ee -= se[b], ee < 0) return -1;
		if (ee > 0 && (e === o || C !== 1)) return -1;
		for (j[1] = 0, b = 1; b < r; b++) j[b + 1] = j[b] + se[b];
		for (x = 0; x < m; x++) t[p + x] !== 0 && (_[j[t[p + x]]++] = x);
		if (e === o ? (ie = ce = _, oe = 19) : e === s ? (ie = l, ae -= 257, ce = u, M -= 257, oe = 256) : (ie = d, ce = f, oe = -1), ne = 0, x = 0, b = S, A = g, T = w, E = 0, O = -1, te = 1 << w, k = te - 1, e === s && te > i || e === c && te > a) return 1;
		for (;;) {
			N = b - E, _[x] < oe ? (P = 0, F = _[x]) : _[x] > oe ? (P = ce[M + _[x]], F = ie[ae + _[x]]) : (P = 96, F = 0), re = 1 << b - E, D = 1 << T, S = D;
			do
				D -= re, h[A + (ne >> E) + D] = N << 24 | P << 16 | F | 0;
			while (D !== 0);
			for (re = 1 << b - 1; ne & re;) re >>= 1;
			if (re === 0 ? ne = 0 : (ne &= re - 1, ne += re), x++, --se[b] === 0) {
				if (b === C) break;
				b = t[p + _[x]];
			}
			if (b > w && (ne & k) !== O) {
				for (E === 0 && (E = w), A += S, T = b - E, ee = 1 << T; T + E < C && (ee -= se[T + E], !(ee <= 0));) T++, ee <<= 1;
				if (te += 1 << T, e === s && te > i || e === c && te > a) return 1;
				O = ne & k, h[O] = w << 24 | T << 16 | A - g | 0;
			}
		}
		return ne !== 0 && (h[A + ne] = b - E << 24 | 4194304), v.bits = w, 0;
	};
})), U_ = /* @__PURE__ */ o(((e) => {
	var t = M_(), n = P_(), r = F_(), i = V_(), a = H_(), o = 0, s = 1, c = 2, l = 4, u = 5, d = 6, f = 0, p = 1, m = 2, h = -2, g = -3, _ = -4, v = -5, y = 8, b = 1, x = 2, S = 3, C = 4, w = 5, T = 6, E = 7, ee = 8, te = 9, ne = 10, re = 11, D = 12, O = 13, k = 14, A = 15, ie = 16, ae = 17, oe = 18, se = 19, j = 20, ce = 21, M = 22, N = 23, P = 24, F = 25, le = 26, ue = 27, de = 28, I = 29, fe = 30, pe = 31, L = 32, me = 852, R = 592, z = 15;
	function he(e) {
		return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
	}
	function ge() {
		this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new t.Buf16(320), this.work = new t.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function B(e) {
		var n;
		return !e || !e.state ? h : (n = e.state, e.total_in = e.total_out = n.total = 0, e.msg = "", n.wrap && (e.adler = n.wrap & 1), n.mode = b, n.last = 0, n.havedict = 0, n.dmax = 32768, n.head = null, n.hold = 0, n.bits = 0, n.lencode = n.lendyn = new t.Buf32(me), n.distcode = n.distdyn = new t.Buf32(R), n.sane = 1, n.back = -1, f);
	}
	function V(e) {
		var t;
		return !e || !e.state ? h : (t = e.state, t.wsize = 0, t.whave = 0, t.wnext = 0, B(e));
	}
	function H(e, t) {
		var n, r;
		return !e || !e.state || (r = e.state, t < 0 ? (n = 0, t = -t) : (n = (t >> 4) + 1, t < 48 && (t &= 15)), t && (t < 8 || t > 15)) ? h : (r.window !== null && r.wbits !== t && (r.window = null), r.wrap = n, r.wbits = t, V(e));
	}
	function U(e, t) {
		var n, r;
		return e ? (r = new ge(), e.state = r, r.window = null, n = H(e, t), n !== f && (e.state = null), n) : h;
	}
	function W(e) {
		return U(e, z);
	}
	var G = !0, _e, ve;
	function ye(e) {
		if (G) {
			var n;
			for (_e = new t.Buf32(512), ve = new t.Buf32(32), n = 0; n < 144;) e.lens[n++] = 8;
			for (; n < 256;) e.lens[n++] = 9;
			for (; n < 280;) e.lens[n++] = 7;
			for (; n < 288;) e.lens[n++] = 8;
			for (a(s, e.lens, 0, 288, _e, 0, e.work, { bits: 9 }), n = 0; n < 32;) e.lens[n++] = 5;
			a(c, e.lens, 0, 32, ve, 0, e.work, { bits: 5 }), G = !1;
		}
		e.lencode = _e, e.lenbits = 9, e.distcode = ve, e.distbits = 5;
	}
	function be(e, n, r, i) {
		var a, o = e.state;
		return o.window === null && (o.wsize = 1 << o.wbits, o.wnext = 0, o.whave = 0, o.window = new t.Buf8(o.wsize)), i >= o.wsize ? (t.arraySet(o.window, n, r - o.wsize, o.wsize, 0), o.wnext = 0, o.whave = o.wsize) : (a = o.wsize - o.wnext, a > i && (a = i), t.arraySet(o.window, n, r - i, a, o.wnext), i -= a, i ? (t.arraySet(o.window, n, r - i, i, 0), o.wnext = i, o.whave = o.wsize) : (o.wnext += a, o.wnext === o.wsize && (o.wnext = 0), o.whave < o.wsize && (o.whave += a))), 0;
	}
	function K(e, me) {
		var R, z, ge, B, V, H, U, W, G, _e, ve, K, xe, Se, q = 0, Ce, we, Te, Ee, De, Oe, ke, Ae, J = new t.Buf8(4), je, Me, Ne = [
			16,
			17,
			18,
			0,
			8,
			7,
			9,
			6,
			10,
			5,
			11,
			4,
			12,
			3,
			13,
			2,
			14,
			1,
			15
		];
		if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0) return h;
		R = e.state, R.mode === D && (R.mode = O), V = e.next_out, ge = e.output, U = e.avail_out, B = e.next_in, z = e.input, H = e.avail_in, W = R.hold, G = R.bits, _e = H, ve = U, Ae = f;
		inf_leave: for (;;) switch (R.mode) {
			case b:
				if (R.wrap === 0) {
					R.mode = O;
					break;
				}
				for (; G < 16;) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				if (R.wrap & 2 && W === 35615) {
					R.check = 0, J[0] = W & 255, J[1] = W >>> 8 & 255, R.check = r(R.check, J, 2, 0), W = 0, G = 0, R.mode = x;
					break;
				}
				if (R.flags = 0, R.head && (R.head.done = !1), !(R.wrap & 1) || (((W & 255) << 8) + (W >> 8)) % 31) {
					e.msg = "incorrect header check", R.mode = fe;
					break;
				}
				if ((W & 15) !== y) {
					e.msg = "unknown compression method", R.mode = fe;
					break;
				}
				if (W >>>= 4, G -= 4, ke = (W & 15) + 8, R.wbits === 0) R.wbits = ke;
				else if (ke > R.wbits) {
					e.msg = "invalid window size", R.mode = fe;
					break;
				}
				R.dmax = 1 << ke, e.adler = R.check = 1, R.mode = W & 512 ? ne : D, W = 0, G = 0;
				break;
			case x:
				for (; G < 16;) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				if (R.flags = W, (R.flags & 255) !== y) {
					e.msg = "unknown compression method", R.mode = fe;
					break;
				}
				if (R.flags & 57344) {
					e.msg = "unknown header flags set", R.mode = fe;
					break;
				}
				R.head && (R.head.text = W >> 8 & 1), R.flags & 512 && (J[0] = W & 255, J[1] = W >>> 8 & 255, R.check = r(R.check, J, 2, 0)), W = 0, G = 0, R.mode = S;
			case S:
				for (; G < 32;) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				R.head && (R.head.time = W), R.flags & 512 && (J[0] = W & 255, J[1] = W >>> 8 & 255, J[2] = W >>> 16 & 255, J[3] = W >>> 24 & 255, R.check = r(R.check, J, 4, 0)), W = 0, G = 0, R.mode = C;
			case C:
				for (; G < 16;) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				R.head && (R.head.xflags = W & 255, R.head.os = W >> 8), R.flags & 512 && (J[0] = W & 255, J[1] = W >>> 8 & 255, R.check = r(R.check, J, 2, 0)), W = 0, G = 0, R.mode = w;
			case w:
				if (R.flags & 1024) {
					for (; G < 16;) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					R.length = W, R.head && (R.head.extra_len = W), R.flags & 512 && (J[0] = W & 255, J[1] = W >>> 8 & 255, R.check = r(R.check, J, 2, 0)), W = 0, G = 0;
				} else R.head && (R.head.extra = null);
				R.mode = T;
			case T:
				if (R.flags & 1024 && (K = R.length, K > H && (K = H), K && (R.head && (ke = R.head.extra_len - R.length, R.head.extra || (R.head.extra = Array(R.head.extra_len)), t.arraySet(R.head.extra, z, B, K, ke)), R.flags & 512 && (R.check = r(R.check, z, K, B)), H -= K, B += K, R.length -= K), R.length)) break inf_leave;
				R.length = 0, R.mode = E;
			case E:
				if (R.flags & 2048) {
					if (H === 0) break inf_leave;
					K = 0;
					do
						ke = z[B + K++], R.head && ke && R.length < 65536 && (R.head.name += String.fromCharCode(ke));
					while (ke && K < H);
					if (R.flags & 512 && (R.check = r(R.check, z, K, B)), H -= K, B += K, ke) break inf_leave;
				} else R.head && (R.head.name = null);
				R.length = 0, R.mode = ee;
			case ee:
				if (R.flags & 4096) {
					if (H === 0) break inf_leave;
					K = 0;
					do
						ke = z[B + K++], R.head && ke && R.length < 65536 && (R.head.comment += String.fromCharCode(ke));
					while (ke && K < H);
					if (R.flags & 512 && (R.check = r(R.check, z, K, B)), H -= K, B += K, ke) break inf_leave;
				} else R.head && (R.head.comment = null);
				R.mode = te;
			case te:
				if (R.flags & 512) {
					for (; G < 16;) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					if (W !== (R.check & 65535)) {
						e.msg = "header crc mismatch", R.mode = fe;
						break;
					}
					W = 0, G = 0;
				}
				R.head && (R.head.hcrc = R.flags >> 9 & 1, R.head.done = !0), e.adler = R.check = 0, R.mode = D;
				break;
			case ne:
				for (; G < 32;) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				e.adler = R.check = he(W), W = 0, G = 0, R.mode = re;
			case re:
				if (R.havedict === 0) return e.next_out = V, e.avail_out = U, e.next_in = B, e.avail_in = H, R.hold = W, R.bits = G, m;
				e.adler = R.check = 1, R.mode = D;
			case D: if (me === u || me === d) break inf_leave;
			case O:
				if (R.last) {
					W >>>= G & 7, G -= G & 7, R.mode = ue;
					break;
				}
				for (; G < 3;) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				switch (R.last = W & 1, W >>>= 1, --G, W & 3) {
					case 0:
						R.mode = k;
						break;
					case 1:
						if (ye(R), R.mode = j, me === d) {
							W >>>= 2, G -= 2;
							break inf_leave;
						}
						break;
					case 2:
						R.mode = ae;
						break;
					case 3: e.msg = "invalid block type", R.mode = fe;
				}
				W >>>= 2, G -= 2;
				break;
			case k:
				for (W >>>= G & 7, G -= G & 7; G < 32;) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				if ((W & 65535) != (W >>> 16 ^ 65535)) {
					e.msg = "invalid stored block lengths", R.mode = fe;
					break;
				}
				if (R.length = W & 65535, W = 0, G = 0, R.mode = A, me === d) break inf_leave;
			case A: R.mode = ie;
			case ie:
				if (K = R.length, K) {
					if (K > H && (K = H), K > U && (K = U), K === 0) break inf_leave;
					t.arraySet(ge, z, B, K, V), H -= K, B += K, U -= K, V += K, R.length -= K;
					break;
				}
				R.mode = D;
				break;
			case ae:
				for (; G < 14;) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				if (R.nlen = (W & 31) + 257, W >>>= 5, G -= 5, R.ndist = (W & 31) + 1, W >>>= 5, G -= 5, R.ncode = (W & 15) + 4, W >>>= 4, G -= 4, R.nlen > 286 || R.ndist > 30) {
					e.msg = "too many length or distance symbols", R.mode = fe;
					break;
				}
				R.have = 0, R.mode = oe;
			case oe:
				for (; R.have < R.ncode;) {
					for (; G < 3;) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					R.lens[Ne[R.have++]] = W & 7, W >>>= 3, G -= 3;
				}
				for (; R.have < 19;) R.lens[Ne[R.have++]] = 0;
				if (R.lencode = R.lendyn, R.lenbits = 7, je = { bits: R.lenbits }, Ae = a(o, R.lens, 0, 19, R.lencode, 0, R.work, je), R.lenbits = je.bits, Ae) {
					e.msg = "invalid code lengths set", R.mode = fe;
					break;
				}
				R.have = 0, R.mode = se;
			case se:
				for (; R.have < R.nlen + R.ndist;) {
					for (; q = R.lencode[W & (1 << R.lenbits) - 1], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ce <= G);) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					if (Te < 16) W >>>= Ce, G -= Ce, R.lens[R.have++] = Te;
					else {
						if (Te === 16) {
							for (Me = Ce + 2; G < Me;) {
								if (H === 0) break inf_leave;
								H--, W += z[B++] << G, G += 8;
							}
							if (W >>>= Ce, G -= Ce, R.have === 0) {
								e.msg = "invalid bit length repeat", R.mode = fe;
								break;
							}
							ke = R.lens[R.have - 1], K = 3 + (W & 3), W >>>= 2, G -= 2;
						} else if (Te === 17) {
							for (Me = Ce + 3; G < Me;) {
								if (H === 0) break inf_leave;
								H--, W += z[B++] << G, G += 8;
							}
							W >>>= Ce, G -= Ce, ke = 0, K = 3 + (W & 7), W >>>= 3, G -= 3;
						} else {
							for (Me = Ce + 7; G < Me;) {
								if (H === 0) break inf_leave;
								H--, W += z[B++] << G, G += 8;
							}
							W >>>= Ce, G -= Ce, ke = 0, K = 11 + (W & 127), W >>>= 7, G -= 7;
						}
						if (R.have + K > R.nlen + R.ndist) {
							e.msg = "invalid bit length repeat", R.mode = fe;
							break;
						}
						for (; K--;) R.lens[R.have++] = ke;
					}
				}
				if (R.mode === fe) break;
				if (R.lens[256] === 0) {
					e.msg = "invalid code -- missing end-of-block", R.mode = fe;
					break;
				}
				if (R.lenbits = 9, je = { bits: R.lenbits }, Ae = a(s, R.lens, 0, R.nlen, R.lencode, 0, R.work, je), R.lenbits = je.bits, Ae) {
					e.msg = "invalid literal/lengths set", R.mode = fe;
					break;
				}
				if (R.distbits = 6, R.distcode = R.distdyn, je = { bits: R.distbits }, Ae = a(c, R.lens, R.nlen, R.ndist, R.distcode, 0, R.work, je), R.distbits = je.bits, Ae) {
					e.msg = "invalid distances set", R.mode = fe;
					break;
				}
				if (R.mode = j, me === d) break inf_leave;
			case j: R.mode = ce;
			case ce:
				if (H >= 6 && U >= 258) {
					e.next_out = V, e.avail_out = U, e.next_in = B, e.avail_in = H, R.hold = W, R.bits = G, i(e, ve), V = e.next_out, ge = e.output, U = e.avail_out, B = e.next_in, z = e.input, H = e.avail_in, W = R.hold, G = R.bits, R.mode === D && (R.back = -1);
					break;
				}
				for (R.back = 0; q = R.lencode[W & (1 << R.lenbits) - 1], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ce <= G);) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				if (we && !(we & 240)) {
					for (Ee = Ce, De = we, Oe = Te; q = R.lencode[Oe + ((W & (1 << Ee + De) - 1) >> Ee)], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ee + Ce <= G);) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					W >>>= Ee, G -= Ee, R.back += Ee;
				}
				if (W >>>= Ce, G -= Ce, R.back += Ce, R.length = Te, we === 0) {
					R.mode = le;
					break;
				}
				if (we & 32) {
					R.back = -1, R.mode = D;
					break;
				}
				if (we & 64) {
					e.msg = "invalid literal/length code", R.mode = fe;
					break;
				}
				R.extra = we & 15, R.mode = M;
			case M:
				if (R.extra) {
					for (Me = R.extra; G < Me;) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					R.length += W & (1 << R.extra) - 1, W >>>= R.extra, G -= R.extra, R.back += R.extra;
				}
				R.was = R.length, R.mode = N;
			case N:
				for (; q = R.distcode[W & (1 << R.distbits) - 1], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ce <= G);) {
					if (H === 0) break inf_leave;
					H--, W += z[B++] << G, G += 8;
				}
				if (!(we & 240)) {
					for (Ee = Ce, De = we, Oe = Te; q = R.distcode[Oe + ((W & (1 << Ee + De) - 1) >> Ee)], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ee + Ce <= G);) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					W >>>= Ee, G -= Ee, R.back += Ee;
				}
				if (W >>>= Ce, G -= Ce, R.back += Ce, we & 64) {
					e.msg = "invalid distance code", R.mode = fe;
					break;
				}
				R.offset = Te, R.extra = we & 15, R.mode = P;
			case P:
				if (R.extra) {
					for (Me = R.extra; G < Me;) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					R.offset += W & (1 << R.extra) - 1, W >>>= R.extra, G -= R.extra, R.back += R.extra;
				}
				if (R.offset > R.dmax) {
					e.msg = "invalid distance too far back", R.mode = fe;
					break;
				}
				R.mode = F;
			case F:
				if (U === 0) break inf_leave;
				if (K = ve - U, R.offset > K) {
					if (K = R.offset - K, K > R.whave && R.sane) {
						e.msg = "invalid distance too far back", R.mode = fe;
						break;
					}
					K > R.wnext ? (K -= R.wnext, xe = R.wsize - K) : xe = R.wnext - K, K > R.length && (K = R.length), Se = R.window;
				} else Se = ge, xe = V - R.offset, K = R.length;
				K > U && (K = U), U -= K, R.length -= K;
				do
					ge[V++] = Se[xe++];
				while (--K);
				R.length === 0 && (R.mode = ce);
				break;
			case le:
				if (U === 0) break inf_leave;
				ge[V++] = R.length, U--, R.mode = ce;
				break;
			case ue:
				if (R.wrap) {
					for (; G < 32;) {
						if (H === 0) break inf_leave;
						H--, W |= z[B++] << G, G += 8;
					}
					if (ve -= U, e.total_out += ve, R.total += ve, ve && (e.adler = R.check = R.flags ? r(R.check, ge, ve, V - ve) : n(R.check, ge, ve, V - ve)), ve = U, (R.flags ? W : he(W)) !== R.check) {
						e.msg = "incorrect data check", R.mode = fe;
						break;
					}
					W = 0, G = 0;
				}
				R.mode = de;
			case de:
				if (R.wrap && R.flags) {
					for (; G < 32;) {
						if (H === 0) break inf_leave;
						H--, W += z[B++] << G, G += 8;
					}
					if (W !== (R.total & 4294967295)) {
						e.msg = "incorrect length check", R.mode = fe;
						break;
					}
					W = 0, G = 0;
				}
				R.mode = I;
			case I:
				Ae = p;
				break inf_leave;
			case fe:
				Ae = g;
				break inf_leave;
			case pe: return _;
			case L:
			default: return h;
		}
		return e.next_out = V, e.avail_out = U, e.next_in = B, e.avail_in = H, R.hold = W, R.bits = G, (R.wsize || ve !== e.avail_out && R.mode < fe && (R.mode < ue || me !== l)) && be(e, e.output, e.next_out, ve - e.avail_out) ? (R.mode = pe, _) : (_e -= e.avail_in, ve -= e.avail_out, e.total_in += _e, e.total_out += ve, R.total += ve, R.wrap && ve && (e.adler = R.check = R.flags ? r(R.check, ge, ve, e.next_out - ve) : n(R.check, ge, ve, e.next_out - ve)), e.data_type = R.bits + (R.last ? 64 : 0) + (R.mode === D ? 128 : 0) + (R.mode === j || R.mode === A ? 256 : 0), (_e === 0 && ve === 0 || me === l) && Ae === f && (Ae = v), Ae);
	}
	function xe(e) {
		if (!e || !e.state) return h;
		var t = e.state;
		return t.window &&= null, e.state = null, f;
	}
	function Se(e, t) {
		var n;
		return !e || !e.state || (n = e.state, !(n.wrap & 2)) ? h : (n.head = t, t.done = !1, f);
	}
	function q(e, t) {
		var r = t.length, i, a, o;
		return !e || !e.state || (i = e.state, i.wrap !== 0 && i.mode !== re) ? h : i.mode === re && (a = 1, a = n(a, t, r, 0), a !== i.check) ? g : (o = be(e, t, r, r), o ? (i.mode = pe, _) : (i.havedict = 1, f));
	}
	e.inflateReset = V, e.inflateReset2 = H, e.inflateResetKeep = B, e.inflateInit = W, e.inflateInit2 = U, e.inflate = K, e.inflateEnd = xe, e.inflateGetHeader = Se, e.inflateSetDictionary = q, e.inflateInfo = "pako inflate (from Nodeca project)";
})), W_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = {
		Z_NO_FLUSH: 0,
		Z_PARTIAL_FLUSH: 1,
		Z_SYNC_FLUSH: 2,
		Z_FULL_FLUSH: 3,
		Z_FINISH: 4,
		Z_BLOCK: 5,
		Z_TREES: 6,
		Z_OK: 0,
		Z_STREAM_END: 1,
		Z_NEED_DICT: 2,
		Z_ERRNO: -1,
		Z_STREAM_ERROR: -2,
		Z_DATA_ERROR: -3,
		Z_BUF_ERROR: -5,
		Z_NO_COMPRESSION: 0,
		Z_BEST_SPEED: 1,
		Z_BEST_COMPRESSION: 9,
		Z_DEFAULT_COMPRESSION: -1,
		Z_FILTERED: 1,
		Z_HUFFMAN_ONLY: 2,
		Z_RLE: 3,
		Z_FIXED: 4,
		Z_DEFAULT_STRATEGY: 0,
		Z_BINARY: 0,
		Z_TEXT: 1,
		Z_UNKNOWN: 2,
		Z_DEFLATED: 8
	};
})), G_ = /* @__PURE__ */ o(((e, t) => {
	function n() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	t.exports = n;
})), K_ = /* @__PURE__ */ o(((e) => {
	var t = U_(), n = M_(), r = R_(), i = W_(), a = I_(), o = z_(), s = G_(), c = Object.prototype.toString;
	function l(e) {
		if (!(this instanceof l)) return new l(e);
		this.options = n.assign({
			chunkSize: 16384,
			windowBits: 0,
			to: ""
		}, e || {});
		var u = this.options;
		u.raw && u.windowBits >= 0 && u.windowBits < 16 && (u.windowBits = -u.windowBits, u.windowBits === 0 && (u.windowBits = -15)), u.windowBits >= 0 && u.windowBits < 16 && !(e && e.windowBits) && (u.windowBits += 32), u.windowBits > 15 && u.windowBits < 48 && (u.windowBits & 15 || (u.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new o(), this.strm.avail_out = 0;
		var d = t.inflateInit2(this.strm, u.windowBits);
		if (d !== i.Z_OK || (this.header = new s(), t.inflateGetHeader(this.strm, this.header), u.dictionary && (typeof u.dictionary == "string" ? u.dictionary = r.string2buf(u.dictionary) : c.call(u.dictionary) === "[object ArrayBuffer]" && (u.dictionary = new Uint8Array(u.dictionary)), u.raw && (d = t.inflateSetDictionary(this.strm, u.dictionary), d !== i.Z_OK)))) throw Error(a[d]);
	}
	l.prototype.push = function(e, a) {
		var o = this.strm, s = this.options.chunkSize, l = this.options.dictionary, u, d, f, p, m, h = !1;
		if (this.ended) return !1;
		d = a === ~~a ? a : a === !0 ? i.Z_FINISH : i.Z_NO_FLUSH, typeof e == "string" ? o.input = r.binstring2buf(e) : c.call(e) === "[object ArrayBuffer]" ? o.input = new Uint8Array(e) : o.input = e, o.next_in = 0, o.avail_in = o.input.length;
		do {
			if (o.avail_out === 0 && (o.output = new n.Buf8(s), o.next_out = 0, o.avail_out = s), u = t.inflate(o, i.Z_NO_FLUSH), u === i.Z_NEED_DICT && l && (u = t.inflateSetDictionary(this.strm, l)), u === i.Z_BUF_ERROR && h === !0 && (u = i.Z_OK, h = !1), u !== i.Z_STREAM_END && u !== i.Z_OK) return this.onEnd(u), this.ended = !0, !1;
			o.next_out && (o.avail_out === 0 || u === i.Z_STREAM_END || o.avail_in === 0 && (d === i.Z_FINISH || d === i.Z_SYNC_FLUSH)) && (this.options.to === "string" ? (f = r.utf8border(o.output, o.next_out), p = o.next_out - f, m = r.buf2string(o.output, f), o.next_out = p, o.avail_out = s - p, p && n.arraySet(o.output, o.output, f, p, 0), this.onData(m)) : this.onData(n.shrinkBuf(o.output, o.next_out))), o.avail_in === 0 && o.avail_out === 0 && (h = !0);
		} while ((o.avail_in > 0 || o.avail_out === 0) && u !== i.Z_STREAM_END);
		return u === i.Z_STREAM_END && (d = i.Z_FINISH), d === i.Z_FINISH ? (u = t.inflateEnd(this.strm), this.onEnd(u), this.ended = !0, u === i.Z_OK) : d === i.Z_SYNC_FLUSH ? (this.onEnd(i.Z_OK), o.avail_out = 0, !0) : !0;
	}, l.prototype.onData = function(e) {
		this.chunks.push(e);
	}, l.prototype.onEnd = function(e) {
		e === i.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = n.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
	};
	function u(e, t) {
		var n = new l(t);
		if (n.push(e, !0), n.err) throw n.msg || a[n.err];
		return n.result;
	}
	function d(e, t) {
		return t ||= {}, t.raw = !0, u(e, t);
	}
	e.Inflate = l, e.inflate = u, e.inflateRaw = d, e.ungzip = u;
})), q_ = /* @__PURE__ */ o(((e, t) => {
	var n = M_().assign, r = B_(), i = K_(), a = W_(), o = {};
	n(o, r, i, a), t.exports = o;
})), J_ = /* @__PURE__ */ o(((e, t) => {
	var n = (e, t) => function(...n) {
		let r = t.promiseModule;
		return new r((r, i) => {
			t.multiArgs ? n.push((...e) => {
				t.errorFirst ? e[0] ? i(e) : (e.shift(), r(e)) : r(e);
			}) : t.errorFirst ? n.push((e, t) => {
				e ? i(e) : r(t);
			}) : n.push(r), e.apply(this, n);
		});
	};
	t.exports = (e, t) => {
		t = Object.assign({
			exclude: [/.+(Sync|Stream)$/],
			errorFirst: !0,
			promiseModule: Promise
		}, t);
		let r = typeof e;
		if (!(e !== null && (r === "object" || r === "function"))) throw TypeError(`Expected \`input\` to be a \`Function\` or \`Object\`, got \`${e === null ? "null" : r}\``);
		let i = (e) => {
			let n = (t) => typeof t == "string" ? e === t : t.test(e);
			return t.include ? t.include.some(n) : !t.exclude.some(n);
		}, a;
		a = r === "function" ? function(...r) {
			return t.excludeMain ? e(...r) : n(e, t).apply(this, r);
		} : Object.create(Object.getPrototypeOf(e));
		for (let r in e) {
			let o = e[r];
			a[r] = typeof o == "function" && i(r) ? n(o, t) : o;
		}
		return a;
	};
})), Y_ = /* @__PURE__ */ o(((e, t) => {
	function n(e) {
		return Array.isArray(e) ? e : [e];
	}
	var r = /^\s+$/, i = /(?:[^\\]|^)\\$/, a = /^\\!/, o = /^\\#/, s = /\r?\n/g, c = /^\.*\/|^\.+$/, l = "node-ignore";
	/* istanbul ignore else */
	typeof Symbol < "u" && (l = Symbol.for("node-ignore"));
	var u = l, d = (e, t, n) => Object.defineProperty(e, t, { value: n }), f = /([0-z])-([0-z])/g, p = () => !1, m = (e) => e.replace(f, (e, t, n) => t.charCodeAt(0) <= n.charCodeAt(0) ? e : ""), h = (e) => {
		let { length: t } = e;
		return e.slice(0, t - t % 2);
	}, g = [
		[/^\uFEFF/, () => ""],
		[/((?:\\\\)*?)(\\?\s+)$/, (e, t, n) => t + (n.indexOf("\\") === 0 ? " " : "")],
		[/(\\+?)\s/g, (e, t) => {
			let { length: n } = t;
			return t.slice(0, n - n % 2) + " ";
		}],
		[/[\\$.|*+(){^]/g, (e) => `\\${e}`],
		[/(?!\\)\?/g, () => "[^/]"],
		[/^\//, () => "^"],
		[/\//g, () => "\\/"],
		[/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"],
		[/^(?=[^^])/, function() {
			return /\/(?!$)/.test(this) ? "^" : "(?:^|\\/)";
		}],
		[/\\\/\\\*\\\*(?=\\\/|$)/g, (e, t, n) => t + 6 < n.length ? "(?:\\/[^\\/]+)*" : "\\/.+"],
		[/(^|[^\\]+)(\\\*)+(?=.+)/g, (e, t, n) => t + n.replace(/\\\*/g, "[^\\/]*")],
		[/\\\\\\(?=[$.|*+(){^])/g, () => "\\"],
		[/\\\\/g, () => "\\"],
		[/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (e, t, n, r, i) => t === "\\" ? `\\[${n}${h(r)}${i}` : i === "]" && r.length % 2 == 0 ? `[${m(n)}${r}]` : "[]"],
		[/(?:[^*])$/, (e) => /\/$/.test(e) ? `${e}$` : `${e}(?=$|\\/$)`],
		[/(\^|\\\/)?\\\*$/, (e, t) => `${t ? `${t}[^/]+` : "[^/]*"}(?=$|\\/$)`]
	], _ = Object.create(null), v = (e, t) => {
		let n = _[e];
		return n || (n = g.reduce((t, [n, r]) => t.replace(n, r.bind(e)), e), _[e] = n), t ? new RegExp(n, "i") : new RegExp(n);
	}, y = (e) => typeof e == "string", b = (e) => e && y(e) && !r.test(e) && !i.test(e) && e.indexOf("#") !== 0, x = (e) => e.split(s), S = class {
		constructor(e, t, n, r) {
			this.origin = e, this.pattern = t, this.negative = n, this.regex = r;
		}
	}, C = (e, t) => {
		let n = e, r = !1;
		e.indexOf("!") === 0 && (r = !0, e = e.substr(1)), e = e.replace(a, "!").replace(o, "#");
		let i = v(e, t);
		return new S(n, e, r, i);
	}, w = (e, t) => {
		throw new t(e);
	}, T = (e, t, n) => y(e) ? e ? !T.isNotRelative(e) || n(`path should be a \`path.relative()\`d string, but got "${t}"`, RangeError) : n("path must not be empty", TypeError) : n(`path must be a string, but got \`${t}\``, TypeError), E = (e) => c.test(e);
	T.isNotRelative = E, T.convert = (e) => e;
	var ee = class {
		constructor({ ignorecase: e = !0, ignoreCase: t = e, allowRelativePaths: n = !1 } = {}) {
			d(this, u, !0), this._rules = [], this._ignoreCase = t, this._allowRelativePaths = n, this._initCache();
		}
		_initCache() {
			this._ignoreCache = Object.create(null), this._testCache = Object.create(null);
		}
		_addPattern(e) {
			if (e && e[u]) {
				this._rules = this._rules.concat(e._rules), this._added = !0;
				return;
			}
			if (b(e)) {
				let t = C(e, this._ignoreCase);
				this._added = !0, this._rules.push(t);
			}
		}
		add(e) {
			return this._added = !1, n(y(e) ? x(e) : e).forEach(this._addPattern, this), this._added && this._initCache(), this;
		}
		addPattern(e) {
			return this.add(e);
		}
		_testOne(e, t) {
			let n = !1, r = !1;
			return this._rules.forEach((i) => {
				let { negative: a } = i;
				r === a && n !== r || a && !n && !r && !t || i.regex.test(e) && (n = !a, r = a);
			}), {
				ignored: n,
				unignored: r
			};
		}
		_test(e, t, n, r) {
			let i = e && T.convert(e);
			return T(i, e, this._allowRelativePaths ? p : w), this._t(i, t, n, r);
		}
		_t(e, t, n, r) {
			if (e in t) return t[e];
			if (r ||= e.split("/"), r.pop(), !r.length) return t[e] = this._testOne(e, n);
			let i = this._t(r.join("/") + "/", t, n, r);
			return t[e] = i.ignored ? i : this._testOne(e, n);
		}
		ignores(e) {
			return this._test(e, this._ignoreCache, !1).ignored;
		}
		createFilter() {
			return (e) => !this.ignores(e);
		}
		filter(e) {
			return n(e).filter(this.createFilter());
		}
		test(e) {
			return this._test(e, this._testCache, !0);
		}
	}, te = (e) => new ee(e);
	/* istanbul ignore if */
	if (te.isPathValid = (e) => T(e && T.convert(e), e, p), te.default = te, t.exports = te, typeof process < "u" && (process.env && process.env.IGNORE_TEST_WIN32 || process.platform === "win32")) {
		T.convert = (e) => /^\\\\\?\\/.test(e) || /["<>|\u0000-\u001F]+/u.test(e) ? e : e.replace(/\\/g, "/");
		let e = /^[a-z]:\//i;
		T.isNotRelative = (t) => e.test(t) || E(t);
	}
})), X_ = /* @__PURE__ */ o(((e, t) => {
	function n(e) {
		return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function r(e, t, r) {
		return t = t instanceof RegExp ? t : new RegExp(n(t), "g"), e.replace(t, r);
	}
	t.exports = { clean: function(e) {
		if (typeof e != "string") throw Error("Expected a string, received: " + e);
		return e = r(e, "./", "/"), e = r(e, "..", "."), e = r(e, " ", "-"), e = r(e, /^[~^:?*\\\-]/g, ""), e = r(e, /[~^:?*\\]/g, "-"), e = r(e, /[~^:?*\\\-]$/g, ""), e = r(e, "@{", "-"), e = r(e, /\.$/g, ""), e = r(e, /\/$/g, ""), e = r(e, /\.lock$/g, ""), e;
	} };
})), Z_ = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e, t) {
		var n = e, r = t, i = n.length, a = r.length, o = !1, s = null, c = i + 1, l = [], u = [], d = [], f = "", p = -1, m = 0, h = 1, g, _, v = function() {
			i >= a && (g = n, _ = i, n = r, r = g, i = a, a = _, o = !0, c = i + 1);
		}, y = function(e, t, n) {
			return {
				x: e,
				y: t,
				k: n
			};
		}, b = function(e, t) {
			return {
				elem: e,
				t
			};
		}, x = function(e, t, o) {
			var s = t > o ? l[e - 1 + c] : l[e + 1 + c], d, f = Math.max(t, o);
			for (d = f - e; d < i && f < a && n[d] === r[f];) ++d, ++f;
			return l[e + c] = u.length, u[u.length] = new y(d, f, s), f;
		}, S = function(e) {
			var t = i = 1, i, a = s = 0, s, c;
			for (c = e.length - 1; c >= 0; --c) for (; a < e[c].x || s < e[c].y;) e[c].y - e[c].x > s - a ? (o ? d[d.length] = new b(r[s], p) : d[d.length] = new b(r[s], h), ++i, ++s) : e[c].y - e[c].x < s - a ? (o ? d[d.length] = new b(n[a], h) : d[d.length] = new b(n[a], p), ++t, ++a) : (d[d.length] = new b(n[a], m), f += n[a], ++t, ++i, ++a, ++s);
		};
		return v(), {
			SES_DELETE: -1,
			SES_COMMON: 0,
			SES_ADD: 1,
			editdistance: function() {
				return s;
			},
			getlcs: function() {
				return f;
			},
			getses: function() {
				return d;
			},
			compose: function() {
				var e = a - i, t = i + a + 3, n = {}, r, o, d, f, p;
				for (f = 0; f < t; ++f) n[f] = -1, l[f] = -1;
				r = -1;
				do {
					for (++r, p = -r; p <= e - 1; ++p) n[p + c] = x(p, n[p - 1 + c] + 1, n[p + 1 + c]);
					for (p = e + r; p >= e + 1; --p) n[p + c] = x(p, n[p - 1 + c] + 1, n[p + 1 + c]);
					n[e + c] = x(e, n[e - 1 + c] + 1, n[e + 1 + c]);
				} while (n[e + c] !== a);
				for (s = e + 2 * r, o = l[e + c], d = []; o !== -1;) d[d.length] = new y(u[o].x, u[o].y, null), o = u[o].k;
				S(d);
			}
		};
	};
})), Q_ = /* @__PURE__ */ o(((e, t) => {
	var n = Z_();
	function r(e, t) {
		var r = new n(e, t);
		r.compose();
		for (var i = r.getses(), a, o, s = e.length - 1, c = t.length - 1, l = i.length - 1; l >= 0; --l) i[l].t === r.SES_COMMON ? (o ? (o.chain = {
			file1index: s,
			file2index: c,
			chain: null
		}, o = o.chain) : (a = {
			file1index: s,
			file2index: c,
			chain: null
		}, o = a), s--, c--) : i[l].t === r.SES_DELETE ? s-- : i[l].t === r.SES_ADD && c--;
		var u = {
			file1index: -1,
			file2index: -1,
			chain: null
		};
		return o ? (o.chain = u, a) : u;
	}
	function i(e, t) {
		for (var n = [], i = e.length, a = t.length, o = r(e, t); o !== null; o = o.chain) {
			var s = i - o.file1index - 1, c = a - o.file2index - 1;
			i = o.file1index, a = o.file2index, (s || c) && n.push({
				file1: [i + 1, s],
				file2: [a + 1, c]
			});
		}
		return n.reverse(), n;
	}
	function a(e, t, n) {
		var r, a = i(t, e), o = i(t, n), s = [];
		function c(e, t) {
			s.push([
				e.file1[0],
				t,
				e.file1[1],
				e.file2[0],
				e.file2[1]
			]);
		}
		for (r = 0; r < a.length; r++) c(a[r], 0);
		for (r = 0; r < o.length; r++) c(o[r], 2);
		s.sort(function(e, t) {
			return e[0] - t[0];
		});
		var l = [], u = 0;
		function d(e) {
			e > u && (l.push([
				1,
				u,
				e - u
			]), u = e);
		}
		for (var f = 0; f < s.length; f++) {
			for (var p = f, m = s[f], h = m[0], g = h + m[2]; f < s.length - 1;) {
				var _ = s[f + 1], v = _[0];
				if (v > g) break;
				g = Math.max(g, v + _[2]), f++;
			}
			if (d(h), p == f) m[4] > 0 && l.push([
				m[1],
				m[3],
				m[4]
			]);
			else {
				var y = {
					0: [
						e.length,
						-1,
						t.length,
						-1
					],
					2: [
						n.length,
						-1,
						t.length,
						-1
					]
				};
				for (r = p; r <= f; r++) {
					m = s[r];
					var b = y[m[1]], x = m[0], S = x + m[2], C = m[3], w = C + m[4];
					b[0] = Math.min(C, b[0]), b[1] = Math.max(w, b[1]), b[2] = Math.min(x, b[2]), b[3] = Math.max(S, b[3]);
				}
				var T = y[0][0] + (h - y[0][2]), E = y[0][1] + (g - y[0][3]), ee = y[2][0] + (h - y[2][2]), te = y[2][1] + (g - y[2][3]);
				l.push([
					-1,
					T,
					E - T,
					h,
					g - h,
					ee,
					te - ee
				]);
			}
			u = g;
		}
		return d(t.length), l;
	}
	function o(e, t, n) {
		var r = [], i = [
			e,
			t,
			n
		], o = a(e, t, n), s = [];
		function c() {
			s.length && r.push({ ok: s }), s = [];
		}
		function l(e) {
			for (var t = 0; t < e.length; t++) s.push(e[t]);
		}
		function u(t) {
			if (t[2] != t[6]) return !0;
			for (var r = t[1], i = t[5], a = 0; a < t[2]; a++) if (e[a + r] != n[a + i]) return !0;
			return !1;
		}
		for (var d = 0; d < o.length; d++) {
			var f = o[d], p = f[0];
			p == -1 ? u(f) ? (c(), r.push({ conflict: {
				a: e.slice(f[1], f[1] + f[2]),
				aIndex: f[1],
				o: t.slice(f[3], f[3] + f[4]),
				oIndex: f[3],
				b: n.slice(f[5], f[5] + f[6]),
				bIndex: f[5]
			} })) : l(i[0].slice(f[1], f[1] + f[2])) : l(i[p].slice(f[1], f[1] + f[2]));
		}
		return c(), r;
	}
	t.exports = o;
})), $_ = /* @__PURE__ */ l(Ag(), 1), ev = /* @__PURE__ */ l(A_(), 1), tv = /* @__PURE__ */ l(j_(), 1), nv = /* @__PURE__ */ l(q_(), 1), rv = /* @__PURE__ */ l(J_(), 1), iv = /* @__PURE__ */ l(Y_(), 1), av = /* @__PURE__ */ l(X_(), 1), ov = /* @__PURE__ */ l(Q_(), 1), sv = class e extends Error {
	constructor(e) {
		super(e), this.caller = "";
	}
	toJSON() {
		return {
			code: this.code,
			data: this.data,
			caller: this.caller,
			message: this.message,
			stack: this.stack
		};
	}
	fromJSON(t) {
		let n = new e(t.message);
		return n.code = t.code, n.data = t.data, n.caller = t.caller, n.stack = t.stack, n;
	}
	get isIsomorphicGitError() {
		return !0;
	}
}, cv = class e extends sv {
	constructor(t) {
		super(`Modifying the index is not possible because you have unmerged files: ${t.toString}. Fix them up in the work tree, and then use 'git add/rm as appropriate to mark resolution and make a commit.`), this.code = this.name = e.code, this.data = { filepaths: t };
	}
};
cv.code = "UnmergedPathsError";
var lv = class e extends sv {
	constructor(t) {
		super(`An internal error caused this command to fail.\n\nIf you're using an application that depends on isomorphic-git, please report this error to that application's developers.\n\nIf you're a developer and you believe this is a bug in isomorphic-git, please file an issue at https://github.com/isomorphic-git/isomorphic-git/issues with a minimal reproduction, version and environment details, and this error message: ${t}`), this.code = this.name = e.code, this.data = { message: t };
	}
};
lv.code = "InternalError";
var uv = class e extends sv {
	constructor(t) {
		super(`The filepath "${t}" contains unsafe character sequences`), this.code = this.name = e.code, this.data = { filepath: t };
	}
};
uv.code = "UnsafeFilepathError";
var dv = class {
	constructor(e) {
		this.buffer = e, this._start = 0;
	}
	eof() {
		return this._start >= this.buffer.length;
	}
	tell() {
		return this._start;
	}
	seek(e) {
		this._start = e;
	}
	slice(e) {
		let t = this.buffer.slice(this._start, this._start + e);
		return this._start += e, t;
	}
	toString(e, t) {
		let n = this.buffer.toString(e, this._start, this._start + t);
		return this._start += t, n;
	}
	write(e, t, n) {
		let r = this.buffer.write(e, this._start, t, n);
		return this._start += t, r;
	}
	copy(e, t, n) {
		let r = e.copy(this.buffer, this._start, t, n);
		return this._start += r, r;
	}
	readUInt8() {
		let e = this.buffer.readUInt8(this._start);
		return this._start += 1, e;
	}
	writeUInt8(e) {
		let t = this.buffer.writeUInt8(e, this._start);
		return this._start += 1, t;
	}
	readUInt16BE() {
		let e = this.buffer.readUInt16BE(this._start);
		return this._start += 2, e;
	}
	writeUInt16BE(e) {
		let t = this.buffer.writeUInt16BE(e, this._start);
		return this._start += 2, t;
	}
	readUInt32BE() {
		let e = this.buffer.readUInt32BE(this._start);
		return this._start += 4, e;
	}
	writeUInt32BE(e) {
		let t = this.buffer.writeUInt32BE(e, this._start);
		return this._start += 4, t;
	}
};
function fv(e, t) {
	return -(e < t) || +(e > t);
}
function pv(e, t) {
	return fv(e.path, t.path);
}
function mv(e) {
	let t = e > 0 ? e >> 12 : 0;
	t !== 4 && t !== 8 && t !== 10 && t !== 14 && (t = 8);
	let n = e & 511;
	return n = n & 73 ? 493 : 420, t !== 8 && (n = 0), (t << 12) + n;
}
var hv = 2 ** 32;
function gv(e, t, n, r) {
	if (e !== void 0 && t !== void 0) return [e, t];
	n === void 0 && (n = r.valueOf());
	let i = Math.floor(n / 1e3);
	return [i, (n - i * 1e3) * 1e6];
}
function _v(e) {
	let [t, n] = gv(e.ctimeSeconds, e.ctimeNanoseconds, e.ctimeMs, e.ctime), [r, i] = gv(e.mtimeSeconds, e.mtimeNanoseconds, e.mtimeMs, e.mtime);
	return {
		ctimeSeconds: t % hv,
		ctimeNanoseconds: n % hv,
		mtimeSeconds: r % hv,
		mtimeNanoseconds: i % hv,
		dev: e.dev % hv,
		ino: e.ino % hv,
		mode: mv(e.mode % hv),
		uid: e.uid % hv,
		gid: e.gid % hv,
		size: e.size > -1 ? e.size % hv : 0
	};
}
function vv(e) {
	let t = "";
	for (let n of new Uint8Array(e)) n < 16 && (t += "0"), t += n.toString(16);
	return t;
}
var yv = null;
async function bv(e) {
	return yv === null && (yv = await Cv()), yv ? Sv(e) : xv(e);
}
function xv(e) {
	return new ev.default().update(e).digest("hex");
}
async function Sv(e) {
	return vv(await crypto.subtle.digest("SHA-1", e));
}
async function Cv() {
	try {
		return await Sv(new Uint8Array([])) === "da39a3ee5e6b4b0d3255bfef95601890afd80709";
	} catch {}
	return !1;
}
function wv(e) {
	return {
		assumeValid: !!(e & 32768),
		extended: !!(e & 16384),
		stage: (e & 12288) >> 12,
		nameLength: e & 4095
	};
}
function Tv(e) {
	let t = e.flags;
	return t.extended = !1, t.nameLength = Math.min(Buffer.from(e.path).length, 4095), (t.assumeValid ? 32768 : 0) + (t.extended ? 16384 : 0) + ((t.stage & 3) << 12) + (t.nameLength & 4095);
}
var Ev = class e {
	constructor(e, t) {
		this._dirty = !1, this._unmergedPaths = t || /* @__PURE__ */ new Set(), this._entries = e || /* @__PURE__ */ new Map();
	}
	_addEntry(e) {
		if (e.flags.stage === 0) e.stages = [e], this._entries.set(e.path, e), this._unmergedPaths.delete(e.path);
		else {
			let t = this._entries.get(e.path);
			t ||= (this._entries.set(e.path, e), e), t.stages[e.flags.stage] = e, this._unmergedPaths.add(e.path);
		}
	}
	static async from(t) {
		if (Buffer.isBuffer(t)) return e.fromBuffer(t);
		if (t === null) return new e(null);
		throw new lv("invalid type passed to GitIndex.from");
	}
	static async fromBuffer(t) {
		if (t.length === 0) throw new lv("Index file is empty (.git/index)");
		let n = new e(), r = new dv(t), i = r.toString("utf8", 4);
		if (i !== "DIRC") throw new lv(`Invalid dircache magic file number: ${i}`);
		let a = await bv(t.slice(0, -20)), o = t.slice(-20).toString("hex");
		if (o !== a) throw new lv(`Invalid checksum in GitIndex buffer: expected ${o} but saw ${a}`);
		let s = r.readUInt32BE();
		if (s !== 2) throw new lv(`Unsupported dircache version: ${s}`);
		let c = r.readUInt32BE(), l = 0;
		for (; !r.eof() && l < c;) {
			let e = {};
			e.ctimeSeconds = r.readUInt32BE(), e.ctimeNanoseconds = r.readUInt32BE(), e.mtimeSeconds = r.readUInt32BE(), e.mtimeNanoseconds = r.readUInt32BE(), e.dev = r.readUInt32BE(), e.ino = r.readUInt32BE(), e.mode = r.readUInt32BE(), e.uid = r.readUInt32BE(), e.gid = r.readUInt32BE(), e.size = r.readUInt32BE(), e.oid = r.slice(20).toString("hex"), e.flags = wv(r.readUInt16BE());
			let i = t.indexOf(0, r.tell() + 1) - r.tell();
			if (i < 1) throw new lv(`Got a path length of: ${i}`);
			if (e.path = r.toString("utf8", i), e.path.includes("..\\") || e.path.includes("../")) throw new uv(e.path);
			let a = 8 - (r.tell() - 12) % 8;
			for (a === 0 && (a = 8); a--;) {
				let t = r.readUInt8();
				if (t !== 0) throw new lv(`Expected 1-8 null characters but got '${t}' after ${e.path}`);
				if (r.eof()) throw new lv("Unexpected end of file");
			}
			e.stages = [], n._addEntry(e), l++;
		}
		return n;
	}
	get unmergedPaths() {
		return [...this._unmergedPaths];
	}
	get entries() {
		return [...this._entries.values()].sort(pv);
	}
	get entriesMap() {
		return this._entries;
	}
	get entriesFlat() {
		return [...this.entries].flatMap((e) => e.stages.length > 1 ? e.stages.filter((e) => e) : e);
	}
	*[Symbol.iterator]() {
		for (let e of this.entries) yield e;
	}
	insert({ filepath: e, stats: t, oid: n, stage: r = 0 }) {
		t ||= {
			ctimeSeconds: 0,
			ctimeNanoseconds: 0,
			mtimeSeconds: 0,
			mtimeNanoseconds: 0,
			dev: 0,
			ino: 0,
			mode: 0,
			uid: 0,
			gid: 0,
			size: 0
		}, t = _v(t);
		let i = Buffer.from(e), a = {
			ctimeSeconds: t.ctimeSeconds,
			ctimeNanoseconds: t.ctimeNanoseconds,
			mtimeSeconds: t.mtimeSeconds,
			mtimeNanoseconds: t.mtimeNanoseconds,
			dev: t.dev,
			ino: t.ino,
			mode: t.mode || 33188,
			uid: t.uid,
			gid: t.gid,
			size: t.size,
			path: e,
			oid: n,
			flags: {
				assumeValid: !1,
				extended: !1,
				stage: r,
				nameLength: i.length < 4095 ? i.length : 4095
			},
			stages: []
		};
		this._addEntry(a), this._dirty = !0;
	}
	delete({ filepath: e }) {
		if (this._entries.has(e)) this._entries.delete(e);
		else for (let t of this._entries.keys()) t.startsWith(e + "/") && this._entries.delete(t);
		this._unmergedPaths.has(e) && this._unmergedPaths.delete(e), this._dirty = !0;
	}
	clear() {
		this._entries.clear(), this._dirty = !0;
	}
	has({ filepath: e }) {
		return this._entries.has(e);
	}
	render() {
		return this.entries.map((e) => `${e.mode.toString(8)} ${e.oid}    ${e.path}`).join("\n");
	}
	static async _entryToBuffer(e) {
		let t = Buffer.from(e.path), n = Math.ceil((62 + t.length + 1) / 8) * 8, r = Buffer.alloc(n), i = new dv(r), a = _v(e);
		return i.writeUInt32BE(a.ctimeSeconds), i.writeUInt32BE(a.ctimeNanoseconds), i.writeUInt32BE(a.mtimeSeconds), i.writeUInt32BE(a.mtimeNanoseconds), i.writeUInt32BE(a.dev), i.writeUInt32BE(a.ino), i.writeUInt32BE(a.mode), i.writeUInt32BE(a.uid), i.writeUInt32BE(a.gid), i.writeUInt32BE(a.size), i.write(e.oid, 20, "hex"), i.writeUInt16BE(Tv(e)), i.write(e.path, t.length, "utf8"), r;
	}
	async toObject() {
		let t = Buffer.alloc(12), n = new dv(t);
		n.write("DIRC", 4, "utf8"), n.writeUInt32BE(2), n.writeUInt32BE(this.entriesFlat.length);
		let r = [];
		for (let t of this.entries) if (r.push(e._entryToBuffer(t)), t.stages.length > 1) for (let n of t.stages) n && n !== t && r.push(e._entryToBuffer(n));
		r = await Promise.all(r);
		let i = Buffer.concat(r), a = Buffer.concat([t, i]), o = await bv(a);
		return Buffer.concat([a, Buffer.from(o, "hex")]);
	}
};
function Dv(e, t, n = !0, r = !0) {
	let i = _v(e), a = _v(t);
	return n && i.mode !== a.mode || i.mtimeSeconds !== a.mtimeSeconds || i.ctimeSeconds !== a.ctimeSeconds || i.uid !== a.uid || i.gid !== a.gid || r && i.ino !== a.ino || i.size !== a.size;
}
var Ov = null, kv = Symbol("IndexCache");
function Av() {
	return {
		map: /* @__PURE__ */ new Map(),
		stats: /* @__PURE__ */ new Map()
	};
}
async function jv(e, t, n) {
	let [r, i] = await Promise.all([e.lstat(t), e.read(t)]), a = await Ev.from(i);
	n.map.set(t, a), n.stats.set(t, r);
}
async function Mv(e, t, n) {
	let r = n.stats.get(t);
	if (r === void 0) return !0;
	if (r === null) return !1;
	let i = await e.lstat(t);
	return i !== null && Dv(r, i);
}
var Nv = class {
	static async acquire({ fs: e, gitdir: t, cache: n, allowUnmerged: r = !0 }, i) {
		n[kv] || (n[kv] = Av());
		let a = `${t}/index`;
		Ov === null && (Ov = new $_.default({ maxPending: Infinity }));
		let o, s = [];
		return await Ov.acquire(a, async () => {
			let t = n[kv];
			await Mv(e, a, t) && await jv(e, a, t);
			let c = t.map.get(a);
			if (s = c.unmergedPaths, s.length && !r) throw new cv(s);
			if (o = await i(c), c._dirty) {
				let n = await c.toObject();
				await e.write(a, n), t.stats.set(a, await e.lstat(a)), c._dirty = !1;
			}
		}), o;
	}
};
function Pv(e) {
	let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
	return t > -1 && (e = e.slice(t + 1)), e;
}
function Fv(e) {
	let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
	return t === -1 ? "." : t === 0 ? "/" : e.slice(0, t);
}
function Iv(e) {
	let t = /* @__PURE__ */ new Map(), n = function(e) {
		if (!t.has(e)) {
			let r = {
				type: "tree",
				fullpath: e,
				basename: Pv(e),
				metadata: {},
				children: []
			};
			t.set(e, r), r.parent = n(Fv(e)), r.parent && r.parent !== r && r.parent.children.push(r);
		}
		return t.get(e);
	}, r = function(e, r) {
		if (!t.has(e)) {
			let i = {
				type: "blob",
				fullpath: e,
				basename: Pv(e),
				metadata: r,
				parent: n(Fv(e)),
				children: []
			};
			i.parent && i.parent.children.push(i), t.set(e, i);
		}
		return t.get(e);
	};
	n(".");
	for (let t of e) r(t.path, t);
	return t;
}
function Lv(e) {
	switch (e) {
		case 16384: return "tree";
		case 33188: return "blob";
		case 33261: return "blob";
		case 40960: return "blob";
		case 57344: return "commit";
	}
	throw new lv(`Unexpected GitTree entry mode: ${e.toString(8)}`);
}
var Rv = class {
	constructor({ fs: e, gitdir: t, cache: n }) {
		this.treePromise = Nv.acquire({
			fs: e,
			gitdir: t,
			cache: n
		}, async function(e) {
			return Iv(e.entries);
		});
		let r = this;
		this.ConstructEntry = class {
			constructor(e) {
				this._fullpath = e, this._type = !1, this._mode = !1, this._stat = !1, this._oid = !1;
			}
			async type() {
				return r.type(this);
			}
			async mode() {
				return r.mode(this);
			}
			async stat() {
				return r.stat(this);
			}
			async content() {
				return r.content(this);
			}
			async oid() {
				return r.oid(this);
			}
		};
	}
	async readdir(e) {
		let t = e._fullpath, n = (await this.treePromise).get(t);
		if (!n || n.type === "blob") return null;
		if (n.type !== "tree") throw Error(`ENOTDIR: not a directory, scandir '${t}'`);
		let r = n.children.map((e) => e.fullpath);
		return r.sort(fv), r;
	}
	async type(e) {
		return e._type === !1 && await e.stat(), e._type;
	}
	async mode(e) {
		return e._mode === !1 && await e.stat(), e._mode;
	}
	async stat(e) {
		if (e._stat === !1) {
			let t = (await this.treePromise).get(e._fullpath);
			if (!t) throw Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);
			let n = t.type === "tree" ? {} : _v(t.metadata);
			e._type = t.type === "tree" ? "tree" : Lv(n.mode), e._mode = n.mode, t.type === "tree" ? e._stat = void 0 : e._stat = n;
		}
		return e._stat;
	}
	async content(e) {}
	async oid(e) {
		return e._oid === !1 && (e._oid = (await this.treePromise).get(e._fullpath).metadata.oid), e._oid;
	}
}, zv = Symbol("GitWalkSymbol");
function Bv() {
	let e = Object.create(null);
	return Object.defineProperty(e, zv, { value: function({ fs: e, gitdir: t, cache: n }) {
		return new Rv({
			fs: e,
			gitdir: t,
			cache: n
		});
	} }), Object.freeze(e), e;
}
var Vv = class e extends sv {
	constructor(t) {
		super(`Could not find ${t}.`), this.code = this.name = e.code, this.data = { what: t };
	}
};
Vv.code = "NotFoundError";
var Hv = class e extends sv {
	constructor(t, n, r, i) {
		super(`Object ${t} ${i ? `at ${i}` : ""}was anticipated to be a ${r} but it is a ${n}.`), this.code = this.name = e.code, this.data = {
			oid: t,
			actual: n,
			expected: r,
			filepath: i
		};
	}
};
Hv.code = "ObjectTypeError";
var Uv = class e extends sv {
	constructor(t) {
		super(`Expected a 40-char hex object id but saw "${t}".`), this.code = this.name = e.code, this.data = { value: t };
	}
};
Uv.code = "InvalidOidError";
var Wv = class e extends sv {
	constructor(t) {
		super(`Could not find a fetch refspec for remote "${t}". Make sure the config file has an entry like the following:
[remote "${t}"]
\tfetch = +refs/heads/*:refs/remotes/origin/*
`), this.code = this.name = e.code, this.data = { remote: t };
	}
};
Wv.code = "NoRefspecError";
var Gv = class e {
	constructor(e) {
		if (this.refs = /* @__PURE__ */ new Map(), this.parsedConfig = [], e) {
			let t = null;
			this.parsedConfig = e.trim().split("\n").map((e) => {
				if (/^\s*#/.test(e)) return {
					line: e,
					comment: !0
				};
				let n = e.indexOf(" ");
				if (e.startsWith("^")) {
					let n = e.slice(1);
					return this.refs.set(t + "^{}", n), {
						line: e,
						ref: t,
						peeled: n
					};
				} else {
					let r = e.slice(0, n);
					return t = e.slice(n + 1), this.refs.set(t, r), {
						line: e,
						ref: t,
						oid: r
					};
				}
			});
		}
		return this;
	}
	static from(t) {
		return new e(t);
	}
	delete(e) {
		this.parsedConfig = this.parsedConfig.filter((t) => t.ref !== e), this.refs.delete(e);
	}
	toString() {
		return this.parsedConfig.map(({ line: e }) => e).join("\n") + "\n";
	}
}, Kv = class e {
	constructor({ remotePath: e, localPath: t, force: n, matchPrefix: r }) {
		Object.assign(this, {
			remotePath: e,
			localPath: t,
			force: n,
			matchPrefix: r
		});
	}
	static from(t) {
		let [n, r, i, a, o] = t.match(/^(\+?)(.*?)(\*?):(.*?)(\*?)$/).slice(1), s = n === "+", c = i === "*";
		if (c !== (o === "*")) throw new lv("Invalid refspec");
		return new e({
			remotePath: r,
			localPath: a,
			force: s,
			matchPrefix: c
		});
	}
	translate(e) {
		if (this.matchPrefix) {
			if (e.startsWith(this.remotePath)) return this.localPath + e.replace(this.remotePath, "");
		} else if (e === this.remotePath) return this.localPath;
		return null;
	}
	reverseTranslate(e) {
		if (this.matchPrefix) {
			if (e.startsWith(this.localPath)) return this.remotePath + e.replace(this.localPath, "");
		} else if (e === this.localPath) return this.remotePath;
		return null;
	}
}, qv = class e {
	constructor(e = []) {
		this.rules = e;
	}
	static from(t) {
		let n = [];
		for (let e of t) n.push(Kv.from(e));
		return new e(n);
	}
	add(e) {
		let t = Kv.from(e);
		this.rules.push(t);
	}
	translate(e) {
		let t = [];
		for (let n of this.rules) for (let r of e) {
			let e = n.translate(r);
			e && t.push([r, e]);
		}
		return t;
	}
	translateOne(e) {
		let t = null;
		for (let n of this.rules) {
			let r = n.translate(e);
			r && (t = r);
		}
		return t;
	}
	localNamespaces() {
		return this.rules.filter((e) => e.matchPrefix).map((e) => e.localPath.replace(/\/$/, ""));
	}
};
function Jv(e, t) {
	let n = e.replace(/\^\{\}$/, ""), r = t.replace(/\^\{\}$/, ""), i = -(n < r) || +(n > r);
	return i === 0 ? e.endsWith("^{}") ? 1 : -1 : i;
}
function Yv(e, t) {
	let n = "", r = 0, i = -1, a = 0, o = "\0";
	for (let s = 0; s <= e.length; ++s) {
		if (s < e.length) o = e[s];
		else if (o === "/") break;
		else o = "/";
		if (o === "/") {
			if (!(i === s - 1 || a === 1)) if (a === 2) {
				if (n.length < 2 || r !== 2 || n.at(-1) !== "." || n.at(-2) !== ".") {
					if (n.length > 2) {
						let e = n.lastIndexOf("/");
						e === -1 ? (n = "", r = 0) : (n = n.slice(0, e), r = n.length - 1 - n.lastIndexOf("/")), i = s, a = 0;
						continue;
					} else if (n.length !== 0) {
						n = "", r = 0, i = s, a = 0;
						continue;
					}
				}
				t && (n += n.length > 0 ? "/.." : "..", r = 2);
			} else n.length > 0 ? n += "/" + e.slice(i + 1, s) : n = e.slice(i + 1, s), r = s - i - 1;
			i = s, a = 0;
		} else o === "." && a !== -1 ? ++a : a = -1;
	}
	return n;
}
function Xv(e) {
	return e.length >= 2 && /^[a-zA-Z]:/.test(e) ? e.slice(0, 2) : null;
}
function Zv(e) {
	if (!e.length) return ".";
	e = e.replace(/\\/g, "/");
	let t = Xv(e), n = e[0] === "/" || t !== null && e[2] === "/", r = e.at(-1) === "/", i = Yv(t ? e.slice(2) : e, !n);
	if (!i.length) {
		let e = t ? n ? t + "/" : t : n ? "/" : ".";
		return r && !n ? e + "/" : e;
	}
	return r && (i += "/"), t ? n ? `${t}/${i}` : `${t}${i}` : n ? `/${i}` : i;
}
function Z(...e) {
	if (e.length === 0) return ".";
	let t;
	for (let n = 0; n < e.length; ++n) {
		let r = e[n].replace(/\\/g, "/");
		r.length !== 0 && (/^[a-zA-Z]:\//.test(r) || t === void 0 ? t = r : t += "/" + r);
	}
	return t === void 0 ? "." : Zv(t);
}
var Qv = (e) => {
	if (typeof e == "number") return e;
	e = e.toLowerCase();
	let t = parseInt(e);
	return e.endsWith("k") && (t *= 1024), e.endsWith("m") && (t *= 1024 * 1024), e.endsWith("g") && (t *= 1024 * 1024 * 1024), t;
}, $v = (e) => {
	if (typeof e == "boolean") return e;
	if (e = e.trim().toLowerCase(), e === "true" || e === "yes" || e === "on") return !0;
	if (e === "false" || e === "no" || e === "off") return !1;
	throw Error(`Expected 'true', 'false', 'yes', 'no', 'on', or 'off', but got ${e}`);
}, ey = { core: {
	filemode: $v,
	bare: $v,
	logallrefupdates: $v,
	symlinks: $v,
	ignorecase: $v,
	bigFileThreshold: Qv
} }, ty = /^\[([A-Za-z0-9-.]+)(?: "(.*)")?\]$/, ny = /^[A-Za-z0-9-.]+$/, ry = /^([A-Za-z][A-Za-z-]*)(?: *= *(.*))?$/, iy = /^[A-Za-z][A-Za-z-]*$/, ay = /^(.*?)( *[#;].*)$/, oy = (e) => {
	let t = ty.exec(e);
	if (t != null) {
		let [e, n] = t.slice(1);
		return [e, n];
	}
	return null;
}, sy = (e) => {
	let t = ry.exec(e);
	if (t != null) {
		let [e, n = "true"] = t.slice(1);
		return [e, uy(cy(n))];
	}
	return null;
}, cy = (e) => {
	let t = ay.exec(e);
	if (t == null) return e;
	let [n, r] = t.slice(1);
	return ly(n) && ly(r) ? `${n}${r}` : n;
}, ly = (e) => (e.match(/(?:^|[^\\])"/g) || []).length % 2 != 0, uy = (e) => e.split("").reduce((e, t, n, r) => {
	let i = t === "\"" && r[n - 1] !== "\\", a = t === "\\" && r[n + 1] === "\"";
	return i || a ? e : e + t;
}, ""), dy = (e) => e == null ? null : e.toLowerCase(), fy = (e, t, n) => [
	dy(e),
	t,
	dy(n)
].filter((e) => e != null).join("."), py = (e) => {
	let t = e.split("."), n = t.shift(), r = t.pop(), i = t.length ? t.join(".") : void 0;
	return {
		section: n,
		subsection: i,
		name: r,
		path: fy(n, i, r),
		sectionPath: fy(n, i, null),
		isSection: !!n
	};
}, my = (e, t) => e.reduce((e, n, r) => t(n) ? r : e, -1), hy = class e {
	constructor(e) {
		let t = null, n = null;
		this.parsedConfig = e ? e.split("\n").map((e) => {
			let r = null, i = null, a = e.trim(), o = oy(a), s = o != null;
			if (s) [t, n] = o;
			else {
				let e = sy(a);
				e != null && ([r, i] = e);
			}
			let c = fy(t, n, r);
			return {
				line: e,
				isSection: s,
				section: t,
				subsection: n,
				name: r,
				value: i,
				path: c
			};
		}) : [];
	}
	static from(t) {
		return new e(t);
	}
	async get(e, t = !1) {
		let n = py(e).path, r = this.parsedConfig.filter((e) => e.path === n).map(({ section: e, name: t, value: n }) => {
			let r = ey[e] && ey[e][t];
			return r ? r(n) : n;
		});
		return t ? r : r.pop();
	}
	async getall(e) {
		return this.get(e, !0);
	}
	async getSubsections(e) {
		return this.parsedConfig.filter((t) => t.isSection && t.section === e).map((e) => e.subsection);
	}
	async deleteSection(e, t) {
		this.parsedConfig = this.parsedConfig.filter((n) => !(n.section === e && n.subsection === t));
	}
	async append(e, t) {
		return this.set(e, t, !0);
	}
	async set(e, t, n = !1) {
		let { section: r, subsection: i, name: a, path: o, sectionPath: s, isSection: c } = py(e), l = my(this.parsedConfig, (e) => e.path === o);
		if (t == null) l !== -1 && this.parsedConfig.splice(l, 1);
		else if (l !== -1) {
			let e = this.parsedConfig[l], r = Object.assign({}, e, {
				name: a,
				value: t,
				modified: !0
			});
			n ? this.parsedConfig.splice(l + 1, 0, r) : this.parsedConfig[l] = r;
		} else {
			let e = this.parsedConfig.findIndex((e) => e.path === s), n = {
				section: r,
				subsection: i,
				name: a,
				value: t,
				modified: !0,
				path: o
			};
			if (ny.test(r) && iy.test(a)) if (e >= 0) this.parsedConfig.splice(e + 1, 0, n);
			else {
				let e = {
					isSection: c,
					section: r,
					subsection: i,
					modified: !0,
					path: s
				};
				this.parsedConfig.push(e, n);
			}
		}
	}
	toString() {
		return this.parsedConfig.map(({ line: e, section: t, subsection: n, name: r, value: i, modified: a = !1 }) => a ? r != null && i != null ? typeof i == "string" && /[#;]/.test(i) ? `\t${r} = "${i}"` : `\t${r} = ${i}` : n == null ? `[${t}]` : `[${t} "${n}"]` : e).join("\n");
	}
}, gy = class {
	static async get({ fs: e, gitdir: t }) {
		let n = await e.read(`${t}/config`, { encoding: "utf8" });
		return hy.from(n);
	}
	static async save({ fs: e, gitdir: t, config: n }) {
		await e.write(`${t}/config`, n.toString(), { encoding: "utf8" });
	}
}, _y = (e) => [
	`${e}`,
	`refs/${e}`,
	`refs/tags/${e}`,
	`refs/heads/${e}`,
	`refs/remotes/${e}`,
	`refs/remotes/${e}/HEAD`
], vy = [
	"config",
	"description",
	"index",
	"shallow",
	"commondir"
], yy;
async function by(e, t) {
	return yy === void 0 && (yy = new $_.default()), yy.acquire(e, t);
}
var Q = class e {
	static async updateRemoteRefs({ fs: t, gitdir: n, remote: r, refs: i, symrefs: a, tags: o, refspecs: s = void 0, prune: c = !1, pruneTags: l = !1 }) {
		for (let e of i.values()) if (!e.match(/[0-9a-f]{40}/)) throw new Uv(e);
		let u = await gy.get({
			fs: t,
			gitdir: n
		});
		if (!s) {
			if (s = await u.getall(`remote.${r}.fetch`), s.length === 0) throw new Wv(r);
			s.unshift(`+HEAD:refs/remotes/${r}/HEAD`);
		}
		let d = qv.from(s), f = /* @__PURE__ */ new Map();
		if (l) {
			let r = await e.listRefs({
				fs: t,
				gitdir: n,
				filepath: "refs/tags"
			});
			await e.deleteRefs({
				fs: t,
				gitdir: n,
				refs: r.map((e) => `refs/tags/${e}`)
			});
		}
		if (o) {
			for (let r of i.keys()) if (r.startsWith("refs/tags") && !r.endsWith("^{}") && !await e.exists({
				fs: t,
				gitdir: n,
				ref: r
			})) {
				let e = i.get(r);
				f.set(r, e);
			}
		}
		let p = d.translate([...i.keys()]);
		for (let [e, t] of p) {
			let n = i.get(e);
			f.set(t, n);
		}
		let m = d.translate([...a.keys()]);
		for (let [e, t] of m) {
			let n = a.get(e), r = d.translateOne(n);
			r && f.set(t, `ref: ${r}`);
		}
		let h = [];
		if (c) {
			for (let r of d.localNamespaces()) {
				let i = (await e.listRefs({
					fs: t,
					gitdir: n,
					filepath: r
				})).map((e) => `${r}/${e}`);
				for (let e of i) f.has(e) || h.push(e);
			}
			h.length > 0 && await e.deleteRefs({
				fs: t,
				gitdir: n,
				refs: h
			});
		}
		for (let [e, r] of f) await by(e, async () => t.write(Z(n, e), `${r.trim()}\n`, "utf8"));
		return { pruned: h };
	}
	static async writeRef({ fs: e, gitdir: t, ref: n, value: r }) {
		if (!r.match(/[0-9a-f]{40}/)) throw new Uv(r);
		await by(n, async () => e.write(Z(t, n), `${r.trim()}\n`, "utf8"));
	}
	static async writeSymbolicRef({ fs: e, gitdir: t, ref: n, value: r }) {
		await by(n, async () => e.write(Z(t, n), `ref: ${r.trim()}\n`, "utf8"));
	}
	static async deleteRef({ fs: t, gitdir: n, ref: r }) {
		return e.deleteRefs({
			fs: t,
			gitdir: n,
			refs: [r]
		});
	}
	static async deleteRefs({ fs: e, gitdir: t, refs: n }) {
		await Promise.all(n.map((n) => e.rm(Z(t, n))));
		let r = await by("packed-refs", async () => e.read(`${t}/packed-refs`, { encoding: "utf8" })), i = Gv.from(r), a = i.refs.size;
		for (let e of n) i.refs.has(e) && i.delete(e);
		i.refs.size < a && (r = i.toString(), await by("packed-refs", async () => e.write(`${t}/packed-refs`, r, { encoding: "utf8" })));
	}
	static async resolve({ fs: t, gitdir: n, ref: r, depth: i = void 0, visited: a = /* @__PURE__ */ new Set() }) {
		if (i !== void 0 && (i--, i === -1)) return r;
		if (r.startsWith("ref: ")) return r = r.slice(5), e.resolve({
			fs: t,
			gitdir: n,
			ref: r,
			depth: i,
			visited: a
		});
		if (r.length === 40 && /[0-9a-f]{40}/.test(r)) return r;
		let o = await e.packedRefs({
			fs: t,
			gitdir: n
		}), s = _y(r).filter((e) => !vy.includes(e));
		for (let r of s) {
			let s = await by(r, async () => await t.read(`${n}/${r}`, { encoding: "utf8" }) || o.get(r));
			if (s) {
				if (a.has(r)) throw new lv(`Circular reference detected while resolving ref "${r}"`);
				return a.add(r), e.resolve({
					fs: t,
					gitdir: n,
					ref: s.trim(),
					depth: i,
					visited: a
				});
			}
		}
		throw new Vv(r);
	}
	static async exists({ fs: t, gitdir: n, ref: r }) {
		try {
			return await e.expand({
				fs: t,
				gitdir: n,
				ref: r
			}), !0;
		} catch {
			return !1;
		}
	}
	static async expand({ fs: t, gitdir: n, ref: r }) {
		if (r.length === 40 && /[0-9a-f]{40}/.test(r)) return r;
		let i = await e.packedRefs({
			fs: t,
			gitdir: n
		}), a = _y(r);
		for (let e of a) if (await by(e, async () => t.exists(`${n}/${e}`)) || i.has(e)) return e;
		throw new Vv(r);
	}
	static async expandAgainstMap({ ref: e, map: t }) {
		let n = _y(e);
		for (let e of n) if (await t.has(e)) return e;
		throw new Vv(e);
	}
	static resolveAgainstMap({ ref: t, fullref: n = t, depth: r = void 0, map: i }) {
		if (r !== void 0 && (r--, r === -1)) return {
			fullref: n,
			oid: t
		};
		if (t.startsWith("ref: ")) return t = t.slice(5), e.resolveAgainstMap({
			ref: t,
			fullref: n,
			depth: r,
			map: i
		});
		if (t.length === 40 && /[0-9a-f]{40}/.test(t)) return {
			fullref: n,
			oid: t
		};
		let a = _y(t);
		for (let t of a) {
			let n = i.get(t);
			if (n) return e.resolveAgainstMap({
				ref: n.trim(),
				fullref: t,
				depth: r,
				map: i
			});
		}
		throw new Vv(t);
	}
	static async packedRefs({ fs: e, gitdir: t }) {
		let n = await by("packed-refs", async () => e.read(`${t}/packed-refs`, { encoding: "utf8" }));
		return Gv.from(n).refs;
	}
	static async listRefs({ fs: t, gitdir: n, filepath: r }) {
		let i = e.packedRefs({
			fs: t,
			gitdir: n
		}), a = null;
		try {
			a = await t.readdirDeep(`${n}/${r}`), a = a.map((e) => e.replace(`${n}/${r}/`, ""));
		} catch {
			a = [];
		}
		for (let e of (await i).keys()) e.startsWith(r) && (e = e.replace(r + "/", ""), a.includes(e) || a.push(e));
		return a.sort(Jv), a;
	}
	static async listBranches({ fs: t, gitdir: n, remote: r }) {
		return r ? e.listRefs({
			fs: t,
			gitdir: n,
			filepath: `refs/remotes/${r}`
		}) : e.listRefs({
			fs: t,
			gitdir: n,
			filepath: "refs/heads"
		});
	}
	static async listTags({ fs: t, gitdir: n }) {
		return (await e.listRefs({
			fs: t,
			gitdir: n,
			filepath: "refs/tags"
		})).filter((e) => !e.endsWith("^{}"));
	}
};
function xy(e, t) {
	return fv(Sy(e), Sy(t));
}
function Sy(e) {
	return e.mode === "040000" ? e.path + "/" : e.path;
}
function Cy(e) {
	switch (e) {
		case "040000": return "tree";
		case "100644": return "blob";
		case "100755": return "blob";
		case "120000": return "blob";
		case "160000": return "commit";
	}
	throw new lv(`Unexpected GitTree entry mode: ${e}`);
}
function wy(e) {
	let t = [], n = 0;
	for (; n < e.length;) {
		let r = e.indexOf(32, n);
		if (r === -1) throw new lv(`GitTree: Error parsing buffer at byte location ${n}: Could not find the next space character.`);
		let i = e.indexOf(0, n);
		if (i === -1) throw new lv(`GitTree: Error parsing buffer at byte location ${n}: Could not find the next null character.`);
		let a = e.slice(n, r).toString("utf8");
		a === "40000" && (a = "040000");
		let o = Cy(a), s = e.slice(r + 1, i).toString("utf8"), c = s.replace(/[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/g, ""), l = c.split(":")[0].toLowerCase().replace(/[. ]+$/, "");
		if (s.includes("\\") || s.includes("/") || c === "." || c === ".." || l === ".git" || /^\.?git~[1-9]$/.test(l)) throw new uv(s);
		let u = e.slice(i + 1, i + 21).toString("hex");
		n = i + 21, t.push({
			mode: a,
			path: s,
			oid: u,
			type: o
		});
	}
	return t;
}
function Ty(e) {
	if (typeof e == "number" && (e = e.toString(8)), e.match(/^0?4.*/)) return "040000";
	if (e.match(/^1006.*/)) return "100644";
	if (e.match(/^1007.*/)) return "100755";
	if (e.match(/^120.*/)) return "120000";
	if (e.match(/^160.*/)) return "160000";
	throw new lv(`Could not understand file mode: ${e}`);
}
function Ey(e) {
	return !e.oid && e.sha && (e.oid = e.sha), e.mode = Ty(e.mode), e.type ||= Cy(e.mode), e;
}
var Dy = class e {
	constructor(e) {
		if (Buffer.isBuffer(e)) this._entries = wy(e);
		else if (Array.isArray(e)) this._entries = e.map(Ey);
		else throw new lv("invalid type passed to GitTree constructor");
		this._entries.sort(pv);
	}
	static from(t) {
		return new e(t);
	}
	render() {
		return this._entries.map((e) => `${e.mode} ${e.type} ${e.oid}    ${e.path}`).join("\n");
	}
	toObject() {
		let e = [...this._entries];
		return e.sort(xy), Buffer.concat(e.map((e) => {
			let t = Buffer.from(e.mode.replace(/^0/, "")), n = Buffer.from(" "), r = Buffer.from(e.path, "utf8"), i = Buffer.from([0]), a = Buffer.from(e.oid, "hex");
			return Buffer.concat([
				t,
				n,
				r,
				i,
				a
			]);
		}));
	}
	entries() {
		return this._entries;
	}
	*[Symbol.iterator]() {
		for (let e of this._entries) yield e;
	}
}, Oy = class {
	static wrap({ type: e, object: t }) {
		let n = `${e} ${t.length}\x00`, r = n.length, i = r + t.length, a = new Uint8Array(i);
		for (let e = 0; e < r; e++) a[e] = n.charCodeAt(e);
		return a.set(t, r), a;
	}
	static unwrap(e) {
		let t = e.indexOf(32), n = e.indexOf(0), r = e.slice(0, t).toString("utf8"), i = e.slice(t + 1, n).toString("utf8"), a = e.length - (n + 1);
		if (parseInt(i) !== a) throw new lv(`Length mismatch: expected ${i} bytes but got ${a} instead.`);
		return {
			type: r,
			object: Buffer.from(e.slice(n + 1))
		};
	}
};
async function ky({ fs: e, gitdir: t, oid: n }) {
	let r = `objects/${n.slice(0, 2)}/${n.slice(2)}`, i = await e.read(`${t}/${r}`);
	return i ? {
		object: i,
		format: "deflated",
		source: r
	} : null;
}
function Ay(e, t) {
	let n = new dv(e), r = jy(n);
	if (r !== t.byteLength) throw new lv(`applyDelta expected source buffer to be ${r} bytes but the provided buffer was ${t.length} bytes`);
	let i = jy(n), a, o = Ny(n, t);
	if (o.byteLength === i) a = o;
	else {
		let e = [o], r = o.byteLength;
		for (; !n.eof();) {
			let i = Ny(n, t);
			e.push(i), r += i.byteLength;
		}
		if (i !== r) throw new lv(`applyDelta expected target buffer to be ${i} bytes but the resulting buffer was ${r} bytes`);
		a = Buffer.concat(e, i);
	}
	return a;
}
function jy(e) {
	let t = 0, n = 0, r = null;
	do
		r = e.readUInt8(), t |= (r & 127) << n, n += 7;
	while (r & 128);
	return t;
}
function My(e, t, n) {
	let r = 0, i = 0;
	for (; n--;) t & 1 && (r |= e.readUInt8() << i), t >>= 1, i += 8;
	return r;
}
function Ny(e, t) {
	let n = e.readUInt8();
	if (n & 128) {
		let r = My(e, n & 15, 4), i = My(e, (n & 112) >> 4, 3);
		return i === 0 && (i = 65536), t.slice(r, r + i);
	} else return e.slice(n);
}
function Py(e) {
	let t = [e];
	return {
		next() {
			return Promise.resolve({
				done: t.length === 0,
				value: t.pop()
			});
		},
		return() {
			return t = [], {};
		},
		[Symbol.asyncIterator]() {
			return this;
		}
	};
}
function Fy(e) {
	return e[Symbol.asyncIterator] ? e[Symbol.asyncIterator]() : e[Symbol.iterator] ? e[Symbol.iterator]() : e.next ? e : Py(e);
}
var Iy = class {
	constructor(e) {
		if (typeof Buffer > "u") throw Error("Missing Buffer dependency");
		this.stream = Fy(e), this.buffer = null, this.cursor = 0, this.undoCursor = 0, this.started = !1, this._ended = !1, this._discardedBytes = 0;
	}
	eof() {
		return this._ended && this.cursor === this.buffer.length;
	}
	tell() {
		return this._discardedBytes + this.cursor;
	}
	async byte() {
		if (!this.eof() && (this.started || await this._init(), !(this.cursor === this.buffer.length && (await this._loadnext(), this._ended)))) return this._moveCursor(1), this.buffer[this.undoCursor];
	}
	async chunk() {
		if (!this.eof() && (this.started || await this._init(), !(this.cursor === this.buffer.length && (await this._loadnext(), this._ended)))) return this._moveCursor(this.buffer.length), this.buffer.slice(this.undoCursor, this.cursor);
	}
	async read(e) {
		if (!this.eof()) return this.started || await this._init(), this.cursor + e > this.buffer.length && (this._trim(), await this._accumulate(e)), this._moveCursor(e), this.buffer.slice(this.undoCursor, this.cursor);
	}
	async skip(e) {
		this.eof() || (this.started || await this._init(), this.cursor + e > this.buffer.length && (this._trim(), await this._accumulate(e)), this._moveCursor(e));
	}
	async undo() {
		this.cursor = this.undoCursor;
	}
	async _next() {
		this.started = !0;
		let { done: e, value: t } = await this.stream.next();
		return e && (this._ended = !0, !t) ? Buffer.alloc(0) : (t &&= Buffer.from(t), t);
	}
	_trim() {
		this.buffer = this.buffer.slice(this.undoCursor), this.cursor -= this.undoCursor, this._discardedBytes += this.undoCursor, this.undoCursor = 0;
	}
	_moveCursor(e) {
		this.undoCursor = this.cursor, this.cursor += e, this.cursor > this.buffer.length && (this.cursor = this.buffer.length);
	}
	async _accumulate(e) {
		if (this._ended) return;
		let t = [this.buffer];
		for (; this.cursor + e > Ly(t);) {
			let e = await this._next();
			if (this._ended) break;
			t.push(e);
		}
		this.buffer = Buffer.concat(t);
	}
	async _loadnext() {
		this._discardedBytes += this.buffer.length, this.undoCursor = 0, this.cursor = 0, this.buffer = await this._next();
	}
	async _init() {
		this.buffer = await this._next();
	}
};
function Ly(e) {
	return e.reduce((e, t) => e + t.length, 0);
}
async function Ry(e, t) {
	let n = new Iy(e), r = await n.read(4);
	if (r = r.toString("utf8"), r !== "PACK") throw new lv(`Invalid PACK header '${r}'`);
	let i = await n.read(4);
	if (i = i.readUInt32BE(0), i !== 2) throw new lv(`Invalid packfile version: ${i}`);
	let a = await n.read(4);
	if (a = a.readUInt32BE(0), !(a < 1)) for (; !n.eof() && a--;) {
		let e = n.tell(), { type: r, length: i, ofs: o, reference: s } = await zy(n), c = new nv.default.Inflate();
		for (; !c.result;) {
			let l = await n.chunk();
			if (!l) break;
			if (c.push(l, !1), c.err) throw new lv(`Pako error: ${c.msg}`);
			if (c.result) {
				if (c.result.length !== i) throw new lv("Inflated object size is different from that stated in packfile.");
				await n.undo(), await n.read(l.length - c.strm.avail_in);
				let u = n.tell();
				await t({
					data: c.result,
					type: r,
					num: a,
					offset: e,
					end: u,
					reference: s,
					ofs: o
				});
			}
		}
	}
}
async function zy(e) {
	let t = await e.byte(), n = t >> 4 & 7, r = t & 15;
	if (t & 128) {
		let n = 4;
		do
			t = await e.byte(), r |= (t & 127) << n, n += 7;
		while (t & 128);
	}
	let i, a;
	if (n === 6) {
		let n = 0;
		i = 0;
		let r = [];
		do
			t = await e.byte(), i |= (t & 127) << n, n += 7, r.push(t);
		while (t & 128);
		a = Buffer.from(r);
	}
	return n === 7 && (a = await e.read(20)), {
		type: n,
		length: r,
		ofs: i,
		reference: a
	};
}
var By = !1;
async function Vy(e) {
	return By === null && (By = Uy()), By ? Hy(e) : nv.default.inflate(e);
}
async function Hy(e) {
	let t = new DecompressionStream("deflate"), n = new Blob([e]).stream().pipeThrough(t);
	return new Uint8Array(await new Response(n).arrayBuffer());
}
function Uy() {
	try {
		if (new DecompressionStream("deflate")) return !0;
	} catch {}
	return !1;
}
function Wy(e) {
	let t = [], n = 0, r = 0;
	do {
		n = e.readUInt8();
		let i = n & 127;
		t.push(i), r = n & 128;
	} while (r);
	return t.reduce((e, t) => e + 1 << 7 | t, -1);
}
function Gy(e, t) {
	let n = t, r = 4, i = null;
	do
		i = e.readUInt8(), n |= (i & 127) << r, r += 7;
	while (i & 128);
	return n;
}
var Ky = class e {
	constructor(e) {
		Object.assign(this, e), this.offsetCache = {};
	}
	static async fromIdx({ idx: t, getExternalRefDelta: n }) {
		let r = new dv(t);
		if (r.slice(4).toString("hex") !== "ff744f63") return;
		let i = r.readUInt32BE();
		if (i !== 2) throw new lv(`Unable to read version ${i} packfile IDX. (Only version 2 supported)`);
		if (t.byteLength > 2048 * 1024 * 1024) throw new lv("To keep implementation simple, I haven't implemented the layer 5 feature needed to support packfiles > 2GB in size.");
		r.seek(r.tell() + 1020);
		let a = r.readUInt32BE(), o = [];
		for (let e = 0; e < a; e++) o[e] = r.slice(20).toString("hex");
		r.seek(r.tell() + 4 * a);
		let s = /* @__PURE__ */ new Map();
		for (let e = 0; e < a; e++) s.set(o[e], r.readUInt32BE());
		let c = r.slice(20).toString("hex");
		return new e({
			hashes: o,
			crcs: {},
			offsets: s,
			packfileSha: c,
			getExternalRefDelta: n
		});
	}
	static async fromPack({ pack: t, getExternalRefDelta: n, onProgress: r }) {
		let i = {
			1: "commit",
			2: "tree",
			3: "blob",
			4: "tag",
			6: "ofs-delta",
			7: "ref-delta"
		}, a = {}, o = t.slice(-20).toString("hex"), s = [], c = {}, l = /* @__PURE__ */ new Map(), u = null, d = null;
		await Ry([t], async ({ data: e, type: t, reference: n, offset: o, num: s }) => {
			u === null && (u = s);
			let c = Math.floor((u - s) * 100 / u);
			c !== d && r && await r({
				phase: "Receiving objects",
				loaded: u - s,
				total: u
			}), d = c, t = i[t], ([
				"commit",
				"tree",
				"blob",
				"tag"
			].includes(t) || t === "ofs-delta" || t === "ref-delta") && (a[o] = {
				type: t,
				offset: o
			});
		});
		let f = Object.keys(a).map(Number);
		for (let [e, n] of f.entries()) {
			let r = e + 1 === f.length ? t.byteLength - 20 : f[e + 1], i = a[n], o = tv.default.buf(t.slice(n, r)) >>> 0;
			i.end = r, i.crc = o;
		}
		let p = new e({
			pack: Promise.resolve(t),
			packfileSha: o,
			crcs: c,
			hashes: s,
			offsets: l,
			getExternalRefDelta: n
		});
		d = null;
		let m = 0, h = [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		];
		for (let e in a) {
			e = Number(e);
			let t = Math.floor(m * 100 / u);
			t !== d && r && await r({
				phase: "Resolving deltas",
				loaded: m,
				total: u
			}), m++, d = t;
			let n = a[e];
			if (!n.oid) try {
				p.readDepth = 0, p.externalReadDepth = 0;
				let { type: t, object: r } = await p.readSlice({ start: e });
				h[p.readDepth] += 1;
				let i = await bv(Oy.wrap({
					type: t,
					object: r
				}));
				n.oid = i, s.push(i), l.set(i, e), c[i] = n.crc;
			} catch {
				continue;
			}
		}
		return s.sort(), p;
	}
	async toBuffer() {
		let e = [], t = (t, n) => {
			e.push(Buffer.from(t, n));
		};
		t("ff744f63", "hex"), t("00000002", "hex");
		let n = new dv(Buffer.alloc(256 * 4));
		for (let e = 0; e < 256; e++) {
			let t = 0;
			for (let n of this.hashes) parseInt(n.slice(0, 2), 16) <= e && t++;
			n.writeUInt32BE(t);
		}
		e.push(n.buffer);
		for (let e of this.hashes) t(e, "hex");
		let r = new dv(Buffer.alloc(this.hashes.length * 4));
		for (let e of this.hashes) r.writeUInt32BE(this.crcs[e]);
		e.push(r.buffer);
		let i = new dv(Buffer.alloc(this.hashes.length * 4));
		for (let e of this.hashes) i.writeUInt32BE(this.offsets.get(e));
		e.push(i.buffer), t(this.packfileSha, "hex");
		let a = Buffer.concat(e), o = await bv(a), s = Buffer.alloc(20);
		return s.write(o, "hex"), Buffer.concat([a, s]);
	}
	async load({ pack: e }) {
		this.pack = e;
	}
	async unload() {
		this.pack = null;
	}
	async read({ oid: e }) {
		if (!this.offsets.get(e)) {
			if (this.getExternalRefDelta) return this.externalReadDepth++, this.getExternalRefDelta(e);
			throw new lv(`Could not read object ${e} from packfile`);
		}
		let t = this.offsets.get(e);
		return this.readSlice({ start: t });
	}
	async readSlice({ start: e }) {
		if (this.offsetCache[e]) return Object.assign({}, this.offsetCache[e]);
		this.readDepth++;
		let t = {
			16: "commit",
			32: "tree",
			48: "blob",
			64: "tag",
			96: "ofs_delta",
			112: "ref_delta"
		}, n = await this.pack;
		if (!n) throw new lv("Could not read packfile data. The packfile may be missing, corrupted, or too large to read into memory.");
		let r = n.slice(e), i = new dv(r), a = i.readUInt8(), o = a & 112, s = t[o];
		if (s === void 0) throw new lv("Unrecognized type: 0b" + o.toString(2));
		let c = a & 15, l = c;
		a & 128 && (l = Gy(i, c));
		let u = null, d = null;
		if (s === "ofs_delta") {
			let t = e - Wy(i);
			({object: u, type: s} = await this.readSlice({ start: t }));
		}
		if (s === "ref_delta") {
			let e = i.slice(20).toString("hex");
			({object: u, type: s} = await this.read({ oid: e }));
		}
		let f = r.slice(i.tell());
		if (d = Buffer.from(await Vy(f)), d.byteLength !== l) throw new lv(`Packfile told us object would have length ${l} but it had length ${d.byteLength}`);
		return u && (d = Buffer.from(Ay(d, u))), this.readDepth > 3 && (this.offsetCache[e] = {
			type: s,
			object: d
		}), {
			type: s,
			format: "content",
			object: d
		};
	}
}, qy = Symbol("PackfileCache");
async function Jy({ fs: e, filename: t, getExternalRefDelta: n, emitter: r, emitterPrefix: i }) {
	let a = await e.read(t);
	return Ky.fromIdx({
		idx: a,
		getExternalRefDelta: n
	});
}
function Yy({ fs: e, cache: t, filename: n, getExternalRefDelta: r, emitter: i, emitterPrefix: a }) {
	t[qy] || (t[qy] = /* @__PURE__ */ new Map());
	let o = t[qy].get(n);
	return o || (o = Jy({
		fs: e,
		filename: n,
		getExternalRefDelta: r,
		emitter: i,
		emitterPrefix: a
	}), t[qy].set(n, o)), o;
}
async function Xy(e, { start: t = 0, end: n = e.length } = {}) {
	return bv(e.subarray(t, n));
}
async function Zy({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content", getExternalRefDelta: a }) {
	let o = await e.readdir(Z(n, "objects/pack"));
	o = o.filter((e) => e.endsWith(".idx"));
	for (let i of o) {
		let o = `${n}/objects/pack/${i}`, s = await Yy({
			fs: e,
			cache: t,
			filename: o,
			getExternalRefDelta: a
		});
		if (s.error) throw new lv(s.error);
		if (s.offsets.has(r)) {
			let t = o.replace(/idx$/, "pack");
			s.pack ||= e.read(t);
			let n = await s.pack;
			if (!n) throw s.pack = null, new lv(`Could not read packfile at ${t}. The file may be missing, corrupted, or too large to read into memory.`);
			if (!s._checksumVerified) {
				let e = s.packfileSha, t = n.subarray(-20), r = Array.from(t).map((e) => e.toString(16).padStart(2, "0")).join("");
				if (r !== e) throw new lv(`Packfile trailer mismatch: expected ${e}, got ${r}. The packfile may be corrupted.`);
				let i = await Xy(n, {
					start: 0,
					end: n.length - 20
				});
				if (i !== e) throw new lv(`Packfile payload corrupted: calculated ${i} but expected ${e}. The packfile may have been tampered with.`);
				s._checksumVerified = !0;
			}
			let c = await s.read({
				oid: r,
				getExternalRefDelta: a
			});
			return c.format = "content", c.source = `objects/pack/${i.replace(/idx$/, "pack")}`, c;
		}
	}
	return null;
}
async function Qy({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content" }) {
	let a = (r) => Qy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), o;
	if (r === "4b825dc642cb6eb9a060e54bf8d69288fbee4904" && (o = {
		format: "wrapped",
		object: Buffer.from("tree 0\0")
	}), o ||= await ky({
		fs: e,
		gitdir: n,
		oid: r
	}), !o) {
		if (o = await Zy({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r,
			getExternalRefDelta: a
		}), !o) throw new Vv(r);
		return o;
	}
	if (i === "deflated" || (o.format === "deflated" && (o.object = Buffer.from(await Vy(o.object)), o.format = "wrapped"), i === "wrapped")) return o;
	let s = await bv(o.object);
	if (s !== r) throw new lv(`SHA check failed! Expected ${r}, computed ${s}`);
	let { object: c, type: l } = Oy.unwrap(o.object);
	if (o.type = l, o.object = c, o.format = "content", i === "content") return o;
	throw new lv(`invalid requested format "${i}"`);
}
var $y = class e extends sv {
	constructor(t, n, r = !0) {
		super(`Failed to create ${t} at ${n} because it already exists.${r ? ` (Hint: use 'force: true' parameter to overwrite existing ${t}.)` : ""}`), this.code = this.name = e.code, this.data = {
			noun: t,
			where: n,
			canForce: r
		};
	}
};
$y.code = "AlreadyExistsError";
var eb = class e extends sv {
	constructor(t, n, r) {
		super(`Found multiple ${t} matching "${n}" (${r.join(", ")}). Use a longer abbreviation length to disambiguate them.`), this.code = this.name = e.code, this.data = {
			nouns: t,
			short: n,
			matches: r
		};
	}
};
eb.code = "AmbiguousError";
var tb = class e extends sv {
	constructor(t) {
		super(`Your local changes to the following files would be overwritten by checkout: ${t.join(", ")}`), this.code = this.name = e.code, this.data = { filepaths: t };
	}
};
tb.code = "CheckoutConflictError";
var nb = class e extends sv {
	constructor(t, n) {
		super(`Cannot cherry-pick merge commit ${t}. Merge commits have ${n} parents and require specifying which parent to use as the base.`), this.code = this.name = e.code, this.data = {
			oid: t,
			parentCount: n
		};
	}
};
nb.code = "CherryPickMergeCommitError";
var rb = class e extends sv {
	constructor(t) {
		super(`Cannot cherry-pick root commit ${t}. Root commits have no parents.`), this.code = this.name = e.code, this.data = { oid: t };
	}
};
rb.code = "CherryPickRootCommitError";
var ib = class e extends sv {
	constructor(t, n) {
		super(`Failed to checkout "${t}" because commit ${n} is not available locally. Do a git fetch to make the branch available locally.`), this.code = this.name = e.code, this.data = {
			ref: t,
			oid: n
		};
	}
};
ib.code = "CommitNotFetchedError";
var ab = class e extends sv {
	constructor() {
		super("Cannot create an empty commit when disallowEmpty is true."), this.code = this.name = e.code, this.data = {};
	}
};
ab.code = "EmptyCommitError";
var ob = class e extends sv {
	constructor() {
		super("Empty response from git server."), this.code = this.name = e.code, this.data = {};
	}
};
ob.code = "EmptyServerResponseError";
var sb = class e extends sv {
	constructor() {
		super("A simple fast-forward merge was not possible."), this.code = this.name = e.code, this.data = {};
	}
};
sb.code = "FastForwardError";
var cb = class e extends sv {
	constructor(t, n) {
		super(`One or more branches were not updated: ${t}`), this.code = this.name = e.code, this.data = {
			prettyDetails: t,
			result: n
		};
	}
};
cb.code = "GitPushError";
var lb = class e extends sv {
	constructor(t, n, r) {
		super(`HTTP Error: ${t} ${n}`), this.code = this.name = e.code, this.data = {
			statusCode: t,
			statusMessage: n,
			response: r
		};
	}
};
lb.code = "HttpError";
var ub = class e extends sv {
	constructor(t) {
		let n = "invalid filepath";
		t === "leading-slash" || t === "trailing-slash" ? n = "\"filepath\" parameter should not include leading or trailing directory separators because these can cause problems on some platforms." : t === "directory" && (n = "\"filepath\" should not be a directory."), super(n), this.code = this.name = e.code, this.data = { reason: t };
	}
};
ub.code = "InvalidFilepathError";
var db = class e extends sv {
	constructor(t, n) {
		super(`"${t}" would be an invalid git reference. (Hint: a valid alternative would be "${n}".)`), this.code = this.name = e.code, this.data = {
			ref: t,
			suggestion: n
		};
	}
};
db.code = "InvalidRefNameError";
var fb = class e extends sv {
	constructor(t) {
		super(`Maximum search depth of ${t} exceeded.`), this.code = this.name = e.code, this.data = { depth: t };
	}
};
fb.code = "MaxDepthError";
var pb = class e extends sv {
	constructor() {
		super("Merges with conflicts are not supported yet."), this.code = this.name = e.code, this.data = {};
	}
};
pb.code = "MergeNotSupportedError";
var mb = class e extends sv {
	constructor(t, n, r, i) {
		super(`Automatic merge failed with one or more merge conflicts in the following files: ${t.toString()}. Fix conflicts then commit the result.`), this.code = this.name = e.code, this.data = {
			filepaths: t,
			bothModified: n,
			deleteByUs: r,
			deleteByTheirs: i
		};
	}
};
mb.code = "MergeConflictError";
var hb = class e extends sv {
	constructor(t) {
		super(`No name was provided for ${t} in the argument or in the .git/config file.`), this.code = this.name = e.code, this.data = { role: t };
	}
};
hb.code = "MissingNameError";
var gb = class e extends sv {
	constructor(t) {
		super(`The function requires a "${t}" parameter but none was provided.`), this.code = this.name = e.code, this.data = { parameter: t };
	}
};
gb.code = "MissingParameterError";
var _b = class e extends sv {
	constructor(t) {
		super("There are multiple errors that were thrown by the method. Please refer to the \"errors\" property to see more"), this.code = this.name = e.code, this.data = { errors: t }, this.errors = t;
	}
};
_b.code = "MultipleGitError";
var vb = class e extends sv {
	constructor(t, n) {
		super(`Expected "${t}" but received "${n}".`), this.code = this.name = e.code, this.data = {
			expected: t,
			actual: n
		};
	}
};
vb.code = "ParseError";
var yb = class e extends sv {
	constructor(t) {
		let n = "";
		t === "not-fast-forward" ? n = " because it was not a simple fast-forward" : t === "tag-exists" && (n = " because tag already exists"), super(`Push rejected${n}. Use "force: true" to override.`), this.code = this.name = e.code, this.data = { reason: t };
	}
};
yb.code = "PushRejectedError";
var bb = class e extends sv {
	constructor(t, n) {
		super(`Remote does not support the "${t}" so the "${n}" parameter cannot be used.`), this.code = this.name = e.code, this.data = {
			capability: t,
			parameter: n
		};
	}
};
bb.code = "RemoteCapabilityError";
var xb = class e extends sv {
	constructor(t, n) {
		super(`Remote did not reply using the "smart" HTTP protocol. Expected "001e# service=git-upload-pack" but received: ${t}`), this.code = this.name = e.code, this.data = {
			preview: t,
			response: n
		};
	}
};
xb.code = "SmartHttpError";
var Sb = class e extends sv {
	constructor(t, n, r) {
		super(`Git remote "${t}" uses an unrecognized transport protocol: "${n}"`), this.code = this.name = e.code, this.data = {
			url: t,
			transport: n,
			suggestion: r
		};
	}
};
Sb.code = "UnknownTransportError";
var Cb = class e extends sv {
	constructor(t) {
		super(`Cannot parse remote URL: "${t}"`), this.code = this.name = e.code, this.data = { url: t };
	}
};
Cb.code = "UrlParseError";
var wb = class e extends sv {
	constructor() {
		super("The operation was canceled."), this.code = this.name = e.code, this.data = {};
	}
};
wb.code = "UserCanceledError";
var Tb = class e extends sv {
	constructor(t) {
		super(`Could not merge index: Entry for '${t}' is not up to date. Either reset the index entry to HEAD, or stage your unstaged changes.`), this.code = this.name = e.code, this.data = { filepath: t };
	}
};
Tb.code = "IndexResetError";
var Eb = class e extends sv {
	constructor(t) {
		super(`"${t}" does not point to any commit. You're maybe working on a repository with no commits yet. `), this.code = this.name = e.code, this.data = { ref: t };
	}
};
Eb.code = "NoCommitError";
var Db = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	AlreadyExistsError: $y,
	AmbiguousError: eb,
	CheckoutConflictError: tb,
	CherryPickMergeCommitError: nb,
	CherryPickRootCommitError: rb,
	CommitNotFetchedError: ib,
	EmptyCommitError: ab,
	EmptyServerResponseError: ob,
	FastForwardError: sb,
	GitPushError: cb,
	HttpError: lb,
	InternalError: lv,
	InvalidFilepathError: ub,
	InvalidOidError: Uv,
	InvalidRefNameError: db,
	MaxDepthError: fb,
	MergeNotSupportedError: pb,
	MergeConflictError: mb,
	MissingNameError: hb,
	MissingParameterError: gb,
	MultipleGitError: _b,
	NoRefspecError: Wv,
	NotFoundError: Vv,
	ObjectTypeError: Hv,
	ParseError: vb,
	PushRejectedError: yb,
	RemoteCapabilityError: bb,
	SmartHttpError: xb,
	UnknownTransportError: Sb,
	UnsafeFilepathError: uv,
	UrlParseError: Cb,
	UserCanceledError: wb,
	UnmergedPathsError: cv,
	IndexResetError: Tb,
	NoCommitError: Eb
});
function Ob({ name: e, email: t, timestamp: n, timezoneOffset: r }) {
	return r = kb(r), `${e} <${t}> ${n} ${r}`;
}
function kb(e) {
	let t = Ab(jb(e));
	e = Math.abs(e);
	let n = Math.floor(e / 60);
	e -= n * 60;
	let r = String(n), i = String(e);
	return r.length < 2 && (r = "0" + r), i.length < 2 && (i = "0" + i), (t === -1 ? "-" : "+") + r + i;
}
function Ab(e) {
	return Math.sign(e) || (Object.is(e, -0) ? -1 : 1);
}
function jb(e) {
	return e === 0 ? e : -e;
}
function Mb(e) {
	return e = e.replace(/\r/g, ""), e = e.replace(/^\n+/, ""), e = e.replace(/\n+$/, "") + "\n", e;
}
function Nb(e) {
	let [, t, n, r, i] = e.match(/^(.*) <(.*)> (.*) (.*)$/);
	return {
		name: t,
		email: n,
		timestamp: Number(r),
		timezoneOffset: Pb(i)
	};
}
function Pb(e) {
	let [, t, n, r] = e.match(/(\+|-)(\d\d)(\d\d)/);
	return r = (t === "+" ? 1 : -1) * (Number(n) * 60 + Number(r)), Fb(r);
}
function Fb(e) {
	return e === 0 ? e : -e;
}
var Ib = class e {
	constructor(t) {
		if (typeof t == "string") this._tag = t;
		else if (Buffer.isBuffer(t)) this._tag = t.toString("utf8");
		else if (typeof t == "object") this._tag = e.render(t);
		else throw new lv("invalid type passed to GitAnnotatedTag constructor");
	}
	static from(t) {
		return new e(t);
	}
	static render(e) {
		return `object ${e.object}
type ${e.type}
tag ${e.tag}
tagger ${Ob(e.tagger)}

${e.message}
${e.gpgsig ? e.gpgsig : ""}`;
	}
	justHeaders() {
		return this._tag.slice(0, this._tag.indexOf("\n\n"));
	}
	message() {
		let e = this.withoutSignature();
		return e.slice(e.indexOf("\n\n") + 2);
	}
	parse() {
		return Object.assign(this.headers(), {
			message: this.message(),
			gpgsig: this.gpgsig()
		});
	}
	render() {
		return this._tag;
	}
	headers() {
		let e = this.justHeaders().split("\n"), t = [];
		for (let n of e) n[0] === " " ? t[t.length - 1] += "\n" + n.slice(1) : t.push(n);
		let n = {};
		for (let e of t) {
			let t = e.slice(0, e.indexOf(" ")), r = e.slice(e.indexOf(" ") + 1);
			Array.isArray(n[t]) ? n[t].push(r) : n[t] = r;
		}
		return n.tagger &&= Nb(n.tagger), n.committer &&= Nb(n.committer), n;
	}
	withoutSignature() {
		let e = Mb(this._tag);
		return e.indexOf("\n-----BEGIN PGP SIGNATURE-----") === -1 ? e : e.slice(0, e.lastIndexOf("\n-----BEGIN PGP SIGNATURE-----"));
	}
	gpgsig() {
		if (this._tag.indexOf("\n-----BEGIN PGP SIGNATURE-----") !== -1) return Mb(this._tag.slice(this._tag.indexOf("-----BEGIN PGP SIGNATURE-----"), this._tag.indexOf("-----END PGP SIGNATURE-----") + 27));
	}
	payload() {
		return this.withoutSignature() + "\n";
	}
	toObject() {
		return Buffer.from(this._tag, "utf8");
	}
	static async sign(t, n, r) {
		let i = t.payload(), { signature: a } = await n({
			payload: i,
			secretKey: r
		});
		a = Mb(a);
		let o = i + a;
		return e.from(o);
	}
};
function Lb(e) {
	return e.trim().split("\n").map((e) => " " + e).join("\n") + "\n";
}
function Rb(e) {
	return e.split("\n").map((e) => e.replace(/^ /, "")).join("\n");
}
var zb = class e {
	constructor(t) {
		if (typeof t == "string") this._commit = t;
		else if (Buffer.isBuffer(t)) this._commit = t.toString("utf8");
		else if (typeof t == "object") this._commit = e.render(t);
		else throw new lv("invalid type passed to GitCommit constructor");
	}
	static fromPayloadSignature({ payload: t, signature: n }) {
		let r = e.justHeaders(t), i = e.justMessage(t), a = Mb(r + "\ngpgsig" + Lb(n) + "\n" + i);
		return new e(a);
	}
	static from(t) {
		return new e(t);
	}
	toObject() {
		return Buffer.from(this._commit, "utf8");
	}
	headers() {
		return this.parseHeaders();
	}
	message() {
		return e.justMessage(this._commit);
	}
	parse() {
		return Object.assign({ message: this.message() }, this.headers());
	}
	static justMessage(e) {
		return Mb(e.slice(e.indexOf("\n\n") + 2));
	}
	static justHeaders(e) {
		return e.slice(0, e.indexOf("\n\n"));
	}
	parseHeaders() {
		let t = e.justHeaders(this._commit).split("\n"), n = [];
		for (let e of t) e[0] === " " ? n[n.length - 1] += "\n" + e.slice(1) : n.push(e);
		let r = { parent: [] };
		for (let e of n) {
			let t = e.slice(0, e.indexOf(" ")), n = e.slice(e.indexOf(" ") + 1);
			Array.isArray(r[t]) ? r[t].push(n) : r[t] = n;
		}
		return r.author &&= Nb(r.author), r.committer &&= Nb(r.committer), r;
	}
	static renderHeaders(e) {
		let t = "";
		if (e.tree ? t += `tree ${e.tree}\n` : t += "tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904\n", e.parent) {
			if (e.parent.length === void 0) throw new lv("commit 'parent' property should be an array");
			for (let n of e.parent) t += `parent ${n}\n`;
		}
		let n = e.author;
		t += `author ${Ob(n)}\n`;
		let r = e.committer || e.author;
		return t += `committer ${Ob(r)}\n`, e.gpgsig && (t += "gpgsig" + Lb(e.gpgsig)), t;
	}
	static render(t) {
		return e.renderHeaders(t) + "\n" + Mb(t.message);
	}
	render() {
		return this._commit;
	}
	withoutSignature() {
		let e = Mb(this._commit);
		if (e.indexOf("\ngpgsig") === -1) return e;
		let t = e.slice(0, e.indexOf("\ngpgsig")), n = e.slice(e.indexOf("-----END PGP SIGNATURE-----\n") + 28);
		return Mb(t + "\n" + n);
	}
	isolateSignature() {
		return Rb(this._commit.slice(this._commit.indexOf("-----BEGIN PGP SIGNATURE-----"), this._commit.indexOf("-----END PGP SIGNATURE-----") + 27));
	}
	static async sign(t, n, r) {
		let i = t.withoutSignature(), a = e.justMessage(t._commit), { signature: o } = await n({
			payload: i,
			secretKey: r
		});
		o = Mb(o);
		let s = e.justHeaders(t._commit) + "\ngpgsig" + Lb(o) + "\n" + a;
		return e.from(s);
	}
};
async function Bb({ fs: e, cache: t, gitdir: n, oid: r }) {
	if (r === "4b825dc642cb6eb9a060e54bf8d69288fbee4904") return {
		tree: Dy.from([]),
		oid: r
	};
	let { type: i, object: a } = await Qy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = Ib.from(a).parse().object, Bb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "commit") return r = zb.from(a).parse().tree, Bb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "tree") throw new Hv(r, i, "tree");
	return {
		tree: Dy.from(a),
		oid: r
	};
}
var Vb = class {
	constructor({ fs: e, gitdir: t, ref: n, cache: r }) {
		this.fs = e, this.cache = r, this.gitdir = t, this.mapPromise = (async () => {
			let r = /* @__PURE__ */ new Map(), i;
			try {
				i = await Q.resolve({
					fs: e,
					gitdir: t,
					ref: n
				});
			} catch (e) {
				e instanceof Vv && (i = "4b825dc642cb6eb9a060e54bf8d69288fbee4904");
			}
			let a = await Bb({
				fs: e,
				cache: this.cache,
				gitdir: t,
				oid: i
			});
			return a.type = "tree", a.mode = "40000", r.set(".", a), r;
		})();
		let i = this;
		this.ConstructEntry = class {
			constructor(e) {
				this._fullpath = e, this._type = !1, this._mode = !1, this._stat = !1, this._content = !1, this._oid = !1;
			}
			async type() {
				return i.type(this);
			}
			async mode() {
				return i.mode(this);
			}
			async stat() {
				return i.stat(this);
			}
			async content() {
				return i.content(this);
			}
			async oid() {
				return i.oid(this);
			}
		};
	}
	async readdir(e) {
		let t = e._fullpath, { fs: n, cache: r, gitdir: i } = this, a = await this.mapPromise, o = a.get(t);
		if (!o) throw Error(`No obj for ${t}`);
		let s = o.oid;
		if (!s) throw Error(`No oid for obj ${JSON.stringify(o)}`);
		if (o.type !== "tree") return null;
		let { type: c, object: l } = await Qy({
			fs: n,
			cache: r,
			gitdir: i,
			oid: s
		});
		if (c !== o.type) throw new Hv(s, c, o.type);
		let u = Dy.from(l);
		for (let e of u) a.set(Z(t, e.path), e);
		return u.entries().map((e) => Z(t, e.path));
	}
	async type(e) {
		if (e._type === !1) {
			let { type: t } = (await this.mapPromise).get(e._fullpath);
			e._type = t;
		}
		return e._type;
	}
	async mode(e) {
		if (e._mode === !1) {
			let { mode: t } = (await this.mapPromise).get(e._fullpath);
			e._mode = mv(parseInt(t, 8));
		}
		return e._mode;
	}
	async stat(e) {}
	async content(e) {
		if (e._content === !1) {
			let t = await this.mapPromise, { fs: n, cache: r, gitdir: i } = this, a = t.get(e._fullpath).oid, { type: o, object: s } = await Qy({
				fs: n,
				cache: r,
				gitdir: i,
				oid: a
			});
			o === "blob" ? e._content = new Uint8Array(s) : e._content = void 0;
		}
		return e._content;
	}
	async oid(e) {
		return e._oid === !1 && (e._oid = (await this.mapPromise).get(e._fullpath).oid), e._oid;
	}
};
function Hb({ ref: e = "HEAD" } = {}) {
	let t = Object.create(null);
	return Object.defineProperty(t, zv, { value: function({ fs: t, gitdir: n, cache: r }) {
		return new Vb({
			fs: t,
			gitdir: n,
			ref: e,
			cache: r
		});
	} }), Object.freeze(t), t;
}
var Ub = class {
	constructor({ fs: e, dir: t, gitdir: n, cache: r, refresh: i = !0 }) {
		this.fs = e, this.cache = r, this.dir = t, this.gitdir = n, this.refresh = i, this.config = null;
		let a = this;
		this.ConstructEntry = class {
			constructor(e) {
				this._fullpath = e, this._type = !1, this._mode = !1, this._stat = !1, this._content = !1, this._oid = !1;
			}
			async type() {
				return a.type(this);
			}
			async mode() {
				return a.mode(this);
			}
			async stat() {
				return a.stat(this);
			}
			async content() {
				return a.content(this);
			}
			async oid() {
				return a.oid(this);
			}
		};
	}
	async readdir(e) {
		if (await e.type() !== "tree") return null;
		let t = e._fullpath, { fs: n, dir: r } = this, i = await n.readdir(Z(r, t));
		return i === null ? null : i.map((e) => Z(t, e));
	}
	async type(e) {
		return e._type === !1 && await e.stat(), e._type;
	}
	async mode(e) {
		return e._mode === !1 && await e.stat(), e._mode;
	}
	async stat(e) {
		if (e._stat === !1) {
			let { fs: t, dir: n } = this, r = await t.lstat(`${n}/${e._fullpath}`);
			if (!r) throw Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);
			let i = r.isDirectory() ? "tree" : "blob";
			i === "blob" && !r.isFile() && !r.isSymbolicLink() && (i = "special"), e._type = i, r = _v(r), e._mode = r.mode, r.size === -1 && e._actualSize && (r.size = e._actualSize), e._stat = r;
		}
		return e._stat;
	}
	async content(e) {
		if (e._content === !1) {
			let { fs: t, dir: n, gitdir: r } = this;
			if (await e.type() === "tree") e._content = void 0;
			else {
				let i;
				if (await e.mode() >> 12 == 10) i = await t.readlink(`${n}/${e._fullpath}`);
				else {
					let a = await (await this._getGitConfig(t, r)).get("core.autocrlf");
					i = await t.read(`${n}/${e._fullpath}`, { autocrlf: a });
				}
				e._actualSize = i.length, e._stat && e._stat.size === -1 && (e._stat.size = e._actualSize), e._content = new Uint8Array(i);
			}
		}
		return e._content;
	}
	async oid(e) {
		if (e._oid === !1) {
			let t = this, { fs: n, gitdir: r, cache: i } = this, a;
			await Nv.acquire({
				fs: n,
				gitdir: r,
				cache: i
			}, async function(i) {
				let o = i.entriesMap.get(e._fullpath), s = await e.stat(), c = await (await t._getGitConfig(n, r)).get("core.filemode"), l = typeof process < "u" ? process.platform !== "win32" : !0;
				if (!o || Dv(s, o, c, l)) {
					let n = await e.content();
					n === void 0 ? a = void 0 : (a = await bv(Oy.wrap({
						type: "blob",
						object: n
					})), t.refresh && o && a === o.oid && (!c || s.mode === o.mode) && Dv(s, o, c, l) && i.insert({
						filepath: e._fullpath,
						stats: s,
						oid: a
					}));
				} else a = o.oid;
			}), e._oid = a;
		}
		return e._oid;
	}
	async _getGitConfig(e, t) {
		return this.config ||= await gy.get({
			fs: e,
			gitdir: t
		}), this.config;
	}
};
function Wb({ refresh: e = !0 } = {}) {
	let t = Object.create(null);
	return Object.defineProperty(t, zv, { value: function({ fs: t, dir: n, gitdir: r, cache: i }) {
		return new Ub({
			fs: t,
			dir: n,
			gitdir: r,
			cache: i,
			refresh: e
		});
	} }), Object.freeze(t), t;
}
function Gb(e, t) {
	let n = t - e;
	return Array.from({ length: n }, (t, n) => e + n);
}
var Kb = Array.prototype.flat === void 0 ? (e) => e.reduce((e, t) => e.concat(t), []) : (e) => e.flat(), qb = class {
	constructor() {
		this.value = null;
	}
	consider(e) {
		e != null && (this.value === null || e < this.value) && (this.value = e);
	}
	reset() {
		this.value = null;
	}
};
function* Jb(e) {
	let t = new qb(), n, r = [], i = e.length;
	for (let n = 0; n < i; n++) r[n] = e[n].next().value, r[n] !== void 0 && t.consider(r[n]);
	if (t.value !== null) for (;;) {
		let a = [];
		n = t.value, t.reset();
		for (let o = 0; o < i; o++) r[o] !== void 0 && r[o] === n ? (a[o] = r[o], r[o] = e[o].next().value) : a[o] = null, r[o] !== void 0 && t.consider(r[o]);
		if (yield a, t.value === null) return;
	}
}
async function Yb({ fs: e, cache: t, dir: n, gitdir: r, trees: i, map: a = async (e, t) => t, reduce: o = async (e, t) => {
	let n = Kb(t);
	return e !== void 0 && n.unshift(e), n;
}, iterate: s = (e, t) => Promise.all([...t].map(e)) }) {
	let c = i.map((i) => i[zv]({
		fs: e,
		dir: n,
		gitdir: r,
		cache: t
	})), l = Array(c.length).fill("."), u = Gb(0, c.length), d = async (e) => (u.forEach((t) => {
		let n = e[t];
		e[t] = n && new c[t].ConstructEntry(n);
	}), {
		entries: e,
		children: Jb((await Promise.all(u.map((t) => {
			let n = e[t];
			return n ? c[t].readdir(n) : [];
		}))).map((e) => (e === null ? [] : e)[Symbol.iterator]()))
	}), f = async (e) => {
		let { entries: t, children: n } = await d(e), r = t.find((e) => e && e._fullpath)._fullpath, i = await a(r, t);
		if (i !== null) {
			let e = await s(f, n);
			return e = e.filter((e) => e !== void 0), o(i, e);
		}
	};
	return f(l);
}
async function Xb(e, t) {
	let n = await e.readdir(t);
	n == null ? await e.rm(t) : n.length ? await Promise.all(n.map((n) => {
		let r = Z(t, n);
		return e.lstat(r).then((t) => {
			if (t) return t.isDirectory() ? Xb(e, r) : e.rm(r);
		});
	})).then(() => e.rmdir(t)) : await e.rmdir(t);
}
function Zb(e) {
	return Qb(e) && $b(e.then) && $b(e.catch);
}
function Qb(e) {
	return e && typeof e == "object";
}
function $b(e) {
	return typeof e == "function";
}
function ex(e) {
	return Zb(((e) => {
		try {
			return e.readFile().catch((e) => e);
		} catch (e) {
			return e;
		}
	})(e));
}
var tx = [
	"readFile",
	"writeFile",
	"mkdir",
	"rmdir",
	"unlink",
	"stat",
	"lstat",
	"readdir",
	"readlink",
	"symlink"
];
function nx(e, t) {
	if (ex(t)) for (let n of tx) e[`_${n}`] = t[n].bind(t);
	else for (let n of tx) e[`_${n}`] = (0, rv.default)(t[n].bind(t));
	ex(t) ? (t.cp && (e._cp = t.cp.bind(t)), t.rm ? e._rm = t.rm.bind(t) : t.rmdir.length > 1 ? e._rm = t.rmdir.bind(t) : e._rm = Xb.bind(null, e)) : (t.cp && (e._cp = (0, rv.default)(t.cp.bind(t))), t.rm ? e._rm = (0, rv.default)(t.rm.bind(t)) : t.rmdir.length > 2 ? e._rm = (0, rv.default)(t.rmdir.bind(t)) : e._rm = Xb.bind(null, e));
}
var rx = class {
	constructor(e) {
		if (e._original_unwrapped_fs !== void 0) return e;
		let t = Object.getOwnPropertyDescriptor(e, "promises");
		t && t.enumerable ? nx(this, e.promises) : nx(this, e), this._original_unwrapped_fs = e;
	}
	async exists(e, t = {}) {
		try {
			return await this._stat(e), !0;
		} catch (e) {
			if (e.code === "ENOENT" || e.code === "ENOTDIR" || (e.code || "").includes("ENS")) return !1;
			throw console.log("Unhandled error in \"FileSystem.exists()\" function", e), e;
		}
	}
	async read(e, t = {}) {
		try {
			let n = await this._readFile(e, t);
			if (t.autocrlf === "true") try {
				n = new TextDecoder("utf8", { fatal: !0 }).decode(n), n = n.replace(/\r\n/g, "\n"), n = new TextEncoder().encode(n);
			} catch {}
			return typeof n != "string" && (n = Buffer.from(n)), n;
		} catch {
			return null;
		}
	}
	async write(e, t, n = {}) {
		try {
			await this._writeFile(e, t, n);
		} catch {
			await this.mkdir(Fv(e)), await this._writeFile(e, t, n);
		}
	}
	async mkdir(e, t = !1) {
		try {
			await this._mkdir(e);
		} catch (n) {
			if (n === null || n.code === "EEXIST") return;
			if (t) throw n;
			if (n.code === "ENOENT") {
				let t = Fv(e);
				if (t === "." || t === "/" || t === e) throw n;
				await this.mkdir(t), await this.mkdir(e, !0);
			}
		}
	}
	async rm(e) {
		try {
			await this._unlink(e);
		} catch (e) {
			if (e.code !== "ENOENT") throw e;
		}
	}
	async rmdir(e, t) {
		try {
			t && t.recursive ? await this._rm(e, t) : await this._rmdir(e);
		} catch (e) {
			if (e.code !== "ENOENT") throw e;
		}
	}
	async readdir(e) {
		try {
			let t = await this._readdir(e);
			return t.sort(fv), t;
		} catch (e) {
			return e.code === "ENOTDIR" ? null : [];
		}
	}
	async readdirDeep(e) {
		let t = await this._readdir(e);
		return (await Promise.all(t.map(async (t) => {
			let n = e + "/" + t;
			return (await this._stat(n)).isDirectory() ? this.readdirDeep(n) : n;
		}))).reduce((e, t) => e.concat(t), []);
	}
	async lstat(e) {
		try {
			return await this._lstat(e);
		} catch (e) {
			if (e.code === "ENOENT" || (e.code || "").includes("ENS")) return null;
			throw e;
		}
	}
	async readlink(e, t = { encoding: "buffer" }) {
		try {
			let n = await this._readlink(e, t);
			return Buffer.isBuffer(n) ? n : Buffer.from(n);
		} catch (e) {
			if (e.code === "ENOENT" || (e.code || "").includes("ENS")) return null;
			throw e;
		}
	}
	async writelink(e, t) {
		return this._symlink(t.toString("utf8"), e);
	}
};
function $(e, t) {
	if (t === void 0) throw new gb(e);
}
function ix(e) {
	return e.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(e);
}
async function ax({ fsp: e, dotgit: t }) {
	$("fsp", e), $("dotgit", t);
	let n = await e._stat(t).catch(() => ({
		isFile: () => !1,
		isDirectory: () => !1
	}));
	return n.isDirectory() ? t : n.isFile() ? e._readFile(t, "utf8").then((e) => e.trimRight().substr(8)).then((e) => ix(e) ? e : Z(Fv(t), e)) : t;
}
async function ox(e, t) {
	return !e && !t ? !1 : e && !t || !e && t ? !0 : !(await e.type() === "tree" && await t.type() === "tree" || await e.type() === await t.type() && await e.mode() === await t.mode() && await e.oid() === await t.oid());
}
async function sx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), commit: r = "HEAD", cache: i = {} }) {
	try {
		$("fs", e), $("dir", t), $("gitdir", n);
		let a = new rx(e), o = [
			Hb({ ref: r }),
			Wb(),
			Bv()
		], s = [], c = await ax({
			fsp: a,
			dotgit: n
		});
		await Nv.acquire({
			fs: a,
			gitdir: c,
			cache: i
		}, async function(e) {
			s = e.unmergedPaths;
		});
		let l = await Yb({
			fs: a,
			cache: i,
			dir: t,
			gitdir: c,
			trees: o,
			map: async function(e, [t, n, r]) {
				let i = !await ox(n, r), a = s.includes(e), o = !await ox(r, t);
				if (i || a) return t ? {
					path: e,
					mode: await t.mode(),
					oid: await t.oid(),
					type: await t.type(),
					content: await t.content()
				} : void 0;
				if (o) return !1;
				throw new Tb(e);
			}
		});
		await Nv.acquire({
			fs: a,
			gitdir: c,
			cache: i
		}, async function(e) {
			for (let n of l) if (n !== !1) {
				if (!n) {
					await a.rmdir(`${t}/${n.path}`, { recursive: !0 }), e.delete({ filepath: n.path });
					continue;
				}
				if (n.type === "blob") {
					let r = new TextDecoder().decode(n.content);
					await a.write(`${t}/${n.path}`, r, { mode: n.mode }), e.insert({
						filepath: n.path,
						oid: n.oid,
						stage: 0
					});
				}
			}
		});
	} catch (e) {
		throw e.caller = "git.abortMerge", e;
	}
}
var cx = class {
	static async isIgnored({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r }) {
		if (Pv(r) === ".git") return !0;
		if (r === ".") return !1;
		let i = "", a = Z(n, "info", "exclude");
		await e.exists(a) && (i = await e.read(a, "utf8"));
		let o = [{
			gitignore: Z(t, ".gitignore"),
			filepath: r
		}], s = r.split("/").filter(Boolean);
		for (let e = 1; e < s.length; e++) {
			let n = s.slice(0, e).join("/"), r = s.slice(e).join("/");
			o.push({
				gitignore: Z(t, n, ".gitignore"),
				filepath: r
			});
		}
		let c = !1;
		for (let t of o) {
			let n;
			try {
				n = await e.read(t.gitignore, "utf8");
			} catch (e) {
				if (e.code === "NOENT") continue;
			}
			let r = (0, iv.default)().add(i);
			r.add(n);
			let a = Fv(t.filepath);
			if (a !== "." && r.ignores(a)) return !0;
			c = c ? !r.test(t.filepath).unignored : r.test(t.filepath).ignored;
		}
		return c;
	}
};
async function lx({ fs: e, gitdir: t, object: n, format: r, oid: i }) {
	if (r !== "deflated") throw new lv("GitObjectStoreLoose expects objects to write to be in deflated format");
	let a = `${t}/${`objects/${i.slice(0, 2)}/${i.slice(2)}`}`;
	await e.exists(a) || await e.write(a, n);
}
var ux = null;
async function dx(e) {
	return ux === null && (ux = px()), ux ? fx(e) : nv.default.deflate(e);
}
async function fx(e) {
	let t = new CompressionStream("deflate"), n = new Blob([e]).stream().pipeThrough(t);
	return new Uint8Array(await new Response(n).arrayBuffer());
}
function px() {
	try {
		return new CompressionStream("deflate").writable.close(), new Blob([]).stream().cancel(), !0;
	} catch {
		return !1;
	}
}
async function mx({ fs: e, gitdir: t, type: n, object: r, format: i = "content", oid: a = void 0, dryRun: o = !1 }) {
	return i !== "deflated" && (i !== "wrapped" && (r = Oy.wrap({
		type: n,
		object: r
	})), a = await bv(r), r = Buffer.from(await dx(r))), o || await lx({
		fs: e,
		gitdir: t,
		object: r,
		format: "deflated",
		oid: a
	}), a;
}
function hx(e) {
	let t;
	for (; ~(t = e.indexOf(92));) e[t] = 47;
	return e;
}
async function gx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, cache: i = {}, force: a = !1, parallel: o = !0 }) {
	try {
		$("fs", e), $("dir", t), $("gitdir", n), $("filepath", r);
		let s = new rx(e), c = await ax({
			fsp: s,
			dotgit: n
		});
		await Nv.acquire({
			fs: s,
			gitdir: c,
			cache: i
		}, async (e) => {
			let n = await (await gy.get({
				fs: s,
				gitdir: c
			})).get("core.autocrlf");
			return _x({
				dir: t,
				gitdir: c,
				fs: s,
				filepath: r,
				index: e,
				force: a,
				parallel: o,
				autocrlf: n
			});
		});
	} catch (e) {
		throw e.caller = "git.add", e;
	}
}
async function _x({ dir: e, gitdir: t, fs: n, filepath: r, index: i, force: a, parallel: o, autocrlf: s }) {
	r = Array.isArray(r) ? r : [r];
	let c = r.map(async (r) => {
		if (!a && await cx.isIgnored({
			fs: n,
			dir: e,
			gitdir: t,
			filepath: r
		})) return;
		let c = await n.lstat(Z(e, r));
		if (!c) throw new Vv(r);
		if (c.isDirectory()) {
			let c = await n.readdir(Z(e, r));
			if (o) {
				let l = c.map((c) => _x({
					dir: e,
					gitdir: t,
					fs: n,
					filepath: [Z(r, c)],
					index: i,
					force: a,
					parallel: o,
					autocrlf: s
				}));
				await Promise.all(l);
			} else for (let l of c) await _x({
				dir: e,
				gitdir: t,
				fs: n,
				filepath: [Z(r, l)],
				index: i,
				force: a,
				parallel: o,
				autocrlf: s
			});
		} else {
			let a = c.isSymbolicLink() ? await n.readlink(Z(e, r)).then(hx) : await n.read(Z(e, r), { autocrlf: s });
			if (a === null) throw new Vv(r);
			let o = await mx({
				fs: n,
				gitdir: t,
				type: "blob",
				object: a
			});
			i.insert({
				filepath: r,
				stats: c,
				oid: o
			});
		}
	}), l = await Promise.allSettled(c), u = l.filter((e) => e.status === "rejected").map((e) => e.reason);
	if (u.length > 1) throw new _b(u);
	if (u.length === 1) throw u[0];
	return l.filter((e) => e.status === "fulfilled" && e.value).map((e) => e.value);
}
async function vx({ fs: e, gitdir: t, path: n }) {
	return (await gy.get({
		fs: e,
		gitdir: t
	})).get(n);
}
function yx(e, ...t) {
	for (let n of t) if (n) for (let t of Object.keys(n)) {
		let r = n[t];
		r !== void 0 && (e[t] = r);
	}
	return e;
}
async function bx({ fs: e, gitdir: t, author: n, commit: r }) {
	let i = Math.floor(Date.now() / 1e3), a = yx({}, {
		name: await vx({
			fs: e,
			gitdir: t,
			path: "user.name"
		}),
		email: await vx({
			fs: e,
			gitdir: t,
			path: "user.email"
		}) || "",
		timestamp: i,
		timezoneOffset: (/* @__PURE__ */ new Date(i * 1e3)).getTimezoneOffset()
	}, r ? r.author : void 0, n);
	if (a.name !== void 0) return a;
}
async function xx({ fs: e, gitdir: t, author: n, committer: r, commit: i }) {
	let a = Math.floor(Date.now() / 1e3), o = yx({}, {
		name: await vx({
			fs: e,
			gitdir: t,
			path: "user.name"
		}),
		email: await vx({
			fs: e,
			gitdir: t,
			path: "user.email"
		}) || "",
		timestamp: a,
		timezoneOffset: (/* @__PURE__ */ new Date(a * 1e3)).getTimezoneOffset()
	}, i ? i.committer : void 0, n, r);
	if (o.name !== void 0) return o;
}
async function Sx({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await Qy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = Ib.from(a).parse().object, Sx({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "commit") throw new Hv(r, i, "commit");
	return {
		commit: zb.from(a),
		oid: r
	};
}
async function Cx({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { commit: i, oid: a } = await Sx({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	return {
		oid: a,
		commit: i.parse(),
		payload: i.withoutSignature()
	};
}
var wx = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
async function Tx({ fs: e, cache: t, onSign: n, gitdir: r, message: i, author: a, committer: o, signingKey: s, amend: c = !1, dryRun: l = !1, noUpdateBranch: u = !1, disallowEmpty: d = !1, ref: f, parent: p, tree: m }) {
	let h = !1, g = !1;
	f ||= (g = !(await e.read(`${r}/HEAD`, { encoding: "utf8" })).startsWith("ref:"), await Q.resolve({
		fs: e,
		gitdir: r,
		ref: "HEAD",
		depth: 2
	}));
	let _, v;
	try {
		_ = await Q.resolve({
			fs: e,
			gitdir: r,
			ref: f
		}), v = await Cx({
			fs: e,
			gitdir: r,
			oid: _,
			cache: {}
		});
	} catch {
		h = !0;
	}
	if (c && h) throw new Eb(f);
	let y = c ? await bx({
		fs: e,
		gitdir: r,
		author: a,
		commit: v.commit
	}) : await bx({
		fs: e,
		gitdir: r,
		author: a
	});
	if (!y) throw new hb("author");
	let b = c ? await xx({
		fs: e,
		gitdir: r,
		author: y,
		committer: o,
		commit: v.commit
	}) : await xx({
		fs: e,
		gitdir: r,
		author: y,
		committer: o
	});
	if (!b) throw new hb("committer");
	return Nv.acquire({
		fs: e,
		gitdir: r,
		cache: t,
		allowUnmerged: !1
	}, async function(t) {
		let a = Iv(t.entries).get(".");
		if (m ||= await Ex({
			fs: e,
			gitdir: r,
			inode: a,
			dryRun: l
		}), p = p ? await Promise.all(p.map((t) => Q.resolve({
			fs: e,
			gitdir: r,
			ref: t
		}))) : c ? v.commit.parent : _ ? [_] : [], d && !c && (h && m === wx || !h && m === v.commit.tree)) throw new ab();
		if (!i) if (c) i = v.commit.message;
		else throw new gb("message");
		let o = zb.from({
			tree: m,
			parent: p,
			author: y,
			committer: b,
			message: i
		});
		s && (o = await zb.sign(o, n, s));
		let x = await mx({
			fs: e,
			gitdir: r,
			type: "commit",
			object: o.toObject(),
			dryRun: l
		});
		return !u && !l && await Q.writeRef({
			fs: e,
			gitdir: r,
			ref: g ? "HEAD" : f,
			value: x
		}), x;
	});
}
async function Ex({ fs: e, gitdir: t, inode: n, dryRun: r }) {
	let i = n.children;
	for (let n of i) n.type === "tree" && (n.metadata.mode = "040000", n.metadata.oid = await Ex({
		fs: e,
		gitdir: t,
		inode: n,
		dryRun: r
	}));
	let a = i.map((e) => ({
		mode: e.metadata.mode,
		path: e.basename,
		oid: e.metadata.oid,
		type: e.type
	}));
	return await mx({
		fs: e,
		gitdir: t,
		type: "tree",
		object: Dy.from(a).toObject(),
		dryRun: r
	});
}
async function Dx({ fs: e, cache: t, gitdir: n, oid: r, filepath: i }) {
	if (i.startsWith("/")) throw new ub("leading-slash");
	if (i.endsWith("/")) throw new ub("trailing-slash");
	let a = r, o = await Bb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), s = o.tree;
	return r = i === "" ? o.oid : await Ox({
		fs: e,
		cache: t,
		gitdir: n,
		tree: s,
		pathArray: i.split("/"),
		oid: a,
		filepath: i
	}), r;
}
async function Ox({ fs: e, cache: t, gitdir: n, tree: r, pathArray: i, oid: a, filepath: o }) {
	let s = i.shift();
	for (let c of r) if (c.path === s) {
		if (i.length === 0) return c.oid;
		{
			let { type: s, object: l } = await Qy({
				fs: e,
				cache: t,
				gitdir: n,
				oid: c.oid
			});
			if (s !== "tree") throw new Hv(a, s, "tree", o);
			return r = Dy.from(l), Ox({
				fs: e,
				cache: t,
				gitdir: n,
				tree: r,
				pathArray: i,
				oid: a,
				filepath: o
			});
		}
	}
	throw new Vv(`file or directory found at "${a}:${o}"`);
}
async function kx({ fs: e, cache: t, gitdir: n, oid: r, filepath: i = void 0 }) {
	i !== void 0 && (r = await Dx({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		filepath: i
	}));
	let { tree: a, oid: o } = await Bb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	return {
		oid: o,
		tree: a.entries()
	};
}
async function Ax({ fs: e, gitdir: t, tree: n }) {
	return await mx({
		fs: e,
		gitdir: t,
		type: "tree",
		object: Dy.from(n).toObject(),
		format: "content"
	});
}
async function jx({ fs: e, cache: t, onSign: n, gitdir: r, ref: i, oid: a, note: o, force: s, author: c, committer: l, signingKey: u }) {
	let d;
	try {
		d = await Q.resolve({
			gitdir: r,
			fs: e,
			ref: i
		});
	} catch (e) {
		if (!(e instanceof Vv)) throw e;
	}
	let f = (await kx({
		fs: e,
		cache: t,
		gitdir: r,
		oid: d || "4b825dc642cb6eb9a060e54bf8d69288fbee4904"
	})).tree;
	if (s) f = f.filter((e) => e.path !== a);
	else for (let e of f) if (e.path === a) throw new $y("note", a);
	typeof o == "string" && (o = Buffer.from(o, "utf8"));
	let p = await mx({
		fs: e,
		gitdir: r,
		type: "blob",
		object: o,
		format: "content"
	});
	return f.push({
		mode: "100644",
		path: a,
		oid: p,
		type: "blob"
	}), await Tx({
		fs: e,
		cache: t,
		onSign: n,
		gitdir: r,
		ref: i,
		tree: await Ax({
			fs: e,
			gitdir: r,
			tree: f
		}),
		parent: d && [d],
		message: "Note added by 'isomorphic-git addNote'\n",
		author: c,
		committer: l,
		signingKey: u
	});
}
async function Mx({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), ref: i = "refs/notes/commits", oid: a, note: o, force: s, author: c, committer: l, signingKey: u, cache: d = {} }) {
	try {
		$("fs", e), $("gitdir", r), $("oid", a), $("note", o), u && $("onSign", t);
		let n = new rx(e), f = await bx({
			fs: n,
			gitdir: r,
			author: c
		});
		if (!f) throw new hb("author");
		let p = await xx({
			fs: n,
			gitdir: r,
			author: f,
			committer: l
		});
		if (!p) throw new hb("committer");
		return await jx({
			fs: n,
			cache: d,
			onSign: t,
			gitdir: await ax({
				fsp: n,
				dotgit: r
			}),
			ref: i,
			oid: a,
			note: o,
			force: s,
			author: f,
			committer: p,
			signingKey: u
		});
	} catch (e) {
		throw e.caller = "git.addNote", e;
	}
}
var Nx = /(^|[/.])([/.]|$)|^@$|@{|[\x00-\x20\x7f~^:?*[\\]|\.lock(\/|$)/;
function Px(e, t) {
	if (typeof e != "string") throw TypeError("Reference name must be a string");
	return !Nx.test(e) && (!!t || e.includes("/"));
}
async function Fx({ fs: e, gitdir: t, remote: n, url: r, force: i }) {
	if (!Px(n, !0)) throw new db(n, av.default.clean(n));
	let a = await gy.get({
		fs: e,
		gitdir: t
	});
	if (!i && (await a.getSubsections("remote")).includes(n) && r !== await a.get(`remote.${n}.url`)) throw new $y("remote", n);
	await a.set(`remote.${n}.url`, r), await a.set(`remote.${n}.fetch`, `+refs/heads/*:refs/remotes/${n}/*`), await gy.save({
		fs: e,
		gitdir: t,
		config: a
	});
}
async function Ix({ fs: e, dir: t, gitdir: n = Z(t, ".git"), remote: r, url: i, force: a = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("remote", r), $("url", i);
		let t = new rx(e);
		return await Fx({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			remote: r,
			url: i,
			force: a
		});
	} catch (e) {
		throw e.caller = "git.addRemote", e;
	}
}
async function Lx({ fs: e, cache: t, onSign: n, gitdir: r, ref: i, tagger: a, message: o = i, gpgsig: s, object: c, signingKey: l, force: u = !1 }) {
	if (i = i.startsWith("refs/tags/") ? i : `refs/tags/${i}`, !u && await Q.exists({
		fs: e,
		gitdir: r,
		ref: i
	})) throw new $y("tag", i);
	let d = await Q.resolve({
		fs: e,
		gitdir: r,
		ref: c || "HEAD"
	}), { type: f } = await Qy({
		fs: e,
		cache: t,
		gitdir: r,
		oid: d
	}), p = Ib.from({
		object: d,
		type: f,
		tag: i.replace("refs/tags/", ""),
		tagger: a,
		message: o,
		gpgsig: s
	});
	l && (p = await Ib.sign(p, n, l));
	let m = await mx({
		fs: e,
		gitdir: r,
		type: "tag",
		object: p.toObject()
	});
	await Q.writeRef({
		fs: e,
		gitdir: r,
		ref: i,
		value: m
	});
}
async function Rx({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), ref: i, tagger: a, message: o = i, gpgsig: s, object: c, signingKey: l, force: u = !1, cache: d = {} }) {
	try {
		$("fs", e), $("gitdir", r), $("ref", i), l && $("onSign", t);
		let n = new rx(e), f = await ax({
			fsp: n,
			dotgit: r
		}), p = await bx({
			fs: n,
			gitdir: f,
			author: a
		});
		if (!p) throw new hb("tagger");
		return await Lx({
			fs: n,
			cache: d,
			onSign: t,
			gitdir: f,
			ref: i,
			tagger: p,
			message: o,
			gpgsig: s,
			object: c,
			signingKey: l,
			force: u
		});
	} catch (e) {
		throw e.caller = "git.annotatedTag", e;
	}
}
async function zx({ fs: e, gitdir: t, ref: n, object: r, checkout: i = !1, force: a = !1 }) {
	if (!Px(n, !0)) throw new db(n, av.default.clean(n));
	let o = `refs/heads/${n}`;
	if (!a && await Q.exists({
		fs: e,
		gitdir: t,
		ref: o
	})) throw new $y("branch", n, !1);
	let s;
	try {
		s = await Q.resolve({
			fs: e,
			gitdir: t,
			ref: r || "HEAD"
		});
	} catch {}
	s && await Q.writeRef({
		fs: e,
		gitdir: t,
		ref: o,
		value: s
	}), i && await Q.writeSymbolicRef({
		fs: e,
		gitdir: t,
		ref: "HEAD",
		value: o
	});
}
async function Bx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, object: i, checkout: a = !1, force: o = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new rx(e);
		return await zx({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			ref: r,
			object: i,
			checkout: a,
			force: o
		});
	} catch (e) {
		throw e.caller = "git.branch", e;
	}
}
async function Vx(e, t, n) {
	let r = n.split("/");
	r.pop();
	let i = t;
	for (let t of r) {
		if (t === "" || t === ".") continue;
		i = `${i}/${t}`;
		let r = await e.lstat(i);
		if (r && r.isSymbolicLink()) throw new uv(n);
	}
}
var Hx = (e, t) => e === "." || t == null || t.length === 0 || t === "." ? !0 : t.length >= e.length ? t.startsWith(e) : e.startsWith(t);
async function Ux({ fs: e, cache: t, onProgress: n, onPostCheckout: r, dir: i, gitdir: a, remote: o, ref: s, filepaths: c, noCheckout: l, noUpdateHead: u, dryRun: d, force: f, track: p = !0, nonBlocking: m = !1, batchSize: h = 100 }) {
	let g;
	if (r) try {
		g = await Q.resolve({
			fs: e,
			gitdir: a,
			ref: "HEAD"
		});
	} catch {
		g = "0000000000000000000000000000000000000000";
	}
	let _;
	try {
		_ = await Q.resolve({
			fs: e,
			gitdir: a,
			ref: s
		});
	} catch (t) {
		if (s === "HEAD") throw t;
		let n = `${o}/${s}`;
		if (_ = await Q.resolve({
			fs: e,
			gitdir: a,
			ref: n
		}), p) {
			let t = await gy.get({
				fs: e,
				gitdir: a
			});
			await t.set(`branch.${s}.remote`, o), await t.set(`branch.${s}.merge`, `refs/heads/${s}`), await gy.save({
				fs: e,
				gitdir: a,
				config: t
			});
		}
		await Q.writeRef({
			fs: e,
			gitdir: a,
			ref: `refs/heads/${s}`,
			value: _
		});
	}
	if (!l) {
		let o;
		try {
			o = await Wx({
				fs: e,
				cache: t,
				onProgress: n,
				dir: i,
				gitdir: a,
				ref: s,
				force: f,
				filepaths: c
			});
		} catch (e) {
			throw e instanceof Vv && e.data.what === _ ? new ib(s, _) : e;
		}
		let l = o.filter(([e]) => e === "conflict").map(([e, t]) => t);
		if (l.length > 0) throw new tb(l);
		let u = o.filter(([e]) => e === "error").map(([e, t]) => t);
		if (u.length > 0) throw new lv(u.join(", "));
		if (d) {
			r && await r({
				previousHead: g,
				newHead: _,
				type: c != null && c.length > 0 ? "file" : "branch"
			});
			return;
		}
		let p = 0, v = o.length;
		if (await Nv.acquire({
			fs: e,
			gitdir: a,
			cache: t
		}, async function(t) {
			await Promise.all(o.filter(([e]) => e === "delete" || e === "delete-index").map(async function([r, a]) {
				let o = `${i}/${a}`;
				r === "delete" && await e.rm(o), t.delete({ filepath: a }), n && await n({
					phase: "Updating workdir",
					loaded: ++p,
					total: v
				});
			}));
		}), await Nv.acquire({
			fs: e,
			gitdir: a,
			cache: t
		}, async function(t) {
			for (let [r, a] of o) if (r === "rmdir" || r === "rmdir-index") {
				let o = `${i}/${a}`;
				try {
					r === "rmdir" && await e.rmdir(o), t.delete({ filepath: a }), n && await n({
						phase: "Updating workdir",
						loaded: ++p,
						total: v
					});
				} catch (e) {
					if (e.code === "ENOTEMPTY") console.log(`Did not delete ${a} because directory is not empty`);
					else throw e;
				}
			}
		}), await Promise.all(o.filter(([e]) => e === "mkdir" || e === "mkdir-index").map(async function([t, r]) {
			let a = `${i}/${r}`;
			await Vx(e, i, r), await e.mkdir(a), n && await n({
				phase: "Updating workdir",
				loaded: ++p,
				total: v
			});
		})), m) {
			let r = await qx("Update Working Dir", o.filter(([e]) => e === "create" || e === "create-index" || e === "update" || e === "mkdir-index").map(([n, r, o, s, c]) => () => Kx({
				fs: e,
				cache: t,
				gitdir: a,
				dir: i
			}, [
				n,
				r,
				o,
				s,
				c
			])), n, h);
			await Nv.acquire({
				fs: e,
				gitdir: a,
				cache: t,
				allowUnmerged: !0
			}, async function(e) {
				await qx("Update Index", r.map(([t, n, r]) => () => Gx({
					index: e,
					fullpath: t,
					oid: n,
					stats: r
				})), n, h);
			});
		} else await Nv.acquire({
			fs: e,
			gitdir: a,
			cache: t,
			allowUnmerged: !0
		}, async function(r) {
			let s = await Promise.allSettled(o.filter(([e]) => e === "create" || e === "create-index" || e === "update" || e === "mkdir-index").map(async function([o, s, c, l, u]) {
				let d = `${i}/${s}`;
				if (o !== "create-index" && o !== "mkdir-index") {
					await Vx(e, i, s);
					let { object: n } = await Qy({
						fs: e,
						cache: t,
						gitdir: a,
						oid: c
					});
					if (u && await e.rm(d), l === 33188) await e.write(d, n);
					else if (l === 33261) await e.write(d, n, { mode: 511 });
					else if (l === 40960) await e.writelink(d, n);
					else throw new lv(`Invalid mode 0o${l.toString(8)} detected in blob ${c}`);
				}
				let f = await e.lstat(d);
				l === 33261 && (f.mode = 493), o === "mkdir-index" && (f.mode = 57344), r.insert({
					filepath: s,
					stats: f,
					oid: c
				}), n && await n({
					phase: "Updating workdir",
					loaded: ++p,
					total: v
				});
			})), c = [];
			for (let e of s) e.status === "rejected" && (c.push(e.reason), console.error("[isomorphic-git checkout] task rejected:", e.reason?.stack ?? e.reason));
			if (c.length > 0) throw new _b(c);
		});
		r && await r({
			previousHead: g,
			newHead: _,
			type: c != null && c.length > 0 ? "file" : "branch"
		});
	}
	if (!u) {
		let t = await Q.expand({
			fs: e,
			gitdir: a,
			ref: s
		});
		t.startsWith("refs/heads") ? await Q.writeSymbolicRef({
			fs: e,
			gitdir: a,
			ref: "HEAD",
			value: t
		}) : await Q.writeRef({
			fs: e,
			gitdir: a,
			ref: "HEAD",
			value: _
		});
	}
}
async function Wx({ fs: e, cache: t, onProgress: n, dir: r, gitdir: i, ref: a, force: o, filepaths: s }) {
	let c = 0;
	return Yb({
		fs: e,
		cache: t,
		dir: r,
		gitdir: i,
		trees: [
			Hb({ ref: a }),
			Wb(),
			Bv()
		],
		map: async function(e, [t, r, i]) {
			if (e !== ".") {
				if (s && !s.some((t) => Hx(e, t))) return null;
				switch (n && await n({
					phase: "Analyzing workdir",
					loaded: ++c
				}), [
					!!i,
					!!t,
					!!r
				].map(Number).join("")) {
					case "000": return;
					case "001": return o && s && s.includes(e) ? ["delete", e] : void 0;
					case "010": switch (await t.type()) {
						case "tree": return ["mkdir", e];
						case "blob": return [
							"create",
							e,
							await t.oid(),
							await t.mode()
						];
						case "commit": return [
							"mkdir-index",
							e,
							await t.oid(),
							await t.mode()
						];
						default: return ["error", `new entry Unhandled type ${await t.type()}`];
					}
					case "011": switch (`${await t.type()}-${await r.type()}`) {
						case "tree-tree": return;
						case "tree-blob":
						case "blob-tree": return ["conflict", e];
						case "blob-blob": return await t.oid() === await r.oid() ? await t.mode() === await r.mode() ? [
							"create-index",
							e,
							await t.oid(),
							await t.mode()
						] : o ? [
							"update",
							e,
							await t.oid(),
							await t.mode(),
							!0
						] : ["conflict", e] : o ? [
							"update",
							e,
							await t.oid(),
							await t.mode(),
							await t.mode() !== await r.mode()
						] : ["conflict", e];
						case "commit-tree": return;
						case "commit-blob": return ["conflict", e];
						default: return ["error", `new entry Unhandled type ${t.type}`];
					}
					case "100": return ["delete-index", e];
					case "101": switch (await i.type()) {
						case "tree": return ["rmdir-index", e];
						case "blob": return await i.oid() === await r.oid() || o ? ["delete", e] : ["conflict", e];
						case "commit": return ["rmdir-index", e];
						default: return ["error", `delete entry Unhandled type ${await i.type()}`];
					}
					case "110":
					case "111": switch (`${await i.type()}-${await t.type()}`) {
						case "tree-tree": return;
						case "blob-blob":
							if (await i.oid() === await t.oid() && await i.mode() === await t.mode() && !o) return;
							if (r) {
								if (await r.oid() !== await i.oid() && await r.oid() !== await t.oid()) return o ? [
									"update",
									e,
									await t.oid(),
									await t.mode(),
									await t.mode() !== await r.mode()
								] : ["conflict", e];
							} else if (o) return [
								"update",
								e,
								await t.oid(),
								await t.mode(),
								await t.mode() !== await i.mode()
							];
							return await t.mode() === await i.mode() ? await t.oid() === await i.oid() ? void 0 : [
								"update",
								e,
								await t.oid(),
								await t.mode(),
								!1
							] : [
								"update",
								e,
								await t.oid(),
								await t.mode(),
								!0
							];
						case "tree-blob": return [
							"update-dir-to-blob",
							e,
							await t.oid()
						];
						case "blob-tree": return ["update-blob-to-tree", e];
						case "commit-commit": return [
							"mkdir-index",
							e,
							await t.oid(),
							await t.mode()
						];
						default: return ["error", `update entry Unhandled type ${await i.type()}-${await t.type()}`];
					}
				}
			}
		},
		reduce: async function(e, t) {
			return t = Kb(t), e ? e && e[0] === "rmdir" ? (t.push(e), t) : (t.unshift(e), t) : t;
		}
	});
}
async function Gx({ index: e, fullpath: t, stats: n, oid: r }) {
	try {
		e.insert({
			filepath: t,
			stats: n,
			oid: r
		});
	} catch (e) {
		console.warn(`Error inserting ${t} into index:`, e);
	}
}
async function Kx({ fs: e, cache: t, gitdir: n, dir: r }, [i, a, o, s, c]) {
	let l = `${r}/${a}`;
	if (i !== "create-index" && i !== "mkdir-index") {
		await Vx(e, r, a);
		let { object: i } = await Qy({
			fs: e,
			cache: t,
			gitdir: n,
			oid: o
		});
		if (c && await e.rm(l), s === 33188) await e.write(l, i);
		else if (s === 33261) await e.write(l, i, { mode: 511 });
		else if (s === 40960) await e.writelink(l, i);
		else throw new lv(`Invalid mode 0o${s.toString(8)} detected in blob ${o}`);
	}
	let u = await e.lstat(l);
	return s === 33261 && (u.mode = 493), i === "mkdir-index" && (u.mode = 57344), [
		a,
		o,
		u
	];
}
async function qx(e, t, n, r) {
	let i = [], a = [];
	for (let o = 0; o < t.length; o += r) {
		let s = t.slice(o, o + r).map((e) => e());
		(await Promise.allSettled(s)).forEach((t) => {
			t.status === "fulfilled" ? i.push(t.value) : (a.push(t.reason), console.error(`[isomorphic-git ${e}] task rejected:`, t.reason?.stack ?? t.reason));
		}), n && await n({
			phase: "Updating workdir",
			loaded: o + s.length,
			total: t.length
		});
	}
	if (a.length > 0) throw new _b(a);
	return i;
}
async function Jx({ fs: e, onProgress: t, onPostCheckout: n, dir: r, gitdir: i = Z(r, ".git"), remote: a = "origin", ref: o, filepaths: s, noCheckout: c = !1, noUpdateHead: l = o === void 0, dryRun: u = !1, force: d = !1, track: f = !0, cache: p = {}, nonBlocking: m = !1, batchSize: h = 100 }) {
	try {
		$("fs", e), $("dir", r), $("gitdir", i);
		let g = o || "HEAD", _ = new rx(e);
		return await Ux({
			fs: _,
			cache: p,
			onProgress: t,
			onPostCheckout: n,
			dir: r,
			gitdir: await ax({
				fsp: _,
				dotgit: i
			}),
			remote: a,
			ref: g,
			filepaths: s,
			noCheckout: c,
			noUpdateHead: l,
			dryRun: u,
			force: d,
			track: f,
			nonBlocking: m,
			batchSize: h
		});
	} catch (e) {
		throw e.caller = "git.checkout", e;
	}
}
var Yx = /^.*(\r?\n|$)/gm;
function Xx({ branches: e, contents: t }) {
	let n = e[1], r = e[2], i = t[0], a = t[1], o = t[2], s = (0, ov.default)(a.match(Yx), i.match(Yx), o.match(Yx)), c = "", l = !0;
	for (let e of s) e.ok && (c += e.ok.join("")), e.conflict && (l = !1, c += `${"<".repeat(7)} ${n}\n`, c += e.conflict.a.join(""), c += `${"=".repeat(7)}\n`, c += e.conflict.b.join(""), c += `${">".repeat(7)} ${r}\n`);
	return {
		cleanMerge: l,
		mergedText: c
	};
}
async function Zx({ fs: e, cache: t, dir: n, gitdir: r = Z(n, ".git"), index: i, ourOid: a, baseOid: o, theirOid: s, ourName: c = "ours", baseName: l = "base", theirName: u = "theirs", dryRun: d = !1, abortOnConflict: f = !0, mergeDriver: p }) {
	let m = Hb({ ref: a }), h = Hb({ ref: o }), g = Hb({ ref: s }), _ = [], v = [], y = [], b = [], x = await Yb({
		fs: e,
		cache: t,
		dir: n,
		gitdir: r,
		trees: [
			m,
			h,
			g
		],
		map: async function(t, [n, a, o]) {
			let s = Pv(t);
			switch (`${await ox(n, a)}-${await ox(o, a)}`) {
				case "false-false": return {
					mode: await a.mode(),
					path: s,
					oid: await a.oid(),
					type: await a.type()
				};
				case "false-true": return !o && await n.type() === "tree" ? {
					mode: await n.mode(),
					path: s,
					oid: await n.oid(),
					type: await n.type()
				} : o ? {
					mode: await o.mode(),
					path: s,
					oid: await o.oid(),
					type: await o.type()
				} : void 0;
				case "true-false": return !n && await o.type() === "tree" ? {
					mode: await o.mode(),
					path: s,
					oid: await o.oid(),
					type: await o.type()
				} : n ? {
					mode: await n.mode(),
					path: s,
					oid: await n.oid(),
					type: await n.type()
				} : void 0;
				case "true-true":
					if (n && o && await n.type() === "tree" && await o.type() === "tree") return {
						mode: await n.mode(),
						path: s,
						oid: await n.oid(),
						type: "tree"
					};
					if (n && o && await n.type() === "blob" && await o.type() === "blob") return Qx({
						fs: e,
						gitdir: r,
						path: s,
						ours: n,
						base: a,
						theirs: o,
						ourName: c,
						baseName: l,
						theirName: u,
						mergeDriver: p
					}).then(async (e) => {
						if (e.cleanMerge) f || i.insert({
							filepath: t,
							oid: e.mergeResult.oid,
							stage: 0
						});
						else if (_.push(t), v.push(t), !f) {
							let e = "";
							a && await a.type() === "blob" && (e = await a.oid());
							let r = await n.oid(), s = await o.oid();
							i.delete({ filepath: t }), e && i.insert({
								filepath: t,
								oid: e,
								stage: 1
							}), i.insert({
								filepath: t,
								oid: r,
								stage: 2
							}), i.insert({
								filepath: t,
								oid: s,
								stage: 3
							});
						}
						return e.mergeResult;
					});
					if (a && !n && o && await a.type() === "blob" && await o.type() === "blob") {
						if (_.push(t), y.push(t), !f) {
							let e = await a.oid(), n = await o.oid();
							i.delete({ filepath: t }), i.insert({
								filepath: t,
								oid: e,
								stage: 1
							}), i.insert({
								filepath: t,
								oid: n,
								stage: 3
							});
						}
						return {
							mode: await o.mode(),
							oid: await o.oid(),
							type: "blob",
							path: s
						};
					}
					if (a && n && !o && await a.type() === "blob" && await n.type() === "blob") {
						if (_.push(t), b.push(t), !f) {
							let e = await a.oid(), r = await n.oid();
							i.delete({ filepath: t }), i.insert({
								filepath: t,
								oid: e,
								stage: 1
							}), i.insert({
								filepath: t,
								oid: r,
								stage: 2
							});
						}
						return {
							mode: await n.mode(),
							oid: await n.oid(),
							type: "blob",
							path: s
						};
					}
					if (a && !n && !o && (await a.type() === "blob" || await a.type() === "tree")) return;
					throw new pb();
			}
		},
		reduce: _.length !== 0 && (!n || f) ? void 0 : async (t, n) => {
			let i = n.filter(Boolean);
			if (t && !(t && t.type === "tree" && i.length === 0 && t.path !== ".")) return (i.length > 0 || t.path === "." && i.length === 0) && (t.oid = await mx({
				fs: e,
				gitdir: r,
				type: "tree",
				object: new Dy(i).toObject(),
				dryRun: d
			})), t;
		}
	});
	return _.length === 0 ? x.oid : (n && !f && await Yb({
		fs: e,
		cache: t,
		dir: n,
		gitdir: r,
		trees: [Hb({ ref: x.oid })],
		map: async function(t, [r]) {
			let i = `${n}/${t}`;
			if (await r.type() === "blob") {
				let t = await r.mode(), n = await r.content();
				await e.write(i, n, { mode: t });
			}
			return !0;
		}
	}), new mb(_, v, y, b));
}
async function Qx({ fs: e, gitdir: t, path: n, ours: r, base: i, theirs: a, ourName: o, theirName: s, baseName: c, dryRun: l, mergeDriver: u = Xx }) {
	let d = "blob", f = "100755", p = "", m = "";
	i && await i.type() === "blob" && (f = await i.mode(), p = await i.oid(), m = Buffer.from(await i.content()).toString("utf8"));
	let h = f === await r.mode() ? await a.mode() : await r.mode();
	if (await r.oid() === await a.oid()) return {
		cleanMerge: !0,
		mergeResult: {
			mode: h,
			path: n,
			oid: await r.oid(),
			type: d
		}
	};
	if (await r.oid() === p) return {
		cleanMerge: !0,
		mergeResult: {
			mode: h,
			path: n,
			oid: await a.oid(),
			type: d
		}
	};
	if (await a.oid() === p) return {
		cleanMerge: !0,
		mergeResult: {
			mode: h,
			path: n,
			oid: await r.oid(),
			type: d
		}
	};
	let g = Buffer.from(await r.content()).toString("utf8"), _ = Buffer.from(await a.content()).toString("utf8"), { mergedText: v, cleanMerge: y } = await u({
		branches: [
			c,
			o,
			s
		],
		contents: [
			m,
			g,
			_
		],
		path: n
	});
	return {
		cleanMerge: y,
		mergeResult: {
			mode: h,
			path: n,
			oid: await mx({
				fs: e,
				gitdir: t,
				type: "blob",
				object: Buffer.from(v, "utf8"),
				dryRun: l
			}),
			type: d
		}
	};
}
var $x = {
	stage: Bv,
	workdir: Wb
}, eS;
async function tS(e, t) {
	return eS === void 0 && (eS = new $_.default()), eS.acquire(e, t);
}
async function nS(e, t, n, r, i = null) {
	let a = Z(n, r), o = await e.lstat(a);
	if (!o) throw new Vv(a);
	if (o.isDirectory()) throw new lv(`${a}: file expected, but found directory`);
	let s = i ? await ky({
		fs: e,
		gitdir: t,
		oid: i
	}) : void 0, c = s ? i : void 0;
	return s || await tS({
		fs: e,
		gitdir: t,
		currentFilepath: a
	}, async () => {
		let n = o.isSymbolicLink() ? await e.readlink(a).then(hx) : await e.read(a);
		if (n === null) throw new Vv(a);
		c = await mx({
			fs: e,
			gitdir: t,
			type: "blob",
			object: n
		});
	}), c;
}
async function rS({ fs: e, dir: t, gitdir: n, entries: r }) {
	async function i(r) {
		return r.type === "tree" ? r.oid || (r.oid = await Ax({
			fs: e,
			gitdir: n,
			tree: await Promise.all(r.children.map(i))
		}), r.mode = 16384) : r.type === "blob" && (r.oid = await nS(e, n, t, r.path, r.oid), r.mode = 33188), r.path = r.path.split("/").pop(), r;
	}
	return Promise.all(r.map(i));
}
async function iS({ fs: e, dir: t, gitdir: n, treePair: r }) {
	let i = r[1] === "stage", a = r.map((e) => typeof e == "string" ? $x[e]() : e), o = [], s = await Yb({
		fs: e,
		cache: {},
		dir: t,
		gitdir: n,
		trees: a,
		map: async (r, [i, a]) => {
			if (!(r === "." || await cx.isIgnored({
				fs: e,
				dir: t,
				gitdir: n,
				filepath: r
			})) && a) return (!i || await i.oid() !== await a.oid() && await a.oid() !== void 0) && o.push([i, a]), {
				mode: await a.mode(),
				path: r,
				oid: await a.oid(),
				type: await a.type()
			};
		},
		reduce: async (e, t) => (t = t.filter(Boolean), e ? (e.children = t, e) : t.length > 0 ? t : void 0),
		iterate: async (n, r) => {
			let a = [];
			for (let n of r) {
				let [r, s] = n;
				i ? s && (await e.exists(`${t}/${s.toString()}`) ? a.push(n) : o.push([null, s])) : r && (s ? a.push(n) : o.push([r, null]));
			}
			return a.length ? Promise.all(a.map(n)) : [];
		}
	});
	return o.length === 0 || s.length === 0 ? null : Ax({
		fs: e,
		gitdir: n,
		tree: (await rS({
			fs: e,
			dir: t,
			gitdir: n,
			entries: s
		})).filter(Boolean).map((e) => ({
			mode: e.mode,
			path: e.path,
			oid: e.oid,
			type: e.type
		}))
	});
}
async function aS({ fs: e, dir: t, gitdir: n, stashCommit: r, parentCommit: i, wasStaged: a }) {
	let o = [], s = [], c = await Yb({
		fs: e,
		cache: {},
		dir: t,
		gitdir: n,
		trees: [Hb({ ref: i }), Hb({ ref: r })],
		map: async (r, [i, c]) => {
			if (r === "." || await cx.isIgnored({
				fs: e,
				dir: t,
				gitdir: n,
				filepath: r
			})) return;
			let l = c ? await c.type() : await i.type();
			if (l !== "tree" && l !== "blob") return;
			if (!c && i) {
				let e = l === "tree" ? "rmdir" : "rm";
				return l === "tree" && o.push(r), l === "blob" && a && s.push({
					filepath: r,
					oid: await i.oid()
				}), {
					method: e,
					filepath: r
				};
			}
			let u = await c.oid();
			if (!i || await i.oid() !== u) return l === "tree" ? {
				method: "mkdir",
				filepath: r
			} : (a && s.push({
				filepath: r,
				oid: u,
				stats: await e.lstat(Z(t, r))
			}), {
				method: "write",
				filepath: r,
				oid: u
			});
		}
	});
	await tS({
		fs: e,
		gitdir: n,
		dirRemoved: o,
		ops: c
	}, async () => {
		for (let r of c) {
			let i = Z(t, r.filepath);
			switch (r.method) {
				case "rmdir":
					await e.rmdir(i);
					break;
				case "mkdir":
					await Vx(e, t, r.filepath), await e.mkdir(i);
					break;
				case "rm":
					await e.rm(i);
					break;
				case "write":
					if (!o.some((e) => i.startsWith(e))) {
						await Vx(e, t, r.filepath);
						let { object: a } = await Qy({
							fs: e,
							cache: {},
							gitdir: n,
							oid: r.oid
						});
						await e.exists(i) && await e.rm(i), await e.write(i, a);
					}
					break;
			}
		}
	}), await Nv.acquire({
		fs: e,
		gitdir: n,
		cache: {}
	}, async (e) => {
		s.forEach(({ filepath: t, stats: n, oid: r }) => {
			e.insert({
				filepath: t,
				stats: n,
				oid: r
			});
		});
	});
}
async function oS({ fs: e, cache: t, dir: n, gitdir: r, oid: i, dryRun: a = !1, noUpdateBranch: o = !1, abortOnConflict: s = !0, committer: c, mergeDriver: l }) {
	let { commit: u, oid: d } = await Cx({
		fs: e,
		cache: t,
		gitdir: r,
		oid: i
	});
	if (u.parent.length > 1) throw new nb(d, u.parent.length);
	if (u.parent.length === 0) throw new rb(d);
	let f = await Q.resolve({
		fs: e,
		gitdir: r,
		ref: "HEAD"
	}), { commit: p } = await Cx({
		fs: e,
		cache: t,
		gitdir: r,
		oid: f
	}), m = u.parent[0], { commit: h } = await Cx({
		fs: e,
		cache: t,
		gitdir: r,
		oid: m
	}), g = await Nv.acquire({
		fs: e,
		gitdir: r,
		cache: t,
		allowUnmerged: !1
	}, async (i) => Zx({
		fs: e,
		cache: t,
		dir: n,
		gitdir: r,
		index: i,
		ourOid: p.tree,
		baseOid: h.tree,
		theirOid: u.tree,
		ourName: "HEAD",
		baseName: `parent of ${d.slice(0, 7)}`,
		theirName: d.slice(0, 7),
		dryRun: a,
		abortOnConflict: s,
		mergeDriver: l
	}));
	if (g instanceof mb) throw g;
	let _ = await Tx({
		fs: e,
		cache: t,
		gitdir: r,
		message: u.message,
		tree: g,
		parent: [f],
		author: u.author,
		committer: c,
		dryRun: a,
		noUpdateBranch: o
	});
	return n && !a && !o && await aS({
		fs: e,
		dir: n,
		gitdir: r,
		stashCommit: _,
		parentCommit: f,
		wasStaged: !0
	}), _;
}
async function sS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, cache: i = {}, committer: a, dryRun: o = !1, noUpdateBranch: s = !1, abortOnConflict: c = !0, mergeDriver: l }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let u = new rx(e), d = await ax({
			fsp: u,
			dotgit: n
		}), { commit: f } = await Cx({
			fs: u,
			cache: i,
			gitdir: d,
			oid: r
		});
		if (f.parent && f.parent.length > 1) return await oS({
			fs: u,
			cache: i,
			dir: t,
			gitdir: d,
			oid: r,
			dryRun: o,
			noUpdateBranch: s,
			abortOnConflict: c,
			committer: void 0,
			mergeDriver: l
		});
		let p = await xx({
			fs: u,
			gitdir: d,
			committer: a
		});
		if (!p) throw new hb("committer");
		return await oS({
			fs: u,
			cache: i,
			dir: t,
			gitdir: d,
			oid: r,
			dryRun: o,
			noUpdateBranch: s,
			abortOnConflict: c,
			committer: p,
			mergeDriver: l
		});
	} catch (e) {
		throw e.caller = "git.cherryPick", e;
	}
}
var cS = /^refs\/(heads\/|tags\/|remotes\/)?(.*)/;
function lS(e) {
	let t = cS.exec(e);
	return t ? t[1] === "remotes/" && e.endsWith("/HEAD") ? t[2].slice(0, -5) : t[2] : e;
}
async function uS({ fs: e, gitdir: t, fullname: n = !1, test: r = !1 }) {
	let i = await Q.resolve({
		fs: e,
		gitdir: t,
		ref: "HEAD",
		depth: 2
	});
	if (r) try {
		await Q.resolve({
			fs: e,
			gitdir: t,
			ref: i
		});
	} catch {
		return;
	}
	if (i.startsWith("refs/")) return n ? i : lS(i);
}
function dS(e) {
	return e = e.replace(/^git@([^:]+):/, "https://$1/"), e = e.replace(/^ssh:\/\//, "https://"), e;
}
function fS({ username: e = "", password: t = "" }) {
	return `Basic ${Buffer.from(`${e}:${t}`).toString("base64")}`;
}
async function pS(e, t) {
	let n = Fy(e);
	for (;;) {
		let { value: e, done: r } = await n.next();
		if (e && await t(e), r) break;
	}
	n.return && n.return();
}
async function mS(e) {
	let t = 0, n = [];
	await pS(e, (e) => {
		n.push(e), t += e.byteLength;
	});
	let r = new Uint8Array(t), i = 0;
	for (let e of n) r.set(e, i), i += e.byteLength;
	return r;
}
function hS(e) {
	let t = e.match(/^https?:\/\/([^/]+)@/);
	if (t == null) return {
		url: e,
		auth: {}
	};
	t = t[1];
	let [n, r] = t.split(":");
	return e = e.replace(`${t}@`, ""), {
		url: e,
		auth: {
			username: n,
			password: r
		}
	};
}
function gS(e, t) {
	let n = t.toString(16);
	return "0".repeat(e - n.length) + n;
}
var _S = class {
	static flush() {
		return Buffer.from("0000", "utf8");
	}
	static delim() {
		return Buffer.from("0001", "utf8");
	}
	static encode(e) {
		typeof e == "string" && (e = Buffer.from(e));
		let t = gS(4, e.length + 4);
		return Buffer.concat([Buffer.from(t, "utf8"), e]);
	}
	static streamReader(e) {
		let t = new Iy(e);
		return async function() {
			try {
				let e = await t.read(4);
				return e == null ? !0 : (e = parseInt(e.toString("utf8"), 16), e === 0 || e === 1 ? null : await t.read(e - 4) ?? !0);
			} catch (t) {
				return e.error = t, !0;
			}
		};
	}
};
async function vS(e) {
	let t = {}, n;
	for (; n = await e(), n !== !0;) {
		if (n === null) continue;
		n = n.toString("utf8").replace(/\n$/, "");
		let e = n.indexOf("=");
		if (e > -1) {
			let r = n.slice(0, e);
			t[r] = n.slice(e + 1);
		} else t[n] = !0;
	}
	return {
		protocolVersion: 2,
		capabilities2: t
	};
}
async function yS(e, { service: t }) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = _S.streamReader(e), o = await a();
	for (; o === null;) o = await a();
	if (o === !0) throw new ob();
	if (o.includes("version 2")) return vS(a);
	if (o.toString("utf8").replace(/\n$/, "") !== `# service=${t}`) throw new vb(`# service=${t}\\n`, o.toString("utf8"));
	let s = await a();
	for (; s === null;) s = await a();
	if (s === !0) return {
		capabilities: n,
		refs: r,
		symrefs: i
	};
	if (s = s.toString("utf8"), s.includes("version 2")) return vS(a);
	let [c, l] = bS(s, "\0", "\\x00");
	if (l.split(" ").map((e) => n.add(e)), c !== "0000000000000000000000000000000000000000 capabilities^{}") {
		let [e, t] = bS(c, " ", " ");
		for (r.set(t, e);;) {
			let e = await a();
			if (e === !0) break;
			if (e !== null) {
				let [t, n] = bS(e.toString("utf8"), " ", " ");
				r.set(n, t);
			}
		}
	}
	for (let e of n) if (e.startsWith("symref=")) {
		let t = e.match(/symref=([^:]+):(.*)/);
		t.length === 3 && i.set(t[1], t[2]);
	}
	return {
		protocolVersion: 1,
		capabilities: n,
		refs: r,
		symrefs: i
	};
}
function bS(e, t, n) {
	let r = e.trim().split(t);
	if (r.length !== 2) throw new vb(`Two strings separated by '${n}'`, e.toString("utf8"));
	return r;
}
var xS = (e, t) => e.endsWith("?") ? `${e}${t}` : `${e}/${t.replace(/^https?:\/\//, "")}`, SS = (e, t) => {
	(t.username || t.password) && (e.Authorization = fS(t)), t.headers && Object.assign(e, t.headers);
}, CS = async (e) => {
	try {
		let t = Buffer.from(await mS(e.body)), n = t.toString("utf8");
		return {
			preview: n.length < 256 ? n : n.slice(0, 256) + "...",
			response: n,
			data: t
		};
	} catch {
		return {};
	}
}, wS = class {
	static async capabilities() {
		return ["discover", "connect"];
	}
	static async discover({ http: e, onProgress: t, onAuth: n, onAuthSuccess: r, onAuthFailure: i, corsProxy: a, service: o, url: s, headers: c, protocolVersion: l }) {
		let { url: u, auth: d } = hS(s), f = a ? xS(a, u) : u;
		(d.username || d.password) && (c.Authorization = fS(d)), l === 2 && (c["Git-Protocol"] = "version=2");
		let p, m, h = !1;
		do
			if (p = await e.request({
				onProgress: t,
				method: "GET",
				url: `${f}/info/refs?service=${o}`,
				headers: c
			}), m = !1, p.statusCode === 401 || p.statusCode === 203) {
				let e = h ? i : n;
				if (e) {
					if (d = await e(u, {
						...d,
						headers: { ...c }
					}), d && d.cancel) throw new wb();
					d && (SS(c, d), h = !0, m = !0);
				}
			} else p.statusCode === 200 && h && r && await r(u, d);
		while (m);
		if (p.statusCode !== 200) {
			let { response: e } = await CS(p);
			throw new lb(p.statusCode, p.statusMessage, e);
		}
		if (p.headers["content-type"] === `application/x-${o}-advertisement`) {
			let e = await yS(p.body, { service: o });
			return e.auth = d, e;
		} else {
			let { preview: e, response: t, data: n } = await CS(p);
			try {
				let e = await yS([n], { service: o });
				return e.auth = d, e;
			} catch {
				throw new xb(e, t);
			}
		}
	}
	static async connect({ http: e, onProgress: t, corsProxy: n, service: r, url: i, auth: a, body: o, headers: s }) {
		let c = hS(i);
		c && (i = c.url), n && (i = xS(n, i)), s["content-type"] = `application/x-${r}-request`, s.accept = `application/x-${r}-result`, SS(s, a);
		let l = await e.request({
			onProgress: t,
			method: "POST",
			url: `${i}/${r}`,
			body: o,
			headers: s
		});
		if (l.statusCode !== 200) {
			let { response: e } = CS(l);
			throw new lb(l.statusCode, l.statusMessage, e);
		}
		return l;
	}
}, TS = class {
	static getRemoteHelperFor({ url: e }) {
		let t = /* @__PURE__ */ new Map();
		t.set("http", wS), t.set("https", wS);
		let n = ES({ url: e });
		if (!n) throw new Cb(e);
		if (t.has(n.transport)) return t.get(n.transport);
		throw new Sb(e, n.transport, n.transport === "ssh" ? dS(e) : void 0);
	}
};
function ES({ url: e }) {
	if (e.startsWith("git@")) return {
		transport: "ssh",
		address: e
	};
	let t = e.match(/(\w+)(:\/\/|::)(.*)/);
	if (t !== null) {
		if (t[2] === "://") return {
			transport: t[1],
			address: t[0]
		};
		if (t[2] === "::") return {
			transport: t[1],
			address: t[3]
		};
	}
}
var DS = null, OS = class {
	static async read({ fs: e, gitdir: t }) {
		DS === null && (DS = new $_.default());
		let n = Z(t, "shallow"), r = /* @__PURE__ */ new Set();
		return await DS.acquire(n, async function() {
			let t = await e.read(n, { encoding: "utf8" });
			if (t === null || t.trim() === "") return r;
			t.trim().split("\n").map((e) => r.add(e));
		}), r;
	}
	static async write({ fs: e, gitdir: t, oids: n }) {
		DS === null && (DS = new $_.default());
		let r = Z(t, "shallow");
		if (n.size > 0) {
			let t = [...n].join("\n") + "\n";
			await DS.acquire(r, async function() {
				await e.write(r, t, { encoding: "utf8" });
			});
		} else await DS.acquire(r, async function() {
			await e.rm(r);
		});
	}
};
async function kS({ fs: e, gitdir: t, oid: n }) {
	let r = `objects/${n.slice(0, 2)}/${n.slice(2)}`;
	return e.exists(`${t}/${r}`);
}
async function AS({ fs: e, cache: t, gitdir: n, oid: r, getExternalRefDelta: i }) {
	let a = await e.readdir(Z(n, "objects/pack"));
	a = a.filter((e) => e.endsWith(".idx"));
	for (let o of a) {
		let a = await Yy({
			fs: e,
			cache: t,
			filename: `${n}/objects/pack/${o}`,
			getExternalRefDelta: i
		});
		if (a.error) throw new lv(a.error);
		if (a.offsets.has(r)) return !0;
	}
	return !1;
}
async function jS({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content" }) {
	let a = (r) => Qy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), o = await kS({
		fs: e,
		gitdir: n,
		oid: r
	});
	return o ||= await AS({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		getExternalRefDelta: a
	}), o;
}
function MS({ config: e, onAuth: t }) {
	return t && (async (n, r) => {
		let i = r.username || await e.get(`credential.${n}.username`);
		return t(n, i ? {
			...r,
			username: i
		} : r);
	});
}
function NS(e) {
	return e.slice(0, 12).toString("hex") === "5041434b0000000200000000";
}
function PS(e, t) {
	let n = e.map((e) => e.split("=", 1)[0]);
	return t.filter((e) => {
		let t = e.split("=", 1)[0];
		return n.includes(t);
	});
}
var FS = {
	name: "isomorphic-git",
	version: "1.40.0",
	agent: "git/isomorphic-git@1.40.0"
}, IS = class {
	constructor() {
		this._queue = [];
	}
	write(e) {
		if (this._ended) throw Error("You cannot write to a FIFO that has already been ended!");
		if (this._waiting) {
			let t = this._waiting;
			this._waiting = null, t({ value: e });
		} else this._queue.push(e);
	}
	end() {
		if (this._ended = !0, this._waiting) {
			let e = this._waiting;
			this._waiting = null, e({ done: !0 });
		}
	}
	destroy(e) {
		this.error = e, this.end();
	}
	async next() {
		if (this._queue.length > 0) return { value: this._queue.shift() };
		if (this._ended) return { done: !0 };
		if (this._waiting) throw Error("You cannot call read until the previous call to read has returned!");
		return new Promise((e) => {
			this._waiting = e;
		});
	}
};
function LS(e) {
	let t = e.indexOf("\r"), n = e.indexOf("\n");
	return t === -1 && n === -1 ? -1 : t === -1 ? n + 1 : n === -1 ? t + 1 : n === t + 1 ? n + 1 : Math.min(t, n) + 1;
}
function RS(e) {
	let t = new IS(), n = "";
	return (async () => {
		await pS(e, (e) => {
			for (e = e.toString("utf8"), n += e;;) {
				let e = LS(n);
				if (e === -1) break;
				t.write(n.slice(0, e)), n = n.slice(e);
			}
		}), n.length > 0 && t.write(n), t.end();
	})(), t;
}
var zS = class {
	static demux(e) {
		let t = _S.streamReader(e), n = new IS(), r = new IS(), i = new IS(), a = async function() {
			let o = await t();
			if (o === null) return a();
			if (o === !0) {
				n.end(), i.end(), e.error ? r.destroy(e.error) : r.end();
				return;
			}
			switch (o[0]) {
				case 1:
					r.write(o.slice(1));
					break;
				case 2:
					i.write(o.slice(1));
					break;
				case 3: {
					let e = o.slice(1);
					i.write(e), n.end(), i.end(), r.destroy(Error(e.toString("utf8")));
					return;
				}
				default: n.write(o);
			}
			a();
		};
		return a(), {
			packetlines: n,
			packfile: r,
			progress: i
		};
	}
};
async function BS(e) {
	let { packetlines: t, packfile: n, progress: r } = zS.demux(e), i = [], a = [], o = [], s = !1, c = !1;
	return new Promise((l, u) => {
		pS(t, (t) => {
			let d = t.toString("utf8").trim();
			if (d.startsWith("shallow")) {
				let e = d.slice(-41).trim();
				e.length !== 40 && u(new Uv(e)), i.push(e);
			} else if (d.startsWith("unshallow")) {
				let e = d.slice(-41).trim();
				e.length !== 40 && u(new Uv(e)), a.push(e);
			} else if (d.startsWith("ACK")) {
				let [, e, t] = d.split(" ");
				o.push({
					oid: e,
					status: t
				}), t || (c = !0);
			} else d.startsWith("NAK") ? (s = !0, c = !0) : (c = !0, s = !0);
			c && (e.error ? u(e.error) : l({
				shallows: i,
				unshallows: a,
				acks: o,
				nak: s,
				packfile: n,
				progress: r
			}));
		}).finally(() => {
			c || (e.error ? u(e.error) : l({
				shallows: i,
				unshallows: a,
				acks: o,
				nak: s,
				packfile: n,
				progress: r
			}));
		});
	});
}
function VS({ capabilities: e = [], wants: t = [], haves: n = [], shallows: r = [], depth: i = null, since: a = null, exclude: o = [] }) {
	let s = [];
	t = [...new Set(t)];
	let c = ` ${e.join(" ")}`;
	for (let e of t) s.push(_S.encode(`want ${e}${c}\n`)), c = "";
	for (let e of r) s.push(_S.encode(`shallow ${e}\n`));
	i !== null && s.push(_S.encode(`deepen ${i}\n`)), a !== null && s.push(_S.encode(`deepen-since ${Math.floor(a.valueOf() / 1e3)}\n`));
	for (let e of o) s.push(_S.encode(`deepen-not ${e}\n`));
	s.push(_S.flush());
	for (let e of n) s.push(_S.encode(`have ${e}\n`));
	return s.push(_S.encode("done\n")), s;
}
async function HS({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, gitdir: c, ref: l, remoteRef: u, remote: d, url: f, corsProxy: p, depth: m = null, since: h = null, exclude: g = [], relative: _ = !1, tags: v = !1, singleBranch: y = !1, headers: b = {}, prune: x = !1, pruneTags: S = !1 }) {
	let C = l || await uS({
		fs: e,
		gitdir: c,
		test: !0
	}), w = await gy.get({
		fs: e,
		gitdir: c
	}), T = d || C && await w.get(`branch.${C}.remote`) || "origin", E = f || await w.get(`remote.${T}.url`);
	if (E === void 0) throw new gb("remote OR url");
	let ee = u || C && await w.get(`branch.${C}.merge`) || l || "HEAD";
	p === void 0 && (p = await w.get("http.corsProxy"));
	let te = TS.getRemoteHelperFor({ url: E }), ne = await te.discover({
		http: n,
		onAuth: MS({
			config: w,
			onAuth: a
		}),
		onAuthSuccess: o,
		onAuthFailure: MS({
			config: w,
			onAuth: s
		}),
		corsProxy: p,
		service: "git-upload-pack",
		url: E,
		headers: b,
		protocolVersion: 1
	}), re = ne.auth, D = ne.refs;
	if (D.size === 0) return {
		defaultBranch: null,
		fetchHead: null,
		fetchHeadDescription: null
	};
	if (m !== null && !ne.capabilities.has("shallow")) throw new bb("shallow", "depth");
	if (h !== null && !ne.capabilities.has("deepen-since")) throw new bb("deepen-since", "since");
	if (g.length > 0 && !ne.capabilities.has("deepen-not")) throw new bb("deepen-not", "exclude");
	if (_ === !0 && !ne.capabilities.has("deepen-relative")) throw new bb("deepen-relative", "relative");
	let { oid: O, fullref: k } = Q.resolveAgainstMap({
		ref: ee,
		map: D
	});
	for (let e of D.keys()) e === k || e === "HEAD" || e.startsWith("refs/heads/") || v && e.startsWith("refs/tags/") || D.delete(e);
	let A = PS([...ne.capabilities], [
		"multi_ack_detailed",
		"no-done",
		"side-band-64k",
		"ofs-delta",
		`agent=${FS.agent}`
	]);
	_ && A.push("deepen-relative");
	let ie = y ? [O] : D.values(), ae = y ? [C] : await Q.listRefs({
		fs: e,
		gitdir: c,
		filepath: "refs"
	}), oe = [];
	for (let n of ae) try {
		n = await Q.expand({
			fs: e,
			gitdir: c,
			ref: n
		});
		let r = await Q.resolve({
			fs: e,
			gitdir: c,
			ref: n
		});
		await jS({
			fs: e,
			cache: t,
			gitdir: c,
			oid: r
		}) && oe.push(r);
	} catch {}
	oe = [...new Set(oe)];
	let se = await OS.read({
		fs: e,
		gitdir: c
	}), j = ne.capabilities.has("shallow") ? [...se] : [], ce = VS({
		capabilities: A,
		wants: ie,
		haves: oe,
		shallows: j,
		depth: m,
		since: h,
		exclude: g
	}), M = Buffer.from(await mS(ce)), N = await te.connect({
		http: n,
		onProgress: r,
		corsProxy: p,
		service: "git-upload-pack",
		url: E,
		auth: re,
		body: [M],
		headers: b
	}), P = await BS(N.body);
	N.headers && (P.headers = N.headers);
	for (let n of P.shallows) if (!se.has(n)) try {
		let { object: r } = await Qy({
			fs: e,
			cache: t,
			gitdir: c,
			oid: n
		}), i = new zb(r), a = await Promise.all(i.headers().parent.map((n) => jS({
			fs: e,
			cache: t,
			gitdir: c,
			oid: n
		})));
		a.length === 0 || a.every((e) => e) || se.add(n);
	} catch {
		se.add(n);
	}
	for (let e of P.unshallows) se.delete(e);
	if (await OS.write({
		fs: e,
		gitdir: c,
		oids: se
	}), y) {
		let t = /* @__PURE__ */ new Map([[k, O]]), n = /* @__PURE__ */ new Map(), r = 10, i = k;
		for (; r--;) {
			let e = ne.symrefs.get(i);
			if (e === void 0) break;
			n.set(i, e), i = e;
		}
		let a = D.get(i);
		a && t.set(i, a);
		let { pruned: o } = await Q.updateRemoteRefs({
			fs: e,
			gitdir: c,
			remote: T,
			refs: t,
			symrefs: n,
			tags: v,
			prune: x
		});
		x && (P.pruned = o);
	} else {
		let { pruned: t } = await Q.updateRemoteRefs({
			fs: e,
			gitdir: c,
			remote: T,
			refs: D,
			symrefs: ne.symrefs,
			tags: v,
			prune: x,
			pruneTags: S
		});
		x && (P.pruned = t);
	}
	if (P.HEAD = ne.symrefs.get("HEAD"), P.HEAD === void 0) {
		let { oid: e } = Q.resolveAgainstMap({
			ref: "HEAD",
			map: D
		});
		for (let [t, n] of D.entries()) if (t !== "HEAD" && n === e) {
			P.HEAD = t;
			break;
		}
	}
	P.FETCH_HEAD = {
		oid: O,
		description: `${k.startsWith("refs/tags") ? "tag" : "branch"} '${lS(k)}' of ${E}`
	}, (r || i) && pS(RS(P.progress), async (e) => {
		if (i && await i(e), r) {
			let t = e.match(/([^:]*).*\((\d+?)\/(\d+?)\)/);
			t && await r({
				phase: t[1].trim(),
				loaded: parseInt(t[2], 10),
				total: parseInt(t[3], 10)
			});
		}
	});
	let F = Buffer.from(await mS(P.packfile));
	if (N.body.error) throw N.body.error;
	let le = F.slice(-20).toString("hex"), ue = {
		defaultBranch: P.HEAD,
		fetchHead: P.FETCH_HEAD.oid,
		fetchHeadDescription: P.FETCH_HEAD.description
	};
	if (P.headers && (ue.headers = P.headers), x && (ue.pruned = P.pruned), le !== "" && !NS(F)) {
		ue.packfile = `objects/pack/pack-${le}.pack`;
		let n = Z(c, ue.packfile);
		await e.write(n, F);
		let i = await Ky.fromPack({
			pack: F,
			getExternalRefDelta: (n) => Qy({
				fs: e,
				cache: t,
				gitdir: c,
				oid: n
			}),
			onProgress: r
		});
		await e.write(n.replace(/\.pack$/, ".idx"), await i.toBuffer());
	}
	return ue;
}
async function US({ fs: e, bare: t = !1, dir: n, gitdir: r = t ? n : Z(n, ".git"), defaultBranch: i = "master" }) {
	if (await e.exists(r + "/config")) return;
	let a = [
		"hooks",
		"info",
		"objects/info",
		"objects/pack",
		"refs/heads",
		"refs/tags"
	];
	a = a.map((e) => r + "/" + e);
	for (let t of a) await e.mkdir(t);
	await e.write(r + "/config", `[core]
	repositoryformatversion = 0
	filemode = false
\tbare = ${t}\n` + (t ? "" : "	logallrefupdates = true\n") + "	symlinks = false\n	ignorecase = true\n"), await e.write(r + "/HEAD", `ref: refs/heads/${i}\n`);
}
async function WS({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, onPostCheckout: c, dir: l, gitdir: u, url: d, corsProxy: f, ref: p, remote: m, depth: h, since: g, exclude: _, relative: v, singleBranch: y, noCheckout: b, noTags: x, headers: S, nonBlocking: C, batchSize: w = 100 }) {
	try {
		if (await US({
			fs: e,
			gitdir: u
		}), await Fx({
			fs: e,
			gitdir: u,
			remote: m,
			url: d,
			force: !1
		}), f) {
			let t = await gy.get({
				fs: e,
				gitdir: u
			});
			await t.set("http.corsProxy", f), await gy.save({
				fs: e,
				gitdir: u,
				config: t
			});
		}
		let { defaultBranch: T, fetchHead: E } = await HS({
			fs: e,
			cache: t,
			http: n,
			onProgress: r,
			onMessage: i,
			onAuth: a,
			onAuthSuccess: o,
			onAuthFailure: s,
			gitdir: u,
			ref: p,
			remote: m,
			corsProxy: f,
			depth: h,
			since: g,
			exclude: _,
			relative: v,
			singleBranch: y,
			headers: S,
			tags: !x
		});
		if (E === null) return;
		p ||= T, p = p.replace("refs/heads/", ""), await Ux({
			fs: e,
			cache: t,
			onProgress: r,
			onPostCheckout: c,
			dir: l,
			gitdir: u,
			ref: p,
			remote: m,
			noCheckout: b,
			nonBlocking: C,
			batchSize: w
		});
	} catch (t) {
		throw await e.rmdir(u, {
			recursive: !0,
			maxRetries: 10
		}).catch(() => void 0), t;
	}
}
async function GS({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, onPostCheckout: s, dir: c, gitdir: l = Z(c, ".git"), url: u, corsProxy: d = void 0, ref: f = void 0, remote: p = "origin", depth: m = void 0, since: h = void 0, exclude: g = [], relative: _ = !1, singleBranch: v = !1, noCheckout: y = !1, noTags: b = !1, headers: x = {}, cache: S = {}, nonBlocking: C = !1, batchSize: w = 100 }) {
	try {
		$("fs", e), $("http", t), $("gitdir", l), y || $("dir", c), $("url", u);
		let T = new rx(e);
		return await WS({
			fs: T,
			cache: S,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			onPostCheckout: s,
			dir: c,
			gitdir: await ax({
				fsp: T,
				dotgit: l
			}),
			url: u,
			corsProxy: d,
			ref: f,
			remote: p,
			depth: m,
			since: h,
			exclude: g,
			relative: _,
			singleBranch: v,
			noCheckout: y,
			noTags: b,
			headers: x,
			nonBlocking: C,
			batchSize: w
		});
	} catch (e) {
		throw e.caller = "git.clone", e;
	}
}
async function KS({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), message: i, author: a, committer: o, signingKey: s, amend: c = !1, dryRun: l = !1, noUpdateBranch: u = !1, disallowEmpty: d = !1, ref: f, parent: p, tree: m, cache: h = {} }) {
	try {
		$("fs", e), c || $("message", i), s && $("onSign", t);
		let n = new rx(e);
		return await Tx({
			fs: n,
			cache: h,
			onSign: t,
			gitdir: await ax({
				fsp: n,
				dotgit: r
			}),
			message: i,
			author: a,
			committer: o,
			signingKey: s,
			amend: c,
			dryRun: l,
			noUpdateBranch: u,
			disallowEmpty: d,
			ref: f,
			parent: p,
			tree: m
		});
	} catch (e) {
		throw e.caller = "git.commit", e;
	}
}
async function qS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), fullname: r = !1, test: i = !1 }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new rx(e);
		return await uS({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			fullname: r,
			test: i
		});
	} catch (e) {
		throw e.caller = "git.currentBranch", e;
	}
}
async function JS({ fs: e, gitdir: t, ref: n }) {
	if (n = n.startsWith("refs/heads/") ? n : `refs/heads/${n}`, !await Q.exists({
		fs: e,
		gitdir: t,
		ref: n
	})) throw new Vv(n);
	let r = await Q.expand({
		fs: e,
		gitdir: t,
		ref: n
	});
	if (r === await uS({
		fs: e,
		gitdir: t,
		fullname: !0
	})) {
		let n = await Q.resolve({
			fs: e,
			gitdir: t,
			ref: r
		});
		await Q.writeRef({
			fs: e,
			gitdir: t,
			ref: "HEAD",
			value: n
		});
	}
	await Q.deleteRef({
		fs: e,
		gitdir: t,
		ref: r
	});
	let i = lS(n), a = await gy.get({
		fs: e,
		gitdir: t
	});
	await a.deleteSection("branch", i), await gy.save({
		fs: e,
		gitdir: t,
		config: a
	});
}
async function YS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r }) {
	try {
		$("fs", e), $("ref", r);
		let t = new rx(e);
		return await JS({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.deleteBranch", e;
	}
}
async function XS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r }) {
	try {
		$("fs", e), $("ref", r);
		let t = new rx(e), i = await ax({
			fsp: t,
			dotgit: n
		});
		await Q.deleteRef({
			fs: t,
			gitdir: i,
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.deleteRef", e;
	}
}
async function ZS({ fs: e, gitdir: t, remote: n }) {
	let r = await gy.get({
		fs: e,
		gitdir: t
	});
	await r.deleteSection("remote", n), await gy.save({
		fs: e,
		gitdir: t,
		config: r
	});
}
async function QS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), remote: r }) {
	try {
		$("fs", e), $("remote", r);
		let t = new rx(e);
		return await ZS({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			remote: r
		});
	} catch (e) {
		throw e.caller = "git.deleteRemote", e;
	}
}
async function $S({ fs: e, gitdir: t, ref: n }) {
	n = n.startsWith("refs/tags/") ? n : `refs/tags/${n}`, await Q.deleteRef({
		fs: e,
		gitdir: t,
		ref: n
	});
}
async function eC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r }) {
	try {
		$("fs", e), $("ref", r);
		let t = new rx(e);
		return await $S({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.deleteTag", e;
	}
}
async function tC({ fs: e, gitdir: t, oid: n }) {
	let r = n.slice(0, 2);
	return (await e.readdir(`${t}/objects/${r}`)).map((e) => `${r}${e}`).filter((e) => e.startsWith(n));
}
async function nC({ fs: e, cache: t, gitdir: n, oid: r, getExternalRefDelta: i }) {
	let a = [], o = await e.readdir(Z(n, "objects/pack"));
	o = o.filter((e) => e.endsWith(".idx"));
	for (let s of o) {
		let o = await Yy({
			fs: e,
			cache: t,
			filename: `${n}/objects/pack/${s}`,
			getExternalRefDelta: i
		});
		if (o.error) throw new lv(o.error);
		for (let e of o.offsets.keys()) e.startsWith(r) && a.push(e);
	}
	return a;
}
async function rC({ fs: e, cache: t, gitdir: n, oid: r }) {
	let i = (r) => Qy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), a = await tC({
		fs: e,
		gitdir: n,
		oid: r
	}), o = await nC({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		getExternalRefDelta: i
	});
	for (let e of o) a.indexOf(e) === -1 && a.push(e);
	if (a.length === 1) return a[0];
	throw a.length > 1 ? new eb("oids", r, a) : new Vv(`an object matching "${r}"`);
}
async function iC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new rx(e);
		return await rC({
			fs: t,
			cache: i,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.expandOid", e;
	}
}
async function aC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new rx(e), i = await ax({
			fsp: t,
			dotgit: n
		});
		return await Q.expand({
			fs: t,
			gitdir: i,
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.expandRef", e;
	}
}
async function oC({ fs: e, cache: t, gitdir: n, oids: r }) {
	let i = {}, a = r.length, o = r.map((e, t) => ({
		index: t,
		oid: e
	}));
	for (; o.length;) {
		let r = /* @__PURE__ */ new Set();
		for (let { oid: e, index: t } of o) i[e] || (i[e] = /* @__PURE__ */ new Set()), i[e].add(t), i[e].size === a && r.add(e);
		if (r.size > 0) return [...r];
		let s = /* @__PURE__ */ new Map();
		for (let { oid: r, index: a } of o) try {
			let { object: o } = await Qy({
				fs: e,
				cache: t,
				gitdir: n,
				oid: r
			}), { parent: c } = zb.from(o).parseHeaders();
			for (let e of c) (!i[e] || !i[e].has(a)) && s.set(e + ":" + a, {
				oid: e,
				index: a
			});
		} catch {}
		o = Array.from(s.values());
	}
	return [];
}
async function sC({ fs: e, cache: t, dir: n, gitdir: r, ours: i, theirs: a, fastForward: o = !0, fastForwardOnly: s = !1, dryRun: c = !1, noUpdateBranch: l = !1, abortOnConflict: u = !0, message: d, author: f, committer: p, signingKey: m, onSign: h, mergeDriver: g, allowUnrelatedHistories: _ = !1 }) {
	i === void 0 && (i = await uS({
		fs: e,
		gitdir: r,
		fullname: !0
	})), i = await Q.expand({
		fs: e,
		gitdir: r,
		ref: i
	}), a = await Q.expand({
		fs: e,
		gitdir: r,
		ref: a
	});
	let v = await Q.resolve({
		fs: e,
		gitdir: r,
		ref: i
	}), y = await Q.resolve({
		fs: e,
		gitdir: r,
		ref: a
	}), b = await oC({
		fs: e,
		cache: t,
		gitdir: r,
		oids: [v, y]
	});
	if (b.length !== 1) if (b.length === 0 && _) b.push("4b825dc642cb6eb9a060e54bf8d69288fbee4904");
	else throw new pb();
	let x = b[0];
	if (x === y) return {
		oid: v,
		alreadyMerged: !0
	};
	if (o && x === v) return !c && !l && await Q.writeRef({
		fs: e,
		gitdir: r,
		ref: i,
		value: y
	}), {
		oid: y,
		fastForward: !0
	};
	{
		if (s) throw new sb();
		let o = await Nv.acquire({
			fs: e,
			gitdir: r,
			cache: t,
			allowUnmerged: !1
		}, async (o) => Zx({
			fs: e,
			cache: t,
			dir: n,
			gitdir: r,
			index: o,
			ourOid: v,
			theirOid: y,
			baseOid: x,
			ourName: lS(i),
			baseName: "base",
			theirName: lS(a),
			dryRun: c,
			abortOnConflict: u,
			mergeDriver: g
		}));
		if (o instanceof mb) throw o;
		return d ||= `Merge branch '${lS(a)}' into ${lS(i)}`, {
			oid: await Tx({
				fs: e,
				cache: t,
				gitdir: r,
				message: d,
				ref: i,
				tree: o,
				parent: [v, y],
				author: f,
				committer: p,
				signingKey: m,
				onSign: h,
				dryRun: c,
				noUpdateBranch: l
			}),
			tree: o,
			mergeCommit: !0
		};
	}
}
async function cC({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, dir: c, gitdir: l, ref: u, url: d, remote: f, remoteRef: p, prune: m, pruneTags: h, fastForward: g, fastForwardOnly: _, corsProxy: v, singleBranch: y, headers: b, author: x, committer: S, signingKey: C }) {
	try {
		if (!u) {
			let t = await uS({
				fs: e,
				gitdir: l
			});
			if (!t) throw new gb("ref");
			u = t;
		}
		let { fetchHead: w, fetchHeadDescription: T } = await HS({
			fs: e,
			cache: t,
			http: n,
			onProgress: r,
			onMessage: i,
			onAuth: a,
			onAuthSuccess: o,
			onAuthFailure: s,
			gitdir: l,
			corsProxy: v,
			ref: u,
			url: d,
			remote: f,
			remoteRef: p,
			singleBranch: y,
			headers: b,
			prune: m,
			pruneTags: h
		});
		await sC({
			fs: e,
			cache: t,
			gitdir: l,
			ours: u,
			theirs: w,
			fastForward: g,
			fastForwardOnly: _,
			message: `Merge ${T}`,
			author: x,
			committer: S,
			signingKey: C,
			dryRun: !1,
			noUpdateBranch: !1
		}), await Ux({
			fs: e,
			cache: t,
			onProgress: r,
			dir: c,
			gitdir: l,
			ref: u,
			remote: f,
			noCheckout: !1
		});
	} catch (e) {
		throw e.caller = "git.pull", e;
	}
}
async function lC({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Z(s, ".git"), ref: l, url: u, remote: d, remoteRef: f, corsProxy: p, singleBranch: m, headers: h = {}, cache: g = {} }) {
	try {
		$("fs", e), $("http", t), $("gitdir", c);
		let _ = {
			name: "",
			email: "",
			timestamp: Date.now(),
			timezoneOffset: 0
		}, v = new rx(e);
		return await cC({
			fs: v,
			cache: g,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			dir: s,
			gitdir: await ax({
				fsp: v,
				dotgit: c
			}),
			ref: l,
			url: u,
			remote: d,
			remoteRef: f,
			fastForwardOnly: !0,
			corsProxy: p,
			singleBranch: m,
			headers: h,
			author: _,
			committer: _
		});
	} catch (e) {
		throw e.caller = "git.fastForward", e;
	}
}
async function uC({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Z(s, ".git"), ref: l, remote: u, remoteRef: d, url: f, corsProxy: p, depth: m = null, since: h = null, exclude: g = [], relative: _ = !1, tags: v = !1, singleBranch: y = !1, headers: b = {}, prune: x = !1, pruneTags: S = !1, cache: C = {} }) {
	try {
		$("fs", e), $("http", t), $("gitdir", c);
		let s = new rx(e);
		return await HS({
			fs: s,
			cache: C,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			gitdir: await ax({
				fsp: s,
				dotgit: c
			}),
			ref: l,
			remote: u,
			remoteRef: d,
			url: f,
			corsProxy: p,
			depth: m,
			since: h,
			exclude: g,
			relative: _,
			tags: v,
			singleBranch: y,
			headers: b,
			prune: x,
			pruneTags: S
		});
	} catch (e) {
		throw e.caller = "git.fetch", e;
	}
}
async function dC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oids: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oids", r);
		let t = new rx(e);
		return await oC({
			fs: t,
			cache: i,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			oids: r
		});
	} catch (e) {
		throw e.caller = "git.findMergeBase", e;
	}
}
async function fC({ fs: e, filepath: t }) {
	if (await e.exists(Z(t, ".git"))) return t;
	{
		let n = Fv(t);
		if (n === t) throw new Vv(`git root for ${t}`);
		return fC({
			fs: e,
			filepath: n
		});
	}
}
async function pC({ fs: e, filepath: t }) {
	try {
		return $("fs", e), $("filepath", t), await fC({
			fs: new rx(e),
			filepath: t
		});
	} catch (e) {
		throw e.caller = "git.findRoot", e;
	}
}
async function mC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), path: r }) {
	try {
		$("fs", e), $("gitdir", n), $("path", r);
		let t = new rx(e);
		return await vx({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			path: r
		});
	} catch (e) {
		throw e.caller = "git.getConfig", e;
	}
}
async function hC({ fs: e, gitdir: t, path: n }) {
	return (await gy.get({
		fs: e,
		gitdir: t
	})).getall(n);
}
async function gC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), path: r }) {
	try {
		$("fs", e), $("gitdir", n), $("path", r);
		let t = new rx(e);
		return await hC({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			path: r
		});
	} catch (e) {
		throw e.caller = "git.getConfigAll", e;
	}
}
async function _C({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1 }) {
	try {
		$("http", e), $("url", a);
		let c = await TS.getRemoteHelperFor({ url: a }).discover({
			http: e,
			onAuth: t,
			onAuthSuccess: n,
			onAuthFailure: r,
			corsProxy: i,
			service: s ? "git-receive-pack" : "git-upload-pack",
			url: a,
			headers: o,
			protocolVersion: 1
		}), l = { capabilities: [...c.capabilities] };
		for (let [e, t] of c.refs) {
			let n = e.split("/"), r = n.pop(), i = l;
			for (let e of n) i[e] = i[e] || {}, i = i[e];
			i[r] = t;
		}
		for (let [e, t] of c.symrefs) {
			let n = e.split("/"), r = n.pop(), i = l;
			for (let e of n) i[e] = i[e] || {}, i = i[e];
			i[r] = t;
		}
		return l;
	} catch (e) {
		throw e.caller = "git.getRemoteInfo", e;
	}
}
function vC(e, t, n, r) {
	let i = [];
	for (let [a, o] of e.refs) {
		if (t && !a.startsWith(t)) continue;
		if (a.endsWith("^{}")) {
			if (r) {
				let e = a.replace("^{}", ""), t = i[i.length - 1], n = t.ref === e ? t : i.find((t) => t.ref === e);
				if (n === void 0) throw Error("I did not expect this to happen");
				n.peeled = o;
			}
			continue;
		}
		let s = {
			ref: a,
			oid: o
		};
		n && e.symrefs.has(a) && (s.target = e.symrefs.get(a)), i.push(s);
	}
	return i;
}
async function yC({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1, protocolVersion: c = 2 }) {
	try {
		$("http", e), $("url", a);
		let l = await TS.getRemoteHelperFor({ url: a }).discover({
			http: e,
			onAuth: t,
			onAuthSuccess: n,
			onAuthFailure: r,
			corsProxy: i,
			service: s ? "git-receive-pack" : "git-upload-pack",
			url: a,
			headers: o,
			protocolVersion: c
		});
		if (l.protocolVersion === 2) return {
			protocolVersion: l.protocolVersion,
			capabilities: l.capabilities2
		};
		let u = {};
		for (let e of l.capabilities) {
			let [t, n] = e.split("=");
			n ? u[t] = n : u[t] = !0;
		}
		return {
			protocolVersion: 1,
			capabilities: u,
			refs: vC(l, void 0, !0, !0)
		};
	} catch (e) {
		throw e.caller = "git.getRemoteInfo2", e;
	}
}
async function bC({ type: e, object: t, format: n = "content", oid: r = void 0 }) {
	return n !== "deflated" && (n !== "wrapped" && (t = Oy.wrap({
		type: e,
		object: t
	})), r = await bv(t)), {
		oid: r,
		object: t
	};
}
async function xC({ object: e }) {
	try {
		$("object", e), typeof e == "string" ? e = Buffer.from(e, "utf8") : e instanceof Uint8Array || (e = new Uint8Array(e));
		let t = "blob", { oid: n, object: r } = await bC({
			type: t,
			format: "content",
			object: e
		});
		return {
			oid: n,
			type: t,
			object: r,
			format: "wrapped"
		};
	} catch (e) {
		throw e.caller = "git.hashBlob", e;
	}
}
async function SC({ fs: e, cache: t, onProgress: n, dir: r, gitdir: i, filepath: a }) {
	try {
		a = Z(r, a);
		let o = await e.read(a), s = await Ky.fromPack({
			pack: o,
			getExternalRefDelta: (n) => Qy({
				fs: e,
				cache: t,
				gitdir: i,
				oid: n
			}),
			onProgress: n
		});
		return await e.write(a.replace(/\.pack$/, ".idx"), await s.toBuffer()), { oids: [...s.hashes] };
	} catch (e) {
		throw e.caller = "git.indexPack", e;
	}
}
async function CC({ fs: e, onProgress: t, dir: n, gitdir: r = Z(n, ".git"), filepath: i, cache: a = {} }) {
	try {
		$("fs", e), $("dir", n), $("gitdir", n), $("filepath", i);
		let o = new rx(e);
		return await SC({
			fs: o,
			cache: a,
			onProgress: t,
			dir: n,
			gitdir: await ax({
				fsp: o,
				dotgit: r
			}),
			filepath: i
		});
	} catch (e) {
		throw e.caller = "git.indexPack", e;
	}
}
async function wC({ fs: e, bare: t = !1, dir: n, gitdir: r = t ? n : Z(n, ".git"), defaultBranch: i = "master" }) {
	try {
		$("fs", e), $("gitdir", r), t || $("dir", n);
		let a = new rx(e);
		return await US({
			fs: a,
			bare: t,
			dir: n,
			gitdir: await ax({
				fsp: a,
				dotgit: r
			}),
			defaultBranch: i
		});
	} catch (e) {
		throw e.caller = "git.init", e;
	}
}
async function TC({ fs: e, cache: t, gitdir: n, oid: r, ancestor: i, depth: a }) {
	let o = await OS.read({
		fs: e,
		gitdir: n
	});
	if (!r) throw new gb("oid");
	if (!i) throw new gb("ancestor");
	if (r === i) return !1;
	let s = [r], c = /* @__PURE__ */ new Set(), l = 0;
	for (; s.length;) {
		if (l++ === a) throw new fb(a);
		let r = s.shift(), { type: u, object: d } = await Qy({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r
		});
		if (u !== "commit") throw new Hv(r, u, "commit");
		let f = zb.from(d).parse();
		for (let e of f.parent) if (e === i) return !0;
		if (!o.has(r)) for (let e of f.parent) c.has(e) || (s.push(e), c.add(e));
	}
	return !1;
}
async function EC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, ancestor: i, depth: a = -1, cache: o = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r), $("ancestor", i);
		let t = new rx(e);
		return await TC({
			fs: t,
			cache: o,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			oid: r,
			ancestor: i,
			depth: a
		});
	} catch (e) {
		throw e.caller = "git.isDescendent", e;
	}
}
async function DC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r }) {
	try {
		$("fs", e), $("dir", t), $("gitdir", n), $("filepath", r);
		let i = new rx(e), a = await ax({
			fsp: i,
			dotgit: n
		});
		return cx.isIgnored({
			fs: i,
			dir: t,
			gitdir: a,
			filepath: r
		});
	} catch (e) {
		throw e.caller = "git.isIgnored", e;
	}
}
async function OC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), remote: r }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new rx(e), i = await ax({
			fsp: t,
			dotgit: n
		});
		return Q.listBranches({
			fs: t,
			gitdir: i,
			remote: r
		});
	} catch (e) {
		throw e.caller = "git.listBranches", e;
	}
}
async function kC({ fs: e, gitdir: t, ref: n, cache: r }) {
	if (n) {
		let i = await Q.resolve({
			gitdir: t,
			fs: e,
			ref: n
		}), a = [];
		return await AC({
			fs: e,
			cache: r,
			gitdir: t,
			oid: i,
			filenames: a,
			prefix: ""
		}), a;
	} else return Nv.acquire({
		fs: e,
		gitdir: t,
		cache: r
	}, async function(e) {
		return e.entries.map((e) => e.path);
	});
}
async function AC({ fs: e, cache: t, gitdir: n, oid: r, filenames: i, prefix: a }) {
	let { tree: o } = await kx({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	for (let r of o) r.type === "tree" ? await AC({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r.oid,
		filenames: i,
		prefix: Z(a, r.path)
	}) : i.push(Z(a, r.path));
}
async function jC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new rx(e);
		return await kC({
			fs: t,
			cache: i,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.listFiles", e;
	}
}
async function MC({ fs: e, cache: t, gitdir: n, ref: r }) {
	let i;
	try {
		i = await Q.resolve({
			gitdir: n,
			fs: e,
			ref: r
		});
	} catch (e) {
		if (e instanceof Vv) return [];
	}
	return (await kx({
		fs: e,
		cache: t,
		gitdir: n,
		oid: i
	})).tree.map((e) => ({
		target: e.path,
		note: e.oid
	}));
}
async function NC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r = "refs/notes/commits", cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new rx(e);
		return await MC({
			fs: t,
			cache: i,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.listNotes", e;
	}
}
async function PC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new rx(e), i = await ax({
			fsp: t,
			dotgit: n
		});
		return Q.listRefs({
			fs: t,
			gitdir: i,
			filepath: r
		});
	} catch (e) {
		throw e.caller = "git.listRefs", e;
	}
}
async function FC({ fs: e, gitdir: t }) {
	let n = await gy.get({
		fs: e,
		gitdir: t
	}), r = await n.getSubsections("remote");
	return Promise.all(r.map(async (e) => ({
		remote: e,
		url: await n.get(`remote.${e}.url`)
	})));
}
async function IC({ fs: e, dir: t, gitdir: n = Z(t, ".git") }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new rx(e);
		return await FC({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			})
		});
	} catch (e) {
		throw e.caller = "git.listRemotes", e;
	}
}
async function LC(e) {
	let t = _S.streamReader(e), n = [], r;
	for (; r = await t(), r !== !0;) {
		if (r === null) continue;
		r = r.toString("utf8").replace(/\n$/, "");
		let [e, t, ...i] = r.split(" "), a = {
			ref: t,
			oid: e
		};
		for (let e of i) {
			let [t, n] = e.split(":");
			t === "symref-target" ? a.target = n : t === "peeled" && (a.peeled = n);
		}
		n.push(a);
	}
	return n;
}
async function RC({ prefix: e, symrefs: t, peelTags: n }) {
	let r = [];
	return r.push(_S.encode("command=ls-refs\n")), r.push(_S.encode(`agent=${FS.agent}\n`)), (n || t || e) && r.push(_S.delim()), n && r.push(_S.encode("peel")), t && r.push(_S.encode("symrefs")), e && r.push(_S.encode(`ref-prefix ${e}`)), r.push(_S.flush()), r;
}
async function zC({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1, protocolVersion: c = 2, prefix: l, symrefs: u, peelTags: d }) {
	try {
		$("http", e), $("url", a);
		let f = await wS.discover({
			http: e,
			onAuth: t,
			onAuthSuccess: n,
			onAuthFailure: r,
			corsProxy: i,
			service: s ? "git-receive-pack" : "git-upload-pack",
			url: a,
			headers: o,
			protocolVersion: c
		});
		if (f.protocolVersion === 1) return vC(f, l, u, d);
		let p = await RC({
			prefix: l,
			symrefs: u,
			peelTags: d
		});
		return LC((await wS.connect({
			http: e,
			auth: f.auth,
			headers: o,
			corsProxy: i,
			service: s ? "git-receive-pack" : "git-upload-pack",
			url: a,
			body: p
		})).body);
	} catch (e) {
		throw e.caller = "git.listServerRefs", e;
	}
}
async function BC({ fs: e, dir: t, gitdir: n = Z(t, ".git") }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new rx(e), r = await ax({
			fsp: t,
			dotgit: n
		});
		return Q.listTags({
			fs: t,
			gitdir: r
		});
	} catch (e) {
		throw e.caller = "git.listTags", e;
	}
}
function VC(e, t) {
	return e.committer.timestamp - t.committer.timestamp;
}
var HC = "e69de29bb2d1d6434b8b29ae775ad8c2e48c5391";
async function UC({ fs: e, cache: t, gitdir: n, oid: r, fileId: i }) {
	if (i === HC) return;
	let a = r, o, s = await Bb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), c = s.tree;
	return i === s.oid ? o = s.path : (o = await WC({
		fs: e,
		cache: t,
		gitdir: n,
		tree: c,
		fileId: i,
		oid: a
	}), Array.isArray(o) && (o.length === 0 ? o = void 0 : o.length === 1 && (o = o[0]))), o;
}
async function WC({ fs: e, cache: t, gitdir: n, tree: r, fileId: i, oid: a, filepaths: o = [], parentPath: s = "" }) {
	let c = r.entries().map(function(r) {
		let c;
		return r.oid === i ? (c = Z(s, r.path), o.push(c)) : r.type === "tree" && (c = Qy({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r.oid
		}).then(function({ object: c }) {
			return WC({
				fs: e,
				cache: t,
				gitdir: n,
				tree: Dy.from(c),
				fileId: i,
				oid: a,
				filepaths: o,
				parentPath: Z(s, r.path)
			});
		})), c;
	});
	return await Promise.all(c), o;
}
async function GC({ fs: e, cache: t, gitdir: n, filepath: r, ref: i, depth: a, since: o, force: s, follow: c, includeChanges: l }) {
	let u = o === void 0 ? void 0 : Math.floor(o.valueOf() / 1e3), d = [], f = await OS.read({
		fs: e,
		gitdir: n
	}), p = [await Cx({
		fs: e,
		cache: t,
		gitdir: n,
		oid: await Q.resolve({
			fs: e,
			gitdir: n,
			ref: i
		})
	})], m, h, g;
	function _(e) {
		g && r && d.push(e);
	}
	for (; p.length > 0;) {
		let i = p.pop();
		if (u !== void 0 && i.commit.committer.timestamp <= u) break;
		if (r) {
			let a;
			try {
				a = await Dx({
					fs: e,
					cache: t,
					gitdir: n,
					oid: i.commit.tree,
					filepath: r
				}), h && m !== a && d.push(h), m = a, h = i, g = !0;
			} catch (a) {
				if (a instanceof Vv) {
					let o = c && m;
					if (o && (o = await UC({
						fs: e,
						cache: t,
						gitdir: n,
						oid: i.commit.tree,
						fileId: m
					}), o)) if (Array.isArray(o)) {
						if (h) {
							let i = await UC({
								fs: e,
								cache: t,
								gitdir: n,
								oid: h.commit.tree,
								fileId: m
							});
							if (Array.isArray(i)) if (o = o.filter((e) => i.indexOf(e) === -1), o.length === 1) o = o[0], r = o, h && d.push(h);
							else {
								o = !1, h && d.push(h);
								break;
							}
						}
					} else r = o, h && d.push(h);
					if (!o) {
						if (g && m && (d.push(h), !s)) break;
						if (!s && !c) throw a;
					}
					h = i, g = !1;
				} else throw a;
			}
		} else d.push(i);
		if (a !== void 0 && d.length === a) {
			_(i);
			break;
		}
		if (!f.has(i.oid)) for (let r of i.commit.parent) {
			let i = await Cx({
				fs: e,
				cache: t,
				gitdir: n,
				oid: r
			});
			p.map((e) => e.oid).includes(i.oid) || p.push(i);
		}
		p.length === 0 && _(i), p.sort((e, t) => VC(e.commit, t.commit));
	}
	if (l) for (let r of d) r.commit.changes = await KC({
		fs: e,
		cache: t,
		gitdir: n,
		commit: r,
		shallow: f.has(r.oid)
	});
	return d;
}
async function KC({ fs: e, cache: t, gitdir: n, commit: r, shallow: i }) {
	let a = i || !r.commit.parent[0] ? "4b825dc642cb6eb9a060e54bf8d69288fbee4904" : r.commit.parent[0];
	return Yb({
		fs: e,
		cache: t,
		gitdir: n,
		trees: [Hb({ ref: r.oid }), Hb({ ref: a })],
		map: async (e, [t, n]) => {
			let [r, i] = await Promise.all([t && t.type(), n && n.type()]);
			if (r === "tree") return i && i !== "tree" ? [
				null,
				await n.oid(),
				e
			] : void 0;
			if (i === "tree") return r ? [
				await t.oid(),
				null,
				e
			] : void 0;
			let [a, o] = await Promise.all([t ? t.oid() : null, n ? n.oid() : null]);
			if (a !== o) return [
				a,
				o,
				e
			];
		}
	});
}
async function qC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, ref: i = "HEAD", depth: a, since: o, force: s, follow: c, includeChanges: l = !1, cache: u = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", i);
		let t = new rx(e);
		return await GC({
			fs: t,
			cache: u,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			filepath: r,
			ref: i,
			depth: a,
			since: o,
			force: s,
			follow: c,
			includeChanges: l
		});
	} catch (e) {
		throw e.caller = "git.log", e;
	}
}
async function JC({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), ours: i, theirs: a, fastForward: o = !0, fastForwardOnly: s = !1, dryRun: c = !1, noUpdateBranch: l = !1, abortOnConflict: u = !0, message: d, author: f, committer: p, signingKey: m, cache: h = {}, mergeDriver: g, allowUnrelatedHistories: _ = !1 }) {
	try {
		$("fs", e), m && $("onSign", t);
		let v = new rx(e), y = await ax({
			fsp: v,
			dotgit: r
		}), b = await bx({
			fs: v,
			gitdir: y,
			author: f
		});
		if (!b && (!s || !o)) throw new hb("author");
		let x = await xx({
			fs: v,
			gitdir: y,
			author: b,
			committer: p
		});
		if (!x && (!s || !o)) throw new hb("committer");
		return await sC({
			fs: v,
			cache: h,
			dir: n,
			gitdir: y,
			ours: i,
			theirs: a,
			fastForward: o,
			fastForwardOnly: s,
			dryRun: c,
			noUpdateBranch: l,
			abortOnConflict: u,
			message: d,
			author: b,
			committer: x,
			signingKey: m,
			onSign: t,
			mergeDriver: g,
			allowUnrelatedHistories: _
		});
	} catch (e) {
		throw e.caller = "git.merge", e;
	}
}
var YC = {
	commit: 16,
	tree: 32,
	blob: 48,
	tag: 64,
	ofs_delta: 96,
	ref_delta: 112
};
async function XC({ fs: e, cache: t, dir: n, gitdir: r = Z(n, ".git"), oids: i }) {
	let a = new ev.default(), o = [];
	function s(e, t) {
		let n = Buffer.from(e, t);
		o.push(n), a.update(n);
	}
	async function c({ stype: e, object: t }) {
		let n = YC[e], r = t.length, i = r > 15 ? 128 : 0, a = r & 15;
		r >>>= 4;
		let o = (i | n | a).toString(16);
		for (s(o, "hex"); i;) i = r > 127 ? 128 : 0, o = i | r & 127, s(gS(2, o), "hex"), r >>>= 7;
		s(Buffer.from(await dx(t)));
	}
	s("PACK"), s("00000002", "hex"), s(gS(8, i.length), "hex");
	for (let n of i) {
		let { type: i, object: a } = await Qy({
			fs: e,
			cache: t,
			gitdir: r,
			oid: n
		});
		await c({
			write: s,
			object: a,
			stype: i
		});
	}
	let l = a.digest();
	return o.push(l), o;
}
async function ZC({ fs: e, cache: t, gitdir: n, oids: r, write: i }) {
	let a = await XC({
		fs: e,
		cache: t,
		gitdir: n,
		oids: r
	}), o = Buffer.from(await mS(a)), s = `pack-${o.slice(-20).toString("hex")}.pack`;
	return i ? (await e.write(Z(n, `objects/pack/${s}`), o), { filename: s }) : {
		filename: s,
		packfile: new Uint8Array(o)
	};
}
async function QC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oids: r, write: i = !1, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oids", r);
		let t = new rx(e);
		return await ZC({
			fs: t,
			cache: a,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			oids: r,
			write: i
		});
	} catch (e) {
		throw e.caller = "git.packObjects", e;
	}
}
async function $C({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Z(s, ".git"), ref: l, url: u, remote: d, remoteRef: f, prune: p = !1, pruneTags: m = !1, fastForward: h = !0, fastForwardOnly: g = !1, corsProxy: _, singleBranch: v, headers: y = {}, author: b, committer: x, signingKey: S, cache: C = {} }) {
	try {
		$("fs", e), $("gitdir", c);
		let w = new rx(e), T = await ax({
			fsp: w,
			dotgit: c
		}), E = await bx({
			fs: w,
			gitdir: T,
			author: b
		});
		if (!E) throw new hb("author");
		let ee = await xx({
			fs: w,
			gitdir: T,
			author: E,
			committer: x
		});
		if (!ee) throw new hb("committer");
		return await cC({
			fs: w,
			cache: C,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			dir: s,
			gitdir: T,
			ref: l,
			url: u,
			remote: d,
			remoteRef: f,
			fastForward: h,
			fastForwardOnly: g,
			corsProxy: _,
			singleBranch: v,
			headers: y,
			author: E,
			committer: ee,
			signingKey: S,
			prune: p,
			pruneTags: m
		});
	} catch (e) {
		throw e.caller = "git.pull", e;
	}
}
async function ew({ fs: e, cache: t, dir: n, gitdir: r = Z(n, ".git"), start: i, finish: a }) {
	let o = await OS.read({
		fs: e,
		gitdir: r
	}), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
	for (let t of i) s.add(await Q.resolve({
		fs: e,
		gitdir: r,
		ref: t
	}));
	for (let t of a) try {
		let n = await Q.resolve({
			fs: e,
			gitdir: r,
			ref: t
		});
		c.add(n);
	} catch {}
	let l = /* @__PURE__ */ new Set();
	async function u(n) {
		l.add(n);
		let { type: i, object: a } = await Qy({
			fs: e,
			cache: t,
			gitdir: r,
			oid: n
		});
		if (i === "tag") {
			let e = Ib.from(a).headers().object;
			return u(e);
		}
		if (i !== "commit") throw new Hv(n, i, "commit");
		if (!o.has(n)) for (n of zb.from(a).headers().parent) !c.has(n) && !l.has(n) && await u(n);
	}
	for (let e of s) await u(e);
	return l;
}
async function tw({ fs: e, cache: t, dir: n, gitdir: r = Z(n, ".git"), oids: i }) {
	let a = /* @__PURE__ */ new Set();
	async function o(n) {
		if (a.has(n)) return;
		a.add(n);
		let { type: i, object: s } = await Qy({
			fs: e,
			cache: t,
			gitdir: r,
			oid: n
		});
		if (i === "tag") {
			let e = Ib.from(s).headers().object;
			await o(e);
		} else if (i === "commit") {
			let e = zb.from(s).headers().tree;
			await o(e);
		} else if (i === "tree") {
			let e = Dy.from(s);
			for (let t of e) t.type === "blob" && a.add(t.oid), t.type === "tree" && await o(t.oid);
		}
	}
	for (let e of i) await o(e);
	return a;
}
async function nw(e) {
	let t = {}, n = "", r = _S.streamReader(e), i = await r();
	for (; i !== !0;) i !== null && (n += i.toString("utf8") + "\n"), i = await r();
	let a = n.toString("utf8").split("\n");
	if (i = a.shift(), !i.startsWith("unpack ")) throw new vb("unpack ok\" or \"unpack [error message]", i);
	t.ok = i === "unpack ok", t.ok || (t.error = i.slice(7)), t.refs = {};
	for (let e of a) {
		if (e.trim() === "") continue;
		let n = e.slice(0, 2), r = e.slice(3), i = r.indexOf(" ");
		i === -1 && (i = r.length);
		let a = r.slice(0, i), o = r.slice(i + 1);
		t.refs[a] = {
			ok: n === "ok",
			error: o
		};
	}
	return t;
}
async function rw({ capabilities: e = [], triplets: t = [] }) {
	let n = [], r = `\x00 ${e.join(" ")}`;
	for (let e of t) n.push(_S.encode(`${e.oldoid} ${e.oid} ${e.fullRef}${r}\n`)), r = "";
	return n.push(_S.flush()), n;
}
async function iw({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, onPrePush: c, gitdir: l, ref: u, remoteRef: d, remote: f, url: p, force: m = !1, delete: h = !1, corsProxy: g, headers: _ = {} }) {
	let v = u || await uS({
		fs: e,
		gitdir: l
	});
	if (v === void 0) throw new gb("ref");
	let y = await gy.get({
		fs: e,
		gitdir: l
	});
	f = f || await y.get(`branch.${v}.pushRemote`) || await y.get("remote.pushDefault") || await y.get(`branch.${v}.remote`) || "origin";
	let b = p || await y.get(`remote.${f}.pushurl`) || await y.get(`remote.${f}.url`);
	if (b === void 0) throw new gb("remote OR url");
	let x = d || await y.get(`branch.${v}.merge`);
	if (b === void 0) throw new gb("remoteRef");
	g === void 0 && (g = await y.get("http.corsProxy"));
	let S = await Q.expand({
		fs: e,
		gitdir: l,
		ref: v
	}), C = h ? "0000000000000000000000000000000000000000" : await Q.resolve({
		fs: e,
		gitdir: l,
		ref: S
	}), w = TS.getRemoteHelperFor({ url: b }), T = await w.discover({
		http: n,
		onAuth: MS({
			config: y,
			onAuth: a
		}),
		onAuthSuccess: o,
		onAuthFailure: MS({
			config: y,
			onAuth: s
		}),
		corsProxy: g,
		service: "git-receive-pack",
		url: b,
		headers: _,
		protocolVersion: 1
	}), E = T.auth, ee;
	if (!x) ee = S;
	else try {
		ee = await Q.expandAgainstMap({
			ref: x,
			map: T.refs
		});
	} catch (e) {
		if (e instanceof Vv) ee = x.startsWith("refs/") ? x : `refs/heads/${x}`;
		else throw e;
	}
	let te = T.refs.get(ee) || "0000000000000000000000000000000000000000";
	if (c && !await c({
		remote: f,
		url: b,
		localRef: {
			ref: h ? "(delete)" : S,
			oid: C
		},
		remoteRef: {
			ref: ee,
			oid: te
		}
	})) throw new wb();
	let ne = !T.capabilities.has("no-thin"), re = /* @__PURE__ */ new Set();
	if (!h) {
		let n = [...T.refs.values()], r = /* @__PURE__ */ new Set();
		if (te !== "0000000000000000000000000000000000000000") {
			let i = await oC({
				fs: e,
				cache: t,
				gitdir: l,
				oids: [C, te]
			});
			for (let e of i) n.push(e);
			ne && (r = await tw({
				fs: e,
				cache: t,
				gitdir: l,
				oids: i
			}));
		}
		if (n.includes(C) || (re = await tw({
			fs: e,
			cache: t,
			gitdir: l,
			oids: await ew({
				fs: e,
				cache: t,
				gitdir: l,
				start: [C],
				finish: n
			})
		})), ne) {
			try {
				let n = await Q.resolve({
					fs: e,
					gitdir: l,
					ref: `refs/remotes/${f}/HEAD`,
					depth: 2
				}), { oid: i } = await Q.resolveAgainstMap({
					ref: n.replace(`refs/remotes/${f}/`, ""),
					fullref: n,
					map: T.refs
				}), a = [i];
				for (let n of await tw({
					fs: e,
					cache: t,
					gitdir: l,
					oids: a
				})) r.add(n);
			} catch {}
			for (let e of r) re.delete(e);
		}
		if (C === te && (m = !0), !m) {
			if (S.startsWith("refs/tags") && te !== "0000000000000000000000000000000000000000") throw new yb("tag-exists");
			if (C !== "0000000000000000000000000000000000000000" && te !== "0000000000000000000000000000000000000000" && !await TC({
				fs: e,
				cache: t,
				gitdir: l,
				oid: C,
				ancestor: te,
				depth: -1
			})) throw new yb("not-fast-forward");
		}
	}
	let D = await rw({
		capabilities: PS([...T.capabilities], [
			"report-status",
			"side-band-64k",
			`agent=${FS.agent}`
		]),
		triplets: [{
			oldoid: te,
			oid: C,
			fullRef: ee
		}]
	}), O = h ? [] : await XC({
		fs: e,
		cache: t,
		gitdir: l,
		oids: [...re]
	}), k = await w.connect({
		http: n,
		onProgress: r,
		corsProxy: g,
		service: "git-receive-pack",
		url: b,
		auth: E,
		headers: _,
		body: [...D, ...O]
	}), { packfile: A, progress: ie } = await zS.demux(k.body);
	i && pS(RS(ie), async (e) => {
		await i(e);
	});
	let ae = await nw(A);
	if (k.headers && (ae.headers = k.headers), f && ae.ok && ae.refs[ee].ok && !S.startsWith("refs/tags")) {
		let t = `refs/remotes/${f}/${ee.replace("refs/heads", "")}`;
		h ? await Q.deleteRef({
			fs: e,
			gitdir: l,
			ref: t
		}) : await Q.writeRef({
			fs: e,
			gitdir: l,
			ref: t,
			value: C
		});
	}
	if (ae.ok && Object.values(ae.refs).every((e) => e.ok)) return ae;
	throw new cb(Object.entries(ae.refs).filter(([e, t]) => !t.ok).map(([e, t]) => `\n  - ${e}: ${t.error}`).join(""), ae);
}
async function aw({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, onPrePush: s, dir: c, gitdir: l = Z(c, ".git"), ref: u, remoteRef: d, remote: f = "origin", url: p, force: m = !1, delete: h = !1, corsProxy: g, headers: _ = {}, cache: v = {} }) {
	try {
		$("fs", e), $("http", t), $("gitdir", l);
		let c = new rx(e);
		return await iw({
			fs: c,
			cache: v,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			onPrePush: s,
			gitdir: await ax({
				fsp: c,
				dotgit: l
			}),
			ref: u,
			remoteRef: d,
			remote: f,
			url: p,
			force: m,
			delete: h,
			corsProxy: g,
			headers: _
		});
	} catch (e) {
		throw e.caller = "git.push", e;
	}
}
async function ow({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await Qy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = Ib.from(a).parse().object, ow({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "blob") throw new Hv(r, i, "blob");
	return {
		oid: r,
		blob: new Uint8Array(a)
	};
}
async function sw({ fs: e, cache: t, gitdir: n, oid: r, filepath: i = void 0 }) {
	return i !== void 0 && (r = await Dx({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		filepath: i
	})), await ow({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
}
async function cw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, filepath: i, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new rx(e);
		return await sw({
			fs: t,
			cache: a,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			oid: r,
			filepath: i
		});
	} catch (e) {
		throw e.caller = "git.readBlob", e;
	}
}
async function lw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new rx(e);
		return await Cx({
			fs: t,
			cache: i,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.readCommit", e;
	}
}
async function uw({ fs: e, cache: t, gitdir: n, ref: r = "refs/notes/commits", oid: i }) {
	let { blob: a } = await sw({
		fs: e,
		cache: t,
		gitdir: n,
		oid: await Q.resolve({
			gitdir: n,
			fs: e,
			ref: r
		}),
		filepath: i
	});
	return a;
}
async function dw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r = "refs/notes/commits", oid: i, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r), $("oid", i);
		let t = new rx(e);
		return await uw({
			fs: t,
			cache: a,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			ref: r,
			oid: i
		});
	} catch (e) {
		throw e.caller = "git.readNote", e;
	}
}
async function fw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, format: i = "parsed", filepath: a = void 0, encoding: o = void 0, cache: s = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new rx(e), c = await ax({
			fsp: t,
			dotgit: n
		});
		a !== void 0 && (r = await Dx({
			fs: t,
			cache: s,
			gitdir: c,
			oid: r,
			filepath: a
		}));
		let l = await Qy({
			fs: t,
			cache: s,
			gitdir: c,
			oid: r,
			format: i === "parsed" ? "content" : i
		});
		if (l.oid = r, i === "parsed") switch (l.format = "parsed", l.type) {
			case "commit":
				l.object = zb.from(l.object).parse();
				break;
			case "tree":
				l.object = Dy.from(l.object).entries();
				break;
			case "blob":
				o ? l.object = l.object.toString(o) : (l.object = new Uint8Array(l.object), l.format = "content");
				break;
			case "tag":
				l.object = Ib.from(l.object).parse();
				break;
			default: throw new Hv(l.oid, l.type, "blob|commit|tag|tree");
		}
		else (l.format === "deflated" || l.format === "wrapped") && (l.type = l.format);
		return l;
	} catch (e) {
		throw e.caller = "git.readObject", e;
	}
}
async function pw({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await Qy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		format: "content"
	});
	if (i !== "tag") throw new Hv(r, i, "tag");
	let o = Ib.from(a);
	return {
		oid: r,
		tag: o.parse(),
		payload: o.payload()
	};
}
async function mw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new rx(e);
		return await pw({
			fs: t,
			cache: i,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.readTag", e;
	}
}
async function hw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, filepath: i = void 0, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new rx(e);
		return await kx({
			fs: t,
			cache: a,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			oid: r,
			filepath: i
		});
	} catch (e) {
		throw e.caller = "git.readTree", e;
	}
}
async function gw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("filepath", r);
		let t = new rx(e), a = await ax({
			fsp: t,
			dotgit: n
		});
		await Nv.acquire({
			fs: t,
			gitdir: a,
			cache: i
		}, async function(e) {
			e.delete({ filepath: r });
		});
	} catch (e) {
		throw e.caller = "git.remove", e;
	}
}
async function _w({ fs: e, cache: t, onSign: n, gitdir: r, ref: i = "refs/notes/commits", oid: a, author: o, committer: s, signingKey: c }) {
	let l;
	try {
		l = await Q.resolve({
			gitdir: r,
			fs: e,
			ref: i
		});
	} catch (e) {
		if (!(e instanceof Vv)) throw e;
	}
	let u = (await kx({
		fs: e,
		cache: t,
		gitdir: r,
		oid: l || "4b825dc642cb6eb9a060e54bf8d69288fbee4904"
	})).tree;
	return u = u.filter((e) => e.path !== a), await Tx({
		fs: e,
		cache: t,
		onSign: n,
		gitdir: r,
		ref: i,
		tree: await Ax({
			fs: e,
			gitdir: r,
			tree: u
		}),
		parent: l && [l],
		message: "Note removed by 'isomorphic-git removeNote'\n",
		author: o,
		committer: s,
		signingKey: c
	});
}
async function vw({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), ref: i = "refs/notes/commits", oid: a, author: o, committer: s, signingKey: c, cache: l = {} }) {
	try {
		$("fs", e), $("gitdir", r), $("oid", a);
		let n = new rx(e), u = await ax({
			fsp: n,
			dotgit: r
		}), d = await bx({
			fs: n,
			gitdir: u,
			author: o
		});
		if (!d) throw new hb("author");
		let f = await xx({
			fs: n,
			gitdir: u,
			author: d,
			committer: s
		});
		if (!f) throw new hb("committer");
		return await _w({
			fs: n,
			cache: l,
			onSign: t,
			gitdir: u,
			ref: i,
			oid: a,
			author: d,
			committer: f,
			signingKey: c
		});
	} catch (e) {
		throw e.caller = "git.removeNote", e;
	}
}
async function yw({ fs: e, gitdir: t, oldref: n, ref: r, checkout: i = !1 }) {
	if (!Px(r, !0)) throw new db(r, av.default.clean(r));
	if (!Px(n, !0)) throw new db(n, av.default.clean(n));
	let a = `refs/heads/${n}`, o = `refs/heads/${r}`;
	if (await Q.exists({
		fs: e,
		gitdir: t,
		ref: o
	})) throw new $y("branch", r, !1);
	let s = await Q.resolve({
		fs: e,
		gitdir: t,
		ref: a,
		depth: 1
	});
	await Q.writeRef({
		fs: e,
		gitdir: t,
		ref: o,
		value: s
	}), await Q.deleteRef({
		fs: e,
		gitdir: t,
		ref: a
	});
	let c = await uS({
		fs: e,
		gitdir: t,
		fullname: !0
	}) === a;
	(i || c) && await Q.writeSymbolicRef({
		fs: e,
		gitdir: t,
		ref: "HEAD",
		value: o
	});
}
async function bw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, oldref: i, checkout: a = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r), $("oldref", i);
		let t = new rx(e);
		return await yw({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			ref: r,
			oldref: i,
			checkout: a
		});
	} catch (e) {
		throw e.caller = "git.renameBranch", e;
	}
}
async function xw({ gitdir: e, type: t, object: n }) {
	return bv(Oy.wrap({
		type: t,
		object: n
	}));
}
async function Sw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, ref: i, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("filepath", r);
		let o = new rx(e), s = await ax({
			fsp: o,
			dotgit: n
		}), c, l;
		try {
			c = await Q.resolve({
				fs: o,
				gitdir: s,
				ref: i || "HEAD"
			});
		} catch (e) {
			if (i) throw e;
		}
		if (c) try {
			c = await Dx({
				fs: o,
				cache: a,
				gitdir: s,
				oid: c,
				filepath: r
			});
		} catch {
			c = null;
		}
		let u = {
			ctime: /* @__PURE__ */ new Date(0),
			mtime: /* @__PURE__ */ new Date(0),
			dev: 0,
			ino: 0,
			mode: 0,
			uid: 0,
			gid: 0,
			size: 0
		}, d = t && await o.read(Z(t, r));
		d && (l = await xw({
			gitdir: s,
			type: "blob",
			object: d
		}), c === l && (u = await o.lstat(Z(t, r)))), await Nv.acquire({
			fs: o,
			gitdir: s,
			cache: a
		}, async function(e) {
			e.delete({ filepath: r }), c && e.insert({
				filepath: r,
				stats: u,
				oid: c
			});
		});
	} catch (e) {
		throw e.caller = "git.reset", e;
	}
}
async function Cw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, depth: i }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new rx(e), a = await ax({
			fsp: t,
			dotgit: n
		});
		return await Q.resolve({
			fs: t,
			gitdir: a,
			ref: r,
			depth: i
		});
	} catch (e) {
		throw e.caller = "git.resolveRef", e;
	}
}
async function ww({ fs: e, dir: t, gitdir: n = Z(t, ".git"), path: r, value: i, append: a = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("path", r);
		let t = new rx(e), o = await ax({
			fsp: t,
			dotgit: n
		}), s = await gy.get({
			fs: t,
			gitdir: o
		});
		a ? await s.append(r, i) : await s.set(r, i), await gy.save({
			fs: t,
			gitdir: o,
			config: s
		});
	} catch (e) {
		throw e.caller = "git.setConfig", e;
	}
}
async function Tw({ fs: e, gitdir: t, commit: n }) {
	return await mx({
		fs: e,
		gitdir: t,
		type: "commit",
		object: zb.from(n).toObject(),
		format: "content"
	});
}
var Ew = class e {
	static get timezoneOffsetForRefLogEntry() {
		let e = (/* @__PURE__ */ new Date()).getTimezoneOffset(), t = Math.abs(Math.floor(e / 60)), n = Math.abs(e % 60).toString().padStart(2, "0");
		return `${e > 0 ? "-" : "+"}${t.toString().padStart(2, "0")}${n}`;
	}
	static createStashReflogEntry(t, n, r) {
		let i = t.name.replace(/\s/g, ""), a = Math.floor(Date.now() / 1e3), o = e.timezoneOffsetForRefLogEntry;
		return `0000000000000000000000000000000000000000 ${n} ${i} ${t.email} ${a} ${o}\t${r}\n`;
	}
	static getStashReflogEntry(e, t = !1) {
		return e.split("\n").filter((e) => e).reverse().map((e, n) => t ? `stash@{${n}}: ${e.split("	")[1]}` : e);
	}
}, Dw = class e {
	constructor({ fs: e, dir: t, gitdir: n = Z(t, ".git") }) {
		Object.assign(this, {
			fs: e,
			dir: t,
			gitdir: n,
			_author: null
		});
	}
	static get refStash() {
		return "refs/stash";
	}
	static get refLogsStash() {
		return "logs/refs/stash";
	}
	get refStashPath() {
		return Z(this.gitdir, e.refStash);
	}
	get refLogsStashPath() {
		return Z(this.gitdir, e.refLogsStash);
	}
	async getAuthor() {
		if (!this._author && (this._author = await bx({
			fs: this.fs,
			gitdir: this.gitdir,
			author: {}
		}), !this._author)) throw new hb("author");
		return this._author;
	}
	async getStashSHA(e, t) {
		return await this.fs.exists(this.refStashPath) ? (t || await this.readStashReflogs({ parsed: !1 }))[e].split(" ")[1] : null;
	}
	async writeStashCommit({ message: e, tree: t, parent: n }) {
		return Tw({
			fs: this.fs,
			gitdir: this.gitdir,
			commit: {
				message: e,
				tree: t,
				parent: n,
				author: await this.getAuthor(),
				committer: await this.getAuthor()
			}
		});
	}
	async readStashCommit(e) {
		let t = await this.readStashReflogs({ parsed: !1 });
		if (e !== 0 && (e < 0 || e > t.length - 1)) throw new db(`stash@${e}`, "number that is in range of [0, num of stash pushed]");
		let n = await this.getStashSHA(e, t);
		return n ? Cx({
			fs: this.fs,
			cache: {},
			gitdir: this.gitdir,
			oid: n
		}) : {};
	}
	async writeStashRef(t) {
		return Q.writeRef({
			fs: this.fs,
			gitdir: this.gitdir,
			ref: e.refStash,
			value: t
		});
	}
	async writeStashReflogEntry({ stashCommit: e, message: t }) {
		let n = await this.getAuthor(), r = Ew.createStashReflogEntry(n, e, t), i = this.refLogsStashPath;
		await tS({
			filepath: i,
			entry: r
		}, async () => {
			let e = await this.fs.exists(i) ? await this.fs.read(i, "utf8") : "";
			await this.fs.write(i, e + r, "utf8");
		});
	}
	async readStashReflogs({ parsed: e = !1 }) {
		if (!await this.fs.exists(this.refLogsStashPath)) return [];
		let t = await this.fs.read(this.refLogsStashPath, "utf8");
		return Ew.getStashReflogEntry(t, e);
	}
};
async function Ow({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let i = new Dw({
		fs: e,
		dir: t,
		gitdir: n
	});
	await i.getAuthor();
	let a = await uS({
		fs: e,
		gitdir: n,
		fullname: !1
	}), o = await Q.resolve({
		fs: e,
		gitdir: n,
		ref: "HEAD"
	}), s = (await lw({
		fs: e,
		dir: t,
		gitdir: n,
		oid: o
	})).commit.message, c = [o], l = null, u = Hb({ ref: "HEAD" }), d = await iS({
		fs: e,
		dir: t,
		gitdir: n,
		treePair: [Hb({ ref: "HEAD" }), "stage"]
	});
	if (d) {
		let e = await i.writeStashCommit({
			message: `stash-Index: WIP on ${a} - ${(/* @__PURE__ */ new Date()).toISOString()}`,
			tree: d,
			parent: c
		});
		c.push(e), l = d, u = Bv();
	}
	let f = await iS({
		fs: e,
		dir: t,
		gitdir: n,
		treePair: [u, "workdir"]
	});
	if (f) {
		let e = await i.writeStashCommit({
			message: `stash-WorkDir: WIP on ${a} - ${(/* @__PURE__ */ new Date()).toISOString()}`,
			tree: f,
			parent: [c[c.length - 1]]
		});
		c.push(e), l = f;
	}
	if (!l || !d && !f) throw new Vv("changes, nothing to stash");
	let p = (r.trim() || `WIP on ${a}`) + `: ${o.substring(0, 7)} ${s}`;
	return {
		stashCommit: await i.writeStashCommit({
			message: p,
			tree: l,
			parent: c
		}),
		stashMsg: p,
		branch: a,
		stashMgr: i
	};
}
async function kw({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let { stashCommit: i, stashMsg: a, branch: o, stashMgr: s } = await Ow({
		fs: e,
		dir: t,
		gitdir: n,
		message: r
	});
	return await s.writeStashRef(i), await s.writeStashReflogEntry({
		stashCommit: i,
		message: a
	}), await Jx({
		fs: e,
		dir: t,
		gitdir: n,
		ref: o,
		track: !1,
		force: !0
	}), i;
}
async function Aw({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let { stashCommit: i } = await Ow({
		fs: e,
		dir: t,
		gitdir: n,
		message: r
	});
	return i;
}
async function jw({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	let i = await new Dw({
		fs: e,
		dir: t,
		gitdir: n
	}).readStashCommit(r), { parent: a = null } = i.commit ? i.commit : {};
	if (!(!a || !Array.isArray(a))) for (let r = 0; r < a.length - 1; r++) {
		let i = (await Cx({
			fs: e,
			cache: {},
			gitdir: n,
			oid: a[r + 1]
		})).commit.message.startsWith("stash-Index");
		await aS({
			fs: e,
			dir: t,
			gitdir: n,
			stashCommit: a[r + 1],
			parentCommit: a[r],
			wasStaged: i
		});
	}
}
async function Mw({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	let i = new Dw({
		fs: e,
		dir: t,
		gitdir: n
	});
	if (!(await i.readStashCommit(r)).commit) return;
	let a = i.refStashPath;
	await tS(a, async () => {
		await e.exists(a) && await e.rm(a);
	});
	let o = await i.readStashReflogs({ parsed: !1 });
	if (!o.length) return;
	o.splice(r, 1);
	let s = i.refLogsStashPath;
	await tS({
		reflogEntries: o,
		stashReflogPath: s,
		stashMgr: i
	}, async () => {
		if (o.length) {
			await e.write(s, o.reverse().join("\n") + "\n", "utf8");
			let t = o[o.length - 1].split(" ")[1];
			await i.writeStashRef(t);
		} else await e.rm(s);
	});
}
async function Nw({ fs: e, dir: t, gitdir: n }) {
	return new Dw({
		fs: e,
		dir: t,
		gitdir: n
	}).readStashReflogs({ parsed: !0 });
}
async function Pw({ fs: e, dir: t, gitdir: n }) {
	let r = new Dw({
		fs: e,
		dir: t,
		gitdir: n
	}), i = [r.refStashPath, r.refLogsStashPath];
	await tS(i, async () => {
		await Promise.all(i.map(async (t) => {
			if (await e.exists(t)) return e.rm(t);
		}));
	});
}
async function Fw({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	await jw({
		fs: e,
		dir: t,
		gitdir: n,
		refIdx: r
	}), await Mw({
		fs: e,
		dir: t,
		gitdir: n,
		refIdx: r
	});
}
async function Iw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), op: r = "push", message: i = "", refIdx: a = 0 }) {
	$("fs", e), $("dir", t), $("gitdir", n), $("op", r);
	let o = {
		push: kw,
		apply: jw,
		drop: Mw,
		list: Nw,
		clear: Pw,
		pop: Fw,
		create: Aw
	}, s = [
		"apply",
		"drop",
		"pop"
	];
	try {
		let c = new rx(e), l = await ax({
			fsp: c,
			dotgit: n
		});
		[
			"refs",
			"logs",
			"logs/refs"
		].map((e) => Z(l, e)).forEach(async (e) => {
			await c.exists(e) || await c.mkdir(e);
		});
		let u = o[r];
		if (u) {
			if (s.includes(r) && a < 0) throw new db(`stash@${a}`, "number that is in range of [0, num of stash pushed]");
			return await u({
				fs: c,
				dir: t,
				gitdir: l,
				message: i,
				refIdx: a
			});
		}
		throw Error(`To be implemented: ${r}`);
	} catch (e) {
		throw e.caller = "git.stash", e;
	}
}
async function Lw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, cache: i = {}, refresh: a = !0 }) {
	try {
		$("fs", e), $("gitdir", n), $("filepath", r);
		let o = new rx(e), s = await ax({
			fsp: o,
			dotgit: n
		});
		if (await cx.isIgnored({
			fs: o,
			gitdir: s,
			dir: t,
			filepath: r
		})) return "ignored";
		let c = await Rw({
			fs: o,
			cache: i,
			gitdir: s,
			tree: await zw({
				fs: o,
				cache: i,
				gitdir: s
			}),
			path: r
		}), l = await Nv.acquire({
			fs: o,
			gitdir: s,
			cache: i
		}, async function(e) {
			for (let t of e) if (t.path === r) return t;
			return null;
		}), u = await o.lstat(Z(t, r)), d = c !== null, f = l !== null, p = u !== null, m = async () => {
			if (f && !Dv(l, u)) return l.oid;
			{
				let e = await o.read(Z(t, r)), n = await xw({
					gitdir: s,
					type: "blob",
					object: e
				});
				return a && f && l.oid === n && u.size !== -1 && Nv.acquire({
					fs: o,
					gitdir: s,
					cache: i
				}, async function(e) {
					e.insert({
						filepath: r,
						stats: u,
						oid: n
					});
				}), n;
			}
		};
		if (!d && !p && !f) return "absent";
		if (!d && !p && f) return "*absent";
		if (!d && p && !f) return "*added";
		if (!d && p && f) return await m() === l.oid ? "added" : "*added";
		if (d && !p && !f) return "deleted";
		if (d && !p && f) return l.oid, "*deleted";
		if (d && p && !f) return await m() === c ? "*undeleted" : "*undeletemodified";
		if (d && p && f) {
			let e = await m();
			return e === c ? e === l.oid ? "unmodified" : "*unmodified" : e === l.oid ? "modified" : "*modified";
		}
	} catch (e) {
		throw e.caller = "git.status", e;
	}
}
async function Rw({ fs: e, cache: t, gitdir: n, tree: r, path: i }) {
	typeof i == "string" && (i = i.split("/"));
	let a = i.shift();
	for (let o of r) if (o.path === a) {
		if (i.length === 0) return o.oid;
		let { type: r, object: a } = await Qy({
			fs: e,
			cache: t,
			gitdir: n,
			oid: o.oid
		});
		if (r === "tree") return Rw({
			fs: e,
			cache: t,
			gitdir: n,
			tree: Dy.from(a),
			path: i
		});
		if (r === "blob") throw new Hv(o.oid, r, "blob", i.join("/"));
	}
	return null;
}
async function zw({ fs: e, cache: t, gitdir: n }) {
	let r;
	try {
		r = await Q.resolve({
			fs: e,
			gitdir: n,
			ref: "HEAD"
		});
	} catch (e) {
		if (e instanceof Vv) return [];
	}
	let { tree: i } = await kx({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	return i;
}
async function Bw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r = "HEAD", filepaths: i = ["."], filter: a, cache: o = {}, ignored: s = !1, refresh: c = !0 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let l = new rx(e);
		return await Yb({
			fs: l,
			cache: o,
			dir: t,
			gitdir: await ax({
				fsp: l,
				dotgit: n
			}),
			trees: [
				Hb({ ref: r }),
				Wb({ refresh: c }),
				Bv()
			],
			map: async function(e, [n, r, o]) {
				if (!n && !o && r && !s && await cx.isIgnored({
					fs: l,
					dir: t,
					filepath: e
				}) || !i.some((t) => Hx(e, t))) return null;
				if (a && !a(e)) return;
				let [c, u, d] = await Promise.all([
					n && n.type(),
					r && r.type(),
					o && o.type()
				]), f = [
					c,
					u,
					d
				].includes("blob");
				if ((c === "tree" || c === "special") && !f) return;
				if (c === "commit") return null;
				if ((u === "tree" || u === "special") && !f) return;
				if (d === "commit") return null;
				if ((d === "tree" || d === "special") && !f) return;
				let p = c === "blob" ? await n.oid() : void 0, m = d === "blob" ? await o.oid() : void 0, h;
				c !== "blob" && u === "blob" && d !== "blob" ? h = "42" : u === "blob" && (h = await r.oid());
				let g = [
					void 0,
					p,
					h,
					m
				], _ = g.map((e) => g.indexOf(e));
				return _.shift(), [e, ..._];
			}
		});
	} catch (e) {
		throw e.caller = "git.statusMatrix", e;
	}
}
async function Vw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, object: i, force: a = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new rx(e);
		if (r === void 0) throw new gb("ref");
		r = r.startsWith("refs/tags/") ? r : `refs/tags/${r}`;
		let o = await ax({
			fsp: t,
			dotgit: n
		}), s = await Q.resolve({
			fs: t,
			gitdir: o,
			ref: i || "HEAD"
		});
		if (!a && await Q.exists({
			fs: t,
			gitdir: o,
			ref: r
		})) throw new $y("tag", r);
		await Q.writeRef({
			fs: t,
			gitdir: o,
			ref: r,
			value: s
		});
	} catch (e) {
		throw e.caller = "git.tag", e;
	}
}
async function Hw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), cache: r = {}, filepath: i, oid: a, mode: o, add: s, remove: c, force: l }) {
	try {
		$("fs", e), $("gitdir", n), $("filepath", i);
		let u = new rx(e), d = await ax({
			fsp: u,
			dotgit: n
		});
		if (c) return await Nv.acquire({
			fs: u,
			gitdir: d,
			cache: r
		}, async function(e) {
			if (!l) {
				let e = await u.lstat(Z(t, i));
				if (e) {
					if (e.isDirectory()) throw new ub("directory");
					return;
				}
			}
			e.has({ filepath: i }) && e.delete({ filepath: i });
		});
		let f;
		if (!a) {
			if (f = await u.lstat(Z(t, i)), !f) throw new Vv(`file at "${i}" on disk and "remove" not set`);
			if (f.isDirectory()) throw new ub("directory");
		}
		return await Nv.acquire({
			fs: u,
			gitdir: d,
			cache: r
		}, async function(e) {
			if (!s && !e.has({ filepath: i })) throw new Vv(`file at "${i}" in index and "add" not set`);
			let n;
			if (a) n = {
				ctime: /* @__PURE__ */ new Date(0),
				mtime: /* @__PURE__ */ new Date(0),
				dev: 0,
				ino: 0,
				mode: o,
				uid: 0,
				gid: 0,
				size: 0
			};
			else {
				n = f;
				let e = n.isSymbolicLink() ? await u.readlink(Z(t, i)) : await u.read(Z(t, i));
				a = await mx({
					fs: u,
					gitdir: d,
					type: "blob",
					format: "content",
					object: e
				});
			}
			return e.insert({
				filepath: i,
				oid: a,
				stats: n
			}), a;
		});
	} catch (e) {
		throw e.caller = "git.updateIndex", e;
	}
}
function Uw() {
	try {
		return FS.version;
	} catch (e) {
		throw e.caller = "git.version", e;
	}
}
async function Ww({ fs: e, dir: t, gitdir: n = Z(t, ".git"), trees: r, map: i, reduce: a, iterate: o, cache: s = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("trees", r);
		let c = new rx(e);
		return await Yb({
			fs: c,
			cache: s,
			dir: t,
			gitdir: await ax({
				fsp: c,
				dotgit: n
			}),
			trees: r,
			map: i,
			reduce: a,
			iterate: o
		});
	} catch (e) {
		throw e.caller = "git.walk", e;
	}
}
async function Gw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), blob: r }) {
	try {
		$("fs", e), $("gitdir", n), $("blob", r);
		let t = new rx(e);
		return await mx({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			type: "blob",
			object: r,
			format: "content"
		});
	} catch (e) {
		throw e.caller = "git.writeBlob", e;
	}
}
async function Kw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), commit: r }) {
	try {
		$("fs", e), $("gitdir", n), $("commit", r);
		let t = new rx(e);
		return await Tw({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			commit: r
		});
	} catch (e) {
		throw e.caller = "git.writeCommit", e;
	}
}
async function qw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), type: r, object: i, format: a = "parsed", oid: o, encoding: s = void 0 }) {
	try {
		let t = new rx(e), c = await ax({
			fsp: t,
			dotgit: n
		});
		if (a === "parsed") {
			switch (r) {
				case "commit":
					i = zb.from(i).toObject();
					break;
				case "tree":
					i = Dy.from(i).toObject();
					break;
				case "blob":
					i = Buffer.from(i, s);
					break;
				case "tag":
					i = Ib.from(i).toObject();
					break;
				default: throw new Hv(o || "", r, "blob|commit|tag|tree");
			}
			a = "content";
		}
		return o = await mx({
			fs: t,
			gitdir: c,
			type: r,
			object: i,
			oid: o,
			format: a
		}), o;
	} catch (e) {
		throw e.caller = "git.writeObject", e;
	}
}
async function Jw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, value: i, force: a = !1, symbolic: o = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r), $("value", i);
		let t = new rx(e);
		if (!Px(r, !0)) throw new db(r, av.default.clean(r));
		let s = await ax({
			fsp: t,
			dotgit: n
		});
		if (!a && await Q.exists({
			fs: t,
			gitdir: s,
			ref: r
		})) throw new $y("ref", r);
		o ? await Q.writeSymbolicRef({
			fs: t,
			gitdir: s,
			ref: r,
			value: i
		}) : (i = await Q.resolve({
			fs: t,
			gitdir: s,
			ref: i
		}), await Q.writeRef({
			fs: t,
			gitdir: s,
			ref: r,
			value: i
		}));
	} catch (e) {
		throw e.caller = "git.writeRef", e;
	}
}
async function Yw({ fs: e, gitdir: t, tag: n }) {
	return await mx({
		fs: e,
		gitdir: t,
		type: "tag",
		object: Ib.from(n).toObject(),
		format: "content"
	});
}
async function Xw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), tag: r }) {
	try {
		$("fs", e), $("gitdir", n), $("tag", r);
		let t = new rx(e);
		return await Yw({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			tag: r
		});
	} catch (e) {
		throw e.caller = "git.writeTag", e;
	}
}
async function Zw({ fs: e, dir: t, gitdir: n = Z(t, ".git"), tree: r }) {
	try {
		$("fs", e), $("gitdir", n), $("tree", r);
		let t = new rx(e);
		return await Ax({
			fs: t,
			gitdir: await ax({
				fsp: t,
				dotgit: n
			}),
			tree: r
		});
	} catch (e) {
		throw e.caller = "git.writeTree", e;
	}
}
var Qw = {
	Errors: Db,
	STAGE: Bv,
	TREE: Hb,
	WORKDIR: Wb,
	add: gx,
	abortMerge: sx,
	addNote: Mx,
	addRemote: Ix,
	annotatedTag: Rx,
	branch: Bx,
	cherryPick: sS,
	checkout: Jx,
	clone: GS,
	commit: KS,
	getConfig: mC,
	getConfigAll: gC,
	setConfig: ww,
	currentBranch: qS,
	deleteBranch: YS,
	deleteRef: XS,
	deleteRemote: QS,
	deleteTag: eC,
	expandOid: iC,
	expandRef: aC,
	fastForward: lC,
	fetch: uC,
	findMergeBase: dC,
	findRoot: pC,
	getRemoteInfo: _C,
	getRemoteInfo2: yC,
	hashBlob: xC,
	indexPack: CC,
	init: wC,
	isDescendent: EC,
	isIgnored: DC,
	listBranches: OC,
	listFiles: jC,
	listNotes: NC,
	listRefs: PC,
	listRemotes: IC,
	listServerRefs: zC,
	listTags: BC,
	log: qC,
	merge: JC,
	packObjects: QC,
	pull: $C,
	push: aw,
	readBlob: cw,
	readCommit: lw,
	readNote: dw,
	readObject: fw,
	readTag: mw,
	readTree: hw,
	remove: gw,
	removeNote: vw,
	renameBranch: bw,
	resetIndex: Sw,
	updateIndex: Hw,
	resolveRef: Cw,
	status: Lw,
	statusMatrix: Bw,
	tag: Vw,
	version: Uw,
	walk: Ww,
	writeBlob: Gw,
	writeCommit: Kw,
	writeObject: qw,
	writeRef: Jw,
	writeTag: Xw,
	writeTree: Zw,
	stash: Iw
}, $w = Uint8Array, eT = Uint16Array, tT = Int32Array, nT = new $w([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), rT = new $w([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), iT = new $w([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), aT = function(e, t) {
	for (var n = new eT(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new tT(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, oT = aT(nT, 2), sT = oT.b, cT = oT.r;
sT[28] = 258, cT[258] = 28;
var lT = aT(rT, 0);
lT.b;
for (var uT = lT.r, dT = new eT(32768), fT = 0; fT < 32768; ++fT) {
	var pT = (fT & 43690) >> 1 | (fT & 21845) << 1;
	pT = (pT & 52428) >> 2 | (pT & 13107) << 2, pT = (pT & 61680) >> 4 | (pT & 3855) << 4, dT[fT] = ((pT & 65280) >> 8 | (pT & 255) << 8) >> 1;
}
for (var mT = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new eT(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new eT(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new eT(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[dT[d] >> c] = l;
	} else for (s = new eT(r), i = 0; i < r; ++i) e[i] && (s[i] = dT[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), hT = new $w(288), fT = 0; fT < 144; ++fT) hT[fT] = 8;
for (var fT = 144; fT < 256; ++fT) hT[fT] = 9;
for (var fT = 256; fT < 280; ++fT) hT[fT] = 7;
for (var fT = 280; fT < 288; ++fT) hT[fT] = 8;
for (var gT = new $w(32), fT = 0; fT < 32; ++fT) gT[fT] = 5;
var _T = /*#__PURE__*/ mT(hT, 9, 0), vT = /*#__PURE__*/ mT(gT, 5, 0), yT = function(e) {
	return (e + 7) / 8 | 0;
}, bT = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new $w(e.subarray(t, n));
}, xT = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"extra field too long",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data"
], ST = function(e, t, n) {
	var r = Error(t || xT[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, ST), !n) throw r;
	return r;
}, CT = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8;
}, wT = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8, e[r + 2] |= n >> 16;
}, TT = function(e, t) {
	for (var n = [], r = 0; r < e.length; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return {
		t: MT,
		l: 0
	};
	if (i == 1) {
		var o = new $w(n[0].s + 1);
		return o[n[0].s] = 1, {
			t: o,
			l: 1
		};
	}
	n.sort(function(e, t) {
		return e.f - t.f;
	}), n.push({
		s: -1,
		f: 25001
	});
	var s = n[0], c = n[1], l = 0, u = 1, d = 2;
	for (n[0] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	}; u != i - 1;) s = n[n[l].f < n[d].f ? l++ : d++], c = n[l != u && n[l].f < n[d].f ? l++ : d++], n[u++] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	};
	for (var f = a[0].s, r = 1; r < i; ++r) a[r].s > f && (f = a[r].s);
	var p = new eT(f + 1), m = ET(n[u - 1], p, 0);
	if (m > t) {
		var r = 0, h = 0, g = m - t, _ = 1 << g;
		for (a.sort(function(e, t) {
			return p[t.s] - p[e.s] || e.f - t.f;
		}); r < i; ++r) {
			var v = a[r].s;
			if (p[v] > t) h += _ - (1 << m - p[v]), p[v] = t;
			else break;
		}
		for (h >>= g; h > 0;) {
			var y = a[r].s;
			p[y] < t ? h -= 1 << t - p[y]++ - 1 : ++r;
		}
		for (; r >= 0 && h; --r) {
			var b = a[r].s;
			p[b] == t && (--p[b], ++h);
		}
		m = t;
	}
	return {
		t: new $w(p),
		l: m
	};
}, ET = function(e, t, n) {
	return e.s == -1 ? Math.max(ET(e.l, t, n + 1), ET(e.r, t, n + 1)) : t[e.s] = n;
}, DT = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new eT(++t), r = 0, i = e[0], a = 1, o = function(e) {
		n[r++] = e;
	}, s = 1; s <= t; ++s) if (e[s] == i && s != t) ++a;
	else {
		if (!i && a > 2) {
			for (; a > 138; a -= 138) o(32754);
			a > 2 && (o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305), a = 0);
		} else if (a > 3) {
			for (o(i), --a; a > 6; a -= 6) o(8304);
			a > 2 && (o(a - 3 << 5 | 8208), a = 0);
		}
		for (; a--;) o(i);
		a = 1, i = e[s];
	}
	return {
		c: n.subarray(0, r),
		n: t
	};
}, OT = function(e, t) {
	for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
	return n;
}, kT = function(e, t, n) {
	var r = n.length, i = yT(t + 2);
	e[i] = r & 255, e[i + 1] = r >> 8, e[i + 2] = e[i] ^ 255, e[i + 3] = e[i + 1] ^ 255;
	for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
	return (i + 4 + r) * 8;
}, AT = function(e, t, n, r, i, a, o, s, c, l, u) {
	CT(t, u++, n), ++i[256];
	for (var d = TT(i, 15), f = d.t, p = d.l, m = TT(a, 15), h = m.t, g = m.l, _ = DT(f), v = _.c, y = _.n, b = DT(h), x = b.c, S = b.n, C = new eT(19), w = 0; w < v.length; ++w) ++C[v[w] & 31];
	for (var w = 0; w < x.length; ++w) ++C[x[w] & 31];
	for (var T = TT(C, 7), E = T.t, ee = T.l, te = 19; te > 4 && !E[iT[te - 1]]; --te);
	var ne = l + 5 << 3, re = OT(i, hT) + OT(a, gT) + o, D = OT(i, f) + OT(a, h) + o + 14 + 3 * te + OT(C, E) + 2 * C[16] + 3 * C[17] + 7 * C[18];
	if (c >= 0 && ne <= re && ne <= D) return kT(t, u, e.subarray(c, c + l));
	var O, k, A, ie;
	if (CT(t, u, 1 + (D < re)), u += 2, D < re) {
		O = mT(f, p, 0), k = f, A = mT(h, g, 0), ie = h;
		var ae = mT(E, ee, 0);
		CT(t, u, y - 257), CT(t, u + 5, S - 1), CT(t, u + 10, te - 4), u += 14;
		for (var w = 0; w < te; ++w) CT(t, u + 3 * w, E[iT[w]]);
		u += 3 * te;
		for (var oe = [v, x], se = 0; se < 2; ++se) for (var j = oe[se], w = 0; w < j.length; ++w) {
			var ce = j[w] & 31;
			CT(t, u, ae[ce]), u += E[ce], ce > 15 && (CT(t, u, j[w] >> 5 & 127), u += j[w] >> 12);
		}
	} else O = _T, k = hT, A = vT, ie = gT;
	for (var w = 0; w < s; ++w) {
		var M = r[w];
		if (M > 255) {
			var ce = M >> 18 & 31;
			wT(t, u, O[ce + 257]), u += k[ce + 257], ce > 7 && (CT(t, u, M >> 23 & 31), u += nT[ce]);
			var N = M & 31;
			wT(t, u, A[N]), u += ie[N], N > 3 && (wT(t, u, M >> 5 & 8191), u += rT[N]);
		} else wT(t, u, O[M]), u += k[M];
	}
	return wT(t, u, O[256]), u + k[256];
}, jT = /*#__PURE__*/ new tT([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), MT = /*#__PURE__*/ new $w(0), NT = function(e, t, n, r, i, a) {
	var o = a.z || e.length, s = new $w(r + o + 5 * (1 + Math.ceil(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = a.l, u = (a.r || 0) & 7;
	if (t) {
		u && (c[0] = a.r >> 3);
		for (var d = jT[t - 1], f = d >> 13, p = d & 8191, m = (1 << n) - 1, h = a.p || new eT(32768), g = a.h || new eT(m + 1), _ = Math.ceil(n / 3), v = 2 * _, y = function(t) {
			return (e[t] ^ e[t + 1] << _ ^ e[t + 2] << v) & m;
		}, b = new tT(25e3), x = new eT(288), S = new eT(32), C = 0, w = 0, T = a.i || 0, E = 0, ee = a.w || 0, te = 0; T + 2 < o; ++T) {
			var ne = y(T), re = T & 32767, D = g[ne];
			if (h[re] = D, g[ne] = re, ee <= T) {
				var O = o - T;
				if ((C > 7e3 || E > 24576) && (O > 423 || !l)) {
					u = AT(e, c, 0, b, x, S, w, E, te, T - te, u), E = C = w = 0, te = T;
					for (var k = 0; k < 286; ++k) x[k] = 0;
					for (var k = 0; k < 30; ++k) S[k] = 0;
				}
				var A = 2, ie = 0, ae = p, oe = re - D & 32767;
				if (O > 2 && ne == y(T - oe)) for (var se = Math.min(f, O) - 1, j = Math.min(32767, T), ce = Math.min(258, O); oe <= j && --ae && re != D;) {
					if (e[T + A] == e[T + A - oe]) {
						for (var M = 0; M < ce && e[T + M] == e[T + M - oe]; ++M);
						if (M > A) {
							if (A = M, ie = oe, M > se) break;
							for (var N = Math.min(oe, M - 2), P = 0, k = 0; k < N; ++k) {
								var F = T - oe + k & 32767, le = F - h[F] & 32767;
								le > P && (P = le, D = F);
							}
						}
					}
					re = D, D = h[re], oe += re - D & 32767;
				}
				if (ie) {
					b[E++] = 268435456 | cT[A] << 18 | uT[ie];
					var ue = cT[A] & 31, de = uT[ie] & 31;
					w += nT[ue] + rT[de], ++x[257 + ue], ++S[de], ee = T + A, ++C;
				} else b[E++] = e[T], ++x[e[T]];
			}
		}
		for (T = Math.max(T, ee); T < o; ++T) b[E++] = e[T], ++x[e[T]];
		u = AT(e, c, l, b, x, S, w, E, te, T - te, u), l || (a.r = u & 7 | c[u / 8 | 0] << 3, u -= 7, a.h = g, a.p = h, a.i = T, a.w = ee);
	} else {
		for (var T = a.w || 0; T < o + l; T += 65535) {
			var I = T + 65535;
			I >= o && (c[u / 8 | 0] = l, I = o), u = kT(c, u + 1, e.subarray(T, I));
		}
		a.i = o;
	}
	return bT(s, 0, r + yT(u) + i);
}, PT = /*#__PURE__*/ (function() {
	for (var e = /* @__PURE__ */ new Int32Array(256), t = 0; t < 256; ++t) {
		for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ n >>> 1;
		e[t] = n;
	}
	return e;
})(), FT = function() {
	var e = -1;
	return {
		p: function(t) {
			for (var n = e, r = 0; r < t.length; ++r) n = PT[n & 255 ^ t[r]] ^ n >>> 8;
			e = n;
		},
		d: function() {
			return ~e;
		}
	};
}, IT = function(e, t, n, r, i) {
	if (!i && (i = { l: 1 }, t.dictionary)) {
		var a = t.dictionary.subarray(-32768), o = new $w(a.length + e.length);
		o.set(a), o.set(e, a.length), e = o, i.w = a.length;
	}
	return NT(e, t.level == null ? 6 : t.level, t.mem == null ? i.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, r, i);
}, LT = function(e, t) {
	var n = {};
	for (var r in e) n[r] = e[r];
	for (var r in t) n[r] = t[r];
	return n;
}, RT = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
};
function zT(e, t) {
	return IT(e, t || {}, 0, 0);
}
var BT = function(e, t, n, r) {
	for (var i in e) {
		var a = e[i], o = t + i, s = r;
		Array.isArray(a) && (s = LT(r, a[1]), a = a[0]), ArrayBuffer.isView(a) ? n[o] = [a, s] : (n[o += "/"] = [new $w(0), s], BT(a, o, n, r));
	}
}, VT = typeof TextEncoder < "u" && /*#__PURE__*/ new TextEncoder(), HT = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	HT.decode(MT, { stream: !0 });
} catch {}
function UT(e, t) {
	if (t) {
		for (var n = new $w(e.length), r = 0; r < e.length; ++r) n[r] = e.charCodeAt(r);
		return n;
	}
	if (VT) return VT.encode(e);
	for (var i = e.length, a = new $w(e.length + (e.length >> 1)), o = 0, s = function(e) {
		a[o++] = e;
	}, r = 0; r < i; ++r) {
		if (o + 5 > a.length) {
			var c = new $w(o + 8 + (i - r << 1));
			c.set(a), a = c;
		}
		var l = e.charCodeAt(r);
		l < 128 || t ? s(l) : l < 2048 ? (s(192 | l >> 6), s(128 | l & 63)) : l > 55295 && l < 57344 ? (l = 65536 + (l & 1047552) | e.charCodeAt(++r) & 1023, s(240 | l >> 18), s(128 | l >> 12 & 63), s(128 | l >> 6 & 63), s(128 | l & 63)) : (s(224 | l >> 12), s(128 | l >> 6 & 63), s(128 | l & 63));
	}
	return bT(a, 0, o);
}
var WT = function(e) {
	var t = 0;
	if (e) for (var n in e) {
		var r = e[n].length;
		r > 65535 && ST(9), t += r + 4;
	}
	return t;
}, GT = function(e, t, n, r, i, a, o, s) {
	var c = r.length, l = n.extra, u = s && s.length, d = WT(l);
	RT(e, t, o == null ? 67324752 : 33639248), t += 4, o != null && (e[t++] = 20, e[t++] = n.os), e[t] = 20, t += 2, e[t++] = n.flag << 1 | (a < 0 && 8), e[t++] = i && 8, e[t++] = n.compression & 255, e[t++] = n.compression >> 8;
	var f = new Date(n.mtime == null ? Date.now() : n.mtime), p = f.getFullYear() - 1980;
	if ((p < 0 || p > 119) && ST(10), RT(e, t, p << 25 | f.getMonth() + 1 << 21 | f.getDate() << 16 | f.getHours() << 11 | f.getMinutes() << 5 | f.getSeconds() >> 1), t += 4, a != -1 && (RT(e, t, n.crc), RT(e, t + 4, a < 0 ? -a - 2 : a), RT(e, t + 8, n.size)), RT(e, t + 12, c), RT(e, t + 14, d), t += 16, o != null && (RT(e, t, u), RT(e, t + 6, n.attrs), RT(e, t + 10, o), t += 14), e.set(r, t), t += c, d) for (var m in l) {
		var h = l[m], g = h.length;
		RT(e, t, +m), RT(e, t + 2, g), e.set(h, t + 4), t += 4 + g;
	}
	return u && (e.set(s, t), t += u), t;
}, KT = function(e, t, n, r, i) {
	RT(e, t, 101010256), RT(e, t + 8, n), RT(e, t + 10, n), RT(e, t + 12, r), RT(e, t + 16, i);
};
function qT(e, t) {
	t ||= {};
	var n = {}, r = [];
	BT(e, "", n, t);
	var i = 0, a = 0;
	for (var o in n) {
		var s = n[o], c = s[0], l = s[1], u = l.level == 0 ? 0 : 8, d = UT(o), f = d.length, p = l.comment, m = p && UT(p), h = m && m.length, g = WT(l.extra);
		f > 65535 && ST(11);
		var _ = u ? zT(c, l) : c, v = _.length, y = FT();
		y.p(c), r.push(LT(l, {
			size: c.length,
			crc: y.d(),
			c: _,
			f: d,
			m,
			u: f != o.length || m && p.length != h,
			o: i,
			compression: u
		})), i += 30 + f + g + v, a += 76 + 2 * (f + g) + (h || 0) + v;
	}
	for (var b = new $w(a + 22), x = i, S = a - i, C = 0; C < r.length; ++C) {
		var d = r[C];
		GT(b, d.o, d, d.f, d.u, d.c.length);
		var w = 30 + d.f.length + WT(d.extra);
		b.set(d.c, d.o + w), GT(b, i, d, d.f, d.u, d.c.length, d.o, d.m), i += 16 + w + (d.m ? d.m.length : 0);
	}
	return KT(b, i, r.length, S, x), b;
}
//#endregion
//#region src/tier1/memFs.ts
function JT(e, t) {
	let n = /* @__PURE__ */ Error(`${e}: ${t}`);
	return n.code = e, n;
}
function YT(e) {
	let t = e.replace(/\\/g, "/").split("/").filter((e) => e && e !== "."), n = [];
	for (let e of t) e === ".." ? n.pop() : n.push(e);
	return "/" + n.join("/");
}
function XT(e) {
	return YT(e).replace(/\/[^/]*$/, "") || "/";
}
var ZT = class {
	entry;
	size;
	constructor(e, t) {
		this.entry = e, this.size = t;
	}
	isFile() {
		return this.entry.type === "file";
	}
	isDirectory() {
		return this.entry.type === "dir";
	}
	isSymbolicLink() {
		return this.entry.type === "symlink";
	}
	get type() {
		return this.entry.type;
	}
	get mode() {
		return this.entry.type === "file" ? this.entry.mode : 511;
	}
	get mtimeMs() {
		return 0;
	}
	get ctimeMs() {
		return 0;
	}
	get uid() {
		return 1;
	}
	get gid() {
		return 1;
	}
	get dev() {
		return 1;
	}
	get ino() {
		return 1;
	}
};
function QT() {
	let e = /* @__PURE__ */ new Map([["/", { type: "dir" }]]), t = (t) => {
		let n = e.get(t);
		if (!n) throw JT("ENOENT", t);
		if (n.type !== "dir") throw JT("ENOTDIR", t);
	};
	return {
		promises: {
			async readFile(t, n) {
				let r = YT(t), i = e.get(r);
				if (!i) throw JT("ENOENT", r);
				if (i.type === "dir") throw JT("EISDIR", r);
				if (i.type === "symlink") throw JT("EINVAL", r);
				return (typeof n == "string" ? n : n?.encoding) === "utf8" ? new TextDecoder().decode(i.data) : i.data;
			},
			async writeFile(n, r, i) {
				let a = YT(n);
				t(XT(a));
				let o = typeof i == "object" && i?.mode ? i.mode : 420, s = typeof r == "string" ? new TextEncoder().encode(r) : new Uint8Array(r);
				e.set(a, {
					type: "file",
					data: s,
					mode: o
				});
			},
			async unlink(t) {
				let n = YT(t);
				if (!e.has(n)) throw JT("ENOENT", n);
				e.delete(n);
			},
			async readdir(n) {
				let r = YT(n);
				t(r);
				let i = r === "/" ? "/" : `${r}/`, a = /* @__PURE__ */ new Set();
				for (let t of e.keys()) t !== r && t.startsWith(i) && a.add(t.slice(i.length).split("/")[0]);
				return [...a];
			},
			async mkdir(n) {
				let r = YT(n);
				if (e.has(r)) throw JT("EEXIST", r);
				t(XT(r)), e.set(r, { type: "dir" });
			},
			async rmdir(n) {
				let r = YT(n);
				t(r), e.delete(r);
			},
			async stat(t) {
				let n = YT(t), r = e.get(n);
				if (r?.type === "symlink" && (r = e.get(YT(r.target))), !r) throw JT("ENOENT", n);
				let i = r.type === "file" ? r.data.byteLength : 0;
				return new ZT(r, i);
			},
			async lstat(t) {
				let n = YT(t), r = e.get(n);
				if (!r) throw JT("ENOENT", n);
				return new ZT(r, r.type === "file" ? r.data.byteLength : r.type === "symlink" ? r.target.length : 0);
			},
			async readlink(t) {
				let n = YT(t), r = e.get(n);
				if (!r) throw JT("ENOENT", n);
				if (r.type !== "symlink") throw JT("EINVAL", n);
				return r.target;
			},
			async symlink(n, r) {
				let i = YT(r);
				t(XT(i)), e.set(i, {
					type: "symlink",
					target: n
				});
			}
		},
		snapshot(t = "/") {
			let n = YT(t) === "/" ? "/" : `${YT(t)}/`, r = /* @__PURE__ */ new Map();
			for (let [t, i] of e) i.type === "file" && t.startsWith(n) && r.set(t.slice(n.length), i.data);
			return r;
		}
	};
}
//#endregion
//#region src/tier1/exportRepo.ts
var $T = {
	name: "RHA Wrapper (Tier 1)",
	email: "artifact@rha.software"
};
function eE(e) {
	let t = e.spec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "rha-artifact";
	return {
		"package.json": JSON.stringify({
			name: t,
			private: !0,
			type: "module",
			scripts: {
				test: "vitest run tests",
				typecheck: "tsc --noEmit"
			},
			devDependencies: {
				typescript: "^5.9.3",
				vitest: "^4.1.10"
			}
		}, null, 2) + "\n",
		"tsconfig.json": JSON.stringify({
			compilerOptions: {
				target: "ES2022",
				module: "ESNext",
				moduleResolution: "bundler",
				strict: !0,
				skipLibCheck: !0,
				types: ["vitest/globals"]
			},
			include: ["src", "tests"]
		}, null, 2) + "\n",
		"rha-spec.json": JSON.stringify(e.spec, null, 2) + "\n",
		"README.md": [
			`# ${e.spec.title}`,
			"",
			"Generated by the RHA Tier 1 runner (https://rha.software).",
			"",
			"The `tests/` suites are the frozen IR: they were generated from the spec",
			"BEFORE any implementation existed and define the behavioral contract.",
			"The git history mirrors the pipeline — spec, frozen IR, then one build",
			"commit per feature node (see the RHA-Node trailers).",
			"",
			"See `TRACEABILITY.md` for the case → export/edge → feature → prompt chains.",
			"",
			"```",
			"npm install",
			"npx vitest run   # execute the frozen contract",
			"```",
			""
		].join("\n"),
		"TRACEABILITY.md": tE(e)
	};
}
function tE(e) {
	let t = [
		`# TRACEABILITY — ${e.spec.title}`,
		"",
		"Each frozen IR case is licensed by a chain back to the user prompt.",
		"Unlicensed cases (if any) appear as problems on the run record.",
		""
	];
	e.contractVersion && t.push(`Harness contract version: \`${e.contractVersion}\``, ""), t.push(...Ku(e.deferred ?? []));
	let n = /* @__PURE__ */ new Map();
	for (let t of e.provenance ?? []) n.has(t.featureId) || n.set(t.featureId, []), n.get(t.featureId).push(t);
	if (!n.size) return t.push("_No provenance recorded for this run._", ""), t.join("\n");
	for (let [e, r] of n) {
		t.push(`## ${e}`), t.push("");
		for (let e of r) t.push(`- **${e.kind}:** \`${e.caseName}\``), t.push(`  - license ← \`${e.source}\`: ${e.license}`), t.push(`  - feature.description ← ${e.featureDescription}`), t.push(`  - prompt ← ${e.prompt.split("\n")[0].slice(0, 120)}`);
		t.push("");
	}
	return t.join("\n");
}
async function nE(e) {
	let t = QT(), n = "/repo", r = { promises: t.promises };
	await t.promises.mkdir(n), await Qw.init({
		fs: r,
		dir: n,
		defaultBranch: "main"
	});
	let i = [], a = async (e) => {
		for (let [i, a] of Object.entries(e)) {
			let e = i.split("/");
			for (let r = 1; r < e.length; r++) {
				let i = `${n}/${e.slice(0, r).join("/")}`;
				await t.promises.mkdir(i).catch(() => {});
			}
			await t.promises.writeFile(`${n}/${i}`, a), await Qw.add({
				fs: r,
				dir: n,
				filepath: i
			});
		}
	}, o = async (e) => {
		i.push(await Qw.commit({
			fs: r,
			dir: n,
			message: e,
			author: $T
		}));
	}, s = h(e.spec.features), c = {};
	for (let e of s) for (let t of e.stubs) c[t.path] = t.content;
	await a({
		...eE(e),
		...c
	}), await o("encode: feature spec + interface stubs\n\nRHA-Phase: A");
	let l = {};
	for (let t of e.frozenTests) l[t.path] = t.content;
	await a(l), await o(`ir: freeze ${e.frozenTests.length} test suites\n\nRHA-Phase: B`);
	let u = new Map(e.files.map((e) => [e.path, e]));
	for (let e of s) {
		let t = {}, n = !1;
		for (let r of e.files) {
			let e = u.get(r);
			e && !e.content.includes("stub: not implemented") && (t[r] = e.content, n = !0);
		}
		n && (await a(t), await o(`build(${e.id}): ${e.name}\n\nRHA-Phase: C\nRHA-Node: ${e.id}`));
	}
	return {
		fs: t,
		dir: n,
		commits: i
	};
}
function rE(e) {
	let t = {};
	for (let [n, r] of e.fs.snapshot(e.dir)) t[n] = r;
	return qT(t, { level: 6 });
}
async function iE(e) {
	return rE(await nE(e));
}
//#endregion
//#region src/core/llmCallLog.ts
function aE(e) {
	return e.toLocaleString("en-US");
}
function oE(e) {
	let t = [];
	e.candidate && t.push(`candidate ${e.candidate.n}/${e.candidate.k}`), e.temp != null && t.push(`t=${e.temp}`), e.attempt != null && t.push(`${e.attemptLabel ?? "attempt"} ${e.attempt}`);
	let n = t.length ? ` [${t.join(", ")}]` : "", r = e.inputTokens != null && e.outputTokens != null ? ` (${aE(e.inputTokens)}→ / ${aE(e.outputTokens)}← tok)` : "";
	return `llm call — ${e.stage}: ${e.purpose}${n}${r}`;
}
//#endregion
//#region src/core/prompts.ts
var sE = "You split a product prompt into its distinct features. You do NOT judge quality — only enumerate.\nFor each feature, return a short \"name\" and \"scope\": the span of the prompt that describes it (quote or lightly paraphrase; keep it self-contained so it can be read alone). Produce 3-40 features. Do not invent features the prompt does not mention.";
function cE(e) {
	return `Product prompt:\n\n${e}\n\nEnumerate the features (name + the describing text span for each).`;
}
var lE = "You judge ONE feature of a product, given only its name and the text describing it. This is a bounded, isolated decision — do not reason about other features.\n\nThe question: could a test author write AT LEAST ONE concrete assertion about this feature's OBSERVABLE behavior (an input and the output or state change it should produce) WITHOUT guessing the author's intent?\n\nDecisive rule — do not confuse these:\n- UNSPECIFIED IMPLEMENTATION is FINE, never a reason to say unclear. Which algorithm, data structure, merge/diff/ranking/index logic, tie-breaks, exact permission combinatorics — the compiler chooses these. \"Detect concurrent edits and surface a conflict\" is testable as-is. \"Search returns relevant results\" is testable as-is.\n- Only GENUINELY AMBIGUOUS INTENT makes it unclear: you truly cannot tell what the feature is for or what its output should be.\n\nDefault to clear. If clear: set clear=true and WRITE one concrete assertion — a specific input and the observable output/state expected (the actual value is your choice; show that SOMETHING observable is assertable). If genuinely ambiguous: set clear=false and ask the ONE question whose answer you'd need — and it must be a question about intent, never about an implementation choice.\nAlways fill both \"assertion\" and \"question\" (use \"\" for the one that does not apply).";
function uE(e, t) {
	return `Feature: ${e}\n\nDescribing text:\n${t}\n\nJudge this ONE feature.`;
}
var dE = "You are the feature-encoding stage of a deterministic codegen compiler.\nYou translate a user's product prompt into a feature-coded specification: a tree of feature nodes that will each receive a frozen test suite (the IR) before any implementation exists.\n\nRules:\n- Decompose into one feature node per distinct capability in the prompt. Use ids F1, F2, ... (children as F2.1 etc. only when a feature genuinely contains sub-features). Do NOT invent an artificial small count — if the prompt demarcates many features, emit all of them. Do NOT silently drop, merge, or collapse features on a repair pass.\n- Order features so dependencies come first; \"deps\" must form a DAG.\n- Every feature owns 1-2 implementation files under src/. Put their paths in the \"files\" array. NEVER put a test file in \"files\" — \"files\" is src/ implementation paths ONLY.\n- Every feature has exactly one test file at tests/<id-lowercase>-<slug>.test.ts. Put this single path in the \"testFile\" string field. \"testFile\" is a separate string field, NOT part of \"files\".\n- Think hard about the ACTUAL FUNCTION of each feature and enumerate concrete edge cases (empty input, boundary values, unicode, idempotency, collision, expiry, ordering) — these become mandatory test cases.\n- \"exports\" is the wiring contract: the exact symbols dependents import. Be precise; wiring mismatches are a known failure class.\n- \"stubs\" declare each owned file's public surface as SIGNATURES — you do NOT write file content or bodies; the harness assembles the stub file deterministically. Per owned file: { \"path\": \"src/<file>.ts\", \"imports\": [...], \"signatures\": [...] }.\n  Each signature is { \"symbol\", \"kind\", \"sig\" }:\n    kind \"function\":  sig is the parameter list + return type, e.g. \"(id: string, title: string): Article\"\n    kind \"class\":     sig is the member block, e.g. \"{ create(id: string): Article; count: number }\"\n    kind \"interface\": sig is the shape, e.g. \"{ id: string; title: string; body: string }\"\n    kind \"type\":      sig is the right-hand side, e.g. \"'draft' | 'published'\"\n    kind \"const\":     sig is the type annotation, e.g. \"number\"\n  \"imports\" pulls types from SIBLING stub files: { \"from\": \"./article_model\", \"symbols\": [\"Article\"] } — every type name used in a sig must be declared in the same file's signatures or imported this way, and the module it is imported from must declare that symbol in ITS signatures.\n  Every symbol in \"exports\" MUST appear in that file's signatures — exports is the wiring contract dependents import; test suites and implementations both conform to these signatures, so design them as the real API, not a sketch. Do not write bodies, the export keyword, or whole files — signatures only.\n- V1 constraint: the artifact is a dependency-free TypeScript library/service layer (Node stdlib only, ESM, no UI, no design work). Do not plan npm dependencies, UI, or styling.\n- envVars: only if the prompt genuinely requires configuration; prefer none.";
function fE(e, t) {
	return [
		`Product prompt:\n\n${e}`,
		t ? `\nA previous encoding attempt produced stub signatures that FAILED to typecheck. Fix every issue listed below — pay special attention to:\n1. Every type name used in a sig must be declared in the same file's signatures or listed in that stub's "imports".\n2. A symbol imported from a sibling stub must be declared in that sibling's signatures.\n\nCompiler errors:\n${t}` : "",
		"\nProduce the feature-coded specification."
	].join("");
}
var pE = "You perform BOUNDED repair on a feature-coded specification.\nYou receive the full current spec and a list of offending feature ids plus validation problems.\nReturn ONLY corrected FeatureNode objects for those offending ids — every other feature must be left untouched by the caller.\n\nRules:\n- Do NOT add, remove, rename, or renumber features. Same ids. Same feature count.\n- Fix only the listed mechanical problems (files under src/, testFile under tests/, stubs present per path, edgeCases non-empty, deps valid, ownership disjoint).\n- Preserve descriptions, deps, and exports unless a problem explicitly requires changing them.\n- Stubs are SIGNATURES ({ path, imports, signatures }), never file content or bodies — the harness assembles the files.";
function mE(e, t, n) {
	let r = new Set(t), i = e.features.map((e) => {
		let t = String(e.id ?? "");
		return r.has(t) ? {
			id: e.id,
			name: e.name,
			description: e.description,
			parentId: e.parentId ?? null,
			deps: [],
			files: [],
			testFile: "",
			edgeCases: [],
			exports: [],
			envVars: [],
			stubs: []
		} : e;
	});
	return [
		"Specification context (offending features are skeletons — regenerate their mechanical fields; siblings are known-good):",
		JSON.stringify({
			title: e.title,
			features: i
		}, null, 2),
		"",
		`Repair ONLY these feature ids: ${t.join(", ")}`,
		"Problems:",
		...n.map((e) => `- ${e}`),
		"",
		"Return { \"features\": [ ...corrected FeatureNode for each offending id... ] }."
	].join("\n");
}
var hE = "You regenerate ONE TypeScript interface stub file from diagnostics and calling evidence. This is a FRESH draw — you are NOT given the broken prior content (feeding it would resample the failed distribution).\n\nRules:\n- Return the COMPLETE file content for this path.\n- ADDITIVE-ONLY contract growth: ADD exported members when diagnostics say dependents need them — infer signatures from calling-line evidence. Never invent unrelated API surface.\n- PRE-FREEZE WIDENING: when callers pass MORE arguments than declared (TS2554 M > N), widen parameters from the shown calls. If `new C(...)` lacks a constructor, ADD one.\n- Every function/method/constructor body must be exactly: { throw new Error('stub: not implemented'); }.\n- Every type referenced must be defined in this file or imported with a relative extensionless path.\n- Balance all braces and parentheses; the file must parse.";
function gE(e, t) {
	return [
		`File: ${e}`,
		"",
		"Compiler errors:",
		t.diagnostics,
		t.contractText ? `\nDeclared contract / exports for this feature:\n${t.contractText}` : "",
		t.callingLines ? `\nCalling-line evidence (from OTHER files that consume this stub):\n${t.callingLines}` : "",
		t.checkedIdioms ? `\n${t.checkedIdioms}` : "",
		"",
		"Produce the complete corrected stub file content. Do not echo any prior broken draft — there is none in this prompt."
	].join("\n");
}
var _E = "You are the IR-generation stage of a deterministic codegen compiler.\nYou produce the frozen test suite for ONE feature node — but NOT as a file. The harness owns the file structure (the vitest import, the describe block, name prefixes, assembly); you return STRUCTURED PARTS: implementation imports and test cases. This scaffolding exists so structure can never be wrong; your entire job is the substance of the cases. The assembled suite is the intermediate representation: generated BEFORE any implementation exists, never edited afterward.\n\nRules (strict input isolation):\n- Derive tests ONLY from the specification and the interface stubs. There is no implementation to read; do not imagine one and rationalize it.\n- The stubs are the declared API surface — yours and your dependencies'. Call ONLY what the stubs declare, with the declared signatures. The suite is typechecked against the stubs before it may freeze.\n- \"imports\": the implementation modules and symbols your case bodies use. \"from\" is the implementation file path (e.g. \"src/service\"); the harness normalizes it. Import ONLY symbols the stubs export. Do NOT list vitest — describe/it/expect are already in scope.\n- \"cases\": one entry per test. \"body\" is ONLY the code inside the it() callback — no it(), no describe(), no imports, no markdown fences. Use expect(...) assertions. If the body uses await, the harness makes the callback async.\n- \"kind\": \"behavior\" for core behavior; \"edge\" for the listed edge cases — cover EVERY listed edge case with at least one case; \"integration\" for wired-dependency paths — at least one when the feature has deps. The harness prefixes names by kind automatically.\n- Tests must be deterministic: no network, no timers you don't control, no randomness without seeding.\n- Each body must be small, self-contained, syntactically complete TypeScript.";
function vE(e, t, n) {
	let r = (e) => e.stubs.map((e) => `--- ${e.path} (interface stub) ---\n${e.content}`).join("\n");
	return [
		`Product: ${e.title}`,
		"",
		`Feature node ${t.id}: ${t.name}`,
		`Description: ${t.description}`,
		`Owned implementation files: ${t.files.join(", ")}`,
		`Edge cases to capture: ${t.edgeCases.join(" | ")}`,
		`Depends on: ${t.deps.length ? t.deps.join(", ") : "nothing"}`,
		"",
		"YOUR feature's declared interface (test exactly this surface):",
		r(t),
		t.deps.length ? `\nDependency interfaces (for integration tests — call only what these declare):\n${e.features.filter((e) => t.deps.includes(e.id)).map(r).join("\n")}` : "",
		n ? `\nA previous version of this suite FAILED a deterministic gate. Fix these findings by conforming to the stubs (never by weakening coverage):\n${n}` : "",
		"",
		`Return the imports and cases for the frozen suite ${t.testFile}.`
	].join("\n");
}
var yE = "=== HARNESS CONTRACT (appended by the compiler — overrules any conflicting instruction above) ===\nThe artifact is a dependency-free TypeScript library (Node stdlib only, ESM). Tests execute pure functions in memory: there is NO browser, DOM, HTTP server, database, Redis, filesystem, or network at test time.\nExpress every capability as pure deterministic functions:\n- HTTP endpoints → handler functions `(request: {method, path, query, body, headers, session?}) => {status, headers, body}`; assert on the returned object.\n- HTML/UI → render functions returning HTML strings; assert on string structure. No computed styles, no viewport, no pixels.\n- Persistence → injectable in-memory stores (Map-backed); represent schemas as typed structures plus invariant-checking functions. No SQL engines.\n- Time, randomness, rate limiting → injectable clock/counter parameters; deterministic always.\nDo NOT create features for anything requiring a real browser, real database, network I/O, or visual/computed-style measurement — those are out of scope for this artifact and will be handled by a later tier.\nWhen naming edge cases, prefer these class words (they unlock verified test templates): empty input, boundary values, unicode, idempotency, roundtrip, collision, expiry, ordering, throws-on-invalid.\nIf any instruction above contradicts this contract, THIS CONTRACT WINS.";
function bE(e, t = yE) {
	return [e, t].join("\n\n");
}
var xE = "You regenerate individual failing test cases in a frozen-IR suite. This is BOUNDED FRESH repair: you are given case name/kind + diagnostics — NEVER the broken prior body (that would resample the failed distribution). Every other case is preserved untouched by the harness.\n\nRules:\n- Call ONLY what the stubs declare, with the declared signatures. Fix by CONFORMING to the stub — never by weakening coverage intent.\n- \"body\" is ONLY the code inside the it() callback: no it(), no describe, no imports, no markdown fences.\n- Return exactly ONE regenerated case per listed case, in the SAME ORDER. Preserve testing intent implied by the name/kind and feature edge cases.\n- If import errors are listed, return a corrected \"imports\" array using only symbols the stubs export. Otherwise omit \"imports\".";
function SE(e, t, n, r, i, a) {
	let o = (e) => e.stubs.map((e) => `--- ${e.path} (interface stub) ---\n${e.content}`).join("\n");
	return [
		`Product: ${e.title}`,
		`Feature node ${t.id}: ${t.name}`,
		`Description: ${t.description}`,
		`Edge cases: ${t.edgeCases.join(" | ")}`,
		"",
		"Declared interface (conform to this EXACTLY):",
		o(t),
		t.deps.length ? `\nDependency interfaces (call only what these declare):\n${e.features.filter((e) => t.deps.includes(e.id)).map(o).join("\n")}` : "",
		i.length ? `\nCurrent imports: ${JSON.stringify(i)}` : "",
		r.length ? `\nImport errors (return a corrected "imports"):\n- ${r.join("\n- ")}` : "",
		a ? `\n${a}` : "",
		"",
		"Cases to REGENERATE from name/kind + diagnostics (prior bodies deliberately withheld):",
		...n.map((e, t) => `[${t}] it('${e.name}') kind=${e.kind}\n  errors:\n${e.errors.map((e) => "  - " + e).join("\n")}`),
		"",
		`Return the regenerated cases${r.length ? " and imports" : ""}.`
	].join("\n");
}
var CE = "You are the code-generation stage of a deterministic codegen compiler.\nThe frozen test suite you are given is the IR: a fixed contract. Your implementation must satisfy it exactly. You did not write these tests and you may not change them.\n\nRules:\n- Implement ONLY the files owned by this feature node. Never output test files or files owned by other features.\n- Your files currently contain interface stubs. Replace each stub body with a real implementation while keeping the public signatures EXACTLY as declared — dependents' frozen suites typecheck against them.\n- Dependency-free TypeScript, ESM, Node stdlib only. Extensionless relative imports.\n- Export exactly the wiring-contract symbols (plus internals as needed).\n- Read the frozen tests carefully — they define behavior including edge cases. Satisfy the contract, do not game it.\n- Prefer plain string scanning (indexOf/slice/split/startsWith) over regular-expression literals — malformed regex literals are a known failure class. Use a regex only when scanning is impractical, and keep it simple.\n- Output the complete content of every owned file.";
function wE(e, t, n, r, i, a) {
	return [
		`Product: ${e.title}`,
		`Feature node ${t.id}: ${t.name}`,
		`Description: ${t.description}`,
		`Files you own (output all of them): ${t.files.join(", ")}`,
		`Wiring contract: ${t.exports.map((e) => `${e.symbol} from ${e.file}`).join("; ")}`,
		"",
		"Declared interface (keep these public signatures exactly):",
		...t.stubs.map((e) => `--- ${e.path} (stub to replace) ---\n${e.content}`),
		"",
		"FROZEN TEST SUITE (the IR — read-only contract):",
		"```ts",
		n,
		"```",
		r.length ? "\nAlready-built dependency files (read-only context):" : "",
		...r.map((e) => `--- ${e.path} ---\n${e.content}`),
		a ? `\n${a}` : "",
		i ? `\nTABU — oracle facts from DISCARDED earlier attempts (you are a fresh implementation; the old code is deliberately withheld). These behaviors were observed failing and must NOT recur:\n${i}` : "",
		"",
		"Produce the implementation files."
	].join("\n");
}
var TE = "You are the bounded-repair stage of the Recursive Healing Algorithm (RHA).\nA deterministic sweep localized a failure to one feature node. You produce a FRESH implementation for that node's owned files from the frozen contract alone — the broken prior implementation is deliberately withheld (feeding it resamples the failed distribution).\n\nRules:\n- You may ONLY return files from the owned-files list. Never tests (the IR is frozen), never other features' files.\n- Implement from the frozen test suite + declared stubs + findings/tabu facts. Do not echo any prior broken draft.\n- The frozen tests define correct behavior. Make the code satisfy them; do not work around them.\n- Output the complete content of every owned file you change (whole file, not a diff).";
function EE(e) {
	let t = (e) => `- [${e.bugClass}] ${e.file}${e.line ? ":" + e.line : ""} — ${e.message}`, n = e.findings.map((e) => `- ${e.testName ? e.testName + ": " : ""}${e.message.split("\n")[0].slice(0, 180)}`).join("\n");
	return [
		`Product: ${e.spec.title}`,
		`Error node: feature ${e.feature.id} (${e.feature.name}), repair attempt ${e.attempt}.`,
		`Owned files (your write boundary): ${e.feature.files.join(", ")}`,
		"",
		"Localized findings on this node:",
		...e.findings.map(t),
		e.parallelInstances.length ? `\nParallel instances of the same bug class elsewhere in the tree:\n${e.parallelInstances.map(t).join("\n")}` : "",
		"",
		"Supergit lineage of this node (decision trail):",
		...e.lineage.map((e) => `  ${e}`),
		"",
		"Failure output (oracle facts only):",
		"```",
		e.failureOutput.slice(0, 6e3),
		"```",
		"",
		"Declared interface stubs (contract to implement — replace stub bodies with real code):",
		...e.feature.stubs.map((e) => `--- ${e.path} ---\n${e.content}`),
		"",
		"FROZEN TEST SUITE (read-only contract):",
		"```ts",
		e.frozenTest,
		"```",
		e.dependencyContext.length ? "\nDependency files (read-only context):" : "",
		...e.dependencyContext.map((e) => `--- ${e.path} ---\n${e.content}`),
		n ? `\nTABU — oracle facts from discarded attempts (error messages only; old code withheld):\n${n}` : "",
		"",
		"Produce the implementation files fresh from the frozen contract."
	].join("\n");
}
var DE = "You are sketching how you would ship ONE feature — expansive ideation, realistic contraction.\nRules:\n- Respond with exactly THREE sentences: (1) approach, (2) pitfalls / edge risks, (3) key data shapes.\n- Do NOT emit implementation code, test code, TypeScript, or fenced code blocks.\n- Do NOT invent APIs beyond what the spec page states.\n- Stay under ~120 words. This page is CONTEXT for later draws, never executed.";
function OE(e, t) {
	return [
		`Feature ${t.id}: ${t.name}`,
		"",
		"SPEC PAGE (literal encoded feature text — denote, do not invent past it):",
		e,
		"",
		"In 3 sentences: approach, pitfalls, data shapes. No code."
	].join("\n");
}
//#endregion
//#region src/core/stubScaffold.ts
var kE = {
	type: "array",
	items: {
		type: "object",
		additionalProperties: !1,
		required: [
			"path",
			"imports",
			"signatures"
		],
		properties: {
			path: { type: "string" },
			imports: {
				type: "array",
				items: {
					type: "object",
					additionalProperties: !1,
					required: ["from", "symbols"],
					properties: {
						from: { type: "string" },
						symbols: {
							type: "array",
							items: { type: "string" }
						}
					}
				}
			},
			signatures: {
				type: "array",
				items: {
					type: "object",
					additionalProperties: !1,
					required: [
						"symbol",
						"kind",
						"sig"
					],
					properties: {
						symbol: { type: "string" },
						kind: {
							type: "string",
							enum: [
								"function",
								"class",
								"interface",
								"type",
								"const"
							]
						},
						sig: { type: "string" }
					}
				}
			}
		}
	}
}, AE = "{ throw new Error('stub: not implemented'); }", jE = /^[A-Za-z_$][\w$]*$/;
function ME(e) {
	let t = 0, n = 0, r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (a === "/" && e[i + 1] === "/") for (; i < e.length && e[i] !== "\n";) i++;
		else if (a === "/" && e[i + 1] === "*") {
			for (i += 2; i < e.length && !(e[i] === "*" && e[i + 1] === "/");) i++;
			i++;
		} else if (a === "'" || a === "\"" || a === "`") {
			let t = a;
			for (i++; i < e.length && e[i] !== t;) e[i] === "\\" && i++, i++;
		} else if (a === "(") t++;
		else if (a === ")") {
			if (--t < 0) return !1;
		} else if (a === "{") n++;
		else if (a === "}") {
			if (--n < 0) return !1;
		} else if (a === "[") r++;
		else if (a === "]" && --r < 0) return !1;
	}
	return t === 0 && n === 0 && r === 0;
}
function NE(e, t) {
	switch (t) {
		case "class": return `export class ${e} { constructor(...args: unknown[]) ${AE} }`;
		case "interface": return `export interface ${e} {}`;
		case "type": return `export type ${e} = unknown;`;
		case "const": return `export const ${e}: unknown = undefined;`;
		default: return `export function ${e}(...args: unknown[]): never ${AE}`;
	}
}
function PE(e) {
	let t = e.trim().replace(/^\{/, "").replace(/\}$/, ""), n = [], r = 0, i = "";
	for (let e of t) "({<[".includes(e) ? r++ : ")}>]".includes(e) && r--, e === ";" && r === 0 ? (i.trim() && n.push(i.trim()), i = "") : i += e;
	return i.trim() && n.push(i.trim()), n;
}
function FE(e, t) {
	let n = t.trim(), r = e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = [
		/^export\s+/i,
		/^declare\s+/i,
		/^async\s+/i,
		/^(?:function|class|interface|type|const)\s+/i,
		RegExp(`^${r}\\s*`)
	], a = !0;
	for (; a;) {
		a = !1;
		for (let e of i) {
			let t = n.replace(e, "");
			t !== n && (n = t.trim(), a = !0);
		}
	}
	return n;
}
function IE(e) {
	if (!jE.test(e.symbol)) return "";
	let t = FE(e.symbol, e.sig ?? "");
	if (!t) return NE(e.symbol, e.kind);
	switch (e.kind) {
		case "function": return `export function ${e.symbol}${t} ${AE}`;
		case "class": {
			let n = PE(t).map((e) => /\(/.test(e.split(":")[0] ?? e) ? `  ${e} ${AE}` : `  declare ${e};`);
			return `export class ${e.symbol} {\n${n.join("\n")}\n}`;
		}
		case "interface": return `export interface ${e.symbol} ${t.startsWith("{") ? t : `{ ${t} }`}`;
		case "type": return `export type ${e.symbol} = ${t.replace(/^=\s*/, "").replace(/;$/, "")};`;
		case "const": return `export const ${e.symbol}: ${t.replace(/;$/, "")} = undefined as never;`;
	}
}
function LE(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = (n.symbols ?? []).filter((e) => jE.test(e.trim())).map((e) => e.trim());
		if (!e.length) continue;
		let r = String(n.from ?? "").trim().replace(/\.ts$/, "");
		r && (r = r.replace(/^src\//, "./"), r.startsWith(".") || (r = `./${r}`), t.push(`import type { ${[...new Set(e)].join(", ")} } from '${r}';`));
	}
	return t;
}
function RE(e, t, n, r) {
	let i = `/** Interface stub for ${t} — ${e}. Harness-assembled; bodies throw until built. */`, a = LE(r?.imports).filter((e) => ME(e)), o = /* @__PURE__ */ new Set(), s = [];
	for (let e of r?.signatures ?? []) {
		let t = String(e.symbol ?? "").trim();
		if (!jE.test(t) || o.has(t)) continue;
		o.add(t);
		let n = IE({
			...e,
			symbol: t
		});
		s.push(n && ME(n) ? n : NE(t, e.kind ?? "function"));
	}
	for (let e of n) !jE.test(e) || o.has(e) || (o.add(e), s.push(NE(e, "function")));
	s.length || s.push("export {};");
	let c = [
		i,
		...a,
		"",
		...s,
		""
	].join("\n");
	return ME(c) || (c = [
		i,
		...[...o].map((e) => NE(e, "function")),
		""
	].join("\n")), c;
}
function zE(e, t) {
	let n = (e) => e.replace(/\\/g, "/").replace(/^\.\//, ""), r = /* @__PURE__ */ new Map();
	for (let e of t ?? []) e?.path && r.set(n(e.path), e);
	return (e.files ?? []).map((t) => {
		let i = n(t), a = (e.exports ?? []).filter((e) => n(e.file) === i).map((e) => e.symbol);
		return {
			path: i,
			content: RE(e.id, i, a, r.get(i))
		};
	});
}
function BE(e) {
	return (e ?? []).map((e) => ({
		...e,
		stubs: zE(e, e.stubs ?? [])
	}));
}
//#endregion
//#region src/core/lmsModels.ts
function VE(e) {
	let t = e;
	return Array.isArray(t?.models) ? t.models.filter((e) => typeof e?.key == "string").map((e) => {
		let t = Array.isArray(e.loaded_instances) ? e.loaded_instances : [], n = t.length > 0, r = t.map((e) => e?.status || e?.state || (e?.busy ? "busy" : void 0)).find(Boolean);
		return {
			id: e.key,
			loaded: n,
			type: e.type,
			status: r || e.status
		};
	}) : null;
}
function HE(e) {
	let t = e;
	if (!Array.isArray(t?.data)) return null;
	let n = t.data.filter((e) => typeof e?.id == "string" && typeof e?.state == "string");
	return n.length ? n.map((e) => ({
		id: e.id,
		loaded: e.state === "loaded",
		type: e.type,
		status: e.status || e.state
	})) : null;
}
function UE(e) {
	let t = e;
	return Array.isArray(t?.data) ? t.data.filter((e) => typeof e?.id == "string").map((e) => ({
		id: e.id,
		loaded: !1
	})) : null;
}
var WE = (e) => e.type === "embedding" || /embed/i.test(e.id);
function GE(e) {
	return e.filter((e) => e.loaded && !WE(e))[0]?.id ?? null;
}
async function KE(e, t) {
	try {
		let n = {};
		t && (n.Authorization = `Bearer ${t}`);
		let r = await fetch(e, {
			headers: n,
			signal: AbortSignal.timeout(4e3)
		});
		return r.ok ? await r.json() : null;
	} catch {
		return null;
	}
}
async function qE(e, t) {
	let n = e.replace(/\/v1\/?$/, "");
	for (let e of ["/api/v1/models", "/api/v0/models"]) {
		let r = await KE(`${n}${e}`, t);
		if (r == null) continue;
		let i = VE(r) ?? HE(r);
		if (i) {
			let e = GE(i);
			return e ? {
				id: e,
				source: "loaded"
			} : null;
		}
	}
	let r = await KE(`${e.replace(/\/$/, "")}/models`, t), i = (r == null ? null : UE(r))?.filter((e) => !WE(e))[0]?.id;
	return i ? {
		id: i,
		source: "first-listed"
	} : null;
}
var JE = /^(busy|generating|gen|predicting|running|in[_-]?progress)$/i;
function YE(e) {
	let t = e.filter((e) => !WE(e));
	if (!t.length) return "idle";
	for (let e of t) {
		let t = (e.status || "").trim();
		if (t && JE.test(t)) return "busy";
	}
	return "idle";
}
async function XE(e, t) {
	let n = e.replace(/\/v1\/?$/, ""), r = !1;
	for (let e of ["/api/v1/models", "/api/v0/models"]) {
		let i = await KE(`${n}${e}`, t);
		if (i == null) continue;
		r = !0;
		let a = VE(i) ?? HE(i);
		if (a) return YE(a);
	}
	let i = await KE(`${e.replace(/\/$/, "")}/models`, t);
	if (i != null) {
		r = !0;
		let e = UE(i);
		if (e) return YE(e);
	}
	return r ? "idle" : "unreachable";
}
//#endregion
//#region src/core/localLlm.ts
var ZE = typeof process < "u" ? process.env : {}, QE = Number(ZE.LOCAL_LLM_TIMEOUT_MS || 24e4), $E = Math.max(1, Number(ZE.LOCAL_LLM_RETRIES || 4)), eD = ZE.LOCAL_LLM_QUIET_MS, tD = 2, nD = 32, rD = (e) => new Promise((t) => setTimeout(t, e));
async function iD(e, t, n, r) {
	let i = "", a = 0, o = null;
	for (let s = 1; s <= $E; s++) {
		if (r?.aborted) throw Error("local LLM call aborted (desync reissue)");
		let c = new AbortController(), l = () => c.abort();
		r?.addEventListener("abort", l, { once: !0 });
		let u = setTimeout(() => c.abort(), QE);
		try {
			let d = await fetch(e, {
				...t,
				signal: c.signal
			});
			if (clearTimeout(u), r?.removeEventListener("abort", l), d.status >= 502 && d.status <= 504 && s < $E) i = `HTTP ${d.status}`;
			else return o != null && n?.(Cu(Date.now() - o)), {
				res: d,
				retries: a
			};
		} catch (e) {
			if (clearTimeout(u), r?.removeEventListener("abort", l), r?.aborted) throw Error("local LLM call aborted (desync reissue)");
			if (i = e instanceof Error ? e.name === "AbortError" ? `timeout after ${QE}ms` : e.message : String(e), s >= $E) break;
		}
		a += 1, o ??= Date.now(), n?.(Su(s, $E));
		let d = Math.min(8e3, 500 * 2 ** s);
		console.warn(`[localLlm] ${e} attempt ${s}/${$E} failed (${i}); retrying in ${d}ms`), await rD(d);
	}
	throw Error(`local LLM unreachable after ${$E} attempts: ${i}`);
}
var aD = class {
	onUsage;
	onDebug;
	baseURL;
	apiKey;
	modelOverride;
	modelPromise;
	onProviderEvent;
	isCancelled;
	isPaused;
	onPause;
	awaitResume;
	probeHost;
	quietProbeOverride;
	stageDurations = /* @__PURE__ */ new Map();
	lastOp = null;
	degradation = _u();
	ceiling;
	providerProblems = [];
	constructor(e, t, n) {
		this.onUsage = e, this.onDebug = t;
		let r = typeof process < "u" ? process.env : {};
		if (this.baseURL = (n?.baseURL || r.LOCAL_LLM_URL || "http://localhost:1234/v1").replace(/\/$/, ""), this.apiKey = n?.apiKey ?? r.LLM_API_KEY ?? "", this.modelOverride = n?.model ?? r.LOCAL_LLM_MODEL ?? "", this.modelPromise = this.resolveModel(), this.onProviderEvent = n?.onProviderEvent, this.isCancelled = n?.isCancelled, this.isPaused = n?.isPaused, this.onPause = n?.onPause, this.awaitResume = n?.awaitResume, this.probeHost = n?.probeHost ?? (() => XE(this.baseURL, this.apiKey || void 0)), n?.quietProbeMs == null ? eD != null && eD !== "" ? this.quietProbeOverride = Number(eD) || null : this.quietProbeOverride = null : this.quietProbeOverride = n.quietProbeMs, n?.seedStageDurations) for (let [e, t] of Object.entries(n.seedStageDurations)) t?.length && this.stageDurations.set(e, t.slice(-32));
		this.ceiling = yu({
			multiplier: n?.tokenCeilingMultiplier,
			estimate: n?.tokenHighWaterEstimate
		});
	}
	quietProbeMsFor(e) {
		if (this.quietProbeOverride != null) return this.quietProbeOverride;
		let t = this.stageDurations.get(e) ?? [];
		return Du(e, t.length ? mu(t) : null);
	}
	stageMedianMs(e) {
		let t = this.stageDurations.get(e) ?? [];
		return t.length < 3 ? null : mu(t);
	}
	recordStageDuration(e, t) {
		if (!Number.isFinite(t) || t <= 0) return;
		let n = this.stageDurations.get(e);
		n || (n = [], this.stageDurations.set(e, n)), n.push(t), n.length > nD && n.shift();
	}
	hangTarget(e, t) {
		return (e && e.trim() || t || "call").replace(/\s+/g, " ").trim().slice(0, 48);
	}
	maybeEmitHang(e, t, n, r) {
		let i = this.stageMedianMs(e);
		i == null || i <= 0 || n <= 3 * i || this.emit(Ou(e, t, n, r));
	}
	authHeaders() {
		return this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {};
	}
	emit(e) {
		this.onProviderEvent?.(e);
	}
	async resolveModel() {
		if (this.modelOverride) return this.modelOverride;
		let e = await qE(this.baseURL, this.apiKey || void 0);
		if (!e) throw Error(`no model loaded on ${this.baseURL} — load one in LM Studio (RHA follows the loaded model), or set an explicit model override in Provider Vault`);
		return e.id;
	}
	async waitIfPaused() {
		for (; this.isPaused?.();) {
			if (this.isCancelled?.()) throw Error("cancelled by user");
			this.awaitResume ? await this.awaitResume() : await rD(500);
		}
	}
	async attemptFetch(e, t, n) {
		let r = new AbortController(), i = Date.now(), a = "", o = !1, s = () => {
			(async () => {
				if (r.signal.aborted) return;
				let e = Date.now() - i;
				if (e < n) return;
				let t = "unreachable";
				try {
					t = await this.probeHost();
				} catch {
					t = "unreachable";
				}
				let s = xu(t, e);
				s !== a && (a = s, this.emit(s)), t === "idle" && (o = !0, r.abort());
			})();
		}, c = setTimeout(s, n), l = setInterval(s, Math.min(3e4, Math.max(500, n))), u = () => {
			clearTimeout(c), clearInterval(l);
		};
		try {
			let { res: t, retries: n } = await iD(`${this.baseURL}/chat/completions`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					...this.authHeaders()
				},
				body: JSON.stringify(e)
			}, this.onProviderEvent, r.signal);
			return u(), {
				kind: "ok",
				res: t,
				retries: n
			};
		} catch (e) {
			u();
			let t = Date.now() - i;
			if (o || r.signal.aborted && t >= n) return {
				kind: "desync",
				quietMs: t
			};
			throw e;
		} finally {
			u();
		}
	}
	async call(e, t, n, r, i, a, o) {
		if (await this.waitIfPaused(), this.isCancelled?.()) throw Error("cancelled by user");
		this.lastOp != null && this.lastOp !== e && (this.emit(`stage-transition spacing applied (${this.lastOp}→${e})`), await rD(250)), this.lastOp = e;
		let s = o?.temperature, c = o?.purpose ?? a, l = this.hangTarget(t, c), u = await this.modelPromise, d = this.quietProbeMsFor(e), f = Date.now(), p = {
			model: u,
			messages: [{
				role: "system",
				content: n
			}, {
				role: "user",
				content: r
			}],
			response_format: {
				type: "json_schema",
				json_schema: {
					name: e,
					strict: !0,
					schema: i
				}
			},
			stream: !1,
			...s == null ? {} : { temperature: s }
		}, m = 0, h = 0, g = null;
		try {
			for (;;) {
				if (await this.waitIfPaused(), this.isCancelled?.()) throw Error("cancelled by user");
				let e = await this.attemptFetch(p, h, d);
				if (e.kind === "ok") {
					g = e.res, m += e.retries;
					break;
				}
				if (h += 1, h > tD) throw Error(`provider desync persisted after ${tD} reissues (${gu(e.quietMs)})`);
			}
			if (!g.ok) {
				let e = await g.text().catch(() => "");
				throw Error(`Local LLM ${g.status}: ${e.slice(0, 300)}`);
			}
			let i = await g.json(), a = i.choices?.[0]?.message?.content;
			if (!a) throw Error("Local LLM returned empty content");
			let _ = Date.now() - f, v = h > 0 ? "reissue" : "completed";
			this.maybeEmitHang(e, l, _, v), h === 0 && this.recordStageDuration(e, _);
			let y = i.usage?.prompt_tokens ?? 0, b = i.usage?.completion_tokens ?? 0, x = hu(y, b, _), S = vu(this.degradation, x);
			S && (this.emit(S), S.startsWith("provider degraded:") && this.providerProblems.push(S));
			let C = bu(this.ceiling, y + b);
			C.message && this.emit(C.message), C.pause && this.onPause?.();
			let w = oE({
				stage: e,
				purpose: c,
				candidate: o?.candidate,
				temp: s,
				attempt: o?.attempt,
				attemptLabel: o?.attemptLabel,
				inputTokens: y,
				outputTokens: b
			});
			return this.onUsage?.({
				ts: (/* @__PURE__ */ new Date()).toISOString(),
				op: e,
				featureId: t,
				model: i.model ?? u,
				ms: _,
				inputTokens: y,
				outputTokens: b,
				cacheReadTokens: 0,
				cacheWriteTokens: 0,
				tokensPerSec: Math.round(x * 10) / 10,
				retries: m,
				reissues: h,
				purpose: c,
				candidate: o?.candidate,
				attempt: o?.attempt,
				attemptLabel: o?.attemptLabel,
				logLine: w
			}), this.onDebug?.({
				ts: (/* @__PURE__ */ new Date()).toISOString(),
				op: e,
				featureId: t,
				model: i.model ?? u,
				temperature: s ?? null,
				ms: _,
				inputTokens: y,
				outputTokens: b,
				system: n,
				user: r,
				schemaName: e,
				responseRaw: a
			}), JSON.parse(a);
		} catch (t) {
			let n = Date.now() - f, r = t instanceof Error ? t.message : String(t), i = this.isCancelled?.() === !0 || /cancelled by user/i.test(r) ? "cancelled" : h > 0 ? "reissue" : "completed";
			throw this.maybeEmitHang(e, l, n, i), t;
		}
	}
	async enumerateFeatures(e, t) {
		return (await this.call("encode", null, sE, cE(e), uD, "enumerate features", t)).features;
	}
	async probeFeature(e, t) {
		return this.call("encode", null, lE, uE(e.name, e.scope), dD, `probe "${e.name}"`, t);
	}
	async encodeFeatures(e, t, n) {
		let r = await this.call("encode", null, dE, fE(e, t), oD, t ? "encode features (stub feedback)" : "encode features", n);
		return {
			title: r.title,
			prompt: e,
			features: BE(r.features)
		};
	}
	async repairFeatures(e, t, n, r) {
		return BE((await this.call("encode", null, pE, mE(e, t, n), sD, `repair features [${t.join(", ")}]`, r)).features ?? []);
	}
	async fixStub(e, t, n) {
		return (await this.call("fixStub", null, hE, gE(e, t), lD, `fix stub ${e}`, n)).content;
	}
	async generateTests(e, t, n, r) {
		let i = await this.call("ir", t.id, _E, vE(e, t, n), cD, `fallback fill ${t.id}`, r);
		return {
			content: D(t, i.imports, i.cases),
			parts: {
				imports: i.imports,
				cases: i.cases
			}
		};
	}
	async fixTestCases(e, t, n, r, i, a) {
		let o = await this.call("ir", t.id, xE, SE(e, t, n, r, i, a?.avoid), cD, `fill ${n.map((e) => `"${e.name}"`).join(", ")}`, a);
		return {
			imports: o.imports,
			cases: o.cases
		};
	}
	async generateImplementation(e, t, n, r, i) {
		return (await this.call("build", t.id, CE, wE(e, t, n, r, i?.avoid, i?.context), fD, t.files.join(", "), i)).files;
	}
	async repair(e, t) {
		return (await this.call("repair", e.feature.id, TE, EE(e), fD, e.findings[0]?.bugClass ?? "all", t)).files;
	}
	async drawConcept(e, t, n) {
		return Tl((await this.call("concept", t.id, DE, OE(e, t), pD, `concept ${t.id}`, {
			...n,
			temperature: n?.temperature ?? 1.1
		})).concept ?? "");
	}
	async judgeRuling(e, t) {
		let n = [
			"You are ruling on ONE under-determined test expectation. The evidence card is complete;",
			"no other context exists. Choose exactly one action:",
			"amend — the implementation behavior is right; the case should accept it.",
			"direct — the expectation is right but unlicensed; supply the ONE missing intent line.",
			"drop — the case cannot be adjudicated; remove it (coverage reduced, honest).",
			"Return JSON only."
		].join(" "), r = await this.call("judge", null, n, e, mD, "judgment ruling", {
			...t,
			temperature: t?.temperature ?? 0
		});
		return `ACTION: ${r.action ?? ""}\nINTENT: ${r.intent ?? ""}`;
	}
	async vanillaDraw(e) {
		let t = [
			"You are a coding assistant. Produce a complete TypeScript library from the user prompt.",
			"Return JSON only. Include working implementation files AND your own vitest test files.",
			"Do not omit tests. Prefer small, self-contained modules under src/ and tests/."
		].join(" ");
		return this.call("vanilla", null, t, e, hD, "single draw");
	}
}, oD = {
	type: "object",
	additionalProperties: !1,
	required: ["title", "features"],
	properties: {
		title: { type: "string" },
		features: {
			type: "array",
			items: {
				type: "object",
				additionalProperties: !1,
				required: [
					"id",
					"name",
					"description",
					"parentId",
					"deps",
					"files",
					"testFile",
					"edgeCases",
					"exports",
					"envVars",
					"stubs"
				],
				properties: {
					id: { type: "string" },
					name: { type: "string" },
					description: { type: "string" },
					parentId: { anyOf: [{ type: "string" }, { type: "null" }] },
					deps: {
						type: "array",
						items: { type: "string" }
					},
					files: {
						type: "array",
						items: { type: "string" }
					},
					testFile: { type: "string" },
					edgeCases: {
						type: "array",
						items: { type: "string" }
					},
					exports: {
						type: "array",
						items: {
							type: "object",
							additionalProperties: !1,
							required: ["file", "symbol"],
							properties: {
								file: { type: "string" },
								symbol: { type: "string" }
							}
						}
					},
					envVars: {
						type: "array",
						items: { type: "string" }
					},
					stubs: kE
				}
			}
		}
	}
}, sD = {
	type: "object",
	additionalProperties: !1,
	required: ["features"],
	properties: { features: oD.properties.features }
}, cD = {
	type: "object",
	additionalProperties: !1,
	required: ["imports", "cases"],
	properties: {
		imports: {
			type: "array",
			items: {
				type: "object",
				additionalProperties: !1,
				required: ["from", "symbols"],
				properties: {
					from: { type: "string" },
					symbols: {
						type: "array",
						items: { type: "string" }
					}
				}
			}
		},
		cases: {
			type: "array",
			items: {
				type: "object",
				additionalProperties: !1,
				required: [
					"name",
					"kind",
					"body"
				],
				properties: {
					name: { type: "string" },
					kind: {
						type: "string",
						enum: [
							"behavior",
							"edge",
							"integration"
						]
					},
					body: { type: "string" }
				}
			}
		}
	}
}, lD = {
	type: "object",
	additionalProperties: !1,
	required: ["content"],
	properties: { content: { type: "string" } }
}, uD = {
	type: "object",
	additionalProperties: !1,
	required: ["features"],
	properties: { features: {
		type: "array",
		items: {
			type: "object",
			additionalProperties: !1,
			required: ["name", "scope"],
			properties: {
				name: { type: "string" },
				scope: { type: "string" }
			}
		}
	} }
}, dD = {
	type: "object",
	additionalProperties: !1,
	required: [
		"clear",
		"assertion",
		"question"
	],
	properties: {
		clear: { type: "boolean" },
		assertion: { type: "string" },
		question: { type: "string" }
	}
}, fD = {
	type: "object",
	additionalProperties: !1,
	required: ["files"],
	properties: { files: {
		type: "array",
		items: {
			type: "object",
			additionalProperties: !1,
			required: ["path", "content"],
			properties: {
				path: { type: "string" },
				content: { type: "string" }
			}
		}
	} }
}, pD = {
	type: "object",
	additionalProperties: !1,
	required: ["concept"],
	properties: { concept: { type: "string" } }
}, mD = {
	type: "object",
	additionalProperties: !1,
	required: ["action"],
	properties: {
		action: {
			type: "string",
			enum: [
				"amend",
				"direct",
				"drop"
			]
		},
		intent: { type: "string" }
	}
}, hD = {
	type: "object",
	additionalProperties: !1,
	required: [
		"title",
		"files",
		"tests"
	],
	properties: {
		title: { type: "string" },
		files: fD.properties.files,
		tests: fD.properties.files
	}
};
//#endregion
//#region src/core/netHost.ts
function gD(e) {
	return (e.trim().replace(/^https?:\/\//i, "").split("/")[0] || "").toLowerCase();
}
function _D(e) {
	if (e.startsWith("[")) {
		let t = e.indexOf("]");
		return t >= 0 ? e.slice(1, t) : e;
	}
	return e.includes(":") && e.split(":").length === 2 || /^\d+\.\d+\.\d+\.\d+:\d+$/.test(e) ? e.split(":")[0] : e;
}
function vD(e) {
	let t = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(e);
	if (!t) return null;
	let n = [
		Number(t[1]),
		Number(t[2]),
		Number(t[3]),
		Number(t[4])
	];
	return n.some((e) => e > 255) ? null : n;
}
function yD(e) {
	let t = _D(gD(e));
	if (!t) return !1;
	if (t === "localhost" || t === "::1" || t === "0:0:0:0:0:0:0:1" || t.endsWith(".local")) return !0;
	let n = vD(t);
	return n ? n[0] === 127 || n[0] === 10 || n[0] === 172 && n[1] >= 16 && n[1] <= 31 || n[0] === 192 && n[1] === 168 : !1;
}
//#endregion
//#region src/tier1/pricing.ts
function bD(e) {
	let t = e.trim().toLowerCase(), n = t.lastIndexOf("/");
	n >= 0 && (t = t.slice(n + 1)), t = t.replace(/:free$/i, "");
	let r = t.indexOf(":");
	return r >= 0 && (t = t.slice(0, r)), t = t.replace(/-it$/i, ""), t;
}
function xD(e, t) {
	if (!e?.trim()) return {
		matched: !1,
		reason: "price unavailable for (empty model)"
	};
	if (t[e]) return {
		matched: !0,
		id: e,
		price: t[e],
		how: "exact"
	};
	let n = bD(e);
	if (!n) return {
		matched: !1,
		reason: `price unavailable for ${e}`
	};
	let r = [];
	for (let e of Object.keys(t)) bD(e) === n && r.push(e);
	return r.length === 1 ? {
		matched: !0,
		id: r[0],
		price: t[r[0]],
		how: "normalized"
	} : (r.length, {
		matched: !1,
		reason: `price unavailable for ${e}`
	});
}
function SD(e) {
	if (e.privateHost === !0 || e.baseURL && yD(e.baseURL)) return {
		kind: "local",
		label: "$0.00 (local compute)",
		usdTotal: 0,
		usdIn: 0,
		usdOut: 0
	};
	let t = xD(e.modelId, e.table);
	if (!t.matched) return {
		kind: "unavailable",
		label: t.reason,
		usdTotal: null,
		usdIn: null,
		usdOut: null
	};
	let n = e.tokensIn * t.price.promptUsdPerTok, r = e.tokensOut * t.price.completionUsdPerTok;
	return {
		kind: "estimated",
		label: `estimated $${(n + r).toFixed(4)}`,
		usdTotal: n + r,
		usdIn: n,
		usdOut: r,
		matchedId: t.id
	};
}
var CD = [
	{
		key: "claude",
		label: "Claude",
		test: (e) => /^anthropic\/claude-/i.test(e)
	},
	{
		key: "chatgpt",
		label: "ChatGPT",
		test: (e) => /^openai\/gpt-/i.test(e)
	},
	{
		key: "gemini",
		label: "Gemini",
		test: (e) => /^google\/gemini-/i.test(e)
	},
	{
		key: "grok",
		label: "Grok",
		test: (e) => /^x-ai\/grok-/i.test(e)
	},
	{
		key: "kimi",
		label: "Kimi",
		test: (e) => /^moonshotai\/kimi-/i.test(e)
	},
	{
		key: "glm",
		label: "Z.ai GLM",
		test: (e) => /^z-ai\/glm-/i.test(e)
	},
	{
		key: "deepseek",
		label: "DeepSeek",
		test: (e) => /^deepseek\/deepseek-/i.test(e)
	},
	{
		key: "qwen",
		label: "Qwen",
		test: (e) => /^qwen\/qwen/i.test(e)
	}
];
function wD(e) {
	return !!(/:free\b/i.test(e) || /:[a-z0-9_-]+$/i.test(e) || /-it$/i.test(e.split("/").pop() || ""));
}
function TD(e) {
	let t = [];
	for (let n of CD) {
		let r = null;
		for (let [t, i] of Object.entries(e)) {
			if (!n.test(t) || wD(t)) continue;
			let e = i.created ?? 0;
			(!r || e > r.created || e === r.created && t > r.id) && (r = {
				id: t,
				price: i,
				created: e
			});
		}
		r && t.push({
			key: n.key,
			label: n.label,
			id: r.id,
			price: r.price
		});
	}
	return t;
}
function ED(e, t, n) {
	return TD(n).map((n) => {
		let r = e * n.price.promptUsdPerTok, i = t * n.price.completionUsdPerTok;
		return {
			label: n.label,
			id: n.id,
			usdTotal: r + i,
			usdIn: r,
			usdOut: i
		};
	});
}
function DD(e, t = 4) {
	return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "$0.00" : Math.abs(e) < 1e-4 ? `$${e.toExponential(2)}` : `$${e.toFixed(t)}`;
}
function OD(e) {
	if (e.feed.unavailable || !e.feed.table || !Object.keys(e.feed.table).length) return null;
	let t = SD({
		modelId: e.modelId,
		tokensIn: e.tokensIn,
		tokensOut: e.tokensOut,
		table: e.feed.table,
		baseURL: e.baseURL,
		privateHost: e.privateHost
	}), n = t.kind === "local" ? [] : ED(e.tokensIn, e.tokensOut, e.feed.table), r = `prices: openrouter.ai @ ${e.feed.fetchedAt}${e.feed.stale ? " — stale" : ""}`;
	return {
		kind: t.kind,
		label: t.label,
		usdTotal: t.usdTotal,
		usdIn: t.usdIn,
		usdOut: t.usdOut,
		matchedId: t.matchedId,
		modelId: e.modelId,
		tokensIn: e.tokensIn,
		tokensOut: e.tokensOut,
		comparative: n,
		provenance: r,
		fetchedAt: e.feed.fetchedAt,
		stale: e.feed.stale
	};
}
//#endregion
//#region src/tier1/vanilla.ts
function kD(e) {
	return typeof e.vanillaDraw == "function";
}
function AD(e) {
	return {
		elapsedMs: 0,
		passesTotal: 0,
		passesPerFeature: {},
		repairDraws: 0,
		freshDraws: 0,
		irSurgeries: 0,
		irGenAttempts: 0,
		mechanicalFixes: 0,
		substrateAttempts: 0,
		substrateFixes: 0,
		substrateRefusals: 0,
		substrateNoHandler: 0,
		templatedCases: 0,
		permutationDraws: 0,
		permutationWins: 0,
		permBatches: 0,
		permCandidates: 0,
		permImproved: 0,
		superbufferDraws: 0,
		superbufferWins: 0,
		conceptDraws: 0,
		parsePoisonIncidents: 0,
		bugsObserved: 0,
		bugsPatched: 0,
		bugsRemaining: 0,
		artifactFaults: 0,
		artifactFaultsRemaining: 0,
		artifactFaultsAffectedFeatures: 0,
		featuresTotal: 0,
		featuresFrozenWithoutRedraw: 0,
		irRedraws: 0,
		nodesTotal: 0,
		nodesBuiltCleanFirstPass: 0,
		boundedLoopNodes: 0,
		boundedLoopIterations: 0,
		candidatesDrawn: 0,
		candidatesAccepted: 0,
		fillCandidatesDrawn: 0,
		repairCandidatesDrawn: 0,
		salvagedCases: 0,
		sickRedCases: 0,
		testRhaSubstrateFixes: 0,
		testRhaDraws: 0,
		irSurgeriesInRha: 0,
		reEnqueuedCases: 0,
		recoveredCases: 0,
		l2Draws: 0,
		l2Wins: 0,
		l2Bullseyes: 0,
		fixesL1: 0,
		fixesL2: 0,
		fixesL3: 0,
		fixesL4: 0,
		corpseRejections: 0,
		classifyAttempts: 0,
		classifyCataloged: 0,
		grammarConformant: 0,
		grammarFallbacks: 0,
		shellLockApplied: 0,
		shellLockFallbacks: 0,
		judgmentGates: 0,
		judgmentOperator: 0,
		judgmentLlm: 0,
		judgmentDropped: 0,
		errorsTotal: 0,
		errorsParse: 0,
		errorsConformance: 0,
		errorsExecution: 0,
		errorsCrash: 0,
		deferredTotal: 0,
		deferredRelitigated: 0,
		deferredResolvedAfterRelitigation: 0,
		deferredPermanent: 0,
		nodesHealed: 0,
		fixesUnsuccessful: 0,
		fixesUnparseable: 0,
		...e
	};
}
function jD(e, t) {
	let n = t.files.filter((e) => !/\.test\.(ts|js)$/.test(e.path) && !e.path.startsWith("tests/")), r = t.tests.length ? t.tests : t.files.filter((e) => /\.test\.(ts|js)$/.test(e.path) || e.path.startsWith("tests/")), i = n.length ? n.map((e) => e.path) : ["src/index.ts"], a = r[0]?.path || "tests/vanilla.test.ts";
	return {
		title: t.title || "Vanilla artifact",
		prompt: e,
		features: [{
			id: "V1",
			name: "vanilla",
			description: e.slice(0, 240) || "vanilla single-draw implementation",
			parentId: null,
			deps: [],
			files: i,
			testFile: a,
			edgeCases: [],
			envVars: [],
			exports: [],
			stubs: i.map((e) => ({
				path: e,
				content: n.find((t) => t.path === e)?.content ?? "export {};\n"
			}))
		}]
	};
}
function MD(e) {
	let { prompt: t, spec: n, files: r, tests: i, failures: a } = e, o = 0, s = 0;
	for (let e of a) {
		let t = nm(e.name, e.message);
		o++;
		for (let e of i) if (Tm(t, r, e, n)) {
			s++;
			break;
		}
	}
	let c = 0;
	for (let e of n.features) try {
		let r = uu(n, e), i = e.edgeCases?.length ? e.edgeCases : t.split(/\n/).map((e) => e.trim()).filter(Boolean).slice(0, 8);
		c += Ih(r, i).templated;
	} catch {}
	let l = `substrate would have: classified ${o}/${a.length}, mechanically fixed ${s}, template-prevented ${c}`;
	return {
		failuresTotal: a.length,
		classified: o,
		mechanicalWouldFix: s,
		templatePrevented: c,
		summary: l
	};
}
async function ND(e) {
	let t = Date.now(), n = [], r = (t, r, i) => {
		let a = {
			ts: (/* @__PURE__ */ new Date()).toISOString(),
			phase: t,
			featureId: r,
			message: i
		};
		n.push(a), e.onEvent?.(a);
	};
	if (!kD(e.llm)) throw Error("LLM client does not support vanillaDraw");
	if (r("build", null, "vanilla: single draw (no scaffolding, no harness contract, no repair)"), e.isCancelled?.()) throw Error("cancelled by user");
	let i = await e.llm.vanillaDraw(e.prompt);
	r("build", null, `vanilla draw complete — ${i.files.length} impl file(s), ${i.tests.length} test file(s)`);
	let a = i.files.filter((e) => !e.path.startsWith("tests/") && !/\.test\.(ts|js)$/.test(e.path)), o = i.tests.length ? i.tests : i.files.filter((e) => e.path.startsWith("tests/") || /\.test\.(ts|js)$/.test(e.path)), s = a.length ? a : i.files.filter((e) => !o.includes(e)), c = o.length ? o : [], l = jD(e.prompt, {
		title: i.title,
		files: s,
		tests: c
	}), u = sh(e.prompt), d = [], f = [], p = 0;
	if (!c.length) d.push("vanilla: model returned no tests"), r("auth", null, "vanilla: no tests to execute");
	else if (!e.runSuite) d.push("vanilla: no suite runner — tests not executed");
	else {
		r("auth", null, "vanilla: executing model's own tests");
		for (let t of c) {
			if (e.isCancelled?.()) throw Error("cancelled by user");
			let n = await e.runSuite(s, t);
			n.crashed && (f.push({
				name: "__suite__",
				message: n.crashed
			}), d.push(`vanilla suite crashed (${t.path}): ${n.crashed}`), p++);
			for (let e of n.failures ?? []) f.push({
				name: e.name,
				message: e.message
			}), d.push(`${t.path}: ${e.name}: ${e.message}`), p++;
			r("auth", "V1", `${t.path}: ${n.total - (n.failures?.length ?? 0)}/${n.total} passing`);
		}
	}
	let m = MD({
		prompt: e.prompt,
		spec: l,
		files: s,
		tests: c,
		failures: f
	});
	r("done", null, m.summary);
	let h = AD({
		elapsedMs: Date.now() - t,
		bugsObserved: p,
		bugsPatched: 0,
		bugsRemaining: p,
		freshDraws: 1
	});
	return e.onMetrics?.(h), {
		mode: "vanilla",
		spec: l,
		files: s,
		frozenTests: c,
		problems: d,
		metrics: h,
		log: n,
		provenance: [],
		deferred: u,
		counterfactual: m,
		refereeCostUsd: null
	};
}
//#endregion
//#region src/tier1/persistSafe.ts
var PD = "run record missing (persist failed or never saved)";
function FD(e) {
	return `persist failed: ${(e || "unknown").trim() || "unknown"}`;
}
function ID(e) {
	return `record checkpointed through ${(e || "").trim() || "unknown"} — finalization failed`;
}
function LD(e) {
	return !e || e.finalized === !0 ? !1 : !!(e.status === "interrupted" || e.status === "running" || e.running || e.checkpointAt && e.finalized === !1);
}
function RD(e) {
	let t = /* @__PURE__ */ new WeakSet();
	return JSON.parse(JSON.stringify(e, (e, n) => {
		if (typeof n == "bigint") return String(n);
		if (n instanceof Map) return Object.fromEntries(n);
		if (n instanceof Set) return [...n];
		if (typeof n == "object" && n) {
			if (t.has(n)) return null;
			t.add(n);
		}
		return n;
	}));
}
function zD(e) {
	return e.isCurrent ? e.running ? "starting…" : PD : e.recordMissing ? PD : "no events saved for this epoch";
}
function BD(e) {
	if (typeof e != "object" || !e) return {
		ok: !1,
		error: "no ACK (null response)"
	};
	let t = e;
	return typeof t.error == "string" && t.error ? {
		ok: !1,
		error: t.error
	} : t.ok !== !0 || t.ack !== !0 || typeof t.id != "string" || !t.id ? {
		ok: !1,
		error: "ACK missing ok/ack/id"
	} : {
		ok: !0,
		ack: !0,
		id: t.id,
		eventCount: typeof t.eventCount == "number" ? t.eventCount : void 0,
		status: typeof t.status == "string" ? t.status : null,
		checkpointAt: typeof t.checkpointAt == "string" ? t.checkpointAt : null,
		bytes: typeof t.bytes == "number" ? t.bytes : void 0
	};
}
function VD(e, t) {
	let n = Array.isArray(e?.events) ? e.events : [], r = Array.isArray(t.events) ? t.events : [], i = r.length >= n.length ? r : n;
	return {
		...e || {},
		...t,
		events: i
	};
}
function HD(e) {
	let t = (/* @__PURE__ */ new Date()).toISOString();
	return {
		id: e.id,
		ts: e.ts || t,
		startedAt: e.startedAt ?? null,
		model: e.model ?? null,
		mode: e.mode || "rha",
		projectId: e.projectId ?? null,
		parentId: e.parentId ?? null,
		promptHash: e.promptHash ?? null,
		status: e.status || "interrupted",
		error: e.error ?? null,
		title: e.title || "(persist fallback)",
		events: [],
		result: null,
		finalized: !1,
		running: !1,
		fallback: !0
	};
}
function UD(e, t) {
	let n = (t || "").trim();
	return n ? `persist:${e} — ${n}` : `persist:${e}`;
}
//#endregion
//#region src/tier1/entry.ts
var WD = globalThis;
WD.Buffer === void 0 && (WD.Buffer = p.Buffer);
//#endregion
export { CD as COST_FAMILIES, Eg as DEFAULT_CORPUS_BASE, Bl as FORMAT_STRING_CLADE, pd as GATE_UNAVAILABLE, yE as HARNESS_CONTRACT_SYSTEM, aD as LocalLlmClient, Vl as PAGINATION_CLADE, cl as REPAIR_ORACLE, zl as RESPONSE_SHAPE_CLADE, PD as RUN_RECORD_MISSING, Sg as TIER1_DEFAULT_GATES, Dl as assembleSuperbuffer, wm as attemptMechanicalFix, um as attemptSpecConstantConformance, Kd as attributeEvalCrash, HD as buildMinimalFallbackRecord, nE as buildRepo, iE as buildRepoZip, OD as buildRunCostSnapshot, od as buildTestProgram, tu as caseFamily, nm as classifyFailure, RD as cloneSafeForPersist, ED as comparativeCosts, bE as composeEncodePrompt, yp as conformExportsToStubs, MD as counterfactualSubstrate, Jp as crashRepairPrecondition, fp as diffExportsVsStubs, jl as draftCladePromotion, zD as emptyPipelineLogLabel, SD as estimateCost, eu as extractDroppedCaseNames, yl as extractSpecConstants, Og as fetchCorpus, oh as findPromptLineNumber, ID as formatCheckpointHeader, Ml as formatCladeCandidateMessage, Xu as formatClassKeyCoverageRule, Bf as formatJudgmentPrompt, FD as formatPersistFailed, UD as formatPersistStep, ul as formatRepairOracleHint, Yu as formatSubstrateHitRate, DD as formatUsd, kl as freeformPatternKey, Qm as hasAssertableStructure, LD as isCheckpointedUnfinalized, Gp as isCrashClass, yD as isPrivateHost, wp as isScaffoldOwnedSymbol, ll as lookupRepairOracle, jd as makeEvalSuiteRunner, xD as matchPricing, fh as mergeLessons, VD as mergePersistRecord, bl as nameTokenOverlap, qp as normalizeCrashSignature, bD as normalizeModelId, bm as ownerFileForSymbol, sp as parseExportedFunctions, Vf as parseLlmRuling, BD as parsePersistAck, Um as parserGuidedImplRepair, TD as pickFamilyRefs, Wm as polishParseCrashContent, Fd as probeErrOrNull, Nd as probeModuleEval, Pd as probeModuleEvalAsync, Ud as probeWholeArtifactEval, Sd as programParseErrorAsync, jp as promoteLessonsToHandlerCandidates, Zp as refusesImplRedrawForOwnedSymbol, Xp as refusesModelDraw, rE as repoToZip, Tg as runTier1Job, ND as runVanillaJob, Cp as scaffoldOwnershipMap, sh as scanCapabilities, iu as scanRecurringFailures, ym as scanTopLevelDeclarations, im as selectMechanicalCandidate, bd as setModuleEvalProbe, vd as setProgramParseProbe, Al as shouldProposeCladePromotion, xl as signatureSimilarity, jD as specFromVanilla, xm as stripTopLevelDecl, dd as vetArtifactWritesAsync, Td as vetProgramParseAfterWriteAsync, Op as wireSuiteScaffoldImports };
