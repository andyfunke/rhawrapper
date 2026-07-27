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
		if (H(e, ArrayBuffer) || e && H(e.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (H(e, SharedArrayBuffer) || e && H(e.buffer, SharedArrayBuffer))) return _(e, t, n);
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
		if (H(e, Uint8Array)) {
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
		if (e.length !== void 0) return typeof e.length != "number" || U(e.length) ? o(0) : h(e);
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
		if (H(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)), H(t, Uint8Array) && (t = s.from(t, t.offset, t.byteLength)), !s.isBuffer(e) || !s.isBuffer(t)) throw TypeError("The \"buf1\", \"buf2\" arguments must be one of type Buffer or Uint8Array");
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
			if (H(t, Uint8Array)) i + t.length > r.length ? (s.isBuffer(t) || (t = s.from(t)), t.copy(r, i)) : Uint8Array.prototype.set.call(r, t, i);
			else if (s.isBuffer(t)) t.copy(r, i);
			else throw TypeError("\"list\" argument must be an Array of Buffers");
			i += t.length;
		}
		return r;
	};
	function x(e, t) {
		if (s.isBuffer(e)) return e.length;
		if (ArrayBuffer.isView(e) || H(e, ArrayBuffer)) return e.byteLength;
		if (typeof e != "string") throw TypeError("The \"string\" argument must be one of type string, Buffer, or ArrayBuffer. Received type " + typeof e);
		let n = e.length, r = arguments.length > 2 && arguments[2] === !0;
		if (!r && n === 0) return 0;
		let i = !1;
		for (;;) switch (t) {
			case "ascii":
			case "latin1":
			case "binary": return n;
			case "utf8":
			case "utf-8": return me(e).length;
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return n * 2;
			case "hex": return n >>> 1;
			case "base64": return _e(e).length;
			default:
				if (i) return r ? -1 : me(e).length;
				t = ("" + t).toLowerCase(), i = !0;
		}
	}
	s.byteLength = x;
	function S(e, t, n) {
		let r = !1;
		if ((t === void 0 || t < 0) && (t = 0), t > this.length || ((n === void 0 || n > this.length) && (n = this.length), n <= 0) || (n >>>= 0, t >>>= 0, n <= t)) return "";
		for (e ||= "utf8";;) switch (e) {
			case "hex": return ie(this, t, n);
			case "utf8":
			case "utf-8": return k(this, t, n);
			case "ascii": return re(this, t, n);
			case "latin1":
			case "binary": return M(this, t, n);
			case "base64": return ne(this, t, n);
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return ae(this, t, n);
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
		return e === 0 ? "" : arguments.length === 0 ? k(this, 0, e) : S.apply(this, arguments);
	}, s.prototype.toLocaleString = s.prototype.toString, s.prototype.equals = function(e) {
		if (!s.isBuffer(e)) throw TypeError("Argument must be a Buffer");
		return this === e || s.compare(this, e) === 0;
	}, s.prototype.inspect = function() {
		let t = "", n = e.INSPECT_MAX_BYTES;
		return t = this.toString("hex", 0, n).replace(/(.{2})/g, "$1 ").trim(), this.length > n && (t += " ... "), "<Buffer " + t + ">";
	}, r && (s.prototype[r] = s.prototype.inspect), s.prototype.compare = function(e, t, n, r, i) {
		if (H(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)), !s.isBuffer(e)) throw TypeError("The \"target\" argument must be one of type Buffer or Uint8Array. Received type " + typeof e);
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
		if (typeof n == "string" ? (r = n, n = 0) : n > 2147483647 ? n = 2147483647 : n < -2147483648 && (n = -2147483648), n = +n, U(n) && (n = i ? 0 : e.length - 1), n < 0 && (n = e.length + n), n >= e.length) {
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
			if (U(r)) return o;
			e[n + o] = r;
		}
		return o;
	}
	function ee(e, t, n, r) {
		return V(me(t, e.length - n), e, n, r);
	}
	function D(e, t, n, r) {
		return V(he(t), e, n, r);
	}
	function te(e, t, n, r) {
		return V(_e(t), e, n, r);
	}
	function O(e, t, n, r) {
		return V(ge(t, e.length - n), e, n, r);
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
			case "binary": return D(this, e, t, n);
			case "base64": return te(this, e, t, n);
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return O(this, e, t, n);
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
	function ne(e, n, r) {
		return n === 0 && r === e.length ? t.fromByteArray(e) : t.fromByteArray(e.slice(n, r));
	}
	function k(e, t, n) {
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
		return j(r);
	}
	var A = 4096;
	function j(e) {
		let t = e.length;
		if (t <= A) return String.fromCharCode.apply(String, e);
		let n = "", r = 0;
		for (; r < t;) n += String.fromCharCode.apply(String, e.slice(r, r += A));
		return n;
	}
	function re(e, t, n) {
		let r = "";
		n = Math.min(e.length, n);
		for (let i = t; i < n; ++i) r += String.fromCharCode(e[i] & 127);
		return r;
	}
	function M(e, t, n) {
		let r = "";
		n = Math.min(e.length, n);
		for (let i = t; i < n; ++i) r += String.fromCharCode(e[i]);
		return r;
	}
	function ie(e, t, n) {
		let r = e.length;
		(!t || t < 0) && (t = 0), (!n || n < 0 || n > r) && (n = r);
		let i = "";
		for (let r = t; r < n; ++r) i += W[e[r]];
		return i;
	}
	function ae(e, t, n) {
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
	function N(e, t, n) {
		if (e % 1 != 0 || e < 0) throw RangeError("offset is not uint");
		if (e + t > n) throw RangeError("Trying to access beyond buffer length");
	}
	s.prototype.readUintLE = s.prototype.readUIntLE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || N(e, t, this.length);
		let r = this[e], i = 1, a = 0;
		for (; ++a < t && (i *= 256);) r += this[e + a] * i;
		return r;
	}, s.prototype.readUintBE = s.prototype.readUIntBE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || N(e, t, this.length);
		let r = this[e + --t], i = 1;
		for (; t > 0 && (i *= 256);) r += this[e + --t] * i;
		return r;
	}, s.prototype.readUint8 = s.prototype.readUInt8 = function(e, t) {
		return e >>>= 0, t || N(e, 1, this.length), this[e];
	}, s.prototype.readUint16LE = s.prototype.readUInt16LE = function(e, t) {
		return e >>>= 0, t || N(e, 2, this.length), this[e] | this[e + 1] << 8;
	}, s.prototype.readUint16BE = s.prototype.readUInt16BE = function(e, t) {
		return e >>>= 0, t || N(e, 2, this.length), this[e] << 8 | this[e + 1];
	}, s.prototype.readUint32LE = s.prototype.readUInt32LE = function(e, t) {
		return e >>>= 0, t || N(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
	}, s.prototype.readUint32BE = s.prototype.readUInt32BE = function(e, t) {
		return e >>>= 0, t || N(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
	}, s.prototype.readBigUInt64LE = G(function(e) {
		e >>>= 0, R(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && pe(e, this.length - 8);
		let r = t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24, i = this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
		return BigInt(r) + (BigInt(i) << BigInt(32));
	}), s.prototype.readBigUInt64BE = G(function(e) {
		e >>>= 0, R(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && pe(e, this.length - 8);
		let r = t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e], i = this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
		return (BigInt(r) << BigInt(32)) + BigInt(i);
	}), s.prototype.readIntLE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || N(e, t, this.length);
		let r = this[e], i = 1, a = 0;
		for (; ++a < t && (i *= 256);) r += this[e + a] * i;
		return i *= 128, r >= i && (r -= 2 ** (8 * t)), r;
	}, s.prototype.readIntBE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || N(e, t, this.length);
		let r = t, i = 1, a = this[e + --r];
		for (; r > 0 && (i *= 256);) a += this[e + --r] * i;
		return i *= 128, a >= i && (a -= 2 ** (8 * t)), a;
	}, s.prototype.readInt8 = function(e, t) {
		return e >>>= 0, t || N(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
	}, s.prototype.readInt16LE = function(e, t) {
		e >>>= 0, t || N(e, 2, this.length);
		let n = this[e] | this[e + 1] << 8;
		return n & 32768 ? n | 4294901760 : n;
	}, s.prototype.readInt16BE = function(e, t) {
		e >>>= 0, t || N(e, 2, this.length);
		let n = this[e + 1] | this[e] << 8;
		return n & 32768 ? n | 4294901760 : n;
	}, s.prototype.readInt32LE = function(e, t) {
		return e >>>= 0, t || N(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
	}, s.prototype.readInt32BE = function(e, t) {
		return e >>>= 0, t || N(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
	}, s.prototype.readBigInt64LE = G(function(e) {
		e >>>= 0, R(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && pe(e, this.length - 8);
		let r = this[e + 4] + this[e + 5] * 2 ** 8 + this[e + 6] * 2 ** 16 + (n << 24);
		return (BigInt(r) << BigInt(32)) + BigInt(t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24);
	}), s.prototype.readBigInt64BE = G(function(e) {
		e >>>= 0, R(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && pe(e, this.length - 8);
		let r = (t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
		return (BigInt(r) << BigInt(32)) + BigInt(this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n);
	}), s.prototype.readFloatLE = function(e, t) {
		return e >>>= 0, t || N(e, 4, this.length), n.read(this, e, !0, 23, 4);
	}, s.prototype.readFloatBE = function(e, t) {
		return e >>>= 0, t || N(e, 4, this.length), n.read(this, e, !1, 23, 4);
	}, s.prototype.readDoubleLE = function(e, t) {
		return e >>>= 0, t || N(e, 8, this.length), n.read(this, e, !0, 52, 8);
	}, s.prototype.readDoubleBE = function(e, t) {
		return e >>>= 0, t || N(e, 8, this.length), n.read(this, e, !1, 52, 8);
	};
	function oe(e, t, n, r, i, a) {
		if (!s.isBuffer(e)) throw TypeError("\"buffer\" argument must be a Buffer instance");
		if (t > i || t < a) throw RangeError("\"value\" argument is out of bounds");
		if (n + r > e.length) throw RangeError("Index out of range");
	}
	s.prototype.writeUintLE = s.prototype.writeUIntLE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, n >>>= 0, !r) {
			let r = 2 ** (8 * n) - 1;
			oe(this, e, t, n, r, 0);
		}
		let i = 1, a = 0;
		for (this[t] = e & 255; ++a < n && (i *= 256);) this[t + a] = e / i & 255;
		return t + n;
	}, s.prototype.writeUintBE = s.prototype.writeUIntBE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, n >>>= 0, !r) {
			let r = 2 ** (8 * n) - 1;
			oe(this, e, t, n, r, 0);
		}
		let i = n - 1, a = 1;
		for (this[t + i] = e & 255; --i >= 0 && (a *= 256);) this[t + i] = e / a & 255;
		return t + n;
	}, s.prototype.writeUint8 = s.prototype.writeUInt8 = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
	}, s.prototype.writeUint16LE = s.prototype.writeUInt16LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 2, 65535, 0), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
	}, s.prototype.writeUint16BE = s.prototype.writeUInt16BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
	}, s.prototype.writeUint32LE = s.prototype.writeUInt32LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 4, 4294967295, 0), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
	}, s.prototype.writeUint32BE = s.prototype.writeUInt32BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 4, 4294967295, 0), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
	};
	function P(e, t, n, r, i) {
		fe(t, r, i, e, n, 7);
		let a = Number(t & BigInt(4294967295));
		e[n++] = a, a >>= 8, e[n++] = a, a >>= 8, e[n++] = a, a >>= 8, e[n++] = a;
		let o = Number(t >> BigInt(32) & BigInt(4294967295));
		return e[n++] = o, o >>= 8, e[n++] = o, o >>= 8, e[n++] = o, o >>= 8, e[n++] = o, n;
	}
	function F(e, t, n, r, i) {
		fe(t, r, i, e, n, 7);
		let a = Number(t & BigInt(4294967295));
		e[n + 7] = a, a >>= 8, e[n + 6] = a, a >>= 8, e[n + 5] = a, a >>= 8, e[n + 4] = a;
		let o = Number(t >> BigInt(32) & BigInt(4294967295));
		return e[n + 3] = o, o >>= 8, e[n + 2] = o, o >>= 8, e[n + 1] = o, o >>= 8, e[n] = o, n + 8;
	}
	s.prototype.writeBigUInt64LE = G(function(e, t = 0) {
		return P(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
	}), s.prototype.writeBigUInt64BE = G(function(e, t = 0) {
		return F(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
	}), s.prototype.writeIntLE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, !r) {
			let r = 2 ** (8 * n - 1);
			oe(this, e, t, n, r - 1, -r);
		}
		let i = 0, a = 1, o = 0;
		for (this[t] = e & 255; ++i < n && (a *= 256);) e < 0 && o === 0 && this[t + i - 1] !== 0 && (o = 1), this[t + i] = (e / a >> 0) - o & 255;
		return t + n;
	}, s.prototype.writeIntBE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, !r) {
			let r = 2 ** (8 * n - 1);
			oe(this, e, t, n, r - 1, -r);
		}
		let i = n - 1, a = 1, o = 0;
		for (this[t + i] = e & 255; --i >= 0 && (a *= 256);) e < 0 && o === 0 && this[t + i + 1] !== 0 && (o = 1), this[t + i] = (e / a >> 0) - o & 255;
		return t + n;
	}, s.prototype.writeInt8 = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
	}, s.prototype.writeInt16LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
	}, s.prototype.writeInt16BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
	}, s.prototype.writeInt32LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 4, 2147483647, -2147483648), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
	}, s.prototype.writeInt32BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || oe(this, e, t, 4, 2147483647, -2147483648), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
	}, s.prototype.writeBigInt64LE = G(function(e, t = 0) {
		return P(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
	}), s.prototype.writeBigInt64BE = G(function(e, t = 0) {
		return F(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
	});
	function I(e, t, n, r, i, a) {
		if (n + r > e.length || n < 0) throw RangeError("Index out of range");
	}
	function L(e, t, r, i, a) {
		return t = +t, r >>>= 0, a || I(e, t, r, 4, 34028234663852886e22, -34028234663852886e22), n.write(e, t, r, i, 23, 4), r + 4;
	}
	s.prototype.writeFloatLE = function(e, t, n) {
		return L(this, e, t, !0, n);
	}, s.prototype.writeFloatBE = function(e, t, n) {
		return L(this, e, t, !1, n);
	};
	function se(e, t, r, i, a) {
		return t = +t, r >>>= 0, a || I(e, t, r, 8, 17976931348623157e292, -17976931348623157e292), n.write(e, t, r, i, 52, 8), r + 8;
	}
	s.prototype.writeDoubleLE = function(e, t, n) {
		return se(this, e, t, !0, n);
	}, s.prototype.writeDoubleBE = function(e, t, n) {
		return se(this, e, t, !1, n);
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
	var ce = {};
	function le(e, t, n) {
		ce[e] = class extends n {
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
	le("ERR_BUFFER_OUT_OF_BOUNDS", function(e) {
		return e ? `${e} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
	}, RangeError), le("ERR_INVALID_ARG_TYPE", function(e, t) {
		return `The "${e}" argument must be of type number. Received type ${typeof t}`;
	}, TypeError), le("ERR_OUT_OF_RANGE", function(e, t, n) {
		let r = `The value of "${e}" is out of range.`, i = n;
		return Number.isInteger(n) && Math.abs(n) > 2 ** 32 ? i = ue(String(n)) : typeof n == "bigint" && (i = String(n), (n > BigInt(2) ** BigInt(32) || n < -(BigInt(2) ** BigInt(32))) && (i = ue(i)), i += "n"), r += ` It must be ${t}. Received ${i}`, r;
	}, RangeError);
	function ue(e) {
		let t = "", n = e.length, r = +(e[0] === "-");
		for (; n >= r + 4; n -= 3) t = `_${e.slice(n - 3, n)}${t}`;
		return `${e.slice(0, n)}${t}`;
	}
	function de(e, t, n) {
		R(t, "offset"), (e[t] === void 0 || e[t + n] === void 0) && pe(t, e.length - (n + 1));
	}
	function fe(e, t, n, r, i, a) {
		if (e > n || e < t) {
			let r = typeof t == "bigint" ? "n" : "", i;
			throw i = a > 3 ? t === 0 || t === BigInt(0) ? `>= 0${r} and < 2${r} ** ${(a + 1) * 8}${r}` : `>= -(2${r} ** ${(a + 1) * 8 - 1}${r}) and < 2 ** ${(a + 1) * 8 - 1}${r}` : `>= ${t}${r} and <= ${n}${r}`, new ce.ERR_OUT_OF_RANGE("value", i, e);
		}
		de(r, i, a);
	}
	function R(e, t) {
		if (typeof e != "number") throw new ce.ERR_INVALID_ARG_TYPE(t, "number", e);
	}
	function pe(e, t, n) {
		throw Math.floor(e) === e ? t < 0 ? new ce.ERR_BUFFER_OUT_OF_BOUNDS() : new ce.ERR_OUT_OF_RANGE(n || "offset", `>= ${+!!n} and <= ${t}`, e) : (R(e, n), new ce.ERR_OUT_OF_RANGE(n || "offset", "an integer", e));
	}
	var z = /[^+/0-9A-Za-z-_]/g;
	function B(e) {
		if (e = e.split("=")[0], e = e.trim().replace(z, ""), e.length < 2) return "";
		for (; e.length % 4 != 0;) e += "=";
		return e;
	}
	function me(e, t) {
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
	function he(e) {
		let t = [];
		for (let n = 0; n < e.length; ++n) t.push(e.charCodeAt(n) & 255);
		return t;
	}
	function ge(e, t) {
		let n, r, i, a = [];
		for (let o = 0; o < e.length && !((t -= 2) < 0); ++o) n = e.charCodeAt(o), r = n >> 8, i = n % 256, a.push(i), a.push(r);
		return a;
	}
	function _e(e) {
		return t.toByteArray(B(e));
	}
	function V(e, t, n, r) {
		let i;
		for (i = 0; i < r && !(i + n >= t.length || i >= e.length); ++i) t[i + n] = e[i];
		return i;
	}
	function H(e, t) {
		return e instanceof t || e != null && e.constructor != null && e.constructor.name != null && e.constructor.name === t.name;
	}
	function U(e) {
		return e !== e;
	}
	var W = (function() {
		let e = "0123456789abcdef", t = Array(256);
		for (let n = 0; n < 16; ++n) {
			let r = n * 16;
			for (let i = 0; i < 16; ++i) t[r + i] = e[n] + e[i];
		}
		return t;
	})();
	function G(e) {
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
async function D(e) {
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
var te = {
	behavior: "",
	edge: "edge: ",
	integration: "integration: "
};
function O(e) {
	let t = e.trim().replace(/\.ts$/, "").replace(/^\.\//, "");
	return t.startsWith("src/") && (t = "../" + t), t;
}
function ne(e, t, n) {
	return k(e, t, n).content;
}
function k(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = O(e.from);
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
		let n = te[e.kind] ?? "", r = e.name.trim().replace(/\\/g, "\\\\").replace(/'/g, "\\'");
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
var A;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e._abstract = 1] = "_abstract", e[e._accessor = 2] = "_accessor", e[e._as = 3] = "_as", e[e._assert = 4] = "_assert", e[e._asserts = 5] = "_asserts", e[e._async = 6] = "_async", e[e._await = 7] = "_await", e[e._checks = 8] = "_checks", e[e._constructor = 9] = "_constructor", e[e._declare = 10] = "_declare", e[e._enum = 11] = "_enum", e[e._exports = 12] = "_exports", e[e._from = 13] = "_from", e[e._get = 14] = "_get", e[e._global = 15] = "_global", e[e._implements = 16] = "_implements", e[e._infer = 17] = "_infer", e[e._interface = 18] = "_interface", e[e._is = 19] = "_is", e[e._keyof = 20] = "_keyof", e[e._mixins = 21] = "_mixins", e[e._module = 22] = "_module", e[e._namespace = 23] = "_namespace", e[e._of = 24] = "_of", e[e._opaque = 25] = "_opaque", e[e._out = 26] = "_out", e[e._override = 27] = "_override", e[e._private = 28] = "_private", e[e._protected = 29] = "_protected", e[e._proto = 30] = "_proto", e[e._public = 31] = "_public", e[e._readonly = 32] = "_readonly", e[e._require = 33] = "_require", e[e._satisfies = 34] = "_satisfies", e[e._set = 35] = "_set", e[e._static = 36] = "_static", e[e._symbol = 37] = "_symbol", e[e._type = 38] = "_type", e[e._unique = 39] = "_unique", e[e._using = 40] = "_using";
})(A ||= {});
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/types.js
/* istanbul ignore file */
var j;
(function(e) {
	e[e.PRECEDENCE_MASK = 15] = "PRECEDENCE_MASK", e[e.IS_KEYWORD = 16] = "IS_KEYWORD", e[e.IS_ASSIGN = 32] = "IS_ASSIGN", e[e.IS_RIGHT_ASSOCIATIVE = 64] = "IS_RIGHT_ASSOCIATIVE", e[e.IS_PREFIX = 128] = "IS_PREFIX", e[e.IS_POSTFIX = 256] = "IS_POSTFIX", e[e.IS_EXPRESSION_START = 512] = "IS_EXPRESSION_START", e[e.num = 512] = "num", e[e.bigint = 1536] = "bigint", e[e.decimal = 2560] = "decimal", e[e.regexp = 3584] = "regexp", e[e.string = 4608] = "string", e[e.name = 5632] = "name", e[e.eof = 6144] = "eof", e[e.bracketL = 7680] = "bracketL", e[e.bracketR = 8192] = "bracketR", e[e.braceL = 9728] = "braceL", e[e.braceBarL = 10752] = "braceBarL", e[e.braceR = 11264] = "braceR", e[e.braceBarR = 12288] = "braceBarR", e[e.parenL = 13824] = "parenL", e[e.parenR = 14336] = "parenR", e[e.comma = 15360] = "comma", e[e.semi = 16384] = "semi", e[e.colon = 17408] = "colon", e[e.doubleColon = 18432] = "doubleColon", e[e.dot = 19456] = "dot", e[e.question = 20480] = "question", e[e.questionDot = 21504] = "questionDot", e[e.arrow = 22528] = "arrow", e[e.template = 23552] = "template", e[e.ellipsis = 24576] = "ellipsis", e[e.backQuote = 25600] = "backQuote", e[e.dollarBraceL = 27136] = "dollarBraceL", e[e.at = 27648] = "at", e[e.hash = 29184] = "hash", e[e.eq = 29728] = "eq", e[e.assign = 30752] = "assign", e[e.preIncDec = 32640] = "preIncDec", e[e.postIncDec = 33664] = "postIncDec", e[e.bang = 34432] = "bang", e[e.tilde = 35456] = "tilde", e[e.pipeline = 35841] = "pipeline", e[e.nullishCoalescing = 36866] = "nullishCoalescing", e[e.logicalOR = 37890] = "logicalOR", e[e.logicalAND = 38915] = "logicalAND", e[e.bitwiseOR = 39940] = "bitwiseOR", e[e.bitwiseXOR = 40965] = "bitwiseXOR", e[e.bitwiseAND = 41990] = "bitwiseAND", e[e.equality = 43015] = "equality", e[e.lessThan = 44040] = "lessThan", e[e.greaterThan = 45064] = "greaterThan", e[e.relationalOrEqual = 46088] = "relationalOrEqual", e[e.bitShiftL = 47113] = "bitShiftL", e[e.bitShiftR = 48137] = "bitShiftR", e[e.plus = 49802] = "plus", e[e.minus = 50826] = "minus", e[e.modulo = 51723] = "modulo", e[e.star = 52235] = "star", e[e.slash = 53259] = "slash", e[e.exponent = 54348] = "exponent", e[e.jsxName = 55296] = "jsxName", e[e.jsxText = 56320] = "jsxText", e[e.jsxEmptyText = 57344] = "jsxEmptyText", e[e.jsxTagStart = 58880] = "jsxTagStart", e[e.jsxTagEnd = 59392] = "jsxTagEnd", e[e.typeParameterStart = 60928] = "typeParameterStart", e[e.nonNullAssertion = 61440] = "nonNullAssertion", e[e._break = 62480] = "_break", e[e._case = 63504] = "_case", e[e._catch = 64528] = "_catch", e[e._continue = 65552] = "_continue", e[e._debugger = 66576] = "_debugger", e[e._default = 67600] = "_default", e[e._do = 68624] = "_do", e[e._else = 69648] = "_else", e[e._finally = 70672] = "_finally", e[e._for = 71696] = "_for", e[e._function = 73232] = "_function", e[e._if = 73744] = "_if", e[e._return = 74768] = "_return", e[e._switch = 75792] = "_switch", e[e._throw = 77456] = "_throw", e[e._try = 77840] = "_try", e[e._var = 78864] = "_var", e[e._let = 79888] = "_let", e[e._const = 80912] = "_const", e[e._while = 81936] = "_while", e[e._with = 82960] = "_with", e[e._new = 84496] = "_new", e[e._this = 85520] = "_this", e[e._super = 86544] = "_super", e[e._class = 87568] = "_class", e[e._extends = 88080] = "_extends", e[e._export = 89104] = "_export", e[e._import = 90640] = "_import", e[e._yield = 91664] = "_yield", e[e._null = 92688] = "_null", e[e._true = 93712] = "_true", e[e._false = 94736] = "_false", e[e._in = 95256] = "_in", e[e._instanceof = 96280] = "_instanceof", e[e._typeof = 97936] = "_typeof", e[e._void = 98960] = "_void", e[e._delete = 99984] = "_delete", e[e._async = 100880] = "_async", e[e._get = 101904] = "_get", e[e._set = 102928] = "_set", e[e._declare = 103952] = "_declare", e[e._readonly = 104976] = "_readonly", e[e._abstract = 106e3] = "_abstract", e[e._static = 107024] = "_static", e[e._public = 107536] = "_public", e[e._private = 108560] = "_private", e[e._protected = 109584] = "_protected", e[e._override = 110608] = "_override", e[e._as = 112144] = "_as", e[e._enum = 113168] = "_enum", e[e._type = 114192] = "_type", e[e._implements = 115216] = "_implements";
})(j ||= {});
function re(e) {
	switch (e) {
		case j.num: return "num";
		case j.bigint: return "bigint";
		case j.decimal: return "decimal";
		case j.regexp: return "regexp";
		case j.string: return "string";
		case j.name: return "name";
		case j.eof: return "eof";
		case j.bracketL: return "[";
		case j.bracketR: return "]";
		case j.braceL: return "{";
		case j.braceBarL: return "{|";
		case j.braceR: return "}";
		case j.braceBarR: return "|}";
		case j.parenL: return "(";
		case j.parenR: return ")";
		case j.comma: return ",";
		case j.semi: return ";";
		case j.colon: return ":";
		case j.doubleColon: return "::";
		case j.dot: return ".";
		case j.question: return "?";
		case j.questionDot: return "?.";
		case j.arrow: return "=>";
		case j.template: return "template";
		case j.ellipsis: return "...";
		case j.backQuote: return "`";
		case j.dollarBraceL: return "${";
		case j.at: return "@";
		case j.hash: return "#";
		case j.eq: return "=";
		case j.assign: return "_=";
		case j.preIncDec: return "++/--";
		case j.postIncDec: return "++/--";
		case j.bang: return "!";
		case j.tilde: return "~";
		case j.pipeline: return "|>";
		case j.nullishCoalescing: return "??";
		case j.logicalOR: return "||";
		case j.logicalAND: return "&&";
		case j.bitwiseOR: return "|";
		case j.bitwiseXOR: return "^";
		case j.bitwiseAND: return "&";
		case j.equality: return "==/!=";
		case j.lessThan: return "<";
		case j.greaterThan: return ">";
		case j.relationalOrEqual: return "<=/>=";
		case j.bitShiftL: return "<<";
		case j.bitShiftR: return ">>/>>>";
		case j.plus: return "+";
		case j.minus: return "-";
		case j.modulo: return "%";
		case j.star: return "*";
		case j.slash: return "/";
		case j.exponent: return "**";
		case j.jsxName: return "jsxName";
		case j.jsxText: return "jsxText";
		case j.jsxEmptyText: return "jsxEmptyText";
		case j.jsxTagStart: return "jsxTagStart";
		case j.jsxTagEnd: return "jsxTagEnd";
		case j.typeParameterStart: return "typeParameterStart";
		case j.nonNullAssertion: return "nonNullAssertion";
		case j._break: return "break";
		case j._case: return "case";
		case j._catch: return "catch";
		case j._continue: return "continue";
		case j._debugger: return "debugger";
		case j._default: return "default";
		case j._do: return "do";
		case j._else: return "else";
		case j._finally: return "finally";
		case j._for: return "for";
		case j._function: return "function";
		case j._if: return "if";
		case j._return: return "return";
		case j._switch: return "switch";
		case j._throw: return "throw";
		case j._try: return "try";
		case j._var: return "var";
		case j._let: return "let";
		case j._const: return "const";
		case j._while: return "while";
		case j._with: return "with";
		case j._new: return "new";
		case j._this: return "this";
		case j._super: return "super";
		case j._class: return "class";
		case j._extends: return "extends";
		case j._export: return "export";
		case j._import: return "import";
		case j._yield: return "yield";
		case j._null: return "null";
		case j._true: return "true";
		case j._false: return "false";
		case j._in: return "in";
		case j._instanceof: return "instanceof";
		case j._typeof: return "typeof";
		case j._void: return "void";
		case j._delete: return "delete";
		case j._async: return "async";
		case j._get: return "get";
		case j._set: return "set";
		case j._declare: return "declare";
		case j._readonly: return "readonly";
		case j._abstract: return "abstract";
		case j._static: return "static";
		case j._public: return "public";
		case j._private: return "private";
		case j._protected: return "protected";
		case j._override: return "override";
		case j._as: return "as";
		case j._enum: return "enum";
		case j._type: return "type";
		case j._implements: return "implements";
		default: return "";
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/state.js
var M = class {
	constructor(e, t, n) {
		this.startTokenIndex = e, this.endTokenIndex = t, this.isFunctionScope = n;
	}
}, ie = class {
	constructor(e, t, n, r, i, a, o, s, c, l, u, d, f) {
		this.potentialArrowAt = e, this.noAnonFunctionType = t, this.inDisallowConditionalTypesContext = n, this.tokensLength = r, this.scopesLength = i, this.pos = a, this.type = o, this.contextualKeyword = s, this.start = c, this.end = l, this.isType = u, this.scopeDepth = d, this.error = f;
	}
}, ae = class e {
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
		this.type = j.eof;
	}
	__init8() {
		this.contextualKeyword = A.NONE;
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
		return new ie(this.potentialArrowAt, this.noAnonFunctionType, this.inDisallowConditionalTypesContext, this.tokens.length, this.scopes.length, this.pos, this.type, this.contextualKeyword, this.start, this.end, this.isType, this.scopeDepth, this.error);
	}
	restoreFromSnapshot(e) {
		this.potentialArrowAt = e.potentialArrowAt, this.noAnonFunctionType = e.noAnonFunctionType, this.inDisallowConditionalTypesContext = e.inDisallowConditionalTypesContext, this.tokens.length = e.tokensLength, this.scopes.length = e.scopesLength, this.pos = e.pos, this.type = e.type, this.contextualKeyword = e.contextualKeyword, this.start = e.start, this.end = e.end, this.isType = e.isType, this.scopeDepth = e.scopeDepth, this.error = e.error;
	}
}, N;
(function(e) {
	e[e.backSpace = 8] = "backSpace", e[e.lineFeed = 10] = "lineFeed", e[e.tab = 9] = "tab", e[e.carriageReturn = 13] = "carriageReturn", e[e.shiftOut = 14] = "shiftOut", e[e.space = 32] = "space", e[e.exclamationMark = 33] = "exclamationMark", e[e.quotationMark = 34] = "quotationMark", e[e.numberSign = 35] = "numberSign", e[e.dollarSign = 36] = "dollarSign", e[e.percentSign = 37] = "percentSign", e[e.ampersand = 38] = "ampersand", e[e.apostrophe = 39] = "apostrophe", e[e.leftParenthesis = 40] = "leftParenthesis", e[e.rightParenthesis = 41] = "rightParenthesis", e[e.asterisk = 42] = "asterisk", e[e.plusSign = 43] = "plusSign", e[e.comma = 44] = "comma", e[e.dash = 45] = "dash", e[e.dot = 46] = "dot", e[e.slash = 47] = "slash", e[e.digit0 = 48] = "digit0", e[e.digit1 = 49] = "digit1", e[e.digit2 = 50] = "digit2", e[e.digit3 = 51] = "digit3", e[e.digit4 = 52] = "digit4", e[e.digit5 = 53] = "digit5", e[e.digit6 = 54] = "digit6", e[e.digit7 = 55] = "digit7", e[e.digit8 = 56] = "digit8", e[e.digit9 = 57] = "digit9", e[e.colon = 58] = "colon", e[e.semicolon = 59] = "semicolon", e[e.lessThan = 60] = "lessThan", e[e.equalsTo = 61] = "equalsTo", e[e.greaterThan = 62] = "greaterThan", e[e.questionMark = 63] = "questionMark", e[e.atSign = 64] = "atSign", e[e.uppercaseA = 65] = "uppercaseA", e[e.uppercaseB = 66] = "uppercaseB", e[e.uppercaseC = 67] = "uppercaseC", e[e.uppercaseD = 68] = "uppercaseD", e[e.uppercaseE = 69] = "uppercaseE", e[e.uppercaseF = 70] = "uppercaseF", e[e.uppercaseG = 71] = "uppercaseG", e[e.uppercaseH = 72] = "uppercaseH", e[e.uppercaseI = 73] = "uppercaseI", e[e.uppercaseJ = 74] = "uppercaseJ", e[e.uppercaseK = 75] = "uppercaseK", e[e.uppercaseL = 76] = "uppercaseL", e[e.uppercaseM = 77] = "uppercaseM", e[e.uppercaseN = 78] = "uppercaseN", e[e.uppercaseO = 79] = "uppercaseO", e[e.uppercaseP = 80] = "uppercaseP", e[e.uppercaseQ = 81] = "uppercaseQ", e[e.uppercaseR = 82] = "uppercaseR", e[e.uppercaseS = 83] = "uppercaseS", e[e.uppercaseT = 84] = "uppercaseT", e[e.uppercaseU = 85] = "uppercaseU", e[e.uppercaseV = 86] = "uppercaseV", e[e.uppercaseW = 87] = "uppercaseW", e[e.uppercaseX = 88] = "uppercaseX", e[e.uppercaseY = 89] = "uppercaseY", e[e.uppercaseZ = 90] = "uppercaseZ", e[e.leftSquareBracket = 91] = "leftSquareBracket", e[e.backslash = 92] = "backslash", e[e.rightSquareBracket = 93] = "rightSquareBracket", e[e.caret = 94] = "caret", e[e.underscore = 95] = "underscore", e[e.graveAccent = 96] = "graveAccent", e[e.lowercaseA = 97] = "lowercaseA", e[e.lowercaseB = 98] = "lowercaseB", e[e.lowercaseC = 99] = "lowercaseC", e[e.lowercaseD = 100] = "lowercaseD", e[e.lowercaseE = 101] = "lowercaseE", e[e.lowercaseF = 102] = "lowercaseF", e[e.lowercaseG = 103] = "lowercaseG", e[e.lowercaseH = 104] = "lowercaseH", e[e.lowercaseI = 105] = "lowercaseI", e[e.lowercaseJ = 106] = "lowercaseJ", e[e.lowercaseK = 107] = "lowercaseK", e[e.lowercaseL = 108] = "lowercaseL", e[e.lowercaseM = 109] = "lowercaseM", e[e.lowercaseN = 110] = "lowercaseN", e[e.lowercaseO = 111] = "lowercaseO", e[e.lowercaseP = 112] = "lowercaseP", e[e.lowercaseQ = 113] = "lowercaseQ", e[e.lowercaseR = 114] = "lowercaseR", e[e.lowercaseS = 115] = "lowercaseS", e[e.lowercaseT = 116] = "lowercaseT", e[e.lowercaseU = 117] = "lowercaseU", e[e.lowercaseV = 118] = "lowercaseV", e[e.lowercaseW = 119] = "lowercaseW", e[e.lowercaseX = 120] = "lowercaseX", e[e.lowercaseY = 121] = "lowercaseY", e[e.lowercaseZ = 122] = "lowercaseZ", e[e.leftCurlyBrace = 123] = "leftCurlyBrace", e[e.verticalBar = 124] = "verticalBar", e[e.rightCurlyBrace = 125] = "rightCurlyBrace", e[e.tilde = 126] = "tilde", e[e.nonBreakingSpace = 160] = "nonBreakingSpace", e[e.oghamSpaceMark = 5760] = "oghamSpaceMark", e[e.lineSeparator = 8232] = "lineSeparator", e[e.paragraphSeparator = 8233] = "paragraphSeparator";
})(N ||= {});
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/base.js
var oe, P, F, I, L, se;
function ce() {
	return se++;
}
function le(e) {
	if ("pos" in e) {
		let t = de(e.pos);
		e.message += ` (${t.line}:${t.column})`, e.loc = t;
	}
	return e;
}
var ue = class {
	constructor(e, t) {
		this.line = e, this.column = t;
	}
};
function de(e) {
	let t = 1, n = 1;
	for (let r = 0; r < e; r++) L.charCodeAt(r) === N.lineFeed ? (t++, n = 1) : n++;
	return new ue(t, n);
}
function fe(e, t, n, r) {
	L = e, I = new ae(), se = 1, oe = t, P = n, F = r;
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/util.js
function R(e) {
	return I.contextualKeyword === e;
}
function pe(e) {
	let t = Re();
	return t.type === j.name && t.contextualKeyword === e;
}
function z(e) {
	return I.contextualKeyword === e && Y(j.name);
}
function B(e) {
	z(e) || U();
}
function me() {
	return X(j.eof) || X(j.braceR) || he();
}
function he() {
	let e = I.tokens[I.tokens.length - 1], t = e ? e.end : 0;
	for (let e = t; e < I.start; e++) {
		let t = L.charCodeAt(e);
		if (t === N.lineFeed || t === N.carriageReturn || t === 8232 || t === 8233) return !0;
	}
	return !1;
}
function ge() {
	let e = ze();
	for (let t = I.end; t < e; t++) {
		let e = L.charCodeAt(t);
		if (e === N.lineFeed || e === N.carriageReturn || e === 8232 || e === 8233) return !0;
	}
	return !1;
}
function _e() {
	return Y(j.semi) || me();
}
function V() {
	_e() || U("Unexpected token, expected \";\"");
}
function H(e) {
	Y(e) || U(`Unexpected token, expected "${re(e)}"`);
}
function U(e = "Unexpected token", t = I.start) {
	if (I.error) return;
	let n = SyntaxError(e);
	n.pos = t, I.error = n, I.pos = L.length, qe(j.eof);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/util/whitespace.js
var W = [
	9,
	11,
	12,
	N.space,
	N.nonBreakingSpace,
	N.oghamSpaceMark,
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
], G = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g, ve = /* @__PURE__ */ new Uint8Array(65536);
for (let e of W) ve[e] = 1;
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
for (let e of W) be[e] = 0;
be[8232] = 0, be[8233] = 0;
var K = be.slice();
for (let e = N.digit0; e <= N.digit9; e++) K[e] = 0;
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
	A._abstract << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._accessor << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	A._as << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._assert << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._asserts << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._async << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._await << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._break << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._case << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._catch << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._checks << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._class << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._const << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._constructor << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._continue << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._debugger << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._declare << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._default << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._delete << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(j._do << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._else << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._enum << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._export << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._exports << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._extends << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._false << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._finally << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._for << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._from << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._function << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._get << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._global << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._if << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._implements << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._import << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(j._in << 1) + 1,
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
	A._infer << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._instanceof << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._interface << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	A._is << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._keyof << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._let << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._mixins << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._module << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._namespace << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._new << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._null << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._of << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._opaque << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._out << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._override << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._private << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._protected << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	A._proto << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._public << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._readonly << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._require << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._return << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._satisfies << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._set << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._static << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._super << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._switch << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._symbol << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._this << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._throw << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._true << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(j._try << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._type << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._typeof << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._unique << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	A._using << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._var << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._void << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._while << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._with << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(j._yield << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	let e = 0, t = 0, n = I.pos;
	for (; n < L.length && (t = L.charCodeAt(n), !(t < N.lowercaseA || t > N.lowercaseZ));) {
		let r = xe[e + (t - N.lowercaseA) + 1];
		if (r === -1) break;
		e = r, n++;
	}
	let r = xe[e];
	if (r > -1 && !be[t]) {
		I.pos = n, r & 1 ? qe(r >>> 1) : qe(j.name, r >>> 1);
		return;
	}
	for (; n < L.length;) {
		let e = L.charCodeAt(n);
		if (be[e]) n++;
		else if (e === N.backslash) {
			if (n += 2, L.charCodeAt(n) === N.leftCurlyBrace) {
				for (; n < L.length && L.charCodeAt(n) !== N.rightCurlyBrace;) n++;
				n++;
			}
		} else if (e === N.atSign && L.charCodeAt(n + 1) === N.atSign) n += 2;
		else break;
	}
	I.pos = n, qe(j.name);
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
		this.type = I.type, this.contextualKeyword = I.contextualKeyword, this.start = I.start, this.end = I.end, this.scopeDepth = I.scopeDepth, this.isType = I.isType, this.identifierRole = null, this.jsxRole = null, this.shadowsGlobal = !1, this.isAsyncOperation = !1, this.contextId = null, this.rhsEndIndex = null, this.isExpression = !1, this.numNullishCoalesceStarts = 0, this.numNullishCoalesceEnds = 0, this.isOptionalChainStart = !1, this.isOptionalChainEnd = !1, this.subscriptStartIndex = null, this.nullishStartIndex = null;
	}
};
function J() {
	I.tokens.push(new Ae()), He();
}
function je() {
	I.tokens.push(new Ae()), I.start = I.pos, ft();
}
function Me() {
	I.type === j.assign && --I.pos, st();
}
function Ne(e) {
	for (let t = I.tokens.length - e; t < I.tokens.length; t++) I.tokens[t].isType = !0;
	let t = I.isType;
	return I.isType = !0, t;
}
function Pe(e) {
	I.isType = e;
}
function Y(e) {
	return X(e) ? (J(), !0) : !1;
}
function Fe(e) {
	let t = I.isType;
	I.isType = !0, Y(e), I.isType = t;
}
function X(e) {
	return I.type === e;
}
function Ie() {
	let e = I.snapshot();
	J();
	let t = I.type;
	return I.restoreFromSnapshot(e), t;
}
var Le = class {
	constructor(e, t) {
		this.type = e, this.contextualKeyword = t;
	}
};
function Re() {
	let e = I.snapshot();
	J();
	let t = I.type, n = I.contextualKeyword;
	return I.restoreFromSnapshot(e), new Le(t, n);
}
function ze() {
	return Be(I.pos);
}
function Be(e) {
	return G.lastIndex = e, e + G.exec(L)[0].length;
}
function Ve() {
	return L.charCodeAt(ze());
}
function He() {
	if (Ke(), I.start = I.pos, I.pos >= L.length) {
		let e = I.tokens;
		e.length >= 2 && e[e.length - 1].start >= L.length && e[e.length - 2].start >= L.length && U("Unexpectedly reached the end of input."), qe(j.eof);
		return;
	}
	Ue(L.charCodeAt(I.pos));
}
function Ue(e) {
	K[e] || e === N.backslash || e === N.atSign && L.charCodeAt(I.pos + 1) === N.atSign ? Se() : at(e);
}
function We() {
	for (; L.charCodeAt(I.pos) !== N.asterisk || L.charCodeAt(I.pos + 1) !== N.slash;) if (I.pos++, I.pos > L.length) {
		U("Unterminated comment", I.pos - 2);
		return;
	}
	I.pos += 2;
}
function Ge(e) {
	let t = L.charCodeAt(I.pos += e);
	if (I.pos < L.length) for (; t !== N.lineFeed && t !== N.carriageReturn && t !== N.lineSeparator && t !== N.paragraphSeparator && ++I.pos < L.length;) t = L.charCodeAt(I.pos);
}
function Ke() {
	for (; I.pos < L.length;) {
		let e = L.charCodeAt(I.pos);
		switch (e) {
			case N.carriageReturn: L.charCodeAt(I.pos + 1) === N.lineFeed && ++I.pos;
			case N.lineFeed:
			case N.lineSeparator:
			case N.paragraphSeparator:
				++I.pos;
				break;
			case N.slash:
				switch (L.charCodeAt(I.pos + 1)) {
					case N.asterisk:
						I.pos += 2, We();
						break;
					case N.slash:
						Ge(2);
						break;
					default: return;
				}
				break;
			default: if (ve[e]) ++I.pos;
			else return;
		}
	}
}
function qe(e, t = A.NONE) {
	I.end = I.pos, I.type = e, I.contextualKeyword = t;
}
function Je() {
	let e = L.charCodeAt(I.pos + 1);
	if (e >= N.digit0 && e <= N.digit9) {
		ut(!0);
		return;
	}
	e === N.dot && L.charCodeAt(I.pos + 2) === N.dot ? (I.pos += 3, qe(j.ellipsis)) : (++I.pos, qe(j.dot));
}
function Ye() {
	L.charCodeAt(I.pos + 1) === N.equalsTo ? ot(j.assign, 2) : ot(j.slash, 1);
}
function Xe(e) {
	let t = e === N.asterisk ? j.star : j.modulo, n = 1, r = L.charCodeAt(I.pos + 1);
	e === N.asterisk && r === N.asterisk && (n++, r = L.charCodeAt(I.pos + 2), t = j.exponent), r === N.equalsTo && L.charCodeAt(I.pos + 2) !== N.greaterThan && (n++, t = j.assign), ot(t, n);
}
function Ze(e) {
	let t = L.charCodeAt(I.pos + 1);
	if (t === e) {
		L.charCodeAt(I.pos + 2) === N.equalsTo ? ot(j.assign, 3) : ot(e === N.verticalBar ? j.logicalOR : j.logicalAND, 2);
		return;
	}
	if (e === N.verticalBar) {
		if (t === N.greaterThan) {
			ot(j.pipeline, 2);
			return;
		} else if (t === N.rightCurlyBrace && F) {
			ot(j.braceBarR, 2);
			return;
		}
	}
	if (t === N.equalsTo) {
		ot(j.assign, 2);
		return;
	}
	ot(e === N.verticalBar ? j.bitwiseOR : j.bitwiseAND, 1);
}
function Qe() {
	L.charCodeAt(I.pos + 1) === N.equalsTo ? ot(j.assign, 2) : ot(j.bitwiseXOR, 1);
}
function $e(e) {
	let t = L.charCodeAt(I.pos + 1);
	if (t === e) {
		ot(j.preIncDec, 2);
		return;
	}
	t === N.equalsTo ? ot(j.assign, 2) : e === N.plusSign ? ot(j.plus, 1) : ot(j.minus, 1);
}
function et() {
	let e = L.charCodeAt(I.pos + 1);
	if (e === N.lessThan) {
		if (L.charCodeAt(I.pos + 2) === N.equalsTo) {
			ot(j.assign, 3);
			return;
		}
		I.isType ? ot(j.lessThan, 1) : ot(j.bitShiftL, 2);
		return;
	}
	e === N.equalsTo ? ot(j.relationalOrEqual, 2) : ot(j.lessThan, 1);
}
function tt() {
	if (I.isType) {
		ot(j.greaterThan, 1);
		return;
	}
	let e = L.charCodeAt(I.pos + 1);
	if (e === N.greaterThan) {
		let e = L.charCodeAt(I.pos + 2) === N.greaterThan ? 3 : 2;
		if (L.charCodeAt(I.pos + e) === N.equalsTo) {
			ot(j.assign, e + 1);
			return;
		}
		ot(j.bitShiftR, e);
		return;
	}
	e === N.equalsTo ? ot(j.relationalOrEqual, 2) : ot(j.greaterThan, 1);
}
function nt() {
	I.type === j.greaterThan && (--I.pos, tt());
}
function rt(e) {
	let t = L.charCodeAt(I.pos + 1);
	if (t === N.equalsTo) {
		ot(j.equality, L.charCodeAt(I.pos + 2) === N.equalsTo ? 3 : 2);
		return;
	}
	if (e === N.equalsTo && t === N.greaterThan) {
		I.pos += 2, qe(j.arrow);
		return;
	}
	ot(e === N.equalsTo ? j.eq : j.bang, 1);
}
function it() {
	let e = L.charCodeAt(I.pos + 1), t = L.charCodeAt(I.pos + 2);
	e === N.questionMark && !(F && I.isType) ? t === N.equalsTo ? ot(j.assign, 3) : ot(j.nullishCoalescing, 2) : e === N.dot && !(t >= N.digit0 && t <= N.digit9) ? (I.pos += 2, qe(j.questionDot)) : (++I.pos, qe(j.question));
}
function at(e) {
	switch (e) {
		case N.numberSign:
			++I.pos, qe(j.hash);
			return;
		case N.dot:
			Je();
			return;
		case N.leftParenthesis:
			++I.pos, qe(j.parenL);
			return;
		case N.rightParenthesis:
			++I.pos, qe(j.parenR);
			return;
		case N.semicolon:
			++I.pos, qe(j.semi);
			return;
		case N.comma:
			++I.pos, qe(j.comma);
			return;
		case N.leftSquareBracket:
			++I.pos, qe(j.bracketL);
			return;
		case N.rightSquareBracket:
			++I.pos, qe(j.bracketR);
			return;
		case N.leftCurlyBrace:
			F && L.charCodeAt(I.pos + 1) === N.verticalBar ? ot(j.braceBarL, 2) : (++I.pos, qe(j.braceL));
			return;
		case N.rightCurlyBrace:
			++I.pos, qe(j.braceR);
			return;
		case N.colon:
			L.charCodeAt(I.pos + 1) === N.colon ? ot(j.doubleColon, 2) : (++I.pos, qe(j.colon));
			return;
		case N.questionMark:
			it();
			return;
		case N.atSign:
			++I.pos, qe(j.at);
			return;
		case N.graveAccent:
			++I.pos, qe(j.backQuote);
			return;
		case N.digit0: {
			let e = L.charCodeAt(I.pos + 1);
			if (e === N.lowercaseX || e === N.uppercaseX || e === N.lowercaseO || e === N.uppercaseO || e === N.lowercaseB || e === N.uppercaseB) {
				lt();
				return;
			}
		}
		case N.digit1:
		case N.digit2:
		case N.digit3:
		case N.digit4:
		case N.digit5:
		case N.digit6:
		case N.digit7:
		case N.digit8:
		case N.digit9:
			ut(!1);
			return;
		case N.quotationMark:
		case N.apostrophe:
			dt(e);
			return;
		case N.slash:
			Ye();
			return;
		case N.percentSign:
		case N.asterisk:
			Xe(e);
			return;
		case N.verticalBar:
		case N.ampersand:
			Ze(e);
			return;
		case N.caret:
			Qe();
			return;
		case N.plusSign:
		case N.dash:
			$e(e);
			return;
		case N.lessThan:
			et();
			return;
		case N.greaterThan:
			tt();
			return;
		case N.equalsTo:
		case N.exclamationMark:
			rt(e);
			return;
		case N.tilde:
			ot(j.tilde, 1);
			return;
		default: break;
	}
	U(`Unexpected character '${String.fromCharCode(e)}'`, I.pos);
}
function ot(e, t) {
	I.pos += t, qe(e);
}
function st() {
	let e = I.pos, t = !1, n = !1;
	for (;;) {
		if (I.pos >= L.length) {
			U("Unterminated regular expression", e);
			return;
		}
		let r = L.charCodeAt(I.pos);
		if (t) t = !1;
		else {
			if (r === N.leftSquareBracket) n = !0;
			else if (r === N.rightSquareBracket && n) n = !1;
			else if (r === N.slash && !n) break;
			t = r === N.backslash;
		}
		++I.pos;
	}
	++I.pos, pt(), qe(j.regexp);
}
function ct() {
	for (;;) {
		let e = L.charCodeAt(I.pos);
		if (e >= N.digit0 && e <= N.digit9 || e === N.underscore) I.pos++;
		else break;
	}
}
function lt() {
	for (I.pos += 2;;) {
		let e = L.charCodeAt(I.pos);
		if (e >= N.digit0 && e <= N.digit9 || e >= N.lowercaseA && e <= N.lowercaseF || e >= N.uppercaseA && e <= N.uppercaseF || e === N.underscore) I.pos++;
		else break;
	}
	L.charCodeAt(I.pos) === N.lowercaseN ? (++I.pos, qe(j.bigint)) : qe(j.num);
}
function ut(e) {
	let t = !1, n = !1;
	e || ct();
	let r = L.charCodeAt(I.pos);
	if (r === N.dot && (++I.pos, ct(), r = L.charCodeAt(I.pos)), (r === N.uppercaseE || r === N.lowercaseE) && (r = L.charCodeAt(++I.pos), (r === N.plusSign || r === N.dash) && ++I.pos, ct(), r = L.charCodeAt(I.pos)), r === N.lowercaseN ? (++I.pos, t = !0) : r === N.lowercaseM && (++I.pos, n = !0), t) {
		qe(j.bigint);
		return;
	}
	if (n) {
		qe(j.decimal);
		return;
	}
	qe(j.num);
}
function dt(e) {
	for (I.pos++;;) {
		if (I.pos >= L.length) {
			U("Unterminated string constant");
			return;
		}
		let t = L.charCodeAt(I.pos);
		if (t === N.backslash) I.pos++;
		else if (t === e) break;
		I.pos++;
	}
	I.pos++, qe(j.string);
}
function ft() {
	for (;;) {
		if (I.pos >= L.length) {
			U("Unterminated template");
			return;
		}
		let e = L.charCodeAt(I.pos);
		if (e === N.graveAccent || e === N.dollarSign && L.charCodeAt(I.pos + 1) === N.leftCurlyBrace) {
			if (I.pos === I.start && X(j.template)) if (e === N.dollarSign) {
				I.pos += 2, qe(j.dollarBraceL);
				return;
			} else {
				++I.pos, qe(j.backQuote);
				return;
			}
			qe(j.template);
			return;
		}
		e === N.backslash && I.pos++, I.pos++;
	}
}
function pt() {
	for (; I.pos < L.length;) {
		let e = L.charCodeAt(I.pos);
		if (be[e]) I.pos++;
		else if (e === N.backslash) {
			if (I.pos += 2, L.charCodeAt(I.pos) === N.leftCurlyBrace) {
				for (; I.pos < L.length && L.charCodeAt(I.pos) !== N.rightCurlyBrace;) I.pos++;
				I.pos++;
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
	return n.type === j.braceR || n.type === j.comma;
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
		return this.tokens.matches1(j.jsxTagStart) ? (this.processJSXTag(), !0) : !1;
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
		if (this.tokens.matches1(j.jsxTagEnd)) this.tokens.replaceToken(`${this.getFragmentCode()}, {`), this.processAutomaticChildrenAndEndProps(t);
		else {
			if (this.processTagIntro(), this.tokens.appendCode(", {"), r = this.processProps(!0), this.tokens.matches2(j.slash, j.jsxTagEnd)) this.tokens.appendCode("}");
			else if (this.tokens.matches1(j.jsxTagEnd)) this.tokens.removeToken(), this.processAutomaticChildrenAndEndProps(t);
			else throw Error("Expected either /> or > at the end of the tag.");
			r && this.tokens.appendCode(`, ${r}`);
		}
		for (this.options.production || (r === null && this.tokens.appendCode(", void 0"), this.tokens.appendCode(`, ${n}, ${this.getDevSource(e)}, this`)), this.tokens.removeInitialToken(); !this.tokens.matches1(j.jsxTagEnd);) this.tokens.removeToken();
		this.tokens.replaceToken(")");
	}
	transformTagToCreateElement(e) {
		if (this.tokens.replaceToken(this.getCreateElementInvocationCode()), this.tokens.matches1(j.jsxTagEnd)) this.tokens.replaceToken(`${this.getFragmentCode()}, null`), this.processChildren(!0);
		else if (this.processTagIntro(), this.processPropsObjectWithDevInfo(e), !this.tokens.matches2(j.slash, j.jsxTagEnd)) if (this.tokens.matches1(j.jsxTagEnd)) this.tokens.removeToken(), this.processChildren(!0);
		else throw Error("Expected either /> or > at the end of the tag.");
		for (this.tokens.removeInitialToken(); !this.tokens.matches1(j.jsxTagEnd);) this.tokens.removeToken();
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
		for (; this.tokens.tokens[e].isType || !this.tokens.matches2AtIndex(e - 1, j.jsxName, j.jsxName) && !this.tokens.matches2AtIndex(e - 1, j.greaterThan, j.jsxName) && !this.tokens.matches1AtIndex(e, j.braceL) && !this.tokens.matches1AtIndex(e, j.jsxTagEnd) && !this.tokens.matches2AtIndex(e, j.slash, j.jsxTagEnd);) e++;
		if (e === this.tokens.currentIndex() + 1) {
			let e = this.tokens.identifierName();
			xt(e) && this.tokens.replaceToken(`'${e}'`);
		}
		for (; this.tokens.currentIndex() < e;) this.rootTransformer.processToken();
	}
	processPropsObjectWithDevInfo(e) {
		let t = this.options.production ? "" : `__self: this, __source: ${this.getDevSource(e)}`;
		if (!this.tokens.matches1(j.jsxName) && !this.tokens.matches1(j.braceL)) {
			t ? this.tokens.appendCode(`, {${t}}`) : this.tokens.appendCode(", null");
			return;
		}
		this.tokens.appendCode(", {"), this.processProps(!1), t ? this.tokens.appendCode(` ${t}}`) : this.tokens.appendCode("}");
	}
	processProps(e) {
		let t = null;
		for (;;) {
			if (this.tokens.matches2(j.jsxName, j.eq)) {
				let n = this.tokens.identifierName();
				if (e && n === "key") {
					t !== null && this.tokens.appendCode(t.replace(/[^\n]/g, "")), this.tokens.removeToken(), this.tokens.removeToken();
					let e = this.tokens.snapshot();
					this.processPropValue(), t = this.tokens.dangerouslyGetAndRemoveCodeSinceSnapshot(e);
					continue;
				} else this.processPropName(n), this.tokens.replaceToken(": "), this.processPropValue();
			} else if (this.tokens.matches1(j.jsxName)) {
				let e = this.tokens.identifierName();
				this.processPropName(e), this.tokens.appendCode(": true");
			} else if (this.tokens.matches1(j.braceL)) this.tokens.replaceToken(""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken("");
			else break;
			this.tokens.appendCode(",");
		}
		return t;
	}
	processPropName(e) {
		e.includes("-") ? this.tokens.replaceToken(`'${e}'`) : this.tokens.copyToken();
	}
	processPropValue() {
		this.tokens.matches1(j.braceL) ? (this.tokens.replaceToken(""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken("")) : this.tokens.matches1(j.jsxTagStart) ? this.processJSXTag() : this.processStringPropValue();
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
			if (this.tokens.matches2(j.jsxTagStart, j.slash)) return;
			let e = !1;
			if (this.tokens.matches1(j.braceL)) this.tokens.matches2(j.braceL, j.braceR) ? (this.tokens.replaceToken(""), this.tokens.replaceToken("")) : (this.tokens.replaceToken(t ? ", " : ""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken(""), e = !0);
			else if (this.tokens.matches1(j.jsxTagStart)) this.tokens.appendCode(t ? ", " : ""), this.processJSXTag(), e = !0;
			else if (this.tokens.matches1(j.jsxText) || this.tokens.matches1(j.jsxEmptyText)) e = this.processChildTextElement(t);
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
	return t >= N.lowercaseA && t <= N.lowercaseZ;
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
	return e >= N.digit0 && e <= N.digit9;
}
function Dt(e) {
	return e >= N.digit0 && e <= N.digit9 || e >= N.lowercaseA && e <= N.lowercaseF || e >= N.uppercaseA && e <= N.uppercaseF;
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getNonTypeIdentifiers.js
function Ot(e, t) {
	let n = _t(t), r = /* @__PURE__ */ new Set();
	for (let t = 0; t < e.tokens.length; t++) {
		let i = e.tokens[t];
		i.type === j.name && !i.isType && (i.identifierRole === q.Access || i.identifierRole === q.ObjectShorthand || i.identifierRole === q.ExportAccess) && !i.shadowsGlobal && r.add(e.identifierNameForToken(i)), i.type === j.jsxTagStart && r.add(n.base), i.type === j.jsxTagStart && t + 1 < e.tokens.length && e.tokens[t + 1].type === j.jsxTagEnd && (r.add(n.base), r.add(n.fragmentBase)), i.type === j.jsxName && i.identifierRole === q.Access && (!xt(e.identifierNameForToken(i)) || e.tokens[t + 1].type === j.dot) && r.add(e.identifierNameForToken(i));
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
		for (let e = 0; e < this.tokens.tokens.length; e++) this.tokens.matches1AtIndex(e, j._import) && !this.tokens.matches3AtIndex(e, j._import, j.name, j.eq) && this.preprocessImportAtIndex(e), this.tokens.matches1AtIndex(e, j._export) && !this.tokens.matches2AtIndex(e, j._export, j.eq) && this.preprocessExportAtIndex(e);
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
		if (e++, (this.tokens.matchesContextualAtIndex(e, A._type) || this.tokens.matches1AtIndex(e, j._typeof)) && !this.tokens.matches1AtIndex(e + 1, j.comma) && !this.tokens.matchesContextualAtIndex(e + 1, A._from) || this.tokens.matches1AtIndex(e, j.parenL)) return;
		if (this.tokens.matches1AtIndex(e, j.name) && (t.push(this.tokens.identifierNameAtIndex(e)), e++, this.tokens.matches1AtIndex(e, j.comma) && e++), this.tokens.matches1AtIndex(e, j.star) && (e += 2, n.push(this.tokens.identifierNameAtIndex(e)), e++), this.tokens.matches1AtIndex(e, j.braceL)) {
			let n = this.getNamedImports(e + 1);
			e = n.newIndex;
			for (let e of n.namedImports) e.importedName === "default" ? t.push(e.localName) : r.push(e);
		}
		if (this.tokens.matchesContextualAtIndex(e, A._from) && e++, !this.tokens.matches1AtIndex(e, j.string)) throw Error("Expected string token at the end of import statement.");
		let i = this.tokens.stringValueAtIndex(e), a = this.getImportInfo(i);
		a.defaultNames.push(...t), a.wildcardNames.push(...n), a.namedImports.push(...r), t.length === 0 && n.length === 0 && r.length === 0 && (a.hasBareImport = !0);
	}
	preprocessExportAtIndex(e) {
		if (this.tokens.matches2AtIndex(e, j._export, j._var) || this.tokens.matches2AtIndex(e, j._export, j._let) || this.tokens.matches2AtIndex(e, j._export, j._const)) this.preprocessVarExportAtIndex(e);
		else if (this.tokens.matches2AtIndex(e, j._export, j._function) || this.tokens.matches2AtIndex(e, j._export, j._class)) {
			let t = this.tokens.identifierNameAtIndex(e + 2);
			this.addExportBinding(t, t);
		} else if (this.tokens.matches3AtIndex(e, j._export, j.name, j._function)) {
			let t = this.tokens.identifierNameAtIndex(e + 3);
			this.addExportBinding(t, t);
		} else this.tokens.matches2AtIndex(e, j._export, j.braceL) ? this.preprocessNamedExportAtIndex(e) : this.tokens.matches2AtIndex(e, j._export, j.star) && this.preprocessExportStarAtIndex(e);
	}
	preprocessVarExportAtIndex(e) {
		let t = 0;
		for (let n = e + 2;; n++) if (this.tokens.matches1AtIndex(n, j.braceL) || this.tokens.matches1AtIndex(n, j.dollarBraceL) || this.tokens.matches1AtIndex(n, j.bracketL)) t++;
		else if (this.tokens.matches1AtIndex(n, j.braceR) || this.tokens.matches1AtIndex(n, j.bracketR)) t--;
		else if (t === 0 && !this.tokens.matches1AtIndex(n, j.name)) break;
		else if (this.tokens.matches1AtIndex(1, j.eq)) {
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
		if (e = t, this.tokens.matchesContextualAtIndex(e, A._from)) e++;
		else {
			for (let { importedName: e, localName: t } of n) this.addExportBinding(e, t);
			return;
		}
		if (!this.tokens.matches1AtIndex(e, j.string)) throw Error("Expected string token at the end of import statement.");
		let r = this.tokens.stringValueAtIndex(e);
		this.getImportInfo(r).namedExports.push(...n);
	}
	preprocessExportStarAtIndex(e) {
		let t = null;
		if (this.tokens.matches3AtIndex(e, j._export, j.star, j._as) ? (e += 3, t = this.tokens.identifierNameAtIndex(e), e += 2) : e += 3, !this.tokens.matches1AtIndex(e, j.string)) throw Error("Expected string token at the end of star export statement.");
		let n = this.tokens.stringValueAtIndex(e), r = this.getImportInfo(n);
		t === null ? r.hasStarExport = !0 : r.exportStarNames.push(t);
	}
	getNamedImports(e) {
		let t = [];
		for (;;) {
			if (this.tokens.matches1AtIndex(e, j.braceR)) {
				e++;
				break;
			}
			let n = mt(this.tokens, e);
			if (e = n.endIndex, n.isType || t.push({
				importedName: n.leftName,
				localName: n.rightName
			}), this.tokens.matches2AtIndex(e, j.comma, j.braceR)) {
				e += 2;
				break;
			} else if (this.tokens.matches1AtIndex(e, j.braceR)) {
				e++;
				break;
			} else if (this.tokens.matches1AtIndex(e, j.comma)) e++;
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
		e.charCodeAt(r) === N.lineFeed && (u++, d = r + 1, l !== d && Qt(s, u, 0, n, u, 0));
	}
	let { sourceRoot: f, sourcesContent: p, ...m } = en(s);
	return m;
}
function un(e, t) {
	let n = Array(t.length), r = 0, i = t[r].start, a = 0;
	for (let o = 0; o < e.length; o++) o === i && (n[r] = i - a, r++, i = t[r].start), e.charCodeAt(o) === N.lineFeed && (a = o + 1);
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
	for (let n of e.tokens) if (n.type === j.name && !n.isType && Te(n) && t.has(e.identifierNameForToken(n))) return !0;
	return !1;
}
function hn(e, t, n) {
	let r = [], i = t.length - 1;
	for (let a = e.tokens.length - 1;; a--) {
		for (; r.length > 0 && r[r.length - 1].startTokenIndex === a + 1;) r.pop();
		for (; i >= 0 && t[i].endTokenIndex === a + 1;) r.push(t[i]), i--;
		if (a < 0) break;
		let o = e.tokens[a], s = e.identifierNameForToken(o);
		if (r.length > 1 && !o.isType && o.type === j.name && n.has(s)) {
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
		(e.type === j.name || e.type === j.jsxName) && t.identifierNameForToken(e) === n && (e.shadowsGlobal = !0);
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getIdentifierNames.js
function _n(e, t) {
	let n = [];
	for (let r of t) r.type === j.name && n.push(e.slice(r.start, r.end));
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
			return o instanceof j || o instanceof n ? s : function(e, t) {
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
		return t instanceof ee ? new D(e, t.ttype, !0) : new D(e, i(t), !1);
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
	var D = function() {
		function e(e, t, n) {
			this.name = e, this.ttype = t, this.isOpt = n;
		}
		return e;
	}();
	e.TProp = D;
	function te(e) {
		return new O(new A([...arguments].slice(1)), i(e));
	}
	e.func = te;
	var O = function(e) {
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
	e.TFunc = O;
	function ne(e, t, n) {
		return new k(e, i(t), !!n);
	}
	e.param = ne;
	var k = function() {
		function e(e, t, n) {
			this.name = e, this.ttype = t, this.isOpt = n;
		}
		return e;
	}();
	e.TParam = k;
	var A = function(e) {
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
	e.TParamList = A;
	var j = function(e) {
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
	e.BasicType = j, e.basicTypes = {
		any: new j(function(e) {
			return !0;
		}, "is invalid"),
		number: new j(function(e) {
			return typeof e == "number";
		}, "is not a number"),
		object: new j(function(e) {
			return typeof e == "object" && e;
		}, "is not an object"),
		boolean: new j(function(e) {
			return typeof e == "boolean";
		}, "is not a boolean"),
		string: new j(function(e) {
			return typeof e == "string";
		}, "is not a string"),
		symbol: new j(function(e) {
			return typeof e == "symbol";
		}, "is not a symbol"),
		void: new j(function(e) {
			return e == null;
		}, "is not void"),
		undefined: new j(function(e) {
			return e === void 0;
		}, "is not undefined"),
		null: new j(function(e) {
			return e === null;
		}, "is not null"),
		never: new j(function(e) {
			return !1;
		}, "is unexpected"),
		Date: new j(M("[object Date]"), "is not a Date"),
		RegExp: new j(M("[object RegExp]"), "is not a RegExp")
	};
	var re = Object.prototype.toString;
	function M(e) {
		return function(t) {
			return typeof t == "object" && t && re.call(t) === e;
		};
	}
	typeof Buffer < "u" && (e.basicTypes.Buffer = new j(function(e) {
		return Buffer.isBuffer(e);
	}, "is not a Buffer"));
	for (var ie = function(t) {
		e.basicTypes[t.name] = new j(function(e) {
			return e instanceof t;
		}, "is not a " + t.name);
	}, ae = 0, N = [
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
	]; ae < N.length; ae++) {
		var oe = N[ae];
		ie(oe);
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
	ja(), I.tokens[I.tokens.length - 1].identifierRole = q.ImportDeclaration;
}
function kn(e) {
	let t;
	t = I.scopeDepth === 0 ? q.TopLevelDeclaration : e ? q.BlockScopedDeclaration : q.FunctionScopedDeclaration, I.tokens[I.tokens.length - 1].identifierRole = t;
}
function An(e) {
	switch (I.type) {
		case j._this: {
			let e = Ne(0);
			J(), Pe(e);
			return;
		}
		case j._yield:
		case j.name:
			I.type = j.name, Dn(e);
			return;
		case j.bracketL:
			J(), jn(j.bracketR, e, !0);
			return;
		case j.braceL:
			ya(!0, e);
			return;
		default: U();
	}
}
function jn(e, t, n = !1, r = !1, i = 0) {
	let a = !0, o = !1, s = I.tokens.length;
	for (; !Y(e) && !I.error;) if (a ? a = !1 : (H(j.comma), I.tokens[I.tokens.length - 1].contextId = i, !o && I.tokens[s].isType && (I.tokens[I.tokens.length - 1].isType = !0, o = !0)), !(n && X(j.comma))) {
		if (Y(e)) break;
		if (X(j.ellipsis)) {
			En(t), Nn(), Y(j.comma), H(e);
			break;
		} else Mn(r, t);
	}
}
function Mn(e, t) {
	e && Rn([
		A._public,
		A._protected,
		A._private,
		A._readonly,
		A._override
	]), Pn(t), Nn(), Pn(t, !0);
}
function Nn() {
	F ? Uo() : P && Ci();
}
function Pn(e, t = !1) {
	if (t || An(e), !Y(j.eq)) return;
	let n = I.tokens.length - 1;
	Ui(), I.tokens[n].rhsEndIndex = I.tokens.length;
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/typescript.js
function Fn() {
	return X(j.name);
}
function In() {
	return X(j.name) || !!(I.type & j.IS_KEYWORD) || X(j.string) || X(j.num) || X(j.bigint) || X(j.decimal);
}
function Ln() {
	let e = I.snapshot();
	return J(), (X(j.bracketL) || X(j.braceL) || X(j.star) || X(j.ellipsis) || X(j.hash) || In()) && !he() ? !0 : (I.restoreFromSnapshot(e), !1);
}
function Rn(e) {
	for (; zn(e) !== null;);
}
function zn(e) {
	if (!X(j.name)) return null;
	let t = I.contextualKeyword;
	if (e.indexOf(t) !== -1 && Ln()) {
		switch (t) {
			case A._readonly:
				I.tokens[I.tokens.length - 1].type = j._readonly;
				break;
			case A._abstract:
				I.tokens[I.tokens.length - 1].type = j._abstract;
				break;
			case A._static:
				I.tokens[I.tokens.length - 1].type = j._static;
				break;
			case A._public:
				I.tokens[I.tokens.length - 1].type = j._public;
				break;
			case A._private:
				I.tokens[I.tokens.length - 1].type = j._private;
				break;
			case A._protected:
				I.tokens[I.tokens.length - 1].type = j._protected;
				break;
			case A._override:
				I.tokens[I.tokens.length - 1].type = j._override;
				break;
			case A._declare:
				I.tokens[I.tokens.length - 1].type = j._declare;
				break;
			default: break;
		}
		return t;
	}
	return null;
}
function Bn() {
	for (ja(); Y(j.dot);) ja();
}
function Vn() {
	Bn(), !he() && X(j.lessThan) && ni();
}
function Hn() {
	J(), Ar();
}
function Un() {
	J();
}
function Wn() {
	H(j._typeof), X(j._import) ? Gn() : Bn(), !he() && X(j.lessThan) && ni();
}
function Gn() {
	H(j._import), H(j.parenL), H(j.string), H(j.parenR), Y(j.dot) && Bn(), X(j.lessThan) && ni();
}
function Kn() {
	Y(j._const);
	let e = Y(j._in), t = z(A._out);
	Y(j._const), (e || t) && !X(j.name) ? I.tokens[I.tokens.length - 1].type = j.name : ja(), Y(j._extends) && jr(), Y(j.eq) && jr();
}
function qn() {
	X(j.lessThan) && Jn();
}
function Jn() {
	let e = Ne(0);
	for (X(j.lessThan) || X(j.typeParameterStart) ? J() : U(); !Y(j.greaterThan) && !I.error;) Kn(), Y(j.comma);
	Pe(e);
}
function Yn(e) {
	let t = e === j.arrow;
	qn(), H(j.parenL), I.scopeDepth++, Xn(!1), I.scopeDepth--, (t || X(e)) && Tr(e);
}
function Xn(e) {
	jn(j.parenR, e);
}
function Zn() {
	Y(j.comma) || V();
}
function Qn() {
	Yn(j.colon), Zn();
}
function $n() {
	let e = I.snapshot();
	J();
	let t = Y(j.name) && X(j.colon);
	return I.restoreFromSnapshot(e), t;
}
function er() {
	if (!(X(j.bracketL) && $n())) return !1;
	let e = Ne(0);
	return H(j.bracketL), ja(), Ar(), H(j.bracketR), Dr(), Zn(), Pe(e), !0;
}
function tr(e) {
	Y(j.question), !e && (X(j.parenL) || X(j.lessThan)) ? (Yn(j.colon), Zn()) : (Dr(), Zn());
}
function nr() {
	if (X(j.parenL) || X(j.lessThan)) {
		Qn();
		return;
	}
	if (X(j._new)) {
		J(), X(j.parenL) || X(j.lessThan) ? Qn() : tr(!1);
		return;
	}
	let e = !!zn([A._readonly]);
	er() || ((R(A._get) || R(A._set)) && Ln(), wa(-1), tr(e));
}
function rr() {
	ir();
}
function ir() {
	for (H(j.braceL); !Y(j.braceR) && !I.error;) nr();
}
function ar() {
	let e = I.snapshot(), t = or();
	return I.restoreFromSnapshot(e), t;
}
function or() {
	return J(), Y(j.plus) || Y(j.minus) ? R(A._readonly) : (R(A._readonly) && J(), !X(j.bracketL) || (J(), !Fn()) ? !1 : (J(), X(j._in)));
}
function sr() {
	ja(), H(j._in), jr();
}
function cr() {
	H(j.braceL), X(j.plus) || X(j.minus) ? (J(), B(A._readonly)) : z(A._readonly), H(j.bracketL), sr(), z(A._as) && jr(), H(j.bracketR), X(j.plus) || X(j.minus) ? (J(), H(j.question)) : Y(j.question), Or(), V(), H(j.braceR);
}
function lr() {
	for (H(j.bracketL); !Y(j.bracketR) && !I.error;) ur(), Y(j.comma);
}
function ur() {
	Y(j.ellipsis) ? jr() : (jr(), Y(j.question)), Y(j.colon) && jr();
}
function dr() {
	H(j.parenL), jr(), H(j.parenR);
}
function fr() {
	for (je(), je(); !X(j.backQuote) && !I.error;) H(j.dollarBraceL), jr(), je(), je();
	J();
}
var pr;
(function(e) {
	e[e.TSFunctionType = 0] = "TSFunctionType", e[e.TSConstructorType = 1] = "TSConstructorType", e[e.TSAbstractConstructorType = 2] = "TSAbstractConstructorType";
})(pr ||= {});
function mr(e) {
	e === pr.TSAbstractConstructorType && B(A._abstract), (e === pr.TSConstructorType || e === pr.TSAbstractConstructorType) && H(j._new);
	let t = I.inDisallowConditionalTypesContext;
	I.inDisallowConditionalTypesContext = !1, Yn(j.arrow), I.inDisallowConditionalTypesContext = t;
}
function hr() {
	switch (I.type) {
		case j.name:
			Vn();
			return;
		case j._void:
		case j._null:
			J();
			return;
		case j.string:
		case j.num:
		case j.bigint:
		case j.decimal:
		case j._true:
		case j._false:
			ua();
			return;
		case j.minus:
			J(), ua();
			return;
		case j._this:
			Un(), R(A._is) && !he() && Hn();
			return;
		case j._typeof:
			Wn();
			return;
		case j._import:
			Gn();
			return;
		case j.braceL:
			ar() ? cr() : rr();
			return;
		case j.bracketL:
			lr();
			return;
		case j.parenL:
			dr();
			return;
		case j.backQuote:
			fr();
			return;
		default:
			if (I.type & j.IS_KEYWORD) {
				J(), I.tokens[I.tokens.length - 1].type = j.name;
				return;
			}
			break;
	}
	U();
}
function gr() {
	for (hr(); !he() && Y(j.bracketL);) Y(j.bracketR) || (jr(), H(j.bracketR));
}
function _r() {
	if (B(A._infer), ja(), X(j._extends)) {
		let e = I.snapshot();
		H(j._extends);
		let t = I.inDisallowConditionalTypesContext;
		I.inDisallowConditionalTypesContext = !0, jr(), I.inDisallowConditionalTypesContext = t, (I.error || !I.inDisallowConditionalTypesContext && X(j.question)) && I.restoreFromSnapshot(e);
	}
}
function vr() {
	if (R(A._keyof) || R(A._unique) || R(A._readonly)) J(), vr();
	else if (R(A._infer)) _r();
	else {
		let e = I.inDisallowConditionalTypesContext;
		I.inDisallowConditionalTypesContext = !1, gr(), I.inDisallowConditionalTypesContext = e;
	}
}
function yr() {
	if (Y(j.bitwiseAND), vr(), X(j.bitwiseAND)) for (; Y(j.bitwiseAND);) vr();
}
function br() {
	if (Y(j.bitwiseOR), yr(), X(j.bitwiseOR)) for (; Y(j.bitwiseOR);) yr();
}
function xr() {
	return X(j.lessThan) ? !0 : X(j.parenL) && Cr();
}
function Sr() {
	if (X(j.name) || X(j._this)) return J(), !0;
	if (X(j.braceL) || X(j.bracketL)) {
		let e = 1;
		for (J(); e > 0 && !I.error;) X(j.braceL) || X(j.bracketL) ? e++ : (X(j.braceR) || X(j.bracketR)) && e--, J();
		return !0;
	}
	return !1;
}
function Cr() {
	let e = I.snapshot(), t = wr();
	return I.restoreFromSnapshot(e), t;
}
function wr() {
	return J(), !!(X(j.parenR) || X(j.ellipsis) || Sr() && (X(j.colon) || X(j.comma) || X(j.question) || X(j.eq) || X(j.parenR) && (J(), X(j.arrow))));
}
function Tr(e) {
	let t = Ne(0);
	H(e), kr() || jr(), Pe(t);
}
function Er() {
	X(j.colon) && Tr(j.colon);
}
function Dr() {
	X(j.colon) && Ar();
}
function Or() {
	Y(j.colon) && jr();
}
function kr() {
	let e = I.snapshot();
	return R(A._asserts) ? (J(), z(A._is) ? (jr(), !0) : Fn() || X(j._this) ? (J(), z(A._is) && jr(), !0) : (I.restoreFromSnapshot(e), !1)) : Fn() || X(j._this) ? (J(), R(A._is) && !he() ? (J(), jr(), !0) : (I.restoreFromSnapshot(e), !1)) : !1;
}
function Ar() {
	let e = Ne(0);
	H(j.colon), jr(), Pe(e);
}
function jr() {
	if (Nr(), I.inDisallowConditionalTypesContext || he() || !Y(j._extends)) return;
	let e = I.inDisallowConditionalTypesContext;
	I.inDisallowConditionalTypesContext = !0, Nr(), I.inDisallowConditionalTypesContext = e, H(j.question), jr(), H(j.colon), jr();
}
function Mr() {
	return R(A._abstract) && Ie() === j._new;
}
function Nr() {
	if (xr()) {
		mr(pr.TSFunctionType);
		return;
	}
	if (X(j._new)) {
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
	jr(), H(j.greaterThan), Pe(e), Xi();
}
function Fr() {
	if (Y(j.jsxTagStart)) {
		I.tokens[I.tokens.length - 1].type = j.typeParameterStart;
		let e = Ne(1);
		for (; !X(j.greaterThan) && !I.error;) jr(), Y(j.comma);
		Li(), Pe(e);
	}
}
function Ir() {
	for (; !X(j.braceL) && !I.error;) Lr(), Y(j.comma);
}
function Lr() {
	Bn(), X(j.lessThan) && ni();
}
function Rr() {
	Dn(!1), qn(), Y(j._extends) && Ir(), ir();
}
function zr() {
	Dn(!1), qn(), H(j.eq), jr(), V();
}
function Br() {
	if (X(j.string) ? ua() : ja(), Y(j.eq)) {
		let e = I.tokens.length - 1;
		Ui(), I.tokens[e].rhsEndIndex = I.tokens.length;
	}
}
function Vr() {
	for (Dn(!1), H(j.braceL); !Y(j.braceR) && !I.error;) Br(), Y(j.comma);
}
function Hr() {
	H(j.braceL), As(j.braceR);
}
function Ur() {
	Dn(!1), Y(j.dot) ? Ur() : Hr();
}
function Wr() {
	R(A._global) ? ja() : X(j.string) ? sa() : U(), X(j.braceL) ? Hr() : V();
}
function Gr() {
	On(), H(j.eq), qr(), V();
}
function Kr() {
	return R(A._require) && Ie() === j.parenL;
}
function qr() {
	Kr() ? Jr() : Bn();
}
function Jr() {
	B(A._require), H(j.parenL), X(j.string) || U(), ua(), H(j.parenR);
}
function Yr() {
	if (_e()) return !1;
	switch (I.type) {
		case j._function: {
			let e = Ne(1);
			J();
			let t = I.start;
			return Fs(t, !0), Pe(e), !0;
		}
		case j._class: {
			let e = Ne(1);
			return Ls(!0, !1), Pe(e), !0;
		}
		case j._const: if (X(j._const) && pe(A._enum)) {
			let e = Ne(1);
			return H(j._const), B(A._enum), I.tokens[I.tokens.length - 1].type = j._enum, Vr(), Pe(e), !0;
		}
		case j._var:
		case j._let: {
			let e = Ne(1);
			return ws(I.type !== j._var), Pe(e), !0;
		}
		case j.name: {
			let e = Ne(1), t = I.contextualKeyword, n = !1;
			return t === A._global ? (Wr(), n = !0) : n = Qr(t, !0), Pe(e), n;
		}
		default: return !1;
	}
}
function Xr() {
	return Qr(I.contextualKeyword, !0);
}
function Zr(e) {
	switch (e) {
		case A._declare: {
			let e = I.tokens.length - 1;
			if (Yr()) return I.tokens[e].type = j._declare, !0;
			break;
		}
		case A._global:
			if (X(j.braceL)) return Hr(), !0;
			break;
		default: return Qr(e, !1);
	}
	return !1;
}
function Qr(e, t) {
	switch (e) {
		case A._abstract:
			if ($r(t) && X(j._class)) return I.tokens[I.tokens.length - 1].type = j._abstract, Ls(!0, !1), !0;
			break;
		case A._enum:
			if ($r(t) && X(j.name)) return I.tokens[I.tokens.length - 1].type = j._enum, Vr(), !0;
			break;
		case A._interface:
			if ($r(t) && X(j.name)) {
				let e = Ne(t ? 2 : 1);
				return Rr(), Pe(e), !0;
			}
			break;
		case A._module:
			if ($r(t)) {
				if (X(j.string)) {
					let e = Ne(t ? 2 : 1);
					return Wr(), Pe(e), !0;
				} else if (X(j.name)) {
					let e = Ne(t ? 2 : 1);
					return Ur(), Pe(e), !0;
				}
			}
			break;
		case A._namespace:
			if ($r(t) && X(j.name)) {
				let e = Ne(t ? 2 : 1);
				return Ur(), Pe(e), !0;
			}
			break;
		case A._type:
			if ($r(t) && X(j.name)) {
				let e = Ne(t ? 2 : 1);
				return zr(), Pe(e), !0;
			}
			break;
		default: break;
	}
	return !1;
}
function $r(e) {
	return e ? (J(), !0) : !_e();
}
function ei() {
	let e = I.snapshot();
	return Jn(), Is(), Er(), H(j.arrow), I.error ? (I.restoreFromSnapshot(e), !1) : (Oa(!0), !0);
}
function ti() {
	I.type === j.bitShiftL && (--I.pos, qe(j.lessThan)), ni();
}
function ni() {
	let e = Ne(0);
	for (H(j.lessThan); !X(j.greaterThan) && !I.error;) jr(), Y(j.comma);
	e ? (H(j.greaterThan), Pe(e)) : (Pe(e), nt(), H(j.greaterThan), I.tokens[I.tokens.length - 1].isType = !0);
}
function ri() {
	if (X(j.name)) switch (I.contextualKeyword) {
		case A._abstract:
		case A._declare:
		case A._enum:
		case A._interface:
		case A._module:
		case A._namespace:
		case A._type: return !0;
		default: break;
	}
	return !1;
}
function ii(e, t) {
	if (X(j.colon) && Tr(j.colon), !X(j.braceL) && _e()) {
		let t = I.tokens.length - 1;
		for (; t >= 0 && (I.tokens[t].start >= e || I.tokens[t].type === j._default || I.tokens[t].type === j._export);) I.tokens[t].isType = !0, t--;
		return;
	}
	Oa(!1, t);
}
function ai(e, t, n) {
	if (!he() && Y(j.bang)) {
		I.tokens[I.tokens.length - 1].type = j.nonNullAssertion;
		return;
	}
	if (X(j.lessThan) || X(j.bitShiftL)) {
		let n = I.snapshot();
		if (!t && na() && ei()) return;
		if (ti(), !t && Y(j.parenL) ? (I.tokens[I.tokens.length - 1].subscriptStartIndex = e, ra()) : X(j.backQuote) ? va() : (I.type === j.greaterThan || I.type !== j.parenL && I.type & j.IS_EXPRESSION_START && !he()) && U(), I.error) I.restoreFromSnapshot(n);
		else return;
	} else !t && X(j.questionDot) && Ie() === j.lessThan && (J(), I.tokens[e].isOptionalChainStart = !0, I.tokens[I.tokens.length - 1].subscriptStartIndex = e, ni(), H(j.parenL), ra());
	ta(e, t, n);
}
function oi() {
	if (Y(j._import)) return R(A._type) && Ie() !== j.eq && B(A._type), Gr(), !0;
	if (Y(j.eq)) return Hi(), V(), !0;
	if (z(A._as)) return B(A._namespace), ja(), V(), !0;
	if (R(A._type)) {
		let e = Ie();
		(e === j.braceL || e === j.star) && J();
	}
	return !1;
}
function si() {
	if (ja(), X(j.comma) || X(j.braceR)) {
		I.tokens[I.tokens.length - 1].identifierRole = q.ImportDeclaration;
		return;
	}
	if (ja(), X(j.comma) || X(j.braceR)) {
		I.tokens[I.tokens.length - 1].identifierRole = q.ImportDeclaration, I.tokens[I.tokens.length - 2].isType = !0, I.tokens[I.tokens.length - 1].isType = !0;
		return;
	}
	if (ja(), X(j.comma) || X(j.braceR)) {
		I.tokens[I.tokens.length - 3].identifierRole = q.ImportAccess, I.tokens[I.tokens.length - 1].identifierRole = q.ImportDeclaration;
		return;
	}
	ja(), I.tokens[I.tokens.length - 3].identifierRole = q.ImportAccess, I.tokens[I.tokens.length - 1].identifierRole = q.ImportDeclaration, I.tokens[I.tokens.length - 4].isType = !0, I.tokens[I.tokens.length - 3].isType = !0, I.tokens[I.tokens.length - 2].isType = !0, I.tokens[I.tokens.length - 1].isType = !0;
}
function ci() {
	if (ja(), X(j.comma) || X(j.braceR)) {
		I.tokens[I.tokens.length - 1].identifierRole = q.ExportAccess;
		return;
	}
	if (ja(), X(j.comma) || X(j.braceR)) {
		I.tokens[I.tokens.length - 1].identifierRole = q.ExportAccess, I.tokens[I.tokens.length - 2].isType = !0, I.tokens[I.tokens.length - 1].isType = !0;
		return;
	}
	if (ja(), X(j.comma) || X(j.braceR)) {
		I.tokens[I.tokens.length - 3].identifierRole = q.ExportAccess;
		return;
	}
	ja(), I.tokens[I.tokens.length - 3].identifierRole = q.ExportAccess, I.tokens[I.tokens.length - 4].isType = !0, I.tokens[I.tokens.length - 3].isType = !0, I.tokens[I.tokens.length - 2].isType = !0, I.tokens[I.tokens.length - 1].isType = !0;
}
function li() {
	if (R(A._abstract) && Ie() === j._class) return I.type = j._abstract, J(), Ls(!0, !0), !0;
	if (R(A._interface)) {
		let e = Ne(2);
		return Qr(A._interface, !0), Pe(e), !0;
	}
	return !1;
}
function ui() {
	if (I.type === j._const) {
		let e = Re();
		if (e.type === j.name && e.contextualKeyword === A._enum) return H(j._const), B(A._enum), I.tokens[I.tokens.length - 1].type = j._enum, Vr(), !0;
	}
	return !1;
}
function di(e) {
	let t = I.tokens.length;
	Rn([
		A._abstract,
		A._readonly,
		A._declare,
		A._static,
		A._override
	]);
	let n = I.tokens.length;
	if (er()) {
		let r = e ? t - 1 : t;
		for (let e = r; e < n; e++) I.tokens[e].isType = !0;
		return !0;
	}
	return !1;
}
function fi(e) {
	Zr(e) || V();
}
function pi() {
	let e = z(A._declare);
	e && (I.tokens[I.tokens.length - 1].type = j._declare);
	let t = !1;
	if (X(j.name)) if (e) {
		let e = Ne(2);
		t = Xr(), Pe(e);
	} else t = Xr();
	if (!t) if (e) {
		let e = Ne(2);
		is(!0), Pe(e);
	} else is(!0);
}
function mi(e) {
	if (e && (X(j.lessThan) || X(j.bitShiftL)) && ti(), z(A._implements)) {
		I.tokens[I.tokens.length - 1].type = j._implements;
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
	he() || Y(j.bang), Dr(), Pe(e);
}
function vi() {
	X(j.colon) && Ar();
}
function yi(e, t) {
	return oe ? bi(e, t) : xi(e, t);
}
function bi(e, t) {
	if (!X(j.lessThan)) return Wi(e, t);
	let n = I.snapshot(), r = Wi(e, t);
	if (I.error) I.restoreFromSnapshot(n);
	else return r;
	return I.type = j.typeParameterStart, Jn(), r = Wi(e, t), r || U(), r;
}
function xi(e, t) {
	if (!X(j.lessThan)) return Wi(e, t);
	let n = I.snapshot();
	Jn();
	let r = Wi(e, t);
	if (r || U(), I.error) I.restoreFromSnapshot(n);
	else return r;
	return Wi(e, t);
}
function Si() {
	if (X(j.colon)) {
		let e = I.snapshot();
		Tr(j.colon), me() && U(), X(j.arrow) || U(), I.error && I.restoreFromSnapshot(e);
	}
	return Y(j.arrow);
}
function Ci() {
	let e = Ne(0);
	Y(j.question), Dr(), Pe(e);
}
function wi() {
	(X(j.lessThan) || X(j.bitShiftL)) && ti(), us();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/jsx/index.js
function Ti() {
	let e = !1, t = !1;
	for (;;) {
		if (I.pos >= L.length) {
			U("Unterminated JSX contents");
			return;
		}
		let n = L.charCodeAt(I.pos);
		if (n === N.lessThan || n === N.leftCurlyBrace) {
			if (I.pos === I.start) {
				if (n === N.lessThan) {
					I.pos++, qe(j.jsxTagStart);
					return;
				}
				at(n);
				return;
			}
			qe(e && !t ? j.jsxEmptyText : j.jsxText);
			return;
		}
		n === N.lineFeed ? e = !0 : n !== N.space && n !== N.carriageReturn && n !== N.tab && (t = !0), I.pos++;
	}
}
function Ei(e) {
	for (I.pos++;;) {
		if (I.pos >= L.length) {
			U("Unterminated string constant");
			return;
		}
		if (L.charCodeAt(I.pos) === e) {
			I.pos++;
			break;
		}
		I.pos++;
	}
	qe(j.string);
}
function Di() {
	let e;
	do {
		if (I.pos > L.length) {
			U("Unexpectedly reached the end of input.");
			return;
		}
		e = L.charCodeAt(++I.pos);
	} while (be[e] || e === N.dash);
	qe(j.jsxName);
}
function Oi() {
	Li();
}
function ki(e) {
	if (Oi(), !Y(j.colon)) {
		I.tokens[I.tokens.length - 1].identifierRole = e;
		return;
	}
	Oi();
}
function Ai() {
	let e = I.tokens.length;
	ki(q.Access);
	let t = !1;
	for (; X(j.dot);) t = !0, Li(), Oi();
	if (!t) {
		let t = I.tokens[e], n = L.charCodeAt(t.start);
		n >= N.lowercaseA && n <= N.lowercaseZ && (t.identifierRole = null);
	}
}
function ji() {
	switch (I.type) {
		case j.braceL:
			J(), Hi(), Li();
			return;
		case j.jsxTagStart:
			Ii(), Li();
			return;
		case j.string:
			Li();
			return;
		default: U("JSX value should be either an expression or a quoted JSX text");
	}
}
function Mi() {
	H(j.ellipsis), Hi();
}
function Ni(e) {
	if (X(j.jsxTagEnd)) return !1;
	Ai(), P && Fr();
	let t = !1;
	for (; !X(j.slash) && !X(j.jsxTagEnd) && !I.error;) {
		if (Y(j.braceL)) {
			t = !0, H(j.ellipsis), Ui(), Li();
			continue;
		}
		t && I.end - I.start === 3 && L.charCodeAt(I.start) === N.lowercaseK && L.charCodeAt(I.start + 1) === N.lowercaseE && L.charCodeAt(I.start + 2) === N.lowercaseY && (I.tokens[e].jsxRole = Ce.KeyAfterPropSpread), ki(q.ObjectKey), X(j.eq) && (Li(), ji());
	}
	let n = X(j.slash);
	return n && Li(), n;
}
function Pi() {
	X(j.jsxTagEnd) || Ai();
}
function Fi() {
	let e = I.tokens.length - 1;
	I.tokens[e].jsxRole = Ce.NoChildren;
	let t = 0;
	if (!Ni(e)) for (Ri();;) switch (I.type) {
		case j.jsxTagStart:
			if (Li(), X(j.slash)) {
				Li(), Pi(), I.tokens[e].jsxRole !== Ce.KeyAfterPropSpread && (t === 1 ? I.tokens[e].jsxRole = Ce.OneChild : t > 1 && (I.tokens[e].jsxRole = Ce.StaticChildren));
				return;
			}
			t++, Fi(), Ri();
			break;
		case j.jsxText:
			t++, Ri();
			break;
		case j.jsxEmptyText:
			Ri();
			break;
		case j.braceL:
			J(), X(j.ellipsis) ? (Mi(), Ri(), t += 2) : (X(j.braceR) || (t++, Hi()), Ri());
			break;
		// istanbul ignore next - should never happen
		default:
			U();
			return;
	}
}
function Ii() {
	Li(), Fi();
}
function Li() {
	I.tokens.push(new Ae()), Ke(), I.start = I.pos;
	let e = L.charCodeAt(I.pos);
	if (K[e]) Di();
	else if (e === N.quotationMark || e === N.apostrophe) Ei(e);
	else switch (++I.pos, e) {
		case N.greaterThan:
			qe(j.jsxTagEnd);
			break;
		case N.lessThan:
			qe(j.jsxTagStart);
			break;
		case N.slash:
			qe(j.slash);
			break;
		case N.equalsTo:
			qe(j.eq);
			break;
		case N.leftCurlyBrace:
			qe(j.braceL);
			break;
		case N.dot:
			qe(j.dot);
			break;
		case N.colon:
			qe(j.colon);
			break;
		default: U();
	}
}
function Ri() {
	I.tokens.push(new Ae()), I.start = I.pos, Ti();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/types.js
function zi(e) {
	if (X(j.question)) {
		let e = Ie();
		if (e === j.colon || e === j.comma || e === j.parenR) return;
	}
	qi(e);
}
function Bi() {
	Fe(j.question), X(j.colon) && (P ? Ar() : F && Do());
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/expression.js
var Vi = class {
	constructor(e) {
		this.stop = e;
	}
};
function Hi(e = !1) {
	if (Ui(e), X(j.comma)) for (; Y(j.comma);) Ui(e);
}
function Ui(e = !1, t = !1) {
	return P ? yi(e, t) : F ? Yo(e, t) : Wi(e, t);
}
function Wi(e, t) {
	if (X(j._yield)) return Na(), !1;
	(X(j.parenL) || X(j.name) || X(j._yield)) && (I.potentialArrowAt = I.start);
	let n = Gi(e);
	return t && ha(), I.type & j.IS_ASSIGN ? (J(), Ui(e), !1) : n;
}
function Gi(e) {
	return Ji(e) ? !0 : (Ki(e), !1);
}
function Ki(e) {
	P || F ? zi(e) : qi(e);
}
function qi(e) {
	Y(j.question) && (Ui(), H(j.colon), Ui(e));
}
function Ji(e) {
	let t = I.tokens.length;
	return Xi() ? !0 : (Yi(t, -1, e), !1);
}
function Yi(e, t, n) {
	if (P && (j._in & j.PRECEDENCE_MASK) > t && !he() && (z(A._as) || z(A._satisfies))) {
		let r = Ne(1);
		jr(), Pe(r), nt(), Yi(e, t, n);
		return;
	}
	let r = I.type & j.PRECEDENCE_MASK;
	if (r > 0 && (!n || !X(j._in)) && r > t) {
		let i = I.type;
		J(), i === j.nullishCoalescing && (I.tokens[I.tokens.length - 1].nullishStartIndex = e);
		let a = I.tokens.length;
		Xi(), Yi(a, i & j.IS_RIGHT_ASSOCIATIVE ? r - 1 : r, n), i === j.nullishCoalescing && (I.tokens[e].numNullishCoalesceStarts++, I.tokens[I.tokens.length - 1].numNullishCoalesceEnds++), Yi(e, t, n);
	}
}
function Xi() {
	if (P && !oe && Y(j.lessThan)) return Pr(), !1;
	if (R(A._module) && Ve() === N.leftCurlyBrace && !ge()) return Pa(), !1;
	if (I.type & j.IS_PREFIX) return J(), Xi(), !1;
	if (Zi()) return !0;
	for (; I.type & j.IS_POSTFIX && !me();) I.type === j.preIncDec && (I.type = j.postIncDec), J();
	return !1;
}
function Zi() {
	let e = I.tokens.length;
	return sa() ? !0 : (Qi(e), I.tokens.length > e && I.tokens[e].isOptionalChainStart && (I.tokens[I.tokens.length - 1].isOptionalChainEnd = !0), !1);
}
function Qi(e, t = !1) {
	F ? Zo(e, t) : $i(e, t);
}
function $i(e, t = !1) {
	let n = new Vi(!1);
	do
		ea(e, t, n);
	while (!n.stop && !I.error);
}
function ea(e, t, n) {
	P ? ai(e, t, n) : F ? jo(e, t, n) : ta(e, t, n);
}
function ta(e, t, n) {
	if (!t && Y(j.doubleColon)) oa(), n.stop = !0, Qi(e, t);
	else if (X(j.questionDot)) {
		if (I.tokens[e].isOptionalChainStart = !0, t && Ie() === j.parenL) {
			n.stop = !0;
			return;
		}
		J(), I.tokens[I.tokens.length - 1].subscriptStartIndex = e, Y(j.bracketL) ? (Hi(), H(j.bracketR)) : Y(j.parenL) ? ra() : ca();
	} else if (Y(j.dot)) I.tokens[I.tokens.length - 1].subscriptStartIndex = e, ca();
	else if (Y(j.bracketL)) I.tokens[I.tokens.length - 1].subscriptStartIndex = e, Hi(), H(j.bracketR);
	else if (!t && X(j.parenL)) if (na()) {
		let t = I.snapshot(), r = I.tokens.length;
		J(), I.tokens[I.tokens.length - 1].subscriptStartIndex = e;
		let i = ce();
		I.tokens[I.tokens.length - 1].contextId = i, ra(), I.tokens[I.tokens.length - 1].contextId = i, ia() && (I.restoreFromSnapshot(t), n.stop = !0, I.scopeDepth++, Is(), aa(r));
	} else {
		J(), I.tokens[I.tokens.length - 1].subscriptStartIndex = e;
		let t = ce();
		I.tokens[I.tokens.length - 1].contextId = t, ra(), I.tokens[I.tokens.length - 1].contextId = t;
	}
	else X(j.backQuote) ? va() : n.stop = !0;
}
function na() {
	return I.tokens[I.tokens.length - 1].contextualKeyword === A._async && !me();
}
function ra() {
	let e = !0;
	for (; !Y(j.parenR) && !I.error;) {
		if (e) e = !1;
		else if (H(j.comma), Y(j.parenR)) break;
		Aa(!1);
	}
}
function ia() {
	return X(j.colon) || X(j.arrow);
}
function aa(e) {
	P ? vi() : F && Jo(), H(j.arrow), Ea(e);
}
function oa() {
	let e = I.tokens.length;
	sa(), Qi(e, !0);
}
function sa() {
	if (Y(j.modulo)) return ja(), !1;
	if (X(j.jsxText) || X(j.jsxEmptyText)) return ua(), !1;
	if (X(j.lessThan) && oe) return I.type = j.jsxTagStart, Ii(), J(), !1;
	let e = I.potentialArrowAt === I.start;
	switch (I.type) {
		case j.slash:
		case j.assign: Me();
		case j._super:
		case j._this:
		case j.regexp:
		case j.num:
		case j.bigint:
		case j.decimal:
		case j.string:
		case j._null:
		case j._true:
		case j._false: return J(), !1;
		case j._import: return J(), X(j.dot) && (I.tokens[I.tokens.length - 1].type = j.name, J(), ja()), !1;
		case j.name: {
			let t = I.tokens.length, n = I.start, r = I.contextualKeyword;
			return ja(), r === A._await ? (Ma(), !1) : r === A._async && X(j._function) && !me() ? (J(), Fs(n, !1), !1) : e && r === A._async && !me() && X(j.name) ? (I.scopeDepth++, Dn(!1), H(j.arrow), Ea(t), !0) : X(j._do) && !me() ? (J(), ks(), !1) : e && !me() && X(j.arrow) ? (I.scopeDepth++, kn(!1), H(j.arrow), Ea(t), !0) : (I.tokens[I.tokens.length - 1].identifierRole = q.Access, !1);
		}
		case j._do: return J(), ks(), !1;
		case j.parenL: return fa(e);
		case j.bracketL: return J(), ka(j.bracketR, !0), !1;
		case j.braceL: return ya(!1, !1), !1;
		case j._function: return la(), !1;
		case j.at: ss();
		case j._class: return Ls(!1), !1;
		case j._new: return ga(), !1;
		case j.backQuote: return va(), !1;
		case j.doubleColon: return J(), oa(), !1;
		case j.hash: {
			let e = Ve();
			return K[e] || e === N.backslash ? ca() : J(), !1;
		}
		default: return U(), !1;
	}
}
function ca() {
	Y(j.hash), ja();
}
function la() {
	let e = I.start;
	ja(), Y(j.dot) && ja(), Fs(e, !1);
}
function ua() {
	J();
}
function da() {
	H(j.parenL), Hi(), H(j.parenR);
}
function fa(e) {
	let t = I.snapshot(), n = I.tokens.length;
	H(j.parenL);
	let r = !0;
	for (; !X(j.parenR) && !I.error;) {
		if (r) r = !1;
		else if (H(j.comma), X(j.parenR)) break;
		if (X(j.ellipsis)) {
			En(!1), ha();
			break;
		} else Ui(!1, !0);
	}
	return H(j.parenR), e && pa() && ma() ? (I.restoreFromSnapshot(t), I.scopeDepth++, Is(), ma(), Ea(n), I.error ? (I.restoreFromSnapshot(t), fa(!1), !1) : !0) : !1;
}
function pa() {
	return X(j.colon) || !me();
}
function ma() {
	return P ? Si() : F ? Xo() : Y(j.arrow);
}
function ha() {
	(P || F) && Bi();
}
function ga() {
	if (H(j._new), Y(j.dot)) {
		ja();
		return;
	}
	_a(), F && Mo(), Y(j.parenL) && ka(j.parenR);
}
function _a() {
	oa(), Y(j.questionDot);
}
function va() {
	for (je(), je(); !X(j.backQuote) && !I.error;) H(j.dollarBraceL), Hi(), je(), je();
	J();
}
function ya(e, t) {
	let n = ce(), r = !0;
	for (J(), I.tokens[I.tokens.length - 1].contextId = n; !Y(j.braceR) && !I.error;) {
		if (r) r = !1;
		else if (H(j.comma), Y(j.braceR)) break;
		let i = !1;
		if (X(j.ellipsis)) {
			let n = I.tokens.length;
			if (Tn(), e && (I.tokens.length === n + 2 && kn(t), Y(j.braceR))) break;
			continue;
		}
		e || (i = Y(j.star)), !e && R(A._async) ? (i && U(), ja(), X(j.colon) || X(j.parenL) || X(j.braceR) || X(j.eq) || X(j.comma) || (X(j.star) && (J(), i = !0), wa(n))) : wa(n), Ca(e, t, n);
	}
	I.tokens[I.tokens.length - 1].contextId = n;
}
function ba(e) {
	return !e && (X(j.string) || X(j.num) || X(j.bracketL) || X(j.name) || !!(I.type & j.IS_KEYWORD));
}
function xa(e, t) {
	let n = I.start;
	return X(j.parenL) ? (e && U(), Ta(n, !1), !0) : ba(e) ? (wa(t), Ta(n, !1), !0) : !1;
}
function Sa(e, t) {
	if (Y(j.colon)) {
		e ? Pn(t) : Ui(!1);
		return;
	}
	let n;
	n = e ? I.scopeDepth === 0 ? q.ObjectShorthandTopLevelDeclaration : t ? q.ObjectShorthandBlockScopedDeclaration : q.ObjectShorthandFunctionScopedDeclaration : q.ObjectShorthand, I.tokens[I.tokens.length - 1].identifierRole = n, Pn(t, !0);
}
function Ca(e, t, n) {
	P ? hi() : F && Ho(), xa(e, n) || Sa(e, t);
}
function wa(e) {
	F && ko(), Y(j.bracketL) ? (I.tokens[I.tokens.length - 1].contextId = e, Ui(), H(j.bracketR), I.tokens[I.tokens.length - 1].contextId = e) : (X(j.num) || X(j.string) || X(j.bigint) || X(j.decimal) ? sa() : ca(), I.tokens[I.tokens.length - 1].identifierRole = q.ObjectKey, I.tokens[I.tokens.length - 1].contextId = e);
}
function Ta(e, t) {
	let n = ce();
	I.scopeDepth++;
	let r = I.tokens.length;
	Is(t, n), Da(e, n);
	let i = I.tokens.length;
	I.scopes.push(new M(r, i, !0)), I.scopeDepth--;
}
function Ea(e) {
	Oa(!0);
	let t = I.tokens.length;
	I.scopes.push(new M(e, t, !0)), I.scopeDepth--;
}
function Da(e, t = 0) {
	P ? ii(e, t) : F ? Ao(t) : Oa(!1, t);
}
function Oa(e, t = 0) {
	e && !X(j.braceL) ? Ui() : ks(!0, t);
}
function ka(e, t = !1) {
	let n = !0;
	for (; !Y(e) && !I.error;) {
		if (n) n = !1;
		else if (H(j.comma), Y(e)) break;
		Aa(t);
	}
}
function Aa(e) {
	e && X(j.comma) || (X(j.ellipsis) ? (Tn(), ha()) : X(j.question) ? J() : Ui(!1, !0));
}
function ja() {
	J(), I.tokens[I.tokens.length - 1].type = j.name;
}
function Ma() {
	Xi();
}
function Na() {
	J(), !X(j.semi) && !me() && (Y(j.star), Ui());
}
function Pa() {
	B(A._module), H(j.braceL), As(j.braceR);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/flow.js
function Fa(e) {
	return (e.type === j.name || !!(e.type & j.IS_KEYWORD)) && e.contextualKeyword !== A._from;
}
function Ia(e) {
	let t = Ne(0);
	H(e || j.colon), Eo(), Pe(t);
}
function La() {
	H(j.modulo), B(A._checks), Y(j.parenL) && (Hi(), H(j.parenR));
}
function Ra() {
	let e = Ne(0);
	H(j.colon), X(j.modulo) ? La() : (Eo(), X(j.modulo) && La()), Pe(e);
}
function za() {
	J(), Ya(!0);
}
function Ba() {
	J(), ja(), X(j.lessThan) && no(), H(j.parenL), yo(), H(j.parenR), Ra(), V();
}
function Va() {
	X(j._class) ? za() : X(j._function) ? Ba() : X(j._var) ? Ha() : z(A._module) ? Y(j.dot) ? Ga() : Ua() : R(A._type) ? Ka() : R(A._opaque) ? qa() : R(A._interface) ? Ja() : X(j._export) ? Wa() : U();
}
function Ha() {
	J(), Oo(), V();
}
function Ua() {
	for (X(j.string) ? sa() : ja(), H(j.braceL); !X(j.braceR) && !I.error;) X(j._import) ? (J(), uc()) : U();
	H(j.braceR);
}
function Wa() {
	H(j._export), Y(j._default) ? X(j._function) || X(j._class) ? Va() : (Eo(), V()) : X(j._var) || X(j._function) || X(j._class) || R(A._opaque) ? Va() : X(j.star) || X(j.braceL) || R(A._interface) || R(A._type) || R(A._opaque) ? Ys() : U();
}
function Ga() {
	B(A._exports), Do(), V();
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
	if (Qa(), X(j.lessThan) && no(), Y(j._extends)) do
		Xa();
	while (!e && Y(j.comma));
	if (R(A._mixins)) {
		J();
		do
			Xa();
		while (Y(j.comma));
	}
	if (R(A._implements)) {
		J();
		do
			Xa();
		while (Y(j.comma));
	}
	uo(e, !1, e);
}
function Xa() {
	mo(!1), X(j.lessThan) && ro();
}
function Za() {
	Ya();
}
function Qa() {
	ja();
}
function $a() {
	Qa(), X(j.lessThan) && no(), Ia(j.eq), V();
}
function eo(e) {
	B(A._type), Qa(), X(j.lessThan) && no(), X(j.colon) && Ia(j.colon), e || Ia(j.eq), V();
}
function to() {
	ko(), Oo(), Y(j.eq) && Eo();
}
function no() {
	let e = Ne(0);
	// istanbul ignore else: this condition is already checked at all call sites
	X(j.lessThan) || X(j.typeParameterStart) ? J() : U();
	do
		to(), X(j.greaterThan) || H(j.comma);
	while (!X(j.greaterThan) && !I.error);
	H(j.greaterThan), Pe(e);
}
function ro() {
	let e = Ne(0);
	for (H(j.lessThan); !X(j.greaterThan) && !I.error;) Eo(), X(j.greaterThan) || H(j.comma);
	H(j.greaterThan), Pe(e);
}
function io() {
	if (B(A._interface), Y(j._extends)) do
		Xa();
	while (Y(j.comma));
	uo(!1, !1, !1);
}
function ao() {
	X(j.num) || X(j.string) ? sa() : ja();
}
function oo() {
	Ie() === j.colon ? (ao(), Ia()) : Eo(), H(j.bracketR), Ia();
}
function so() {
	ao(), H(j.bracketR), H(j.bracketR), X(j.lessThan) || X(j.parenL) ? co() : (Y(j.question), Ia());
}
function co() {
	for (X(j.lessThan) && no(), H(j.parenL); !X(j.parenR) && !X(j.ellipsis) && !I.error;) vo(), X(j.parenR) || H(j.comma);
	Y(j.ellipsis) && vo(), H(j.parenR), Ia();
}
function lo() {
	co();
}
function uo(e, t, n) {
	let r;
	for (t && X(j.braceBarL) ? (H(j.braceBarL), r = j.braceBarR) : (H(j.braceL), r = j.braceR); !X(r) && !I.error;) {
		if (n && R(A._proto)) {
			let t = Ie();
			t !== j.colon && t !== j.question && (J(), e = !1);
		}
		if (e && R(A._static)) {
			let e = Ie();
			e !== j.colon && e !== j.question && J();
		}
		if (ko(), Y(j.bracketL)) Y(j.bracketL) ? so() : oo();
		else if (X(j.parenL) || X(j.lessThan)) lo();
		else {
			if (R(A._get) || R(A._set)) {
				let e = Ie();
				(e === j.name || e === j.string || e === j.num) && J();
			}
			fo();
		}
		po();
	}
	H(r);
}
function fo() {
	if (X(j.ellipsis)) {
		if (H(j.ellipsis), Y(j.comma) || Y(j.semi), X(j.braceR)) return;
		Eo();
	} else ao(), X(j.lessThan) || X(j.parenL) ? co() : (Y(j.question), Ia());
}
function po() {
	!Y(j.semi) && !Y(j.comma) && !X(j.braceR) && !X(j.braceBarR) && U();
}
function mo(e) {
	for (e || ja(); Y(j.dot);) ja();
}
function ho() {
	mo(!0), X(j.lessThan) && ro();
}
function go() {
	H(j._typeof), bo();
}
function _o() {
	for (H(j.bracketL); I.pos < L.length && !X(j.bracketR) && (Eo(), !X(j.bracketR));) H(j.comma);
	H(j.bracketR);
}
function vo() {
	let e = Ie();
	e === j.colon || e === j.question ? (ja(), Y(j.question), Ia()) : Eo();
}
function yo() {
	for (; !X(j.parenR) && !X(j.ellipsis) && !I.error;) vo(), X(j.parenR) || H(j.comma);
	Y(j.ellipsis) && vo();
}
function bo() {
	let e = !1, t = I.noAnonFunctionType;
	switch (I.type) {
		case j.name:
			if (R(A._interface)) {
				io();
				return;
			}
			ja(), ho();
			return;
		case j.braceL:
			uo(!1, !1, !1);
			return;
		case j.braceBarL:
			uo(!1, !0, !1);
			return;
		case j.bracketL:
			_o();
			return;
		case j.lessThan:
			no(), H(j.parenL), yo(), H(j.parenR), H(j.arrow), Eo();
			return;
		case j.parenL:
			if (J(), !X(j.parenR) && !X(j.ellipsis)) if (X(j.name)) {
				let t = Ie();
				e = t !== j.question && t !== j.colon;
			} else e = !0;
			if (e) if (I.noAnonFunctionType = !1, Eo(), I.noAnonFunctionType = t, I.noAnonFunctionType || !(X(j.comma) || X(j.parenR) && Ie() === j.arrow)) {
				H(j.parenR);
				return;
			} else Y(j.comma);
			yo(), H(j.parenR), H(j.arrow), Eo();
			return;
		case j.minus:
			J(), ua();
			return;
		case j.string:
		case j.num:
		case j._true:
		case j._false:
		case j._null:
		case j._this:
		case j._void:
		case j.star:
			J();
			return;
		default: if (I.type === j._typeof) {
			go();
			return;
		} else if (I.type & j.IS_KEYWORD) {
			J(), I.tokens[I.tokens.length - 1].type = j.name;
			return;
		}
	}
	U();
}
function xo() {
	for (bo(); !me() && (X(j.bracketL) || X(j.questionDot));) Y(j.questionDot), H(j.bracketL), Y(j.bracketR) || (Eo(), H(j.bracketR));
}
function So() {
	Y(j.question) ? So() : xo();
}
function Co() {
	So(), !I.noAnonFunctionType && Y(j.arrow) && Eo();
}
function wo() {
	for (Y(j.bitwiseAND), Co(); Y(j.bitwiseAND);) Co();
}
function To() {
	for (Y(j.bitwiseOR), wo(); Y(j.bitwiseOR);) wo();
}
function Eo() {
	To();
}
function Do() {
	Ia();
}
function Oo() {
	ja(), X(j.colon) && Do();
}
function ko() {
	(X(j.plus) || X(j.minus)) && (J(), I.tokens[I.tokens.length - 1].isType = !0);
}
function Ao(e) {
	X(j.colon) && Ra(), Oa(!1, e);
}
function jo(e, t, n) {
	if (X(j.questionDot) && Ie() === j.lessThan) {
		if (t) {
			n.stop = !0;
			return;
		}
		J(), ro(), H(j.parenL), ra();
		return;
	} else if (!t && X(j.lessThan)) {
		let e = I.snapshot();
		if (ro(), H(j.parenL), ra(), I.error) I.restoreFromSnapshot(e);
		else return;
	}
	ta(e, t, n);
}
function Mo() {
	if (X(j.lessThan)) {
		let e = I.snapshot();
		ro(), I.error && I.restoreFromSnapshot(e);
	}
}
function No() {
	if (X(j.name) && I.contextualKeyword === A._interface) {
		let e = Ne(0);
		return J(), Za(), Pe(e), !0;
	} else if (R(A._enum)) return $o(), !0;
	return !1;
}
function Po() {
	return R(A._enum) ? ($o(), !0) : !1;
}
function Fo(e) {
	if (e === A._declare) {
		if (X(j._class) || X(j.name) || X(j._function) || X(j._var) || X(j._export)) {
			let e = Ne(1);
			Va(), Pe(e);
		}
	} else if (X(j.name)) {
		if (e === A._interface) {
			let e = Ne(1);
			Za(), Pe(e);
		} else if (e === A._type) {
			let e = Ne(1);
			$a(), Pe(e);
		} else if (e === A._opaque) {
			let e = Ne(1);
			eo(!1), Pe(e);
		}
	}
	V();
}
function Io() {
	return R(A._type) || R(A._interface) || R(A._opaque) || R(A._enum);
}
function Lo() {
	return X(j.name) && (I.contextualKeyword === A._type || I.contextualKeyword === A._interface || I.contextualKeyword === A._opaque || I.contextualKeyword === A._enum);
}
function Ro() {
	if (R(A._type)) {
		let e = Ne(1);
		J(), X(j.braceL) ? (oc(), ec()) : $a(), Pe(e);
	} else if (R(A._opaque)) {
		let e = Ne(1);
		J(), eo(!1), Pe(e);
	} else if (R(A._interface)) {
		let e = Ne(1);
		J(), Za(), Pe(e);
	} else is(!0);
}
function zo() {
	return X(j.star) || R(A._type) && Ie() === j.star;
}
function Bo() {
	if (z(A._type)) {
		let e = Ne(2);
		rc(), Pe(e);
	} else rc();
}
function Vo(e) {
	if (e && X(j.lessThan) && ro(), R(A._implements)) {
		let e = Ne(0);
		J(), I.tokens[I.tokens.length - 1].type = j._implements;
		do
			Qa(), X(j.lessThan) && ro();
		while (Y(j.comma));
		Pe(e);
	}
}
function Ho() {
	X(j.lessThan) && (no(), X(j.parenL) || U());
}
function Uo() {
	let e = Ne(0);
	Y(j.question), X(j.colon) && Do(), Pe(e);
}
function Wo() {
	if (X(j._typeof) || R(A._type)) {
		let e = Re();
		(Fa(e) || e.type === j.braceL || e.type === j.star) && J();
	}
}
function Go() {
	let e = I.contextualKeyword === A._type || I.type === j._typeof;
	e ? J() : ja(), R(A._as) && !pe(A._as) ? (ja(), e && !X(j.name) && !(I.type & j.IS_KEYWORD) || ja()) : (e && (X(j.name) || I.type & j.IS_KEYWORD) && ja(), z(A._as) && ja());
}
function Ko() {
	if (X(j.lessThan)) {
		let e = Ne(0);
		no(), Pe(e);
	}
}
function qo() {
	X(j.colon) && Do();
}
function Jo() {
	if (X(j.colon)) {
		let e = I.noAnonFunctionType;
		I.noAnonFunctionType = !0, Do(), I.noAnonFunctionType = e;
	}
}
function Yo(e, t) {
	if (X(j.lessThan)) {
		let n = I.snapshot(), r = Wi(e, t);
		if (I.error) I.restoreFromSnapshot(n), I.type = j.typeParameterStart;
		else return r;
		let i = Ne(0);
		if (no(), Pe(i), r = Wi(e, t), r) return !0;
		U();
	}
	return Wi(e, t);
}
function Xo() {
	if (X(j.colon)) {
		let e = Ne(0), t = I.snapshot(), n = I.noAnonFunctionType;
		I.noAnonFunctionType = !0, Ra(), I.noAnonFunctionType = n, me() && U(), X(j.arrow) || U(), I.error && I.restoreFromSnapshot(t), Pe(e);
	}
	return Y(j.arrow);
}
function Zo(e, t = !1) {
	if (I.tokens[I.tokens.length - 1].contextualKeyword === A._async && X(j.lessThan)) {
		let e = I.snapshot();
		if (Qo() && !I.error) return;
		I.restoreFromSnapshot(e);
	}
	$i(e, t);
}
function Qo() {
	I.scopeDepth++;
	let e = I.tokens.length;
	return Is(), ma() ? (Ea(e), !0) : !1;
}
function $o() {
	B(A._enum), I.tokens[I.tokens.length - 1].type = j._enum, ja(), es();
}
function es() {
	z(A._of) && J(), H(j.braceL), ts(), H(j.braceR);
}
function ts() {
	for (; !X(j.braceR) && !I.error && !Y(j.ellipsis);) ns(), X(j.braceR) || H(j.comma);
}
function ns() {
	ja(), Y(j.eq) && J();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/statement.js
function rs() {
	if (As(j.eof), I.scopes.push(new M(0, I.tokens.length, !0)), I.scopeDepth !== 0) throw Error(`Invalid scope depth at end of file: ${I.scopeDepth}`);
	return new _c(I.tokens, I.scopes);
}
function is(e) {
	F && No() || (X(j.at) && ss(), as(e));
}
function as(e) {
	if (P && ui()) return;
	let t = I.type;
	switch (t) {
		case j._break:
		case j._continue:
			ds();
			return;
		case j._debugger:
			fs();
			return;
		case j._do:
			ps();
			return;
		case j._for:
			ms();
			return;
		case j._function:
			if (Ie() === j.dot) break;
			e || U(), _s();
			return;
		case j._class:
			e || U(), Ls(!0);
			return;
		case j._if:
			vs();
			return;
		case j._return:
			ys();
			return;
		case j._switch:
			bs();
			return;
		case j._throw:
			xs();
			return;
		case j._try:
			Cs();
			return;
		case j._let:
		case j._const: e || U();
		case j._var:
			ws(t !== j._var);
			return;
		case j._while:
			Ts();
			return;
		case j.braceL:
			ks();
			return;
		case j.semi:
			Es();
			return;
		case j._export:
		case j._import: {
			let e = Ie();
			if (e === j.parenL || e === j.dot) break;
			J(), t === j._import ? uc() : Ys();
			return;
		}
		case j.name: if (I.contextualKeyword === A._async) {
			let e = I.start, t = I.snapshot();
			if (J(), X(j._function) && !me()) {
				H(j._function), Fs(e, !0);
				return;
			} else I.restoreFromSnapshot(t);
		} else if (I.contextualKeyword === A._using && !ge() && Ie() === j.name) {
			ws(!0);
			return;
		} else if (os()) {
			B(A._await), ws(!0);
			return;
		}
		default: break;
	}
	let n = I.tokens.length;
	Hi();
	let r = null;
	if (I.tokens.length === n + 1) {
		let e = I.tokens[I.tokens.length - 1];
		e.type === j.name && (r = e.contextualKeyword);
	}
	if (r == null) {
		V();
		return;
	}
	Y(j.colon) ? Ds() : Os(r);
}
function os() {
	if (!R(A._await)) return !1;
	let e = I.snapshot();
	return J(), !R(A._using) || he() || (J(), !X(j.name) || he()) ? (I.restoreFromSnapshot(e), !1) : (I.restoreFromSnapshot(e), !0);
}
function ss() {
	for (; X(j.at);) cs();
}
function cs() {
	if (J(), Y(j.parenL)) Hi(), H(j.parenR);
	else {
		for (ja(); Y(j.dot);) ja();
		ls();
	}
}
function ls() {
	P ? wi() : us();
}
function us() {
	Y(j.parenL) && ra();
}
function ds() {
	J(), _e() || (ja(), V());
}
function fs() {
	J(), V();
}
function ps() {
	J(), is(!1), H(j._while), da(), Y(j.semi);
}
function ms() {
	I.scopeDepth++;
	let e = I.tokens.length;
	gs();
	let t = I.tokens.length;
	I.scopes.push(new M(e, t, !1)), I.scopeDepth--;
}
function hs() {
	return !(!R(A._using) || pe(A._of));
}
function gs() {
	J();
	let e = !1;
	if (R(A._await) && (e = !0, J()), H(j.parenL), X(j.semi)) {
		e && U(), js();
		return;
	}
	let t = os();
	if (t || X(j._var) || X(j._let) || X(j._const) || hs()) {
		if (t && B(A._await), J(), Ns(!0, I.type !== j._var), X(j._in) || R(A._of)) {
			Ms(e);
			return;
		}
		js();
		return;
	}
	if (Hi(!0), X(j._in) || R(A._of)) {
		Ms(e);
		return;
	}
	e && U(), js();
}
function _s() {
	let e = I.start;
	J(), Fs(e, !0);
}
function vs() {
	J(), da(), is(!1), Y(j._else) && is(!1);
}
function ys() {
	J(), _e() || (Hi(), V());
}
function bs() {
	J(), da(), I.scopeDepth++;
	let e = I.tokens.length;
	for (H(j.braceL); !X(j.braceR) && !I.error;) if (X(j._case) || X(j._default)) {
		let e = X(j._case);
		J(), e && Hi(), H(j.colon);
	} else is(!0);
	J();
	let t = I.tokens.length;
	I.scopes.push(new M(e, t, !1)), I.scopeDepth--;
}
function xs() {
	J(), Hi(), V();
}
function Ss() {
	An(!0), P && Dr();
}
function Cs() {
	if (J(), ks(), X(j._catch)) {
		J();
		let e = null;
		if (X(j.parenL) && (I.scopeDepth++, e = I.tokens.length, H(j.parenL), Ss(), H(j.parenR)), ks(), e != null) {
			let t = I.tokens.length;
			I.scopes.push(new M(e, t, !1)), I.scopeDepth--;
		}
	}
	Y(j._finally) && ks();
}
function ws(e) {
	J(), Ns(!1, e), V();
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
	P ? fi(e) : F ? Fo(e) : V();
}
function ks(e = !1, t = 0) {
	let n = I.tokens.length;
	I.scopeDepth++, H(j.braceL), t && (I.tokens[I.tokens.length - 1].contextId = t), As(j.braceR), t && (I.tokens[I.tokens.length - 1].contextId = t);
	let r = I.tokens.length;
	I.scopes.push(new M(n, r, e)), I.scopeDepth--;
}
function As(e) {
	for (; !Y(e) && !I.error;) is(!0);
}
function js() {
	H(j.semi), X(j.semi) || Hi(), H(j.semi), X(j.parenR) || Hi(), H(j.parenR), is(!1);
}
function Ms(e) {
	e ? z(A._of) : J(), Hi(), H(j.parenR), is(!1);
}
function Ns(e, t) {
	for (;;) {
		if (Ps(t), Y(j.eq)) {
			let t = I.tokens.length - 1;
			Ui(e), I.tokens[t].rhsEndIndex = I.tokens.length;
		}
		if (!Y(j.comma)) break;
	}
}
function Ps(e) {
	An(e), P ? _i() : F && qo();
}
function Fs(e, t, n = !1) {
	X(j.star) && J(), t && !n && !X(j.name) && !X(j._yield) && U();
	let r = null;
	X(j.name) && (t || (r = I.tokens.length, I.scopeDepth++), Dn(!1));
	let i = I.tokens.length;
	I.scopeDepth++, Is(), Da(e);
	let a = I.tokens.length;
	I.scopes.push(new M(i, a, !0)), I.scopeDepth--, r !== null && (I.scopes.push(new M(r, a, !0)), I.scopeDepth--);
}
function Is(e = !1, t = 0) {
	P ? gi() : F && Ko(), H(j.parenL), t && (I.tokens[I.tokens.length - 1].contextId = t), jn(j.parenR, !1, !1, e, t), t && (I.tokens[I.tokens.length - 1].contextId = t);
}
function Ls(e, t = !1) {
	let n = ce();
	J(), I.tokens[I.tokens.length - 1].contextId = n, I.tokens[I.tokens.length - 1].isExpression = !e;
	let r = null;
	e || (r = I.tokens.length, I.scopeDepth++), qs(e, t), Js();
	let i = I.tokens.length;
	if (Bs(n), !I.error && (I.tokens[i].contextId = n, I.tokens[I.tokens.length - 1].contextId = n, r !== null)) {
		let e = I.tokens.length;
		I.scopes.push(new M(r, e, !1)), I.scopeDepth--;
	}
}
function Rs() {
	return X(j.eq) || X(j.semi) || X(j.braceR) || X(j.bang) || X(j.colon);
}
function zs() {
	return X(j.parenL) || X(j.lessThan);
}
function Bs(e) {
	for (H(j.braceL); !Y(j.braceR) && !I.error;) {
		if (Y(j.semi)) continue;
		if (X(j.at)) {
			cs();
			continue;
		}
		let t = I.start;
		Vs(t, e);
	}
}
function Vs(e, t) {
	P && Rn([
		A._declare,
		A._public,
		A._protected,
		A._private,
		A._override
	]);
	let n = !1;
	if (X(j.name) && I.contextualKeyword === A._static) {
		if (ja(), zs()) {
			Us(e, !1);
			return;
		} else if (Rs()) {
			Ks();
			return;
		}
		if (I.tokens[I.tokens.length - 1].type = j._static, n = !0, X(j.braceL)) {
			I.tokens[I.tokens.length - 1].contextId = t, ks();
			return;
		}
	}
	Hs(e, n, t);
}
function Hs(e, t, n) {
	if (P && di(t)) return;
	if (Y(j.star)) {
		Ws(n), Us(e, !1);
		return;
	}
	Ws(n);
	let r = !1, i = I.tokens[I.tokens.length - 1];
	i.contextualKeyword === A._constructor && (r = !0), Gs(), zs() ? Us(e, r) : Rs() ? Ks() : i.contextualKeyword === A._async && !_e() ? (I.tokens[I.tokens.length - 1].type = j._async, X(j.star) && J(), Ws(n), Gs(), Us(e, !1)) : (i.contextualKeyword === A._get || i.contextualKeyword === A._set) && !(_e() && X(j.star)) ? (i.contextualKeyword === A._get ? I.tokens[I.tokens.length - 1].type = j._get : I.tokens[I.tokens.length - 1].type = j._set, Ws(n), Us(e, !1)) : i.contextualKeyword === A._accessor && !_e() ? (Ws(n), Ks()) : _e() ? Ks() : U();
}
function Us(e, t) {
	P ? qn() : F && X(j.lessThan) && no(), Ta(e, t);
}
function Ws(e) {
	wa(e);
}
function Gs() {
	if (P) {
		let e = Ne(0);
		Y(j.question), Pe(e);
	}
}
function Ks() {
	if (P ? (Fe(j.bang), Dr()) : F && X(j.colon) && Do(), X(j.eq)) {
		let e = I.tokens.length;
		J(), Ui(), I.tokens[e].rhsEndIndex = I.tokens.length;
	}
	V();
}
function qs(e, t = !1) {
	P && (!e || t) && R(A._implements) || (X(j.name) && Dn(!0), P ? qn() : F && X(j.lessThan) && no());
}
function Js() {
	let e = !1;
	Y(j._extends) ? (Zi(), e = !0) : e = !1, P ? mi(e) : F && Vo(e);
}
function Ys() {
	let e = I.tokens.length - 1;
	P && oi() || (tc() ? nc() : Qs() ? (ja(), X(j.comma) && Ie() === j.star ? (H(j.comma), H(j.star), B(A._as), ja()) : $s(), ec()) : Y(j._default) ? Xs() : ac() ? Zs() : (oc(), ec()), I.tokens[e].rhsEndIndex = I.tokens.length);
}
function Xs() {
	if (P && li() || F && Po()) return;
	let e = I.start;
	Y(j._function) ? Fs(e, !0, !0) : R(A._async) && Ie() === j._function ? (z(A._async), Y(j._function), Fs(e, !0, !0)) : X(j._class) ? Ls(!0, !0) : X(j.at) ? (ss(), Ls(!0, !0)) : (Ui(), V());
}
function Zs() {
	P ? pi() : F ? Ro() : is(!0);
}
function Qs() {
	if (P && ri() || F && Lo()) return !1;
	if (X(j.name)) return I.contextualKeyword !== A._async;
	if (!X(j._default)) return !1;
	let e = ze(), t = Re(), n = t.type === j.name && t.contextualKeyword === A._from;
	if (t.type === j.comma) return !0;
	if (n) {
		let t = L.charCodeAt(Be(e + 4));
		return t === N.quotationMark || t === N.apostrophe;
	}
	return !1;
}
function $s() {
	Y(j.comma) && oc();
}
function ec() {
	z(A._from) && (sa(), hc()), V();
}
function tc() {
	return F ? zo() : X(j.star);
}
function nc() {
	F ? Bo() : rc();
}
function rc() {
	H(j.star), R(A._as) ? ic() : ec();
}
function ic() {
	J(), I.tokens[I.tokens.length - 1].type = j._as, ja(), $s(), ec();
}
function ac() {
	return P && ri() || F && Io() || I.type === j._var || I.type === j._const || I.type === j._let || I.type === j._function || I.type === j._class || R(A._async) || X(j.at);
}
function oc() {
	let e = !0;
	for (H(j.braceL); !Y(j.braceR) && !I.error;) {
		if (e) e = !1;
		else if (H(j.comma), Y(j.braceR)) break;
		sc();
	}
}
function sc() {
	if (P) {
		ci();
		return;
	}
	ja(), I.tokens[I.tokens.length - 1].identifierRole = q.ExportAccess, z(A._as) && ja();
}
function cc() {
	let e = I.snapshot();
	return B(A._module), z(A._from) ? R(A._from) ? (I.restoreFromSnapshot(e), !0) : (I.restoreFromSnapshot(e), !1) : X(j.comma) ? (I.restoreFromSnapshot(e), !1) : (I.restoreFromSnapshot(e), !0);
}
function lc() {
	R(A._module) && cc() && J();
}
function uc() {
	if (P && X(j.name) && Ie() === j.eq) {
		Gr();
		return;
	}
	if (P && R(A._type)) {
		let e = Re();
		if (e.type === j.name && e.contextualKeyword !== A._from) {
			if (B(A._type), Ie() === j.eq) {
				Gr();
				return;
			}
		} else (e.type === j.star || e.type === j.braceL) && B(A._type);
	}
	X(j.string) ? sa() : (lc(), pc(), B(A._from), sa()), hc(), V();
}
function dc() {
	return X(j.name);
}
function fc() {
	On();
}
function pc() {
	F && Wo();
	let e = !0;
	if (!(dc() && (fc(), !Y(j.comma)))) {
		if (X(j.star)) {
			J(), B(A._as), fc();
			return;
		}
		for (H(j.braceL); !Y(j.braceR) && !I.error;) {
			if (e) e = !1;
			else if (Y(j.colon) && U("ES2015 named imports do not destructure. Use another statement for destructuring after the import."), H(j.comma), Y(j.braceR)) break;
			mc();
		}
	}
}
function mc() {
	if (P) {
		si();
		return;
	}
	if (F) {
		Go();
		return;
	}
	On(), R(A._as) && (I.tokens[I.tokens.length - 1].identifierRole = q.ImportAccess, J(), On());
}
function hc() {
	(X(j._with) || R(A._assert) && !he()) && (J(), ya(!1, !1));
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/index.js
function gc() {
	return I.pos === 0 && L.charCodeAt(0) === N.numberSign && L.charCodeAt(1) === N.exclamationMark && Ge(2), He(), rs();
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
	fe(e, t, n, r);
	let i = gc();
	if (I.error) throw le(I.error);
	return i;
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/isAsyncOperation.js
function yc(e) {
	let t = e.currentIndex(), n = 0, r = e.currentToken();
	do {
		let i = e.tokens[t];
		if (i.isOptionalChainStart && n++, i.isOptionalChainEnd && n--, n += i.numNullishCoalesceStarts, n -= i.numNullishCoalesceEnds, i.contextualKeyword === A._await && i.identifierRole == null && i.scopeDepth === r.scopeDepth) return !0;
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
		return this.matches1AtIndex(e, j.name) && this.tokens[e].contextualKeyword === t;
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
			if (this.matches1(j.braceL)) e++;
			else if (this.matches1(j.braceR)) {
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
			e.isOptionalChainStart && (e.isAsyncOperation && (this.resultCode += "await "), this.tokenIndex > 0 && this.tokenAtRelativeIndex(-1).type === j._delete ? e.isAsyncOperation ? this.resultCode += this.helperManager.getHelperName("asyncOptionalChainDelete") : this.resultCode += this.helperManager.getHelperName("optionalChainDelete") : e.isAsyncOperation ? this.resultCode += this.helperManager.getHelperName("asyncOptionalChain") : this.resultCode += this.helperManager.getHelperName("optionalChain"), this.resultCode += "([");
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
	for (t.nextToken(); !t.matchesContextIdAndLabel(j.braceR, f);) if (t.matchesContextual(A._constructor) && !t.currentToken().isType) ({constructorInitializerStatements: o, constructorInsertPos: l} = wc(t));
	else if (t.matches1(j.semi)) r || d.push({
		start: t.currentIndex(),
		end: t.currentIndex() + 1
	}), t.nextToken();
	else if (t.currentToken().isType) t.nextToken();
	else {
		let i = t.currentIndex(), a = !1, p = !1, m = !1;
		for (; Tc(t.currentToken());) t.matches1(j._static) && (a = !0), t.matches1(j.hash) && (p = !0), (t.matches1(j._declare) || t.matches1(j._abstract)) && (m = !0), t.nextToken();
		if (a && t.matches1(j.braceL)) {
			Sc(t, f);
			continue;
		}
		if (p) {
			Sc(t, f);
			continue;
		}
		if (t.matchesContextual(A._constructor) && !t.currentToken().isType) {
			({constructorInitializerStatements: o, constructorInsertPos: l} = wc(t));
			continue;
		}
		let h = t.currentIndex();
		if (Ec(t), t.matches1(j.lessThan) || t.matches1(j.parenL)) {
			Sc(t, f);
			continue;
		}
		for (; t.currentToken().isType;) t.nextToken();
		if (t.matches1(j.eq)) {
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
	for (e.nextToken(), e.matches1(j.name) && (i = e.identifierName()); !e.matchesContextIdAndLabel(j.braceL, n);) e.matches1(j._extends) && !e.currentToken().isType && (a = !0), e.nextToken();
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
	for (; !e.matchesContextIdAndLabel(j.parenR, n);) if (e.currentToken().contextId === n) {
		if (e.nextToken(), Tc(e.currentToken())) {
			for (e.nextToken(); Tc(e.currentToken());) e.nextToken();
			let n = e.currentToken();
			if (n.type !== j.name) throw Error("Expected identifier after access modifiers in constructor arg.");
			let r = e.identifierNameForToken(n);
			t.push(`this.${r} = ${r}`);
		}
	} else e.nextToken();
	for (e.nextToken(); e.currentToken().isType;) e.nextToken();
	let r = e.currentIndex(), i = !1;
	for (; !e.matchesContextIdAndLabel(j.braceR, n);) {
		if (!i && e.matches2(j._super, j.parenL)) {
			e.nextToken();
			let t = e.currentToken().contextId;
			if (t == null) throw Error("Expected a context ID on the super call");
			for (; !e.matchesContextIdAndLabel(j.parenR, t);) e.nextToken();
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
		j._async,
		j._get,
		j._set,
		j.plus,
		j.minus,
		j._readonly,
		j._static,
		j._public,
		j._private,
		j._protected,
		j._override,
		j._abstract,
		j.star,
		j._declare,
		j.hash
	].includes(e.type);
}
function Ec(e) {
	if (e.matches1(j.bracketL)) {
		let t = e.currentToken().contextId;
		if (t == null) throw Error("Expected class context ID on computed name open bracket.");
		for (; !e.matchesContextIdAndLabel(j.bracketR, t);) e.nextToken();
		e.nextToken();
	} else e.nextToken();
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/elideImportEquals.js
function Dc(e) {
	if (e.removeInitialToken(), e.removeToken(), e.removeToken(), e.removeToken(), e.matches1(j.parenL)) e.removeToken(), e.removeToken(), e.removeToken();
	else for (; e.matches1(j.dot);) e.removeToken(), e.removeToken();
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
		i.type === j.name && Ee(i) && (i.isType ? t.add(e.identifierNameForToken(i)) : n.add(e.identifierNameForToken(i)));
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
	for (; !e.matches1AtIndex(t, j.braceR);) t++;
	return e.matchesContextualAtIndex(t + 1, A._from) && e.matches1AtIndex(t + 2, j.string);
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/removeMaybeImportAttributes.js
function jc(e) {
	(e.matches2(j._with, j.braceL) || e.matches2(j.name, j.braceL) && e.matchesContextual(A._assert)) && (e.removeToken(), e.removeToken(), e.removeBalancedCode(), e.removeToken());
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/shouldElideDefaultExport.js
function Mc(e, t, n, r) {
	if (!e || t) return !1;
	let i = n.currentToken();
	if (i.rhsEndIndex == null) throw Error("Expected non-null rhsEndIndex on export token.");
	let a = i.rhsEndIndex - n.currentIndex();
	if (a !== 3 && !(a === 4 && n.matches1AtIndex(i.rhsEndIndex - 1, j.semi))) return !1;
	let o = n.tokenAtRelativeIndex(2);
	if (o.type !== j.name) return !1;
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
		return this.tokens.matches3(j._import, j.name, j.eq) ? this.processImportEquals() : this.tokens.matches1(j._import) ? (this.processImport(), !0) : this.tokens.matches2(j._export, j.eq) ? (this.tokens.replaceToken("module.exports"), !0) : this.tokens.matches1(j._export) && !this.tokens.currentToken().isType ? (this.hadExport = !0, this.processExport()) : this.tokens.matches2(j.name, j.postIncDec) && this.processPostIncDec() ? !0 : this.tokens.matches1(j.name) || this.tokens.matches1(j.jsxName) ? this.processIdentifier() : this.tokens.matches1(j.eq) ? this.processAssignment() : this.tokens.matches1(j.assign) ? this.processComplexAssignment() : this.tokens.matches1(j.preIncDec) ? this.processPreIncDec() : !1;
	}
	processImportEquals() {
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.importProcessor.shouldAutomaticallyElideImportedName(e) ? Dc(this.tokens) : this.tokens.replaceToken("const"), !0;
	}
	processImport() {
		if (this.tokens.matches2(j._import, j.parenL)) {
			if (this.preserveDynamicImport) {
				this.tokens.copyToken();
				return;
			}
			let e = this.enableLegacyTypeScriptModuleInterop ? "" : `${this.helperManager.getHelperName("interopRequireWildcard")}(`;
			this.tokens.replaceToken(`Promise.resolve().then(() => ${e}require`);
			let t = this.tokens.currentToken().contextId;
			if (t == null) throw Error("Expected context ID on dynamic import invocation.");
			for (this.tokens.copyToken(); !this.tokens.matchesContextIdAndLabel(j.parenR, t);) this.rootTransformer.processToken();
			this.tokens.replaceToken(e ? ")))" : "))");
			return;
		}
		if (this.removeImportAndDetectIfShouldElide()) this.tokens.removeToken();
		else {
			let e = this.tokens.stringValue();
			this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), this.tokens.appendCode(this.importProcessor.claimImportCode(e));
		}
		jc(this.tokens), this.tokens.matches1(j.semi) && this.tokens.removeToken();
	}
	removeImportAndDetectIfShouldElide() {
		if (this.tokens.removeInitialToken(), this.tokens.matchesContextual(A._type) && !this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, j.comma) && !this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, A._from)) return this.removeRemainingImport(), !0;
		if (this.tokens.matches1(j.name) || this.tokens.matches1(j.star)) return this.removeRemainingImport(), !1;
		if (this.tokens.matches1(j.string)) return !1;
		let e = !1, t = !1;
		for (; !this.tokens.matches1(j.string);) (!e && this.tokens.matches1(j.braceL) || this.tokens.matches1(j.comma)) && (this.tokens.removeToken(), this.tokens.matches1(j.braceR) || (t = !0), (this.tokens.matches2(j.name, j.comma) || this.tokens.matches2(j.name, j.braceR) || this.tokens.matches4(j.name, j.name, j.name, j.comma) || this.tokens.matches4(j.name, j.name, j.name, j.braceR)) && (e = !0)), this.tokens.removeToken();
		return this.keepUnusedImports ? !1 : this.isTypeScriptTransformEnabled ? !e : this.isFlowTransformEnabled ? t && !e : !1;
	}
	removeRemainingImport() {
		for (; !this.tokens.matches1(j.string);) this.tokens.removeToken();
	}
	processIdentifier() {
		let e = this.tokens.currentToken();
		if (e.shadowsGlobal) return !1;
		if (e.identifierRole === q.ObjectShorthand) return this.processObjectShorthand();
		if (e.identifierRole !== q.Access) return !1;
		let t = this.importProcessor.getIdentifierReplacement(this.tokens.identifierNameForToken(e));
		if (!t) return !1;
		let n = this.tokens.currentIndex() + 1;
		for (; n < this.tokens.tokens.length && this.tokens.tokens[n].type === j.parenR;) n++;
		return this.tokens.tokens[n].type === j.parenL ? this.tokens.tokenAtRelativeIndex(1).type === j.parenL && this.tokens.tokenAtRelativeIndex(-1).type !== j._new ? (this.tokens.replaceToken(`${t}.call(void 0, `), this.tokens.removeToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(j.parenR)) : this.tokens.replaceToken(`(0, ${t})`) : this.tokens.replaceToken(t), !0;
	}
	processObjectShorthand() {
		let e = this.tokens.identifierName(), t = this.importProcessor.getIdentifierReplacement(e);
		return t ? (this.tokens.replaceToken(`${e}: ${t}`), !0) : !1;
	}
	processExport() {
		if (this.tokens.matches2(j._export, j._enum) || this.tokens.matches3(j._export, j._const, j._enum)) return this.hadNamedExport = !0, !1;
		if (this.tokens.matches2(j._export, j._default)) return this.tokens.matches3(j._export, j._default, j._enum) ? (this.hadDefaultExport = !0, !1) : (this.processExportDefault(), !0);
		if (this.tokens.matches2(j._export, j.braceL)) return this.processExportBindings(), !0;
		if (this.tokens.matches2(j._export, j.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, A._type)) {
			if (this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.matches1(j.braceL)) {
				for (; !this.tokens.matches1(j.braceR);) this.tokens.removeToken();
				this.tokens.removeToken();
			} else this.tokens.removeToken(), this.tokens.matches1(j._as) && (this.tokens.removeToken(), this.tokens.removeToken());
			return this.tokens.matchesContextual(A._from) && this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, j.string) && (this.tokens.removeToken(), this.tokens.removeToken(), jc(this.tokens)), !0;
		}
		if (this.hadNamedExport = !0, this.tokens.matches2(j._export, j._var) || this.tokens.matches2(j._export, j._let) || this.tokens.matches2(j._export, j._const)) return this.processExportVar(), !0;
		if (this.tokens.matches2(j._export, j._function) || this.tokens.matches3(j._export, j.name, j._function)) return this.processExportFunction(), !0;
		if (this.tokens.matches2(j._export, j._class) || this.tokens.matches3(j._export, j._abstract, j._class) || this.tokens.matches2(j._export, j.at)) return this.processExportClass(), !0;
		if (this.tokens.matches2(j._export, j.star)) return this.processExportStar(), !0;
		throw Error("Unrecognized export syntax.");
	}
	processAssignment() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e - 1];
		if (t.isType || t.type !== j.name || t.shadowsGlobal || e >= 2 && this.tokens.matches1AtIndex(e - 2, j.dot) || e >= 2 && [
			j._var,
			j._let,
			j._const
		].includes(this.tokens.tokens[e - 2].type)) return !1;
		let n = this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(t));
		return n ? (this.tokens.copyToken(), this.tokens.appendCode(` ${n} =`), !0) : !1;
	}
	processComplexAssignment() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e - 1];
		if (t.type !== j.name || t.shadowsGlobal || e >= 2 && this.tokens.matches1AtIndex(e - 2, j.dot)) return !1;
		let n = this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(t));
		return n ? (this.tokens.appendCode(` = ${n}`), this.tokens.copyToken(), !0) : !1;
	}
	processPreIncDec() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e + 1];
		if (t.type !== j.name || t.shadowsGlobal || e + 2 < this.tokens.tokens.length && (this.tokens.matches1AtIndex(e + 2, j.dot) || this.tokens.matches1AtIndex(e + 2, j.bracketL) || this.tokens.matches1AtIndex(e + 2, j.parenL))) return !1;
		let n = this.tokens.identifierNameForToken(t), r = this.importProcessor.resolveExportBinding(n);
		return r ? (this.tokens.appendCode(`${r} = `), this.tokens.copyToken(), !0) : !1;
	}
	processPostIncDec() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e], n = this.tokens.tokens[e + 1];
		if (t.type !== j.name || t.shadowsGlobal || e >= 1 && this.tokens.matches1AtIndex(e - 1, j.dot)) return !1;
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
		if (this.tokens.matches4(j._export, j._default, j._function, j.name) || this.tokens.matches5(j._export, j._default, j.name, j._function, j.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, A._async)) {
			this.tokens.removeInitialToken(), this.tokens.removeToken();
			let e = this.processNamedFunction();
			this.tokens.appendCode(` exports.default = ${e};`);
		} else if (this.tokens.matches4(j._export, j._default, j._class, j.name) || this.tokens.matches5(j._export, j._default, j._abstract, j._class, j.name) || this.tokens.matches3(j._export, j._default, j.at)) {
			this.tokens.removeInitialToken(), this.tokens.removeToken(), this.copyDecorators(), this.tokens.matches1(j._abstract) && this.tokens.removeToken();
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
		for (; this.tokens.matches1(j.at);) if (this.tokens.copyToken(), this.tokens.matches1(j.parenL)) this.tokens.copyExpectedToken(j.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(j.parenR);
		else {
			for (this.tokens.copyExpectedToken(j.name); this.tokens.matches1(j.dot);) this.tokens.copyExpectedToken(j.dot), this.tokens.copyExpectedToken(j.name);
			this.tokens.matches1(j.parenL) && (this.tokens.copyExpectedToken(j.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(j.parenR));
		}
	}
	processExportVar() {
		this.isSimpleExportVar() ? this.processSimpleExportVar() : this.processComplexExportVar();
	}
	isSimpleExportVar() {
		let e = this.tokens.currentIndex();
		if (e++, e++, !this.tokens.matches1AtIndex(e, j.name)) return !1;
		for (e++; e < this.tokens.tokens.length && this.tokens.tokens[e].isType;) e++;
		return !!this.tokens.matches1AtIndex(e, j.eq);
	}
	processSimpleExportVar() {
		this.tokens.removeInitialToken(), this.tokens.copyToken();
		let e = this.tokens.identifierName();
		for (; !this.tokens.matches1(j.eq);) this.rootTransformer.processToken();
		let t = this.tokens.currentToken().rhsEndIndex;
		if (t == null) throw Error("Expected = token with an end index.");
		for (; this.tokens.currentIndex() < t;) this.rootTransformer.processToken();
		this.tokens.appendCode(`; exports.${e} = ${e}`);
	}
	processComplexExportVar() {
		this.tokens.removeInitialToken(), this.tokens.removeToken();
		let e = this.tokens.matches1(j.braceL);
		e && this.tokens.appendCode("(");
		let t = 0;
		for (;;) if (this.tokens.matches1(j.braceL) || this.tokens.matches1(j.dollarBraceL) || this.tokens.matches1(j.bracketL)) t++, this.tokens.copyToken();
		else if (this.tokens.matches1(j.braceR) || this.tokens.matches1(j.bracketR)) t--, this.tokens.copyToken();
		else if (t === 0 && !this.tokens.matches1(j.name) && !this.tokens.currentToken().isType) break;
		else if (this.tokens.matches1(j.eq)) {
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
		if (this.tokens.matches1(j._function)) this.tokens.copyToken();
		else if (this.tokens.matches2(j.name, j._function)) {
			if (!this.tokens.matchesContextual(A._async)) throw Error("Expected async keyword in function export.");
			this.tokens.copyToken(), this.tokens.copyToken();
		}
		if (this.tokens.matches1(j.star) && this.tokens.copyToken(), !this.tokens.matches1(j.name)) throw Error("Expected identifier for exported function name.");
		let e = this.tokens.identifierName();
		if (this.tokens.copyToken(), this.tokens.currentToken().isType) for (this.tokens.removeInitialToken(); this.tokens.currentToken().isType;) this.tokens.removeToken();
		return this.tokens.copyExpectedToken(j.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(j.parenR), this.rootTransformer.processPossibleTypeRange(), this.tokens.copyExpectedToken(j.braceL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(j.braceR), e;
	}
	processExportClass() {
		this.tokens.removeInitialToken(), this.copyDecorators(), this.tokens.matches1(j._abstract) && this.tokens.removeToken();
		let e = this.rootTransformer.processNamedClass();
		this.tokens.appendCode(` exports.${e} = ${e};`);
	}
	processExportBindings() {
		this.tokens.removeInitialToken(), this.tokens.removeToken();
		let e = Ac(this.tokens), t = [];
		for (;;) {
			if (this.tokens.matches1(j.braceR)) {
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
			if (this.tokens.matches1(j.braceR)) {
				this.tokens.removeToken();
				break;
			}
			if (this.tokens.matches2(j.comma, j.braceR)) {
				this.tokens.removeToken(), this.tokens.removeToken();
				break;
			} else if (this.tokens.matches1(j.comma)) this.tokens.removeToken();
			else throw Error(`Unexpected token: ${JSON.stringify(this.tokens.currentToken())}`);
		}
		if (this.tokens.matchesContextual(A._from)) {
			this.tokens.removeToken();
			let e = this.tokens.stringValue();
			this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), jc(this.tokens);
		} else this.tokens.appendCode(t.join(" "));
		this.tokens.matches1(j.semi) && this.tokens.removeToken();
	}
	processExportStar() {
		for (this.tokens.removeInitialToken(); !this.tokens.matches1(j.string);) this.tokens.removeToken();
		let e = this.tokens.stringValue();
		this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), jc(this.tokens), this.tokens.matches1(j.semi) && this.tokens.removeToken();
	}
	shouldElideExportedIdentifier(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && !this.declarationInfo.valueDeclarations.has(e);
	}
}, Pc = class extends yt {
	constructor(e, t, n, r, i, a, o, s) {
		super(), this.tokens = e, this.nameManager = t, this.helperManager = n, this.reactHotLoaderTransformer = r, this.isTypeScriptTransformEnabled = i, this.isFlowTransformEnabled = a, this.keepUnusedImports = o, this.nonTypeIdentifiers = i && !o ? Ot(e, s) : /* @__PURE__ */ new Set(), this.declarationInfo = i && !o ? kc(e) : Oc, this.injectCreateRequireForImportRequire = !!s.injectCreateRequireForImportRequire;
	}
	process() {
		if (this.tokens.matches3(j._import, j.name, j.eq)) return this.processImportEquals();
		if (this.tokens.matches4(j._import, j.name, j.name, j.eq) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, A._type)) {
			this.tokens.removeInitialToken();
			for (let e = 0; e < 7; e++) this.tokens.removeToken();
			return !0;
		}
		if (this.tokens.matches2(j._export, j.eq)) return this.tokens.replaceToken("module.exports"), !0;
		if (this.tokens.matches5(j._export, j._import, j.name, j.name, j.eq) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, A._type)) {
			this.tokens.removeInitialToken();
			for (let e = 0; e < 8; e++) this.tokens.removeToken();
			return !0;
		}
		if (this.tokens.matches1(j._import)) return this.processImport();
		if (this.tokens.matches2(j._export, j._default)) return this.processExportDefault();
		if (this.tokens.matches2(j._export, j.braceL)) return this.processNamedExports();
		if (this.tokens.matches2(j._export, j.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, A._type)) {
			if (this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.matches1(j.braceL)) {
				for (; !this.tokens.matches1(j.braceR);) this.tokens.removeToken();
				this.tokens.removeToken();
			} else this.tokens.removeToken(), this.tokens.matches1(j._as) && (this.tokens.removeToken(), this.tokens.removeToken());
			return this.tokens.matchesContextual(A._from) && this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, j.string) && (this.tokens.removeToken(), this.tokens.removeToken(), jc(this.tokens)), !0;
		}
		return !1;
	}
	processImportEquals() {
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.shouldAutomaticallyElideImportedName(e) ? Dc(this.tokens) : this.injectCreateRequireForImportRequire ? (this.tokens.replaceToken("const"), this.tokens.copyToken(), this.tokens.copyToken(), this.tokens.replaceToken(this.helperManager.getHelperName("require"))) : this.tokens.replaceToken("const"), !0;
	}
	processImport() {
		if (this.tokens.matches2(j._import, j.parenL)) return !1;
		let e = this.tokens.snapshot();
		if (this.removeImportTypeBindings()) {
			for (this.tokens.restoreToSnapshot(e); !this.tokens.matches1(j.string);) this.tokens.removeToken();
			this.tokens.removeToken(), jc(this.tokens), this.tokens.matches1(j.semi) && this.tokens.removeToken();
		}
		return !0;
	}
	removeImportTypeBindings() {
		if (this.tokens.copyExpectedToken(j._import), this.tokens.matchesContextual(A._type) && !this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, j.comma) && !this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, A._from)) return !0;
		if (this.tokens.matches1(j.string)) return this.tokens.copyToken(), !1;
		this.tokens.matchesContextual(A._module) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, A._from) && this.tokens.copyToken();
		let e = !1, t = !1, n = !1;
		if (this.tokens.matches1(j.name) && (this.shouldAutomaticallyElideImportedName(this.tokens.identifierName()) ? (this.tokens.removeToken(), this.tokens.matches1(j.comma) && this.tokens.removeToken()) : (e = !0, this.tokens.copyToken(), this.tokens.matches1(j.comma) && (n = !0, this.tokens.removeToken()))), this.tokens.matches1(j.star)) this.shouldAutomaticallyElideImportedName(this.tokens.identifierNameAtRelativeIndex(2)) ? (this.tokens.removeToken(), this.tokens.removeToken(), this.tokens.removeToken()) : (n && this.tokens.appendCode(","), e = !0, this.tokens.copyExpectedToken(j.star), this.tokens.copyExpectedToken(j.name), this.tokens.copyExpectedToken(j.name));
		else if (this.tokens.matches1(j.braceL)) {
			for (n && this.tokens.appendCode(","), this.tokens.copyToken(); !this.tokens.matches1(j.braceR);) {
				t = !0;
				let n = mt(this.tokens);
				if (n.isType || this.shouldAutomaticallyElideImportedName(n.rightName)) {
					for (; this.tokens.currentIndex() < n.endIndex;) this.tokens.removeToken();
					this.tokens.matches1(j.comma) && this.tokens.removeToken();
				} else {
					for (e = !0; this.tokens.currentIndex() < n.endIndex;) this.tokens.copyToken();
					this.tokens.matches1(j.comma) && this.tokens.copyToken();
				}
			}
			this.tokens.copyExpectedToken(j.braceR);
		}
		return this.keepUnusedImports ? !1 : this.isTypeScriptTransformEnabled ? !e : this.isFlowTransformEnabled ? t && !e : !1;
	}
	shouldAutomaticallyElideImportedName(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && !this.nonTypeIdentifiers.has(e);
	}
	processExportDefault() {
		if (Mc(this.isTypeScriptTransformEnabled, this.keepUnusedImports, this.tokens, this.declarationInfo)) return this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.removeToken(), !0;
		if (!(this.tokens.matches4(j._export, j._default, j._function, j.name) || this.tokens.matches5(j._export, j._default, j.name, j._function, j.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, A._async) || this.tokens.matches4(j._export, j._default, j._class, j.name) || this.tokens.matches5(j._export, j._default, j._abstract, j._class, j.name)) && this.reactHotLoaderTransformer) {
			let e = this.nameManager.claimFreeName("_default");
			return this.tokens.replaceToken(`let ${e}; export`), this.tokens.copyToken(), this.tokens.appendCode(` ${e} =`), this.reactHotLoaderTransformer.setExtractedDefaultExportName(e), !0;
		}
		return !1;
	}
	processNamedExports() {
		if (!this.isTypeScriptTransformEnabled) return !1;
		this.tokens.copyExpectedToken(j._export), this.tokens.copyExpectedToken(j.braceL);
		let e = Ac(this.tokens), t = !1;
		for (; !this.tokens.matches1(j.braceR);) {
			let n = mt(this.tokens);
			if (n.isType || !e && this.shouldElideExportedName(n.leftName)) {
				for (; this.tokens.currentIndex() < n.endIndex;) this.tokens.removeToken();
				this.tokens.matches1(j.comma) && this.tokens.removeToken();
			} else {
				for (t = !0; this.tokens.currentIndex() < n.endIndex;) this.tokens.copyToken();
				this.tokens.matches1(j.comma) && this.tokens.copyToken();
			}
		}
		return this.tokens.copyExpectedToken(j.braceR), !this.keepUnusedImports && e && !t && (this.tokens.removeToken(), this.tokens.removeToken(), jc(this.tokens)), !0;
	}
	shouldElideExportedName(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && this.declarationInfo.typeDeclarations.has(e) && !this.declarationInfo.valueDeclarations.has(e);
	}
}, Fc = class extends yt {
	constructor(e, t, n) {
		super(), this.rootTransformer = e, this.tokens = t, this.isImportsTransformEnabled = n;
	}
	process() {
		return this.rootTransformer.processPossibleArrowParamEnd() || this.rootTransformer.processPossibleAsyncArrowWithTypeParams() || this.rootTransformer.processPossibleTypeRange() ? !0 : this.tokens.matches1(j._enum) ? (this.processEnum(), !0) : this.tokens.matches2(j._export, j._enum) ? (this.processNamedExportEnum(), !0) : this.tokens.matches3(j._export, j._default, j._enum) ? (this.processDefaultExportEnum(), !0) : !1;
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
		this.tokens.replaceToken("const"), this.tokens.copyExpectedToken(j.name);
		let e = !1;
		this.tokens.matchesContextual(A._of) && (this.tokens.removeToken(), e = this.tokens.matchesContextual(A._symbol), this.tokens.removeToken());
		let t = this.tokens.matches3(j.braceL, j.name, j.eq);
		this.tokens.appendCode(" = require(\"flow-enums-runtime\")");
		let n = !e && !t;
		for (this.tokens.replaceTokenTrimmingLeftWhitespace(n ? ".Mirrored([" : "({"); !this.tokens.matches1(j.braceR);) {
			if (this.tokens.matches1(j.ellipsis)) {
				this.tokens.removeToken();
				break;
			}
			this.processEnumElement(e, t), this.tokens.matches1(j.comma) && this.tokens.copyToken();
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
		return this.tokens.currentToken().scopeDepth === 0 && this.tokens.matches4(j.name, j.dot, j.name, j.parenL) && this.tokens.identifierName() === Lc ? !Ic([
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
		for (; this.tokens.matches3(j.dot, j.name, j.parenL);) {
			let t = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
			if (Rc.includes(t)) {
				let t = this.nameManager.claimFreeName("__jestHoist");
				this.hoistedFunctionNames.push(t), this.tokens.replaceToken(`function ${t}(){${Lc}.`), this.tokens.copyToken(), this.tokens.copyToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(j.parenR), this.tokens.appendCode(";}"), e = !1;
			} else e ? this.tokens.copyToken() : this.tokens.replaceToken(`${Lc}.`), this.tokens.copyToken(), this.tokens.copyToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(j.parenR), e = !0;
		}
		return !0;
	}
}, Bc = class extends yt {
	constructor(e) {
		super(), this.tokens = e;
	}
	process() {
		if (this.tokens.matches1(j.num)) {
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
		return this.tokens.matches2(j._catch, j.braceL) ? (this.tokens.copyToken(), this.tokens.appendCode(` (${this.nameManager.claimFreeName("e")})`), !0) : !1;
	}
}, Hc = class extends yt {
	constructor(e, t) {
		super(), this.tokens = e, this.nameManager = t;
	}
	process() {
		if (this.tokens.matches1(j.nullishCoalescing)) {
			let e = this.tokens.currentToken();
			return this.tokens.tokens[e.nullishStartIndex].isAsyncOperation ? this.tokens.replaceTokenTrimmingLeftWhitespace(", async () => (") : this.tokens.replaceTokenTrimmingLeftWhitespace(", () => ("), !0;
		}
		if (this.tokens.matches1(j._delete) && this.tokens.tokenAtRelativeIndex(1).isOptionalChainStart) return this.tokens.removeInitialToken(), !0;
		let e = this.tokens.currentToken().subscriptStartIndex;
		if (e != null && this.tokens.tokens[e].isOptionalChainStart && this.tokens.tokenAtRelativeIndex(-1).type !== j._super) {
			let t = this.nameManager.claimFreeName("_"), n;
			if (n = e > 0 && this.tokens.matches1AtIndex(e - 1, j._delete) && this.isLastSubscriptInChain() ? `${t} => delete ${t}` : `${t} => ${t}`, this.tokens.tokens[e].isAsyncOperation && (n = `async ${n}`), this.tokens.matches2(j.questionDot, j.parenL) || this.tokens.matches2(j.questionDot, j.lessThan)) this.justSkippedSuper() && this.tokens.appendCode(".bind(this)"), this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalCall', ${n}`);
			else if (this.tokens.matches2(j.questionDot, j.bracketL)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${n}`);
			else if (this.tokens.matches1(j.questionDot)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${n}.`);
			else if (this.tokens.matches1(j.dot)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${n}.`);
			else if (this.tokens.matches1(j.bracketL)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${n}[`);
			else if (this.tokens.matches1(j.parenL)) this.justSkippedSuper() && this.tokens.appendCode(".bind(this)"), this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'call', ${n}(`);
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
			if (e === 0 && this.tokens.tokens[t].subscriptStartIndex != null) return this.tokens.tokens[t - 1].type === j._super;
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
		if (this.tokens.matches3(j.name, j.dot, j.name) && this.tokens.identifierName() === "React" && this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 2) === "createClass") {
			let t = this.importProcessor && this.importProcessor.getIdentifierReplacement("React") || "React";
			return t ? (this.tokens.replaceToken(t), this.tokens.copyToken(), this.tokens.copyToken()) : (this.tokens.copyToken(), this.tokens.copyToken(), this.tokens.copyToken()), this.tryProcessCreateClassCall(e), !0;
		}
		return !1;
	}
	tryProcessCreateClassCall(e) {
		let t = this.findDisplayName(e);
		t && this.classNeedsDisplayName() && (this.tokens.copyExpectedToken(j.parenL), this.tokens.copyExpectedToken(j.braceL), this.tokens.appendCode(`displayName: '${t}',`), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(j.braceR), this.tokens.copyExpectedToken(j.parenR));
	}
	findDisplayName(e) {
		return e < 2 ? null : this.tokens.matches2AtIndex(e - 2, j.name, j.eq) || e >= 2 && this.tokens.tokens[e - 2].identifierRole === q.ObjectKey ? this.tokens.identifierNameAtIndex(e - 2) : this.tokens.matches2AtIndex(e - 2, j._export, j._default) ? this.getDisplayNameFromFilename() : null;
	}
	getDisplayNameFromFilename() {
		let e = (this.options.filePath || "unknown").split("/"), t = e[e.length - 1], n = t.lastIndexOf("."), r = n === -1 ? t : t.slice(0, n);
		return r === "index" && e[e.length - 2] ? e[e.length - 2] : r;
	}
	classNeedsDisplayName() {
		let e = this.tokens.currentIndex();
		if (!this.tokens.matches2(j.parenL, j.braceL)) return !1;
		let t = e + 1, n = this.tokens.tokens[t].contextId;
		if (n == null) throw Error("Expected non-null context ID on object open-brace.");
		for (; e < this.tokens.tokens.length; e++) {
			let t = this.tokens.tokens[e];
			if (t.type === j.braceR && t.contextId === n) {
				e++;
				break;
			}
			if (this.tokens.identifierNameAtIndex(e) === "displayName" && this.tokens.tokens[e].identifierRole === q.ObjectKey && t.contextId === n) return !1;
		}
		if (e === this.tokens.tokens.length) throw Error("Unexpected end of input when processing React class.");
		return this.tokens.matches1AtIndex(e, j.parenR) || this.tokens.matches2AtIndex(e, j.comma, j.parenR);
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
		return this.rootTransformer.processPossibleArrowParamEnd() || this.rootTransformer.processPossibleAsyncArrowWithTypeParams() || this.rootTransformer.processPossibleTypeRange() ? !0 : this.tokens.matches1(j._public) || this.tokens.matches1(j._protected) || this.tokens.matches1(j._private) || this.tokens.matches1(j._abstract) || this.tokens.matches1(j._readonly) || this.tokens.matches1(j._override) || this.tokens.matches1(j.nonNullAssertion) ? (this.tokens.removeInitialToken(), !0) : this.tokens.matches1(j._enum) || this.tokens.matches2(j._const, j._enum) ? (this.processEnum(), !0) : this.tokens.matches2(j._export, j._enum) || this.tokens.matches3(j._export, j._const, j._enum) ? (this.processEnum(!0), !0) : !1;
	}
	processEnum(e = !1) {
		for (this.tokens.removeInitialToken(); this.tokens.matches1(j._const) || this.tokens.matches1(j._enum);) this.tokens.removeToken();
		let t = this.tokens.identifierName();
		this.tokens.removeToken(), e && !this.isImportsTransformEnabled && this.tokens.appendCode("export "), this.tokens.appendCode(`var ${t}; (function (${t})`), this.tokens.copyExpectedToken(j.braceL), this.processEnumBody(t), this.tokens.copyExpectedToken(j.braceR), e && this.isImportsTransformEnabled ? this.tokens.appendCode(`)(${t} || (exports.${t} = ${t} = {}));`) : this.tokens.appendCode(`)(${t} || (${t} = {}));`);
	}
	processEnumBody(e) {
		let t = null;
		for (; !this.tokens.matches1(j.braceR);) {
			let { nameStringCode: n, variableName: r } = this.extractEnumKeyInfo(this.tokens.currentToken());
			this.tokens.removeInitialToken(), this.tokens.matches3(j.eq, j.string, j.comma) || this.tokens.matches3(j.eq, j.string, j.braceR) ? this.processStringLiteralEnumMember(e, n, r) : this.tokens.matches1(j.eq) ? this.processExplicitValueEnumMember(e, n, r) : this.processImplicitValueEnumMember(e, n, r, t), this.tokens.matches1(j.comma) && this.tokens.removeToken(), t = r ?? `${e}[${n}]`;
		}
	}
	extractEnumKeyInfo(e) {
		if (e.type === j.name) {
			let t = this.tokens.identifierNameForToken(e);
			return {
				nameStringCode: `"${t}"`,
				variableName: Kc(t) ? t : null
			};
		} else if (e.type === j.string) {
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
			if (this.tokens.matches1(j.braceL) || this.tokens.matches1(j.dollarBraceL)) e++;
			else if (this.tokens.matches1(j.braceR)) {
				if (e === 0) return;
				e--;
			}
			if (this.tokens.matches1(j.parenL)) t++;
			else if (this.tokens.matches1(j.parenR)) {
				if (t === 0) return;
				t--;
			}
			this.processToken();
		}
	}
	processToken() {
		if (this.tokens.matches1(j._class)) {
			this.processClass();
			return;
		}
		for (let e of this.transformers) if (e.process()) return;
		this.tokens.copyToken();
	}
	processNamedClass() {
		if (!this.tokens.matches2(j._class, j.name)) throw Error("Expected identifier for exported class name.");
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.processClass(), e;
	}
	processClass() {
		let e = xc(this, this.tokens, this.nameManager, this.disableESTransforms), t = (e.headerInfo.isExpression || !e.headerInfo.className) && e.staticInitializerNames.length + e.instanceInitializerNames.length > 0, n = e.headerInfo.className;
		t && (n = this.nameManager.claimFreeName("_class"), this.generatedVariables.push(n), this.tokens.appendCode(` (${n} =`));
		let r = this.tokens.currentToken().contextId;
		if (r == null) throw Error("Expected class to have a context ID.");
		for (this.tokens.copyExpectedToken(j._class); !this.tokens.matchesContextIdAndLabel(j.braceL, r);) this.processToken();
		this.processClassBody(e, n);
		let i = e.staticInitializerNames.map((e) => `${n}.${e}()`);
		t ? this.tokens.appendCode(`, ${i.map((e) => `${e}, `).join("")}${n})`) : e.staticInitializerNames.length > 0 && this.tokens.appendCode(` ${i.map((e) => `${e};`).join(" ")}`);
	}
	processClassBody(e, t) {
		let { headerInfo: n, constructorInsertPos: r, constructorInitializerStatements: i, fields: a, instanceInitializerNames: o, rangesToRemove: s } = e, c = 0, l = 0, u = this.tokens.currentToken().contextId;
		if (u == null) throw Error("Expected non-null context ID on class.");
		this.tokens.copyExpectedToken(j.braceL), this.isReactHotLoaderTransformEnabled && this.tokens.appendCode("__reactstandin__regenerateByEval(key, code) {this[key] = eval(code);}");
		let d = i.length + o.length > 0;
		if (r === null && d) {
			let e = this.makeConstructorInitCode(i, o, t);
			if (n.hasSuperclass) {
				let t = this.nameManager.claimFreeName("args");
				this.tokens.appendCode(`constructor(...${t}) { super(...${t}); ${e}; }`);
			} else this.tokens.appendCode(`constructor() { ${e}; }`);
		}
		for (; !this.tokens.matchesContextIdAndLabel(j.braceR, u);) if (c < a.length && this.tokens.currentIndex() === a[c].start) {
			let e = !1;
			for (this.tokens.matches1(j.bracketL) ? this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this`) : this.tokens.matches1(j.string) || this.tokens.matches1(j.num) ? (this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this[`), e = !0) : this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this.`); this.tokens.currentIndex() < a[c].end;) e && this.tokens.currentIndex() === a[c].equalsIndex && this.tokens.appendCode("]"), this.processToken();
			this.tokens.appendCode("}"), c++;
		} else if (l < s.length && this.tokens.currentIndex() >= s[l].start) {
			for (this.tokens.currentIndex() < s[l].end && this.tokens.removeInitialToken(); this.tokens.currentIndex() < s[l].end;) this.tokens.removeToken();
			l++;
		} else this.tokens.currentIndex() === r ? (this.tokens.copyToken(), d && this.tokens.appendCode(`;${this.makeConstructorInitCode(i, o, t)};`), this.processToken()) : this.processToken();
		this.tokens.copyExpectedToken(j.braceR);
	}
	makeConstructorInitCode(e, t, n) {
		return [...e, ...t.map((e) => `${n}.prototype.${e}.call(this)`)].join(";");
	}
	processPossibleArrowParamEnd() {
		if (this.tokens.matches2(j.parenR, j.colon) && this.tokens.tokenAtRelativeIndex(1).isType) {
			let e = this.tokens.currentIndex() + 1;
			for (; this.tokens.tokens[e].isType;) e++;
			if (this.tokens.matches1AtIndex(e, j.arrow)) {
				for (this.tokens.removeInitialToken(); this.tokens.currentIndex() < e;) this.tokens.removeToken();
				return this.tokens.replaceTokenTrimmingLeftWhitespace(") =>"), !0;
			}
		}
		return !1;
	}
	processPossibleAsyncArrowWithTypeParams() {
		if (!this.tokens.matchesContextual(A._async) && !this.tokens.matches1(j._async)) return !1;
		let e = this.tokens.tokenAtRelativeIndex(1);
		if (e.type !== j.lessThan || !e.isType) return !1;
		let t = this.tokens.currentIndex() + 1;
		for (; this.tokens.tokens[t].isType;) t++;
		if (this.tokens.matches1AtIndex(t, j.parenL)) {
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
	for (let n = 0; n < e.tokens.length; n++) e.matches1AtIndex(n, j._import) && !e.matches3AtIndex(n, j._import, j.name, j.eq) && Xc(e, n, t);
	return t;
}
function Xc(e, t, n) {
	t++, !e.matches1AtIndex(t, j.parenL) && (e.matches1AtIndex(t, j.name) && (n.add(e.identifierNameAtIndex(t)), t++, e.matches1AtIndex(t, j.comma) && t++), e.matches1AtIndex(t, j.star) && (t += 2, n.add(e.identifierNameAtIndex(t)), t++), e.matches1AtIndex(t, j.braceL) && (t++, Zc(e, t, n)));
}
function Zc(e, t, n) {
	for (;;) {
		if (e.matches1AtIndex(t, j.braceR)) return;
		let r = mt(e, t);
		if (t = r.endIndex, r.isType || n.add(r.rightName), e.matches2AtIndex(t, j.comma, j.braceR) || e.matches1AtIndex(t, j.braceR)) return;
		if (e.matches1AtIndex(t, j.comma)) t++;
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
//#region src/tier1/superbuffer.ts
var dl = 1200, fl = {
	fill: [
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
		"finding-evidence",
		"constants",
		"contract",
		"frozen",
		"lessons",
		"concept"
	]
}, pl = 24;
function ml(e) {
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
	return [...t].filter((e) => e.length > 0).sort((e, t) => e.localeCompare(t)).slice(0, pl);
}
function hl(e, t) {
	let n = (e) => new Set(e.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean)), r = n(e), i = n(t);
	if (!r.size || !i.size) return 0;
	let a = 0;
	for (let e of r) i.has(e) && a++;
	return a / (r.size + i.size - a);
}
function gl(e, t, n) {
	if (!e) return n ? hl(n, t.family) * .3 : 0;
	let r = e.params.length === t.paramCount ? 1 : 1 - Math.min(1, Math.abs(e.params.length - t.paramCount) / 3), i = 0, a = Math.min(e.params.length, t.paramTypes.length);
	if (a > 0) {
		let n = 0;
		for (let r = 0; r < a; r++) {
			let i = e.params[r].toLowerCase().replace(/\s+/g, ""), a = t.paramTypes[r].toLowerCase().replace(/\s+/g, "");
			(i === a || i.includes(a) || a.includes(i)) && n++;
		}
		i = n / Math.max(e.params.length, t.paramTypes.length);
	} else e.params.length === 0 && t.paramCount === 0 && (i = 1);
	let o = e.returnType.toLowerCase().replace(/\s+/g, ""), s = t.returnType.toLowerCase().replace(/\s+/g, ""), c = o === s || o.includes(s) || s.includes(o) ? 1 : 0, l = Math.max(hl(e.name, t.family), hl(e.name, t.id), n ? hl(n, t.family) : 0);
	return .35 * r + .3 * i + .15 * c + .2 * l;
}
function _l(e) {
	return Math.ceil(e.length / 4);
}
function vl(e) {
	let t = e.trimEnd();
	return {
		chars: t.length,
		text: t,
		approxTokens: _l(t)
	};
}
function yl(e, t) {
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
function bl(e) {
	let t = e.trim();
	return t = t.replace(/```[\s\S]*?```/g, "[code omitted — concept is prose context only]"), t = t.replace(/^export\s+.+$/gm, "[export omitted]"), t.slice(0, 1600);
}
function xl(e, t) {
	return `concept draw: ${e} (${t} chars, context only)`;
}
function Sl(e) {
	let t = e.stage ?? "fill", n = fl[t], r = yl(e.feature, e.spec), i = (e.parts?.cases ?? []).map((e) => ({
		name: e.name,
		body: e.body.slice(0, 240)
	})), a = [], o = [];
	for (let t of e.stubs) {
		o.push(`--- ${t.path} ---\n${t.content.slice(0, 400)}`);
		for (let e of t.content.matchAll(/export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*:\s*([^{;]+)/g)) a.push(`${e[1]}(${e[2]}): ${e[3].trim()}`);
		for (let e of t.content.matchAll(/export\s+class\s+([A-Za-z_$][\w$]*)/g)) a.push(`class ${e[1]}`);
		for (let e of t.content.matchAll(/export\s+interface\s+([A-Za-z_$][\w$]*)/g)) a.push(`interface ${e[1]}`);
		for (let e of t.content.matchAll(/export\s+type\s+([A-Za-z_$][\w$]*)\s*=\s*([^;]+);/g)) a.push(`type ${e[1]} = ${e[2].trim()}`);
		for (let e of t.content.matchAll(/export\s+const\s+([A-Za-z_$][\w$]*)\s*:\s*([^=]+)=/g)) a.push(`${e[1]}: ${e[2].trim()}`);
	}
	let s = e.signature?.name ?? e.feature.exports[0]?.symbol ?? e.target, c = sl.map((t) => ({
		id: t.id,
		family: t.family,
		body: t.body.replace(/SYM/g, s).slice(0, 200),
		score: gl(e.signature, t, s)
	})).filter((e) => e.score > .15).sort((e, t) => t.score - e.score).slice(0, 6), l = e.target.split("|")[0] ?? e.target, u = e.lessons.filter((t) => {
		let n = t.classKey.split("|")[0] ?? "";
		return n === l || t.classKey.startsWith(l) || l.startsWith(n) || hl(t.classKey, e.target) > .2;
	}).slice(0, 8), d = [];
	for (let [t, n] of e.siblingParts) if (t !== e.feature.id) for (let r of n.cases) {
		let n = Math.max(hl(r.name, e.target), hl(r.clade?.family ?? "", e.target), r.clade?.branch === "freeform" ? .1 : .05);
		n < .12 || d.push({
			featureId: t,
			name: r.name,
			body: r.body.slice(0, 200),
			score: n
		});
	}
	d.sort((e, t) => t.score - e.score);
	let f = d.slice(0, 6), p = (e.siblingImpls ?? []).filter((t) => !e.feature.files.includes(t.path)).map((t) => ({
		path: t.path,
		body: t.content.slice(0, 280),
		score: Math.max(hl(t.path, e.target), hl(t.path, s), hl(t.content.slice(0, 120), s))
	})).filter((t) => t.score > .05 || (e.siblingImpls?.length ?? 0) <= 4).sort((e, t) => t.score - e.score).slice(0, 4), m = [
		"Page contract — stubs + signatures:",
		a.length ? a.slice(0, 12).map((e) => `- ${e}`).join("\n") : "(no signatures extracted)",
		o.slice(0, 4).join("\n")
	].join("\n"), h = ["Page frozen — own cases:", ...i.map((e) => `"${e.name}":\n${e.body}`)].join("\n"), g = [
		"Page corpus — templates + lessons:",
		...c.map((e) => `Clade template ${e.id} (${e.family}, score=${e.score.toFixed(2)}):\n${e.body}`),
		...u.map((e) => `Lesson [${e.classKey}]: ${e.idiom} → ${e.resolution}`)
	].join("\n"), _ = ["Page lessons:", ...u.map((e) => `Lesson [${e.classKey}]: ${e.idiom} → ${e.resolution}`)].join("\n"), v = [
		"Page siblings:",
		...f.map((e) => `Sibling ${e.featureId} "${e.name}":\n${e.body}`),
		...p.map((e) => `Sibling impl ${e.path}:\n${e.body}`)
	].join("\n"), y = (e.conceptText ?? "").trim(), b = y ? `Page concept — ideation (CONTEXT ONLY, never extract code):\n${bl(y)}` : "", x = (e.findingEvidence ?? "").trim() ? `Page finding-evidence:\n${(e.findingEvidence ?? "").trim().slice(0, 600)}` : "", S = ml(r), C = S.length ? ["Page constants — spec literals (intent oracle):", ...S.map((e) => `- ${e}`)].join("\n") : "", w = {
		spec: `Page spec — encoded feature text:\n${r}`,
		contract: m,
		constants: C,
		frozen: h,
		corpus: g,
		siblings: v,
		concept: b,
		"finding-evidence": x,
		lessons: _
	}, T = [
		"Superbuffer — verified correctness algorithms for similar structures.",
		`Stage: ${t}. Enumerate / apply the analogous strategy to THIS node.`,
		""
	].join("\n"), E = _l(T), ee = [T.trimEnd()], D = {}, te = [], O = [], ne = [], k = [], A = [], j = 0, re = (e) => {
		let t = _l(e);
		if (E + t > 1200) {
			let t = Math.max(0, (dl - E) * 4 - 8);
			if (t < 40) return !1;
			let n = e.slice(0, t) + "\n…";
			return ee.push(n), E += _l(n), !0;
		}
		return ee.push(e), E += t, !0;
	};
	for (let e of n) {
		let t = w[e];
		!t || !t.trim() || re(t) && (D[e] = vl(t.slice(0, Math.min(t.length, dl * 4))), e === "contract" && (j = Math.min(a.length, 12)), e === "frozen" && ne.push(...i), e === "corpus" && (te.push(...c), O.push(...u)), e === "lessons" && O.push(...u), e === "siblings" && (k.push(...f), A.push(...p.map((e) => ({
			path: e.path,
			body: e.body
		})))));
	}
	let M = ee.join("\n"), ie = [...new Set(te.map((e) => e.family))], ae = [...new Set(O.map((e) => (e.classKey.split("|")[0] ?? e.classKey).slice(0, 48)))], N = Object.entries(D).map(([e, t]) => `${e}:${t.chars}`).join(", "), oe = te.length ? `${te.length} templates [${ie.join(", ")}]` : `${te.length} templates`, P = O.length ? `${O.length} lessons [${ae.join(", ")}]` : `${O.length} lessons`, F = A.length ? `, ${A.length} impls` : "", I = `superbuffer: assembled (${j} stubs, ${ne.length} frozen, ${oe}, ${P}, ${k.length} siblings${F}; pages [${N || "none"}]) stage=${t} for "${e.target}"`;
	return {
		templates: te,
		lessons: O,
		siblingCases: k,
		siblingImpls: A,
		frozenCases: ne,
		stubSignatures: a,
		packedStubCount: j,
		approxTokens: E,
		promptBlock: M,
		logLine: I,
		pages: D,
		stage: t,
		specText: r
	};
}
function Cl(e) {
	return e.promptBlock;
}
function wl(e) {
	return e.cladeFamily && e.cladeFamily !== "freeform" ? `family:${e.cladeFamily}` : e.classKey ? `class:${e.classKey.split("|").slice(0, 2).join("|")}` : e.caseName ? `case:${e.caseName.toLowerCase().replace(/\s+/g, "-")}` : "freeform:unknown";
}
function Tl(e) {
	return e >= 3;
}
function El(e) {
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
function Dl(e) {
	return e.source === "in-run-win" ? `clade-candidate: "${e.family}" (won ${e.wins} times this run)` : `clade-candidate: "${e.family}" (failed ${e.wins} consecutive runs)`;
}
var Ol = [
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
function kl(e) {
	if (!e) return null;
	for (let { family: t, re: n } of Ol) if (n.test(e)) return t;
	return null;
}
//#endregion
//#region src/tier1/clades.ts
var Al = {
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
}, jl = "model-schema", Ml = "uses-dep", Nl = "method-anchor", Pl = "response-shape", Fl = "format-string", Il = "pagination", Ll = /^[A-Z][A-Za-z0-9_]*Model$/, Rl = /^(register|create|check|update|delete|get|set|find|list|add|remove|validate|authenticate|authorize)[A-Z][A-Za-z0-9_]*$/;
function zl(e) {
	return Ll.test(e);
}
function Bl(e) {
	return Rl.test(e);
}
function Vl(e, t) {
	let n = e || "fn", r = (t ?? "").toLowerCase();
	return /string|slug|id|token/.test(r) ? `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();\nexpect(typeof __got).toBe('string');` : /number|count|limit/.test(r) ? `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();\nexpect(typeof __got).toBe('number');` : /bool|ok|valid/.test(r) ? `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();\nexpect(typeof __got).toBe('boolean');` : /object|record|article|user|session/.test(r) ? `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();\nexpect(typeof __got).toBe('object');` : `const __got = ${n}({} as never);\nexpect(__got).toBeDefined();`;
}
function Hl(e) {
	return e.cladeFamily ? e.cladeFamily : zl(e.name) || e.symbol != null && zl(e.symbol) ? jl : e.kind === "integration" || e.source === "dep" || /^uses\s+/i.test(e.name) ? Ml : Bl(e.name) || e.symbol != null && Bl(e.symbol) ? Nl : (kl(e.name) ?? (e.symbol == null ? null : kl(e.symbol))) || null;
}
function Ul(e, t) {
	return {
		branch: e.branch,
		family: e.family,
		bindings: { symbol: t }
	};
}
function Wl(e, t) {
	let n = e.body, r = `${e.name} ${e.kind}`.toLowerCase(), i = t ? { symbol: t } : {};
	return zl(e.name) || e.clade?.family === "model-schema" ? {
		branch: "state",
		family: jl,
		bindings: i
	} : e.kind === "integration" || /^uses\s+/i.test(e.name) || e.clade?.family === "uses-dep" ? {
		branch: "contract",
		family: Ml,
		bindings: i
	} : Bl(e.name) || e.clade?.family === "method-anchor" ? {
		branch: "contract",
		family: Nl,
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
	} : Al[e.clade?.family ?? ""] ? e.clade : {
		branch: "freeform",
		family: "freeform",
		bindings: i
	};
}
function Gl(e) {
	let t = e.clade ?? Wl(e), n = t.bindings.symbol || "fn";
	switch (t.family) {
		case "rejects-empty": return `expect(() => ${n}('')).toThrow();`;
		case "roundtrip": return `expect(${n}(${n}('abc'))).toBe(${n}('abc'));`;
		case "determinism": return `expect(${n}(1, 2)).toBe(${n}(1, 2));`;
		case "throws-on-invalid": return `expect(() => ${n}(null as unknown as string)).toThrow();`;
		case "empty-input": return `expect(() => ${n}('')).toThrow();`;
		case jl: return `expect(() => new ${n}({})).not.toThrow();\nexpect(new ${n}({})).toBeInstanceOf(${n});`;
		case Ml: return `expect(${n}).toBeDefined();\nexpect(typeof ${n}).toBe('function');`;
		case Nl: return Vl(n);
		default: return null;
	}
}
function Kl(e) {
	let t = 0, n = 0;
	for (let r of e) (r.clade ?? Wl(r)).branch === "freeform" ? n++ : t++;
	return {
		schemad: t,
		freeform: n
	};
}
var ql = "model-schema:*Model", Jl = /case "([^"]+)"\s+(?:dropped|unfilled)/;
function Yl(e) {
	if (!e?.length) return [];
	let t = [];
	for (let n of e) {
		let e = Jl.exec(n);
		e && t.push(e[1]);
	}
	return t;
}
function Xl(e) {
	return zl(e) ? ql : /^uses\s+/i.test(e) ? Ml : Bl(e) ? Nl : e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "freeform";
}
function Zl(e, t) {
	return !e || !t ? !1 : e === t || hl(e, t) >= .5;
}
function Ql(e) {
	let t = /* @__PURE__ */ new Map(), n = [];
	for (let r of e) if (r.projectId) {
		let e = t.get(r.projectId) ?? [];
		e.push(r), t.set(r.projectId, e);
	} else n.push(r);
	let r = [];
	for (let e of n) {
		let t = r.find((t) => Zl(t[0].prompt, e.prompt));
		t ? t.push(e) : r.push([e]);
	}
	let i = [...t.values(), ...r];
	for (let e of i) e.sort((e, t) => (e.ts || "").localeCompare(t.ts || ""));
	return i;
}
function $l(e, t = {}) {
	let n = t.minConsecutive ?? 3, r = [];
	for (let t of Ql(e)) {
		if (t.length < n) continue;
		let e = t.map((e) => {
			let t = Yl(e.problems), n = /* @__PURE__ */ new Map();
			for (let e of t) n.has(Xl(e)) || n.set(Xl(e), e);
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
			let c = a === ql;
			r.push(El({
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
var eu = [
	"determinism",
	"rejects-empty",
	"roundtrip",
	"model-schema",
	"uses-dep"
];
function tu(e) {
	let t = e.toLowerCase();
	if (/round.?trip/.test(t)) return "roundtrip";
	if (/rejects?-?empty|empty\s*input|\bempty\b/.test(t) && !/boundary/.test(t)) return "rejects-empty";
	if (/determin|idempot|same\s*input|repeatable/.test(t)) return "determinism";
	if (zl(e.trim())) return "model-schema";
}
function nu(e, t) {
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
function ru(e) {
	let t = /* @__PURE__ */ new Set(), n = /export\s+(?:async\s+)?(?:function|class|const|let|interface|type)\s+([A-Za-z_$][\w$]*)/g;
	for (let r of e.stubs) for (let e of r.content.matchAll(n)) t.add(e[1]);
	for (let n of e.exports) t.add(n.symbol);
	return [...t];
}
function iu(e, t) {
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
function au(e, t) {
	let n = [];
	for (let e of t.exports) {
		let r = zl(e.symbol) ? jl : void 0;
		n.push({
			name: e.symbol,
			kind: "behavior",
			license: e.symbol,
			source: "export",
			symbol: e.symbol,
			signature: nu(t, e.symbol),
			cladeFamily: r
		});
	}
	let r = t.exports[0], i = r ? nu(t, r.symbol) : null;
	for (let e of t.edgeCases) {
		let t = e.trim();
		if (!t) continue;
		let a = tu(t) ?? Hl({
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
			cladeFamily: Ml
		});
	}
	return {
		imports: iu(e, t),
		cases: n
	};
}
function ou(e, t) {
	let n = ru(t);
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
		signature: nu(t, i),
		cladeFamily: zl(i) ? jl : void 0
	};
	return {
		plan: {
			imports: e.imports,
			cases: [a, ...e.cases]
		},
		injected: a
	};
}
function su(e, t) {
	let n = /* @__PURE__ */ new Set(/* @__PURE__ */ "expect.describe.it.test.beforeEach.afterEach.async.await.return.throw.new.typeof.instanceof.if.else.for.while.const.let.var.function.true.false.null.undefined.String.Number.Boolean.Array.Object.Error.Math.JSON.Promise.Date.toBe.toEqual.toThrow.toMatch.toContain.toBeTruthy.toBeFalsy.toBeNull.toBeUndefined.toBeDefined.toBeCloseTo.toHaveLength.toBeInstanceOf.toStrictEqual.not.resolves.rejects".split(".")), r = [], i = /(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(/g, a, o = /* @__PURE__ */ new Set();
	for (; a = i.exec(e);) {
		let e = a[1];
		n.has(e) || o.has(e) || (o.add(e), t.has(e) || r.push(`undeclared symbol "${e}" — not in wiring contract`));
	}
	return r;
}
function cu(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let t of e.imports) for (let e of t.symbols) n.add(e);
	for (let e of t.exports) n.add(e.symbol);
	for (let e of t.stubs) for (let t of e.content.matchAll(/export\s+(?:async\s+)?(?:function|class|const)\s+([A-Za-z_$][\w$]*)/g)) n.add(t[1]);
	return n;
}
//#endregion
//#region src/core/providerWatch.ts
function lu(e) {
	if (!e.length) return 0;
	let t = [...e].sort((e, t) => e - t), n = Math.floor(t.length / 2);
	return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
function uu(e, t, n) {
	return ((Number(t) || 0) + (Number(e) || 0)) / Math.max(.001, (Number(n) || 0) / 1e3);
}
function du(e) {
	let t = Math.max(0, Math.round(e / 1e3));
	if (t < 60) return `${t}s`;
	let n = Math.floor(t / 60), r = t % 60;
	return r ? `${n}m ${r}s` : `${n}m`;
}
function fu() {
	return {
		samples: [],
		baseline: null,
		degraded: !1
	};
}
function pu(e, t) {
	if (!Number.isFinite(t) || t < 0) return null;
	if (e.samples.push(t), e.samples.length > 32 && e.samples.shift(), e.baseline == null) return e.samples.length < 5 ? null : (e.baseline = lu(e.samples.slice(0, 5)), e.baseline <= 0 && (e.baseline = t || 1), null);
	let n = e.samples.slice(-3);
	if (n.length < 3) return null;
	let r = lu(n), i = e.baseline;
	return !e.degraded && r < i * .25 ? (e.degraded = !0, `provider degraded: ${Math.round(r)} tok/s vs ${Math.round(i)} baseline — check host (GPU fallback?)`) : e.degraded && r >= i * .6 ? (e.degraded = !1, `provider recovered: ${Math.round(r)} tok/s (baseline ${Math.round(i)})`) : null;
}
function mu(e) {
	return {
		estimate: e?.estimate && e.estimate > 0 ? e.estimate : 0,
		multiplier: e?.multiplier && e.multiplier > 0 ? e.multiplier : 3,
		forcedEstimate: e?.estimate && e.estimate > 0 ? e.estimate : null,
		paused: !1,
		calls: 0,
		tokens: 0
	};
}
function hu(e, t, n = 40) {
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
function gu(e, t) {
	let n = du(t);
	return e === "busy" ? `still generating (probed host: busy, ${n})` : e === "unreachable" ? `provider unreachable (${n}) — waiting` : `provider desync: host idle with call in-flight (${n}) — reissuing`;
}
function _u(e, t) {
	return `provider connection lost — retry ${e}/${t}`;
}
function vu(e) {
	return `provider recovered after ${du(e)}`;
}
var yu = 45e3, bu = 9e4;
function xu(e) {
	return e === "encode" ? bu : yu;
}
function Su(e, t) {
	let n = xu(e);
	return t == null || !Number.isFinite(t) || t <= 0 ? n : Math.max(n, 3 * t);
}
function Cu(e, t, n, r) {
	let i = Math.max(1, Math.round(Math.max(0, n) / 1e3));
	return `hang: ${e}:${(t || e).replace(/\s+/g, " ").trim().slice(0, 64)} stalled ${i}s (resolved: ${r})`;
}
//#endregion
//#region src/tier1/reportEvidence.ts
var wu = [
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
function Tu(e) {
	return `seam-dump: ${e.leftPath} ⨝ ${e.rightPath} · «${e.snippet}»`;
}
function Eu(e, t) {
	let n = [...e, t].map((e) => `${e.path}\0${e.content}`).join("\n"), r = 2166136261;
	for (let e = 0; e < n.length; e++) r ^= n.charCodeAt(e), r = Math.imul(r, 16777619);
	return (r >>> 0).toString(16).padStart(8, "0");
}
function Du(e) {
	let t = (e.split("\n")[0] ?? "").trim();
	return !(/^crash while loading /.test(t) || /^crash while executing /.test(t) || /\bat\s+.+:\d+/.test(e) && /Invalid regular expression|is not defined|TypeError|ReferenceError/i.test(e));
}
function Ou(e) {
	let t = e.crashMessage.replace(/\s+/g, " ").trim().slice(0, 240), n = [e.miss, `crash: ${t}`];
	return e.suppressSeams || !Du(e.crashMessage) ? n : e.seamRefHash ? (n.push(`seam-dump: (see program ${e.seamRefHash})`), n) : (e.programHash && n.push(`seam-dump-program: ${e.programHash}`), n.push(...e.seams.map(Tu)), n);
}
function ku(e, t) {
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
function Au(e, t) {
	let { firstLine: n, snippet: r } = ku(e, t);
	return `dropped — unparseable: ${n} at "${r}"`;
}
function ju(e) {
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
async function Mu(e) {
	let t = globalThis.crypto?.subtle;
	if (!t) throw Error("crypto.subtle required for SET 34c spec hash");
	let n = await t.digest("SHA-256", new TextEncoder().encode(e));
	return [...new Uint8Array(n)].map((e) => e.toString(16).padStart(2, "0")).join("").slice(0, 8);
}
function Nu(e, t) {
	return `spec: ${e} of encode output — ${t ? `matches run ${t}` : "NEW carve"}`;
}
function Pu(e, t) {
	return t?.length ? t.find((t) => t.hash === e)?.runId ?? null : null;
}
function Fu(e, t) {
	let n = (e, t) => t === 0 ? 0 : Math.round(100 * e / t), r = e, i = t;
	return `buffer had templates: ${r.cases} cases, ${r.filled} filled (${n(r.filled, r.cases)}%) · no templates: ${i.cases} cases, ${i.filled} filled (${n(i.filled, i.cases)}%)`;
}
function Iu(e) {
	return `planner bypass: ${e} matching templates unused`;
}
function Lu(e, t) {
	return e.length === t.length && e.every((e, n) => {
		let r = e.replace(/\s+/g, ""), i = t[n].replace(/\s+/g, "");
		return r === i || r.startsWith(i) || i.startsWith(r);
	});
}
function Ru(e) {
	let t = e.cladeFamily ?? Hl(e);
	if (t === "model-schema" || t === "uses-dep") return sl.find((e) => e.family === t) ?? null;
	let n = e.cladeFamily ?? tu(e.license);
	if (n && n !== "model-schema" && n !== "uses-dep") {
		let t = sl.filter((e) => e.family === n);
		if (e.signature) {
			let n = e.signature;
			for (let e of t) if (n.params.length === e.paramCount && Lu(n.params.map((e) => e.type), e.paramTypes)) return e;
		}
		return t[0] ?? null;
	}
	if ((e.cladeFamily === "determinism" || /determin/i.test(e.license) || /determin/i.test(e.name)) && e.signature) {
		let t = e.signature;
		for (let e of sl) {
			if (e.family !== "determinism" || t.params.length !== e.paramCount || !Lu(t.params.map((e) => e.type), e.paramTypes)) continue;
			let n = t.returnType.replace(/\s+/g, ""), r = e.returnType.replace(/\s+/g, "");
			if (!(!n.startsWith(r) && !r.startsWith(n))) return e;
		}
	}
	if (e.kind === "edge" || e.source === "edge") {
		for (let t of sl) if (eu.includes(t.family) && !(t.license === "export" || t.license === "model-schema" || t.license === "uses-dep") && e.license.toLowerCase().includes(t.license.toLowerCase()) && e.signature) {
			let n = e.signature;
			if (n.params.length === t.paramCount && Lu(n.params.map((e) => e.type), t.paramTypes)) return t;
		}
	}
	return null;
}
function zu(e, t = []) {
	if (!e.length) return 0;
	let n = /* @__PURE__ */ new Set();
	for (let t of e) {
		let e = Ru(t);
		e && n.add(e.id);
	}
	return n.size;
}
function Bu(e) {
	return `deferred (permanent until ${e} tier exists)`;
}
function Vu(e) {
	return e <= 0 ? "continue-project: no prior dropped cases to replan first" : `continue-project: replan ${e} previously-dropped case${e === 1 ? "" : "s"} FIRST (coverage backfill) before new features`;
}
function Hu(e, t) {
	return `parse-poison incidents: ${e} (prior run: ${t})`;
}
function Uu(e) {
	let t = (e, t) => t === 0 ? 0 : Math.round(100 * e / t), n = [`substrate hit-rate: ${e.fixes}/${e.attempts} fixes (${t(e.fixes, e.attempts)}%) · refusals ${e.refusals} · no-handler ${e.noHandler}`];
	if (e.byStage) for (let r of Object.keys(e.byStage).sort()) {
		let i = e.byStage[r];
		n.push(`  ${r}: ${i.fixes}/${i.attempts} fixes (${t(i.fixes, i.attempts)}%)`);
	}
	return n.join("\n");
}
function Wu(e) {
	let t = e.filter((e) => e.count >= 3).slice().sort((e, t) => t.count - e.count || e.classKey.localeCompare(t.classKey)), n = ["classKey coverage: (≥3 sightings → mechanical | mechanical-candidate | semantic-impossibility; else UNCOVERED)"];
	for (let e of t) {
		let t = e.stratum ?? "uncovered", r = t === "uncovered" ? "UNCOVERED" : t, i = e.note?.trim() ? ` — ${e.note.trim()}` : "";
		n.push(`  ${e.classKey}: ${e.count} · ${r}${i}`);
	}
	return n;
}
function Gu(e = wu) {
	let t = [...e].sort((e, t) => t.resolutionRate - e.resolutionRate), n = ["solution-strata (router order by observed resolution rate):"];
	for (let e of t) {
		let t = Math.round(e.findingsShare * 100), r = Math.round(e.resolutionRate * 100);
		n.push(`  ${e.classKey}: prefer ${e.strategy} (${t}% findings @ ${r}% resolved)`);
	}
	return n;
}
async function Ku() {
	try {
		let e = await Promise.resolve().then(() => Sf), t = e.SOLUTION_STRATA ?? e.SEED_SOLUTION_STRATA ?? e.default;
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
	return wu;
}
//#endregion
//#region src/tier1/testExec.ts
var qu = String.raw`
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
`, Ju = String.raw`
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
function Yu(e, t) {
	try {
		return Qc(t, { transforms: ["typescript", "imports"] }).code;
	} catch (t) {
		return `throw new Error(${JSON.stringify(`transpile ${e}: ${t instanceof Error ? t.message : String(t)}`)});`;
	}
}
function Xu(e, t) {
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
function Zu(e) {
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
function Qu(e, t) {
	for (let n of e) if (t >= n.startLine && t <= n.endLine) return {
		path: n.path,
		localLine: t - n.startLine + 1
	};
	return null;
}
function $u(e, t) {
	let n = [
		"\"use strict\";",
		qu,
		Ju,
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
		r.push(Xu(n, Yu(e, t)));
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
function ed(e, t) {
	return $u(e, t).program;
}
function td(e, t, n) {
	let r = e instanceof Error ? e.message : String(e), i = e instanceof Error && e.stack ? e.stack.split("\n").slice(1).map((e) => e.trim()).filter(Boolean).slice(0, 3) : [], a = [e instanceof Error ? e.stack ?? "" : "", ...i].join("\n"), o = t?.module || "(unknown)", s = t?.caseName ?? null;
	if ((!s || o === "(unknown)") && n?.length) {
		let e = Zu(a), t = e == null ? null : Qu(n, e);
		if (t) {
			let e = `crash while loading ${t.path}:${t.localLine}`;
			return i.length ? `${e}\n  ${i.join("\n  ")}\n${r}` : `${e}\n${r}`;
		}
	}
	let c = `crash while executing ${o} # ${s ? `"${s}"` : "\"(load)\""}`;
	return i.length ? `${c}\n  ${i.join("\n  ")}\n${r}` : `${c}\n${r}`;
}
function nd(e) {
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
function rd(e, t) {
	try {
		return Qc(t, { transforms: ["typescript", "imports"] }), !1;
	} catch {
		return !0;
	}
}
function id(e) {
	return e.filter((e) => !/\.test\.(ts|js)$/.test(e.path) && rd(e.path, e.content));
}
function ad(e, t, n = "full") {
	let r = bd(e.content);
	if (r) return r;
	let i = Sd(e.content);
	if (i) return n === "build" ? null : `transpile failed: ${i.split("\n")[0].slice(0, 120)}`;
	if (n === "full") {
		let n = Td(t, e.path);
		if (n) return `module probe: ${n.split("\n")[0].slice(0, 120)}`;
	}
	return null;
}
function od(e, t, n = "full") {
	let r = [], i = [], a = new Set(e.map((e) => e.path));
	for (let o of e) {
		let e = ad(o, [
			...t.filter((e) => e.path !== o.path && !a.has(e.path)),
			...r,
			o
		], n);
		e ? i.push({
			path: o.path,
			reason: e
		}) : r.push(o);
	}
	return {
		ok: r,
		rejected: i
	};
}
function sd(e) {
	let t = e.map((e) => Xu(e.path.replace(/\.(ts|js)$/, ""), Yu(e.path, e.content)));
	return [
		"\"use strict\";",
		qu,
		Ju,
		String.raw`
const __registry = new Map();
function __register(key, factory) { __registry.set(key, factory); }
`,
		t.join("\n")
	].join("\n");
}
var cd = "GATE_UNAVAILABLE";
function ld(e) {
	if (e instanceof EvalError) return !0;
	let t = e instanceof Error ? e.message : String(e);
	return /unsafe-eval/i.test(t);
}
function ud(e) {
	return ld(e) ? cd : e instanceof Error ? e.message : String(e);
}
function dd(e, t) {
	if (t) return $u(e, t).program;
	let n = e.find((e) => /\.test\.(ts|js)$/.test(e.path));
	return n ? $u(e.filter((e) => e.path !== n.path), n).program : sd(e);
}
var fd = null;
function pd(e) {
	fd = e;
}
function md(e, t) {
	try {
		let n = dd(e, t);
		return Function(n), null;
	} catch (e) {
		return ud(e);
	}
}
async function hd(e, t) {
	let n = dd(e, t);
	if (fd) try {
		return await fd(n);
	} catch (e) {
		return ud(e);
	}
	try {
		return Function(n), null;
	} catch (e) {
		return ud(e);
	}
}
function gd(e, t) {
	return e == null ? { ok: !0 } : e === "GATE_UNAVAILABLE" ? {
		ok: !0,
		gateUnavailable: !0
	} : {
		ok: !1,
		message: e,
		event: `program-parse regression: ${t} rejected (crash: ${e})`
	};
}
async function _d(e, t) {
	return gd(await hd(e), t);
}
async function vd(e, t) {
	return _d(t, e.path);
}
function yd(e, t) {
	return `program-parse|${e}|${(t.split("\n")[0] ?? t).slice(0, 80)}`;
}
function bd(e) {
	if (/\beval\s*\(/.test(e)) return "dynamic-eval: eval( is forbidden in frozen tests/impls";
	if (/\bnew\s+Function\s*\(/.test(e)) return "dynamic-eval: new Function( is forbidden in frozen tests/impls";
	let t = /\bnew\s+RegExp\s*\(\s*([^)\n]+)/g, n;
	for (; (n = t.exec(e)) !== null;) {
		let e = (n[1] ?? "").trim();
		if (e && !/^(['"`]|\/)/.test(e)) return "dynamic-eval: new RegExp( with non-literal argument is forbidden";
	}
	return null;
}
function xd(e) {
	if (!/\bjest\s*\./.test(e) && !/\bjest\b/.test(e)) return null;
	let t = e.replace(/\bjest\s*\./g, "vi.").replace(/(\{[^}]*)\bjest\b(\s*,)/g, "$1vi$2").replace(/(,\s*)\bjest\b(\s*\})/g, "$1vi$2").replace(/import\s*\{\s*jest\s*\}\s*from\s*['"]vitest['"]/, "import { vi } from 'vitest'").replace(/import\s*\{\s*([^}]*)\bjest\b([^}]*)\}\s*from\s*['"]vitest['"]/, (e, t, n) => `import { ${`${t}vi${n}`.replace(/,\s*,/g, ",").replace(/^\s*,|,\s*$/g, "")} } from 'vitest'`);
	return t === e ? null : t;
}
function Sd(e) {
	try {
		return Qc(e, { transforms: ["typescript", "imports"] }), null;
	} catch (e) {
		return e instanceof Error ? e.message : String(e);
	}
}
function Cd(e) {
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
function wd() {
	return async (e, t) => {
		let { program: n, spans: r } = $u(e, t), i = globalThis;
		delete i.__RHA_RUN__, delete i.__RHA_LINE_TABLE__, delete i.__RHA_LAST__;
		try {
			Function(n)();
		} catch (e) {
			return ld(e) ? {
				total: 0,
				failures: [],
				crashed: cd
			} : {
				total: 0,
				failures: [],
				crashed: td(e, null, r)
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
function Td(e, t) {
	let n = t.replace(/\.(ts|js)$/, ""), r = [], i = (e, t) => {
		let n = e.replace(/\.(ts|js)$/, "");
		r.push(Xu(n, Yu(e, t)));
	};
	for (let t of e) i(t.path, t.content);
	let a = [
		"\"use strict\";",
		qu,
		Ju,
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
	].join("\n"), o = globalThis;
	delete o.__RHA_PROBE__;
	try {
		Function(a)();
		let e = o.__RHA_PROBE__;
		return e ? e() : "probe did not define __RHA_PROBE__";
	} catch (e) {
		return ud(e);
	} finally {
		delete o.__RHA_PROBE__;
	}
}
function Ed(e) {
	let t = e.split("\n")[0] ?? "";
	return /^crash while (?:executing|loading) /.test(t) && e.split("\n").filter((e) => !/^crash while (?:executing|loading) /.test(e) && !/^\s*at\s/.test(e)).join("\n").trim() || e;
}
function Dd(e, t) {
	let n = Ed(e), r = Ed(t);
	if (/Invalid regular expression/i.test(n) && /Invalid regular expression/i.test(r)) return !0;
	let i = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(n), a = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(r);
	return i && a ? i[1] === a[1] : n.split("\n")[0].slice(0, 60) === r.split("\n")[0].slice(0, 60);
}
function Od(e) {
	for (let t of e) {
		if (/\.test\.(ts|js)$/.test(t.path)) continue;
		let n = Td(e, t.path);
		if (n) return n;
	}
	return null;
}
function kd(e, t) {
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
function Ad(e, t, n) {
	let r = [...e, t], i = /* @__PURE__ */ new Set(), a = id(e);
	if (a.length === 1) return { file: a[0].path };
	let o = nd(n);
	if (o?.localLine != null && o.module) {
		let e = o.module.endsWith(".ts") || o.module.endsWith(".js") ? o.module : `${o.module}.ts`, t = r.find((t) => t.path === e || t.path.replace(/\.(ts|js)$/, "") === o.module);
		if (t) return { file: t.path };
	}
	let s = Zu(n);
	if (s != null) {
		let { spans: n } = $u(e, t), i = Qu(n, s);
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
			let e = Td(kd(r, t.path), t.path);
			if (!e || Dd(e, n) || o.caseName) return { file: t.path };
		}
	}
	let c = (e) => {
		i.add(e.path);
		let t = kd(r, e.path), a = Td(t.length ? t : [e], e.path);
		if (a && Dd(a, n)) return !0;
		if (a != null && /^unresolved import /.test(a)) {
			let t = Td(r, e.path);
			if (t && Dd(t, n)) return !0;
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
function jd(e, t, n) {
	return Ad(e, t, n).file;
}
function Md(e, t) {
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
function Nd(e) {
	let t = e.map((e) => `__register(${JSON.stringify(e.key)}, function (require, module, exports) {\n${e.js}\n});`).join("\n");
	return [
		"\"use strict\";",
		qu,
		Ju,
		String.raw`
const __registry = new Map();
const __instances = new Map();
function __register(key, factory) { __registry.set(key, factory); }
`,
		t
	].join("\n");
}
function Pd(e, t, n, r) {
	let i = [...e, t];
	if (i.length < 2) return null;
	let a = i.map((e) => ({
		path: e.path,
		key: e.path.replace(/\.(ts|js)$/, ""),
		js: Yu(e.path, e.content)
	})), o = (e) => {
		try {
			return Function(Nd(e)), null;
		} catch (e) {
			return ud(e);
		}
	}, s = Md(a, o);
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
		}), r = Td(n, t.path);
		if (r && Dd(r, u)) return !1;
		let a = n.map((e) => ({
			path: e.path,
			key: e.path.replace(/\.(ts|js)$/, ""),
			js: Yu(e.path, e.content)
		})), s = o(a);
		return !(s && Dd(s, u));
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
function Fd(e, t, n) {
	let r = n?.radius ?? 120, i = n?.isolated !== !1, a = [...e, t];
	if (a.length < 2) return [];
	let o = a.map((e) => {
		let t = e.path.replace(/\.(ts|js)$/, ""), n = Yu(e.path, e.content);
		return i ? Xu(t, n) : `__register(${JSON.stringify(t)}, function (require, module, exports) {\n${n}\n});`;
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
function Id(e, t) {
	return il(e, (t) => {
		let n = md(t.map((t) => e.find((e) => e.path === t.path)).filter((e) => !!e));
		return n === "GATE_UNAVAILABLE" ? null : n;
	}, t);
}
function Ld(e, t, n) {
	if (!n) return !1;
	let r = [...e, t];
	return r.every((e) => Td(r, e.path) == null);
}
function Rd(e, t, n) {
	if (!Ld(e, t, n)) return null;
	let r = Id([...e, t], n);
	return /^minimal failing set:|^ddmin-failure/.test(r.event) ? r : {
		set: [],
		event: rl("emission contract violated")
	};
}
function zd(e, t, n, r) {
	let i = ol(e, t, n, r);
	return i.length === 0 ? [] : md(e.map((e) => {
		let t = i.find((t) => t.path === e.path);
		return t ? {
			path: e.path,
			content: t.content
		} : e;
	})) == null ? i : i.filter((t) => {
		let n = e.map((e) => e.path === t.path ? {
			path: t.path,
			content: t.content
		} : e), r = md(e), i = md(n);
		return r != null && i == null;
	});
}
//#endregion
//#region src/tier1/bornRed.ts
function Bd(e) {
	return e.features.flatMap((e) => e.stubs);
}
function Vd(e) {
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
function Hd(e) {
	return `born-red check: ${e.red}/${e.total} cases red (${e.vacuous} vacuous → surgery)`;
}
var Ud = "case passes with no implementation — assert observable behavior", Wd = /^[A-Za-z_$][\w$]*$/;
function Gd(e) {
	return e.replace(/\\/g, "/").replace(/^\.\//, "");
}
function Kd(e) {
	let t = Gd(e), n = t.lastIndexOf("/");
	return n >= 0 ? t.slice(n + 1) : t;
}
function qd(e) {
	let t = Gd(e), n = t.lastIndexOf("/");
	return n >= 0 ? t.slice(0, n) : "";
}
function Jd(e, t) {
	qd(e);
	let n = Gd(t).replace(/\.(ts|tsx|js|jsx)$/, ""), r = Kd(n);
	return qd(n), `./${r}`;
}
function Yd(e, t) {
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
function Xd(e, t) {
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
	return Yd(n, r) <= a;
}
function Zd(e) {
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
function Qd(e) {
	let t = e.trim();
	if (!t) return 0;
	let n = Zd(t);
	return !n || n.length === 1 && /^\.\.\./.test(n[0]) ? null : n.length;
}
function $d(e, t) {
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
function ef(e, t, n) {
	!Wd.test(n.symbol) || t.has(n.symbol) || (t.add(n.symbol), e.push(n));
}
function tf(e) {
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
				if (i) ef(t, n, {
					symbol: i[2],
					arity: null,
					kind: "reexport"
				});
				else {
					let r = /^([A-Za-z_$][\w$]*)$/.exec(e);
					r && ef(t, n, {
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
			let r = l[1], i = $d(e, a + l[0].length - 1);
			ef(t, n, {
				symbol: r,
				arity: i ? Qd(i.inner) : null,
				kind: "function"
			}), a = i ? i.end + 1 : a + l[0].length;
			continue;
		}
		let u = /^export\s+const\s+([A-Za-z_$][\w$]*)\s*=\s*/.exec(s);
		if (u) {
			let r = u[1], i = a + u[0].length, o = e.slice(i), s = /^async\s*\(/.exec(o), c = /^\(/.exec(o), l = /^async\s+function\*?\s*(?:[A-Za-z_$][\w$]*)?\s*\(/.exec(o), d = /^function\*?\s*(?:[A-Za-z_$][\w$]*)?\s*\(/.exec(o), f = /^([A-Za-z_$][\w$]*)\s*;?/.exec(o), p = null, m = "const";
			if (s || c || l || d) {
				let t = s ?? c ?? l ?? d, n = $d(e, i + t[0].length - 1);
				p = n ? Qd(n.inner) : null, m = "const-function", i = n ? n.end + 1 : i + t[0].length;
			} else f && (p = null, m = "alias", i += f[0].length);
			ef(t, n, {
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
function nf(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = [...e].sort((e, t) => Gd(e.path).localeCompare(Gd(t.path)));
	for (let e of r) {
		let r = Gd(e.path);
		for (let i of tf(e.content)) {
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
function rf(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [...e].sort((e, t) => Gd(e.path).localeCompare(Gd(t.path)));
	for (let e of r) {
		let r = Gd(e.path), i = tf(e.content);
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
function af(e) {
	return new Set(e.map((e) => e.symbol));
}
function of(e, t, n, r, i) {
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
	let c = s.filter((t) => Xd(e, t.symbol)).map((n) => ({
		c: n,
		dist: Yd(e.toLowerCase(), n.symbol.toLowerCase()),
		same: n.file === t ? 0 : 1
	})).sort((e, t) => e.dist - t.dist || e.same - t.same || e.c.symbol.localeCompare(t.c.symbol));
	return !c.length || c.length > 1 && c[0].dist === c[1].dist && c[0].same === c[1].same ? null : c[0].c;
}
function sf(e, t) {
	let n = nf(t), { bySymbol: r, byFile: i } = rf(e), a = af(n), o = /* @__PURE__ */ new Set(), s = [];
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
		let c = of(e.symbol, e.file, i, o, a);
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
function cf(e) {
	return e.endsWith("\n") ? e : `${e}\n`;
}
function lf(e, t) {
	let n = e.replace(/\s*$/, "");
	return cf(n ? `${n}\n${t}` : t);
}
function uf(e) {
	return `export function ${e}(...args: unknown[]): unknown { throw new Error('stub'); }`;
}
function df(e, t) {
	return `export { ${e} as ${t} };`;
}
function ff(e, t) {
	let n = Gd(t);
	if (e.has(n)) return n;
	for (let t of e.keys()) if (Gd(t) === n) return t;
}
function pf(e, t, n, r) {
	if (n === r) return e;
	let i = RegExp(`(export\\s+(?:async\\s+)?function\\*?\\s+${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*)\\(([^)]*)\\)`).exec(e);
	if (!i) return null;
	let a = Zd(i[2] ?? "");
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
function mf(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of [...e].sort((e, t) => Gd(e.path).localeCompare(Gd(t.path)))) n.set(Gd(t.path), t.content);
	let r = [], i = nf(t).length + 2;
	for (let e = 0; e < i; e++) {
		let e = sf([...n.entries()].map(([e, t]) => ({
			path: e,
			content: t
		})), t);
		if (!e.length) break;
		let i = !1;
		for (let t of e) {
			if (t.kind === "renamed") {
				let e = ff(n, t.stubFile) ?? Gd(t.stubFile), a = n.get(e) ?? "";
				if (Gd(t.implFile) === Gd(t.stubFile)) {
					let i = df(t.implSymbol, t.stubSymbol);
					if (a.includes(i) || RegExp(`\\bexport\\s*\\{[^}]*\\bas\\s+${t.stubSymbol}\\b`).test(a)) continue;
					n.set(e, lf(a, i)), r.push({
						path: e,
						note: `aliased ${t.implSymbol} as ${t.stubSymbol}`
					});
				} else {
					let i = Jd(t.stubFile, t.implFile), o = `export { ${t.implSymbol} as ${t.stubSymbol} } from '${i}';`;
					if (a.includes(o)) continue;
					n.set(e, lf(a, o)), r.push({
						path: e,
						note: `re-exported ${t.implSymbol} as ${t.stubSymbol} from ${i}`
					});
				}
				i = !0;
				continue;
			}
			if (t.kind === "missing") {
				let e = ff(n, t.stubFile) ?? Gd(t.stubFile), a = n.get(e);
				a === void 0 && (a = "", n.set(e, a));
				let o = tf(a).filter((e) => e.symbol !== t.symbol && Xd(t.symbol, e.symbol)).sort((e, n) => Yd(t.symbol.toLowerCase(), e.symbol.toLowerCase()) - Yd(t.symbol.toLowerCase(), n.symbol.toLowerCase()) || e.symbol.localeCompare(n.symbol));
				if (o.length === 1 || o.length > 1 && Yd(t.symbol.toLowerCase(), o[0].symbol.toLowerCase()) < Yd(t.symbol.toLowerCase(), o[1].symbol.toLowerCase())) {
					let s = o[0].symbol, c = df(s, t.symbol);
					if (!a.includes(c)) {
						n.set(e, lf(a, c)), r.push({
							path: e,
							note: `aliased ${s} as ${t.symbol}`
						}), i = !0;
						continue;
					}
				}
				let s = [...n.entries()].filter(([e]) => Gd(e) !== Gd(t.stubFile)).map(([e, n]) => ({
					path: e,
					hit: tf(n).find((e) => e.symbol === t.symbol)
				})).filter((e) => !!e.hit).sort((e, t) => e.path.localeCompare(t.path));
				if (s.length === 1) {
					let o = Jd(t.stubFile, s[0].path), c = `export { ${t.symbol} } from '${o}';`;
					if (!a.includes(c)) {
						n.set(e, lf(a, c)), r.push({
							path: e,
							note: `re-exported ${t.symbol} from ${o}`
						}), i = !0;
						continue;
					}
				}
				let c = uf(t.symbol);
				tf(a).some((e) => e.symbol === t.symbol) || (n.set(e, lf(a, c)), r.push({
					path: e,
					note: `added missing export ${t.symbol}`
				}), i = !0);
				continue;
			}
			if (t.kind === "arity-mismatch") {
				let e = ff(n, t.file);
				if (!e) {
					r.push({
						path: t.file,
						note: `skipped arity fix for ${t.symbol}: file missing`
					});
					continue;
				}
				let a = n.get(e), o = pf(a, t.symbol, t.stubArity, t.implArity);
				if (o == null || o === a) {
					r.push({
						path: e,
						note: `skipped arity fix for ${t.symbol}: unsafe (${t.implArity}→${t.stubArity})`
					});
					continue;
				}
				n.set(e, cf(o)), r.push({
					path: e,
					note: `widened arity of ${t.symbol} ${t.implArity}→${t.stubArity}`
				}), i = !0;
			}
		}
		if (!i) break;
	}
	return {
		files: [...n.entries()].sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => ({
			path: e,
			content: t
		})),
		fixes: r
	};
}
//#endregion
//#region src/tier1/handlerCandidate.ts
function hf(e, t) {
	return `${e}\u0000${t}`;
}
function gf(e, t, n) {
	return `mechanical-candidate: when classKey="${e}" and editShape="${t}" (support=${n}), apply the healed before→after transform. Admission requires mutation-oracle verification — not auto-admitted.`;
}
function _f(e, t = 3) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (!t.classKey || !t.editShape) continue;
		let e = hf(t.classKey, t.editShape), r = n.get(e) ?? [];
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
			draftRule: gf(a, o, r.length),
			fixtures: s,
			status: "handler-candidate",
			ts: "1970-01-01T00:00:00.000Z"
		});
	}
	return i;
}
//#endregion
//#region src/tier1/errorCatalog.generated.ts
var vf = [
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
function yf(e, t, n) {
	let r = e;
	for (let e = 1; e < t.length; e++) r = r.split("$" + e).join(t[e] ?? "");
	return r = r.split("$0").join(n.slice(0, 40)), r.startsWith("is-not-a-function|") && t[1] && (r = "is-not-a-function|" + (t[1].split(".").pop() ?? t[1])), r;
}
function bf(e) {
	let t = e ?? "";
	if (t.trim() === "") return {
		templateId: "harness-empty-draw",
		stratum: "mechanical-first",
		classKey: "empty-draw"
	};
	let n = t.split("\n")[0] ?? "";
	for (let e of vf) {
		let r = new RegExp(e.pattern, "i"), i = r.exec(n);
		if (i ||= r.exec(t), i) return {
			templateId: e.id,
			stratum: e.stratum,
			classKey: yf(e.classKey, i, n)
		};
	}
	return {
		templateId: "catalog-drift",
		stratum: "catalog-drift",
		classKey: "catalog-drift"
	};
}
function xf(e) {
	return "catalog-drift: \"" + ((e ?? "").split("\n")[0] ?? "").slice(0, 120).replace(/"/g, "'") + "\" matches no template";
}
//#endregion
//#region src/tier1/solutionStrata.generated.ts
var Sf = /* @__PURE__ */ s({
	SOLUTION_STRATA: () => Cf,
	strategyOrderForClass: () => Ef
}), Cf = [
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
], wf = [
	"mechanical",
	"oracle-hint-repair",
	"lessons-repair",
	"draws",
	"surgery",
	"reset"
];
function Tf(e) {
	if (!e) return;
	let t = Cf.find((t) => t.classFamily === e);
	if (t) return t;
	let n = e.split("|")[0], r = Cf.find((e) => e.classFamily === n);
	if (r) return r;
	if (e === "undefined-symbol|jest" || e === "undefined-symbol|fn" || e === "is-not-a-function|spyOn") return Cf.find((e) => e.classFamily === "mock-api");
}
function Ef(e) {
	let t = Tf(e);
	if (!t) return [...wf];
	let n = t.resolutionByStrategy;
	return [...wf].sort((e, t) => (n[t] ?? 0) - (n[e] ?? 0));
}
//#endregion
//#region src/tier1/substrate.ts
function Df(e) {
	return e === "crash" || e === "duplicate-decl" || e === "regex-literal";
}
function Of(e) {
	return e.kind === "assertion" ? e.detail.expected == null && e.detail.received == null ? null : `assertion diff (${e.detail.matcher ?? "matcher"}): expected ${e.detail.expected ?? "(missing)"} , received ${e.detail.received ?? "(missing)"}` : e.kind === "throw-mismatch" ? `throw-mismatch: expected ${e.detail.expectedThrow === !1 ? "no-throw" : "throw"} vs actual ${e.detail.threw ? `threw: ${e.detail.thrownMessage ?? e.detail.received ?? "(unknown)"}` : "no-throw"}` + (e.detail.expected == null ? "" : ` (matcher expected: ${e.detail.expected})`) : null;
}
function kf(e) {
	return Lf("__suite__", e).classKey;
}
function Af(e, t, n) {
	let r = e.detail.file;
	if (!r) return !1;
	let i = n ? [...t, n] : t, a = i.find((e) => e.path === r) ?? i.find((e) => qf(e.path) === qf(r));
	if (!a) return !1;
	let o = e.detail.symbol;
	return !o || RegExp(`\\b${o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(a.content);
}
var jf = /^(undefined-symbol\|(jest|fn)|is-not-a-function\|spyOn)$/;
function Mf(e) {
	return e ? jf.test(e) || e === "empty-draw" : !1;
}
function Nf(e) {
	let t = Math.max(0, Math.floor(e));
	return `${t} empty draw${t === 1 ? "" : "s"}`;
}
function Pf(e) {
	let t = e ?? "";
	return !!(/unparseable at "\(empty\)"/i.test(t) || /unparseable:.*at "\(empty\)"/i.test(t) || /^model returned empty$/i.test(t.trim()) || t.trim() === "" || t.trim() === "(empty)");
}
function Ff(e, t) {
	let n = bf(t);
	return {
		...e,
		templateId: n.templateId,
		stratum: n.stratum
	};
}
function If(e) {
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
function Lf(e, t) {
	return Ff(Rf(e, t), t);
}
function Rf(e, t) {
	let n = t.split("\n")[0];
	if (Pf(t)) return {
		kind: "empty-draw",
		classKey: "empty-draw",
		name: e,
		message: t,
		detail: {}
	};
	let r = nd(t);
	if (r) {
		let n = t.split("\n").filter((e) => !/^\s*at\s/.test(e) && !/^crash while executing /.test(e) && !/^crash while loading /.test(e)).join("\n").trim(), i = n ? Lf(e, n) : null, a = r.localLine == null ? r.caseName ? r.module.endsWith(".test") || /tests?\//.test(r.module) ? r.module.endsWith(".ts") ? r.module : `${r.module}.ts` : void 0 : r.module !== "(unknown)" && r.module !== "(suite)" ? r.module.endsWith(".ts") ? r.module : `${r.module}.ts` : void 0 : r.module.endsWith(".ts") || r.module.endsWith(".js") ? r.module : `${r.module}.ts`;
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
	let a = bf(t);
	return a.templateId === "catalog-drift" ? {
		kind: "catalog-drift",
		classKey: "catalog-drift",
		name: e,
		message: t,
		detail: {}
	} : {
		kind: If(a.classKey),
		classKey: a.classKey,
		name: e,
		message: t,
		detail: {}
	};
}
function zf(e, t) {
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
function Bf(e) {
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
function Vf(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Hf(e) {
	let t = e.trim();
	if (t.length >= 2 && (t[0] === "\"" || t[0] === "'") && t[t.length - 1] === t[0]) {
		let e = t.slice(1, -1);
		return [`"${e}"`, `'${e}'`];
	}
	return [t];
}
function Uf(e, t) {
	let n = e.trim();
	if ((t.startsWith("'") || t.startsWith("\"")) && (n.startsWith("\"") || n.startsWith("'")) && n.length >= 2) {
		let e = t[0];
		return `${e}${n.slice(1, -1)}${e}`;
	}
	return n;
}
function Wf(e, t) {
	let n = t.trim(), r = [], i = /^(true|false|null|-?\d+(\.\d+)?([eE][+-]?\d+)?)$/.test(n);
	for (let t of e) if (i) {
		let e = RegExp(`(?<![A-Za-z0-9_$])${Vf(n)}(?![A-Za-z0-9_$])`, "g"), i;
		for (; (i = e.exec(t.content)) !== null;) r.push({
			path: t.path,
			index: i.index,
			form: i[0],
			content: t.content
		});
	} else {
		let e = /* @__PURE__ */ new Set();
		for (let i of Hf(n)) {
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
function Gf(e, t) {
	let n = e.detail.matcher ?? "";
	if (e.kind !== "assertion" || !(n === "toBe" || e.classKey === "assertion|toBe")) return null;
	let r = e.detail.received, i = e.detail.expected;
	if (!Bf(r) || !Bf(i)) return null;
	let a = Wf(t, r);
	if (a.length === 0) return null;
	if (a.length > 1) return {
		fix: null,
		status: "refused",
		reason: "ambiguous literal occurrence"
	};
	let o = a[0], s = Uf(i, o.form), c = o.content.slice(0, o.index) + s + o.content.slice(o.index + o.form.length);
	return c === o.content ? null : Sd(c) == null ? {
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
var Kf = (e) => e.toLowerCase().replace(/[-_]/g, ""), qf = (e) => e.replace(/\.(ts|js|mjs|cjs)$/, ""), Jf = (e) => e.replace(/\.(ts|js|mjs|cjs)$/, "");
function Yf(e, t) {
	let n = Jf(t);
	return e.find((e) => qf(e.path) === n) ?? e.find((e) => e.path === t) ?? e.find((e) => qf(e.path).endsWith(`/${n.split("/").pop()}`));
}
function Xf(e, t) {
	let n = Jf(e).split("/").slice(0, -1);
	if (n.join("/") === t.split("/").slice(0, -1).join("/")) return `./${t.split("/").pop()}`;
	let r = n.length;
	return `${"../".repeat(r)}${t}`;
}
function Zf(e, t, n) {
	for (let r of ["'", "\""]) {
		let i = `from ${r}${t}${r}`;
		if (e.includes(i)) return e.split(i).join(`from ${r}${n}${r}`);
		let a = `import ${r}${t}${r}`;
		if (e.includes(a)) return e.split(a).join(`import ${r}${n}${r}`);
	}
	return null;
}
function Qf(e) {
	return e.status === "catalog-drift" ? "catalog-drift" : e.status === "cataloged" || e.status === "no-handler" ? `cataloged (stratum: ${e.stratum ?? e.reason?.match(/stratum:\s*([^)]+)/)?.[1]?.trim() ?? "unknown"})` : e.status;
}
var $f = /* @__PURE__ */ new Set([
	"unresolved-import",
	"undefined-symbol",
	"regex-literal",
	"duplicate-decl",
	"transpile",
	"crash"
]);
function ep(e) {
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
function tp(e, t) {
	let n = RegExp(`export\\s+(?:default\\s+)?(?:async\\s+)?(?:function\\*?|class|const|let|var|type|interface|enum)\\s+${t}\\b`);
	for (let n of e.features) for (let e of n.exports) if (e.symbol === t) return e.file;
	for (let t of e.features) for (let e of t.stubs) if (n.test(e.content)) return e.path;
	return null;
}
function np(e, t) {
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
function rp(e, t, n, r) {
	return RegExp(`import\\s*(?:type\\s*)?\\{[^}]*\\b${t}\\b[^}]*\\}\\s*from\\s*['"]${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}['"]`).test(e) ? r && !RegExp(`export\\s*\\{[^}]*\\b${t}\\b`).test(e) ? `export { ${t} };\n${e}` : e : r ? `export { ${t} } from '${n}';\n${e}` : `import { ${t} } from '${n}';\n${e}`;
}
function ip(e, t, n, r) {
	if (e.kind === "empty-draw" || e.classKey === "empty-draw") return {
		fix: null,
		status: "cataloged",
		stratum: "mechanical-first",
		reason: "cataloged (stratum: mechanical-first) — empty-draw routes to clade template, not model"
	};
	if (!Mf(e.classKey)) {
		if (e.kind === "assertion") {
			let n = Gf(e, t);
			if (n) return n;
			let r = bf(e.message);
			return r.templateId === "catalog-drift" || e.templateId === "catalog-drift" ? {
				fix: null,
				status: "catalog-drift",
				stratum: "catalog-drift",
				reason: xf(e.message)
			} : {
				fix: null,
				status: "cataloged",
				stratum: r.stratum === "catalog-drift" ? "semantic-procedure" : r.stratum,
				reason: `cataloged (stratum: ${r.stratum})`
			};
		} else if (!$f.has(e.kind) && e.kind !== "is-not-a-function") {
			let t = bf(e.message);
			return t.templateId === "catalog-drift" || e.kind === "catalog-drift" || e.templateId === "catalog-drift" ? {
				fix: null,
				status: "catalog-drift",
				stratum: "catalog-drift",
				reason: xf(e.message)
			} : {
				fix: null,
				status: "cataloged",
				stratum: t.stratum === "catalog-drift" ? "semantic-procedure" : t.stratum,
				reason: `cataloged (stratum: ${t.stratum})`
			};
		} else if (!$f.has(e.kind) && e.kind === "is-not-a-function" && !Mf(e.classKey)) {
			let t = bf(e.message);
			return {
				fix: null,
				status: "cataloged",
				stratum: t.stratum === "catalog-drift" ? "playbook" : t.stratum,
				reason: `cataloged (stratum: ${t.stratum === "catalog-drift" ? "playbook" : t.stratum})`
			};
		}
	}
	let i = [...t, n];
	if (e.kind === "duplicate-decl" && e.detail.symbol) {
		let n = e.detail.symbol, i = t.filter((e) => ep(e.content).includes(n));
		if (i.length < 2) return {
			fix: null,
			status: "refused",
			reason: "identifier not declared in ≥2 modules"
		};
		let a = tp(r, n);
		if (!a) return {
			fix: null,
			status: "refused",
			reason: "no stub owner for identifier"
		};
		let o = qf(a);
		if (!t.find((e) => qf(e.path) === o || e.path === a)) return {
			fix: null,
			status: "refused",
			reason: "owner module not in artifact"
		};
		let s = [];
		for (let t of i) {
			if (qf(t.path) === o) continue;
			let r = RegExp(`export\\s+(?:default\\s+)?(?:async\\s+)?(?:function\\*?|class|const|let|var)\\s+${n}\\b`).test(t.content), i = np(t.content, n);
			if (i == null || i === t.content) return {
				fix: null,
				status: "refused",
				reason: "could not strip non-owner redeclaration"
			};
			let a = Xf(qf(t.path), o), c = rp(i, n, a, r);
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
		let r = Kf(e.detail.spec.replace(/^(\.\.?\/)+/, "").replace(/\.(ts|js)$/, "").split("/").pop() ?? ""), a = [...new Set(t.map((e) => qf(e.path)).filter((e) => Kf(e.split("/").pop() ?? "") === r))].sort((e, t) => e.localeCompare(t));
		if (a.length === 0) return {
			fix: null,
			status: "refused",
			reason: "no matching export module"
		};
		let o = Yf(i, e.detail.importer) ?? (/\.test\b|tests?\//i.test(e.detail.importer) ? i.find((e) => /\.test\.(ts|js)$/.test(e.path) || e.path === n.path) : void 0);
		if (!o) return {
			fix: null,
			status: "refused",
			reason: "importer file not in artifact"
		};
		let s = qf(o.path), c = [];
		for (let t of a) {
			let n = Xf(s, t), r = Zf(o.content, e.detail.spec, n);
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
			reason: `ambiguous export module (>4 candidates: ${c.length})`
		};
		let l = zf(c, (e) => ({
			parseClean: Sd(e.fix.content) == null,
			filesTouched: 1,
			pathOrderKey: qf(e.fix.path)
		}));
		return l.status === "refused" ? {
			fix: null,
			status: "refused",
			reason: l.reason.includes("tie") ? `ambiguous export module (${l.reason})` : l.reason
		} : {
			status: "fixed",
			fix: l.winner.fix
		};
	}
	if (e.kind === "undefined-symbol" && e.detail.symbol) {
		let r = e.detail.symbol;
		if (r === "jest") {
			let t = xd(n.content);
			return t && Sd(t) == null && !bd(t) && (((e) => e.replace(/\bjest\b/g, "vi"))(n.content) === t || t.includes("vi.")) ? {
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
		if (r === "fn") return {
			fix: null,
			status: "refused",
			reason: "mock-API mechanical only — harness binds fn→vi.fn (Stream B); never model"
		};
		let i = t.filter((e) => RegExp(`export (?:async )?(?:function|class|const|interface|type|enum)\\s+${r}\\b`).test(e.content)).sort((e, t) => qf(e.path).localeCompare(qf(t.path)));
		if (i.length === 0) return {
			fix: null,
			status: "refused",
			reason: "symbol not exported uniquely"
		};
		let a = new Set(i.map((e) => e.path)), o = t.filter((e) => !a.has(e.path) && RegExp(`\\b${r}\\b`).test(e.content) && !RegExp(`import\\s*(?:type\\s*)?{[^}]*\\b${r}\\b[^}]*}`).test(e.content)).sort((e, t) => qf(e.path).localeCompare(qf(t.path)));
		if (o.length === 0) return {
			fix: null,
			status: "refused",
			reason: "no unique import site"
		};
		let s = [];
		for (let t of i) {
			let n = qf(t.path);
			for (let t of o) {
				let i = Xf(qf(t.path), n), a = `import { ${r} } from '${i}';\n${t.content}`;
				s.push({ fix: {
					path: t.path,
					content: a,
					note: `added missing import { ${r} } from '${i}' to ${t.path}`,
					classKey: e.classKey
				} });
			}
		}
		if (s.length > 4) return {
			fix: null,
			status: "refused",
			reason: `${i.length > 1 && o.length > 1 ? "ambiguous exporter×import site" : i.length > 1 ? "ambiguous exporter" : "ambiguous import site"} (>4 candidates: ${s.length})`
		};
		let c = zf(s, (e) => ({
			parseClean: Sd(e.fix.content) == null,
			filesTouched: 1,
			pathOrderKey: qf(e.fix.path)
		}));
		if (c.status === "refused") {
			let e = i.length > 1 ? "ambiguous exporter" : o.length > 1 ? "ambiguous import site" : "mechanical permutation";
			return {
				fix: null,
				status: "refused",
				reason: c.reason.includes("tie") ? `${e} (${c.reason})` : c.reason
			};
		}
		return {
			status: "fixed",
			fix: c.winner.fix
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
		let n = sp(t.content);
		if (n && Sd(n) == null) return {
			status: "fixed",
			fix: {
				path: t.path,
				content: n,
				note: `appended missing '/' to unterminated regex literal in ${t.path}`,
				classKey: e.classKey
			}
		};
		let r = Dp(t.content, e.message);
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
			let n = Dp(t.content, r);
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
		let a = Cp(t.content, r);
		if (a) return {
			status: "fixed",
			fix: {
				path: t.path,
				content: a.content,
				note: `parser-guided impl repair (${a.token}) in ${t.path}`,
				classKey: e.classKey
			}
		};
		let o = Dp(t.content, r);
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
function ap(e, t, n, r) {
	return ip(e, t, n, r).fix;
}
function op(e) {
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
function sp(e) {
	let t = e.split("\n"), n = !1, r = t.map((e) => {
		if (!op(e)) return e;
		let t = e.replace(/\s+$/, "");
		return t.endsWith("/") ? e : (n = !0, `${t}/`);
	});
	return n ? r.join("\n") : null;
}
function cp(e) {
	return !e.includes("expect(") || bd(e) ? !1 : Cd([{
		name: "_",
		body: e
	}]).length === 0;
}
function lp(e) {
	return e.replace(/[\u2018\u2019\u201A\u201B]/g, "'").replace(/[\u201C\u201D\u201E\u201F]/g, "\"");
}
function up(e) {
	return e.replace(/,(\s*[)\]}])/g, "$1");
}
function dp(e) {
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
function fp(e) {
	let t = lp(e), n = t === e ? "noop" : "quotes";
	if (cp(t) && t !== e) return {
		body: t,
		token: "quotes"
	};
	if (cp(t)) return {
		body: t,
		token: "already-clean"
	};
	let r = dp(t);
	r !== t && (t = r, n = "closers");
	let i = up(t);
	return i !== t && (t = i, n = "trailing-comma"), t = up(dp(t)), t !== e && cp(t) ? {
		body: t,
		token: n === "noop" ? "combined" : n
	} : null;
}
function pp(e, t) {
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
function mp(e, t, n, r) {
	return t < 0 || t > e.length ? null : n === "insert" ? r ? e.slice(0, t) + r + e.slice(t) : null : t >= e.length ? null : e.slice(0, t) + e.slice(t + 1);
}
function hp(e) {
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
function gp(e) {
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
function _p(e) {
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
function vp(e, t) {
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
function yp(e, t, n = 3) {
	if (cp(e)) return {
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
		let t = pp(e.lastErr, e.body), a = [];
		if (t) {
			if (t.expected) {
				let n = mp(e.body, t.offset, "insert", t.expected);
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
				let r = mp(e.body, t.offset, "insert", n);
				r && a.push({
					next: r,
					token: `insert:${n}`
				});
			}
			let n = mp(e.body, t.offset, "delete");
			n && a.push({
				next: n,
				token: "delete"
			}), a.push(...vp(e.body, t.offset));
		}
		for (let t of hp(e.body)) {
			let n = mp(e.body, t, "insert", ")");
			n && a.push({
				next: n,
				token: "insert:)-before-dot"
			});
		}
		let o = gp(e.body);
		o && a.push(o);
		let s = _p(e.body);
		s && a.push(s), a.push(...vp(e.body, null));
		let c = dp(up(e.body));
		c !== e.body && a.push({
			next: c,
			token: "balance"
		});
		for (let t of a) {
			if (i.has(t.next)) continue;
			if (i.add(t.next), cp(t.next)) return {
				body: t.next,
				token: t.token
			};
			let n = Cd([{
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
function bp(e, t) {
	let n = fp(e);
	if (n && n.token !== "already-clean" || n?.token === "already-clean") return {
		body: n.body,
		token: n.token,
		via: "mechanical"
	};
	let r = t ?? Cd([{
		name: "_",
		body: e
	}])[0]?.error;
	if (!r) return null;
	let i = yp(e, r);
	return i ? {
		body: i.body,
		token: i.token,
		via: "parser-guided"
	} : null;
}
function xp(e) {
	return Sd(e) == null;
}
function Sp(e, t) {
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
function Cp(e, t, n = 3) {
	if (xp(e)) return {
		content: e,
		token: "already-clean"
	};
	let r = lp(e);
	r = up(dp(r));
	let i = gp(r);
	if (i && (r = i.next), r !== e && xp(r)) return {
		content: r,
		token: "mechanical-prepass"
	};
	let a = Sd(r) ?? t, o = [{
		content: r,
		depth: 0,
		lastErr: a
	}], s = /* @__PURE__ */ new Set([e, r]);
	for (; o.length;) {
		let e = o.shift();
		if (e.depth >= n) continue;
		let t = Sp(e.lastErr, e.content), r = [];
		if (t) {
			if (t.expected) {
				let n = mp(e.content, t.offset, "insert", t.expected);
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
				let i = mp(e.content, t.offset, "insert", n);
				i && r.push({
					next: i,
					token: `insert:${n}`
				});
			}
			let n = mp(e.content, t.offset, "delete");
			n && r.push({
				next: n,
				token: "delete"
			}), r.push(...vp(e.content, t.offset));
		}
		for (let t of hp(e.content)) {
			let n = mp(e.content, t, "insert", ")");
			n && r.push({
				next: n,
				token: "insert:)-before-dot"
			});
		}
		let i = gp(e.content);
		i && r.push(i);
		let a = _p(e.content);
		a && r.push(a);
		let c = dp(up(e.content));
		c !== e.content && r.push({
			next: c,
			token: "balance"
		});
		let l = sp(e.content);
		l && r.push({
			next: l,
			token: "regex-slash"
		});
		for (let t of r) {
			if (s.has(t.next)) continue;
			if (s.add(t.next), xp(t.next)) return {
				content: t.next,
				token: t.token
			};
			let n = Sd(t.next);
			n && o.push({
				content: t.next,
				depth: e.depth + 1,
				lastErr: n
			});
		}
	}
	return null;
}
function wp(e, t, n) {
	let r = /\.test\.(ts|js)$/.test(e) ? n : n.replace(/^transpile [^:]+:\s*/, ""), i = Dp(t, r), a = i?.content ?? t, o = Cp(a, r), s = o && o.token !== "already-clean", c = s ? o.content : a, l = s ? i ? `delimiter+guided:${o.token}` : o.token : i ? `delimiter:${i.classKey}` : "";
	if (c === t && !i && !s) return null;
	let u = Sd(c);
	if (u != null) {
		let e = Dp(c, u);
		e && e.content !== c && (c = e.content, l = l ? `${l}+delimiter:${e.classKey}` : `delimiter:${e.classKey}`);
	}
	return c === t ? null : {
		content: c,
		token: l || "delimiter"
	};
}
var Tp = null;
function Ep(e) {
	Tp = e;
}
function Dp(e, t) {
	if (!Tp) return null;
	let n = Tp(e, t);
	return n ? {
		content: n.content,
		classKey: n.classKey
	} : null;
}
var Op = /^\s*(?:\d+[.)]\s+|[-*•]\s+)/, kp = /\b(?:computed(?:\s*styles?)?|getComputedStyle|viewport\s*[≥≤<>]=?\s*\d*|axe-core|axe\.run|focus\s*ring|\d+px(?:\s*(?:at|@|wide|breakpoint))?)\b/i, Ap = [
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
function jp(e) {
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
function Mp(e) {
	return !!(/`[^`]*<\/?[A-Za-z][^`]*>/.test(e) || /\b(?:returns?\s+(?:an?\s+)?HTML|innerHTML|outerHTML|textContent|markup|DOM\s+structure|className|data-[\w-]+)\b/i.test(e) || /\b(?:renders?|contains?|includes?)\s+[`'"<\w]/i.test(e));
}
function Np(e, t) {
	let n = e.replace(Op, "").trim(), r = [];
	if (t === "computed-style") r.push(/(?:when\s+)?viewport\s*[≥≤<>]=?\s*\d+\s*px[^.;]*/i, /computed\s*styles?[^.;]*/i, /getComputedStyle[^.;]*/i, /focus\s*ring[^.;]*/i, /axe-core[^.;]*/i, /\d+px(?:\s*(?:at|@|wide|breakpoint)[^.;]*)?/i);
	else {
		let e = Ap.find((e) => e.capability === t);
		e && r.push(e.re);
	}
	for (let e of r) {
		let t = e.exec(n);
		if (t) return t[0].trim().slice(0, 120);
	}
	return n.slice(0, 120);
}
function Pp(e, t) {
	let { plain: n, code: r } = jp(e);
	return t.test(n) ? !0 : !r.trim() || !kp.test(e) ? !1 : t.test(n + " " + r) && kp.test(n + " " + r);
}
function Fp(e, t) {
	let n = t.trim();
	if (!n) return;
	let r = e.split(/\r?\n/);
	for (let e = 0; e < r.length; e++) {
		let t = r[e], i = t.replace(Op, "").trim();
		if (t.includes(n) || i === n || i.includes(n) || n.includes(i) && i.length >= 8) return e + 1;
	}
}
function Ip(e) {
	let t = [], n = e.split(/\r?\n/), r = n.length > 1;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (i.trim() && !(r && !Op.test(i))) for (let { capability: n, re: r } of Ap) {
			if (!Pp(i, r)) continue;
			let a = i.trim().slice(0, 80);
			Mp(i) ? t.push({
				item: a,
				capability: n,
				line: e + 1,
				partial: !0,
				clause: Np(i, n)
			}) : t.push({
				item: a,
				capability: n,
				line: e + 1
			});
			break;
		}
	}
	return t;
}
function Lp(e) {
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
function Rp(e, t) {
	return e === t || Lp(e) === Lp(t);
}
function zp(e) {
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
			return Cd([{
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
function Bp(e, t) {
	let n = Math.min(e.length, t.length), r = [], i = 0;
	for (let a = 0; a < n; a++) {
		let n = e[a], o = t[a], s = zp(o.body);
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
function Vp(e, t, n = 200) {
	let r = /* @__PURE__ */ new Set(), i = [];
	for (let n of [...e, ...t]) {
		if (!n?.classKey || !n?.idiom) continue;
		let e = `${n.classKey}|${n.idiom}`;
		r.has(e) || (r.add(e), i.push(n));
	}
	return i.slice(0, n);
}
function Hp(e, t) {
	let n = new Set(t), r = new Set(t.map((e) => e.split("|")[0])), i = /* @__PURE__ */ new Set(), a = [];
	for (let t of e) {
		let e = n.has(t.classKey) || r.has(t.classKey.split("|")[0]), o = `${t.classKey}|${t.idiom}`;
		e && !i.has(o) && (i.add(o), a.push(t));
	}
	return a.slice(0, 12);
}
function Up(e) {
	return e.length ? ["Checked idioms from prior runs (apply mechanically when they match — do not rediscover):", ...e.map((e) => `- ${e.idiom} → ${e.resolution}`)].join("\n") : "";
}
function Wp(e, t, n) {
	return {
		classKey: e,
		idiom: t.split("\n")[0].slice(0, 160),
		resolution: n.slice(0, 200),
		ts: (/* @__PURE__ */ new Date()).toISOString()
	};
}
var Gp = [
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
function Kp(e) {
	if (!e.length) return [];
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.classKey, [...t.get(n.classKey) ?? [], n]);
	return [...t.values()].sort((e, t) => {
		let n = Gp.indexOf(e[0].kind), r = Gp.indexOf(t[0].kind);
		return n === r ? t.length - e.length : n - r;
	})[0];
}
//#endregion
//#region src/tier1/delimiterOracle.generated.ts
var qp = [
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
function Jp(e) {
	if (!e) return null;
	for (let t of qp) if (new RegExp(t.detectPattern).test(e)) return t;
	return null;
}
//#endregion
//#region src/tier1/delimiterOracle.ts
var Yp = 5;
function Xp(e) {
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
function Zp(e) {
	let t = e.split("\n"), n = !1, r = t.map((e) => {
		let t = Qp(e);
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
function Qp(e) {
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
function $p(e) {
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
function em(e) {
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
function tm(e) {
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
function nm(e, t) {
	return Sd(e) == null ? t && /Invalid regular expression/i.test(t) && (e.split("\n").some(Xp) || /\/\[[^\]]*$/m.test(e)) ? 1 : 0 : 2;
}
function rm(e, t) {
	let n = [], r = (t, r) => {
		t && t !== e && n.push({
			next: t,
			classKey: r
		});
	};
	r(Zp(e), "regex-literal"), r(sp(e), "regex-literal"), r(em(e), "quote"), r($p(e), "block-comment"), r(dp(e), "balance"), r(tm(e), "brace");
	let i = Sd(e);
	if (i) {
		let t = Cp(e, i, 1);
		if (t && t.content !== e) {
			let e = Jp(i);
			r(t.content, `parser-guided:${e?.id ?? t.token}`);
		}
	} else if (t) {
		let n = Cp(e, t, 1);
		n && n.content !== e && r(n.content, `parser-guided:${n.token}`);
	}
	return n;
}
function im(e, t) {
	if (nm(e, t) === 0) return null;
	let n = e, r = 0, i = null;
	for (let e = 0; e < Yp; e++) {
		let e = nm(n, t);
		if (e === 0) break;
		let a = rm(n, t), o = null, s = e;
		for (let e of a) {
			let n = nm(e.next, t);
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
Ep(im);
//#endregion
//#region src/tier1/testgen.ts
function am(e, t) {
	return e.length === t.length && e.every((e, n) => {
		let r = e.replace(/\s+/g, ""), i = t[n].replace(/\s+/g, "");
		return r === i || r.startsWith(i) || i.startsWith(r);
	});
}
function om(e, t, n) {
	if (e.license === "export" || e.license === "model-schema" || e.license === "uses-dep" || t.kind !== "edge" && t.source !== "edge") return !1;
	let r = e.license.toLowerCase();
	return t.license.toLowerCase().includes(r);
}
function sm(e) {
	let t = Hl(e) ?? e.cladeFamily ?? null;
	return t !== "model-schema" && t !== "uses-dep" ? null : sl.find((e) => e.family === t) ?? null;
}
function cm(e) {
	let t = e.cladeFamily ?? (e.kind === "edge" ? tu(e.license) : void 0);
	if (!t || t === "model-schema" || t === "uses-dep") return null;
	let n = sl.filter((e) => e.family === t);
	if (!n.length) return null;
	if (!e.signature) return n[0] ?? null;
	let r = e.signature;
	for (let e of n) if (r.params.length === e.paramCount && am(r.params.map((e) => e.type), e.paramTypes)) return e;
	return n.find((e) => e.paramCount === r.params.length) ?? n[0] ?? null;
}
function lm(e) {
	if (!(e.cladeFamily === "determinism" || /determin/i.test(e.license) || /determin/i.test(e.name))) return null;
	if (!e.signature) return sl.find((e) => e.family === "determinism") ?? null;
	let t = e.signature;
	for (let e of sl) {
		if (e.family !== "determinism" || t.params.length !== e.paramCount || !am(t.params.map((e) => e.type), e.paramTypes)) continue;
		let n = t.returnType.replace(/\s+/g, ""), r = e.returnType.replace(/\s+/g, "");
		if (!(!n.startsWith(r) && !r.startsWith(n))) return e;
	}
	return sl.find((e) => e.family === "determinism") ?? null;
}
function um(e, t) {
	let n = sm(e);
	if (n) return n;
	let r = cm(e);
	if (r) return r;
	let i = lm(e);
	if (i) return i;
	if (e.kind === "integration") return null;
	for (let n of sl) if (om(n, e, t)) {
		if (e.kind === "behavior" && e.signature) {
			let t = e.signature;
			if (t.params.length !== n.paramCount || !am(t.params.map((e) => e.type), n.paramTypes) || !t.returnType.replace(/\s+/g, "").startsWith(n.returnType.replace(/\s+/g, ""))) continue;
			return n;
		}
		if (e.kind === "edge" && om(n, e, t) && n.license !== "export" && e.symbol && e.signature) {
			let t = e.signature;
			if (t.params.length === n.paramCount && am(t.params.map((e) => e.type), n.paramTypes)) return n;
		}
	}
	return null;
}
function dm(e, t, n) {
	let r = [], i = [], a = [], o = 0;
	for (let n of e.cases) {
		let e = um(n, t);
		if (e && n.symbol) {
			let t = e.body.replace(/SYM/g, n.symbol);
			if (cp(t)) {
				r.push({
					name: n.name,
					kind: n.kind,
					body: t,
					clade: Ul(e, n.symbol)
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
function fm(e, t) {
	return `fill batch: targets [${e.map((e) => `"${e}"`).join(", ")}]${t ? ` (${t})` : ""}`;
}
function pm(e, t, n, r) {
	if (t <= 0) return `planned case "${e}" never drawn — dropped (plan exceeded fill budget)`;
	let i = [];
	return i.push(`${n} candidate batch${n === 1 ? "" : "es"}`), i.push(`${r} fallback batch${r === 1 ? "" : "es"}`), `planned case "${e}" unfilled after ${t} draw${t === 1 ? "" : "s"} (${i.join(" + ")}) — dropped`;
}
//#endregion
//#region src/tier1/fillRelay.ts
function mm(e) {
	let t = 0;
	for (let n of e.irPartsByFeature.values()) t += n.cases.length;
	return {
		frozenCount: e.frozenByFeature.size,
		lessonCount: e.lessonKeys.size,
		siblingCaseCount: t
	};
}
function hm(e, t) {
	return t.frozenCount > e.frozenCount || t.lessonCount > e.lessonCount || t.siblingCaseCount > e.siblingCaseCount;
}
function gm(e, t, n) {
	let r = n?.base ?? 2, i = n?.cap ?? 4, a = 0;
	for (let n of t) n.deps?.includes(e.id) && a++;
	return Math.min(i, r + a);
}
function _m(e) {
	return `feature deferred to end-of-phase retry (${e.frozenCount} frozen exemplars, ${e.siblingCaseCount} sibling cases now available)`;
}
function vm(e, t) {
	return `replan (substrate-anchored): ${e} cases (${t} templated)`;
}
function ym(e) {
	return `metaloop 2: retrying [${e.join(", ")}] (deferred)`;
}
function bm(e) {
	return `metaloop 3: bracket pass [${e.join(", ")}]`;
}
function xm() {
	return "retry skipped: no new track to lay";
}
function Sm(e) {
	return `${e}: no-coverage (abandoned after metaloop 3)`;
}
function Cm(e, t) {
	return `${e}: uses ${t} — dependency uncovered`;
}
function wm(e) {
	return `${e} feature${e === 1 ? "" : "s"} uncovered`;
}
function Tm(e, t) {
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
var Em = [
	.3,
	.7,
	1
], Dm = 1.2;
function Om() {
	return {
		temps: [...Em],
		k: Em.length,
		escalated: !1
	};
}
function km(e) {
	let t = e.temps.includes(1.2) ? [...e.temps] : [...e.temps, Dm], n = Math.max(t.length, e.k + 1);
	for (; t.length < n;) t.push(Dm);
	return {
		temps: t.slice(0, n),
		k: n,
		escalated: !0
	};
}
function Am(e, t = "spread widened") {
	return `pass ${e}: escalating entropy (${t})`;
}
function jm(e) {
	if (!e.length) throw Error("permutation-select: no candidates");
	return {
		picked: [...e].sort((e, t) => t.score === e.score ? e.findings === t.findings ? e.temp - t.temp : e.findings - t.findings : t.score - e.score)[0],
		candidates: e
	};
}
function Mm(e) {
	let t = e.picked.label ?? `${e.picked.score}`;
	return `permutation-select: ${e.candidates.length} candidates, picked t=${e.picked.temp} (${t})`;
}
function Nm(e) {
	return `pass ${e}: no improvement — incumbent kept`;
}
function Pm(e, t) {
	return e > t;
}
function Fm(e, t) {
	let n = (t?.salt ?? Date.now() % 997 + 1) + (t?.instance ?? 0) * 17, r = (e?.temps?.length ? [...e.temps] : [...Em]).map((e, t) => {
		let r = n * (t + 1) % 17 * .01;
		return Math.min(2, Math.max(.05, Number((e + r).toFixed(3))));
	});
	e && r.length === e.temps.length && r.every((t, n) => t === e.temps[n]) && (r[r.length - 1] = Math.min(2, (r[r.length - 1] ?? 1) + .05));
	let i = t?.k ?? Math.max(r.length, e?.k ?? Em.length);
	for (; r.length < i;) r.push(Math.min(2, Dm + n % 5 * .02));
	return {
		temps: r.slice(0, i),
		k: i,
		escalated: !!e?.escalated
	};
}
function Im() {
	return {
		queue: [],
		instancesByKey: {},
		metaloopUsed: 0,
		lastWorldByKey: {}
	};
}
function Lm(e) {
	return `${e.featureId}|${e.caseName}`;
}
function Rm(e, t) {
	return e === "empty-draw" || !t.trim();
}
function zm(e, t) {
	return (e.instancesByKey[t] ?? 0) < 3;
}
function Bm(e) {
	return e.metaloopUsed < 1;
}
function Vm(e, t) {
	return hm(e, t);
}
function Hm(e, t) {
	if (Rm(t.kind, t.brokenDraw)) return {
		state: e,
		pushed: null,
		reason: "empty-draw skips stack"
	};
	let n = Lm(t);
	if (!zm(e, n)) return {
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
function Um(e) {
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
function Wm(e, t, n) {
	return {
		...e,
		lastWorldByKey: {
			...e.lastWorldByKey,
			[t]: n
		}
	};
}
function Gm(e, t, n) {
	if (!zm(e, t) && (e.instancesByKey[t] ?? 0) >= 3 && !Bm(e)) return {
		ok: !1,
		reason: "instance + metaloop caps exhausted"
	};
	let r = e.lastWorldByKey[t];
	return r && !Vm(r, n) ? {
		ok: !1,
		reason: "world unchanged"
	} : { ok: !0 };
}
function Km(e) {
	let t = e?.oraclePass !== !1, n = e?.warmRedraw !== !1, r = [];
	return t && r.push("1 oracle pass"), n && r.push("1 warm targeted redraw"), `dropped after parse-loop (${r.join(", ")})`;
}
function qm(e) {
	return [
		`your draw, broken at ${e.position?.line == null ? "unknown position" : `line ${e.position.line}${e.position.col == null ? "" : `:${e.position.col}`}`}: \`${e.snippet}\` — repair it.`,
		`parse error: ${e.parseError}`,
		"Broken draw (repair in place; preserve assertion intent):",
		e.brokenDraw.slice(0, 800)
	].join("\n");
}
function Jm(e) {
	let t = e.instanceCap ?? 3, n = e.healsDelta ?? 0, r = e.lessonsDelta ?? 0, i = e.worldChanged === !1 ? "world unchanged" : `world changed: +${n} heals, +${r} lessons`;
	return `relay: ${e.featureId} re-entering (instance ${e.instance}/${t}, ${i})`;
}
function Ym(e, t) {
	return {
		heals: Math.max(0, t.frozenCount - e.frozenCount),
		lessons: Math.max(0, t.lessonCount - e.lessonCount),
		siblings: Math.max(0, t.siblingCaseCount - e.siblingCaseCount)
	};
}
//#endregion
//#region src/tier1/runner.ts
function Xm(e) {
	return e.map((e) => {
		let t = Lf(e.name, e.errors[0] ?? "").classKey;
		return {
			...e,
			errors: [ul(t), ...e.errors]
		};
	});
}
var Zm = {
	gateRounds: 3,
	irAttempts: 2,
	maxPasses: 8,
	stallLimit: 2,
	progressStall: 4
}, Qm = [
	void 0,
	.5,
	.75,
	1
];
async function $m(e) {
	let t = {
		...Zm,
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
		artifactFaultsAffectedFeatures: 0
	}, a = [], o = [], s = [], c = [], l = [], u = /* @__PURE__ */ new Map(), d = (e, t = "seen") => {
		if (!e) return;
		let n = u.get(e) ?? {
			count: 0,
			fixed: !1,
			mechanicalCandidate: !1
		};
		t === "seen" && (n.count += 1), t === "fixed" && (n.fixed = !0), t === "mechanical-candidate" && (n.mechanicalCandidate = !0), u.set(e, n);
	}, f = (e, t) => {
		d(e, "seen"), t.status === "fixed" ? d(e, "fixed") : t.status === "refused" && /ambiguous|fitness tie|>4 candidates/i.test(t.reason ?? "") && d(e, "mechanical-candidate");
	}, p = Im(), m = /* @__PURE__ */ new Map(), g = [...new Set(e.priorDroppedCaseNames ?? [])].filter(Boolean);
	g.length && c.push(Vu(g.length));
	let y = {
		cases: 0,
		filled: 0
	}, w = {
		cases: 0,
		filled: 0
	}, T = (e, t) => {
		let n = e ? y : w;
		n.cases++, t && n.filled++;
	}, E = 0, ee = 0, te = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Set(), re = () => {
		if (e.isCancelled?.()) throw Error("cancelled by user");
	}, M = (t, r, a) => {
		let s = {
			ts: (/* @__PURE__ */ new Date()).toISOString(),
			phase: t,
			featureId: r,
			message: a
		};
		o.push(s), e.onEvent?.(s), e.onMetrics?.({
			...i,
			passesPerFeature: { ...i.passesPerFeature },
			elapsedMs: Date.now() - n
		});
	}, ie = (e, t) => {
		r || (r = !0, M(e, t, "parse-gate unavailable (CSP) — check skipped"));
	}, ae = (e, t, n) => {
		for (let r of n) c.push(r), M(e, t, r);
	}, N = e.rawPrompt ?? e.prompt, oe = (e) => e == null ? "" : ` (line ${e})`;
	for (let e of Ip(N)) s.push(e), e.partial ? M("encode", null, `partially deferred: ${e.clause ?? e.item}${oe(e.line)} — ${e.capability} (0 tok)`) : M("encode", null, `deferred: "${e.item}" requires ${e.capability} — out of Tier 1 scope${oe(e.line)}`);
	M("encode", null, "encoding prompt into feature-coded spec");
	let P = await e.llm.encodeFeatures(e.encodePrompt ?? e.prompt, void 0, { temperature: 0 });
	v(P), b(P);
	let F = S(P);
	for (let n = 0; F.length && n < t.gateRounds; n++) {
		let t = x(F, P.features.map((e) => e.id));
		if (!t.length) break;
		M("gate", null, `round ${n + 1}: repairing ${t.join(", ")} (${F.length} problems)`);
		let r = await e.llm.repairFeatures(P, t, F);
		for (let e of r) {
			let t = P.features.findIndex((t) => t.id === e.id);
			t >= 0 && (P.features[t] = e);
		}
		v(P), b(P), F = S(P);
	}
	M("gate", null, F.length ? `spec gate exhausted with ${F.length} unresolved problems` : "spec gate clean");
	{
		let t = await Mu(ju(P));
		ae("encode", null, [Nu(t, Pu(t, e.priorSpecHashes))]);
	}
	let I = h(P.features), L = [], se = /* @__PURE__ */ new Map(), ce = /* @__PURE__ */ new Map(), le = new Set((e.lessons ?? []).map((e) => e.classKey)), ue = e.onLesson, de = (e) => {
		le.add(e.classKey), ue?.(e);
	};
	e = {
		...e,
		onLesson: de
	};
	let fe = async (n, r) => {
		let o = null, c, l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = au(P, n), h = ou(f, n);
		f = h.plan, h.injected && M("ir", n.id, `plan: injected class-anchor case "${h.injected.name}" (from owned stub)`);
		let _ = [];
		for (let e of f.cases) {
			let t = Ip(e.license).map((t) => {
				let n = Fp(N, e.license), r = {
					...t,
					item: e.license.slice(0, 80)
				};
				return n == null ? delete r.line : r.line = n, r;
			}), r = t.filter((e) => !e.partial), i = t.filter((e) => e.partial);
			if (r.length) {
				for (let e of r) s.push(e), M("ir", n.id, `deferred: "${e.item}" requires ${e.capability} — out of Tier 1 scope${oe(e.line)}`);
				F.push(`${n.id}: case "${e.name}" deferred — requires ${r[0].capability}`);
				continue;
			}
			for (let e of i) s.push(e), M("ir", n.id, `partially deferred: ${e.clause ?? e.item}${oe(e.line)}`);
			_.push(e);
		}
		if (f = {
			...f,
			cases: _
		}, !f.cases.length) return F.push(`${n.id}: abandoned — all planned cases deferred (out of Tier 1 scope)`), M("ir", n.id, "abandoned — all planned cases deferred"), {
			status: "skipped",
			reason: "all planned cases out-of-scope"
		};
		let v = dm(f, n.edgeCases);
		i.templatedCases += v.templated, M("ir", n.id, `plan: ${f.cases.length} cases (${v.templated} substrate-templated, ${v.holes.length} model draws)`);
		for (let e of v.events) M("ir", n.id, e);
		if (v.templated === 0) {
			let e = zu(f.cases, n.edgeCases);
			e >= 1 && ae("ir", n.id, [Iu(e)]);
		}
		for (let t of f.cases) a.push({
			caseName: t.name,
			kind: t.kind,
			license: t.license,
			source: t.source,
			featureId: n.id,
			featureDescription: n.description,
			prompt: e.prompt
		});
		let y = {
			imports: f.imports.map((e) => ({
				...e,
				symbols: [...e.symbols]
			})),
			cases: v.cases.map((e) => ({ ...e }))
		}, b = cu(f, n), x = gm(n, I), S = 0;
		for (; S < x;) {
			if (S++, S > 1) {
				let e = ou(au(P, n), n), t = e.plan.cases.filter((t) => _.some((e) => e.name === t.name) || t.name === e.injected?.name), r = {
					...e.plan,
					cases: t
				}, a = dm(r, n.edgeCases), o = Math.max(0, a.templated - v.templated);
				i.templatedCases += o, f = r, v = a, b = cu(f, n);
				for (let e of a.cases) y.cases.some((t) => Rp(t.name, e.name)) || y.cases.push({ ...e });
				M("ir", n.id, vm(r.cases.length, a.templated));
			}
			let t = v.holes.filter((e) => !y.cases.some((t) => Rp(t.name, e.name))).sort((e, t) => !g.some((t) => Rp(t, e.name)) - +!g.some((e) => Rp(e, t.name)));
			for (let r = 0; r < t.length; r += 3) {
				re();
				let a = t.slice(r, r + 3);
				for (let e of a) u.set(e.name, (u.get(e.name) ?? 0) + 1);
				M("ir", n.id, fm(a.map((e) => e.name)));
				let o = "";
				{
					let t = a.find((e) => !e.signature || e.kind === "edge");
					if (t) {
						let r = Sl({
							spec: P,
							feature: n,
							parts: y,
							stubs: n.stubs,
							lessons: e.lessons ?? [],
							siblingParts: ce,
							target: t.name,
							stage: "fill",
							conceptText: m.get(n.id) ?? null,
							signature: t.signature ? {
								name: t.signature.name,
								params: t.signature.params.map((e) => e.type),
								returnType: t.signature.returnType
							} : null
						});
						M("ir", n.id, r.logLine), o = Cl(r), i.superbufferDraws++, r.templates.length;
					}
				}
				let s = a.map((e) => ({
					name: e.name,
					kind: e.kind,
					errors: [
						`Fill ONLY this ${e.kind} case.`,
						e.symbol ? `Symbol under test: ${e.symbol}` : "",
						e.signature ? `Signature: ${e.signature.name}(${e.signature.params.map((e) => `${e.name}: ${e.type}`).join(", ")}): ${e.signature.returnType}` : "",
						e.source === "edge" ? `Edge text (license): ${e.license}` : "",
						o,
						"Prior case bodies withheld. Assert behavior — no existence-only checks."
					].filter(Boolean)
				}));
				try {
					let t = [];
					i.permBatches++;
					for (let r = 0; r < Em.length; r++) {
						let o = Em[r];
						re(), i.permutationDraws++, i.permCandidates++, i.irGenAttempts++;
						for (let e of a) l.set(e.name, (l.get(e.name) ?? 0) + 1);
						let c = await e.llm.fixTestCases(P, n, s, [], y.imports, {
							temperature: o,
							candidate: {
								n: r + 1,
								k: Em.length
							}
						}), u = Bp(a.map((e) => ({
							name: e.name,
							kind: e.kind
						})), c.cases);
						i.mechanicalFixes += u.unwrapFixes;
						let d = 0, f = 0, p = [];
						for (let t = 0; t < u.cases.length; t++) {
							let r = u.cases[t], o = a[t], s = r.body, c = Cd([{
								name: o.name,
								body: s
							}])[0];
							if (c) {
								let t = bp(s, c.error);
								t && (s = t.body, i.mechanicalFixes++, e.onLesson?.(Wp(`ir-syntax|${t.token}`, c.error, `${t.via} repair of case body (${t.token})`)), M("ir", n.id, `case "${o.name}" healed via ${t.via} (${t.token}, 0 tok)`));
							}
							if (su(s, b).length || !cp(s)) {
								f++;
								continue;
							}
							d++, p.push({
								name: o.name,
								kind: o.kind,
								body: s,
								clade: Wl({
									name: o.name,
									kind: o.kind,
									body: s
								}, o.symbol)
							});
						}
						t.push({
							value: p,
							temp: o,
							score: d,
							findings: f,
							label: `${d}/${a.length} passing`
						});
					}
					if (t.length) {
						let r = jm(t);
						if (i.permutationWins++, r.picked.score > 0 && i.permImproved++, o && r.picked.score > 0) {
							i.superbufferWins++;
							let t = wl({ caseName: a[0]?.name }), o = (te.get(t) ?? 0) + 1;
							if (te.set(t, o), Tl(o)) {
								let i = El({
									patternKey: t,
									featureId: n.id,
									wins: o,
									stubSketch: n.stubs[0]?.content,
									caseBody: r.picked.value[0]?.body,
									source: "in-run-win"
								});
								M("ir", n.id, Dl(i)), e.onCladeCandidate?.(i);
							}
						}
						if (M("ir", n.id, Mm(r)), r.picked.score > 0) {
							for (let e of r.picked.value) y.cases.some((t) => Rp(t.name, e.name)) || (y.cases.push(e), M("ir", n.id, `case "${e.name}" filled by model`));
							for (let e of a) {
								if (y.cases.some((t) => Rp(t.name, e.name))) continue;
								let t = Gl({
									name: e.name,
									kind: e.kind,
									body: "",
									clade: Wl({
										name: e.name,
										kind: e.kind,
										body: ""
									}, e.symbol)
								});
								if (t && cp(t) && !su(t, b).length) {
									y.cases.push({
										name: e.name,
										kind: e.kind,
										body: t,
										clade: Wl({
											name: e.name,
											kind: e.kind,
											body: t
										}, e.symbol)
									}), i.mechanicalFixes++, M("ir", n.id, `case "${e.name}" rebound via clade (0 tok)`);
									continue;
								}
								let r = Au("unparseable", "");
								F.push(`${n.id}: case "${e.name}" ${r} (coverage reduced)`), M("ir", n.id, `case "${e.name}" ${r} (coverage reduced)`);
							}
						}
					}
				} catch (e) {
					M("ir", n.id, `per-case fill failed for [${a.map((e) => `"${e.name}"`).join(", ")}]: ${e instanceof Error ? e.message : String(e)}`);
				}
			}
			if (y.cases.length > 0) break;
		}
		let w = new Set(y.cases.map((e) => e.name)), T = f.cases.filter((e) => !w.has(e.name)), D = null;
		if (T.length) {
			M("ir", n.id, fm(T.map((e) => e.name), "fallback"));
			for (let e of T) d.set(e.name, (d.get(e.name) ?? 0) + 1);
			for (let r = 0; r < t.irAttempts; r++) {
				re();
				for (let e of T) l.set(e.name, (l.get(e.name) ?? 0) + 1);
				let t = await e.llm.generateTests(P, n, `Plan-bound fallback. Required cases: ${f.cases.map((e) => `${e.kind}:${e.name}`).join(", ")}`, { attempt: r + 1 });
				if (t.parts?.cases.length) {
					for (let e of t.parts.cases) {
						let t = f.cases.find((t) => Rp(t.name, e.name));
						if (!t) continue;
						let r = e.body, a = zp(r);
						if (a.unwrapped && (r = a.body, i.mechanicalFixes++), !cp(r)) {
							let e = bd(r);
							e && (F.push(`${n.id}: case "${t.name}" dropped — ${e} (coverage reduced)`), M("ir", n.id, `case "${t.name}" dropped — ${e} (coverage reduced)`), w.add(t.name));
							continue;
						}
						su(r, b).length || w.has(t.name) || (y.cases.push({
							...e,
							name: t.name,
							kind: t.kind,
							body: r
						}), w.add(t.name));
					}
					if (t.parts.imports.length && (y.imports = f.imports), !f.cases.some((e) => !w.has(e.name))) break;
				} else if (t.content && !C(t.content).length && !Sd(t.content)) {
					D = t.content;
					break;
				}
				if (!T.some((e) => !w.has(e.name))) break;
			}
		}
		if (D) {
			if (e.runSuite) {
				let t = Vd(await e.runSuite(Bd(P), {
					path: n.testFile,
					content: D
				}));
				if (M("ir", n.id, Hd(t)), !t.isRed) return M("ir", n.id, "born-red: all-vacuous fixture suite — freeze refused (assert observable behavior)"), {
					status: "deferred",
					reason: "born-red vacuous suite"
				};
			}
			return L.push({
				path: n.testFile,
				content: D
			}), se.set(n.id, D), M("ir", n.id, `frozen suite ${n.testFile} (fixture fallback)`), { status: "frozen" };
		}
		let O = Cd(y.cases);
		if (O.length) {
			M("ir", n.id, `syntax — ${O.length} broken case(s) pinpointed`);
			for (let t of O) {
				let r = y.cases.findIndex((e) => Rp(e.name, t.name));
				if (r < 0) continue;
				let a = bp(y.cases[r].body, t.error);
				a && (y.cases[r] = {
					...y.cases[r],
					body: a.body
				}, i.mechanicalFixes++, e.onLesson?.(Wp(`ir-syntax|${a.token}`, t.error, `${a.via} repair of case body (${a.token})`)), M("ir", n.id, `case "${t.name}" healed via ${a.via} (${a.token}, 0 tok)`));
			}
			if (O = Cd(y.cases), O.length) {
				for (let e of O) {
					let t = y.cases.find((t) => Rp(t.name, e.name))?.body ?? "";
					if (Pf(e.error) || !t.trim()) {
						if (Bl(e.name)) {
							let t = Vl(e.name), r = y.cases.findIndex((t) => Rp(t.name, e.name));
							if (r >= 0 && cp(t) && !su(t, b).length) {
								y.cases[r] = {
									...y.cases[r],
									body: t,
									clade: Wl({
										name: e.name,
										kind: y.cases[r].kind,
										body: t
									}, e.name)
								}, i.templatedCases++, i.mechanicalFixes++, M("ir", n.id, `case "${e.name}" filled via ${Nl} (0 tok, empty-draw)`);
								continue;
							}
						}
						M("ir", n.id, `case "${e.name}" ${Nf(1)} — skipped failure stack`);
						continue;
					}
					let r = t.replace(/\s+/g, " ").slice(0, 80), a = Hm(p, {
						featureId: n.id,
						caseName: e.name,
						kind: "parse",
						brokenDraw: t,
						parseError: e.error,
						snippet: r
					});
					if (p = a.state, a.pushed) M("ir", n.id, `case "${e.name}" deferred to failure stack (instance ${a.pushed.instance}/3)`);
					else {
						let r = Au(e.error, t);
						F.push(`${n.id}: case "${e.name}" ${r} (coverage reduced)`), M("ir", n.id, `case "${e.name}" ${r} (coverage reduced)`);
					}
				}
				for (; p.queue.some((e) => e.featureId === n.id);) {
					re();
					let t = Um(p);
					p = t.state;
					let r = t.entry;
					if (!r || r.featureId !== n.id) {
						r && (p = Hm(p, r).state);
						break;
					}
					try {
						let t = Sl({
							spec: P,
							feature: n,
							parts: y,
							stubs: n.stubs,
							lessons: e.lessons ?? [],
							siblingParts: ce,
							target: r.caseName,
							stage: "fill",
							conceptText: m.get(n.id) ?? null,
							findingEvidence: qm(r)
						});
						M("ir", n.id, t.logLine), l.set(r.caseName, (l.get(r.caseName) ?? 0) + 1);
						let a = y.cases.find((e) => Rp(e.name, r.caseName));
						if (!a) continue;
						let o = await e.llm.fixTestCases(P, n, [{
							name: a.name,
							kind: a.kind,
							errors: [qm(r), Cl(t)]
						}], [], y.imports, {
							temperature: Qm[Qm.length - 1],
							attempt: r.instance
						});
						i.irGenAttempts++;
						let s = Bp([{
							name: a.name,
							kind: a.kind
						}], o.cases);
						i.mechanicalFixes += s.unwrapFixes;
						let c = s.cases[0]?.body ?? "", u = Cd([{
							name: a.name,
							body: c
						}])[0];
						if (u) {
							let e = bp(c, u.error);
							e && (c = e.body, i.mechanicalFixes++);
						}
						let d = y.cases.findIndex((e) => Rp(e.name, r.caseName));
						if (d >= 0 && cp(c) && !Cd([{
							name: a.name,
							body: c
						}]).length && !su(c, b).length) y.cases[d] = {
							...y.cases[d],
							body: c
						}, M("ir", n.id, `case "${r.caseName}" warm-repaired from failure stack`);
						else {
							let e = Km({
								oraclePass: !0,
								warmRedraw: !0
							});
							F.push(`${n.id}: case "${r.caseName}" ${e} (coverage reduced)`), M("ir", n.id, `case "${r.caseName}" ${e} (coverage reduced)`), y = {
								...y,
								cases: y.cases.filter((e) => !Rp(e.name, r.caseName))
							};
						}
					} catch {
						let e = Km({
							oraclePass: !0,
							warmRedraw: !0
						});
						F.push(`${n.id}: case "${r.caseName}" ${e} (coverage reduced)`), M("ir", n.id, `case "${r.caseName}" ${e} (coverage reduced)`), y = {
							...y,
							cases: y.cases.filter((e) => !Rp(e.name, r.caseName))
						};
					}
				}
				if (O = Cd(y.cases), O.length) {
					let e = new Set(O.map((e) => e.name));
					y = {
						...y,
						cases: y.cases.filter((t) => !e.has(t.name) && cp(t.body))
					};
				}
			}
		}
		for (let e of f.cases.filter((e) => !y.cases.some((t) => t.name === e.name))) {
			let t = pm(e.name, l.get(e.name) ?? 0, u.get(e.name) ?? 0, d.get(e.name) ?? 0);
			F.push(`${n.id}: ${t}`), M("ir", n.id, t);
		}
		if (!y.cases.length) {
			let e = mm({
				frozenByFeature: se,
				lessonKeys: le,
				irPartsByFeature: ce
			});
			return M("ir", n.id, _m({
				frozenCount: e.frozenCount,
				siblingCaseCount: e.siblingCaseCount
			})), {
				status: "deferred",
				reason: `fill exhaustion (cycles=${S}, floor=${x}, metaloop=${r})`
			};
		}
		let k = ne(n, y.imports, y.cases), A = C(k), j = A.length ? null : Sd(k);
		if (!A.length && !j) {
			let e = y.cases.filter((e) => bd(e.body));
			if (e.length) {
				for (let t of e) {
					let e = bd(t.body);
					F.push(`${n.id}: case "${t.name}" dropped — ${e} (coverage reduced)`), M("ir", n.id, `case "${t.name}" dropped — ${e} (coverage reduced)`);
				}
				y = {
					imports: y.imports,
					cases: y.cases.filter((e) => !bd(e.body))
				}, k = ne(n, y.imports, y.cases), y.cases.length || (j = "dynamic-eval: all cases rejected (runtime code synthesis)");
			}
		}
		if (!A.length && j) {
			let e = im(k, j);
			e && !Sd(e.content) && (k = e.content, j = null, i.mechanicalFixes++, M("ir", n.id, `pre-freeze delimiter oracle heal (${e.classKey}, ${e.edits} edit${e.edits === 1 ? "" : "s"}, 0 tok)`));
		}
		if (A.length || j) {
			let e = mm({
				frozenByFeature: se,
				lessonKeys: le,
				irPartsByFeature: ce
			});
			return M("ir", n.id, `IR suite invalid (${A.length || 1} shape/syntax finding) — ${_m({
				frozenCount: e.frozenCount,
				siblingCaseCount: e.siblingCaseCount
			})}`), {
				status: "deferred",
				reason: "suite failed validation"
			};
		}
		if (o = k, c = {
			...y,
			cases: y.cases.map((e) => ({
				...e,
				clade: e.clade ?? Wl(e)
			}))
		}, e.runSuite && c.cases.length > 0) {
			let t = Bd(P), r = await e.runSuite(t, {
				path: n.testFile,
				content: o
			}), a = Vd(r);
			if (!a.isRed) {
				let s = new Set(c.cases.filter((e) => !r.failures.some((t) => t.name.includes(e.name))).map((e) => e.name)), l = c.cases.filter((e) => s.has(e.name)).map((e) => ({
					name: e.name,
					kind: e.kind,
					errors: [Ud]
				}));
				if (l.length) {
					M("ir", n.id, `born-red: ${l.length} vacuous case(s) → surgery (${Ud})`);
					try {
						let s = Bp(l, (await e.llm.fixTestCases(P, n, l, [], c.imports, { purpose: `born-red surgery: ${n.id}` })).cases);
						i.mechanicalFixes += s.unwrapFixes;
						let u = c.cases.map((e) => {
							let t = l.findIndex((t) => Rp(t.name, e.name));
							return t >= 0 && s.cases[t] ? {
								...e,
								...s.cases[t],
								name: l[t].name,
								kind: l[t].kind,
								clade: e.clade
							} : e;
						}), d = ne(n, c.imports, u);
						!C(d).length && !Sd(d) && (c = {
							imports: c.imports,
							cases: u
						}, o = d, k = d, i.irSurgeries++, r = await e.runSuite(t, {
							path: n.testFile,
							content: o
						}), a = Vd(r));
					} catch (e) {
						M("ir", n.id, `born-red surgery failed: ${e instanceof Error ? e.message : String(e)}`);
					}
				}
			}
			if (M("ir", n.id, Hd(a)), !a.isRed) return M("ir", n.id, "born-red: suite still vacuous after surgery — freeze refused"), {
				status: "deferred",
				reason: "born-red vacuous suite"
			};
		}
		let ie = Kl(c.cases);
		return E += ie.schemad, ee += ie.freeform, i.cladeRatio = `${E}:${ee}`, L.push({
			path: n.testFile,
			content: o
		}), se.set(n.id, o), c && ce.set(n.id, c), M("ir", n.id, `frozen suite ${n.testFile} (clades ${ie.schemad}:${ie.freeform}; aggregate ${i.cladeRatio})`), { status: "frozen" };
	}, R = /* @__PURE__ */ new Map(), pe = /* @__PURE__ */ new Map(), z = (e) => {
		let t = (R.get(e) ?? 0) + 1;
		return R.set(e, t), t;
	}, B = (e) => {
		pe.set(e, mm({
			frozenByFeature: se,
			lessonKeys: le,
			irPartsByFeature: ce
		}));
	}, me = (e) => {
		let t = pe.get(e);
		return !t || hm(t, mm({
			frozenByFeature: se,
			lessonKeys: le,
			irPartsByFeature: ce
		}));
	}, he = [];
	for (let e of I) re(), z(e.id), B(e.id), (await fe(e, 1)).status === "deferred" && he.push(e.id);
	let ge = [];
	if (he.length) {
		let e = Tm(he, P.features);
		M("ir", null, ym(e));
		for (let t of e) {
			re();
			let e = I.find((e) => e.id === t);
			if (e) {
				if (!me(t)) {
					M("ir", t, xm()), ge.push(t);
					continue;
				}
				z(t), B(t), (await fe(e, 2)).status !== "frozen" && ge.push(t);
			}
		}
	}
	let _e = [];
	if (ge.length) {
		let e = Tm(ge, P.features);
		M("ir", null, bm(e));
		for (let t of e) {
			re();
			let e = I.find((e) => e.id === t);
			if (!e) {
				_e.push(t);
				continue;
			}
			if (!me(t)) {
				M("ir", t, xm()), _e.push(t);
				continue;
			}
			z(t), B(t), (await fe(e, 3)).status !== "frozen" && _e.push(t);
		}
	}
	for (let e of _e) {
		F.some((t) => t.startsWith(`${e}: no-coverage`)) || F.push(Sm(e)), M("ir", e, "no-coverage — abandoned after metaloop 3");
		for (let t of P.features) {
			if (!t.deps.includes(e)) continue;
			let n = Cm(t.id, e);
			F.some((e) => e === n) || F.push(n), M("ir", t.id, `uses ${e} — dependency uncovered`);
		}
	}
	let V = /* @__PURE__ */ new Map();
	for (let t of I) {
		re();
		let n = se.get(t.id);
		if (n == null) continue;
		let r = t.deps.flatMap((e) => P.features.find((t) => t.id === e)?.files ?? []).map((e) => V.get(e)).filter((e) => e != null);
		if (typeof e.llm.drawConcept == "function" && !m.has(t.id)) try {
			let n = yl(t, P), r = await e.llm.drawConcept(n, t, {
				temperature: 1.1,
				purpose: `concept: ${t.id}`
			});
			r?.trim() && (m.set(t.id, r.trim()), i.conceptDraws++, M("build", t.id, xl(t.id, r.trim().length)));
		} catch (e) {
			M("build", t.id, `concept draw failed: ${e instanceof Error ? e.message : String(e)}`);
		}
		let a = [...V.values()].filter((e) => !t.files.includes(e.path)), o = Sl({
			spec: P,
			feature: t,
			parts: ce.get(t.id) ?? null,
			stubs: t.stubs,
			lessons: e.lessons ?? [],
			siblingParts: ce,
			siblingImpls: a,
			target: `build|${t.id}`,
			stage: "build",
			conceptText: m.get(t.id) ?? null,
			signature: t.exports[0] ? {
				name: t.exports[0].symbol,
				params: [],
				returnType: "unknown"
			} : null
		});
		M("build", t.id, o.logLine), i.superbufferDraws++;
		let s = await e.llm.generateImplementation(P, t, n, r, {
			context: Cl(o),
			purpose: `build: ${t.files.join(", ")}`
		}), c = _(s, t);
		c.length && M("build", t.id, `boundary violations dropped: ${c.join("; ")}`);
		let l = s.filter((e) => t.files.includes(e.path)), u = [...V.values()], d = od(l, u, "build");
		for (let e of d.rejected) M("build", t.id, `build draw rejected: ${e.reason} in ${e.path}`);
		for (let n of d.ok) {
			let r = await vd(n, [...u.filter((e) => e.path !== n.path), n]);
			if (r.ok && r.gateUnavailable && ie("build", t.id), !r.ok) {
				i.parsePoisonIncidents++, M("build", t.id, r.event), e.onLesson?.(Wp(yd(n.path, r.message), r.message, "program-parse rejection — incumbent kept"));
				continue;
			}
			V.set(n.path, n), u.push(n);
		}
		let f = t.files.map((e) => V.get(e)).filter((e) => e != null);
		if (f.length) {
			let e = mf(f, t.stubs);
			for (let n of e.fixes) M("build", t.id, `export-conformance: ${n.note} (0 tok)`), i.mechanicalFixes++, i.substrateFixes++;
			for (let t of e.files) V.set(t.path, t);
		}
		M("build", t.id, `built ${t.files.filter((e) => V.has(e)).length}/${t.files.length} owned files`);
	}
	let H = /* @__PURE__ */ new Set(), U = 0;
	for (let e of I) se.has(e.id) && e.files.length !== 0 && (U += 1, e.files.filter((e) => V.has(e)).length === 0 && (H.add(e.id), M("build", e.id, `build-failed: 0/${e.files.length} owned files — RHA ladder skipped`), F.push(`${e.id}: build-failed (0/${e.files.length} owned files)`)));
	let W = U > 0 && H.size === U;
	if (W) {
		let e = I.reduce((e, t) => e + (se.has(t.id) ? t.files.length : 0), 0);
		M("build", null, `build phase failed: 0/${e} files — RHA skipped`), F.push(`build phase failed: 0/${e} files — RHA skipped`);
	}
	let G = () => {
		let e = [];
		for (let t of I) for (let n of t.stubs) e.push(V.get(n.path) ?? n);
		return e;
	}, ve = (e) => e.deps.flatMap((e) => P.features.find((t) => t.id === e)?.files ?? []).map((e) => V.get(e)).filter((e) => e != null);
	if (e.runSuite && !W) {
		let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), a = (e, t) => e[0]?.crash ? `suite crashed: ${e[0].message.slice(0, 160)}` : `${t - e.length}/${t} passing`, o = (e, t, n) => (t.crashed ? [{
			name: "__suite__",
			message: t.crashed,
			crash: !0
		}] : t.failures.map((e) => ({
			name: e.name,
			message: e.message
		}))).map((t) => {
			let i = Lf(t.name, t.message), a = "crash" in t && !!t.crash;
			if (a && !i.detail.file) {
				let a = id(G());
				a.length === 1 && (i.detail.file = a[0].path, i.kind = "transpile", i.classKey = `transpile|${a[0].path}`);
				let o = Ad(G(), {
					path: e.testFile,
					content: n
				}, t.message);
				if (o.file) i.detail.file = o.file, a.some((e) => e.path === o.file) && (i.kind = "transpile", i.classKey = `transpile|${o.file}`);
				else if (o.miss) {
					let a = {
						path: e.testFile,
						content: n
					}, s = G(), c = Eu(s, a), l = !Du(t.message), u = l ? [] : Fd(s, a), d = !l && r.has(c) ? c : void 0;
					!l && !d && r.add(c), ae("rha", e.id, Ou({
						miss: o.miss,
						crashMessage: t.message,
						seams: d ? [] : u,
						programHash: d ? void 0 : c,
						suppressSeams: l,
						seamRefHash: d
					}));
					let f = Pd(s, a, t.message, null);
					f && (M("rha", e.id, f.event), f.pair && (i.detail.file = f.pair[0]));
				}
			}
			return {
				...t,
				crash: a,
				cls: i
			};
		}), s = (e, t, n) => {
			for (let r of e) {
				if (r.path === n) {
					se.set(t, r.content);
					let e = L.findIndex((e) => e.path === n);
					e >= 0 && (L[e] = {
						path: n,
						content: r.content
					});
				} else V.set(r.path, {
					path: r.path,
					content: r.content
				});
				i.mechanicalFixes++, i.substrateFixes++, d(r.classKey, "fixed");
				let e = r.note.replace(/\s+/g, " ").trim().slice(0, 120);
				l.push({
					classKey: r.classKey,
					editShape: e,
					afterSnippet: r.content.slice(0, 240),
					path: r.path
				});
			}
		}, c = (t, n, r, i) => {
			let a = {
				path: n,
				content: r
			}, o = Pd(G(), a, i, im);
			if (!o || (M("rha", t, o.event), !o.fixes || !o.fixes.length)) return !1;
			let c = `boundary-fault|${o.pair ? o.pair.join("⨝") : ""}`;
			return s(o.fixes.map((e) => ({
				...e,
				classKey: c
			})), t, n), M("rha", t, `substrate: ${c} → fixed (0 tok)`), e.onLesson?.(Wp(c, i, `boundary seam-heal ${o.pair?.join(" ⨝ ") ?? ""}`)), !0;
		}, u = (e) => {
			let t = 0;
			for (let [r, i] of [...n]) {
				if (i.sig !== e) continue;
				n.delete(r);
				let a = F.findIndex((e) => e === `${r}: crash|unattributed`);
				a >= 0 && F.splice(a, 1), M("auth", r, `unparked — delimiter oracle cleared ${e}`), t++;
			}
			return t;
		}, h = (e, t, n, r) => {
			let i = 0;
			for (let n of e) {
				if (n === t) continue;
				let e = I.find((e) => e.id === n), a = e ? se.get(n) : void 0;
				if (!e || a == null) continue;
				let o = im(a, r);
				o && (s([{
					path: e.testFile,
					content: o.content,
					note: `propagated frozen-suite spot-heal (${o.classKey}) to ${e.testFile}`,
					classKey: `regex-literal|${r.slice(0, 40)}`
				}], n, e.testFile), M("rha", n, `frozen-suite spot-heal: ${e.testFile} (delimiter:${o.classKey}, ${o.edits} edit${o.edits === 1 ? "" : "s"}, 0 tok)`), M("ir", n, "suite re-frozen after quarantine spot-heal — parses clean"), i++);
			}
			return i;
		}, g = async (t, n) => {
			let a = n[0], o = I.find((e) => e.id === a), l = o ? se.get(o.id) : void 0;
			if (!o || l == null) return !1;
			let d = await e.runSuite(G(), {
				path: o.testFile,
				content: l
			});
			if (!d.crashed) return !1;
			let p = Lf("__suite__", d.crashed);
			if (!p.detail.file) {
				let e = Ad(G(), {
					path: o.testFile,
					content: l
				}, d.crashed);
				if (e.file) p.detail.file = e.file;
				else if (e.miss) {
					let n = {
						path: o.testFile,
						content: l
					}, i = G(), a = Eu(i, n), s = !Du(d.crashed), f = s ? [] : Fd(i, n), p = !s && r.has(a) ? a : void 0;
					if (!s && !p && r.add(a), ae("rha", null, Ou({
						miss: e.miss,
						crashMessage: d.crashed,
						seams: p ? [] : f,
						programHash: p ? void 0 : a,
						suppressSeams: s,
						seamRefHash: p
					})), c(o.id, o.testFile, l, d.crashed)) return u(t), !0;
				}
			}
			let m = {
				path: o.testFile,
				content: l
			};
			i.substrateAttempts++;
			let g = ip(p, G(), m, P);
			f(p.classKey, g);
			let _;
			if (g.status === "fixed" && g.fix) _ = g.fixes?.length ? g.fixes : [g.fix];
			else {
				g.status === "refused" ? i.substrateRefusals++ : (g.status === "cataloged" || g.status === "catalog-drift" || g.status === "no-handler") && (i.substrateNoHandler++, M("rha", null, `substrate: ${p.classKey} → ${Qf(g)} (0 tok)`), g.status === "catalog-drift" && ae("rha", null, [xf(p.message)]));
				let e = [{
					path: o.testFile,
					content: l
				}];
				if (p.detail.file && p.detail.file !== o.testFile) {
					let t = G().find((e) => e.path === p.detail.file);
					t && e.push({
						path: t.path,
						content: t.content
					});
				}
				let t = [];
				for (let n of e) {
					let e = im(n.content, d.crashed);
					e && e.content !== n.content && t.push({
						path: n.path,
						content: e.content,
						note: `delimiter oracle last-sweep (${e.classKey}, ${e.edits} edit${e.edits === 1 ? "" : "s"}) on ${n.path}`,
						classKey: p.classKey
					});
				}
				if (!t.length) return M("rha", null, `crash quarantine diagnosis: ${p.classKey} → ${g.status}(${g.reason ?? ""})`), !1;
				_ = t;
			}
			if (p.kind === "duplicate-decl" || p.kind === "regex-literal" || p.kind === "transpile" || p.kind === "crash") {
				let e = G().map((e) => {
					let t = _.find((t) => t.path === e.path);
					return t ? {
						path: e.path,
						content: t.content
					} : e;
				});
				for (let t of _) e.some((e) => e.path === t.path) || (e = [...e, {
					path: t.path,
					content: t.content
				}]);
				let t = !1;
				if (p.kind === "duplicate-decl") {
					let n = Od(e);
					n && /has already been declared/i.test(n) && (t = !0);
					for (let n of _) if (n.path !== o.testFile && Td(e, n.path)) {
						t = !0;
						break;
					}
				} else for (let n of _) if (n.path !== o.testFile && Td(e, n.path)) {
					t = !0;
					break;
				}
				if (t) return i.substrateRefusals++, M("rha", null, `crash quarantine diagnosis: ${p.classKey} → refused(probe-failed)`), !1;
			}
			s(_, o.id, o.testFile);
			let v = _.find((e) => e.path === o.testFile), y = v != null;
			y && (M("rha", o.id, `frozen-suite spot-heal: ${o.testFile} (delimiter:${p.classKey.split("|")[0]}, 0 tok)`), M("ir", o.id, "suite re-frozen after quarantine spot-heal — parses clean"));
			for (let t of _) e.onLesson?.(Wp(t.classKey, p.message, t.note));
			return M("rha", null, `crash quarantine diagnosis: ${p.classKey} → fixed (0 tok)`), y && h(n, o.id, v, d.crashed), u(t), !0;
		}, v = async () => {
			let t = /* @__PURE__ */ new Map();
			for (let n of I) {
				let r = se.get(n.id);
				if (r == null) continue;
				re();
				let i = await e.runSuite(G(), {
					path: n.testFile,
					content: r
				});
				if (!i.crashed) continue;
				let a = kf(i.crashed);
				t.set(a, [...t.get(a) ?? [], n.id]);
			}
			for (let [e, n] of t) n.length < 2 || (M("rha", null, `crash quarantine: ${e} across ${n.length} features — ladders frozen`), await g(e, n));
		};
		await v();
		let y = async () => {
			for (let [t] of [...n]) {
				let r = I.find((e) => e.id === t), i = r ? se.get(t) : void 0;
				if (!r || i == null) continue;
				let a = await e.runSuite(G(), {
					path: r.testFile,
					content: i
				});
				!a.crashed && a.failures.length === 0 && (n.delete(t), M("auth", t, "unparked — shared artifact change cleared crash"));
			}
		};
		for (let r of I) {
			let l = se.get(r.id);
			if (l == null || n.has(r.id) || H.has(r.id)) continue;
			let d = ce.get(r.id) ?? null, h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Map(), b = !1, x = 0, S = !1, w = 0, E = /* @__PURE__ */ new Map(), ee = "", N = Om(), oe = 0, I = "";
			{
				re();
				let t = await e.runSuite(G(), {
					path: r.testFile,
					content: l
				});
				if (w = t.total, !t.crashed && t.failures.length === 0) {
					i.passesPerFeature[r.id] = 0, M("auth", r.id, "converged in 0 passes");
					continue;
				}
				if (t.crashed) {
					let a = o(r, t, l)[0]?.cls;
					if (a && Df(a.kind)) {
						let u = {
							path: r.testFile,
							content: l
						};
						if (!Af(a, G(), u)) {
							i.substrateAttempts++;
							let d = ip(a, G(), u, P);
							if (f(a.classKey, d), d.status === "fixed" && d.fix) {
								let t = d.fixes?.length ? d.fixes : [d.fix], n = !0;
								if (a.kind === "duplicate-decl") {
									let e = G().map((e) => {
										let n = t.find((t) => t.path === e.path);
										return n ? {
											path: e.path,
											content: n.content
										} : e;
									}), r = Od(e);
									r && /has already been declared/i.test(r) && (n = !1);
									for (let r of t) if (Td(e, r.path)) {
										n = !1;
										break;
									}
								}
								if (n) {
									s(t, r.id, r.testFile), l = se.get(r.id) ?? l;
									for (let n of t) {
										ee = `substrate: ${n.note}`;
										let t = /delimiter oracle/.test(n.note) ? " [delimiter oracle heal]" : "";
										M("rha", r.id, `substrate: ${a.classKey} → fixed (0 tok)${t}`), e.onLesson?.(Wp(n.classKey, a.message, n.note));
									}
									let n = await e.runSuite(G(), {
										path: r.testFile,
										content: l
									});
									if (!n.crashed && n.failures.length === 0) {
										i.passesPerFeature[r.id] = 0, M("auth", r.id, "converged in 0 passes"), await y();
										continue;
									}
								} else i.substrateRefusals++;
							} else d.status === "refused" ? (i.substrateRefusals++, M("rha", r.id, `substrate: ${a.classKey} → refused(${d.reason ?? "unproven"}) (0 tok)`)) : (d.status === "cataloged" || d.status === "catalog-drift" || d.status === "no-handler") && (i.substrateNoHandler++, M("rha", r.id, `substrate: ${a.classKey} → ${Qf(d)} (0 tok)`), d.status === "catalog-drift" && ae("rha", r.id, [xf(a.message)]));
							let p = await e.runSuite(G(), {
								path: r.testFile,
								content: l
							});
							if (!Af(o(r, p, l)[0]?.cls ?? a, G(), u)) if (c(r.id, r.testFile, l, p.crashed ?? t.crashed)) {
								l = se.get(r.id) ?? l;
								let t = await e.runSuite(G(), {
									path: r.testFile,
									content: l
								});
								if (!t.crashed && t.failures.length === 0) {
									i.passesPerFeature[r.id] = 0, M("auth", r.id, "converged in 0 passes"), await y();
									continue;
								}
							} else {
								n.set(r.id, { sig: kf(t.crashed) }), F.push(`${r.id}: crash|unattributed`), i.passesPerFeature[r.id] = 0, M("rha", r.id, "blocked-crash: parked (crash|unattributed)");
								continue;
							}
						}
					}
				}
			}
			let le = async () => {
				re();
				let t = await e.runSuite(G(), {
					path: r.testFile,
					content: l
				});
				w = t.total;
				let n = o(r, t, l), i = new Set(n.map((e) => e.cls.classKey));
				for (let [t, n] of E) !i.has(t) && ee && e.onLesson?.(Wp(t, n, ee));
				E = new Map(n.map((e) => [e.cls.classKey, e.message]));
				let s = new Set(n.map((e) => e.name));
				for (let e of s) g.set(e, (g.get(e) ?? 0) + 1);
				for (let e of [...g.keys()]) s.has(e) || g.delete(e);
				for (let e of n) h.add(`${e.name === "__suite__" ? "" : e.name + ": "}${e.message.split("\n")[0].slice(0, 160)}`);
				for (let e of n) if (e.crash) {
					let t = kf(e.message);
					O.add(`crash-sig|${t}`);
					let n = A.get(t);
					n || (n = /* @__PURE__ */ new Set(), A.set(t, n)), n.add(r.id);
				} else O.add(`${r.id}|${e.name}`);
				return M("auth", r.id, a(n, t.total)), n;
			}, ue = async (t, n) => {
				let a = _(t, r);
				a.length && M("rha", r.id, `boundary violations dropped: ${a.join("; ")}`);
				let o = t.filter((e) => r.files.includes(e.path)), s = async (t, n) => {
					let a = await vd(t, [...n.filter((e) => e.path !== t.path), t]);
					return a.ok && a.gateUnavailable && ie("rha", r.id), a.ok ? (V.set(t.path, t), !0) : (i.parsePoisonIncidents++, M("rha", r.id, a.event), e.onLesson?.(Wp(yd(t.path, a.message), a.message, "program-parse rejection — incumbent kept")), !1);
				};
				if (n?.vet) {
					let e = G().filter((e) => !o.some((t) => t.path === e.path)), t = mf(o, r.stubs);
					for (let e of t.fixes) M("rha", r.id, `export-conformance: ${e.note} (0 tok)`), i.mechanicalFixes++, i.substrateFixes++;
					let a = t.files, { ok: c, rejected: l } = od(a, e);
					for (let e of l) M("rha", r.id, `${n.label ?? "draw"} rejected: ${e.reason} in ${e.path}`);
					let u = l.length === 0, d = [];
					for (let t of c) {
						if (!await s(t, [...e, ...d])) {
							u = !1;
							continue;
						}
						d.push(t);
					}
					return u;
				}
				let c = !0;
				for (let e of o) await s(e, G()) || (c = !1);
				return c;
			}, de = (e) => e.map((e) => {
				let t = e.cls?.detail.file || r.files[0] || "", n = e.crash || e.cls?.kind === "regex-literal" || e.cls?.kind === "duplicate-decl" || e.cls?.kind === "transpile" || e.cls?.kind === "crash" && !!e.cls.detail.file, i = e.cls ? Of(e.cls) : null, a = i && !e.message.includes(i) ? `${e.message}\n${i}` : e.message;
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
			}), fe = (e) => {
				let t = [...E.entries()].filter(([t]) => t === e || t.startsWith("boundary-fault|") || t === "crash|suite").map(([, e]) => e)[0] ?? [...E.values()][0];
				if (t && c(r.id, r.testFile, l, t)) return l = se.get(r.id) ?? l, !0;
				if (t) {
					let i = {
						path: r.testFile,
						content: l
					}, a = Rd(G(), i, t);
					if (a && (M("rha", r.id, a.event), ae("rha", r.id, [a.event]), a.set.length)) {
						let o = zd([...G(), i], a.set, im, t);
						if (o.length) return s(o.map((e) => ({
							...e,
							classKey: `ddmin|${a.set.join("⨝")}`
						})), r.id, r.testFile), l = se.get(r.id) ?? l, M("rha", r.id, `ddmin heal applied on [${a.set.join(", ")}] (0 tok)`), u(e), !0;
						S = !0, n.set(r.id, { sig: e });
						let c = `crash|unattributed — ${a.event}`;
						return F.some((e) => e.startsWith(`${r.id}: crash|unattributed`)) || F.push(`${r.id}: ${c}`), M("rha", r.id, `blocked-crash: parked (${a.event})`), !1;
					}
				}
				return S = !0, n.set(r.id, { sig: e }), F.some((e) => e.startsWith(`${r.id}: crash|unattributed`)) || F.push(`${r.id}: crash|unattributed`), M("rha", r.id, "blocked-crash: parked (crash|unattributed)"), !1;
			}, R = await D({
				measure: le,
				signature: (e) => e.map((e) => `${e.name}|${e.message.split("\n")[0]}`).sort().join("~"),
				maxPasses: t.maxPasses,
				stallLimit: t.stallLimit,
				progressStall: t.progressStall,
				abort: () => S,
				repair: async (t, n) => {
					if (re(), S) return;
					let a = t.map((e) => e.cls).filter(Boolean), o = {
						path: r.testFile,
						content: l
					}, s = !1, c = !1, u = !1;
					for (let t of a) {
						i.substrateAttempts++;
						let n = ip(t, G(), o, P);
						if (f(t.classKey, n), n.status === "cataloged" || n.status === "catalog-drift" || n.status === "no-handler") {
							i.substrateNoHandler++, M("rha", r.id, `substrate: ${t.classKey} → ${Qf(n)} (0 tok)`), n.status === "catalog-drift" && ae("rha", r.id, [xf(t.message)]);
							continue;
						}
						if (n.status === "refused" || !n.fix) {
							if (i.substrateRefusals++, M("rha", r.id, `substrate: ${t.classKey} → refused(${n.reason ?? "unproven"}) (0 tok)`), Df(t.kind)) {
								if (!t.detail.file) {
									let e = jd(G(), o, t.message);
									e && (t.detail.file = e);
								}
								if (!Af(t, G(), o)) {
									if (fe(t.classKey)) {
										s = !0;
										continue;
									}
									c = !0;
									break;
								}
								u = !0, c = !0;
							}
							continue;
						}
						let a = n.fixes?.length ? n.fixes : [n.fix];
						if (t.kind === "regex-literal" || t.kind === "transpile" || t.kind === "crash" || t.kind === "duplicate-decl") {
							let e = G().map((e) => {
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
								let t = Od(e);
								t && /has already been declared/i.test(t) && (n = !0);
								for (let t of a) if (Td(e, t.path)) {
									n = !0;
									break;
								}
							} else for (let t of a) if (Td(e, t.path)) {
								n = !0;
								break;
							}
							if (n) {
								if (i.substrateRefusals++, M("rha", r.id, `substrate: ${t.classKey} → refused(probe-failed) (0 tok)`), Df(t.kind) && !Af(t, G(), o)) {
									if (fe(t.classKey)) {
										s = !0;
										continue;
									}
									c = !0;
									break;
								}
								Df(t.kind) && (u = Af(t, G(), o), c = !0);
								continue;
							}
						}
						for (let n of a) {
							if (n.path === r.testFile) {
								l = n.content, se.set(r.id, n.content);
								let e = L.findIndex((e) => e.path === r.testFile);
								e >= 0 && (L[e] = {
									path: r.testFile,
									content: n.content
								});
							} else V.set(n.path, {
								path: n.path,
								content: n.content
							});
							i.mechanicalFixes++, i.substrateFixes++, ee = `substrate: ${n.note}`;
							let a = /delimiter oracle/.test(n.note) ? " [delimiter oracle heal]" : "";
							M("rha", r.id, `substrate: ${t.classKey} → fixed (0 tok)${a}`), e.onLesson?.(Wp(n.classKey, t.message, n.note));
						}
						s = !0;
					}
					if (s || c && !u || S) return;
					let p = t[0]?.cls, _ = (!!p?.detail.file && (p.detail.file === r.testFile || p.detail.file.replace(/\.(ts|js)$/, "") === r.testFile.replace(/\.(ts|js)$/, "")) || !!p?.detail.caseName) && (p.kind === "transpile" || p.kind === "regex-literal" || p.kind === "crash" || !!t[0]?.crash);
					if (d && x < 2 && _) {
						x++;
						let n = Cd(d.cases).map((e) => {
							let t = d.cases.find((t) => t.name === e.name);
							return {
								name: t.name,
								kind: t.kind,
								errors: [e.error]
							};
						});
						if (!n.length && p?.detail.caseName) {
							let e = d.cases.find((e) => e.name === p.detail.caseName || Rp(e.name, p.detail.caseName) || p.detail.caseName.endsWith(e.name));
							e && (n = [{
								name: e.name,
								kind: e.kind,
								errors: [t[0]?.message ?? "execution-position crash"]
							}]);
						}
						if (n.length || (n = d.cases.filter((e) => bd(e.body)).map((e) => ({
							name: e.name,
							kind: e.kind,
							errors: [bd(e.body)]
						}))), n.length) {
							M("rha", r.id, `substrate: pinpointed ${n.length} unparseable case(s) — IR-side regeneration (impl untouched)`);
							try {
								let t = d.cases.map((e) => {
									if (!n.some((t) => t.name === e.name)) return e;
									let t = Gl(e);
									return t && cp(t) ? (i.mechanicalFixes++, {
										...e,
										body: t,
										clade: e.clade ?? Wl(e)
									}) : e;
								}), a = n.filter((e) => Cd(t.filter((t) => t.name === e.name)).length > 0);
								if (a.length) {
									let n = Xm(a), o = [];
									for (let s = 0; s < Em.length; s++) {
										let c = Em[s];
										re(), i.permutationDraws++;
										let l = Bp(a, (await e.llm.fixTestCases(P, r, n, [], d.imports, {
											temperature: c,
											candidate: {
												n: s + 1,
												k: Em.length
											}
										})).cases);
										i.mechanicalFixes += l.unwrapFixes;
										let u = t.map((e) => {
											let t = a.findIndex((t) => Rp(t.name, e.name));
											return t >= 0 && l.cases[t] ? {
												...e,
												...l.cases[t],
												name: a[t].name,
												kind: a[t].kind
											} : e;
										}), f = ne(r, d.imports, u), p = !!Sd(f) || !!C(f).length, m = Cd(u.filter((e) => a.some((t) => Rp(t.name, e.name)))).length;
										o.push({
											value: u,
											temp: c,
											score: p ? 0 : Math.max(0, a.length - m),
											findings: p ? a.length + 1 : m,
											label: p ? "unparseable" : `${a.length - m}/${a.length} healed`
										});
									}
									if (o.length) {
										let e = jm(o);
										i.permutationWins++, M("rha", r.id, Mm(e)), t = e.picked.value;
									}
								}
								d = {
									imports: d.imports,
									cases: t
								};
								let o = ne(r, d.imports, d.cases);
								if (!C(o).length && !Sd(o)) {
									l = o, se.set(r.id, o);
									let e = L.findIndex((e) => e.path === r.testFile);
									e >= 0 && (L[e] = {
										path: r.testFile,
										content: o
									}), ce.set(r.id, d), i.irSurgeries++, ee = "IR-side case regeneration (suite did not parse)", M("rha", r.id, "suite re-frozen — parses clean");
									return;
								}
								M("rha", r.id, "case regeneration still does not parse — discarded");
							} catch (e) {
								M("rha", r.id, `IR-side regeneration failed: ${e instanceof Error ? e.message : String(e)}`);
							}
						}
					}
					let y = [...g.entries()].filter(([, e]) => e >= 3).map(([e]) => e);
					if (!b && d && n >= 3 && y.length && !t[0]?.crash) {
						b = !0;
						let n = d.cases.filter((e) => y.some((t) => t.includes(e.name))).map((e) => ({
							name: e.name,
							kind: e.kind,
							errors: t.filter((t) => t.name.includes(e.name)).map((e) => e.message.slice(0, 300))
						})).filter((e) => e.errors.length);
						if (n.length) {
							M("rha", r.id, `IR-case surgery: ${n.length} cases fail every pass — bounded conform-to-stub redraw`);
							try {
								let t = d.cases.map((e) => {
									if (!n.some((t) => t.name === e.name)) return e;
									let t = Gl(e);
									return t && cp(t) ? (i.mechanicalFixes++, M("rha", r.id, `case "${e.name}" rebound via clade (0 tok)`), {
										...e,
										body: t,
										clade: e.clade ?? Wl(e)
									}) : e;
								}), a = n.filter((e) => t.find((t) => t.name === e.name)?.body === d.cases.find((t) => t.name === e.name)?.body);
								if (a.length) {
									let n = Xm(a), o = [];
									for (let s = 0; s < Em.length; s++) {
										let c = Em[s];
										re(), i.permutationDraws++;
										let l = Bp(a, (await e.llm.fixTestCases(P, r, n, [], d.imports, {
											temperature: c,
											candidate: {
												n: s + 1,
												k: Em.length
											}
										})).cases);
										i.mechanicalFixes += l.unwrapFixes;
										let u = t.map((e) => {
											let t = a.findIndex((t) => Rp(t.name, e.name));
											return t >= 0 && l.cases[t] ? {
												...e,
												...l.cases[t],
												name: a[t].name,
												kind: a[t].kind,
												clade: e.clade
											} : e;
										}), f = ne(r, d.imports, u), p = !!C(f).length || !!Sd(f);
										o.push({
											value: u,
											temp: c,
											score: p ? 0 : a.length,
											findings: +!!p,
											label: p ? "invalid suite" : `${a.length} redrawn`
										});
									}
									if (o.length) {
										let e = jm(o);
										i.permutationWins++, M("rha", r.id, Mm(e)), t = e.picked.value;
									}
								}
								d = {
									imports: d.imports,
									cases: t
								};
								let o = ne(r, d.imports, d.cases);
								if (!C(o).length) {
									l = o, se.set(r.id, o);
									let e = L.findIndex((e) => e.path === r.testFile);
									e >= 0 && (L[e] = {
										path: r.testFile,
										content: o
									}), ce.set(r.id, d), i.irSurgeries++, M("rha", r.id, "suite re-frozen after case surgery");
									return;
								}
								M("rha", r.id, "case surgery produced an invalid suite — discarded");
							} catch (e) {
								M("rha", r.id, `IR-case surgery failed: ${e instanceof Error ? e.message : String(e)}`);
							}
						}
					}
					let E = a.find((e) => Df(e.kind));
					if (E && !Af(E, G(), o)) return fe(E.classKey), void 0;
					let D = Kp(a), O = D.length ? t.filter((e) => e.cls && e.cls.classKey === D[0].classKey) : t, k = Up(Hp(e.lessons ?? [], D.map((e) => e.classKey))), A = D[0]?.classKey ?? "", j = A ? Ef(A) : [], ie = [ul(A), j.length ? `solution-strata order: ${j.join(" → ")}` : ""].filter(Boolean).join("\n"), F = O.map((e) => e.cls ? Of(e.cls) : null).filter((e) => !!e), le = "", R = null, pe = D[0] ? Df(D[0].kind) : !1;
					if (A && Mf(A)) {
						M("rha", r.id, `repair skipped: ${A} is mechanical-only (0 model draws)`);
						return;
					}
					if (A && A === I && oe >= 2 && !N.escalated && (N = km(N), M("rha", r.id, Am(n, "spread widened"))), !pe) {
						let t = Sl({
							spec: P,
							feature: r,
							parts: d,
							stubs: r.stubs,
							lessons: e.lessons ?? [],
							siblingParts: ce,
							siblingImpls: G().filter((e) => !r.files.includes(e.path)),
							target: A || O[0]?.name || "freeform",
							stage: "repair",
							conceptText: m.get(r.id) ?? null,
							findingEvidence: [...F, ...O.map((e) => e.message.split("\n")[0] ?? "")].filter(Boolean).join("\n"),
							signature: r.exports[0] ? {
								name: r.exports[0].symbol,
								params: [],
								returnType: "unknown"
							} : null
						});
						M("rha", r.id, t.logLine), le = Cl(t), i.superbufferDraws++, R = t.templates.length > 0;
					}
					ee = `LLM repair pass ${n} (permutation) on ${D[0]?.classKey ?? "all"}`, M("rha", r.id, `repair pass ${n}: ${O.length}/${t.length} findings${D[0] ? ` [${D[0].classKey}]` : ""}${k ? " + checked idioms" : ""}${le ? " + superbuffer" : ""}, permutation K=${N.k}`);
					let z = {
						spec: P,
						feature: r,
						findings: de(O),
						parallelInstances: [],
						frozenTest: l,
						ownedFiles: [],
						dependencyContext: ve(r),
						failureOutput: [
							ie,
							...F,
							le,
							k,
							[...h].slice(-30).join("\n")
						].filter(Boolean).join("\n\n"),
						attempt: n,
						lineage: [`tier1 authenticate pass ${n}: ${t.length} findings`]
					}, B = new Map(r.files.map((e) => [e, V.get(e)])), me = () => {
						for (let e of r.files) {
							let t = B.get(e);
							t ? V.set(e, t) : V.delete(e);
						}
					}, he = [], ge = [], _e = Math.max(0, w - t.length), H = t[0]?.crash ? kf(t[0].message) : null;
					try {
						i.permBatches++;
						for (let t = 0; t < N.k; t++) {
							let a = N.temps[t] ?? N.temps[N.temps.length - 1];
							re(), me(), i.permutationDraws++, i.permCandidates++, i.repairDraws++;
							let o = await e.llm.repair(z, {
								temperature: a,
								candidate: {
									n: t + 1,
									k: N.k
								},
								attempt: n,
								attemptLabel: "pass",
								purpose: A || "all"
							});
							await ue(o);
							let s = await e.runSuite(G(), {
								path: r.testFile,
								content: l
							});
							if (s.crashed && /transpile |Invalid or unexpected token|Unexpected token|Invalid regular expression/i.test(s.crashed)) {
								let t = !1;
								o = o.map((e) => {
									let n = Sd(e.content), r = n ?? s.crashed;
									if (!n && !/Invalid|Unexpected/i.test(s.crashed)) return e;
									let i = wp(e.path, e.content, r);
									return i ? (t = !0, {
										...e,
										content: i.content
									}) : e;
								}), t && (await ue(o), s = await e.runSuite(G(), {
									path: r.testFile,
									content: l
								}), (!s.crashed || !/transpile |Invalid or unexpected token|Unexpected token/i.test(s.crashed)) && (i.mechanicalFixes++, i.substrateFixes++, M("rha", r.id, `substrate: polished permutation candidate t=${a} (0 tok)`)));
							}
							let c = s.crashed ? 1 : s.failures.length, u = s.crashed ? 0 : Math.max(0, s.total - s.failures.length);
							ge.push(s.crashed ? kf(s.crashed) : null), he.push({
								value: o,
								temp: a,
								score: u,
								findings: c,
								label: s.crashed ? "crashed" : `${u}/${s.total} passing`
							});
						}
						if (H && he.length > 0 && ge.length === he.length && ge.every((e) => e === H)) {
							me(), M("rha", r.id, "external-fault inferred"), await v();
							return;
						}
						if (he.length) {
							let t = jm(he);
							if (i.permutationWins++, !Pm(t.picked.score, _e)) me(), M("rha", r.id, Mm(t)), M("rha", r.id, Nm(n)), R != null && T(R, !1), A === I ? oe++ : (I = A, oe = 1);
							else {
								if (i.permImproved++, M("rha", r.id, Mm(t)), me(), await ue(t.picked.value, {
									vet: !0,
									label: "repair winner"
								}), oe = 0, I = A, N = Om(), le) {
									i.superbufferWins++;
									let t = wl({
										classKey: A,
										caseName: O[0]?.name
									}), n = (te.get(t) ?? 0) + 1;
									if (te.set(t, n), Tl(n)) {
										let i = El({
											patternKey: t,
											featureId: r.id,
											wins: n,
											stubSketch: r.stubs[0]?.content,
											source: "in-run-win"
										});
										e.onCladeCandidate?.(i), M("rha", r.id, Dl(i));
									}
								}
								R != null && T(R, !0);
							}
						}
					} catch (e) {
						me(), M("rha", r.id, `repair draw failed: ${e instanceof Error ? e.message : String(e)}`);
					}
				},
				onStall: async (t, n) => {
					let a = t.filter((e) => e.crash || e.cls?.kind === "crash" || e.cls?.kind === "transpile" || e.cls?.kind === "duplicate-decl" || e.cls?.kind === "regex-literal");
					if (a.length > 0 && !a.some((e) => {
						let t = e.cls?.detail.file;
						return !!t && r.files.includes(t);
					})) return M("rha", r.id, `entropy reset skipped @ pass ${n}: failure not attributed to owned file`), !1;
					M("rha", r.id, `entropy reset @ pass ${n}: fresh implementation from frozen contract`);
					try {
						i.freshDraws++;
						let t = Sl({
							spec: P,
							feature: r,
							parts: d,
							stubs: r.stubs,
							lessons: e.lessons ?? [],
							siblingParts: ce,
							siblingImpls: G().filter((e) => !r.files.includes(e.path)),
							target: `entropy-reset|${r.id}`,
							stage: "build",
							conceptText: m.get(r.id) ?? null,
							signature: r.exports[0] ? {
								name: r.exports[0].symbol,
								params: [],
								returnType: "unknown"
							} : null
						}), a = await e.llm.generateImplementation(P, r, l, ve(r), {
							temperature: 1,
							avoid: [...h].slice(-20).map((e) => `- ${e}`).join("\n"),
							context: Cl(t),
							purpose: `entropy reset: ${r.files.join(", ")}`,
							attempt: n,
							attemptLabel: "pass"
						}), o = a.filter((e) => r.files.includes(e.path)), { rejected: s } = od(o, G().filter((e) => !o.some((t) => t.path === e.path)));
						if (s.length) {
							let e = s[0];
							return M("rha", r.id, `reset draw rejected: ${e.reason} in ${e.path}`), M("rha", r.id, `entropy reset rejected @ pass ${n}: ${e.reason} in ${e.path}`), !1;
						}
						return await ue(a, {
							vet: !0,
							label: "reset draw"
						}), N = Om(), oe = 0, !0;
					} catch (e) {
						return M("rha", r.id, `entropy reset draw failed: ${e instanceof Error ? e.message : String(e)}`), !1;
					}
				}
			});
			i.passesTotal += R.passes, i.passesPerFeature[r.id] = R.passes;
			for (let e of R.errors) if (e.crash) {
				let t = kf(e.message);
				k.add(`crash-sig|${t}`), j.add(t);
				let n = A.get(t);
				n || (n = /* @__PURE__ */ new Set(), A.set(t, n)), n.add(r.id);
			} else k.add(`${r.id}|${e.name}`);
			n.has(r.id) || (R.errors.length ? (F.push(`${r.id}: ${a(R.errors, w)} after ${R.passes} passes${R.stalled ? " (stalled)" : ""}`), R.stalled && (p = Hm(p, {
				featureId: r.id,
				caseName: "__feature__",
				kind: "stalled",
				brokenDraw: "(stalled ladder)",
				parseError: a(R.errors, w),
				snippet: a(R.errors, w).slice(0, 80)
			}).state)) : M("auth", r.id, `converged in ${R.passes} pass${R.passes === 1 ? "" : "es"}`)), await y();
		}
		{
			let t = mm({
				frozenByFeature: se,
				lessonKeys: le,
				irPartsByFeature: ce
			}), r = null;
			for (let a = 1; a <= 3; a++) {
				let c = [...new Set(F.filter((e) => /\(stalled\)/.test(e)).map((e) => e.split(":")[0].trim()).filter(Boolean))];
				if (!c.length) break;
				let l = mm({
					frozenByFeature: se,
					lessonKeys: le,
					irPartsByFeature: ce
				}), u = Ym(t, l), d = !1;
				for (let t of c) {
					let c = Gm(p, t, l);
					if (!c.ok && a > 1) {
						M("rha", t, `relay skipped: ${c.reason ?? "blocked"}`);
						continue;
					}
					let m = I.find((e) => e.id === t), h = m ? se.get(t) : void 0;
					if (!m || h == null || n.has(t)) continue;
					M("rha", t, Jm({
						featureId: t,
						instance: a,
						healsDelta: u.heals,
						lessonsDelta: u.lessons,
						worldChanged: a === 1 || u.heals + u.lessons + u.siblings > 0
					})), p = Wm(p, t, l), d = !0, r = Fm(r, {
						instance: a,
						salt: a * 31
					}), re();
					let g = await e.runSuite(G(), {
						path: m.testFile,
						content: h
					});
					if (!g.crashed && g.failures.length === 0) {
						for (let e = F.length - 1; e >= 0; e--) F[e].startsWith(`${t}:`) && /\(stalled\)/.test(F[e]) && F.splice(e, 1);
						M("auth", t, `relay converged (instance ${a})`);
						continue;
					}
					let _ = o(m, g, h), v = {
						path: m.testFile,
						content: h
					};
					for (let e of _) {
						if (!e.cls) continue;
						let n = ip(e.cls, G(), v, P);
						i.substrateAttempts++, f(e.cls.classKey, n), n.status === "fixed" && n.fix && (s((n.fixes?.length ? n.fixes : [n.fix]).map((t) => ({
							...t,
							classKey: e.cls.classKey
						})), t, m.testFile), M("rha", t, `relay substrate: ${e.cls.classKey} → fixed (0 tok)`));
					}
					let y = await e.runSuite(G(), {
						path: m.testFile,
						content: se.get(t) ?? h
					});
					if (!y.crashed && y.failures.length === 0) {
						for (let e = F.length - 1; e >= 0; e--) F[e].startsWith(`${t}:`) && /\(stalled\)/.test(F[e]) && F.splice(e, 1);
						M("auth", t, `relay converged after mechanical (instance ${a})`);
					}
				}
				if (t = l, !d) break;
			}
			let a = [...new Set(F.filter((e) => /\(stalled\)/.test(e)).map((e) => e.split(":")[0].trim()))];
			if (a.length) {
				M("rha", null, `relay metaloop: [${a.join(", ")}]`);
				for (let t of a) {
					let n = I.find((e) => e.id === t), r = n ? se.get(t) : void 0;
					if (!n || r == null) continue;
					re();
					let i = await e.runSuite(G(), {
						path: n.testFile,
						content: r
					});
					if (!i.crashed && i.failures.length === 0) {
						for (let e = F.length - 1; e >= 0; e--) F[e].startsWith(`${t}:`) && /\(stalled\)/.test(F[e]) && F.splice(e, 1);
						M("auth", t, "relay metaloop converged");
					}
				}
			}
		}
		await y();
		for (let [e, t] of n) {
			F.some((t) => t.startsWith(`${e}: crash|unattributed`)) || F.push(`${e}: crash|unattributed`);
			let n = t.sig;
			k.add(`crash-sig|${n}`), O.add(`crash-sig|${n}`), j.add(n);
			let r = A.get(n);
			r || (r = /* @__PURE__ */ new Set(), A.set(n, r)), r.add(e);
		}
	} else e.runSuite || (M("auth", null, "no suite runner available — artifact NOT authenticated (frozen suites were not executed)"), F.push("artifact not authenticated: no suite runner in this environment"));
	let ye = G();
	i.elapsedMs = Date.now() - n, i.bugsObserved = O.size, i.bugsRemaining = k.size, i.bugsPatched = Math.max(0, i.bugsObserved - i.bugsRemaining), i.artifactFaults = A.size, i.artifactFaultsRemaining = j.size, i.artifactFaultsAffectedFeatures = [...A.values()].reduce((e, t) => e + t.size, 0);
	let be = [...j].reduce((e, t) => e + (A.get(t)?.size ?? 0), 0), K = i.artifactFaultsRemaining > 0 ? `, ${i.artifactFaultsRemaining} artifact fault${i.artifactFaultsRemaining === 1 ? "" : "s"} affecting ${be} feature${be === 1 ? "" : "s"}` : "", xe = _e.length > 0 ? `, ${wm(_e.length)}` : "";
	y.cases + w.cases > 0 && ae("done", null, [Fu(y, w)]), M("done", null, `${V.size} files built, ${L.length} suites frozen, ${F.length} problems — ${i.passesTotal} cycles, ${i.bugsPatched}/${i.bugsObserved} bugs patched${K}${xe}, ${Math.round(i.elapsedMs / 1e3)}s`);
	for (let e of _f(l)) M("done", null, `handler-candidate: ${e.classKey} support=${e.support} shape="${e.editShape}"`);
	let Se = [...u.entries()].map(([e, t]) => {
		let n = "uncovered";
		return t.fixed ? n = "mechanical" : t.mechanicalCandidate && (n = "mechanical-candidate"), {
			classKey: e,
			count: t.count,
			stratum: n
		};
	});
	if (ae("done", null, [
		Hu(i.parsePoisonIncidents, e.priorParsePoisonIncidents ?? 0),
		...Gu(await Ku().catch(() => void 0)),
		Uu({
			attempts: i.substrateAttempts,
			fixes: i.substrateFixes,
			refusals: i.substrateRefusals,
			noHandler: i.substrateNoHandler
		}),
		...Wu(Se)
	]), s.length) {
		for (let e of s) F.push(Bu(e.capability));
		let e = [...new Set(s.map((e) => e.capability))].sort().join(", ");
		F.push(`${s.length} prompt items deferred (capabilities: ${e}) — see TRACEABILITY.md`);
	}
	return {
		spec: P,
		files: ye,
		frozenTests: L,
		problems: F,
		metrics: i,
		log: o,
		provenance: a,
		contractVersion: e.contractVersion,
		deferred: s,
		evidence: c
	};
}
//#endregion
//#region src/tier1/corpus.ts
var eh = "https://rha.software/corpus/v1";
async function th(e) {
	let t = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e));
	return [...new Uint8Array(t)].map((e) => e.toString(16).padStart(2, "0")).join("");
}
async function nh(e = eh, t = fetch) {
	let n = e.replace(/\/$/, ""), r = async (e) => {
		let r = await t(`${n}/${e}`);
		if (!r.ok) throw Error(`corpus fetch ${e}: HTTP ${r.status}`);
		return r.text();
	}, i = JSON.parse(await r("manifest.json"));
	if (i.corpusVersion !== 1) throw Error(`unsupported corpusVersion ${i.corpusVersion} (runner speaks v1)`);
	let a = {};
	for (let e of i.files) {
		let t = await r(e.name), n = await th(t);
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
var rh = /* @__PURE__ */ o(((e, t) => {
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
})), ih = /* @__PURE__ */ o(((e, t) => {
	t.exports = rh();
})), ah = /* @__PURE__ */ o(((e, t) => {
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
})), oh = /* @__PURE__ */ o(((e, t) => {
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
})), sh = /* @__PURE__ */ o(((e, t) => {
	var n = {}.toString;
	t.exports = Array.isArray || function(e) {
		return n.call(e) == "[object Array]";
	};
})), ch = /* @__PURE__ */ o(((e, t) => {
	t.exports = TypeError;
})), lh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Object;
})), uh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Error;
})), dh = /* @__PURE__ */ o(((e, t) => {
	t.exports = EvalError;
})), fh = /* @__PURE__ */ o(((e, t) => {
	t.exports = RangeError;
})), ph = /* @__PURE__ */ o(((e, t) => {
	t.exports = ReferenceError;
})), mh = /* @__PURE__ */ o(((e, t) => {
	t.exports = SyntaxError;
})), hh = /* @__PURE__ */ o(((e, t) => {
	t.exports = URIError;
})), gh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.abs;
})), _h = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.floor;
})), vh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.max;
})), yh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.min;
})), bh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.pow;
})), xh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.round;
})), Sh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), Ch = /* @__PURE__ */ o(((e, t) => {
	var n = Sh();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), wh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), Th = /* @__PURE__ */ o(((e, t) => {
	var n = wh();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), Eh = /* @__PURE__ */ o(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), Dh = /* @__PURE__ */ o(((e, t) => {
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
})), Oh = /* @__PURE__ */ o(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = Dh();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), kh = /* @__PURE__ */ o(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), Ah = /* @__PURE__ */ o(((e, t) => {
	t.exports = lh().getPrototypeOf || null;
})), jh = /* @__PURE__ */ o(((e, t) => {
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
})), Mh = /* @__PURE__ */ o(((e, t) => {
	var n = jh();
	t.exports = Function.prototype.bind || n;
})), Nh = /* @__PURE__ */ o(((e, t) => {
	t.exports = Function.prototype.call;
})), Ph = /* @__PURE__ */ o(((e, t) => {
	t.exports = Function.prototype.apply;
})), Fh = /* @__PURE__ */ o(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), Ih = /* @__PURE__ */ o(((e, t) => {
	var n = Mh(), r = Ph(), i = Nh();
	t.exports = Fh() || n.call(i, r);
})), Lh = /* @__PURE__ */ o(((e, t) => {
	var n = Mh(), r = ch(), i = Nh(), a = Ih();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), Rh = /* @__PURE__ */ o(((e, t) => {
	var n = Lh(), r = Th(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), zh = /* @__PURE__ */ o(((e, t) => {
	var n = kh(), r = Ah(), i = Rh();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), Bh = /* @__PURE__ */ o(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = Mh().call(n, r);
})), Vh = /* @__PURE__ */ o(((e, t) => {
	var n, r = lh(), i = uh(), a = dh(), o = fh(), s = ph(), c = mh(), l = ch(), u = hh(), d = gh(), f = _h(), p = vh(), m = yh(), h = bh(), g = xh(), _ = Ch(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = Th(), x = Eh(), S = function() {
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
	}() : S, w = Oh()(), T = zh(), E = Ah(), ee = kh(), D = Ph(), te = Nh(), O = {}, ne = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), k = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": O,
		"%AsyncGenerator%": O,
		"%AsyncGeneratorFunction%": O,
		"%AsyncIteratorPrototype%": O,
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
		"%GeneratorFunction%": O,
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
		"%TypedArray%": ne,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": te,
		"%Function.prototype.apply%": D,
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
		k["%Error.prototype%"] = T(T(e));
	}
	var A = function e(t) {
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
		return k[t] = n, n;
	}, j = {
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
	}, re = Mh(), M = Bh(), ie = re.call(te, Array.prototype.concat), ae = re.call(D, Array.prototype.splice), N = re.call(te, String.prototype.replace), oe = re.call(te, String.prototype.slice), P = re.call(te, RegExp.prototype.exec), F = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, I = /\\(\\)?/g, L = function(e) {
		var t = oe(e, 0, 1), n = oe(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return N(e, F, function(e, t, n, i) {
			r[r.length] = n ? N(i, I, "$1") : t || e;
		}), r;
	}, se = function(e, t) {
		var n = e, r;
		if (M(j, n) && (r = j[n], n = "%" + r[0] + "%"), M(k, n)) {
			var i = k[n];
			if (i === O && (i = A(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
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
		if (P(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = L(e), r = n.length > 0 ? n[0] : "", i = se("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], ae(n, ie([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = oe(p, 0, 1), h = oe(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if ((p === "constructor" || !f) && (s = !0), r += "." + p, a = "%" + r + "%", M(k, a)) o = k[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = M(o, p), o = o[p];
				f && !s && (k[a] = o);
			}
		}
		return o;
	};
})), Hh = /* @__PURE__ */ o(((e, t) => {
	var n = Vh(), r = Lh(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), Uh = /* @__PURE__ */ o(((e, t) => {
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
})), Wh = /* @__PURE__ */ o(((e, t) => {
	var n = Uh(), r = Object.prototype.toString, i = Object.prototype.hasOwnProperty, a = function(e, t, n) {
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
})), Gh = /* @__PURE__ */ o(((e, t) => {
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
})), Kh = /* @__PURE__ */ o(((e, t) => {
	var n = Gh(), r = typeof globalThis > "u" ? global : globalThis;
	t.exports = function() {
		for (var e = [], t = 0; t < n.length; t++) typeof r[n[t]] == "function" && (e[e.length] = n[t]);
		return e;
	};
})), qh = /* @__PURE__ */ o(((e, t) => {
	var n = Eh(), r = mh(), i = ch(), a = Th();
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
})), Jh = /* @__PURE__ */ o(((e, t) => {
	var n = Eh(), r = function() {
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
})), Yh = /* @__PURE__ */ o(((e, t) => {
	var n = Vh(), r = qh(), i = Jh()(), a = Th(), o = ch(), s = n("%Math.floor%");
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
})), Xh = /* @__PURE__ */ o(((e, t) => {
	var n = Mh(), r = Ph(), i = Ih();
	t.exports = function() {
		return i(n, r, arguments);
	};
})), Zh = /* @__PURE__ */ o(((e, t) => {
	var n = Yh(), r = Eh(), i = Lh(), a = Xh();
	t.exports = function(e) {
		var t = i(arguments), r = 1 + e.length - (arguments.length - 1);
		return n(t, r > 0 ? r : 0, !0);
	}, r ? r(t.exports, "apply", { value: a }) : t.exports.apply = a;
})), Qh = /* @__PURE__ */ o(((e, t) => {
	var n = Dh();
	t.exports = function() {
		return n() && !!Symbol.toStringTag;
	};
})), $h = /* @__PURE__ */ o(((e, t) => {
	var n = Wh(), r = Kh(), i = Zh(), a = Hh(), o = Th(), s = zh(), c = a("Object.prototype.toString"), l = Qh()(), u = typeof globalThis > "u" ? global : globalThis, d = r(), f = a("String.prototype.slice"), p = a("Array.prototype.indexOf", !0) || function(e, t) {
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
})), eg = /* @__PURE__ */ o(((e, t) => {
	var n = $h();
	t.exports = function(e) {
		return !!n(e);
	};
})), tg = /* @__PURE__ */ o(((e, t) => {
	var n = ch(), r = Hh()("TypedArray.prototype.buffer", !0), i = eg();
	t.exports = r || function(e) {
		if (!i(e)) throw new n("Not a Typed Array");
		return e.buffer;
	};
})), ng = /* @__PURE__ */ o(((e, t) => {
	var n = oh().Buffer, r = sh(), i = tg(), a = ArrayBuffer.isView || function(e) {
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
})), rg = /* @__PURE__ */ o(((e, t) => {
	var n = oh().Buffer, r = ng();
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
})), ig = /* @__PURE__ */ o(((e, t) => {
	var n = ah(), r = rg(), i = oh().Buffer, a = [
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
})), ag = /* @__PURE__ */ o(((e) => {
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
})), og = /* @__PURE__ */ o(((e) => {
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
})), sg = /* @__PURE__ */ o(((e) => {
	var t = og(), n = 4, r = 0, i = 1, a = 2;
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
	], D = [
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
	], te = 512, O = Array((m + 2) * 2);
	o(O);
	var ne = Array(h * 2);
	o(ne);
	var k = Array(te);
	o(k);
	var A = Array(d - u + 1);
	o(A);
	var j = Array(f);
	o(j);
	var re = Array(h);
	o(re);
	function M(e, t, n, r, i) {
		this.static_tree = e, this.extra_bits = t, this.extra_base = n, this.elems = r, this.max_length = i, this.has_stree = e && e.length;
	}
	var ie, ae, N;
	function oe(e, t) {
		this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
	}
	function P(e) {
		return e < 256 ? k[e] : k[256 + (e >>> 7)];
	}
	function F(e, t) {
		e.pending_buf[e.pending++] = t & 255, e.pending_buf[e.pending++] = t >>> 8 & 255;
	}
	function I(e, t, n) {
		e.bi_valid > y - n ? (e.bi_buf |= t << e.bi_valid & 65535, F(e, e.bi_buf), e.bi_buf = t >> y - e.bi_valid, e.bi_valid += n - y) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += n);
	}
	function L(e, t, n) {
		I(e, n[t * 2], n[t * 2 + 1]);
	}
	function se(e, t) {
		var n = 0;
		do
			n |= e & 1, e >>>= 1, n <<= 1;
		while (--t > 0);
		return n >>> 1;
	}
	function ce(e) {
		e.bi_valid === 16 ? (F(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = e.bi_buf & 255, e.bi_buf >>= 8, e.bi_valid -= 8);
	}
	function le(e, t) {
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
	function ue(e, t, n) {
		var r = Array(v + 1), i = 0, a, o;
		for (a = 1; a <= v; a++) r[a] = i = i + n[a - 1] << 1;
		for (o = 0; o <= t; o++) {
			var s = e[o * 2 + 1];
			s !== 0 && (e[o * 2] = se(r[s]++, s));
		}
	}
	function de() {
		var e, t, n, r, i, a = Array(v + 1);
		for (n = 0, r = 0; r < f - 1; r++) for (j[r] = n, e = 0; e < 1 << T[r]; e++) A[n++] = r;
		for (A[n - 1] = r, i = 0, r = 0; r < 16; r++) for (re[r] = i, e = 0; e < 1 << E[r]; e++) k[i++] = r;
		for (i >>= 7; r < h; r++) for (re[r] = i << 7, e = 0; e < 1 << E[r] - 7; e++) k[256 + i++] = r;
		for (t = 0; t <= v; t++) a[t] = 0;
		for (e = 0; e <= 143;) O[e * 2 + 1] = 8, e++, a[8]++;
		for (; e <= 255;) O[e * 2 + 1] = 9, e++, a[9]++;
		for (; e <= 279;) O[e * 2 + 1] = 7, e++, a[7]++;
		for (; e <= 287;) O[e * 2 + 1] = 8, e++, a[8]++;
		for (ue(O, m + 1, a), e = 0; e < h; e++) ne[e * 2 + 1] = 5, ne[e * 2] = se(e, 5);
		ie = new M(O, T, p + 1, m, v), ae = new M(ne, E, 0, h, v), N = new M([], ee, 0, g, b);
	}
	function fe(e) {
		var t;
		for (t = 0; t < m; t++) e.dyn_ltree[t * 2] = 0;
		for (t = 0; t < h; t++) e.dyn_dtree[t * 2] = 0;
		for (t = 0; t < g; t++) e.bl_tree[t * 2] = 0;
		e.dyn_ltree[x * 2] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
	}
	function R(e) {
		e.bi_valid > 8 ? F(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
	}
	function pe(e, n, r, i) {
		R(e), i && (F(e, r), F(e, ~r)), t.arraySet(e.pending_buf, e.window, n, r, e.pending), e.pending += r;
	}
	function z(e, t, n, r) {
		var i = t * 2, a = n * 2;
		return e[i] < e[a] || e[i] === e[a] && r[t] <= r[n];
	}
	function B(e, t, n) {
		for (var r = e.heap[n], i = n << 1; i <= e.heap_len && (i < e.heap_len && z(t, e.heap[i + 1], e.heap[i], e.depth) && i++, !z(t, r, e.heap[i], e.depth));) e.heap[n] = e.heap[i], n = i, i <<= 1;
		e.heap[n] = r;
	}
	function me(e, t, n) {
		var r, i, a = 0, o, s;
		if (e.last_lit !== 0) do
			r = e.pending_buf[e.d_buf + a * 2] << 8 | e.pending_buf[e.d_buf + a * 2 + 1], i = e.pending_buf[e.l_buf + a], a++, r === 0 ? L(e, i, t) : (o = A[i], L(e, o + p + 1, t), s = T[o], s !== 0 && (i -= j[o], I(e, i, s)), r--, o = P(r), L(e, o, n), s = E[o], s !== 0 && (r -= re[o], I(e, r, s)));
		while (a < e.last_lit);
		L(e, x, t);
	}
	function he(e, t) {
		var n = t.dyn_tree, r = t.stat_desc.static_tree, i = t.stat_desc.has_stree, a = t.stat_desc.elems, o, s, c = -1, l;
		for (e.heap_len = 0, e.heap_max = _, o = 0; o < a; o++) n[o * 2] === 0 ? n[o * 2 + 1] = 0 : (e.heap[++e.heap_len] = c = o, e.depth[o] = 0);
		for (; e.heap_len < 2;) l = e.heap[++e.heap_len] = c < 2 ? ++c : 0, n[l * 2] = 1, e.depth[l] = 0, e.opt_len--, i && (e.static_len -= r[l * 2 + 1]);
		for (t.max_code = c, o = e.heap_len >> 1; o >= 1; o--) B(e, n, o);
		l = a;
		do
			o = e.heap[1], e.heap[1] = e.heap[e.heap_len--], B(e, n, 1), s = e.heap[1], e.heap[--e.heap_max] = o, e.heap[--e.heap_max] = s, n[l * 2] = n[o * 2] + n[s * 2], e.depth[l] = (e.depth[o] >= e.depth[s] ? e.depth[o] : e.depth[s]) + 1, n[o * 2 + 1] = n[s * 2 + 1] = l, e.heap[1] = l++, B(e, n, 1);
		while (e.heap_len >= 2);
		e.heap[--e.heap_max] = e.heap[1], le(e, t), ue(n, c, e.bl_count);
	}
	function ge(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), t[(n + 1) * 2 + 1] = 65535, r = 0; r <= n; r++) a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o) && (s < l ? e.bl_tree[a * 2] += s : a === 0 ? s <= 10 ? e.bl_tree[C * 2]++ : e.bl_tree[w * 2]++ : (a !== i && e.bl_tree[a * 2]++, e.bl_tree[S * 2]++), s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4));
	}
	function _e(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), r = 0; r <= n; r++) if (a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o)) {
			if (s < l) do
				L(e, a, e.bl_tree);
			while (--s !== 0);
			else a === 0 ? s <= 10 ? (L(e, C, e.bl_tree), I(e, s - 3, 3)) : (L(e, w, e.bl_tree), I(e, s - 11, 7)) : (a !== i && (L(e, a, e.bl_tree), s--), L(e, S, e.bl_tree), I(e, s - 3, 2));
			s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4);
		}
	}
	function V(e) {
		var t;
		for (ge(e, e.dyn_ltree, e.l_desc.max_code), ge(e, e.dyn_dtree, e.d_desc.max_code), he(e, e.bl_desc), t = g - 1; t >= 3 && e.bl_tree[D[t] * 2 + 1] === 0; t--);
		return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
	}
	function H(e, t, n, r) {
		var i;
		for (I(e, t - 257, 5), I(e, n - 1, 5), I(e, r - 4, 4), i = 0; i < r; i++) I(e, e.bl_tree[D[i] * 2 + 1], 3);
		_e(e, e.dyn_ltree, t - 1), _e(e, e.dyn_dtree, n - 1);
	}
	function U(e) {
		var t = 4093624447, n;
		for (n = 0; n <= 31; n++, t >>>= 1) if (t & 1 && e.dyn_ltree[n * 2] !== 0) return r;
		if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0) return i;
		for (n = 32; n < p; n++) if (e.dyn_ltree[n * 2] !== 0) return i;
		return r;
	}
	var W = !1;
	function G(e) {
		W ||= (de(), !0), e.l_desc = new oe(e.dyn_ltree, ie), e.d_desc = new oe(e.dyn_dtree, ae), e.bl_desc = new oe(e.bl_tree, N), e.bi_buf = 0, e.bi_valid = 0, fe(e);
	}
	function ve(e, t, n, r) {
		I(e, (s << 1) + +!!r, 3), pe(e, t, n, !0);
	}
	function ye(e) {
		I(e, c << 1, 3), L(e, x, O), ce(e);
	}
	function be(e, t, r, i) {
		var o, s, u = 0;
		e.level > 0 ? (e.strm.data_type === a && (e.strm.data_type = U(e)), he(e, e.l_desc), he(e, e.d_desc), u = V(e), o = e.opt_len + 3 + 7 >>> 3, s = e.static_len + 3 + 7 >>> 3, s <= o && (o = s)) : o = s = r + 5, r + 4 <= o && t !== -1 ? ve(e, t, r, i) : e.strategy === n || s === o ? (I(e, (c << 1) + +!!i, 3), me(e, O, ne)) : (I(e, (l << 1) + +!!i, 3), H(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, u + 1), me(e, e.dyn_ltree, e.dyn_dtree)), fe(e), i && R(e);
	}
	function K(e, t, n) {
		return e.pending_buf[e.d_buf + e.last_lit * 2] = t >>> 8 & 255, e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = t & 255, e.pending_buf[e.l_buf + e.last_lit] = n & 255, e.last_lit++, t === 0 ? e.dyn_ltree[n * 2]++ : (e.matches++, t--, e.dyn_ltree[(A[n] + p + 1) * 2]++, e.dyn_dtree[P(t) * 2]++), e.last_lit === e.lit_bufsize - 1;
	}
	e._tr_init = G, e._tr_stored_block = ve, e._tr_flush_block = be, e._tr_tally = K, e._tr_align = ye;
})), cg = /* @__PURE__ */ o(((e, t) => {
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
})), lg = /* @__PURE__ */ o(((e, t) => {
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
})), ug = /* @__PURE__ */ o(((e, t) => {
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
})), dg = /* @__PURE__ */ o(((e) => {
	var t = og(), n = sg(), r = cg(), i = lg(), a = ug(), o = 0, s = 1, c = 3, l = 4, u = 5, d = 0, f = 1, p = -2, m = -3, h = -5, g = -1, _ = 1, v = 2, y = 3, b = 4, x = 0, S = 2, C = 8, w = 9, T = 15, E = 8, ee = 286, D = 30, te = 19, O = 2 * ee + 1, ne = 15, k = 3, A = 258, j = A + k + 1, re = 32, M = 42, ie = 69, ae = 73, N = 91, oe = 103, P = 113, F = 666, I = 1, L = 2, se = 3, ce = 4, le = 3;
	function ue(e, t) {
		return e.msg = a[t], t;
	}
	function de(e) {
		return (e << 1) - (e > 4 ? 9 : 0);
	}
	function fe(e) {
		for (var t = e.length; --t >= 0;) e[t] = 0;
	}
	function R(e) {
		var n = e.state, r = n.pending;
		r > e.avail_out && (r = e.avail_out), r !== 0 && (t.arraySet(e.output, n.pending_buf, n.pending_out, r, e.next_out), e.next_out += r, n.pending_out += r, e.total_out += r, e.avail_out -= r, n.pending -= r, n.pending === 0 && (n.pending_out = 0));
	}
	function pe(e, t) {
		n._tr_flush_block(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, R(e.strm);
	}
	function z(e, t) {
		e.pending_buf[e.pending++] = t;
	}
	function B(e, t) {
		e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = t & 255;
	}
	function me(e, n, a, o) {
		var s = e.avail_in;
		return s > o && (s = o), s === 0 ? 0 : (e.avail_in -= s, t.arraySet(n, e.input, e.next_in, s, a), e.state.wrap === 1 ? e.adler = r(e.adler, n, s, a) : e.state.wrap === 2 && (e.adler = i(e.adler, n, s, a)), e.next_in += s, e.total_in += s, s);
	}
	function he(e, t) {
		var n = e.max_chain_length, r = e.strstart, i, a, o = e.prev_length, s = e.nice_match, c = e.strstart > e.w_size - j ? e.strstart - (e.w_size - j) : 0, l = e.window, u = e.w_mask, d = e.prev, f = e.strstart + A, p = l[r + o - 1], m = l[r + o];
		e.prev_length >= e.good_match && (n >>= 2), s > e.lookahead && (s = e.lookahead);
		do {
			if (i = t, l[i + o] !== m || l[i + o - 1] !== p || l[i] !== l[r] || l[++i] !== l[r + 1]) continue;
			r += 2, i++;
			do			;
while (l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && r < f);
			if (a = A - (f - r), r = f - A, a > o) {
				if (e.match_start = t, o = a, a >= s) break;
				p = l[r + o - 1], m = l[r + o];
			}
		} while ((t = d[t & u]) > c && --n !== 0);
		return o <= e.lookahead ? o : e.lookahead;
	}
	function ge(e) {
		var n = e.w_size, r, i, a, o, s;
		do {
			if (o = e.window_size - e.lookahead - e.strstart, e.strstart >= n + (n - j)) {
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
			if (i = me(e.strm, e.window, e.strstart + e.lookahead, o), e.lookahead += i, e.lookahead + e.insert >= k) for (s = e.strstart - e.insert, e.ins_h = e.window[s], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + k - 1]) & e.hash_mask, e.prev[s & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = s, s++, e.insert--, !(e.lookahead + e.insert < k)););
		} while (e.lookahead < j && e.strm.avail_in !== 0);
	}
	function _e(e, t) {
		var n = 65535;
		for (n > e.pending_buf_size - 5 && (n = e.pending_buf_size - 5);;) {
			if (e.lookahead <= 1) {
				if (ge(e), e.lookahead === 0 && t === o) return I;
				if (e.lookahead === 0) break;
			}
			e.strstart += e.lookahead, e.lookahead = 0;
			var r = e.block_start + n;
			if ((e.strstart === 0 || e.strstart >= r) && (e.lookahead = e.strstart - r, e.strstart = r, pe(e, !1), e.strm.avail_out === 0) || e.strstart - e.block_start >= e.w_size - j && (pe(e, !1), e.strm.avail_out === 0)) return I;
		}
		return e.insert = 0, t === l ? (pe(e, !0), e.strm.avail_out === 0 ? se : ce) : (e.strstart > e.block_start && (pe(e, !1), e.strm.avail_out), I);
	}
	function V(e, t) {
		for (var r, i;;) {
			if (e.lookahead < j) {
				if (ge(e), e.lookahead < j && t === o) return I;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= k && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + k - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), r !== 0 && e.strstart - r <= e.w_size - j && (e.match_length = he(e, r)), e.match_length >= k) if (i = n._tr_tally(e, e.strstart - e.match_start, e.match_length - k), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= k) {
				e.match_length--;
				do
					e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + k - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart;
				while (--e.match_length !== 0);
				e.strstart++;
			} else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
			else i = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
			if (i && (pe(e, !1), e.strm.avail_out === 0)) return I;
		}
		return e.insert = e.strstart < k - 1 ? e.strstart : k - 1, t === l ? (pe(e, !0), e.strm.avail_out === 0 ? se : ce) : e.last_lit && (pe(e, !1), e.strm.avail_out === 0) ? I : L;
	}
	function H(e, t) {
		for (var r, i, a;;) {
			if (e.lookahead < j) {
				if (ge(e), e.lookahead < j && t === o) return I;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= k && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + k - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = k - 1, r !== 0 && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - j && (e.match_length = he(e, r), e.match_length <= 5 && (e.strategy === _ || e.match_length === k && e.strstart - e.match_start > 4096) && (e.match_length = k - 1)), e.prev_length >= k && e.match_length <= e.prev_length) {
				a = e.strstart + e.lookahead - k, i = n._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - k), e.lookahead -= e.prev_length - 1, e.prev_length -= 2;
				do
					++e.strstart <= a && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + k - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart);
				while (--e.prev_length !== 0);
				if (e.match_available = 0, e.match_length = k - 1, e.strstart++, i && (pe(e, !1), e.strm.avail_out === 0)) return I;
			} else if (e.match_available) {
				if (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), i && pe(e, !1), e.strstart++, e.lookahead--, e.strm.avail_out === 0) return I;
			} else e.match_available = 1, e.strstart++, e.lookahead--;
		}
		return e.match_available &&= (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), 0), e.insert = e.strstart < k - 1 ? e.strstart : k - 1, t === l ? (pe(e, !0), e.strm.avail_out === 0 ? se : ce) : e.last_lit && (pe(e, !1), e.strm.avail_out === 0) ? I : L;
	}
	function U(e, t) {
		for (var r, i, a, s, c = e.window;;) {
			if (e.lookahead <= A) {
				if (ge(e), e.lookahead <= A && t === o) return I;
				if (e.lookahead === 0) break;
			}
			if (e.match_length = 0, e.lookahead >= k && e.strstart > 0 && (a = e.strstart - 1, i = c[a], i === c[++a] && i === c[++a] && i === c[++a])) {
				s = e.strstart + A;
				do				;
while (i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && a < s);
				e.match_length = A - (s - a), e.match_length > e.lookahead && (e.match_length = e.lookahead);
			}
			if (e.match_length >= k ? (r = n._tr_tally(e, 1, e.match_length - k), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (pe(e, !1), e.strm.avail_out === 0)) return I;
		}
		return e.insert = 0, t === l ? (pe(e, !0), e.strm.avail_out === 0 ? se : ce) : e.last_lit && (pe(e, !1), e.strm.avail_out === 0) ? I : L;
	}
	function W(e, t) {
		for (var r;;) {
			if (e.lookahead === 0 && (ge(e), e.lookahead === 0)) {
				if (t === o) return I;
				break;
			}
			if (e.match_length = 0, r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (pe(e, !1), e.strm.avail_out === 0)) return I;
		}
		return e.insert = 0, t === l ? (pe(e, !0), e.strm.avail_out === 0 ? se : ce) : e.last_lit && (pe(e, !1), e.strm.avail_out === 0) ? I : L;
	}
	function G(e, t, n, r, i) {
		this.good_length = e, this.max_lazy = t, this.nice_length = n, this.max_chain = r, this.func = i;
	}
	var ve = [
		new G(0, 0, 0, 0, _e),
		new G(4, 4, 8, 4, V),
		new G(4, 5, 16, 8, V),
		new G(4, 6, 32, 32, V),
		new G(4, 4, 16, 16, H),
		new G(8, 16, 32, 32, H),
		new G(8, 16, 128, 128, H),
		new G(8, 32, 128, 256, H),
		new G(32, 128, 258, 1024, H),
		new G(32, 258, 258, 4096, H)
	];
	function ye(e) {
		e.window_size = 2 * e.w_size, fe(e.head), e.max_lazy_match = ve[e.level].max_lazy, e.good_match = ve[e.level].good_length, e.nice_match = ve[e.level].nice_length, e.max_chain_length = ve[e.level].max_chain, e.strstart = 0, e.block_start = 0, e.lookahead = 0, e.insert = 0, e.match_length = e.prev_length = k - 1, e.match_available = 0, e.ins_h = 0;
	}
	function be() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = C, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new t.Buf16(O * 2), this.dyn_dtree = new t.Buf16((2 * D + 1) * 2), this.bl_tree = new t.Buf16((2 * te + 1) * 2), fe(this.dyn_ltree), fe(this.dyn_dtree), fe(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new t.Buf16(ne + 1), this.heap = new t.Buf16(2 * ee + 1), fe(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new t.Buf16(2 * ee + 1), fe(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function K(e) {
		var t;
		return !e || !e.state ? ue(e, p) : (e.total_in = e.total_out = 0, e.data_type = S, t = e.state, t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? M : P, e.adler = t.wrap === 2 ? 0 : 1, t.last_flush = o, n._tr_init(t), d);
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
		if (n === g && (n = 6), i < 0 ? (s = 0, i = -i) : i > 15 && (s = 2, i -= 16), a < 1 || a > w || r !== C || i < 8 || i > 15 || n < 0 || n > 9 || o < 0 || o > b) return ue(e, p);
		i === 8 && (i = 9);
		var c = new be();
		return e.state = c, c.strm = e, c.wrap = s, c.gzhead = null, c.w_bits = i, c.w_size = 1 << c.w_bits, c.w_mask = c.w_size - 1, c.hash_bits = a + 7, c.hash_size = 1 << c.hash_bits, c.hash_mask = c.hash_size - 1, c.hash_shift = ~~((c.hash_bits + k - 1) / k), c.window = new t.Buf8(c.w_size * 2), c.head = new t.Buf16(c.hash_size), c.prev = new t.Buf16(c.w_size), c.lit_bufsize = 1 << a + 6, c.pending_buf_size = c.lit_bufsize * 4, c.pending_buf = new t.Buf8(c.pending_buf_size), c.d_buf = 1 * c.lit_bufsize, c.l_buf = 3 * c.lit_bufsize, c.level = n, c.strategy = o, c.method = r, xe(e);
	}
	function Ce(e, t) {
		return q(e, t, C, T, E, x);
	}
	function we(e, t) {
		var r, a, m, g;
		if (!e || !e.state || t > u || t < 0) return e ? ue(e, p) : p;
		if (a = e.state, !e.output || !e.input && e.avail_in !== 0 || a.status === F && t !== l) return ue(e, e.avail_out === 0 ? h : p);
		if (a.strm = e, r = a.last_flush, a.last_flush = t, a.status === M) if (a.wrap === 2) e.adler = 0, z(a, 31), z(a, 139), z(a, 8), a.gzhead ? (z(a, +!!a.gzhead.text + (a.gzhead.hcrc ? 2 : 0) + (a.gzhead.extra ? 4 : 0) + (a.gzhead.name ? 8 : 0) + (a.gzhead.comment ? 16 : 0)), z(a, a.gzhead.time & 255), z(a, a.gzhead.time >> 8 & 255), z(a, a.gzhead.time >> 16 & 255), z(a, a.gzhead.time >> 24 & 255), z(a, a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0), z(a, a.gzhead.os & 255), a.gzhead.extra && a.gzhead.extra.length && (z(a, a.gzhead.extra.length & 255), z(a, a.gzhead.extra.length >> 8 & 255)), a.gzhead.hcrc && (e.adler = i(e.adler, a.pending_buf, a.pending, 0)), a.gzindex = 0, a.status = ie) : (z(a, 0), z(a, 0), z(a, 0), z(a, 0), z(a, 0), z(a, a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0), z(a, le), a.status = P);
		else {
			var _ = C + (a.w_bits - 8 << 4) << 8, b = -1;
			b = a.strategy >= v || a.level < 2 ? 0 : a.level < 6 ? 1 : a.level === 6 ? 2 : 3, _ |= b << 6, a.strstart !== 0 && (_ |= re), _ += 31 - _ % 31, a.status = P, B(a, _), a.strstart !== 0 && (B(a, e.adler >>> 16), B(a, e.adler & 65535)), e.adler = 1;
		}
		if (a.status === ie) if (a.gzhead.extra) {
			for (m = a.pending; a.gzindex < (a.gzhead.extra.length & 65535) && !(a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), R(e), m = a.pending, a.pending === a.pending_buf_size));) z(a, a.gzhead.extra[a.gzindex] & 255), a.gzindex++;
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), a.gzindex === a.gzhead.extra.length && (a.gzindex = 0, a.status = ae);
		} else a.status = ae;
		if (a.status === ae) if (a.gzhead.name) {
			m = a.pending;
			do {
				if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), R(e), m = a.pending, a.pending === a.pending_buf_size)) {
					g = 1;
					break;
				}
				g = a.gzindex < a.gzhead.name.length ? a.gzhead.name.charCodeAt(a.gzindex++) & 255 : 0, z(a, g);
			} while (g !== 0);
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), g === 0 && (a.gzindex = 0, a.status = N);
		} else a.status = N;
		if (a.status === N) if (a.gzhead.comment) {
			m = a.pending;
			do {
				if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), R(e), m = a.pending, a.pending === a.pending_buf_size)) {
					g = 1;
					break;
				}
				g = a.gzindex < a.gzhead.comment.length ? a.gzhead.comment.charCodeAt(a.gzindex++) & 255 : 0, z(a, g);
			} while (g !== 0);
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), g === 0 && (a.status = oe);
		} else a.status = oe;
		if (a.status === oe && (a.gzhead.hcrc ? (a.pending + 2 > a.pending_buf_size && R(e), a.pending + 2 <= a.pending_buf_size && (z(a, e.adler & 255), z(a, e.adler >> 8 & 255), e.adler = 0, a.status = P)) : a.status = P), a.pending !== 0) {
			if (R(e), e.avail_out === 0) return a.last_flush = -1, d;
		} else if (e.avail_in === 0 && de(t) <= de(r) && t !== l) return ue(e, h);
		if (a.status === F && e.avail_in !== 0) return ue(e, h);
		if (e.avail_in !== 0 || a.lookahead !== 0 || t !== o && a.status !== F) {
			var x = a.strategy === v ? W(a, t) : a.strategy === y ? U(a, t) : ve[a.level].func(a, t);
			if ((x === se || x === ce) && (a.status = F), x === I || x === se) return e.avail_out === 0 && (a.last_flush = -1), d;
			if (x === L && (t === s ? n._tr_align(a) : t !== u && (n._tr_stored_block(a, 0, 0, !1), t === c && (fe(a.head), a.lookahead === 0 && (a.strstart = 0, a.block_start = 0, a.insert = 0))), R(e), e.avail_out === 0)) return a.last_flush = -1, d;
		}
		return t === l ? a.wrap <= 0 ? f : (a.wrap === 2 ? (z(a, e.adler & 255), z(a, e.adler >> 8 & 255), z(a, e.adler >> 16 & 255), z(a, e.adler >> 24 & 255), z(a, e.total_in & 255), z(a, e.total_in >> 8 & 255), z(a, e.total_in >> 16 & 255), z(a, e.total_in >> 24 & 255)) : (B(a, e.adler >>> 16), B(a, e.adler & 65535)), R(e), a.wrap > 0 && (a.wrap = -a.wrap), a.pending === 0 ? f : d) : d;
	}
	function Te(e) {
		var t;
		return !e || !e.state ? p : (t = e.state.status, t !== M && t !== ie && t !== ae && t !== N && t !== oe && t !== P && t !== F ? ue(e, p) : (e.state = null, t === P ? ue(e, m) : d));
	}
	function Ee(e, n) {
		var i = n.length, a, o, s, c, l, u, f, m;
		if (!e || !e.state || (a = e.state, c = a.wrap, c === 2 || c === 1 && a.status !== M || a.lookahead)) return p;
		for (c === 1 && (e.adler = r(e.adler, n, i, 0)), a.wrap = 0, i >= a.w_size && (c === 0 && (fe(a.head), a.strstart = 0, a.block_start = 0, a.insert = 0), m = new t.Buf8(a.w_size), t.arraySet(m, n, i - a.w_size, a.w_size, 0), n = m, i = a.w_size), l = e.avail_in, u = e.next_in, f = e.input, e.avail_in = i, e.next_in = 0, e.input = n, ge(a); a.lookahead >= k;) {
			o = a.strstart, s = a.lookahead - (k - 1);
			do
				a.ins_h = (a.ins_h << a.hash_shift ^ a.window[o + k - 1]) & a.hash_mask, a.prev[o & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = o, o++;
			while (--s);
			a.strstart = o, a.lookahead = k - 1, ge(a);
		}
		return a.strstart += a.lookahead, a.block_start = a.strstart, a.insert = a.lookahead, a.lookahead = 0, a.match_length = a.prev_length = k - 1, a.match_available = 0, e.next_in = u, e.input = f, e.avail_in = l, a.wrap = c, d;
	}
	e.deflateInit = Ce, e.deflateInit2 = q, e.deflateReset = xe, e.deflateResetKeep = K, e.deflateSetHeader = Se, e.deflate = we, e.deflateEnd = Te, e.deflateSetDictionary = Ee, e.deflateInfo = "pako deflate (from Nodeca project)";
})), fg = /* @__PURE__ */ o(((e) => {
	var t = og(), n = !0, r = !0;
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
})), pg = /* @__PURE__ */ o(((e, t) => {
	function n() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	t.exports = n;
})), mg = /* @__PURE__ */ o(((e) => {
	var t = dg(), n = og(), r = fg(), i = ug(), a = pg(), o = Object.prototype.toString, s = 0, c = 4, l = 0, u = 1, d = 2, f = -1, p = 0, m = 8;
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
})), hg = /* @__PURE__ */ o(((e, t) => {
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
})), gg = /* @__PURE__ */ o(((e, t) => {
	var n = og(), r = 15, i = 852, a = 592, o = 0, s = 1, c = 2, l = [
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
		var y = v.bits, b = 0, x = 0, S = 0, C = 0, w = 0, T = 0, E = 0, ee = 0, D = 0, te = 0, O, ne, k, A, j, re = null, M = 0, ie, ae = new n.Buf16(r + 1), N = new n.Buf16(r + 1), oe = null, P = 0, F, I, L;
		for (b = 0; b <= r; b++) ae[b] = 0;
		for (x = 0; x < m; x++) ae[t[p + x]]++;
		for (w = y, C = r; C >= 1 && ae[C] === 0; C--);
		if (w > C && (w = C), C === 0) return h[g++] = 20971520, h[g++] = 20971520, v.bits = 1, 0;
		for (S = 1; S < C && ae[S] === 0; S++);
		for (w < S && (w = S), ee = 1, b = 1; b <= r; b++) if (ee <<= 1, ee -= ae[b], ee < 0) return -1;
		if (ee > 0 && (e === o || C !== 1)) return -1;
		for (N[1] = 0, b = 1; b < r; b++) N[b + 1] = N[b] + ae[b];
		for (x = 0; x < m; x++) t[p + x] !== 0 && (_[N[t[p + x]]++] = x);
		if (e === o ? (re = oe = _, ie = 19) : e === s ? (re = l, M -= 257, oe = u, P -= 257, ie = 256) : (re = d, oe = f, ie = -1), te = 0, x = 0, b = S, j = g, T = w, E = 0, k = -1, D = 1 << w, A = D - 1, e === s && D > i || e === c && D > a) return 1;
		for (;;) {
			F = b - E, _[x] < ie ? (I = 0, L = _[x]) : _[x] > ie ? (I = oe[P + _[x]], L = re[M + _[x]]) : (I = 96, L = 0), O = 1 << b - E, ne = 1 << T, S = ne;
			do
				ne -= O, h[j + (te >> E) + ne] = F << 24 | I << 16 | L | 0;
			while (ne !== 0);
			for (O = 1 << b - 1; te & O;) O >>= 1;
			if (O === 0 ? te = 0 : (te &= O - 1, te += O), x++, --ae[b] === 0) {
				if (b === C) break;
				b = t[p + _[x]];
			}
			if (b > w && (te & A) !== k) {
				for (E === 0 && (E = w), j += S, T = b - E, ee = 1 << T; T + E < C && (ee -= ae[T + E], !(ee <= 0));) T++, ee <<= 1;
				if (D += 1 << T, e === s && D > i || e === c && D > a) return 1;
				k = te & A, h[k] = w << 24 | T << 16 | j - g | 0;
			}
		}
		return te !== 0 && (h[j + te] = b - E << 24 | 4194304), v.bits = w, 0;
	};
})), _g = /* @__PURE__ */ o(((e) => {
	var t = og(), n = cg(), r = lg(), i = hg(), a = gg(), o = 0, s = 1, c = 2, l = 4, u = 5, d = 6, f = 0, p = 1, m = 2, h = -2, g = -3, _ = -4, v = -5, y = 8, b = 1, x = 2, S = 3, C = 4, w = 5, T = 6, E = 7, ee = 8, D = 9, te = 10, O = 11, ne = 12, k = 13, A = 14, j = 15, re = 16, M = 17, ie = 18, ae = 19, N = 20, oe = 21, P = 22, F = 23, I = 24, L = 25, se = 26, ce = 27, le = 28, ue = 29, de = 30, fe = 31, R = 32, pe = 852, z = 592, B = 15;
	function me(e) {
		return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
	}
	function he() {
		this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new t.Buf16(320), this.work = new t.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function ge(e) {
		var n;
		return !e || !e.state ? h : (n = e.state, e.total_in = e.total_out = n.total = 0, e.msg = "", n.wrap && (e.adler = n.wrap & 1), n.mode = b, n.last = 0, n.havedict = 0, n.dmax = 32768, n.head = null, n.hold = 0, n.bits = 0, n.lencode = n.lendyn = new t.Buf32(pe), n.distcode = n.distdyn = new t.Buf32(z), n.sane = 1, n.back = -1, f);
	}
	function _e(e) {
		var t;
		return !e || !e.state ? h : (t = e.state, t.wsize = 0, t.whave = 0, t.wnext = 0, ge(e));
	}
	function V(e, t) {
		var n, r;
		return !e || !e.state || (r = e.state, t < 0 ? (n = 0, t = -t) : (n = (t >> 4) + 1, t < 48 && (t &= 15)), t && (t < 8 || t > 15)) ? h : (r.window !== null && r.wbits !== t && (r.window = null), r.wrap = n, r.wbits = t, _e(e));
	}
	function H(e, t) {
		var n, r;
		return e ? (r = new he(), e.state = r, r.window = null, n = V(e, t), n !== f && (e.state = null), n) : h;
	}
	function U(e) {
		return H(e, B);
	}
	var W = !0, G, ve;
	function ye(e) {
		if (W) {
			var n;
			for (G = new t.Buf32(512), ve = new t.Buf32(32), n = 0; n < 144;) e.lens[n++] = 8;
			for (; n < 256;) e.lens[n++] = 9;
			for (; n < 280;) e.lens[n++] = 7;
			for (; n < 288;) e.lens[n++] = 8;
			for (a(s, e.lens, 0, 288, G, 0, e.work, { bits: 9 }), n = 0; n < 32;) e.lens[n++] = 5;
			a(c, e.lens, 0, 32, ve, 0, e.work, { bits: 5 }), W = !1;
		}
		e.lencode = G, e.lenbits = 9, e.distcode = ve, e.distbits = 5;
	}
	function be(e, n, r, i) {
		var a, o = e.state;
		return o.window === null && (o.wsize = 1 << o.wbits, o.wnext = 0, o.whave = 0, o.window = new t.Buf8(o.wsize)), i >= o.wsize ? (t.arraySet(o.window, n, r - o.wsize, o.wsize, 0), o.wnext = 0, o.whave = o.wsize) : (a = o.wsize - o.wnext, a > i && (a = i), t.arraySet(o.window, n, r - i, a, o.wnext), i -= a, i ? (t.arraySet(o.window, n, r - i, i, 0), o.wnext = i, o.whave = o.wsize) : (o.wnext += a, o.wnext === o.wsize && (o.wnext = 0), o.whave < o.wsize && (o.whave += a))), 0;
	}
	function K(e, pe) {
		var z, B, he, ge, _e, V, H, U, W, G, ve, K, xe, Se, q = 0, Ce, we, Te, Ee, De, Oe, ke, Ae, J = new t.Buf8(4), je, Me, Ne = [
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
		z = e.state, z.mode === ne && (z.mode = k), _e = e.next_out, he = e.output, H = e.avail_out, ge = e.next_in, B = e.input, V = e.avail_in, U = z.hold, W = z.bits, G = V, ve = H, Ae = f;
		inf_leave: for (;;) switch (z.mode) {
			case b:
				if (z.wrap === 0) {
					z.mode = k;
					break;
				}
				for (; W < 16;) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				if (z.wrap & 2 && U === 35615) {
					z.check = 0, J[0] = U & 255, J[1] = U >>> 8 & 255, z.check = r(z.check, J, 2, 0), U = 0, W = 0, z.mode = x;
					break;
				}
				if (z.flags = 0, z.head && (z.head.done = !1), !(z.wrap & 1) || (((U & 255) << 8) + (U >> 8)) % 31) {
					e.msg = "incorrect header check", z.mode = de;
					break;
				}
				if ((U & 15) !== y) {
					e.msg = "unknown compression method", z.mode = de;
					break;
				}
				if (U >>>= 4, W -= 4, ke = (U & 15) + 8, z.wbits === 0) z.wbits = ke;
				else if (ke > z.wbits) {
					e.msg = "invalid window size", z.mode = de;
					break;
				}
				z.dmax = 1 << ke, e.adler = z.check = 1, z.mode = U & 512 ? te : ne, U = 0, W = 0;
				break;
			case x:
				for (; W < 16;) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				if (z.flags = U, (z.flags & 255) !== y) {
					e.msg = "unknown compression method", z.mode = de;
					break;
				}
				if (z.flags & 57344) {
					e.msg = "unknown header flags set", z.mode = de;
					break;
				}
				z.head && (z.head.text = U >> 8 & 1), z.flags & 512 && (J[0] = U & 255, J[1] = U >>> 8 & 255, z.check = r(z.check, J, 2, 0)), U = 0, W = 0, z.mode = S;
			case S:
				for (; W < 32;) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				z.head && (z.head.time = U), z.flags & 512 && (J[0] = U & 255, J[1] = U >>> 8 & 255, J[2] = U >>> 16 & 255, J[3] = U >>> 24 & 255, z.check = r(z.check, J, 4, 0)), U = 0, W = 0, z.mode = C;
			case C:
				for (; W < 16;) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				z.head && (z.head.xflags = U & 255, z.head.os = U >> 8), z.flags & 512 && (J[0] = U & 255, J[1] = U >>> 8 & 255, z.check = r(z.check, J, 2, 0)), U = 0, W = 0, z.mode = w;
			case w:
				if (z.flags & 1024) {
					for (; W < 16;) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					z.length = U, z.head && (z.head.extra_len = U), z.flags & 512 && (J[0] = U & 255, J[1] = U >>> 8 & 255, z.check = r(z.check, J, 2, 0)), U = 0, W = 0;
				} else z.head && (z.head.extra = null);
				z.mode = T;
			case T:
				if (z.flags & 1024 && (K = z.length, K > V && (K = V), K && (z.head && (ke = z.head.extra_len - z.length, z.head.extra || (z.head.extra = Array(z.head.extra_len)), t.arraySet(z.head.extra, B, ge, K, ke)), z.flags & 512 && (z.check = r(z.check, B, K, ge)), V -= K, ge += K, z.length -= K), z.length)) break inf_leave;
				z.length = 0, z.mode = E;
			case E:
				if (z.flags & 2048) {
					if (V === 0) break inf_leave;
					K = 0;
					do
						ke = B[ge + K++], z.head && ke && z.length < 65536 && (z.head.name += String.fromCharCode(ke));
					while (ke && K < V);
					if (z.flags & 512 && (z.check = r(z.check, B, K, ge)), V -= K, ge += K, ke) break inf_leave;
				} else z.head && (z.head.name = null);
				z.length = 0, z.mode = ee;
			case ee:
				if (z.flags & 4096) {
					if (V === 0) break inf_leave;
					K = 0;
					do
						ke = B[ge + K++], z.head && ke && z.length < 65536 && (z.head.comment += String.fromCharCode(ke));
					while (ke && K < V);
					if (z.flags & 512 && (z.check = r(z.check, B, K, ge)), V -= K, ge += K, ke) break inf_leave;
				} else z.head && (z.head.comment = null);
				z.mode = D;
			case D:
				if (z.flags & 512) {
					for (; W < 16;) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					if (U !== (z.check & 65535)) {
						e.msg = "header crc mismatch", z.mode = de;
						break;
					}
					U = 0, W = 0;
				}
				z.head && (z.head.hcrc = z.flags >> 9 & 1, z.head.done = !0), e.adler = z.check = 0, z.mode = ne;
				break;
			case te:
				for (; W < 32;) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				e.adler = z.check = me(U), U = 0, W = 0, z.mode = O;
			case O:
				if (z.havedict === 0) return e.next_out = _e, e.avail_out = H, e.next_in = ge, e.avail_in = V, z.hold = U, z.bits = W, m;
				e.adler = z.check = 1, z.mode = ne;
			case ne: if (pe === u || pe === d) break inf_leave;
			case k:
				if (z.last) {
					U >>>= W & 7, W -= W & 7, z.mode = ce;
					break;
				}
				for (; W < 3;) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				switch (z.last = U & 1, U >>>= 1, --W, U & 3) {
					case 0:
						z.mode = A;
						break;
					case 1:
						if (ye(z), z.mode = N, pe === d) {
							U >>>= 2, W -= 2;
							break inf_leave;
						}
						break;
					case 2:
						z.mode = M;
						break;
					case 3: e.msg = "invalid block type", z.mode = de;
				}
				U >>>= 2, W -= 2;
				break;
			case A:
				for (U >>>= W & 7, W -= W & 7; W < 32;) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				if ((U & 65535) != (U >>> 16 ^ 65535)) {
					e.msg = "invalid stored block lengths", z.mode = de;
					break;
				}
				if (z.length = U & 65535, U = 0, W = 0, z.mode = j, pe === d) break inf_leave;
			case j: z.mode = re;
			case re:
				if (K = z.length, K) {
					if (K > V && (K = V), K > H && (K = H), K === 0) break inf_leave;
					t.arraySet(he, B, ge, K, _e), V -= K, ge += K, H -= K, _e += K, z.length -= K;
					break;
				}
				z.mode = ne;
				break;
			case M:
				for (; W < 14;) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				if (z.nlen = (U & 31) + 257, U >>>= 5, W -= 5, z.ndist = (U & 31) + 1, U >>>= 5, W -= 5, z.ncode = (U & 15) + 4, U >>>= 4, W -= 4, z.nlen > 286 || z.ndist > 30) {
					e.msg = "too many length or distance symbols", z.mode = de;
					break;
				}
				z.have = 0, z.mode = ie;
			case ie:
				for (; z.have < z.ncode;) {
					for (; W < 3;) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					z.lens[Ne[z.have++]] = U & 7, U >>>= 3, W -= 3;
				}
				for (; z.have < 19;) z.lens[Ne[z.have++]] = 0;
				if (z.lencode = z.lendyn, z.lenbits = 7, je = { bits: z.lenbits }, Ae = a(o, z.lens, 0, 19, z.lencode, 0, z.work, je), z.lenbits = je.bits, Ae) {
					e.msg = "invalid code lengths set", z.mode = de;
					break;
				}
				z.have = 0, z.mode = ae;
			case ae:
				for (; z.have < z.nlen + z.ndist;) {
					for (; q = z.lencode[U & (1 << z.lenbits) - 1], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ce <= W);) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					if (Te < 16) U >>>= Ce, W -= Ce, z.lens[z.have++] = Te;
					else {
						if (Te === 16) {
							for (Me = Ce + 2; W < Me;) {
								if (V === 0) break inf_leave;
								V--, U += B[ge++] << W, W += 8;
							}
							if (U >>>= Ce, W -= Ce, z.have === 0) {
								e.msg = "invalid bit length repeat", z.mode = de;
								break;
							}
							ke = z.lens[z.have - 1], K = 3 + (U & 3), U >>>= 2, W -= 2;
						} else if (Te === 17) {
							for (Me = Ce + 3; W < Me;) {
								if (V === 0) break inf_leave;
								V--, U += B[ge++] << W, W += 8;
							}
							U >>>= Ce, W -= Ce, ke = 0, K = 3 + (U & 7), U >>>= 3, W -= 3;
						} else {
							for (Me = Ce + 7; W < Me;) {
								if (V === 0) break inf_leave;
								V--, U += B[ge++] << W, W += 8;
							}
							U >>>= Ce, W -= Ce, ke = 0, K = 11 + (U & 127), U >>>= 7, W -= 7;
						}
						if (z.have + K > z.nlen + z.ndist) {
							e.msg = "invalid bit length repeat", z.mode = de;
							break;
						}
						for (; K--;) z.lens[z.have++] = ke;
					}
				}
				if (z.mode === de) break;
				if (z.lens[256] === 0) {
					e.msg = "invalid code -- missing end-of-block", z.mode = de;
					break;
				}
				if (z.lenbits = 9, je = { bits: z.lenbits }, Ae = a(s, z.lens, 0, z.nlen, z.lencode, 0, z.work, je), z.lenbits = je.bits, Ae) {
					e.msg = "invalid literal/lengths set", z.mode = de;
					break;
				}
				if (z.distbits = 6, z.distcode = z.distdyn, je = { bits: z.distbits }, Ae = a(c, z.lens, z.nlen, z.ndist, z.distcode, 0, z.work, je), z.distbits = je.bits, Ae) {
					e.msg = "invalid distances set", z.mode = de;
					break;
				}
				if (z.mode = N, pe === d) break inf_leave;
			case N: z.mode = oe;
			case oe:
				if (V >= 6 && H >= 258) {
					e.next_out = _e, e.avail_out = H, e.next_in = ge, e.avail_in = V, z.hold = U, z.bits = W, i(e, ve), _e = e.next_out, he = e.output, H = e.avail_out, ge = e.next_in, B = e.input, V = e.avail_in, U = z.hold, W = z.bits, z.mode === ne && (z.back = -1);
					break;
				}
				for (z.back = 0; q = z.lencode[U & (1 << z.lenbits) - 1], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ce <= W);) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				if (we && !(we & 240)) {
					for (Ee = Ce, De = we, Oe = Te; q = z.lencode[Oe + ((U & (1 << Ee + De) - 1) >> Ee)], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ee + Ce <= W);) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					U >>>= Ee, W -= Ee, z.back += Ee;
				}
				if (U >>>= Ce, W -= Ce, z.back += Ce, z.length = Te, we === 0) {
					z.mode = se;
					break;
				}
				if (we & 32) {
					z.back = -1, z.mode = ne;
					break;
				}
				if (we & 64) {
					e.msg = "invalid literal/length code", z.mode = de;
					break;
				}
				z.extra = we & 15, z.mode = P;
			case P:
				if (z.extra) {
					for (Me = z.extra; W < Me;) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					z.length += U & (1 << z.extra) - 1, U >>>= z.extra, W -= z.extra, z.back += z.extra;
				}
				z.was = z.length, z.mode = F;
			case F:
				for (; q = z.distcode[U & (1 << z.distbits) - 1], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ce <= W);) {
					if (V === 0) break inf_leave;
					V--, U += B[ge++] << W, W += 8;
				}
				if (!(we & 240)) {
					for (Ee = Ce, De = we, Oe = Te; q = z.distcode[Oe + ((U & (1 << Ee + De) - 1) >> Ee)], Ce = q >>> 24, we = q >>> 16 & 255, Te = q & 65535, !(Ee + Ce <= W);) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					U >>>= Ee, W -= Ee, z.back += Ee;
				}
				if (U >>>= Ce, W -= Ce, z.back += Ce, we & 64) {
					e.msg = "invalid distance code", z.mode = de;
					break;
				}
				z.offset = Te, z.extra = we & 15, z.mode = I;
			case I:
				if (z.extra) {
					for (Me = z.extra; W < Me;) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					z.offset += U & (1 << z.extra) - 1, U >>>= z.extra, W -= z.extra, z.back += z.extra;
				}
				if (z.offset > z.dmax) {
					e.msg = "invalid distance too far back", z.mode = de;
					break;
				}
				z.mode = L;
			case L:
				if (H === 0) break inf_leave;
				if (K = ve - H, z.offset > K) {
					if (K = z.offset - K, K > z.whave && z.sane) {
						e.msg = "invalid distance too far back", z.mode = de;
						break;
					}
					K > z.wnext ? (K -= z.wnext, xe = z.wsize - K) : xe = z.wnext - K, K > z.length && (K = z.length), Se = z.window;
				} else Se = he, xe = _e - z.offset, K = z.length;
				K > H && (K = H), H -= K, z.length -= K;
				do
					he[_e++] = Se[xe++];
				while (--K);
				z.length === 0 && (z.mode = oe);
				break;
			case se:
				if (H === 0) break inf_leave;
				he[_e++] = z.length, H--, z.mode = oe;
				break;
			case ce:
				if (z.wrap) {
					for (; W < 32;) {
						if (V === 0) break inf_leave;
						V--, U |= B[ge++] << W, W += 8;
					}
					if (ve -= H, e.total_out += ve, z.total += ve, ve && (e.adler = z.check = z.flags ? r(z.check, he, ve, _e - ve) : n(z.check, he, ve, _e - ve)), ve = H, (z.flags ? U : me(U)) !== z.check) {
						e.msg = "incorrect data check", z.mode = de;
						break;
					}
					U = 0, W = 0;
				}
				z.mode = le;
			case le:
				if (z.wrap && z.flags) {
					for (; W < 32;) {
						if (V === 0) break inf_leave;
						V--, U += B[ge++] << W, W += 8;
					}
					if (U !== (z.total & 4294967295)) {
						e.msg = "incorrect length check", z.mode = de;
						break;
					}
					U = 0, W = 0;
				}
				z.mode = ue;
			case ue:
				Ae = p;
				break inf_leave;
			case de:
				Ae = g;
				break inf_leave;
			case fe: return _;
			case R:
			default: return h;
		}
		return e.next_out = _e, e.avail_out = H, e.next_in = ge, e.avail_in = V, z.hold = U, z.bits = W, (z.wsize || ve !== e.avail_out && z.mode < de && (z.mode < ce || pe !== l)) && be(e, e.output, e.next_out, ve - e.avail_out) ? (z.mode = fe, _) : (G -= e.avail_in, ve -= e.avail_out, e.total_in += G, e.total_out += ve, z.total += ve, z.wrap && ve && (e.adler = z.check = z.flags ? r(z.check, he, ve, e.next_out - ve) : n(z.check, he, ve, e.next_out - ve)), e.data_type = z.bits + (z.last ? 64 : 0) + (z.mode === ne ? 128 : 0) + (z.mode === N || z.mode === j ? 256 : 0), (G === 0 && ve === 0 || pe === l) && Ae === f && (Ae = v), Ae);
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
		return !e || !e.state || (i = e.state, i.wrap !== 0 && i.mode !== O) ? h : i.mode === O && (a = 1, a = n(a, t, r, 0), a !== i.check) ? g : (o = be(e, t, r, r), o ? (i.mode = fe, _) : (i.havedict = 1, f));
	}
	e.inflateReset = _e, e.inflateReset2 = V, e.inflateResetKeep = ge, e.inflateInit = U, e.inflateInit2 = H, e.inflate = K, e.inflateEnd = xe, e.inflateGetHeader = Se, e.inflateSetDictionary = q, e.inflateInfo = "pako inflate (from Nodeca project)";
})), vg = /* @__PURE__ */ o(((e, t) => {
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
})), yg = /* @__PURE__ */ o(((e, t) => {
	function n() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	t.exports = n;
})), bg = /* @__PURE__ */ o(((e) => {
	var t = _g(), n = og(), r = fg(), i = vg(), a = ug(), o = pg(), s = yg(), c = Object.prototype.toString;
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
})), xg = /* @__PURE__ */ o(((e, t) => {
	var n = og().assign, r = mg(), i = bg(), a = vg(), o = {};
	n(o, r, i, a), t.exports = o;
})), Sg = /* @__PURE__ */ o(((e, t) => {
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
})), Cg = /* @__PURE__ */ o(((e, t) => {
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
	}, D = (e) => new ee(e);
	/* istanbul ignore if */
	if (D.isPathValid = (e) => T(e && T.convert(e), e, p), D.default = D, t.exports = D, typeof process < "u" && (process.env && process.env.IGNORE_TEST_WIN32 || process.platform === "win32")) {
		T.convert = (e) => /^\\\\\?\\/.test(e) || /["<>|\u0000-\u001F]+/u.test(e) ? e : e.replace(/\\/g, "/");
		let e = /^[a-z]:\//i;
		T.isNotRelative = (t) => e.test(t) || E(t);
	}
})), wg = /* @__PURE__ */ o(((e, t) => {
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
})), Tg = /* @__PURE__ */ o(((e, t) => {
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
})), Eg = /* @__PURE__ */ o(((e, t) => {
	var n = Tg();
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
				var T = y[0][0] + (h - y[0][2]), E = y[0][1] + (g - y[0][3]), ee = y[2][0] + (h - y[2][2]), D = y[2][1] + (g - y[2][3]);
				l.push([
					-1,
					T,
					E - T,
					h,
					g - h,
					ee,
					D - ee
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
})), Dg = /* @__PURE__ */ l(ih(), 1), Og = /* @__PURE__ */ l(ig(), 1), kg = /* @__PURE__ */ l(ag(), 1), Ag = /* @__PURE__ */ l(xg(), 1), jg = /* @__PURE__ */ l(Sg(), 1), Mg = /* @__PURE__ */ l(Cg(), 1), Ng = /* @__PURE__ */ l(wg(), 1), Pg = /* @__PURE__ */ l(Eg(), 1), Fg = class e extends Error {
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
}, Ig = class e extends Fg {
	constructor(t) {
		super(`Modifying the index is not possible because you have unmerged files: ${t.toString}. Fix them up in the work tree, and then use 'git add/rm as appropriate to mark resolution and make a commit.`), this.code = this.name = e.code, this.data = { filepaths: t };
	}
};
Ig.code = "UnmergedPathsError";
var Lg = class e extends Fg {
	constructor(t) {
		super(`An internal error caused this command to fail.\n\nIf you're using an application that depends on isomorphic-git, please report this error to that application's developers.\n\nIf you're a developer and you believe this is a bug in isomorphic-git, please file an issue at https://github.com/isomorphic-git/isomorphic-git/issues with a minimal reproduction, version and environment details, and this error message: ${t}`), this.code = this.name = e.code, this.data = { message: t };
	}
};
Lg.code = "InternalError";
var Rg = class e extends Fg {
	constructor(t) {
		super(`The filepath "${t}" contains unsafe character sequences`), this.code = this.name = e.code, this.data = { filepath: t };
	}
};
Rg.code = "UnsafeFilepathError";
var zg = class {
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
function Bg(e, t) {
	return -(e < t) || +(e > t);
}
function Vg(e, t) {
	return Bg(e.path, t.path);
}
function Hg(e) {
	let t = e > 0 ? e >> 12 : 0;
	t !== 4 && t !== 8 && t !== 10 && t !== 14 && (t = 8);
	let n = e & 511;
	return n = n & 73 ? 493 : 420, t !== 8 && (n = 0), (t << 12) + n;
}
var Ug = 2 ** 32;
function Wg(e, t, n, r) {
	if (e !== void 0 && t !== void 0) return [e, t];
	n === void 0 && (n = r.valueOf());
	let i = Math.floor(n / 1e3);
	return [i, (n - i * 1e3) * 1e6];
}
function Gg(e) {
	let [t, n] = Wg(e.ctimeSeconds, e.ctimeNanoseconds, e.ctimeMs, e.ctime), [r, i] = Wg(e.mtimeSeconds, e.mtimeNanoseconds, e.mtimeMs, e.mtime);
	return {
		ctimeSeconds: t % Ug,
		ctimeNanoseconds: n % Ug,
		mtimeSeconds: r % Ug,
		mtimeNanoseconds: i % Ug,
		dev: e.dev % Ug,
		ino: e.ino % Ug,
		mode: Hg(e.mode % Ug),
		uid: e.uid % Ug,
		gid: e.gid % Ug,
		size: e.size > -1 ? e.size % Ug : 0
	};
}
function Kg(e) {
	let t = "";
	for (let n of new Uint8Array(e)) n < 16 && (t += "0"), t += n.toString(16);
	return t;
}
var qg = null;
async function Jg(e) {
	return qg === null && (qg = await Zg()), qg ? Xg(e) : Yg(e);
}
function Yg(e) {
	return new Og.default().update(e).digest("hex");
}
async function Xg(e) {
	return Kg(await crypto.subtle.digest("SHA-1", e));
}
async function Zg() {
	try {
		return await Xg(new Uint8Array([])) === "da39a3ee5e6b4b0d3255bfef95601890afd80709";
	} catch {}
	return !1;
}
function Qg(e) {
	return {
		assumeValid: !!(e & 32768),
		extended: !!(e & 16384),
		stage: (e & 12288) >> 12,
		nameLength: e & 4095
	};
}
function $g(e) {
	let t = e.flags;
	return t.extended = !1, t.nameLength = Math.min(Buffer.from(e.path).length, 4095), (t.assumeValid ? 32768 : 0) + (t.extended ? 16384 : 0) + ((t.stage & 3) << 12) + (t.nameLength & 4095);
}
var e_ = class e {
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
		throw new Lg("invalid type passed to GitIndex.from");
	}
	static async fromBuffer(t) {
		if (t.length === 0) throw new Lg("Index file is empty (.git/index)");
		let n = new e(), r = new zg(t), i = r.toString("utf8", 4);
		if (i !== "DIRC") throw new Lg(`Invalid dircache magic file number: ${i}`);
		let a = await Jg(t.slice(0, -20)), o = t.slice(-20).toString("hex");
		if (o !== a) throw new Lg(`Invalid checksum in GitIndex buffer: expected ${o} but saw ${a}`);
		let s = r.readUInt32BE();
		if (s !== 2) throw new Lg(`Unsupported dircache version: ${s}`);
		let c = r.readUInt32BE(), l = 0;
		for (; !r.eof() && l < c;) {
			let e = {};
			e.ctimeSeconds = r.readUInt32BE(), e.ctimeNanoseconds = r.readUInt32BE(), e.mtimeSeconds = r.readUInt32BE(), e.mtimeNanoseconds = r.readUInt32BE(), e.dev = r.readUInt32BE(), e.ino = r.readUInt32BE(), e.mode = r.readUInt32BE(), e.uid = r.readUInt32BE(), e.gid = r.readUInt32BE(), e.size = r.readUInt32BE(), e.oid = r.slice(20).toString("hex"), e.flags = Qg(r.readUInt16BE());
			let i = t.indexOf(0, r.tell() + 1) - r.tell();
			if (i < 1) throw new Lg(`Got a path length of: ${i}`);
			if (e.path = r.toString("utf8", i), e.path.includes("..\\") || e.path.includes("../")) throw new Rg(e.path);
			let a = 8 - (r.tell() - 12) % 8;
			for (a === 0 && (a = 8); a--;) {
				let t = r.readUInt8();
				if (t !== 0) throw new Lg(`Expected 1-8 null characters but got '${t}' after ${e.path}`);
				if (r.eof()) throw new Lg("Unexpected end of file");
			}
			e.stages = [], n._addEntry(e), l++;
		}
		return n;
	}
	get unmergedPaths() {
		return [...this._unmergedPaths];
	}
	get entries() {
		return [...this._entries.values()].sort(Vg);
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
		}, t = Gg(t);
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
		let t = Buffer.from(e.path), n = Math.ceil((62 + t.length + 1) / 8) * 8, r = Buffer.alloc(n), i = new zg(r), a = Gg(e);
		return i.writeUInt32BE(a.ctimeSeconds), i.writeUInt32BE(a.ctimeNanoseconds), i.writeUInt32BE(a.mtimeSeconds), i.writeUInt32BE(a.mtimeNanoseconds), i.writeUInt32BE(a.dev), i.writeUInt32BE(a.ino), i.writeUInt32BE(a.mode), i.writeUInt32BE(a.uid), i.writeUInt32BE(a.gid), i.writeUInt32BE(a.size), i.write(e.oid, 20, "hex"), i.writeUInt16BE($g(e)), i.write(e.path, t.length, "utf8"), r;
	}
	async toObject() {
		let t = Buffer.alloc(12), n = new zg(t);
		n.write("DIRC", 4, "utf8"), n.writeUInt32BE(2), n.writeUInt32BE(this.entriesFlat.length);
		let r = [];
		for (let t of this.entries) if (r.push(e._entryToBuffer(t)), t.stages.length > 1) for (let n of t.stages) n && n !== t && r.push(e._entryToBuffer(n));
		r = await Promise.all(r);
		let i = Buffer.concat(r), a = Buffer.concat([t, i]), o = await Jg(a);
		return Buffer.concat([a, Buffer.from(o, "hex")]);
	}
};
function t_(e, t, n = !0, r = !0) {
	let i = Gg(e), a = Gg(t);
	return n && i.mode !== a.mode || i.mtimeSeconds !== a.mtimeSeconds || i.ctimeSeconds !== a.ctimeSeconds || i.uid !== a.uid || i.gid !== a.gid || r && i.ino !== a.ino || i.size !== a.size;
}
var n_ = null, r_ = Symbol("IndexCache");
function i_() {
	return {
		map: /* @__PURE__ */ new Map(),
		stats: /* @__PURE__ */ new Map()
	};
}
async function a_(e, t, n) {
	let [r, i] = await Promise.all([e.lstat(t), e.read(t)]), a = await e_.from(i);
	n.map.set(t, a), n.stats.set(t, r);
}
async function o_(e, t, n) {
	let r = n.stats.get(t);
	if (r === void 0) return !0;
	if (r === null) return !1;
	let i = await e.lstat(t);
	return i !== null && t_(r, i);
}
var s_ = class {
	static async acquire({ fs: e, gitdir: t, cache: n, allowUnmerged: r = !0 }, i) {
		n[r_] || (n[r_] = i_());
		let a = `${t}/index`;
		n_ === null && (n_ = new Dg.default({ maxPending: Infinity }));
		let o, s = [];
		return await n_.acquire(a, async () => {
			let t = n[r_];
			await o_(e, a, t) && await a_(e, a, t);
			let c = t.map.get(a);
			if (s = c.unmergedPaths, s.length && !r) throw new Ig(s);
			if (o = await i(c), c._dirty) {
				let n = await c.toObject();
				await e.write(a, n), t.stats.set(a, await e.lstat(a)), c._dirty = !1;
			}
		}), o;
	}
};
function c_(e) {
	let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
	return t > -1 && (e = e.slice(t + 1)), e;
}
function l_(e) {
	let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
	return t === -1 ? "." : t === 0 ? "/" : e.slice(0, t);
}
function u_(e) {
	let t = /* @__PURE__ */ new Map(), n = function(e) {
		if (!t.has(e)) {
			let r = {
				type: "tree",
				fullpath: e,
				basename: c_(e),
				metadata: {},
				children: []
			};
			t.set(e, r), r.parent = n(l_(e)), r.parent && r.parent !== r && r.parent.children.push(r);
		}
		return t.get(e);
	}, r = function(e, r) {
		if (!t.has(e)) {
			let i = {
				type: "blob",
				fullpath: e,
				basename: c_(e),
				metadata: r,
				parent: n(l_(e)),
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
function d_(e) {
	switch (e) {
		case 16384: return "tree";
		case 33188: return "blob";
		case 33261: return "blob";
		case 40960: return "blob";
		case 57344: return "commit";
	}
	throw new Lg(`Unexpected GitTree entry mode: ${e.toString(8)}`);
}
var f_ = class {
	constructor({ fs: e, gitdir: t, cache: n }) {
		this.treePromise = s_.acquire({
			fs: e,
			gitdir: t,
			cache: n
		}, async function(e) {
			return u_(e.entries);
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
		return r.sort(Bg), r;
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
			let n = t.type === "tree" ? {} : Gg(t.metadata);
			e._type = t.type === "tree" ? "tree" : d_(n.mode), e._mode = n.mode, t.type === "tree" ? e._stat = void 0 : e._stat = n;
		}
		return e._stat;
	}
	async content(e) {}
	async oid(e) {
		return e._oid === !1 && (e._oid = (await this.treePromise).get(e._fullpath).metadata.oid), e._oid;
	}
}, p_ = Symbol("GitWalkSymbol");
function m_() {
	let e = Object.create(null);
	return Object.defineProperty(e, p_, { value: function({ fs: e, gitdir: t, cache: n }) {
		return new f_({
			fs: e,
			gitdir: t,
			cache: n
		});
	} }), Object.freeze(e), e;
}
var h_ = class e extends Fg {
	constructor(t) {
		super(`Could not find ${t}.`), this.code = this.name = e.code, this.data = { what: t };
	}
};
h_.code = "NotFoundError";
var g_ = class e extends Fg {
	constructor(t, n, r, i) {
		super(`Object ${t} ${i ? `at ${i}` : ""}was anticipated to be a ${r} but it is a ${n}.`), this.code = this.name = e.code, this.data = {
			oid: t,
			actual: n,
			expected: r,
			filepath: i
		};
	}
};
g_.code = "ObjectTypeError";
var __ = class e extends Fg {
	constructor(t) {
		super(`Expected a 40-char hex object id but saw "${t}".`), this.code = this.name = e.code, this.data = { value: t };
	}
};
__.code = "InvalidOidError";
var v_ = class e extends Fg {
	constructor(t) {
		super(`Could not find a fetch refspec for remote "${t}". Make sure the config file has an entry like the following:
[remote "${t}"]
\tfetch = +refs/heads/*:refs/remotes/origin/*
`), this.code = this.name = e.code, this.data = { remote: t };
	}
};
v_.code = "NoRefspecError";
var y_ = class e {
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
}, b_ = class e {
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
		if (c !== (o === "*")) throw new Lg("Invalid refspec");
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
}, x_ = class e {
	constructor(e = []) {
		this.rules = e;
	}
	static from(t) {
		let n = [];
		for (let e of t) n.push(b_.from(e));
		return new e(n);
	}
	add(e) {
		let t = b_.from(e);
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
function S_(e, t) {
	let n = e.replace(/\^\{\}$/, ""), r = t.replace(/\^\{\}$/, ""), i = -(n < r) || +(n > r);
	return i === 0 ? e.endsWith("^{}") ? 1 : -1 : i;
}
function C_(e, t) {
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
function w_(e) {
	return e.length >= 2 && /^[a-zA-Z]:/.test(e) ? e.slice(0, 2) : null;
}
function T_(e) {
	if (!e.length) return ".";
	e = e.replace(/\\/g, "/");
	let t = w_(e), n = e[0] === "/" || t !== null && e[2] === "/", r = e.at(-1) === "/", i = C_(t ? e.slice(2) : e, !n);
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
	return t === void 0 ? "." : T_(t);
}
var E_ = (e) => {
	if (typeof e == "number") return e;
	e = e.toLowerCase();
	let t = parseInt(e);
	return e.endsWith("k") && (t *= 1024), e.endsWith("m") && (t *= 1024 * 1024), e.endsWith("g") && (t *= 1024 * 1024 * 1024), t;
}, D_ = (e) => {
	if (typeof e == "boolean") return e;
	if (e = e.trim().toLowerCase(), e === "true" || e === "yes" || e === "on") return !0;
	if (e === "false" || e === "no" || e === "off") return !1;
	throw Error(`Expected 'true', 'false', 'yes', 'no', 'on', or 'off', but got ${e}`);
}, O_ = { core: {
	filemode: D_,
	bare: D_,
	logallrefupdates: D_,
	symlinks: D_,
	ignorecase: D_,
	bigFileThreshold: E_
} }, k_ = /^\[([A-Za-z0-9-.]+)(?: "(.*)")?\]$/, A_ = /^[A-Za-z0-9-.]+$/, j_ = /^([A-Za-z][A-Za-z-]*)(?: *= *(.*))?$/, M_ = /^[A-Za-z][A-Za-z-]*$/, N_ = /^(.*?)( *[#;].*)$/, P_ = (e) => {
	let t = k_.exec(e);
	if (t != null) {
		let [e, n] = t.slice(1);
		return [e, n];
	}
	return null;
}, F_ = (e) => {
	let t = j_.exec(e);
	if (t != null) {
		let [e, n = "true"] = t.slice(1);
		return [e, R_(I_(n))];
	}
	return null;
}, I_ = (e) => {
	let t = N_.exec(e);
	if (t == null) return e;
	let [n, r] = t.slice(1);
	return L_(n) && L_(r) ? `${n}${r}` : n;
}, L_ = (e) => (e.match(/(?:^|[^\\])"/g) || []).length % 2 != 0, R_ = (e) => e.split("").reduce((e, t, n, r) => {
	let i = t === "\"" && r[n - 1] !== "\\", a = t === "\\" && r[n + 1] === "\"";
	return i || a ? e : e + t;
}, ""), z_ = (e) => e == null ? null : e.toLowerCase(), B_ = (e, t, n) => [
	z_(e),
	t,
	z_(n)
].filter((e) => e != null).join("."), V_ = (e) => {
	let t = e.split("."), n = t.shift(), r = t.pop(), i = t.length ? t.join(".") : void 0;
	return {
		section: n,
		subsection: i,
		name: r,
		path: B_(n, i, r),
		sectionPath: B_(n, i, null),
		isSection: !!n
	};
}, H_ = (e, t) => e.reduce((e, n, r) => t(n) ? r : e, -1), U_ = class e {
	constructor(e) {
		let t = null, n = null;
		this.parsedConfig = e ? e.split("\n").map((e) => {
			let r = null, i = null, a = e.trim(), o = P_(a), s = o != null;
			if (s) [t, n] = o;
			else {
				let e = F_(a);
				e != null && ([r, i] = e);
			}
			let c = B_(t, n, r);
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
		let n = V_(e).path, r = this.parsedConfig.filter((e) => e.path === n).map(({ section: e, name: t, value: n }) => {
			let r = O_[e] && O_[e][t];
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
		let { section: r, subsection: i, name: a, path: o, sectionPath: s, isSection: c } = V_(e), l = H_(this.parsedConfig, (e) => e.path === o);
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
			if (A_.test(r) && M_.test(a)) if (e >= 0) this.parsedConfig.splice(e + 1, 0, n);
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
}, W_ = class {
	static async get({ fs: e, gitdir: t }) {
		let n = await e.read(`${t}/config`, { encoding: "utf8" });
		return U_.from(n);
	}
	static async save({ fs: e, gitdir: t, config: n }) {
		await e.write(`${t}/config`, n.toString(), { encoding: "utf8" });
	}
}, G_ = (e) => [
	`${e}`,
	`refs/${e}`,
	`refs/tags/${e}`,
	`refs/heads/${e}`,
	`refs/remotes/${e}`,
	`refs/remotes/${e}/HEAD`
], K_ = [
	"config",
	"description",
	"index",
	"shallow",
	"commondir"
], q_;
async function J_(e, t) {
	return q_ === void 0 && (q_ = new Dg.default()), q_.acquire(e, t);
}
var Q = class e {
	static async updateRemoteRefs({ fs: t, gitdir: n, remote: r, refs: i, symrefs: a, tags: o, refspecs: s = void 0, prune: c = !1, pruneTags: l = !1 }) {
		for (let e of i.values()) if (!e.match(/[0-9a-f]{40}/)) throw new __(e);
		let u = await W_.get({
			fs: t,
			gitdir: n
		});
		if (!s) {
			if (s = await u.getall(`remote.${r}.fetch`), s.length === 0) throw new v_(r);
			s.unshift(`+HEAD:refs/remotes/${r}/HEAD`);
		}
		let d = x_.from(s), f = /* @__PURE__ */ new Map();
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
		for (let [e, r] of f) await J_(e, async () => t.write(Z(n, e), `${r.trim()}\n`, "utf8"));
		return { pruned: h };
	}
	static async writeRef({ fs: e, gitdir: t, ref: n, value: r }) {
		if (!r.match(/[0-9a-f]{40}/)) throw new __(r);
		await J_(n, async () => e.write(Z(t, n), `${r.trim()}\n`, "utf8"));
	}
	static async writeSymbolicRef({ fs: e, gitdir: t, ref: n, value: r }) {
		await J_(n, async () => e.write(Z(t, n), `ref: ${r.trim()}\n`, "utf8"));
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
		let r = await J_("packed-refs", async () => e.read(`${t}/packed-refs`, { encoding: "utf8" })), i = y_.from(r), a = i.refs.size;
		for (let e of n) i.refs.has(e) && i.delete(e);
		i.refs.size < a && (r = i.toString(), await J_("packed-refs", async () => e.write(`${t}/packed-refs`, r, { encoding: "utf8" })));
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
		}), s = G_(r).filter((e) => !K_.includes(e));
		for (let r of s) {
			let s = await J_(r, async () => await t.read(`${n}/${r}`, { encoding: "utf8" }) || o.get(r));
			if (s) {
				if (a.has(r)) throw new Lg(`Circular reference detected while resolving ref "${r}"`);
				return a.add(r), e.resolve({
					fs: t,
					gitdir: n,
					ref: s.trim(),
					depth: i,
					visited: a
				});
			}
		}
		throw new h_(r);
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
		}), a = G_(r);
		for (let e of a) if (await J_(e, async () => t.exists(`${n}/${e}`)) || i.has(e)) return e;
		throw new h_(r);
	}
	static async expandAgainstMap({ ref: e, map: t }) {
		let n = G_(e);
		for (let e of n) if (await t.has(e)) return e;
		throw new h_(e);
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
		let a = G_(t);
		for (let t of a) {
			let n = i.get(t);
			if (n) return e.resolveAgainstMap({
				ref: n.trim(),
				fullref: t,
				depth: r,
				map: i
			});
		}
		throw new h_(t);
	}
	static async packedRefs({ fs: e, gitdir: t }) {
		let n = await J_("packed-refs", async () => e.read(`${t}/packed-refs`, { encoding: "utf8" }));
		return y_.from(n).refs;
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
		return a.sort(S_), a;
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
function Y_(e, t) {
	return Bg(X_(e), X_(t));
}
function X_(e) {
	return e.mode === "040000" ? e.path + "/" : e.path;
}
function Z_(e) {
	switch (e) {
		case "040000": return "tree";
		case "100644": return "blob";
		case "100755": return "blob";
		case "120000": return "blob";
		case "160000": return "commit";
	}
	throw new Lg(`Unexpected GitTree entry mode: ${e}`);
}
function Q_(e) {
	let t = [], n = 0;
	for (; n < e.length;) {
		let r = e.indexOf(32, n);
		if (r === -1) throw new Lg(`GitTree: Error parsing buffer at byte location ${n}: Could not find the next space character.`);
		let i = e.indexOf(0, n);
		if (i === -1) throw new Lg(`GitTree: Error parsing buffer at byte location ${n}: Could not find the next null character.`);
		let a = e.slice(n, r).toString("utf8");
		a === "40000" && (a = "040000");
		let o = Z_(a), s = e.slice(r + 1, i).toString("utf8"), c = s.replace(/[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/g, ""), l = c.split(":")[0].toLowerCase().replace(/[. ]+$/, "");
		if (s.includes("\\") || s.includes("/") || c === "." || c === ".." || l === ".git" || /^\.?git~[1-9]$/.test(l)) throw new Rg(s);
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
function $_(e) {
	if (typeof e == "number" && (e = e.toString(8)), e.match(/^0?4.*/)) return "040000";
	if (e.match(/^1006.*/)) return "100644";
	if (e.match(/^1007.*/)) return "100755";
	if (e.match(/^120.*/)) return "120000";
	if (e.match(/^160.*/)) return "160000";
	throw new Lg(`Could not understand file mode: ${e}`);
}
function ev(e) {
	return !e.oid && e.sha && (e.oid = e.sha), e.mode = $_(e.mode), e.type ||= Z_(e.mode), e;
}
var tv = class e {
	constructor(e) {
		if (Buffer.isBuffer(e)) this._entries = Q_(e);
		else if (Array.isArray(e)) this._entries = e.map(ev);
		else throw new Lg("invalid type passed to GitTree constructor");
		this._entries.sort(Vg);
	}
	static from(t) {
		return new e(t);
	}
	render() {
		return this._entries.map((e) => `${e.mode} ${e.type} ${e.oid}    ${e.path}`).join("\n");
	}
	toObject() {
		let e = [...this._entries];
		return e.sort(Y_), Buffer.concat(e.map((e) => {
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
}, nv = class {
	static wrap({ type: e, object: t }) {
		let n = `${e} ${t.length}\x00`, r = n.length, i = r + t.length, a = new Uint8Array(i);
		for (let e = 0; e < r; e++) a[e] = n.charCodeAt(e);
		return a.set(t, r), a;
	}
	static unwrap(e) {
		let t = e.indexOf(32), n = e.indexOf(0), r = e.slice(0, t).toString("utf8"), i = e.slice(t + 1, n).toString("utf8"), a = e.length - (n + 1);
		if (parseInt(i) !== a) throw new Lg(`Length mismatch: expected ${i} bytes but got ${a} instead.`);
		return {
			type: r,
			object: Buffer.from(e.slice(n + 1))
		};
	}
};
async function rv({ fs: e, gitdir: t, oid: n }) {
	let r = `objects/${n.slice(0, 2)}/${n.slice(2)}`, i = await e.read(`${t}/${r}`);
	return i ? {
		object: i,
		format: "deflated",
		source: r
	} : null;
}
function iv(e, t) {
	let n = new zg(e), r = av(n);
	if (r !== t.byteLength) throw new Lg(`applyDelta expected source buffer to be ${r} bytes but the provided buffer was ${t.length} bytes`);
	let i = av(n), a, o = sv(n, t);
	if (o.byteLength === i) a = o;
	else {
		let e = [o], r = o.byteLength;
		for (; !n.eof();) {
			let i = sv(n, t);
			e.push(i), r += i.byteLength;
		}
		if (i !== r) throw new Lg(`applyDelta expected target buffer to be ${i} bytes but the resulting buffer was ${r} bytes`);
		a = Buffer.concat(e, i);
	}
	return a;
}
function av(e) {
	let t = 0, n = 0, r = null;
	do
		r = e.readUInt8(), t |= (r & 127) << n, n += 7;
	while (r & 128);
	return t;
}
function ov(e, t, n) {
	let r = 0, i = 0;
	for (; n--;) t & 1 && (r |= e.readUInt8() << i), t >>= 1, i += 8;
	return r;
}
function sv(e, t) {
	let n = e.readUInt8();
	if (n & 128) {
		let r = ov(e, n & 15, 4), i = ov(e, (n & 112) >> 4, 3);
		return i === 0 && (i = 65536), t.slice(r, r + i);
	} else return e.slice(n);
}
function cv(e) {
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
function lv(e) {
	return e[Symbol.asyncIterator] ? e[Symbol.asyncIterator]() : e[Symbol.iterator] ? e[Symbol.iterator]() : e.next ? e : cv(e);
}
var uv = class {
	constructor(e) {
		if (typeof Buffer > "u") throw Error("Missing Buffer dependency");
		this.stream = lv(e), this.buffer = null, this.cursor = 0, this.undoCursor = 0, this.started = !1, this._ended = !1, this._discardedBytes = 0;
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
		for (; this.cursor + e > dv(t);) {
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
function dv(e) {
	return e.reduce((e, t) => e + t.length, 0);
}
async function fv(e, t) {
	let n = new uv(e), r = await n.read(4);
	if (r = r.toString("utf8"), r !== "PACK") throw new Lg(`Invalid PACK header '${r}'`);
	let i = await n.read(4);
	if (i = i.readUInt32BE(0), i !== 2) throw new Lg(`Invalid packfile version: ${i}`);
	let a = await n.read(4);
	if (a = a.readUInt32BE(0), !(a < 1)) for (; !n.eof() && a--;) {
		let e = n.tell(), { type: r, length: i, ofs: o, reference: s } = await pv(n), c = new Ag.default.Inflate();
		for (; !c.result;) {
			let l = await n.chunk();
			if (!l) break;
			if (c.push(l, !1), c.err) throw new Lg(`Pako error: ${c.msg}`);
			if (c.result) {
				if (c.result.length !== i) throw new Lg("Inflated object size is different from that stated in packfile.");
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
async function pv(e) {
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
var mv = !1;
async function hv(e) {
	return mv === null && (mv = _v()), mv ? gv(e) : Ag.default.inflate(e);
}
async function gv(e) {
	let t = new DecompressionStream("deflate"), n = new Blob([e]).stream().pipeThrough(t);
	return new Uint8Array(await new Response(n).arrayBuffer());
}
function _v() {
	try {
		if (new DecompressionStream("deflate")) return !0;
	} catch {}
	return !1;
}
function vv(e) {
	let t = [], n = 0, r = 0;
	do {
		n = e.readUInt8();
		let i = n & 127;
		t.push(i), r = n & 128;
	} while (r);
	return t.reduce((e, t) => e + 1 << 7 | t, -1);
}
function yv(e, t) {
	let n = t, r = 4, i = null;
	do
		i = e.readUInt8(), n |= (i & 127) << r, r += 7;
	while (i & 128);
	return n;
}
var bv = class e {
	constructor(e) {
		Object.assign(this, e), this.offsetCache = {};
	}
	static async fromIdx({ idx: t, getExternalRefDelta: n }) {
		let r = new zg(t);
		if (r.slice(4).toString("hex") !== "ff744f63") return;
		let i = r.readUInt32BE();
		if (i !== 2) throw new Lg(`Unable to read version ${i} packfile IDX. (Only version 2 supported)`);
		if (t.byteLength > 2048 * 1024 * 1024) throw new Lg("To keep implementation simple, I haven't implemented the layer 5 feature needed to support packfiles > 2GB in size.");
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
		await fv([t], async ({ data: e, type: t, reference: n, offset: o, num: s }) => {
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
			let r = e + 1 === f.length ? t.byteLength - 20 : f[e + 1], i = a[n], o = kg.default.buf(t.slice(n, r)) >>> 0;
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
				let i = await Jg(nv.wrap({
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
		let n = new zg(Buffer.alloc(256 * 4));
		for (let e = 0; e < 256; e++) {
			let t = 0;
			for (let n of this.hashes) parseInt(n.slice(0, 2), 16) <= e && t++;
			n.writeUInt32BE(t);
		}
		e.push(n.buffer);
		for (let e of this.hashes) t(e, "hex");
		let r = new zg(Buffer.alloc(this.hashes.length * 4));
		for (let e of this.hashes) r.writeUInt32BE(this.crcs[e]);
		e.push(r.buffer);
		let i = new zg(Buffer.alloc(this.hashes.length * 4));
		for (let e of this.hashes) i.writeUInt32BE(this.offsets.get(e));
		e.push(i.buffer), t(this.packfileSha, "hex");
		let a = Buffer.concat(e), o = await Jg(a), s = Buffer.alloc(20);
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
			throw new Lg(`Could not read object ${e} from packfile`);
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
		if (!n) throw new Lg("Could not read packfile data. The packfile may be missing, corrupted, or too large to read into memory.");
		let r = n.slice(e), i = new zg(r), a = i.readUInt8(), o = a & 112, s = t[o];
		if (s === void 0) throw new Lg("Unrecognized type: 0b" + o.toString(2));
		let c = a & 15, l = c;
		a & 128 && (l = yv(i, c));
		let u = null, d = null;
		if (s === "ofs_delta") {
			let t = e - vv(i);
			({object: u, type: s} = await this.readSlice({ start: t }));
		}
		if (s === "ref_delta") {
			let e = i.slice(20).toString("hex");
			({object: u, type: s} = await this.read({ oid: e }));
		}
		let f = r.slice(i.tell());
		if (d = Buffer.from(await hv(f)), d.byteLength !== l) throw new Lg(`Packfile told us object would have length ${l} but it had length ${d.byteLength}`);
		return u && (d = Buffer.from(iv(d, u))), this.readDepth > 3 && (this.offsetCache[e] = {
			type: s,
			object: d
		}), {
			type: s,
			format: "content",
			object: d
		};
	}
}, xv = Symbol("PackfileCache");
async function Sv({ fs: e, filename: t, getExternalRefDelta: n, emitter: r, emitterPrefix: i }) {
	let a = await e.read(t);
	return bv.fromIdx({
		idx: a,
		getExternalRefDelta: n
	});
}
function Cv({ fs: e, cache: t, filename: n, getExternalRefDelta: r, emitter: i, emitterPrefix: a }) {
	t[xv] || (t[xv] = /* @__PURE__ */ new Map());
	let o = t[xv].get(n);
	return o || (o = Sv({
		fs: e,
		filename: n,
		getExternalRefDelta: r,
		emitter: i,
		emitterPrefix: a
	}), t[xv].set(n, o)), o;
}
async function wv(e, { start: t = 0, end: n = e.length } = {}) {
	return Jg(e.subarray(t, n));
}
async function Tv({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content", getExternalRefDelta: a }) {
	let o = await e.readdir(Z(n, "objects/pack"));
	o = o.filter((e) => e.endsWith(".idx"));
	for (let i of o) {
		let o = `${n}/objects/pack/${i}`, s = await Cv({
			fs: e,
			cache: t,
			filename: o,
			getExternalRefDelta: a
		});
		if (s.error) throw new Lg(s.error);
		if (s.offsets.has(r)) {
			let t = o.replace(/idx$/, "pack");
			s.pack ||= e.read(t);
			let n = await s.pack;
			if (!n) throw s.pack = null, new Lg(`Could not read packfile at ${t}. The file may be missing, corrupted, or too large to read into memory.`);
			if (!s._checksumVerified) {
				let e = s.packfileSha, t = n.subarray(-20), r = Array.from(t).map((e) => e.toString(16).padStart(2, "0")).join("");
				if (r !== e) throw new Lg(`Packfile trailer mismatch: expected ${e}, got ${r}. The packfile may be corrupted.`);
				let i = await wv(n, {
					start: 0,
					end: n.length - 20
				});
				if (i !== e) throw new Lg(`Packfile payload corrupted: calculated ${i} but expected ${e}. The packfile may have been tampered with.`);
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
async function Ev({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content" }) {
	let a = (r) => Ev({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), o;
	if (r === "4b825dc642cb6eb9a060e54bf8d69288fbee4904" && (o = {
		format: "wrapped",
		object: Buffer.from("tree 0\0")
	}), o ||= await rv({
		fs: e,
		gitdir: n,
		oid: r
	}), !o) {
		if (o = await Tv({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r,
			getExternalRefDelta: a
		}), !o) throw new h_(r);
		return o;
	}
	if (i === "deflated" || (o.format === "deflated" && (o.object = Buffer.from(await hv(o.object)), o.format = "wrapped"), i === "wrapped")) return o;
	let s = await Jg(o.object);
	if (s !== r) throw new Lg(`SHA check failed! Expected ${r}, computed ${s}`);
	let { object: c, type: l } = nv.unwrap(o.object);
	if (o.type = l, o.object = c, o.format = "content", i === "content") return o;
	throw new Lg(`invalid requested format "${i}"`);
}
var Dv = class e extends Fg {
	constructor(t, n, r = !0) {
		super(`Failed to create ${t} at ${n} because it already exists.${r ? ` (Hint: use 'force: true' parameter to overwrite existing ${t}.)` : ""}`), this.code = this.name = e.code, this.data = {
			noun: t,
			where: n,
			canForce: r
		};
	}
};
Dv.code = "AlreadyExistsError";
var Ov = class e extends Fg {
	constructor(t, n, r) {
		super(`Found multiple ${t} matching "${n}" (${r.join(", ")}). Use a longer abbreviation length to disambiguate them.`), this.code = this.name = e.code, this.data = {
			nouns: t,
			short: n,
			matches: r
		};
	}
};
Ov.code = "AmbiguousError";
var kv = class e extends Fg {
	constructor(t) {
		super(`Your local changes to the following files would be overwritten by checkout: ${t.join(", ")}`), this.code = this.name = e.code, this.data = { filepaths: t };
	}
};
kv.code = "CheckoutConflictError";
var Av = class e extends Fg {
	constructor(t, n) {
		super(`Cannot cherry-pick merge commit ${t}. Merge commits have ${n} parents and require specifying which parent to use as the base.`), this.code = this.name = e.code, this.data = {
			oid: t,
			parentCount: n
		};
	}
};
Av.code = "CherryPickMergeCommitError";
var jv = class e extends Fg {
	constructor(t) {
		super(`Cannot cherry-pick root commit ${t}. Root commits have no parents.`), this.code = this.name = e.code, this.data = { oid: t };
	}
};
jv.code = "CherryPickRootCommitError";
var Mv = class e extends Fg {
	constructor(t, n) {
		super(`Failed to checkout "${t}" because commit ${n} is not available locally. Do a git fetch to make the branch available locally.`), this.code = this.name = e.code, this.data = {
			ref: t,
			oid: n
		};
	}
};
Mv.code = "CommitNotFetchedError";
var Nv = class e extends Fg {
	constructor() {
		super("Cannot create an empty commit when disallowEmpty is true."), this.code = this.name = e.code, this.data = {};
	}
};
Nv.code = "EmptyCommitError";
var Pv = class e extends Fg {
	constructor() {
		super("Empty response from git server."), this.code = this.name = e.code, this.data = {};
	}
};
Pv.code = "EmptyServerResponseError";
var Fv = class e extends Fg {
	constructor() {
		super("A simple fast-forward merge was not possible."), this.code = this.name = e.code, this.data = {};
	}
};
Fv.code = "FastForwardError";
var Iv = class e extends Fg {
	constructor(t, n) {
		super(`One or more branches were not updated: ${t}`), this.code = this.name = e.code, this.data = {
			prettyDetails: t,
			result: n
		};
	}
};
Iv.code = "GitPushError";
var Lv = class e extends Fg {
	constructor(t, n, r) {
		super(`HTTP Error: ${t} ${n}`), this.code = this.name = e.code, this.data = {
			statusCode: t,
			statusMessage: n,
			response: r
		};
	}
};
Lv.code = "HttpError";
var Rv = class e extends Fg {
	constructor(t) {
		let n = "invalid filepath";
		t === "leading-slash" || t === "trailing-slash" ? n = "\"filepath\" parameter should not include leading or trailing directory separators because these can cause problems on some platforms." : t === "directory" && (n = "\"filepath\" should not be a directory."), super(n), this.code = this.name = e.code, this.data = { reason: t };
	}
};
Rv.code = "InvalidFilepathError";
var zv = class e extends Fg {
	constructor(t, n) {
		super(`"${t}" would be an invalid git reference. (Hint: a valid alternative would be "${n}".)`), this.code = this.name = e.code, this.data = {
			ref: t,
			suggestion: n
		};
	}
};
zv.code = "InvalidRefNameError";
var Bv = class e extends Fg {
	constructor(t) {
		super(`Maximum search depth of ${t} exceeded.`), this.code = this.name = e.code, this.data = { depth: t };
	}
};
Bv.code = "MaxDepthError";
var Vv = class e extends Fg {
	constructor() {
		super("Merges with conflicts are not supported yet."), this.code = this.name = e.code, this.data = {};
	}
};
Vv.code = "MergeNotSupportedError";
var Hv = class e extends Fg {
	constructor(t, n, r, i) {
		super(`Automatic merge failed with one or more merge conflicts in the following files: ${t.toString()}. Fix conflicts then commit the result.`), this.code = this.name = e.code, this.data = {
			filepaths: t,
			bothModified: n,
			deleteByUs: r,
			deleteByTheirs: i
		};
	}
};
Hv.code = "MergeConflictError";
var Uv = class e extends Fg {
	constructor(t) {
		super(`No name was provided for ${t} in the argument or in the .git/config file.`), this.code = this.name = e.code, this.data = { role: t };
	}
};
Uv.code = "MissingNameError";
var Wv = class e extends Fg {
	constructor(t) {
		super(`The function requires a "${t}" parameter but none was provided.`), this.code = this.name = e.code, this.data = { parameter: t };
	}
};
Wv.code = "MissingParameterError";
var Gv = class e extends Fg {
	constructor(t) {
		super("There are multiple errors that were thrown by the method. Please refer to the \"errors\" property to see more"), this.code = this.name = e.code, this.data = { errors: t }, this.errors = t;
	}
};
Gv.code = "MultipleGitError";
var Kv = class e extends Fg {
	constructor(t, n) {
		super(`Expected "${t}" but received "${n}".`), this.code = this.name = e.code, this.data = {
			expected: t,
			actual: n
		};
	}
};
Kv.code = "ParseError";
var qv = class e extends Fg {
	constructor(t) {
		let n = "";
		t === "not-fast-forward" ? n = " because it was not a simple fast-forward" : t === "tag-exists" && (n = " because tag already exists"), super(`Push rejected${n}. Use "force: true" to override.`), this.code = this.name = e.code, this.data = { reason: t };
	}
};
qv.code = "PushRejectedError";
var Jv = class e extends Fg {
	constructor(t, n) {
		super(`Remote does not support the "${t}" so the "${n}" parameter cannot be used.`), this.code = this.name = e.code, this.data = {
			capability: t,
			parameter: n
		};
	}
};
Jv.code = "RemoteCapabilityError";
var Yv = class e extends Fg {
	constructor(t, n) {
		super(`Remote did not reply using the "smart" HTTP protocol. Expected "001e# service=git-upload-pack" but received: ${t}`), this.code = this.name = e.code, this.data = {
			preview: t,
			response: n
		};
	}
};
Yv.code = "SmartHttpError";
var Xv = class e extends Fg {
	constructor(t, n, r) {
		super(`Git remote "${t}" uses an unrecognized transport protocol: "${n}"`), this.code = this.name = e.code, this.data = {
			url: t,
			transport: n,
			suggestion: r
		};
	}
};
Xv.code = "UnknownTransportError";
var Zv = class e extends Fg {
	constructor(t) {
		super(`Cannot parse remote URL: "${t}"`), this.code = this.name = e.code, this.data = { url: t };
	}
};
Zv.code = "UrlParseError";
var Qv = class e extends Fg {
	constructor() {
		super("The operation was canceled."), this.code = this.name = e.code, this.data = {};
	}
};
Qv.code = "UserCanceledError";
var $v = class e extends Fg {
	constructor(t) {
		super(`Could not merge index: Entry for '${t}' is not up to date. Either reset the index entry to HEAD, or stage your unstaged changes.`), this.code = this.name = e.code, this.data = { filepath: t };
	}
};
$v.code = "IndexResetError";
var ey = class e extends Fg {
	constructor(t) {
		super(`"${t}" does not point to any commit. You're maybe working on a repository with no commits yet. `), this.code = this.name = e.code, this.data = { ref: t };
	}
};
ey.code = "NoCommitError";
var ty = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	AlreadyExistsError: Dv,
	AmbiguousError: Ov,
	CheckoutConflictError: kv,
	CherryPickMergeCommitError: Av,
	CherryPickRootCommitError: jv,
	CommitNotFetchedError: Mv,
	EmptyCommitError: Nv,
	EmptyServerResponseError: Pv,
	FastForwardError: Fv,
	GitPushError: Iv,
	HttpError: Lv,
	InternalError: Lg,
	InvalidFilepathError: Rv,
	InvalidOidError: __,
	InvalidRefNameError: zv,
	MaxDepthError: Bv,
	MergeNotSupportedError: Vv,
	MergeConflictError: Hv,
	MissingNameError: Uv,
	MissingParameterError: Wv,
	MultipleGitError: Gv,
	NoRefspecError: v_,
	NotFoundError: h_,
	ObjectTypeError: g_,
	ParseError: Kv,
	PushRejectedError: qv,
	RemoteCapabilityError: Jv,
	SmartHttpError: Yv,
	UnknownTransportError: Xv,
	UnsafeFilepathError: Rg,
	UrlParseError: Zv,
	UserCanceledError: Qv,
	UnmergedPathsError: Ig,
	IndexResetError: $v,
	NoCommitError: ey
});
function ny({ name: e, email: t, timestamp: n, timezoneOffset: r }) {
	return r = ry(r), `${e} <${t}> ${n} ${r}`;
}
function ry(e) {
	let t = iy(ay(e));
	e = Math.abs(e);
	let n = Math.floor(e / 60);
	e -= n * 60;
	let r = String(n), i = String(e);
	return r.length < 2 && (r = "0" + r), i.length < 2 && (i = "0" + i), (t === -1 ? "-" : "+") + r + i;
}
function iy(e) {
	return Math.sign(e) || (Object.is(e, -0) ? -1 : 1);
}
function ay(e) {
	return e === 0 ? e : -e;
}
function oy(e) {
	return e = e.replace(/\r/g, ""), e = e.replace(/^\n+/, ""), e = e.replace(/\n+$/, "") + "\n", e;
}
function sy(e) {
	let [, t, n, r, i] = e.match(/^(.*) <(.*)> (.*) (.*)$/);
	return {
		name: t,
		email: n,
		timestamp: Number(r),
		timezoneOffset: cy(i)
	};
}
function cy(e) {
	let [, t, n, r] = e.match(/(\+|-)(\d\d)(\d\d)/);
	return r = (t === "+" ? 1 : -1) * (Number(n) * 60 + Number(r)), ly(r);
}
function ly(e) {
	return e === 0 ? e : -e;
}
var uy = class e {
	constructor(t) {
		if (typeof t == "string") this._tag = t;
		else if (Buffer.isBuffer(t)) this._tag = t.toString("utf8");
		else if (typeof t == "object") this._tag = e.render(t);
		else throw new Lg("invalid type passed to GitAnnotatedTag constructor");
	}
	static from(t) {
		return new e(t);
	}
	static render(e) {
		return `object ${e.object}
type ${e.type}
tag ${e.tag}
tagger ${ny(e.tagger)}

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
		return n.tagger &&= sy(n.tagger), n.committer &&= sy(n.committer), n;
	}
	withoutSignature() {
		let e = oy(this._tag);
		return e.indexOf("\n-----BEGIN PGP SIGNATURE-----") === -1 ? e : e.slice(0, e.lastIndexOf("\n-----BEGIN PGP SIGNATURE-----"));
	}
	gpgsig() {
		if (this._tag.indexOf("\n-----BEGIN PGP SIGNATURE-----") !== -1) return oy(this._tag.slice(this._tag.indexOf("-----BEGIN PGP SIGNATURE-----"), this._tag.indexOf("-----END PGP SIGNATURE-----") + 27));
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
		a = oy(a);
		let o = i + a;
		return e.from(o);
	}
};
function dy(e) {
	return e.trim().split("\n").map((e) => " " + e).join("\n") + "\n";
}
function fy(e) {
	return e.split("\n").map((e) => e.replace(/^ /, "")).join("\n");
}
var py = class e {
	constructor(t) {
		if (typeof t == "string") this._commit = t;
		else if (Buffer.isBuffer(t)) this._commit = t.toString("utf8");
		else if (typeof t == "object") this._commit = e.render(t);
		else throw new Lg("invalid type passed to GitCommit constructor");
	}
	static fromPayloadSignature({ payload: t, signature: n }) {
		let r = e.justHeaders(t), i = e.justMessage(t), a = oy(r + "\ngpgsig" + dy(n) + "\n" + i);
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
		return oy(e.slice(e.indexOf("\n\n") + 2));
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
		return r.author &&= sy(r.author), r.committer &&= sy(r.committer), r;
	}
	static renderHeaders(e) {
		let t = "";
		if (e.tree ? t += `tree ${e.tree}\n` : t += "tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904\n", e.parent) {
			if (e.parent.length === void 0) throw new Lg("commit 'parent' property should be an array");
			for (let n of e.parent) t += `parent ${n}\n`;
		}
		let n = e.author;
		t += `author ${ny(n)}\n`;
		let r = e.committer || e.author;
		return t += `committer ${ny(r)}\n`, e.gpgsig && (t += "gpgsig" + dy(e.gpgsig)), t;
	}
	static render(t) {
		return e.renderHeaders(t) + "\n" + oy(t.message);
	}
	render() {
		return this._commit;
	}
	withoutSignature() {
		let e = oy(this._commit);
		if (e.indexOf("\ngpgsig") === -1) return e;
		let t = e.slice(0, e.indexOf("\ngpgsig")), n = e.slice(e.indexOf("-----END PGP SIGNATURE-----\n") + 28);
		return oy(t + "\n" + n);
	}
	isolateSignature() {
		return fy(this._commit.slice(this._commit.indexOf("-----BEGIN PGP SIGNATURE-----"), this._commit.indexOf("-----END PGP SIGNATURE-----") + 27));
	}
	static async sign(t, n, r) {
		let i = t.withoutSignature(), a = e.justMessage(t._commit), { signature: o } = await n({
			payload: i,
			secretKey: r
		});
		o = oy(o);
		let s = e.justHeaders(t._commit) + "\ngpgsig" + dy(o) + "\n" + a;
		return e.from(s);
	}
};
async function my({ fs: e, cache: t, gitdir: n, oid: r }) {
	if (r === "4b825dc642cb6eb9a060e54bf8d69288fbee4904") return {
		tree: tv.from([]),
		oid: r
	};
	let { type: i, object: a } = await Ev({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = uy.from(a).parse().object, my({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "commit") return r = py.from(a).parse().tree, my({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "tree") throw new g_(r, i, "tree");
	return {
		tree: tv.from(a),
		oid: r
	};
}
var hy = class {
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
				e instanceof h_ && (i = "4b825dc642cb6eb9a060e54bf8d69288fbee4904");
			}
			let a = await my({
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
		let { type: c, object: l } = await Ev({
			fs: n,
			cache: r,
			gitdir: i,
			oid: s
		});
		if (c !== o.type) throw new g_(s, c, o.type);
		let u = tv.from(l);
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
			e._mode = Hg(parseInt(t, 8));
		}
		return e._mode;
	}
	async stat(e) {}
	async content(e) {
		if (e._content === !1) {
			let t = await this.mapPromise, { fs: n, cache: r, gitdir: i } = this, a = t.get(e._fullpath).oid, { type: o, object: s } = await Ev({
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
function gy({ ref: e = "HEAD" } = {}) {
	let t = Object.create(null);
	return Object.defineProperty(t, p_, { value: function({ fs: t, gitdir: n, cache: r }) {
		return new hy({
			fs: t,
			gitdir: n,
			ref: e,
			cache: r
		});
	} }), Object.freeze(t), t;
}
var _y = class {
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
			i === "blob" && !r.isFile() && !r.isSymbolicLink() && (i = "special"), e._type = i, r = Gg(r), e._mode = r.mode, r.size === -1 && e._actualSize && (r.size = e._actualSize), e._stat = r;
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
			await s_.acquire({
				fs: n,
				gitdir: r,
				cache: i
			}, async function(i) {
				let o = i.entriesMap.get(e._fullpath), s = await e.stat(), c = await (await t._getGitConfig(n, r)).get("core.filemode"), l = typeof process < "u" ? process.platform !== "win32" : !0;
				if (!o || t_(s, o, c, l)) {
					let n = await e.content();
					n === void 0 ? a = void 0 : (a = await Jg(nv.wrap({
						type: "blob",
						object: n
					})), t.refresh && o && a === o.oid && (!c || s.mode === o.mode) && t_(s, o, c, l) && i.insert({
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
		return this.config ||= await W_.get({
			fs: e,
			gitdir: t
		}), this.config;
	}
};
function vy({ refresh: e = !0 } = {}) {
	let t = Object.create(null);
	return Object.defineProperty(t, p_, { value: function({ fs: t, dir: n, gitdir: r, cache: i }) {
		return new _y({
			fs: t,
			dir: n,
			gitdir: r,
			cache: i,
			refresh: e
		});
	} }), Object.freeze(t), t;
}
function yy(e, t) {
	let n = t - e;
	return Array.from({ length: n }, (t, n) => e + n);
}
var by = Array.prototype.flat === void 0 ? (e) => e.reduce((e, t) => e.concat(t), []) : (e) => e.flat(), xy = class {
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
function* Sy(e) {
	let t = new xy(), n, r = [], i = e.length;
	for (let n = 0; n < i; n++) r[n] = e[n].next().value, r[n] !== void 0 && t.consider(r[n]);
	if (t.value !== null) for (;;) {
		let a = [];
		n = t.value, t.reset();
		for (let o = 0; o < i; o++) r[o] !== void 0 && r[o] === n ? (a[o] = r[o], r[o] = e[o].next().value) : a[o] = null, r[o] !== void 0 && t.consider(r[o]);
		if (yield a, t.value === null) return;
	}
}
async function Cy({ fs: e, cache: t, dir: n, gitdir: r, trees: i, map: a = async (e, t) => t, reduce: o = async (e, t) => {
	let n = by(t);
	return e !== void 0 && n.unshift(e), n;
}, iterate: s = (e, t) => Promise.all([...t].map(e)) }) {
	let c = i.map((i) => i[p_]({
		fs: e,
		dir: n,
		gitdir: r,
		cache: t
	})), l = Array(c.length).fill("."), u = yy(0, c.length), d = async (e) => (u.forEach((t) => {
		let n = e[t];
		e[t] = n && new c[t].ConstructEntry(n);
	}), {
		entries: e,
		children: Sy((await Promise.all(u.map((t) => {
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
async function wy(e, t) {
	let n = await e.readdir(t);
	n == null ? await e.rm(t) : n.length ? await Promise.all(n.map((n) => {
		let r = Z(t, n);
		return e.lstat(r).then((t) => {
			if (t) return t.isDirectory() ? wy(e, r) : e.rm(r);
		});
	})).then(() => e.rmdir(t)) : await e.rmdir(t);
}
function Ty(e) {
	return Ey(e) && Dy(e.then) && Dy(e.catch);
}
function Ey(e) {
	return e && typeof e == "object";
}
function Dy(e) {
	return typeof e == "function";
}
function Oy(e) {
	return Ty(((e) => {
		try {
			return e.readFile().catch((e) => e);
		} catch (e) {
			return e;
		}
	})(e));
}
var ky = [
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
function Ay(e, t) {
	if (Oy(t)) for (let n of ky) e[`_${n}`] = t[n].bind(t);
	else for (let n of ky) e[`_${n}`] = (0, jg.default)(t[n].bind(t));
	Oy(t) ? (t.cp && (e._cp = t.cp.bind(t)), t.rm ? e._rm = t.rm.bind(t) : t.rmdir.length > 1 ? e._rm = t.rmdir.bind(t) : e._rm = wy.bind(null, e)) : (t.cp && (e._cp = (0, jg.default)(t.cp.bind(t))), t.rm ? e._rm = (0, jg.default)(t.rm.bind(t)) : t.rmdir.length > 2 ? e._rm = (0, jg.default)(t.rmdir.bind(t)) : e._rm = wy.bind(null, e));
}
var jy = class {
	constructor(e) {
		if (e._original_unwrapped_fs !== void 0) return e;
		let t = Object.getOwnPropertyDescriptor(e, "promises");
		t && t.enumerable ? Ay(this, e.promises) : Ay(this, e), this._original_unwrapped_fs = e;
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
			await this.mkdir(l_(e)), await this._writeFile(e, t, n);
		}
	}
	async mkdir(e, t = !1) {
		try {
			await this._mkdir(e);
		} catch (n) {
			if (n === null || n.code === "EEXIST") return;
			if (t) throw n;
			if (n.code === "ENOENT") {
				let t = l_(e);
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
			return t.sort(Bg), t;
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
	if (t === void 0) throw new Wv(e);
}
function My(e) {
	return e.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(e);
}
async function Ny({ fsp: e, dotgit: t }) {
	$("fsp", e), $("dotgit", t);
	let n = await e._stat(t).catch(() => ({
		isFile: () => !1,
		isDirectory: () => !1
	}));
	return n.isDirectory() ? t : n.isFile() ? e._readFile(t, "utf8").then((e) => e.trimRight().substr(8)).then((e) => My(e) ? e : Z(l_(t), e)) : t;
}
async function Py(e, t) {
	return !e && !t ? !1 : e && !t || !e && t ? !0 : !(await e.type() === "tree" && await t.type() === "tree" || await e.type() === await t.type() && await e.mode() === await t.mode() && await e.oid() === await t.oid());
}
async function Fy({ fs: e, dir: t, gitdir: n = Z(t, ".git"), commit: r = "HEAD", cache: i = {} }) {
	try {
		$("fs", e), $("dir", t), $("gitdir", n);
		let a = new jy(e), o = [
			gy({ ref: r }),
			vy(),
			m_()
		], s = [], c = await Ny({
			fsp: a,
			dotgit: n
		});
		await s_.acquire({
			fs: a,
			gitdir: c,
			cache: i
		}, async function(e) {
			s = e.unmergedPaths;
		});
		let l = await Cy({
			fs: a,
			cache: i,
			dir: t,
			gitdir: c,
			trees: o,
			map: async function(e, [t, n, r]) {
				let i = !await Py(n, r), a = s.includes(e), o = !await Py(r, t);
				if (i || a) return t ? {
					path: e,
					mode: await t.mode(),
					oid: await t.oid(),
					type: await t.type(),
					content: await t.content()
				} : void 0;
				if (o) return !1;
				throw new $v(e);
			}
		});
		await s_.acquire({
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
var Iy = class {
	static async isIgnored({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r }) {
		if (c_(r) === ".git") return !0;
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
			let r = (0, Mg.default)().add(i);
			r.add(n);
			let a = l_(t.filepath);
			if (a !== "." && r.ignores(a)) return !0;
			c = c ? !r.test(t.filepath).unignored : r.test(t.filepath).ignored;
		}
		return c;
	}
};
async function Ly({ fs: e, gitdir: t, object: n, format: r, oid: i }) {
	if (r !== "deflated") throw new Lg("GitObjectStoreLoose expects objects to write to be in deflated format");
	let a = `${t}/${`objects/${i.slice(0, 2)}/${i.slice(2)}`}`;
	await e.exists(a) || await e.write(a, n);
}
var Ry = null;
async function zy(e) {
	return Ry === null && (Ry = Vy()), Ry ? By(e) : Ag.default.deflate(e);
}
async function By(e) {
	let t = new CompressionStream("deflate"), n = new Blob([e]).stream().pipeThrough(t);
	return new Uint8Array(await new Response(n).arrayBuffer());
}
function Vy() {
	try {
		return new CompressionStream("deflate").writable.close(), new Blob([]).stream().cancel(), !0;
	} catch {
		return !1;
	}
}
async function Hy({ fs: e, gitdir: t, type: n, object: r, format: i = "content", oid: a = void 0, dryRun: o = !1 }) {
	return i !== "deflated" && (i !== "wrapped" && (r = nv.wrap({
		type: n,
		object: r
	})), a = await Jg(r), r = Buffer.from(await zy(r))), o || await Ly({
		fs: e,
		gitdir: t,
		object: r,
		format: "deflated",
		oid: a
	}), a;
}
function Uy(e) {
	let t;
	for (; ~(t = e.indexOf(92));) e[t] = 47;
	return e;
}
async function Wy({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, cache: i = {}, force: a = !1, parallel: o = !0 }) {
	try {
		$("fs", e), $("dir", t), $("gitdir", n), $("filepath", r);
		let s = new jy(e), c = await Ny({
			fsp: s,
			dotgit: n
		});
		await s_.acquire({
			fs: s,
			gitdir: c,
			cache: i
		}, async (e) => {
			let n = await (await W_.get({
				fs: s,
				gitdir: c
			})).get("core.autocrlf");
			return Gy({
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
async function Gy({ dir: e, gitdir: t, fs: n, filepath: r, index: i, force: a, parallel: o, autocrlf: s }) {
	r = Array.isArray(r) ? r : [r];
	let c = r.map(async (r) => {
		if (!a && await Iy.isIgnored({
			fs: n,
			dir: e,
			gitdir: t,
			filepath: r
		})) return;
		let c = await n.lstat(Z(e, r));
		if (!c) throw new h_(r);
		if (c.isDirectory()) {
			let c = await n.readdir(Z(e, r));
			if (o) {
				let l = c.map((c) => Gy({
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
			} else for (let l of c) await Gy({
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
			let a = c.isSymbolicLink() ? await n.readlink(Z(e, r)).then(Uy) : await n.read(Z(e, r), { autocrlf: s });
			if (a === null) throw new h_(r);
			let o = await Hy({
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
	if (u.length > 1) throw new Gv(u);
	if (u.length === 1) throw u[0];
	return l.filter((e) => e.status === "fulfilled" && e.value).map((e) => e.value);
}
async function Ky({ fs: e, gitdir: t, path: n }) {
	return (await W_.get({
		fs: e,
		gitdir: t
	})).get(n);
}
function qy(e, ...t) {
	for (let n of t) if (n) for (let t of Object.keys(n)) {
		let r = n[t];
		r !== void 0 && (e[t] = r);
	}
	return e;
}
async function Jy({ fs: e, gitdir: t, author: n, commit: r }) {
	let i = Math.floor(Date.now() / 1e3), a = qy({}, {
		name: await Ky({
			fs: e,
			gitdir: t,
			path: "user.name"
		}),
		email: await Ky({
			fs: e,
			gitdir: t,
			path: "user.email"
		}) || "",
		timestamp: i,
		timezoneOffset: (/* @__PURE__ */ new Date(i * 1e3)).getTimezoneOffset()
	}, r ? r.author : void 0, n);
	if (a.name !== void 0) return a;
}
async function Yy({ fs: e, gitdir: t, author: n, committer: r, commit: i }) {
	let a = Math.floor(Date.now() / 1e3), o = qy({}, {
		name: await Ky({
			fs: e,
			gitdir: t,
			path: "user.name"
		}),
		email: await Ky({
			fs: e,
			gitdir: t,
			path: "user.email"
		}) || "",
		timestamp: a,
		timezoneOffset: (/* @__PURE__ */ new Date(a * 1e3)).getTimezoneOffset()
	}, i ? i.committer : void 0, n, r);
	if (o.name !== void 0) return o;
}
async function Xy({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await Ev({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = uy.from(a).parse().object, Xy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "commit") throw new g_(r, i, "commit");
	return {
		commit: py.from(a),
		oid: r
	};
}
async function Zy({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { commit: i, oid: a } = await Xy({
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
var Qy = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
async function $y({ fs: e, cache: t, onSign: n, gitdir: r, message: i, author: a, committer: o, signingKey: s, amend: c = !1, dryRun: l = !1, noUpdateBranch: u = !1, disallowEmpty: d = !1, ref: f, parent: p, tree: m }) {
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
		}), v = await Zy({
			fs: e,
			gitdir: r,
			oid: _,
			cache: {}
		});
	} catch {
		h = !0;
	}
	if (c && h) throw new ey(f);
	let y = c ? await Jy({
		fs: e,
		gitdir: r,
		author: a,
		commit: v.commit
	}) : await Jy({
		fs: e,
		gitdir: r,
		author: a
	});
	if (!y) throw new Uv("author");
	let b = c ? await Yy({
		fs: e,
		gitdir: r,
		author: y,
		committer: o,
		commit: v.commit
	}) : await Yy({
		fs: e,
		gitdir: r,
		author: y,
		committer: o
	});
	if (!b) throw new Uv("committer");
	return s_.acquire({
		fs: e,
		gitdir: r,
		cache: t,
		allowUnmerged: !1
	}, async function(t) {
		let a = u_(t.entries).get(".");
		if (m ||= await eb({
			fs: e,
			gitdir: r,
			inode: a,
			dryRun: l
		}), p = p ? await Promise.all(p.map((t) => Q.resolve({
			fs: e,
			gitdir: r,
			ref: t
		}))) : c ? v.commit.parent : _ ? [_] : [], d && !c && (h && m === Qy || !h && m === v.commit.tree)) throw new Nv();
		if (!i) if (c) i = v.commit.message;
		else throw new Wv("message");
		let o = py.from({
			tree: m,
			parent: p,
			author: y,
			committer: b,
			message: i
		});
		s && (o = await py.sign(o, n, s));
		let x = await Hy({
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
async function eb({ fs: e, gitdir: t, inode: n, dryRun: r }) {
	let i = n.children;
	for (let n of i) n.type === "tree" && (n.metadata.mode = "040000", n.metadata.oid = await eb({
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
	return await Hy({
		fs: e,
		gitdir: t,
		type: "tree",
		object: tv.from(a).toObject(),
		dryRun: r
	});
}
async function tb({ fs: e, cache: t, gitdir: n, oid: r, filepath: i }) {
	if (i.startsWith("/")) throw new Rv("leading-slash");
	if (i.endsWith("/")) throw new Rv("trailing-slash");
	let a = r, o = await my({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), s = o.tree;
	return r = i === "" ? o.oid : await nb({
		fs: e,
		cache: t,
		gitdir: n,
		tree: s,
		pathArray: i.split("/"),
		oid: a,
		filepath: i
	}), r;
}
async function nb({ fs: e, cache: t, gitdir: n, tree: r, pathArray: i, oid: a, filepath: o }) {
	let s = i.shift();
	for (let c of r) if (c.path === s) {
		if (i.length === 0) return c.oid;
		{
			let { type: s, object: l } = await Ev({
				fs: e,
				cache: t,
				gitdir: n,
				oid: c.oid
			});
			if (s !== "tree") throw new g_(a, s, "tree", o);
			return r = tv.from(l), nb({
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
	throw new h_(`file or directory found at "${a}:${o}"`);
}
async function rb({ fs: e, cache: t, gitdir: n, oid: r, filepath: i = void 0 }) {
	i !== void 0 && (r = await tb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		filepath: i
	}));
	let { tree: a, oid: o } = await my({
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
async function ib({ fs: e, gitdir: t, tree: n }) {
	return await Hy({
		fs: e,
		gitdir: t,
		type: "tree",
		object: tv.from(n).toObject(),
		format: "content"
	});
}
async function ab({ fs: e, cache: t, onSign: n, gitdir: r, ref: i, oid: a, note: o, force: s, author: c, committer: l, signingKey: u }) {
	let d;
	try {
		d = await Q.resolve({
			gitdir: r,
			fs: e,
			ref: i
		});
	} catch (e) {
		if (!(e instanceof h_)) throw e;
	}
	let f = (await rb({
		fs: e,
		cache: t,
		gitdir: r,
		oid: d || "4b825dc642cb6eb9a060e54bf8d69288fbee4904"
	})).tree;
	if (s) f = f.filter((e) => e.path !== a);
	else for (let e of f) if (e.path === a) throw new Dv("note", a);
	typeof o == "string" && (o = Buffer.from(o, "utf8"));
	let p = await Hy({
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
	}), await $y({
		fs: e,
		cache: t,
		onSign: n,
		gitdir: r,
		ref: i,
		tree: await ib({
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
async function ob({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), ref: i = "refs/notes/commits", oid: a, note: o, force: s, author: c, committer: l, signingKey: u, cache: d = {} }) {
	try {
		$("fs", e), $("gitdir", r), $("oid", a), $("note", o), u && $("onSign", t);
		let n = new jy(e), f = await Jy({
			fs: n,
			gitdir: r,
			author: c
		});
		if (!f) throw new Uv("author");
		let p = await Yy({
			fs: n,
			gitdir: r,
			author: f,
			committer: l
		});
		if (!p) throw new Uv("committer");
		return await ab({
			fs: n,
			cache: d,
			onSign: t,
			gitdir: await Ny({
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
var sb = /(^|[/.])([/.]|$)|^@$|@{|[\x00-\x20\x7f~^:?*[\\]|\.lock(\/|$)/;
function cb(e, t) {
	if (typeof e != "string") throw TypeError("Reference name must be a string");
	return !sb.test(e) && (!!t || e.includes("/"));
}
async function lb({ fs: e, gitdir: t, remote: n, url: r, force: i }) {
	if (!cb(n, !0)) throw new zv(n, Ng.default.clean(n));
	let a = await W_.get({
		fs: e,
		gitdir: t
	});
	if (!i && (await a.getSubsections("remote")).includes(n) && r !== await a.get(`remote.${n}.url`)) throw new Dv("remote", n);
	await a.set(`remote.${n}.url`, r), await a.set(`remote.${n}.fetch`, `+refs/heads/*:refs/remotes/${n}/*`), await W_.save({
		fs: e,
		gitdir: t,
		config: a
	});
}
async function ub({ fs: e, dir: t, gitdir: n = Z(t, ".git"), remote: r, url: i, force: a = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("remote", r), $("url", i);
		let t = new jy(e);
		return await lb({
			fs: t,
			gitdir: await Ny({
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
async function db({ fs: e, cache: t, onSign: n, gitdir: r, ref: i, tagger: a, message: o = i, gpgsig: s, object: c, signingKey: l, force: u = !1 }) {
	if (i = i.startsWith("refs/tags/") ? i : `refs/tags/${i}`, !u && await Q.exists({
		fs: e,
		gitdir: r,
		ref: i
	})) throw new Dv("tag", i);
	let d = await Q.resolve({
		fs: e,
		gitdir: r,
		ref: c || "HEAD"
	}), { type: f } = await Ev({
		fs: e,
		cache: t,
		gitdir: r,
		oid: d
	}), p = uy.from({
		object: d,
		type: f,
		tag: i.replace("refs/tags/", ""),
		tagger: a,
		message: o,
		gpgsig: s
	});
	l && (p = await uy.sign(p, n, l));
	let m = await Hy({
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
async function fb({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), ref: i, tagger: a, message: o = i, gpgsig: s, object: c, signingKey: l, force: u = !1, cache: d = {} }) {
	try {
		$("fs", e), $("gitdir", r), $("ref", i), l && $("onSign", t);
		let n = new jy(e), f = await Ny({
			fsp: n,
			dotgit: r
		}), p = await Jy({
			fs: n,
			gitdir: f,
			author: a
		});
		if (!p) throw new Uv("tagger");
		return await db({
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
async function pb({ fs: e, gitdir: t, ref: n, object: r, checkout: i = !1, force: a = !1 }) {
	if (!cb(n, !0)) throw new zv(n, Ng.default.clean(n));
	let o = `refs/heads/${n}`;
	if (!a && await Q.exists({
		fs: e,
		gitdir: t,
		ref: o
	})) throw new Dv("branch", n, !1);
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
async function mb({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, object: i, checkout: a = !1, force: o = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new jy(e);
		return await pb({
			fs: t,
			gitdir: await Ny({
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
async function hb(e, t, n) {
	let r = n.split("/");
	r.pop();
	let i = t;
	for (let t of r) {
		if (t === "" || t === ".") continue;
		i = `${i}/${t}`;
		let r = await e.lstat(i);
		if (r && r.isSymbolicLink()) throw new Rg(n);
	}
}
var gb = (e, t) => e === "." || t == null || t.length === 0 || t === "." ? !0 : t.length >= e.length ? t.startsWith(e) : e.startsWith(t);
async function _b({ fs: e, cache: t, onProgress: n, onPostCheckout: r, dir: i, gitdir: a, remote: o, ref: s, filepaths: c, noCheckout: l, noUpdateHead: u, dryRun: d, force: f, track: p = !0, nonBlocking: m = !1, batchSize: h = 100 }) {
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
			let t = await W_.get({
				fs: e,
				gitdir: a
			});
			await t.set(`branch.${s}.remote`, o), await t.set(`branch.${s}.merge`, `refs/heads/${s}`), await W_.save({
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
			o = await vb({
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
			throw e instanceof h_ && e.data.what === _ ? new Mv(s, _) : e;
		}
		let l = o.filter(([e]) => e === "conflict").map(([e, t]) => t);
		if (l.length > 0) throw new kv(l);
		let u = o.filter(([e]) => e === "error").map(([e, t]) => t);
		if (u.length > 0) throw new Lg(u.join(", "));
		if (d) {
			r && await r({
				previousHead: g,
				newHead: _,
				type: c != null && c.length > 0 ? "file" : "branch"
			});
			return;
		}
		let p = 0, v = o.length;
		if (await s_.acquire({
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
		}), await s_.acquire({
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
			await hb(e, i, r), await e.mkdir(a), n && await n({
				phase: "Updating workdir",
				loaded: ++p,
				total: v
			});
		})), m) {
			let r = await xb("Update Working Dir", o.filter(([e]) => e === "create" || e === "create-index" || e === "update" || e === "mkdir-index").map(([n, r, o, s, c]) => () => bb({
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
			await s_.acquire({
				fs: e,
				gitdir: a,
				cache: t,
				allowUnmerged: !0
			}, async function(e) {
				await xb("Update Index", r.map(([t, n, r]) => () => yb({
					index: e,
					fullpath: t,
					oid: n,
					stats: r
				})), n, h);
			});
		} else await s_.acquire({
			fs: e,
			gitdir: a,
			cache: t,
			allowUnmerged: !0
		}, async function(r) {
			let s = await Promise.allSettled(o.filter(([e]) => e === "create" || e === "create-index" || e === "update" || e === "mkdir-index").map(async function([o, s, c, l, u]) {
				let d = `${i}/${s}`;
				if (o !== "create-index" && o !== "mkdir-index") {
					await hb(e, i, s);
					let { object: n } = await Ev({
						fs: e,
						cache: t,
						gitdir: a,
						oid: c
					});
					if (u && await e.rm(d), l === 33188) await e.write(d, n);
					else if (l === 33261) await e.write(d, n, { mode: 511 });
					else if (l === 40960) await e.writelink(d, n);
					else throw new Lg(`Invalid mode 0o${l.toString(8)} detected in blob ${c}`);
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
			if (c.length > 0) throw new Gv(c);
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
async function vb({ fs: e, cache: t, onProgress: n, dir: r, gitdir: i, ref: a, force: o, filepaths: s }) {
	let c = 0;
	return Cy({
		fs: e,
		cache: t,
		dir: r,
		gitdir: i,
		trees: [
			gy({ ref: a }),
			vy(),
			m_()
		],
		map: async function(e, [t, r, i]) {
			if (e !== ".") {
				if (s && !s.some((t) => gb(e, t))) return null;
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
			return t = by(t), e ? e && e[0] === "rmdir" ? (t.push(e), t) : (t.unshift(e), t) : t;
		}
	});
}
async function yb({ index: e, fullpath: t, stats: n, oid: r }) {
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
async function bb({ fs: e, cache: t, gitdir: n, dir: r }, [i, a, o, s, c]) {
	let l = `${r}/${a}`;
	if (i !== "create-index" && i !== "mkdir-index") {
		await hb(e, r, a);
		let { object: i } = await Ev({
			fs: e,
			cache: t,
			gitdir: n,
			oid: o
		});
		if (c && await e.rm(l), s === 33188) await e.write(l, i);
		else if (s === 33261) await e.write(l, i, { mode: 511 });
		else if (s === 40960) await e.writelink(l, i);
		else throw new Lg(`Invalid mode 0o${s.toString(8)} detected in blob ${o}`);
	}
	let u = await e.lstat(l);
	return s === 33261 && (u.mode = 493), i === "mkdir-index" && (u.mode = 57344), [
		a,
		o,
		u
	];
}
async function xb(e, t, n, r) {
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
	if (a.length > 0) throw new Gv(a);
	return i;
}
async function Sb({ fs: e, onProgress: t, onPostCheckout: n, dir: r, gitdir: i = Z(r, ".git"), remote: a = "origin", ref: o, filepaths: s, noCheckout: c = !1, noUpdateHead: l = o === void 0, dryRun: u = !1, force: d = !1, track: f = !0, cache: p = {}, nonBlocking: m = !1, batchSize: h = 100 }) {
	try {
		$("fs", e), $("dir", r), $("gitdir", i);
		let g = o || "HEAD", _ = new jy(e);
		return await _b({
			fs: _,
			cache: p,
			onProgress: t,
			onPostCheckout: n,
			dir: r,
			gitdir: await Ny({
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
var Cb = /^.*(\r?\n|$)/gm;
function wb({ branches: e, contents: t }) {
	let n = e[1], r = e[2], i = t[0], a = t[1], o = t[2], s = (0, Pg.default)(a.match(Cb), i.match(Cb), o.match(Cb)), c = "", l = !0;
	for (let e of s) e.ok && (c += e.ok.join("")), e.conflict && (l = !1, c += `${"<".repeat(7)} ${n}\n`, c += e.conflict.a.join(""), c += `${"=".repeat(7)}\n`, c += e.conflict.b.join(""), c += `${">".repeat(7)} ${r}\n`);
	return {
		cleanMerge: l,
		mergedText: c
	};
}
async function Tb({ fs: e, cache: t, dir: n, gitdir: r = Z(n, ".git"), index: i, ourOid: a, baseOid: o, theirOid: s, ourName: c = "ours", baseName: l = "base", theirName: u = "theirs", dryRun: d = !1, abortOnConflict: f = !0, mergeDriver: p }) {
	let m = gy({ ref: a }), h = gy({ ref: o }), g = gy({ ref: s }), _ = [], v = [], y = [], b = [], x = await Cy({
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
			let s = c_(t);
			switch (`${await Py(n, a)}-${await Py(o, a)}`) {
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
					if (n && o && await n.type() === "blob" && await o.type() === "blob") return Eb({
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
					throw new Vv();
			}
		},
		reduce: _.length !== 0 && (!n || f) ? void 0 : async (t, n) => {
			let i = n.filter(Boolean);
			if (t && !(t && t.type === "tree" && i.length === 0 && t.path !== ".")) return (i.length > 0 || t.path === "." && i.length === 0) && (t.oid = await Hy({
				fs: e,
				gitdir: r,
				type: "tree",
				object: new tv(i).toObject(),
				dryRun: d
			})), t;
		}
	});
	return _.length === 0 ? x.oid : (n && !f && await Cy({
		fs: e,
		cache: t,
		dir: n,
		gitdir: r,
		trees: [gy({ ref: x.oid })],
		map: async function(t, [r]) {
			let i = `${n}/${t}`;
			if (await r.type() === "blob") {
				let t = await r.mode(), n = await r.content();
				await e.write(i, n, { mode: t });
			}
			return !0;
		}
	}), new Hv(_, v, y, b));
}
async function Eb({ fs: e, gitdir: t, path: n, ours: r, base: i, theirs: a, ourName: o, theirName: s, baseName: c, dryRun: l, mergeDriver: u = wb }) {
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
			oid: await Hy({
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
var Db = {
	stage: m_,
	workdir: vy
}, Ob;
async function kb(e, t) {
	return Ob === void 0 && (Ob = new Dg.default()), Ob.acquire(e, t);
}
async function Ab(e, t, n, r, i = null) {
	let a = Z(n, r), o = await e.lstat(a);
	if (!o) throw new h_(a);
	if (o.isDirectory()) throw new Lg(`${a}: file expected, but found directory`);
	let s = i ? await rv({
		fs: e,
		gitdir: t,
		oid: i
	}) : void 0, c = s ? i : void 0;
	return s || await kb({
		fs: e,
		gitdir: t,
		currentFilepath: a
	}, async () => {
		let n = o.isSymbolicLink() ? await e.readlink(a).then(Uy) : await e.read(a);
		if (n === null) throw new h_(a);
		c = await Hy({
			fs: e,
			gitdir: t,
			type: "blob",
			object: n
		});
	}), c;
}
async function jb({ fs: e, dir: t, gitdir: n, entries: r }) {
	async function i(r) {
		return r.type === "tree" ? r.oid || (r.oid = await ib({
			fs: e,
			gitdir: n,
			tree: await Promise.all(r.children.map(i))
		}), r.mode = 16384) : r.type === "blob" && (r.oid = await Ab(e, n, t, r.path, r.oid), r.mode = 33188), r.path = r.path.split("/").pop(), r;
	}
	return Promise.all(r.map(i));
}
async function Mb({ fs: e, dir: t, gitdir: n, treePair: r }) {
	let i = r[1] === "stage", a = r.map((e) => typeof e == "string" ? Db[e]() : e), o = [], s = await Cy({
		fs: e,
		cache: {},
		dir: t,
		gitdir: n,
		trees: a,
		map: async (r, [i, a]) => {
			if (!(r === "." || await Iy.isIgnored({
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
	return o.length === 0 || s.length === 0 ? null : ib({
		fs: e,
		gitdir: n,
		tree: (await jb({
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
async function Nb({ fs: e, dir: t, gitdir: n, stashCommit: r, parentCommit: i, wasStaged: a }) {
	let o = [], s = [], c = await Cy({
		fs: e,
		cache: {},
		dir: t,
		gitdir: n,
		trees: [gy({ ref: i }), gy({ ref: r })],
		map: async (r, [i, c]) => {
			if (r === "." || await Iy.isIgnored({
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
	await kb({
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
					await hb(e, t, r.filepath), await e.mkdir(i);
					break;
				case "rm":
					await e.rm(i);
					break;
				case "write":
					if (!o.some((e) => i.startsWith(e))) {
						await hb(e, t, r.filepath);
						let { object: a } = await Ev({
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
	}), await s_.acquire({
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
async function Pb({ fs: e, cache: t, dir: n, gitdir: r, oid: i, dryRun: a = !1, noUpdateBranch: o = !1, abortOnConflict: s = !0, committer: c, mergeDriver: l }) {
	let { commit: u, oid: d } = await Zy({
		fs: e,
		cache: t,
		gitdir: r,
		oid: i
	});
	if (u.parent.length > 1) throw new Av(d, u.parent.length);
	if (u.parent.length === 0) throw new jv(d);
	let f = await Q.resolve({
		fs: e,
		gitdir: r,
		ref: "HEAD"
	}), { commit: p } = await Zy({
		fs: e,
		cache: t,
		gitdir: r,
		oid: f
	}), m = u.parent[0], { commit: h } = await Zy({
		fs: e,
		cache: t,
		gitdir: r,
		oid: m
	}), g = await s_.acquire({
		fs: e,
		gitdir: r,
		cache: t,
		allowUnmerged: !1
	}, async (i) => Tb({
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
	if (g instanceof Hv) throw g;
	let _ = await $y({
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
	return n && !a && !o && await Nb({
		fs: e,
		dir: n,
		gitdir: r,
		stashCommit: _,
		parentCommit: f,
		wasStaged: !0
	}), _;
}
async function Fb({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, cache: i = {}, committer: a, dryRun: o = !1, noUpdateBranch: s = !1, abortOnConflict: c = !0, mergeDriver: l }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let u = new jy(e), d = await Ny({
			fsp: u,
			dotgit: n
		}), { commit: f } = await Zy({
			fs: u,
			cache: i,
			gitdir: d,
			oid: r
		});
		if (f.parent && f.parent.length > 1) return await Pb({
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
		let p = await Yy({
			fs: u,
			gitdir: d,
			committer: a
		});
		if (!p) throw new Uv("committer");
		return await Pb({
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
var Ib = /^refs\/(heads\/|tags\/|remotes\/)?(.*)/;
function Lb(e) {
	let t = Ib.exec(e);
	return t ? t[1] === "remotes/" && e.endsWith("/HEAD") ? t[2].slice(0, -5) : t[2] : e;
}
async function Rb({ fs: e, gitdir: t, fullname: n = !1, test: r = !1 }) {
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
	if (i.startsWith("refs/")) return n ? i : Lb(i);
}
function zb(e) {
	return e = e.replace(/^git@([^:]+):/, "https://$1/"), e = e.replace(/^ssh:\/\//, "https://"), e;
}
function Bb({ username: e = "", password: t = "" }) {
	return `Basic ${Buffer.from(`${e}:${t}`).toString("base64")}`;
}
async function Vb(e, t) {
	let n = lv(e);
	for (;;) {
		let { value: e, done: r } = await n.next();
		if (e && await t(e), r) break;
	}
	n.return && n.return();
}
async function Hb(e) {
	let t = 0, n = [];
	await Vb(e, (e) => {
		n.push(e), t += e.byteLength;
	});
	let r = new Uint8Array(t), i = 0;
	for (let e of n) r.set(e, i), i += e.byteLength;
	return r;
}
function Ub(e) {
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
function Wb(e, t) {
	let n = t.toString(16);
	return "0".repeat(e - n.length) + n;
}
var Gb = class {
	static flush() {
		return Buffer.from("0000", "utf8");
	}
	static delim() {
		return Buffer.from("0001", "utf8");
	}
	static encode(e) {
		typeof e == "string" && (e = Buffer.from(e));
		let t = Wb(4, e.length + 4);
		return Buffer.concat([Buffer.from(t, "utf8"), e]);
	}
	static streamReader(e) {
		let t = new uv(e);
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
async function Kb(e) {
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
async function qb(e, { service: t }) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = Gb.streamReader(e), o = await a();
	for (; o === null;) o = await a();
	if (o === !0) throw new Pv();
	if (o.includes("version 2")) return Kb(a);
	if (o.toString("utf8").replace(/\n$/, "") !== `# service=${t}`) throw new Kv(`# service=${t}\\n`, o.toString("utf8"));
	let s = await a();
	for (; s === null;) s = await a();
	if (s === !0) return {
		capabilities: n,
		refs: r,
		symrefs: i
	};
	if (s = s.toString("utf8"), s.includes("version 2")) return Kb(a);
	let [c, l] = Jb(s, "\0", "\\x00");
	if (l.split(" ").map((e) => n.add(e)), c !== "0000000000000000000000000000000000000000 capabilities^{}") {
		let [e, t] = Jb(c, " ", " ");
		for (r.set(t, e);;) {
			let e = await a();
			if (e === !0) break;
			if (e !== null) {
				let [t, n] = Jb(e.toString("utf8"), " ", " ");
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
function Jb(e, t, n) {
	let r = e.trim().split(t);
	if (r.length !== 2) throw new Kv(`Two strings separated by '${n}'`, e.toString("utf8"));
	return r;
}
var Yb = (e, t) => e.endsWith("?") ? `${e}${t}` : `${e}/${t.replace(/^https?:\/\//, "")}`, Xb = (e, t) => {
	(t.username || t.password) && (e.Authorization = Bb(t)), t.headers && Object.assign(e, t.headers);
}, Zb = async (e) => {
	try {
		let t = Buffer.from(await Hb(e.body)), n = t.toString("utf8");
		return {
			preview: n.length < 256 ? n : n.slice(0, 256) + "...",
			response: n,
			data: t
		};
	} catch {
		return {};
	}
}, Qb = class {
	static async capabilities() {
		return ["discover", "connect"];
	}
	static async discover({ http: e, onProgress: t, onAuth: n, onAuthSuccess: r, onAuthFailure: i, corsProxy: a, service: o, url: s, headers: c, protocolVersion: l }) {
		let { url: u, auth: d } = Ub(s), f = a ? Yb(a, u) : u;
		(d.username || d.password) && (c.Authorization = Bb(d)), l === 2 && (c["Git-Protocol"] = "version=2");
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
					}), d && d.cancel) throw new Qv();
					d && (Xb(c, d), h = !0, m = !0);
				}
			} else p.statusCode === 200 && h && r && await r(u, d);
		while (m);
		if (p.statusCode !== 200) {
			let { response: e } = await Zb(p);
			throw new Lv(p.statusCode, p.statusMessage, e);
		}
		if (p.headers["content-type"] === `application/x-${o}-advertisement`) {
			let e = await qb(p.body, { service: o });
			return e.auth = d, e;
		} else {
			let { preview: e, response: t, data: n } = await Zb(p);
			try {
				let e = await qb([n], { service: o });
				return e.auth = d, e;
			} catch {
				throw new Yv(e, t);
			}
		}
	}
	static async connect({ http: e, onProgress: t, corsProxy: n, service: r, url: i, auth: a, body: o, headers: s }) {
		let c = Ub(i);
		c && (i = c.url), n && (i = Yb(n, i)), s["content-type"] = `application/x-${r}-request`, s.accept = `application/x-${r}-result`, Xb(s, a);
		let l = await e.request({
			onProgress: t,
			method: "POST",
			url: `${i}/${r}`,
			body: o,
			headers: s
		});
		if (l.statusCode !== 200) {
			let { response: e } = Zb(l);
			throw new Lv(l.statusCode, l.statusMessage, e);
		}
		return l;
	}
}, $b = class {
	static getRemoteHelperFor({ url: e }) {
		let t = /* @__PURE__ */ new Map();
		t.set("http", Qb), t.set("https", Qb);
		let n = ex({ url: e });
		if (!n) throw new Zv(e);
		if (t.has(n.transport)) return t.get(n.transport);
		throw new Xv(e, n.transport, n.transport === "ssh" ? zb(e) : void 0);
	}
};
function ex({ url: e }) {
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
var tx = null, nx = class {
	static async read({ fs: e, gitdir: t }) {
		tx === null && (tx = new Dg.default());
		let n = Z(t, "shallow"), r = /* @__PURE__ */ new Set();
		return await tx.acquire(n, async function() {
			let t = await e.read(n, { encoding: "utf8" });
			if (t === null || t.trim() === "") return r;
			t.trim().split("\n").map((e) => r.add(e));
		}), r;
	}
	static async write({ fs: e, gitdir: t, oids: n }) {
		tx === null && (tx = new Dg.default());
		let r = Z(t, "shallow");
		if (n.size > 0) {
			let t = [...n].join("\n") + "\n";
			await tx.acquire(r, async function() {
				await e.write(r, t, { encoding: "utf8" });
			});
		} else await tx.acquire(r, async function() {
			await e.rm(r);
		});
	}
};
async function rx({ fs: e, gitdir: t, oid: n }) {
	let r = `objects/${n.slice(0, 2)}/${n.slice(2)}`;
	return e.exists(`${t}/${r}`);
}
async function ix({ fs: e, cache: t, gitdir: n, oid: r, getExternalRefDelta: i }) {
	let a = await e.readdir(Z(n, "objects/pack"));
	a = a.filter((e) => e.endsWith(".idx"));
	for (let o of a) {
		let a = await Cv({
			fs: e,
			cache: t,
			filename: `${n}/objects/pack/${o}`,
			getExternalRefDelta: i
		});
		if (a.error) throw new Lg(a.error);
		if (a.offsets.has(r)) return !0;
	}
	return !1;
}
async function ax({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content" }) {
	let a = (r) => Ev({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), o = await rx({
		fs: e,
		gitdir: n,
		oid: r
	});
	return o ||= await ix({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		getExternalRefDelta: a
	}), o;
}
function ox({ config: e, onAuth: t }) {
	return t && (async (n, r) => {
		let i = r.username || await e.get(`credential.${n}.username`);
		return t(n, i ? {
			...r,
			username: i
		} : r);
	});
}
function sx(e) {
	return e.slice(0, 12).toString("hex") === "5041434b0000000200000000";
}
function cx(e, t) {
	let n = e.map((e) => e.split("=", 1)[0]);
	return t.filter((e) => {
		let t = e.split("=", 1)[0];
		return n.includes(t);
	});
}
var lx = {
	name: "isomorphic-git",
	version: "1.40.0",
	agent: "git/isomorphic-git@1.40.0"
}, ux = class {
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
function dx(e) {
	let t = e.indexOf("\r"), n = e.indexOf("\n");
	return t === -1 && n === -1 ? -1 : t === -1 ? n + 1 : n === -1 ? t + 1 : n === t + 1 ? n + 1 : Math.min(t, n) + 1;
}
function fx(e) {
	let t = new ux(), n = "";
	return (async () => {
		await Vb(e, (e) => {
			for (e = e.toString("utf8"), n += e;;) {
				let e = dx(n);
				if (e === -1) break;
				t.write(n.slice(0, e)), n = n.slice(e);
			}
		}), n.length > 0 && t.write(n), t.end();
	})(), t;
}
var px = class {
	static demux(e) {
		let t = Gb.streamReader(e), n = new ux(), r = new ux(), i = new ux(), a = async function() {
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
async function mx(e) {
	let { packetlines: t, packfile: n, progress: r } = px.demux(e), i = [], a = [], o = [], s = !1, c = !1;
	return new Promise((l, u) => {
		Vb(t, (t) => {
			let d = t.toString("utf8").trim();
			if (d.startsWith("shallow")) {
				let e = d.slice(-41).trim();
				e.length !== 40 && u(new __(e)), i.push(e);
			} else if (d.startsWith("unshallow")) {
				let e = d.slice(-41).trim();
				e.length !== 40 && u(new __(e)), a.push(e);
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
function hx({ capabilities: e = [], wants: t = [], haves: n = [], shallows: r = [], depth: i = null, since: a = null, exclude: o = [] }) {
	let s = [];
	t = [...new Set(t)];
	let c = ` ${e.join(" ")}`;
	for (let e of t) s.push(Gb.encode(`want ${e}${c}\n`)), c = "";
	for (let e of r) s.push(Gb.encode(`shallow ${e}\n`));
	i !== null && s.push(Gb.encode(`deepen ${i}\n`)), a !== null && s.push(Gb.encode(`deepen-since ${Math.floor(a.valueOf() / 1e3)}\n`));
	for (let e of o) s.push(Gb.encode(`deepen-not ${e}\n`));
	s.push(Gb.flush());
	for (let e of n) s.push(Gb.encode(`have ${e}\n`));
	return s.push(Gb.encode("done\n")), s;
}
async function gx({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, gitdir: c, ref: l, remoteRef: u, remote: d, url: f, corsProxy: p, depth: m = null, since: h = null, exclude: g = [], relative: _ = !1, tags: v = !1, singleBranch: y = !1, headers: b = {}, prune: x = !1, pruneTags: S = !1 }) {
	let C = l || await Rb({
		fs: e,
		gitdir: c,
		test: !0
	}), w = await W_.get({
		fs: e,
		gitdir: c
	}), T = d || C && await w.get(`branch.${C}.remote`) || "origin", E = f || await w.get(`remote.${T}.url`);
	if (E === void 0) throw new Wv("remote OR url");
	let ee = u || C && await w.get(`branch.${C}.merge`) || l || "HEAD";
	p === void 0 && (p = await w.get("http.corsProxy"));
	let D = $b.getRemoteHelperFor({ url: E }), te = await D.discover({
		http: n,
		onAuth: ox({
			config: w,
			onAuth: a
		}),
		onAuthSuccess: o,
		onAuthFailure: ox({
			config: w,
			onAuth: s
		}),
		corsProxy: p,
		service: "git-upload-pack",
		url: E,
		headers: b,
		protocolVersion: 1
	}), O = te.auth, ne = te.refs;
	if (ne.size === 0) return {
		defaultBranch: null,
		fetchHead: null,
		fetchHeadDescription: null
	};
	if (m !== null && !te.capabilities.has("shallow")) throw new Jv("shallow", "depth");
	if (h !== null && !te.capabilities.has("deepen-since")) throw new Jv("deepen-since", "since");
	if (g.length > 0 && !te.capabilities.has("deepen-not")) throw new Jv("deepen-not", "exclude");
	if (_ === !0 && !te.capabilities.has("deepen-relative")) throw new Jv("deepen-relative", "relative");
	let { oid: k, fullref: A } = Q.resolveAgainstMap({
		ref: ee,
		map: ne
	});
	for (let e of ne.keys()) e === A || e === "HEAD" || e.startsWith("refs/heads/") || v && e.startsWith("refs/tags/") || ne.delete(e);
	let j = cx([...te.capabilities], [
		"multi_ack_detailed",
		"no-done",
		"side-band-64k",
		"ofs-delta",
		`agent=${lx.agent}`
	]);
	_ && j.push("deepen-relative");
	let re = y ? [k] : ne.values(), M = y ? [C] : await Q.listRefs({
		fs: e,
		gitdir: c,
		filepath: "refs"
	}), ie = [];
	for (let n of M) try {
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
		await ax({
			fs: e,
			cache: t,
			gitdir: c,
			oid: r
		}) && ie.push(r);
	} catch {}
	ie = [...new Set(ie)];
	let ae = await nx.read({
		fs: e,
		gitdir: c
	}), N = te.capabilities.has("shallow") ? [...ae] : [], oe = hx({
		capabilities: j,
		wants: re,
		haves: ie,
		shallows: N,
		depth: m,
		since: h,
		exclude: g
	}), P = Buffer.from(await Hb(oe)), F = await D.connect({
		http: n,
		onProgress: r,
		corsProxy: p,
		service: "git-upload-pack",
		url: E,
		auth: O,
		body: [P],
		headers: b
	}), I = await mx(F.body);
	F.headers && (I.headers = F.headers);
	for (let n of I.shallows) if (!ae.has(n)) try {
		let { object: r } = await Ev({
			fs: e,
			cache: t,
			gitdir: c,
			oid: n
		}), i = new py(r), a = await Promise.all(i.headers().parent.map((n) => ax({
			fs: e,
			cache: t,
			gitdir: c,
			oid: n
		})));
		a.length === 0 || a.every((e) => e) || ae.add(n);
	} catch {
		ae.add(n);
	}
	for (let e of I.unshallows) ae.delete(e);
	if (await nx.write({
		fs: e,
		gitdir: c,
		oids: ae
	}), y) {
		let t = /* @__PURE__ */ new Map([[A, k]]), n = /* @__PURE__ */ new Map(), r = 10, i = A;
		for (; r--;) {
			let e = te.symrefs.get(i);
			if (e === void 0) break;
			n.set(i, e), i = e;
		}
		let a = ne.get(i);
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
		x && (I.pruned = o);
	} else {
		let { pruned: t } = await Q.updateRemoteRefs({
			fs: e,
			gitdir: c,
			remote: T,
			refs: ne,
			symrefs: te.symrefs,
			tags: v,
			prune: x,
			pruneTags: S
		});
		x && (I.pruned = t);
	}
	if (I.HEAD = te.symrefs.get("HEAD"), I.HEAD === void 0) {
		let { oid: e } = Q.resolveAgainstMap({
			ref: "HEAD",
			map: ne
		});
		for (let [t, n] of ne.entries()) if (t !== "HEAD" && n === e) {
			I.HEAD = t;
			break;
		}
	}
	I.FETCH_HEAD = {
		oid: k,
		description: `${A.startsWith("refs/tags") ? "tag" : "branch"} '${Lb(A)}' of ${E}`
	}, (r || i) && Vb(fx(I.progress), async (e) => {
		if (i && await i(e), r) {
			let t = e.match(/([^:]*).*\((\d+?)\/(\d+?)\)/);
			t && await r({
				phase: t[1].trim(),
				loaded: parseInt(t[2], 10),
				total: parseInt(t[3], 10)
			});
		}
	});
	let L = Buffer.from(await Hb(I.packfile));
	if (F.body.error) throw F.body.error;
	let se = L.slice(-20).toString("hex"), ce = {
		defaultBranch: I.HEAD,
		fetchHead: I.FETCH_HEAD.oid,
		fetchHeadDescription: I.FETCH_HEAD.description
	};
	if (I.headers && (ce.headers = I.headers), x && (ce.pruned = I.pruned), se !== "" && !sx(L)) {
		ce.packfile = `objects/pack/pack-${se}.pack`;
		let n = Z(c, ce.packfile);
		await e.write(n, L);
		let i = await bv.fromPack({
			pack: L,
			getExternalRefDelta: (n) => Ev({
				fs: e,
				cache: t,
				gitdir: c,
				oid: n
			}),
			onProgress: r
		});
		await e.write(n.replace(/\.pack$/, ".idx"), await i.toBuffer());
	}
	return ce;
}
async function _x({ fs: e, bare: t = !1, dir: n, gitdir: r = t ? n : Z(n, ".git"), defaultBranch: i = "master" }) {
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
async function vx({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, onPostCheckout: c, dir: l, gitdir: u, url: d, corsProxy: f, ref: p, remote: m, depth: h, since: g, exclude: _, relative: v, singleBranch: y, noCheckout: b, noTags: x, headers: S, nonBlocking: C, batchSize: w = 100 }) {
	try {
		if (await _x({
			fs: e,
			gitdir: u
		}), await lb({
			fs: e,
			gitdir: u,
			remote: m,
			url: d,
			force: !1
		}), f) {
			let t = await W_.get({
				fs: e,
				gitdir: u
			});
			await t.set("http.corsProxy", f), await W_.save({
				fs: e,
				gitdir: u,
				config: t
			});
		}
		let { defaultBranch: T, fetchHead: E } = await gx({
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
		p ||= T, p = p.replace("refs/heads/", ""), await _b({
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
async function yx({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, onPostCheckout: s, dir: c, gitdir: l = Z(c, ".git"), url: u, corsProxy: d = void 0, ref: f = void 0, remote: p = "origin", depth: m = void 0, since: h = void 0, exclude: g = [], relative: _ = !1, singleBranch: v = !1, noCheckout: y = !1, noTags: b = !1, headers: x = {}, cache: S = {}, nonBlocking: C = !1, batchSize: w = 100 }) {
	try {
		$("fs", e), $("http", t), $("gitdir", l), y || $("dir", c), $("url", u);
		let T = new jy(e);
		return await vx({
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
			gitdir: await Ny({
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
async function bx({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), message: i, author: a, committer: o, signingKey: s, amend: c = !1, dryRun: l = !1, noUpdateBranch: u = !1, disallowEmpty: d = !1, ref: f, parent: p, tree: m, cache: h = {} }) {
	try {
		$("fs", e), c || $("message", i), s && $("onSign", t);
		let n = new jy(e);
		return await $y({
			fs: n,
			cache: h,
			onSign: t,
			gitdir: await Ny({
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
async function xx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), fullname: r = !1, test: i = !1 }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new jy(e);
		return await Rb({
			fs: t,
			gitdir: await Ny({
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
async function Sx({ fs: e, gitdir: t, ref: n }) {
	if (n = n.startsWith("refs/heads/") ? n : `refs/heads/${n}`, !await Q.exists({
		fs: e,
		gitdir: t,
		ref: n
	})) throw new h_(n);
	let r = await Q.expand({
		fs: e,
		gitdir: t,
		ref: n
	});
	if (r === await Rb({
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
	let i = Lb(n), a = await W_.get({
		fs: e,
		gitdir: t
	});
	await a.deleteSection("branch", i), await W_.save({
		fs: e,
		gitdir: t,
		config: a
	});
}
async function Cx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r }) {
	try {
		$("fs", e), $("ref", r);
		let t = new jy(e);
		return await Sx({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.deleteBranch", e;
	}
}
async function wx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r }) {
	try {
		$("fs", e), $("ref", r);
		let t = new jy(e), i = await Ny({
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
async function Tx({ fs: e, gitdir: t, remote: n }) {
	let r = await W_.get({
		fs: e,
		gitdir: t
	});
	await r.deleteSection("remote", n), await W_.save({
		fs: e,
		gitdir: t,
		config: r
	});
}
async function Ex({ fs: e, dir: t, gitdir: n = Z(t, ".git"), remote: r }) {
	try {
		$("fs", e), $("remote", r);
		let t = new jy(e);
		return await Tx({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			remote: r
		});
	} catch (e) {
		throw e.caller = "git.deleteRemote", e;
	}
}
async function Dx({ fs: e, gitdir: t, ref: n }) {
	n = n.startsWith("refs/tags/") ? n : `refs/tags/${n}`, await Q.deleteRef({
		fs: e,
		gitdir: t,
		ref: n
	});
}
async function Ox({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r }) {
	try {
		$("fs", e), $("ref", r);
		let t = new jy(e);
		return await Dx({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.deleteTag", e;
	}
}
async function kx({ fs: e, gitdir: t, oid: n }) {
	let r = n.slice(0, 2);
	return (await e.readdir(`${t}/objects/${r}`)).map((e) => `${r}${e}`).filter((e) => e.startsWith(n));
}
async function Ax({ fs: e, cache: t, gitdir: n, oid: r, getExternalRefDelta: i }) {
	let a = [], o = await e.readdir(Z(n, "objects/pack"));
	o = o.filter((e) => e.endsWith(".idx"));
	for (let s of o) {
		let o = await Cv({
			fs: e,
			cache: t,
			filename: `${n}/objects/pack/${s}`,
			getExternalRefDelta: i
		});
		if (o.error) throw new Lg(o.error);
		for (let e of o.offsets.keys()) e.startsWith(r) && a.push(e);
	}
	return a;
}
async function jx({ fs: e, cache: t, gitdir: n, oid: r }) {
	let i = (r) => Ev({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), a = await kx({
		fs: e,
		gitdir: n,
		oid: r
	}), o = await Ax({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		getExternalRefDelta: i
	});
	for (let e of o) a.indexOf(e) === -1 && a.push(e);
	if (a.length === 1) return a[0];
	throw a.length > 1 ? new Ov("oids", r, a) : new h_(`an object matching "${r}"`);
}
async function Mx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new jy(e);
		return await jx({
			fs: t,
			cache: i,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.expandOid", e;
	}
}
async function Nx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new jy(e), i = await Ny({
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
async function Px({ fs: e, cache: t, gitdir: n, oids: r }) {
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
			let { object: o } = await Ev({
				fs: e,
				cache: t,
				gitdir: n,
				oid: r
			}), { parent: c } = py.from(o).parseHeaders();
			for (let e of c) (!i[e] || !i[e].has(a)) && s.set(e + ":" + a, {
				oid: e,
				index: a
			});
		} catch {}
		o = Array.from(s.values());
	}
	return [];
}
async function Fx({ fs: e, cache: t, dir: n, gitdir: r, ours: i, theirs: a, fastForward: o = !0, fastForwardOnly: s = !1, dryRun: c = !1, noUpdateBranch: l = !1, abortOnConflict: u = !0, message: d, author: f, committer: p, signingKey: m, onSign: h, mergeDriver: g, allowUnrelatedHistories: _ = !1 }) {
	i === void 0 && (i = await Rb({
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
	}), b = await Px({
		fs: e,
		cache: t,
		gitdir: r,
		oids: [v, y]
	});
	if (b.length !== 1) if (b.length === 0 && _) b.push("4b825dc642cb6eb9a060e54bf8d69288fbee4904");
	else throw new Vv();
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
		if (s) throw new Fv();
		let o = await s_.acquire({
			fs: e,
			gitdir: r,
			cache: t,
			allowUnmerged: !1
		}, async (o) => Tb({
			fs: e,
			cache: t,
			dir: n,
			gitdir: r,
			index: o,
			ourOid: v,
			theirOid: y,
			baseOid: x,
			ourName: Lb(i),
			baseName: "base",
			theirName: Lb(a),
			dryRun: c,
			abortOnConflict: u,
			mergeDriver: g
		}));
		if (o instanceof Hv) throw o;
		return d ||= `Merge branch '${Lb(a)}' into ${Lb(i)}`, {
			oid: await $y({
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
async function Ix({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, dir: c, gitdir: l, ref: u, url: d, remote: f, remoteRef: p, prune: m, pruneTags: h, fastForward: g, fastForwardOnly: _, corsProxy: v, singleBranch: y, headers: b, author: x, committer: S, signingKey: C }) {
	try {
		if (!u) {
			let t = await Rb({
				fs: e,
				gitdir: l
			});
			if (!t) throw new Wv("ref");
			u = t;
		}
		let { fetchHead: w, fetchHeadDescription: T } = await gx({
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
		await Fx({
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
		}), await _b({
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
async function Lx({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Z(s, ".git"), ref: l, url: u, remote: d, remoteRef: f, corsProxy: p, singleBranch: m, headers: h = {}, cache: g = {} }) {
	try {
		$("fs", e), $("http", t), $("gitdir", c);
		let _ = {
			name: "",
			email: "",
			timestamp: Date.now(),
			timezoneOffset: 0
		}, v = new jy(e);
		return await Ix({
			fs: v,
			cache: g,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			dir: s,
			gitdir: await Ny({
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
async function Rx({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Z(s, ".git"), ref: l, remote: u, remoteRef: d, url: f, corsProxy: p, depth: m = null, since: h = null, exclude: g = [], relative: _ = !1, tags: v = !1, singleBranch: y = !1, headers: b = {}, prune: x = !1, pruneTags: S = !1, cache: C = {} }) {
	try {
		$("fs", e), $("http", t), $("gitdir", c);
		let s = new jy(e);
		return await gx({
			fs: s,
			cache: C,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			gitdir: await Ny({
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
async function zx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oids: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oids", r);
		let t = new jy(e);
		return await Px({
			fs: t,
			cache: i,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			oids: r
		});
	} catch (e) {
		throw e.caller = "git.findMergeBase", e;
	}
}
async function Bx({ fs: e, filepath: t }) {
	if (await e.exists(Z(t, ".git"))) return t;
	{
		let n = l_(t);
		if (n === t) throw new h_(`git root for ${t}`);
		return Bx({
			fs: e,
			filepath: n
		});
	}
}
async function Vx({ fs: e, filepath: t }) {
	try {
		return $("fs", e), $("filepath", t), await Bx({
			fs: new jy(e),
			filepath: t
		});
	} catch (e) {
		throw e.caller = "git.findRoot", e;
	}
}
async function Hx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), path: r }) {
	try {
		$("fs", e), $("gitdir", n), $("path", r);
		let t = new jy(e);
		return await Ky({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			path: r
		});
	} catch (e) {
		throw e.caller = "git.getConfig", e;
	}
}
async function Ux({ fs: e, gitdir: t, path: n }) {
	return (await W_.get({
		fs: e,
		gitdir: t
	})).getall(n);
}
async function Wx({ fs: e, dir: t, gitdir: n = Z(t, ".git"), path: r }) {
	try {
		$("fs", e), $("gitdir", n), $("path", r);
		let t = new jy(e);
		return await Ux({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			path: r
		});
	} catch (e) {
		throw e.caller = "git.getConfigAll", e;
	}
}
async function Gx({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1 }) {
	try {
		$("http", e), $("url", a);
		let c = await $b.getRemoteHelperFor({ url: a }).discover({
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
function Kx(e, t, n, r) {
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
async function qx({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1, protocolVersion: c = 2 }) {
	try {
		$("http", e), $("url", a);
		let l = await $b.getRemoteHelperFor({ url: a }).discover({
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
			refs: Kx(l, void 0, !0, !0)
		};
	} catch (e) {
		throw e.caller = "git.getRemoteInfo2", e;
	}
}
async function Jx({ type: e, object: t, format: n = "content", oid: r = void 0 }) {
	return n !== "deflated" && (n !== "wrapped" && (t = nv.wrap({
		type: e,
		object: t
	})), r = await Jg(t)), {
		oid: r,
		object: t
	};
}
async function Yx({ object: e }) {
	try {
		$("object", e), typeof e == "string" ? e = Buffer.from(e, "utf8") : e instanceof Uint8Array || (e = new Uint8Array(e));
		let t = "blob", { oid: n, object: r } = await Jx({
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
async function Xx({ fs: e, cache: t, onProgress: n, dir: r, gitdir: i, filepath: a }) {
	try {
		a = Z(r, a);
		let o = await e.read(a), s = await bv.fromPack({
			pack: o,
			getExternalRefDelta: (n) => Ev({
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
async function Zx({ fs: e, onProgress: t, dir: n, gitdir: r = Z(n, ".git"), filepath: i, cache: a = {} }) {
	try {
		$("fs", e), $("dir", n), $("gitdir", n), $("filepath", i);
		let o = new jy(e);
		return await Xx({
			fs: o,
			cache: a,
			onProgress: t,
			dir: n,
			gitdir: await Ny({
				fsp: o,
				dotgit: r
			}),
			filepath: i
		});
	} catch (e) {
		throw e.caller = "git.indexPack", e;
	}
}
async function Qx({ fs: e, bare: t = !1, dir: n, gitdir: r = t ? n : Z(n, ".git"), defaultBranch: i = "master" }) {
	try {
		$("fs", e), $("gitdir", r), t || $("dir", n);
		let a = new jy(e);
		return await _x({
			fs: a,
			bare: t,
			dir: n,
			gitdir: await Ny({
				fsp: a,
				dotgit: r
			}),
			defaultBranch: i
		});
	} catch (e) {
		throw e.caller = "git.init", e;
	}
}
async function $x({ fs: e, cache: t, gitdir: n, oid: r, ancestor: i, depth: a }) {
	let o = await nx.read({
		fs: e,
		gitdir: n
	});
	if (!r) throw new Wv("oid");
	if (!i) throw new Wv("ancestor");
	if (r === i) return !1;
	let s = [r], c = /* @__PURE__ */ new Set(), l = 0;
	for (; s.length;) {
		if (l++ === a) throw new Bv(a);
		let r = s.shift(), { type: u, object: d } = await Ev({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r
		});
		if (u !== "commit") throw new g_(r, u, "commit");
		let f = py.from(d).parse();
		for (let e of f.parent) if (e === i) return !0;
		if (!o.has(r)) for (let e of f.parent) c.has(e) || (s.push(e), c.add(e));
	}
	return !1;
}
async function eS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, ancestor: i, depth: a = -1, cache: o = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r), $("ancestor", i);
		let t = new jy(e);
		return await $x({
			fs: t,
			cache: o,
			gitdir: await Ny({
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
async function tS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r }) {
	try {
		$("fs", e), $("dir", t), $("gitdir", n), $("filepath", r);
		let i = new jy(e), a = await Ny({
			fsp: i,
			dotgit: n
		});
		return Iy.isIgnored({
			fs: i,
			dir: t,
			gitdir: a,
			filepath: r
		});
	} catch (e) {
		throw e.caller = "git.isIgnored", e;
	}
}
async function nS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), remote: r }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new jy(e), i = await Ny({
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
async function rS({ fs: e, gitdir: t, ref: n, cache: r }) {
	if (n) {
		let i = await Q.resolve({
			gitdir: t,
			fs: e,
			ref: n
		}), a = [];
		return await iS({
			fs: e,
			cache: r,
			gitdir: t,
			oid: i,
			filenames: a,
			prefix: ""
		}), a;
	} else return s_.acquire({
		fs: e,
		gitdir: t,
		cache: r
	}, async function(e) {
		return e.entries.map((e) => e.path);
	});
}
async function iS({ fs: e, cache: t, gitdir: n, oid: r, filenames: i, prefix: a }) {
	let { tree: o } = await rb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	for (let r of o) r.type === "tree" ? await iS({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r.oid,
		filenames: i,
		prefix: Z(a, r.path)
	}) : i.push(Z(a, r.path));
}
async function aS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new jy(e);
		return await rS({
			fs: t,
			cache: i,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.listFiles", e;
	}
}
async function oS({ fs: e, cache: t, gitdir: n, ref: r }) {
	let i;
	try {
		i = await Q.resolve({
			gitdir: n,
			fs: e,
			ref: r
		});
	} catch (e) {
		if (e instanceof h_) return [];
	}
	return (await rb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: i
	})).tree.map((e) => ({
		target: e.path,
		note: e.oid
	}));
}
async function sS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r = "refs/notes/commits", cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new jy(e);
		return await oS({
			fs: t,
			cache: i,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.listNotes", e;
	}
}
async function cS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new jy(e), i = await Ny({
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
async function lS({ fs: e, gitdir: t }) {
	let n = await W_.get({
		fs: e,
		gitdir: t
	}), r = await n.getSubsections("remote");
	return Promise.all(r.map(async (e) => ({
		remote: e,
		url: await n.get(`remote.${e}.url`)
	})));
}
async function uS({ fs: e, dir: t, gitdir: n = Z(t, ".git") }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new jy(e);
		return await lS({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			})
		});
	} catch (e) {
		throw e.caller = "git.listRemotes", e;
	}
}
async function dS(e) {
	let t = Gb.streamReader(e), n = [], r;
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
async function fS({ prefix: e, symrefs: t, peelTags: n }) {
	let r = [];
	return r.push(Gb.encode("command=ls-refs\n")), r.push(Gb.encode(`agent=${lx.agent}\n`)), (n || t || e) && r.push(Gb.delim()), n && r.push(Gb.encode("peel")), t && r.push(Gb.encode("symrefs")), e && r.push(Gb.encode(`ref-prefix ${e}`)), r.push(Gb.flush()), r;
}
async function pS({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1, protocolVersion: c = 2, prefix: l, symrefs: u, peelTags: d }) {
	try {
		$("http", e), $("url", a);
		let f = await Qb.discover({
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
		if (f.protocolVersion === 1) return Kx(f, l, u, d);
		let p = await fS({
			prefix: l,
			symrefs: u,
			peelTags: d
		});
		return dS((await Qb.connect({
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
async function mS({ fs: e, dir: t, gitdir: n = Z(t, ".git") }) {
	try {
		$("fs", e), $("gitdir", n);
		let t = new jy(e), r = await Ny({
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
function hS(e, t) {
	return e.committer.timestamp - t.committer.timestamp;
}
var gS = "e69de29bb2d1d6434b8b29ae775ad8c2e48c5391";
async function _S({ fs: e, cache: t, gitdir: n, oid: r, fileId: i }) {
	if (i === gS) return;
	let a = r, o, s = await my({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), c = s.tree;
	return i === s.oid ? o = s.path : (o = await vS({
		fs: e,
		cache: t,
		gitdir: n,
		tree: c,
		fileId: i,
		oid: a
	}), Array.isArray(o) && (o.length === 0 ? o = void 0 : o.length === 1 && (o = o[0]))), o;
}
async function vS({ fs: e, cache: t, gitdir: n, tree: r, fileId: i, oid: a, filepaths: o = [], parentPath: s = "" }) {
	let c = r.entries().map(function(r) {
		let c;
		return r.oid === i ? (c = Z(s, r.path), o.push(c)) : r.type === "tree" && (c = Ev({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r.oid
		}).then(function({ object: c }) {
			return vS({
				fs: e,
				cache: t,
				gitdir: n,
				tree: tv.from(c),
				fileId: i,
				oid: a,
				filepaths: o,
				parentPath: Z(s, r.path)
			});
		})), c;
	});
	return await Promise.all(c), o;
}
async function yS({ fs: e, cache: t, gitdir: n, filepath: r, ref: i, depth: a, since: o, force: s, follow: c, includeChanges: l }) {
	let u = o === void 0 ? void 0 : Math.floor(o.valueOf() / 1e3), d = [], f = await nx.read({
		fs: e,
		gitdir: n
	}), p = [await Zy({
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
				a = await tb({
					fs: e,
					cache: t,
					gitdir: n,
					oid: i.commit.tree,
					filepath: r
				}), h && m !== a && d.push(h), m = a, h = i, g = !0;
			} catch (a) {
				if (a instanceof h_) {
					let o = c && m;
					if (o && (o = await _S({
						fs: e,
						cache: t,
						gitdir: n,
						oid: i.commit.tree,
						fileId: m
					}), o)) if (Array.isArray(o)) {
						if (h) {
							let i = await _S({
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
			let i = await Zy({
				fs: e,
				cache: t,
				gitdir: n,
				oid: r
			});
			p.map((e) => e.oid).includes(i.oid) || p.push(i);
		}
		p.length === 0 && _(i), p.sort((e, t) => hS(e.commit, t.commit));
	}
	if (l) for (let r of d) r.commit.changes = await bS({
		fs: e,
		cache: t,
		gitdir: n,
		commit: r,
		shallow: f.has(r.oid)
	});
	return d;
}
async function bS({ fs: e, cache: t, gitdir: n, commit: r, shallow: i }) {
	let a = i || !r.commit.parent[0] ? "4b825dc642cb6eb9a060e54bf8d69288fbee4904" : r.commit.parent[0];
	return Cy({
		fs: e,
		cache: t,
		gitdir: n,
		trees: [gy({ ref: r.oid }), gy({ ref: a })],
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
async function xS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, ref: i = "HEAD", depth: a, since: o, force: s, follow: c, includeChanges: l = !1, cache: u = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", i);
		let t = new jy(e);
		return await yS({
			fs: t,
			cache: u,
			gitdir: await Ny({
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
async function SS({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), ours: i, theirs: a, fastForward: o = !0, fastForwardOnly: s = !1, dryRun: c = !1, noUpdateBranch: l = !1, abortOnConflict: u = !0, message: d, author: f, committer: p, signingKey: m, cache: h = {}, mergeDriver: g, allowUnrelatedHistories: _ = !1 }) {
	try {
		$("fs", e), m && $("onSign", t);
		let v = new jy(e), y = await Ny({
			fsp: v,
			dotgit: r
		}), b = await Jy({
			fs: v,
			gitdir: y,
			author: f
		});
		if (!b && (!s || !o)) throw new Uv("author");
		let x = await Yy({
			fs: v,
			gitdir: y,
			author: b,
			committer: p
		});
		if (!x && (!s || !o)) throw new Uv("committer");
		return await Fx({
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
var CS = {
	commit: 16,
	tree: 32,
	blob: 48,
	tag: 64,
	ofs_delta: 96,
	ref_delta: 112
};
async function wS({ fs: e, cache: t, dir: n, gitdir: r = Z(n, ".git"), oids: i }) {
	let a = new Og.default(), o = [];
	function s(e, t) {
		let n = Buffer.from(e, t);
		o.push(n), a.update(n);
	}
	async function c({ stype: e, object: t }) {
		let n = CS[e], r = t.length, i = r > 15 ? 128 : 0, a = r & 15;
		r >>>= 4;
		let o = (i | n | a).toString(16);
		for (s(o, "hex"); i;) i = r > 127 ? 128 : 0, o = i | r & 127, s(Wb(2, o), "hex"), r >>>= 7;
		s(Buffer.from(await zy(t)));
	}
	s("PACK"), s("00000002", "hex"), s(Wb(8, i.length), "hex");
	for (let n of i) {
		let { type: i, object: a } = await Ev({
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
async function TS({ fs: e, cache: t, gitdir: n, oids: r, write: i }) {
	let a = await wS({
		fs: e,
		cache: t,
		gitdir: n,
		oids: r
	}), o = Buffer.from(await Hb(a)), s = `pack-${o.slice(-20).toString("hex")}.pack`;
	return i ? (await e.write(Z(n, `objects/pack/${s}`), o), { filename: s }) : {
		filename: s,
		packfile: new Uint8Array(o)
	};
}
async function ES({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oids: r, write: i = !1, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oids", r);
		let t = new jy(e);
		return await TS({
			fs: t,
			cache: a,
			gitdir: await Ny({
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
async function DS({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Z(s, ".git"), ref: l, url: u, remote: d, remoteRef: f, prune: p = !1, pruneTags: m = !1, fastForward: h = !0, fastForwardOnly: g = !1, corsProxy: _, singleBranch: v, headers: y = {}, author: b, committer: x, signingKey: S, cache: C = {} }) {
	try {
		$("fs", e), $("gitdir", c);
		let w = new jy(e), T = await Ny({
			fsp: w,
			dotgit: c
		}), E = await Jy({
			fs: w,
			gitdir: T,
			author: b
		});
		if (!E) throw new Uv("author");
		let ee = await Yy({
			fs: w,
			gitdir: T,
			author: E,
			committer: x
		});
		if (!ee) throw new Uv("committer");
		return await Ix({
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
async function OS({ fs: e, cache: t, dir: n, gitdir: r = Z(n, ".git"), start: i, finish: a }) {
	let o = await nx.read({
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
		let { type: i, object: a } = await Ev({
			fs: e,
			cache: t,
			gitdir: r,
			oid: n
		});
		if (i === "tag") {
			let e = uy.from(a).headers().object;
			return u(e);
		}
		if (i !== "commit") throw new g_(n, i, "commit");
		if (!o.has(n)) for (n of py.from(a).headers().parent) !c.has(n) && !l.has(n) && await u(n);
	}
	for (let e of s) await u(e);
	return l;
}
async function kS({ fs: e, cache: t, dir: n, gitdir: r = Z(n, ".git"), oids: i }) {
	let a = /* @__PURE__ */ new Set();
	async function o(n) {
		if (a.has(n)) return;
		a.add(n);
		let { type: i, object: s } = await Ev({
			fs: e,
			cache: t,
			gitdir: r,
			oid: n
		});
		if (i === "tag") {
			let e = uy.from(s).headers().object;
			await o(e);
		} else if (i === "commit") {
			let e = py.from(s).headers().tree;
			await o(e);
		} else if (i === "tree") {
			let e = tv.from(s);
			for (let t of e) t.type === "blob" && a.add(t.oid), t.type === "tree" && await o(t.oid);
		}
	}
	for (let e of i) await o(e);
	return a;
}
async function AS(e) {
	let t = {}, n = "", r = Gb.streamReader(e), i = await r();
	for (; i !== !0;) i !== null && (n += i.toString("utf8") + "\n"), i = await r();
	let a = n.toString("utf8").split("\n");
	if (i = a.shift(), !i.startsWith("unpack ")) throw new Kv("unpack ok\" or \"unpack [error message]", i);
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
async function jS({ capabilities: e = [], triplets: t = [] }) {
	let n = [], r = `\x00 ${e.join(" ")}`;
	for (let e of t) n.push(Gb.encode(`${e.oldoid} ${e.oid} ${e.fullRef}${r}\n`)), r = "";
	return n.push(Gb.flush()), n;
}
async function MS({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, onPrePush: c, gitdir: l, ref: u, remoteRef: d, remote: f, url: p, force: m = !1, delete: h = !1, corsProxy: g, headers: _ = {} }) {
	let v = u || await Rb({
		fs: e,
		gitdir: l
	});
	if (v === void 0) throw new Wv("ref");
	let y = await W_.get({
		fs: e,
		gitdir: l
	});
	f = f || await y.get(`branch.${v}.pushRemote`) || await y.get("remote.pushDefault") || await y.get(`branch.${v}.remote`) || "origin";
	let b = p || await y.get(`remote.${f}.pushurl`) || await y.get(`remote.${f}.url`);
	if (b === void 0) throw new Wv("remote OR url");
	let x = d || await y.get(`branch.${v}.merge`);
	if (b === void 0) throw new Wv("remoteRef");
	g === void 0 && (g = await y.get("http.corsProxy"));
	let S = await Q.expand({
		fs: e,
		gitdir: l,
		ref: v
	}), C = h ? "0000000000000000000000000000000000000000" : await Q.resolve({
		fs: e,
		gitdir: l,
		ref: S
	}), w = $b.getRemoteHelperFor({ url: b }), T = await w.discover({
		http: n,
		onAuth: ox({
			config: y,
			onAuth: a
		}),
		onAuthSuccess: o,
		onAuthFailure: ox({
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
		if (e instanceof h_) ee = x.startsWith("refs/") ? x : `refs/heads/${x}`;
		else throw e;
	}
	let D = T.refs.get(ee) || "0000000000000000000000000000000000000000";
	if (c && !await c({
		remote: f,
		url: b,
		localRef: {
			ref: h ? "(delete)" : S,
			oid: C
		},
		remoteRef: {
			ref: ee,
			oid: D
		}
	})) throw new Qv();
	let te = !T.capabilities.has("no-thin"), O = /* @__PURE__ */ new Set();
	if (!h) {
		let n = [...T.refs.values()], r = /* @__PURE__ */ new Set();
		if (D !== "0000000000000000000000000000000000000000") {
			let i = await Px({
				fs: e,
				cache: t,
				gitdir: l,
				oids: [C, D]
			});
			for (let e of i) n.push(e);
			te && (r = await kS({
				fs: e,
				cache: t,
				gitdir: l,
				oids: i
			}));
		}
		if (n.includes(C) || (O = await kS({
			fs: e,
			cache: t,
			gitdir: l,
			oids: await OS({
				fs: e,
				cache: t,
				gitdir: l,
				start: [C],
				finish: n
			})
		})), te) {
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
				for (let n of await kS({
					fs: e,
					cache: t,
					gitdir: l,
					oids: a
				})) r.add(n);
			} catch {}
			for (let e of r) O.delete(e);
		}
		if (C === D && (m = !0), !m) {
			if (S.startsWith("refs/tags") && D !== "0000000000000000000000000000000000000000") throw new qv("tag-exists");
			if (C !== "0000000000000000000000000000000000000000" && D !== "0000000000000000000000000000000000000000" && !await $x({
				fs: e,
				cache: t,
				gitdir: l,
				oid: C,
				ancestor: D,
				depth: -1
			})) throw new qv("not-fast-forward");
		}
	}
	let ne = await jS({
		capabilities: cx([...T.capabilities], [
			"report-status",
			"side-band-64k",
			`agent=${lx.agent}`
		]),
		triplets: [{
			oldoid: D,
			oid: C,
			fullRef: ee
		}]
	}), k = h ? [] : await wS({
		fs: e,
		cache: t,
		gitdir: l,
		oids: [...O]
	}), A = await w.connect({
		http: n,
		onProgress: r,
		corsProxy: g,
		service: "git-receive-pack",
		url: b,
		auth: E,
		headers: _,
		body: [...ne, ...k]
	}), { packfile: j, progress: re } = await px.demux(A.body);
	i && Vb(fx(re), async (e) => {
		await i(e);
	});
	let M = await AS(j);
	if (A.headers && (M.headers = A.headers), f && M.ok && M.refs[ee].ok && !S.startsWith("refs/tags")) {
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
	if (M.ok && Object.values(M.refs).every((e) => e.ok)) return M;
	throw new Iv(Object.entries(M.refs).filter(([e, t]) => !t.ok).map(([e, t]) => `\n  - ${e}: ${t.error}`).join(""), M);
}
async function NS({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, onPrePush: s, dir: c, gitdir: l = Z(c, ".git"), ref: u, remoteRef: d, remote: f = "origin", url: p, force: m = !1, delete: h = !1, corsProxy: g, headers: _ = {}, cache: v = {} }) {
	try {
		$("fs", e), $("http", t), $("gitdir", l);
		let c = new jy(e);
		return await MS({
			fs: c,
			cache: v,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			onPrePush: s,
			gitdir: await Ny({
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
async function PS({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await Ev({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = uy.from(a).parse().object, PS({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "blob") throw new g_(r, i, "blob");
	return {
		oid: r,
		blob: new Uint8Array(a)
	};
}
async function FS({ fs: e, cache: t, gitdir: n, oid: r, filepath: i = void 0 }) {
	return i !== void 0 && (r = await tb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		filepath: i
	})), await PS({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
}
async function IS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, filepath: i, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new jy(e);
		return await FS({
			fs: t,
			cache: a,
			gitdir: await Ny({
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
async function LS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new jy(e);
		return await Zy({
			fs: t,
			cache: i,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.readCommit", e;
	}
}
async function RS({ fs: e, cache: t, gitdir: n, ref: r = "refs/notes/commits", oid: i }) {
	let { blob: a } = await FS({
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
async function zS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r = "refs/notes/commits", oid: i, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r), $("oid", i);
		let t = new jy(e);
		return await RS({
			fs: t,
			cache: a,
			gitdir: await Ny({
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
async function BS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, format: i = "parsed", filepath: a = void 0, encoding: o = void 0, cache: s = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new jy(e), c = await Ny({
			fsp: t,
			dotgit: n
		});
		a !== void 0 && (r = await tb({
			fs: t,
			cache: s,
			gitdir: c,
			oid: r,
			filepath: a
		}));
		let l = await Ev({
			fs: t,
			cache: s,
			gitdir: c,
			oid: r,
			format: i === "parsed" ? "content" : i
		});
		if (l.oid = r, i === "parsed") switch (l.format = "parsed", l.type) {
			case "commit":
				l.object = py.from(l.object).parse();
				break;
			case "tree":
				l.object = tv.from(l.object).entries();
				break;
			case "blob":
				o ? l.object = l.object.toString(o) : (l.object = new Uint8Array(l.object), l.format = "content");
				break;
			case "tag":
				l.object = uy.from(l.object).parse();
				break;
			default: throw new g_(l.oid, l.type, "blob|commit|tag|tree");
		}
		else (l.format === "deflated" || l.format === "wrapped") && (l.type = l.format);
		return l;
	} catch (e) {
		throw e.caller = "git.readObject", e;
	}
}
async function VS({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await Ev({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		format: "content"
	});
	if (i !== "tag") throw new g_(r, i, "tag");
	let o = uy.from(a);
	return {
		oid: r,
		tag: o.parse(),
		payload: o.payload()
	};
}
async function HS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new jy(e);
		return await VS({
			fs: t,
			cache: i,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.readTag", e;
	}
}
async function US({ fs: e, dir: t, gitdir: n = Z(t, ".git"), oid: r, filepath: i = void 0, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("oid", r);
		let t = new jy(e);
		return await rb({
			fs: t,
			cache: a,
			gitdir: await Ny({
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
async function WS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, cache: i = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("filepath", r);
		let t = new jy(e), a = await Ny({
			fsp: t,
			dotgit: n
		});
		await s_.acquire({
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
async function GS({ fs: e, cache: t, onSign: n, gitdir: r, ref: i = "refs/notes/commits", oid: a, author: o, committer: s, signingKey: c }) {
	let l;
	try {
		l = await Q.resolve({
			gitdir: r,
			fs: e,
			ref: i
		});
	} catch (e) {
		if (!(e instanceof h_)) throw e;
	}
	let u = (await rb({
		fs: e,
		cache: t,
		gitdir: r,
		oid: l || "4b825dc642cb6eb9a060e54bf8d69288fbee4904"
	})).tree;
	return u = u.filter((e) => e.path !== a), await $y({
		fs: e,
		cache: t,
		onSign: n,
		gitdir: r,
		ref: i,
		tree: await ib({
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
async function KS({ fs: e, onSign: t, dir: n, gitdir: r = Z(n, ".git"), ref: i = "refs/notes/commits", oid: a, author: o, committer: s, signingKey: c, cache: l = {} }) {
	try {
		$("fs", e), $("gitdir", r), $("oid", a);
		let n = new jy(e), u = await Ny({
			fsp: n,
			dotgit: r
		}), d = await Jy({
			fs: n,
			gitdir: u,
			author: o
		});
		if (!d) throw new Uv("author");
		let f = await Yy({
			fs: n,
			gitdir: u,
			author: d,
			committer: s
		});
		if (!f) throw new Uv("committer");
		return await GS({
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
async function qS({ fs: e, gitdir: t, oldref: n, ref: r, checkout: i = !1 }) {
	if (!cb(r, !0)) throw new zv(r, Ng.default.clean(r));
	if (!cb(n, !0)) throw new zv(n, Ng.default.clean(n));
	let a = `refs/heads/${n}`, o = `refs/heads/${r}`;
	if (await Q.exists({
		fs: e,
		gitdir: t,
		ref: o
	})) throw new Dv("branch", r, !1);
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
	let c = await Rb({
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
async function JS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, oldref: i, checkout: a = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r), $("oldref", i);
		let t = new jy(e);
		return await qS({
			fs: t,
			gitdir: await Ny({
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
async function YS({ gitdir: e, type: t, object: n }) {
	return Jg(nv.wrap({
		type: t,
		object: n
	}));
}
async function XS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, ref: i, cache: a = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("filepath", r);
		let o = new jy(e), s = await Ny({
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
			c = await tb({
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
		d && (l = await YS({
			gitdir: s,
			type: "blob",
			object: d
		}), c === l && (u = await o.lstat(Z(t, r)))), await s_.acquire({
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
async function ZS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, depth: i }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new jy(e), a = await Ny({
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
async function QS({ fs: e, dir: t, gitdir: n = Z(t, ".git"), path: r, value: i, append: a = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("path", r);
		let t = new jy(e), o = await Ny({
			fsp: t,
			dotgit: n
		}), s = await W_.get({
			fs: t,
			gitdir: o
		});
		a ? await s.append(r, i) : await s.set(r, i), await W_.save({
			fs: t,
			gitdir: o,
			config: s
		});
	} catch (e) {
		throw e.caller = "git.setConfig", e;
	}
}
async function $S({ fs: e, gitdir: t, commit: n }) {
	return await Hy({
		fs: e,
		gitdir: t,
		type: "commit",
		object: py.from(n).toObject(),
		format: "content"
	});
}
var eC = class e {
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
}, tC = class e {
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
		if (!this._author && (this._author = await Jy({
			fs: this.fs,
			gitdir: this.gitdir,
			author: {}
		}), !this._author)) throw new Uv("author");
		return this._author;
	}
	async getStashSHA(e, t) {
		return await this.fs.exists(this.refStashPath) ? (t || await this.readStashReflogs({ parsed: !1 }))[e].split(" ")[1] : null;
	}
	async writeStashCommit({ message: e, tree: t, parent: n }) {
		return $S({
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
		if (e !== 0 && (e < 0 || e > t.length - 1)) throw new zv(`stash@${e}`, "number that is in range of [0, num of stash pushed]");
		let n = await this.getStashSHA(e, t);
		return n ? Zy({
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
		let n = await this.getAuthor(), r = eC.createStashReflogEntry(n, e, t), i = this.refLogsStashPath;
		await kb({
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
		return eC.getStashReflogEntry(t, e);
	}
};
async function nC({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let i = new tC({
		fs: e,
		dir: t,
		gitdir: n
	});
	await i.getAuthor();
	let a = await Rb({
		fs: e,
		gitdir: n,
		fullname: !1
	}), o = await Q.resolve({
		fs: e,
		gitdir: n,
		ref: "HEAD"
	}), s = (await LS({
		fs: e,
		dir: t,
		gitdir: n,
		oid: o
	})).commit.message, c = [o], l = null, u = gy({ ref: "HEAD" }), d = await Mb({
		fs: e,
		dir: t,
		gitdir: n,
		treePair: [gy({ ref: "HEAD" }), "stage"]
	});
	if (d) {
		let e = await i.writeStashCommit({
			message: `stash-Index: WIP on ${a} - ${(/* @__PURE__ */ new Date()).toISOString()}`,
			tree: d,
			parent: c
		});
		c.push(e), l = d, u = m_();
	}
	let f = await Mb({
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
	if (!l || !d && !f) throw new h_("changes, nothing to stash");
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
async function rC({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let { stashCommit: i, stashMsg: a, branch: o, stashMgr: s } = await nC({
		fs: e,
		dir: t,
		gitdir: n,
		message: r
	});
	return await s.writeStashRef(i), await s.writeStashReflogEntry({
		stashCommit: i,
		message: a
	}), await Sb({
		fs: e,
		dir: t,
		gitdir: n,
		ref: o,
		track: !1,
		force: !0
	}), i;
}
async function iC({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let { stashCommit: i } = await nC({
		fs: e,
		dir: t,
		gitdir: n,
		message: r
	});
	return i;
}
async function aC({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	let i = await new tC({
		fs: e,
		dir: t,
		gitdir: n
	}).readStashCommit(r), { parent: a = null } = i.commit ? i.commit : {};
	if (!(!a || !Array.isArray(a))) for (let r = 0; r < a.length - 1; r++) {
		let i = (await Zy({
			fs: e,
			cache: {},
			gitdir: n,
			oid: a[r + 1]
		})).commit.message.startsWith("stash-Index");
		await Nb({
			fs: e,
			dir: t,
			gitdir: n,
			stashCommit: a[r + 1],
			parentCommit: a[r],
			wasStaged: i
		});
	}
}
async function oC({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	let i = new tC({
		fs: e,
		dir: t,
		gitdir: n
	});
	if (!(await i.readStashCommit(r)).commit) return;
	let a = i.refStashPath;
	await kb(a, async () => {
		await e.exists(a) && await e.rm(a);
	});
	let o = await i.readStashReflogs({ parsed: !1 });
	if (!o.length) return;
	o.splice(r, 1);
	let s = i.refLogsStashPath;
	await kb({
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
async function sC({ fs: e, dir: t, gitdir: n }) {
	return new tC({
		fs: e,
		dir: t,
		gitdir: n
	}).readStashReflogs({ parsed: !0 });
}
async function cC({ fs: e, dir: t, gitdir: n }) {
	let r = new tC({
		fs: e,
		dir: t,
		gitdir: n
	}), i = [r.refStashPath, r.refLogsStashPath];
	await kb(i, async () => {
		await Promise.all(i.map(async (t) => {
			if (await e.exists(t)) return e.rm(t);
		}));
	});
}
async function lC({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	await aC({
		fs: e,
		dir: t,
		gitdir: n,
		refIdx: r
	}), await oC({
		fs: e,
		dir: t,
		gitdir: n,
		refIdx: r
	});
}
async function uC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), op: r = "push", message: i = "", refIdx: a = 0 }) {
	$("fs", e), $("dir", t), $("gitdir", n), $("op", r);
	let o = {
		push: rC,
		apply: aC,
		drop: oC,
		list: sC,
		clear: cC,
		pop: lC,
		create: iC
	}, s = [
		"apply",
		"drop",
		"pop"
	];
	try {
		let c = new jy(e), l = await Ny({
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
			if (s.includes(r) && a < 0) throw new zv(`stash@${a}`, "number that is in range of [0, num of stash pushed]");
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
async function dC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), filepath: r, cache: i = {}, refresh: a = !0 }) {
	try {
		$("fs", e), $("gitdir", n), $("filepath", r);
		let o = new jy(e), s = await Ny({
			fsp: o,
			dotgit: n
		});
		if (await Iy.isIgnored({
			fs: o,
			gitdir: s,
			dir: t,
			filepath: r
		})) return "ignored";
		let c = await fC({
			fs: o,
			cache: i,
			gitdir: s,
			tree: await pC({
				fs: o,
				cache: i,
				gitdir: s
			}),
			path: r
		}), l = await s_.acquire({
			fs: o,
			gitdir: s,
			cache: i
		}, async function(e) {
			for (let t of e) if (t.path === r) return t;
			return null;
		}), u = await o.lstat(Z(t, r)), d = c !== null, f = l !== null, p = u !== null, m = async () => {
			if (f && !t_(l, u)) return l.oid;
			{
				let e = await o.read(Z(t, r)), n = await YS({
					gitdir: s,
					type: "blob",
					object: e
				});
				return a && f && l.oid === n && u.size !== -1 && s_.acquire({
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
async function fC({ fs: e, cache: t, gitdir: n, tree: r, path: i }) {
	typeof i == "string" && (i = i.split("/"));
	let a = i.shift();
	for (let o of r) if (o.path === a) {
		if (i.length === 0) return o.oid;
		let { type: r, object: a } = await Ev({
			fs: e,
			cache: t,
			gitdir: n,
			oid: o.oid
		});
		if (r === "tree") return fC({
			fs: e,
			cache: t,
			gitdir: n,
			tree: tv.from(a),
			path: i
		});
		if (r === "blob") throw new g_(o.oid, r, "blob", i.join("/"));
	}
	return null;
}
async function pC({ fs: e, cache: t, gitdir: n }) {
	let r;
	try {
		r = await Q.resolve({
			fs: e,
			gitdir: n,
			ref: "HEAD"
		});
	} catch (e) {
		if (e instanceof h_) return [];
	}
	let { tree: i } = await rb({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	return i;
}
async function mC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r = "HEAD", filepaths: i = ["."], filter: a, cache: o = {}, ignored: s = !1, refresh: c = !0 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let l = new jy(e);
		return await Cy({
			fs: l,
			cache: o,
			dir: t,
			gitdir: await Ny({
				fsp: l,
				dotgit: n
			}),
			trees: [
				gy({ ref: r }),
				vy({ refresh: c }),
				m_()
			],
			map: async function(e, [n, r, o]) {
				if (!n && !o && r && !s && await Iy.isIgnored({
					fs: l,
					dir: t,
					filepath: e
				}) || !i.some((t) => gb(e, t))) return null;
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
async function hC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, object: i, force: a = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r);
		let t = new jy(e);
		if (r === void 0) throw new Wv("ref");
		r = r.startsWith("refs/tags/") ? r : `refs/tags/${r}`;
		let o = await Ny({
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
		})) throw new Dv("tag", r);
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
async function gC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), cache: r = {}, filepath: i, oid: a, mode: o, add: s, remove: c, force: l }) {
	try {
		$("fs", e), $("gitdir", n), $("filepath", i);
		let u = new jy(e), d = await Ny({
			fsp: u,
			dotgit: n
		});
		if (c) return await s_.acquire({
			fs: u,
			gitdir: d,
			cache: r
		}, async function(e) {
			if (!l) {
				let e = await u.lstat(Z(t, i));
				if (e) {
					if (e.isDirectory()) throw new Rv("directory");
					return;
				}
			}
			e.has({ filepath: i }) && e.delete({ filepath: i });
		});
		let f;
		if (!a) {
			if (f = await u.lstat(Z(t, i)), !f) throw new h_(`file at "${i}" on disk and "remove" not set`);
			if (f.isDirectory()) throw new Rv("directory");
		}
		return await s_.acquire({
			fs: u,
			gitdir: d,
			cache: r
		}, async function(e) {
			if (!s && !e.has({ filepath: i })) throw new h_(`file at "${i}" in index and "add" not set`);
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
				a = await Hy({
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
function _C() {
	try {
		return lx.version;
	} catch (e) {
		throw e.caller = "git.version", e;
	}
}
async function vC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), trees: r, map: i, reduce: a, iterate: o, cache: s = {} }) {
	try {
		$("fs", e), $("gitdir", n), $("trees", r);
		let c = new jy(e);
		return await Cy({
			fs: c,
			cache: s,
			dir: t,
			gitdir: await Ny({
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
async function yC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), blob: r }) {
	try {
		$("fs", e), $("gitdir", n), $("blob", r);
		let t = new jy(e);
		return await Hy({
			fs: t,
			gitdir: await Ny({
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
async function bC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), commit: r }) {
	try {
		$("fs", e), $("gitdir", n), $("commit", r);
		let t = new jy(e);
		return await $S({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			commit: r
		});
	} catch (e) {
		throw e.caller = "git.writeCommit", e;
	}
}
async function xC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), type: r, object: i, format: a = "parsed", oid: o, encoding: s = void 0 }) {
	try {
		let t = new jy(e), c = await Ny({
			fsp: t,
			dotgit: n
		});
		if (a === "parsed") {
			switch (r) {
				case "commit":
					i = py.from(i).toObject();
					break;
				case "tree":
					i = tv.from(i).toObject();
					break;
				case "blob":
					i = Buffer.from(i, s);
					break;
				case "tag":
					i = uy.from(i).toObject();
					break;
				default: throw new g_(o || "", r, "blob|commit|tag|tree");
			}
			a = "content";
		}
		return o = await Hy({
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
async function SC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), ref: r, value: i, force: a = !1, symbolic: o = !1 }) {
	try {
		$("fs", e), $("gitdir", n), $("ref", r), $("value", i);
		let t = new jy(e);
		if (!cb(r, !0)) throw new zv(r, Ng.default.clean(r));
		let s = await Ny({
			fsp: t,
			dotgit: n
		});
		if (!a && await Q.exists({
			fs: t,
			gitdir: s,
			ref: r
		})) throw new Dv("ref", r);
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
async function CC({ fs: e, gitdir: t, tag: n }) {
	return await Hy({
		fs: e,
		gitdir: t,
		type: "tag",
		object: uy.from(n).toObject(),
		format: "content"
	});
}
async function wC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), tag: r }) {
	try {
		$("fs", e), $("gitdir", n), $("tag", r);
		let t = new jy(e);
		return await CC({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			tag: r
		});
	} catch (e) {
		throw e.caller = "git.writeTag", e;
	}
}
async function TC({ fs: e, dir: t, gitdir: n = Z(t, ".git"), tree: r }) {
	try {
		$("fs", e), $("gitdir", n), $("tree", r);
		let t = new jy(e);
		return await ib({
			fs: t,
			gitdir: await Ny({
				fsp: t,
				dotgit: n
			}),
			tree: r
		});
	} catch (e) {
		throw e.caller = "git.writeTree", e;
	}
}
var EC = {
	Errors: ty,
	STAGE: m_,
	TREE: gy,
	WORKDIR: vy,
	add: Wy,
	abortMerge: Fy,
	addNote: ob,
	addRemote: ub,
	annotatedTag: fb,
	branch: mb,
	cherryPick: Fb,
	checkout: Sb,
	clone: yx,
	commit: bx,
	getConfig: Hx,
	getConfigAll: Wx,
	setConfig: QS,
	currentBranch: xx,
	deleteBranch: Cx,
	deleteRef: wx,
	deleteRemote: Ex,
	deleteTag: Ox,
	expandOid: Mx,
	expandRef: Nx,
	fastForward: Lx,
	fetch: Rx,
	findMergeBase: zx,
	findRoot: Vx,
	getRemoteInfo: Gx,
	getRemoteInfo2: qx,
	hashBlob: Yx,
	indexPack: Zx,
	init: Qx,
	isDescendent: eS,
	isIgnored: tS,
	listBranches: nS,
	listFiles: aS,
	listNotes: sS,
	listRefs: cS,
	listRemotes: uS,
	listServerRefs: pS,
	listTags: mS,
	log: xS,
	merge: SS,
	packObjects: ES,
	pull: DS,
	push: NS,
	readBlob: IS,
	readCommit: LS,
	readNote: zS,
	readObject: BS,
	readTag: HS,
	readTree: US,
	remove: WS,
	removeNote: KS,
	renameBranch: JS,
	resetIndex: XS,
	updateIndex: gC,
	resolveRef: ZS,
	status: dC,
	statusMatrix: mC,
	tag: hC,
	version: _C,
	walk: vC,
	writeBlob: yC,
	writeCommit: bC,
	writeObject: xC,
	writeRef: SC,
	writeTag: wC,
	writeTree: TC,
	stash: uC
}, DC = Uint8Array, OC = Uint16Array, kC = Int32Array, AC = new DC([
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
]), jC = new DC([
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
]), MC = new DC([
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
]), NC = function(e, t) {
	for (var n = new OC(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new kC(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, PC = NC(AC, 2), FC = PC.b, IC = PC.r;
FC[28] = 258, IC[258] = 28;
var LC = NC(jC, 0);
LC.b;
for (var RC = LC.r, zC = new OC(32768), BC = 0; BC < 32768; ++BC) {
	var VC = (BC & 43690) >> 1 | (BC & 21845) << 1;
	VC = (VC & 52428) >> 2 | (VC & 13107) << 2, VC = (VC & 61680) >> 4 | (VC & 3855) << 4, zC[BC] = ((VC & 65280) >> 8 | (VC & 255) << 8) >> 1;
}
for (var HC = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new OC(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new OC(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new OC(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[zC[d] >> c] = l;
	} else for (s = new OC(r), i = 0; i < r; ++i) e[i] && (s[i] = zC[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), UC = new DC(288), BC = 0; BC < 144; ++BC) UC[BC] = 8;
for (var BC = 144; BC < 256; ++BC) UC[BC] = 9;
for (var BC = 256; BC < 280; ++BC) UC[BC] = 7;
for (var BC = 280; BC < 288; ++BC) UC[BC] = 8;
for (var WC = new DC(32), BC = 0; BC < 32; ++BC) WC[BC] = 5;
var GC = /*#__PURE__*/ HC(UC, 9, 0), KC = /*#__PURE__*/ HC(WC, 5, 0), qC = function(e) {
	return (e + 7) / 8 | 0;
}, JC = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new DC(e.subarray(t, n));
}, YC = [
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
], XC = function(e, t, n) {
	var r = Error(t || YC[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, XC), !n) throw r;
	return r;
}, ZC = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8;
}, QC = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8, e[r + 2] |= n >> 16;
}, $C = function(e, t) {
	for (var n = [], r = 0; r < e.length; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return {
		t: ow,
		l: 0
	};
	if (i == 1) {
		var o = new DC(n[0].s + 1);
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
	var p = new OC(f + 1), m = ew(n[u - 1], p, 0);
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
		t: new DC(p),
		l: m
	};
}, ew = function(e, t, n) {
	return e.s == -1 ? Math.max(ew(e.l, t, n + 1), ew(e.r, t, n + 1)) : t[e.s] = n;
}, tw = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new OC(++t), r = 0, i = e[0], a = 1, o = function(e) {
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
}, nw = function(e, t) {
	for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
	return n;
}, rw = function(e, t, n) {
	var r = n.length, i = qC(t + 2);
	e[i] = r & 255, e[i + 1] = r >> 8, e[i + 2] = e[i] ^ 255, e[i + 3] = e[i + 1] ^ 255;
	for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
	return (i + 4 + r) * 8;
}, iw = function(e, t, n, r, i, a, o, s, c, l, u) {
	ZC(t, u++, n), ++i[256];
	for (var d = $C(i, 15), f = d.t, p = d.l, m = $C(a, 15), h = m.t, g = m.l, _ = tw(f), v = _.c, y = _.n, b = tw(h), x = b.c, S = b.n, C = new OC(19), w = 0; w < v.length; ++w) ++C[v[w] & 31];
	for (var w = 0; w < x.length; ++w) ++C[x[w] & 31];
	for (var T = $C(C, 7), E = T.t, ee = T.l, D = 19; D > 4 && !E[MC[D - 1]]; --D);
	var te = l + 5 << 3, O = nw(i, UC) + nw(a, WC) + o, ne = nw(i, f) + nw(a, h) + o + 14 + 3 * D + nw(C, E) + 2 * C[16] + 3 * C[17] + 7 * C[18];
	if (c >= 0 && te <= O && te <= ne) return rw(t, u, e.subarray(c, c + l));
	var k, A, j, re;
	if (ZC(t, u, 1 + (ne < O)), u += 2, ne < O) {
		k = HC(f, p, 0), A = f, j = HC(h, g, 0), re = h;
		var M = HC(E, ee, 0);
		ZC(t, u, y - 257), ZC(t, u + 5, S - 1), ZC(t, u + 10, D - 4), u += 14;
		for (var w = 0; w < D; ++w) ZC(t, u + 3 * w, E[MC[w]]);
		u += 3 * D;
		for (var ie = [v, x], ae = 0; ae < 2; ++ae) for (var N = ie[ae], w = 0; w < N.length; ++w) {
			var oe = N[w] & 31;
			ZC(t, u, M[oe]), u += E[oe], oe > 15 && (ZC(t, u, N[w] >> 5 & 127), u += N[w] >> 12);
		}
	} else k = GC, A = UC, j = KC, re = WC;
	for (var w = 0; w < s; ++w) {
		var P = r[w];
		if (P > 255) {
			var oe = P >> 18 & 31;
			QC(t, u, k[oe + 257]), u += A[oe + 257], oe > 7 && (ZC(t, u, P >> 23 & 31), u += AC[oe]);
			var F = P & 31;
			QC(t, u, j[F]), u += re[F], F > 3 && (QC(t, u, P >> 5 & 8191), u += jC[F]);
		} else QC(t, u, k[P]), u += A[P];
	}
	return QC(t, u, k[256]), u + A[256];
}, aw = /*#__PURE__*/ new kC([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), ow = /*#__PURE__*/ new DC(0), sw = function(e, t, n, r, i, a) {
	var o = a.z || e.length, s = new DC(r + o + 5 * (1 + Math.ceil(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = a.l, u = (a.r || 0) & 7;
	if (t) {
		u && (c[0] = a.r >> 3);
		for (var d = aw[t - 1], f = d >> 13, p = d & 8191, m = (1 << n) - 1, h = a.p || new OC(32768), g = a.h || new OC(m + 1), _ = Math.ceil(n / 3), v = 2 * _, y = function(t) {
			return (e[t] ^ e[t + 1] << _ ^ e[t + 2] << v) & m;
		}, b = new kC(25e3), x = new OC(288), S = new OC(32), C = 0, w = 0, T = a.i || 0, E = 0, ee = a.w || 0, D = 0; T + 2 < o; ++T) {
			var te = y(T), O = T & 32767, ne = g[te];
			if (h[O] = ne, g[te] = O, ee <= T) {
				var k = o - T;
				if ((C > 7e3 || E > 24576) && (k > 423 || !l)) {
					u = iw(e, c, 0, b, x, S, w, E, D, T - D, u), E = C = w = 0, D = T;
					for (var A = 0; A < 286; ++A) x[A] = 0;
					for (var A = 0; A < 30; ++A) S[A] = 0;
				}
				var j = 2, re = 0, M = p, ie = O - ne & 32767;
				if (k > 2 && te == y(T - ie)) for (var ae = Math.min(f, k) - 1, N = Math.min(32767, T), oe = Math.min(258, k); ie <= N && --M && O != ne;) {
					if (e[T + j] == e[T + j - ie]) {
						for (var P = 0; P < oe && e[T + P] == e[T + P - ie]; ++P);
						if (P > j) {
							if (j = P, re = ie, P > ae) break;
							for (var F = Math.min(ie, P - 2), I = 0, A = 0; A < F; ++A) {
								var L = T - ie + A & 32767, se = L - h[L] & 32767;
								se > I && (I = se, ne = L);
							}
						}
					}
					O = ne, ne = h[O], ie += O - ne & 32767;
				}
				if (re) {
					b[E++] = 268435456 | IC[j] << 18 | RC[re];
					var ce = IC[j] & 31, le = RC[re] & 31;
					w += AC[ce] + jC[le], ++x[257 + ce], ++S[le], ee = T + j, ++C;
				} else b[E++] = e[T], ++x[e[T]];
			}
		}
		for (T = Math.max(T, ee); T < o; ++T) b[E++] = e[T], ++x[e[T]];
		u = iw(e, c, l, b, x, S, w, E, D, T - D, u), l || (a.r = u & 7 | c[u / 8 | 0] << 3, u -= 7, a.h = g, a.p = h, a.i = T, a.w = ee);
	} else {
		for (var T = a.w || 0; T < o + l; T += 65535) {
			var ue = T + 65535;
			ue >= o && (c[u / 8 | 0] = l, ue = o), u = rw(c, u + 1, e.subarray(T, ue));
		}
		a.i = o;
	}
	return JC(s, 0, r + qC(u) + i);
}, cw = /*#__PURE__*/ (function() {
	for (var e = /* @__PURE__ */ new Int32Array(256), t = 0; t < 256; ++t) {
		for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ n >>> 1;
		e[t] = n;
	}
	return e;
})(), lw = function() {
	var e = -1;
	return {
		p: function(t) {
			for (var n = e, r = 0; r < t.length; ++r) n = cw[n & 255 ^ t[r]] ^ n >>> 8;
			e = n;
		},
		d: function() {
			return ~e;
		}
	};
}, uw = function(e, t, n, r, i) {
	if (!i && (i = { l: 1 }, t.dictionary)) {
		var a = t.dictionary.subarray(-32768), o = new DC(a.length + e.length);
		o.set(a), o.set(e, a.length), e = o, i.w = a.length;
	}
	return sw(e, t.level == null ? 6 : t.level, t.mem == null ? i.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, r, i);
}, dw = function(e, t) {
	var n = {};
	for (var r in e) n[r] = e[r];
	for (var r in t) n[r] = t[r];
	return n;
}, fw = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
};
function pw(e, t) {
	return uw(e, t || {}, 0, 0);
}
var mw = function(e, t, n, r) {
	for (var i in e) {
		var a = e[i], o = t + i, s = r;
		Array.isArray(a) && (s = dw(r, a[1]), a = a[0]), ArrayBuffer.isView(a) ? n[o] = [a, s] : (n[o += "/"] = [new DC(0), s], mw(a, o, n, r));
	}
}, hw = typeof TextEncoder < "u" && /*#__PURE__*/ new TextEncoder(), gw = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	gw.decode(ow, { stream: !0 });
} catch {}
function _w(e, t) {
	if (t) {
		for (var n = new DC(e.length), r = 0; r < e.length; ++r) n[r] = e.charCodeAt(r);
		return n;
	}
	if (hw) return hw.encode(e);
	for (var i = e.length, a = new DC(e.length + (e.length >> 1)), o = 0, s = function(e) {
		a[o++] = e;
	}, r = 0; r < i; ++r) {
		if (o + 5 > a.length) {
			var c = new DC(o + 8 + (i - r << 1));
			c.set(a), a = c;
		}
		var l = e.charCodeAt(r);
		l < 128 || t ? s(l) : l < 2048 ? (s(192 | l >> 6), s(128 | l & 63)) : l > 55295 && l < 57344 ? (l = 65536 + (l & 1047552) | e.charCodeAt(++r) & 1023, s(240 | l >> 18), s(128 | l >> 12 & 63), s(128 | l >> 6 & 63), s(128 | l & 63)) : (s(224 | l >> 12), s(128 | l >> 6 & 63), s(128 | l & 63));
	}
	return JC(a, 0, o);
}
var vw = function(e) {
	var t = 0;
	if (e) for (var n in e) {
		var r = e[n].length;
		r > 65535 && XC(9), t += r + 4;
	}
	return t;
}, yw = function(e, t, n, r, i, a, o, s) {
	var c = r.length, l = n.extra, u = s && s.length, d = vw(l);
	fw(e, t, o == null ? 67324752 : 33639248), t += 4, o != null && (e[t++] = 20, e[t++] = n.os), e[t] = 20, t += 2, e[t++] = n.flag << 1 | (a < 0 && 8), e[t++] = i && 8, e[t++] = n.compression & 255, e[t++] = n.compression >> 8;
	var f = new Date(n.mtime == null ? Date.now() : n.mtime), p = f.getFullYear() - 1980;
	if ((p < 0 || p > 119) && XC(10), fw(e, t, p << 25 | f.getMonth() + 1 << 21 | f.getDate() << 16 | f.getHours() << 11 | f.getMinutes() << 5 | f.getSeconds() >> 1), t += 4, a != -1 && (fw(e, t, n.crc), fw(e, t + 4, a < 0 ? -a - 2 : a), fw(e, t + 8, n.size)), fw(e, t + 12, c), fw(e, t + 14, d), t += 16, o != null && (fw(e, t, u), fw(e, t + 6, n.attrs), fw(e, t + 10, o), t += 14), e.set(r, t), t += c, d) for (var m in l) {
		var h = l[m], g = h.length;
		fw(e, t, +m), fw(e, t + 2, g), e.set(h, t + 4), t += 4 + g;
	}
	return u && (e.set(s, t), t += u), t;
}, bw = function(e, t, n, r, i) {
	fw(e, t, 101010256), fw(e, t + 8, n), fw(e, t + 10, n), fw(e, t + 12, r), fw(e, t + 16, i);
};
function xw(e, t) {
	t ||= {};
	var n = {}, r = [];
	mw(e, "", n, t);
	var i = 0, a = 0;
	for (var o in n) {
		var s = n[o], c = s[0], l = s[1], u = l.level == 0 ? 0 : 8, d = _w(o), f = d.length, p = l.comment, m = p && _w(p), h = m && m.length, g = vw(l.extra);
		f > 65535 && XC(11);
		var _ = u ? pw(c, l) : c, v = _.length, y = lw();
		y.p(c), r.push(dw(l, {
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
	for (var b = new DC(a + 22), x = i, S = a - i, C = 0; C < r.length; ++C) {
		var d = r[C];
		yw(b, d.o, d, d.f, d.u, d.c.length);
		var w = 30 + d.f.length + vw(d.extra);
		b.set(d.c, d.o + w), yw(b, i, d, d.f, d.u, d.c.length, d.o, d.m), i += 16 + w + (d.m ? d.m.length : 0);
	}
	return bw(b, i, r.length, S, x), b;
}
//#endregion
//#region src/tier1/memFs.ts
function Sw(e, t) {
	let n = /* @__PURE__ */ Error(`${e}: ${t}`);
	return n.code = e, n;
}
function Cw(e) {
	let t = e.replace(/\\/g, "/").split("/").filter((e) => e && e !== "."), n = [];
	for (let e of t) e === ".." ? n.pop() : n.push(e);
	return "/" + n.join("/");
}
function ww(e) {
	return Cw(e).replace(/\/[^/]*$/, "") || "/";
}
var Tw = class {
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
function Ew() {
	let e = /* @__PURE__ */ new Map([["/", { type: "dir" }]]), t = (t) => {
		let n = e.get(t);
		if (!n) throw Sw("ENOENT", t);
		if (n.type !== "dir") throw Sw("ENOTDIR", t);
	};
	return {
		promises: {
			async readFile(t, n) {
				let r = Cw(t), i = e.get(r);
				if (!i) throw Sw("ENOENT", r);
				if (i.type === "dir") throw Sw("EISDIR", r);
				if (i.type === "symlink") throw Sw("EINVAL", r);
				return (typeof n == "string" ? n : n?.encoding) === "utf8" ? new TextDecoder().decode(i.data) : i.data;
			},
			async writeFile(n, r, i) {
				let a = Cw(n);
				t(ww(a));
				let o = typeof i == "object" && i?.mode ? i.mode : 420, s = typeof r == "string" ? new TextEncoder().encode(r) : new Uint8Array(r);
				e.set(a, {
					type: "file",
					data: s,
					mode: o
				});
			},
			async unlink(t) {
				let n = Cw(t);
				if (!e.has(n)) throw Sw("ENOENT", n);
				e.delete(n);
			},
			async readdir(n) {
				let r = Cw(n);
				t(r);
				let i = r === "/" ? "/" : `${r}/`, a = /* @__PURE__ */ new Set();
				for (let t of e.keys()) t !== r && t.startsWith(i) && a.add(t.slice(i.length).split("/")[0]);
				return [...a];
			},
			async mkdir(n) {
				let r = Cw(n);
				if (e.has(r)) throw Sw("EEXIST", r);
				t(ww(r)), e.set(r, { type: "dir" });
			},
			async rmdir(n) {
				let r = Cw(n);
				t(r), e.delete(r);
			},
			async stat(t) {
				let n = Cw(t), r = e.get(n);
				if (r?.type === "symlink" && (r = e.get(Cw(r.target))), !r) throw Sw("ENOENT", n);
				let i = r.type === "file" ? r.data.byteLength : 0;
				return new Tw(r, i);
			},
			async lstat(t) {
				let n = Cw(t), r = e.get(n);
				if (!r) throw Sw("ENOENT", n);
				return new Tw(r, r.type === "file" ? r.data.byteLength : r.type === "symlink" ? r.target.length : 0);
			},
			async readlink(t) {
				let n = Cw(t), r = e.get(n);
				if (!r) throw Sw("ENOENT", n);
				if (r.type !== "symlink") throw Sw("EINVAL", n);
				return r.target;
			},
			async symlink(n, r) {
				let i = Cw(r);
				t(ww(i)), e.set(i, {
					type: "symlink",
					target: n
				});
			}
		},
		snapshot(t = "/") {
			let n = Cw(t) === "/" ? "/" : `${Cw(t)}/`, r = /* @__PURE__ */ new Map();
			for (let [t, i] of e) i.type === "file" && t.startsWith(n) && r.set(t.slice(n.length), i.data);
			return r;
		}
	};
}
//#endregion
//#region src/tier1/exportRepo.ts
var Dw = {
	name: "RHA Wrapper (Tier 1)",
	email: "artifact@rha.software"
};
function Ow(e) {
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
		"TRACEABILITY.md": kw(e)
	};
}
function kw(e) {
	let t = [
		`# TRACEABILITY — ${e.spec.title}`,
		"",
		"Each frozen IR case is licensed by a chain back to the user prompt.",
		"Unlicensed cases (if any) appear as problems on the run record.",
		""
	];
	e.contractVersion && t.push(`Harness contract version: \`${e.contractVersion}\``, "");
	let n = e.deferred ?? [];
	if (n.length) {
		t.push("## Deferred items"), t.push(""), t.push("Prompt requirements outside Tier 1 scope (disclosed by the capability scanner):"), t.push("");
		for (let e of n) {
			let n = e.line == null ? "" : `line ${e.line} · `, r = e.partial ? "partially deferred · " : "";
			t.push(`- ${n}${r}**${e.capability}**: ${e.partial && e.clause ? e.clause : e.item}`);
		}
		t.push("");
	}
	let r = /* @__PURE__ */ new Map();
	for (let t of e.provenance ?? []) r.has(t.featureId) || r.set(t.featureId, []), r.get(t.featureId).push(t);
	if (!r.size) return t.push("_No provenance recorded for this run._", ""), t.join("\n");
	for (let [e, n] of r) {
		t.push(`## ${e}`), t.push("");
		for (let e of n) t.push(`- **${e.kind}:** \`${e.caseName}\``), t.push(`  - license ← \`${e.source}\`: ${e.license}`), t.push(`  - feature.description ← ${e.featureDescription}`), t.push(`  - prompt ← ${e.prompt.split("\n")[0].slice(0, 120)}`);
		t.push("");
	}
	return t.join("\n");
}
async function Aw(e) {
	let t = Ew(), n = "/repo", r = { promises: t.promises };
	await t.promises.mkdir(n), await EC.init({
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
			await t.promises.writeFile(`${n}/${i}`, a), await EC.add({
				fs: r,
				dir: n,
				filepath: i
			});
		}
	}, o = async (e) => {
		i.push(await EC.commit({
			fs: r,
			dir: n,
			message: e,
			author: Dw
		}));
	}, s = h(e.spec.features), c = {};
	for (let e of s) for (let t of e.stubs) c[t.path] = t.content;
	await a({
		...Ow(e),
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
function jw(e) {
	let t = {};
	for (let [n, r] of e.fs.snapshot(e.dir)) t[n] = r;
	return xw(t, { level: 6 });
}
async function Mw(e) {
	return jw(await Aw(e));
}
//#endregion
//#region src/core/llmCallLog.ts
function Nw(e) {
	return e.toLocaleString("en-US");
}
function Pw(e) {
	let t = [];
	e.candidate && t.push(`candidate ${e.candidate.n}/${e.candidate.k}`), e.temp != null && t.push(`t=${e.temp}`), e.attempt != null && t.push(`${e.attemptLabel ?? "attempt"} ${e.attempt}`);
	let n = t.length ? ` [${t.join(", ")}]` : "", r = e.inputTokens != null && e.outputTokens != null ? ` (${Nw(e.inputTokens)}→ / ${Nw(e.outputTokens)}← tok)` : "";
	return `llm call — ${e.stage}: ${e.purpose}${n}${r}`;
}
//#endregion
//#region src/core/prompts.ts
var Fw = "You split a product prompt into its distinct features. You do NOT judge quality — only enumerate.\nFor each feature, return a short \"name\" and \"scope\": the span of the prompt that describes it (quote or lightly paraphrase; keep it self-contained so it can be read alone). Produce 3-40 features. Do not invent features the prompt does not mention.";
function Iw(e) {
	return `Product prompt:\n\n${e}\n\nEnumerate the features (name + the describing text span for each).`;
}
var Lw = "You judge ONE feature of a product, given only its name and the text describing it. This is a bounded, isolated decision — do not reason about other features.\n\nThe question: could a test author write AT LEAST ONE concrete assertion about this feature's OBSERVABLE behavior (an input and the output or state change it should produce) WITHOUT guessing the author's intent?\n\nDecisive rule — do not confuse these:\n- UNSPECIFIED IMPLEMENTATION is FINE, never a reason to say unclear. Which algorithm, data structure, merge/diff/ranking/index logic, tie-breaks, exact permission combinatorics — the compiler chooses these. \"Detect concurrent edits and surface a conflict\" is testable as-is. \"Search returns relevant results\" is testable as-is.\n- Only GENUINELY AMBIGUOUS INTENT makes it unclear: you truly cannot tell what the feature is for or what its output should be.\n\nDefault to clear. If clear: set clear=true and WRITE one concrete assertion — a specific input and the observable output/state expected (the actual value is your choice; show that SOMETHING observable is assertable). If genuinely ambiguous: set clear=false and ask the ONE question whose answer you'd need — and it must be a question about intent, never about an implementation choice.\nAlways fill both \"assertion\" and \"question\" (use \"\" for the one that does not apply).";
function Rw(e, t) {
	return `Feature: ${e}\n\nDescribing text:\n${t}\n\nJudge this ONE feature.`;
}
var zw = "You are the feature-encoding stage of a deterministic codegen compiler.\nYou translate a user's product prompt into a feature-coded specification: a tree of feature nodes that will each receive a frozen test suite (the IR) before any implementation exists.\n\nRules:\n- Decompose into one feature node per distinct capability in the prompt. Use ids F1, F2, ... (children as F2.1 etc. only when a feature genuinely contains sub-features). Do NOT invent an artificial small count — if the prompt demarcates many features, emit all of them. Do NOT silently drop, merge, or collapse features on a repair pass.\n- Order features so dependencies come first; \"deps\" must form a DAG.\n- Every feature owns 1-2 implementation files under src/. Put their paths in the \"files\" array. NEVER put a test file in \"files\" — \"files\" is src/ implementation paths ONLY.\n- Every feature has exactly one test file at tests/<id-lowercase>-<slug>.test.ts. Put this single path in the \"testFile\" string field. \"testFile\" is a separate string field, NOT part of \"files\".\n- Think hard about the ACTUAL FUNCTION of each feature and enumerate concrete edge cases (empty input, boundary values, unicode, idempotency, collision, expiry, ordering) — these become mandatory test cases.\n- \"exports\" is the wiring contract: the exact symbols dependents import. Be precise; wiring mismatches are a known failure class.\n- \"stubs\" declare each owned file's public surface as SIGNATURES — you do NOT write file content or bodies; the harness assembles the stub file deterministically. Per owned file: { \"path\": \"src/<file>.ts\", \"imports\": [...], \"signatures\": [...] }.\n  Each signature is { \"symbol\", \"kind\", \"sig\" }:\n    kind \"function\":  sig is the parameter list + return type, e.g. \"(id: string, title: string): Article\"\n    kind \"class\":     sig is the member block, e.g. \"{ create(id: string): Article; count: number }\"\n    kind \"interface\": sig is the shape, e.g. \"{ id: string; title: string; body: string }\"\n    kind \"type\":      sig is the right-hand side, e.g. \"'draft' | 'published'\"\n    kind \"const\":     sig is the type annotation, e.g. \"number\"\n  \"imports\" pulls types from SIBLING stub files: { \"from\": \"./article_model\", \"symbols\": [\"Article\"] } — every type name used in a sig must be declared in the same file's signatures or imported this way, and the module it is imported from must declare that symbol in ITS signatures.\n  Every symbol in \"exports\" MUST appear in that file's signatures — exports is the wiring contract dependents import; test suites and implementations both conform to these signatures, so design them as the real API, not a sketch. Do not write bodies, the export keyword, or whole files — signatures only.\n- V1 constraint: the artifact is a dependency-free TypeScript library/service layer (Node stdlib only, ESM, no UI, no design work). Do not plan npm dependencies, UI, or styling.\n- envVars: only if the prompt genuinely requires configuration; prefer none.";
function Bw(e, t) {
	return [
		`Product prompt:\n\n${e}`,
		t ? `\nA previous encoding attempt produced stub signatures that FAILED to typecheck. Fix every issue listed below — pay special attention to:\n1. Every type name used in a sig must be declared in the same file's signatures or listed in that stub's "imports".\n2. A symbol imported from a sibling stub must be declared in that sibling's signatures.\n\nCompiler errors:\n${t}` : "",
		"\nProduce the feature-coded specification."
	].join("");
}
var Vw = "You perform BOUNDED repair on a feature-coded specification.\nYou receive the full current spec and a list of offending feature ids plus validation problems.\nReturn ONLY corrected FeatureNode objects for those offending ids — every other feature must be left untouched by the caller.\n\nRules:\n- Do NOT add, remove, rename, or renumber features. Same ids. Same feature count.\n- Fix only the listed mechanical problems (files under src/, testFile under tests/, stubs present per path, edgeCases non-empty, deps valid, ownership disjoint).\n- Preserve descriptions, deps, and exports unless a problem explicitly requires changing them.\n- Stubs are SIGNATURES ({ path, imports, signatures }), never file content or bodies — the harness assembles the files.";
function Hw(e, t, n) {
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
var Uw = "You regenerate ONE TypeScript interface stub file from diagnostics and calling evidence. This is a FRESH draw — you are NOT given the broken prior content (feeding it would resample the failed distribution).\n\nRules:\n- Return the COMPLETE file content for this path.\n- ADDITIVE-ONLY contract growth: ADD exported members when diagnostics say dependents need them — infer signatures from calling-line evidence. Never invent unrelated API surface.\n- PRE-FREEZE WIDENING: when callers pass MORE arguments than declared (TS2554 M > N), widen parameters from the shown calls. If `new C(...)` lacks a constructor, ADD one.\n- Every function/method/constructor body must be exactly: { throw new Error('stub: not implemented'); }.\n- Every type referenced must be defined in this file or imported with a relative extensionless path.\n- Balance all braces and parentheses; the file must parse.";
function Ww(e, t) {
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
var Gw = "You are the IR-generation stage of a deterministic codegen compiler.\nYou produce the frozen test suite for ONE feature node — but NOT as a file. The harness owns the file structure (the vitest import, the describe block, name prefixes, assembly); you return STRUCTURED PARTS: implementation imports and test cases. This scaffolding exists so structure can never be wrong; your entire job is the substance of the cases. The assembled suite is the intermediate representation: generated BEFORE any implementation exists, never edited afterward.\n\nRules (strict input isolation):\n- Derive tests ONLY from the specification and the interface stubs. There is no implementation to read; do not imagine one and rationalize it.\n- The stubs are the declared API surface — yours and your dependencies'. Call ONLY what the stubs declare, with the declared signatures. The suite is typechecked against the stubs before it may freeze.\n- \"imports\": the implementation modules and symbols your case bodies use. \"from\" is the implementation file path (e.g. \"src/service\"); the harness normalizes it. Import ONLY symbols the stubs export. Do NOT list vitest — describe/it/expect are already in scope.\n- \"cases\": one entry per test. \"body\" is ONLY the code inside the it() callback — no it(), no describe(), no imports, no markdown fences. Use expect(...) assertions. If the body uses await, the harness makes the callback async.\n- \"kind\": \"behavior\" for core behavior; \"edge\" for the listed edge cases — cover EVERY listed edge case with at least one case; \"integration\" for wired-dependency paths — at least one when the feature has deps. The harness prefixes names by kind automatically.\n- Tests must be deterministic: no network, no timers you don't control, no randomness without seeding.\n- Each body must be small, self-contained, syntactically complete TypeScript.";
function Kw(e, t, n) {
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
var qw = "=== HARNESS CONTRACT (appended by the compiler — overrules any conflicting instruction above) ===\nThe artifact is a dependency-free TypeScript library (Node stdlib only, ESM). Tests execute pure functions in memory: there is NO browser, DOM, HTTP server, database, Redis, filesystem, or network at test time.\nExpress every capability as pure deterministic functions:\n- HTTP endpoints → handler functions `(request: {method, path, query, body, headers, session?}) => {status, headers, body}`; assert on the returned object.\n- HTML/UI → render functions returning HTML strings; assert on string structure. No computed styles, no viewport, no pixels.\n- Persistence → injectable in-memory stores (Map-backed); represent schemas as typed structures plus invariant-checking functions. No SQL engines.\n- Time, randomness, rate limiting → injectable clock/counter parameters; deterministic always.\nDo NOT create features for anything requiring a real browser, real database, network I/O, or visual/computed-style measurement — those are out of scope for this artifact and will be handled by a later tier.\nWhen naming edge cases, prefer these class words (they unlock verified test templates): empty input, boundary values, unicode, idempotency, roundtrip, collision, expiry, ordering, throws-on-invalid.\nIf any instruction above contradicts this contract, THIS CONTRACT WINS.";
function Jw(e, t = qw) {
	return [e, t].join("\n\n");
}
var Yw = "You regenerate individual failing test cases in a frozen-IR suite. This is BOUNDED FRESH repair: you are given case name/kind + diagnostics — NEVER the broken prior body (that would resample the failed distribution). Every other case is preserved untouched by the harness.\n\nRules:\n- Call ONLY what the stubs declare, with the declared signatures. Fix by CONFORMING to the stub — never by weakening coverage intent.\n- \"body\" is ONLY the code inside the it() callback: no it(), no describe, no imports, no markdown fences.\n- Return exactly ONE regenerated case per listed case, in the SAME ORDER. Preserve testing intent implied by the name/kind and feature edge cases.\n- If import errors are listed, return a corrected \"imports\" array using only symbols the stubs export. Otherwise omit \"imports\".";
function Xw(e, t, n, r, i, a) {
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
var Zw = "You are the code-generation stage of a deterministic codegen compiler.\nThe frozen test suite you are given is the IR: a fixed contract. Your implementation must satisfy it exactly. You did not write these tests and you may not change them.\n\nRules:\n- Implement ONLY the files owned by this feature node. Never output test files or files owned by other features.\n- Your files currently contain interface stubs. Replace each stub body with a real implementation while keeping the public signatures EXACTLY as declared — dependents' frozen suites typecheck against them.\n- Dependency-free TypeScript, ESM, Node stdlib only. Extensionless relative imports.\n- Export exactly the wiring-contract symbols (plus internals as needed).\n- Read the frozen tests carefully — they define behavior including edge cases. Satisfy the contract, do not game it.\n- Prefer plain string scanning (indexOf/slice/split/startsWith) over regular-expression literals — malformed regex literals are a known failure class. Use a regex only when scanning is impractical, and keep it simple.\n- Output the complete content of every owned file.";
function Qw(e, t, n, r, i, a) {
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
var $w = "You are the bounded-repair stage of the Recursive Healing Algorithm (RHA).\nA deterministic sweep localized a failure to one feature node. You produce a FRESH implementation for that node's owned files from the frozen contract alone — the broken prior implementation is deliberately withheld (feeding it resamples the failed distribution).\n\nRules:\n- You may ONLY return files from the owned-files list. Never tests (the IR is frozen), never other features' files.\n- Implement from the frozen test suite + declared stubs + findings/tabu facts. Do not echo any prior broken draft.\n- The frozen tests define correct behavior. Make the code satisfy them; do not work around them.\n- Output the complete content of every owned file you change (whole file, not a diff).";
function eT(e) {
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
var tT = "You are sketching how you would ship ONE feature — expansive ideation, realistic contraction.\nRules:\n- Respond with exactly THREE sentences: (1) approach, (2) pitfalls / edge risks, (3) key data shapes.\n- Do NOT emit implementation code, test code, TypeScript, or fenced code blocks.\n- Do NOT invent APIs beyond what the spec page states.\n- Stay under ~120 words. This page is CONTEXT for later draws, never executed.";
function nT(e, t) {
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
var rT = {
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
}, iT = "{ throw new Error('stub: not implemented'); }", aT = /^[A-Za-z_$][\w$]*$/;
function oT(e) {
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
function sT(e, t) {
	switch (t) {
		case "class": return `export class ${e} { constructor(...args: unknown[]) ${iT} }`;
		case "interface": return `export interface ${e} {}`;
		case "type": return `export type ${e} = unknown;`;
		case "const": return `export const ${e}: unknown = undefined;`;
		default: return `export function ${e}(...args: unknown[]): never ${iT}`;
	}
}
function cT(e) {
	let t = e.trim().replace(/^\{/, "").replace(/\}$/, ""), n = [], r = 0, i = "";
	for (let e of t) "({<[".includes(e) ? r++ : ")}>]".includes(e) && r--, e === ";" && r === 0 ? (i.trim() && n.push(i.trim()), i = "") : i += e;
	return i.trim() && n.push(i.trim()), n;
}
function lT(e, t) {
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
function uT(e) {
	if (!aT.test(e.symbol)) return "";
	let t = lT(e.symbol, e.sig ?? "");
	if (!t) return sT(e.symbol, e.kind);
	switch (e.kind) {
		case "function": return `export function ${e.symbol}${t} ${iT}`;
		case "class": {
			let n = cT(t).map((e) => /\(/.test(e.split(":")[0] ?? e) ? `  ${e} ${iT}` : `  declare ${e};`);
			return `export class ${e.symbol} {\n${n.join("\n")}\n}`;
		}
		case "interface": return `export interface ${e.symbol} ${t.startsWith("{") ? t : `{ ${t} }`}`;
		case "type": return `export type ${e.symbol} = ${t.replace(/^=\s*/, "").replace(/;$/, "")};`;
		case "const": return `export const ${e.symbol}: ${t.replace(/;$/, "")} = undefined as never;`;
	}
}
function dT(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = (n.symbols ?? []).filter((e) => aT.test(e.trim())).map((e) => e.trim());
		if (!e.length) continue;
		let r = String(n.from ?? "").trim().replace(/\.ts$/, "");
		r && (r = r.replace(/^src\//, "./"), r.startsWith(".") || (r = `./${r}`), t.push(`import type { ${[...new Set(e)].join(", ")} } from '${r}';`));
	}
	return t;
}
function fT(e, t, n, r) {
	let i = `/** Interface stub for ${t} — ${e}. Harness-assembled; bodies throw until built. */`, a = dT(r?.imports).filter((e) => oT(e)), o = /* @__PURE__ */ new Set(), s = [];
	for (let e of r?.signatures ?? []) {
		let t = String(e.symbol ?? "").trim();
		if (!aT.test(t) || o.has(t)) continue;
		o.add(t);
		let n = uT({
			...e,
			symbol: t
		});
		s.push(n && oT(n) ? n : sT(t, e.kind ?? "function"));
	}
	for (let e of n) !aT.test(e) || o.has(e) || (o.add(e), s.push(sT(e, "function")));
	s.length || s.push("export {};");
	let c = [
		i,
		...a,
		"",
		...s,
		""
	].join("\n");
	return oT(c) || (c = [
		i,
		...[...o].map((e) => sT(e, "function")),
		""
	].join("\n")), c;
}
function pT(e, t) {
	let n = (e) => e.replace(/\\/g, "/").replace(/^\.\//, ""), r = /* @__PURE__ */ new Map();
	for (let e of t ?? []) e?.path && r.set(n(e.path), e);
	return (e.files ?? []).map((t) => {
		let i = n(t), a = (e.exports ?? []).filter((e) => n(e.file) === i).map((e) => e.symbol);
		return {
			path: i,
			content: fT(e.id, i, a, r.get(i))
		};
	});
}
function mT(e) {
	return (e ?? []).map((e) => ({
		...e,
		stubs: pT(e, e.stubs ?? [])
	}));
}
//#endregion
//#region src/core/lmsModels.ts
function hT(e) {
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
function gT(e) {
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
function _T(e) {
	let t = e;
	return Array.isArray(t?.data) ? t.data.filter((e) => typeof e?.id == "string").map((e) => ({
		id: e.id,
		loaded: !1
	})) : null;
}
var vT = (e) => e.type === "embedding" || /embed/i.test(e.id);
function yT(e) {
	return e.filter((e) => e.loaded && !vT(e))[0]?.id ?? null;
}
async function bT(e, t) {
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
async function xT(e, t) {
	let n = e.replace(/\/v1\/?$/, "");
	for (let e of ["/api/v1/models", "/api/v0/models"]) {
		let r = await bT(`${n}${e}`, t);
		if (r == null) continue;
		let i = hT(r) ?? gT(r);
		if (i) {
			let e = yT(i);
			return e ? {
				id: e,
				source: "loaded"
			} : null;
		}
	}
	let r = await bT(`${e.replace(/\/$/, "")}/models`, t), i = (r == null ? null : _T(r))?.filter((e) => !vT(e))[0]?.id;
	return i ? {
		id: i,
		source: "first-listed"
	} : null;
}
var ST = /^(busy|generating|gen|predicting|running|in[_-]?progress)$/i;
function CT(e) {
	let t = e.filter((e) => !vT(e));
	if (!t.length) return "idle";
	for (let e of t) {
		let t = (e.status || "").trim();
		if (t && ST.test(t)) return "busy";
	}
	return "idle";
}
async function wT(e, t) {
	let n = e.replace(/\/v1\/?$/, ""), r = !1;
	for (let e of ["/api/v1/models", "/api/v0/models"]) {
		let i = await bT(`${n}${e}`, t);
		if (i == null) continue;
		r = !0;
		let a = hT(i) ?? gT(i);
		if (a) return CT(a);
	}
	let i = await bT(`${e.replace(/\/$/, "")}/models`, t);
	if (i != null) {
		r = !0;
		let e = _T(i);
		if (e) return CT(e);
	}
	return r ? "idle" : "unreachable";
}
//#endregion
//#region src/core/localLlm.ts
var TT = typeof process < "u" ? process.env : {}, ET = Number(TT.LOCAL_LLM_TIMEOUT_MS || 24e4), DT = Math.max(1, Number(TT.LOCAL_LLM_RETRIES || 4)), OT = TT.LOCAL_LLM_QUIET_MS, kT = 2, AT = 32, jT = (e) => new Promise((t) => setTimeout(t, e));
async function MT(e, t, n, r) {
	let i = "", a = 0, o = null;
	for (let s = 1; s <= DT; s++) {
		if (r?.aborted) throw Error("local LLM call aborted (desync reissue)");
		let c = new AbortController(), l = () => c.abort();
		r?.addEventListener("abort", l, { once: !0 });
		let u = setTimeout(() => c.abort(), ET);
		try {
			let d = await fetch(e, {
				...t,
				signal: c.signal
			});
			if (clearTimeout(u), r?.removeEventListener("abort", l), d.status >= 502 && d.status <= 504 && s < DT) i = `HTTP ${d.status}`;
			else return o != null && n?.(vu(Date.now() - o)), {
				res: d,
				retries: a
			};
		} catch (e) {
			if (clearTimeout(u), r?.removeEventListener("abort", l), r?.aborted) throw Error("local LLM call aborted (desync reissue)");
			if (i = e instanceof Error ? e.name === "AbortError" ? `timeout after ${ET}ms` : e.message : String(e), s >= DT) break;
		}
		a += 1, o ??= Date.now(), n?.(_u(s, DT));
		let d = Math.min(8e3, 500 * 2 ** s);
		console.warn(`[localLlm] ${e} attempt ${s}/${DT} failed (${i}); retrying in ${d}ms`), await jT(d);
	}
	throw Error(`local LLM unreachable after ${DT} attempts: ${i}`);
}
var NT = class {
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
	degradation = fu();
	ceiling;
	providerProblems = [];
	constructor(e, t, n) {
		this.onUsage = e, this.onDebug = t;
		let r = typeof process < "u" ? process.env : {};
		if (this.baseURL = (n?.baseURL || r.LOCAL_LLM_URL || "http://localhost:1234/v1").replace(/\/$/, ""), this.apiKey = n?.apiKey ?? r.LLM_API_KEY ?? "", this.modelOverride = n?.model ?? r.LOCAL_LLM_MODEL ?? "", this.modelPromise = this.resolveModel(), this.onProviderEvent = n?.onProviderEvent, this.isCancelled = n?.isCancelled, this.isPaused = n?.isPaused, this.onPause = n?.onPause, this.awaitResume = n?.awaitResume, this.probeHost = n?.probeHost ?? (() => wT(this.baseURL, this.apiKey || void 0)), n?.quietProbeMs == null ? OT != null && OT !== "" ? this.quietProbeOverride = Number(OT) || null : this.quietProbeOverride = null : this.quietProbeOverride = n.quietProbeMs, n?.seedStageDurations) for (let [e, t] of Object.entries(n.seedStageDurations)) t?.length && this.stageDurations.set(e, t.slice(-32));
		this.ceiling = mu({
			multiplier: n?.tokenCeilingMultiplier,
			estimate: n?.tokenHighWaterEstimate
		});
	}
	quietProbeMsFor(e) {
		if (this.quietProbeOverride != null) return this.quietProbeOverride;
		let t = this.stageDurations.get(e) ?? [];
		return Su(e, t.length ? lu(t) : null);
	}
	stageMedianMs(e) {
		let t = this.stageDurations.get(e) ?? [];
		return t.length < 3 ? null : lu(t);
	}
	recordStageDuration(e, t) {
		if (!Number.isFinite(t) || t <= 0) return;
		let n = this.stageDurations.get(e);
		n || (n = [], this.stageDurations.set(e, n)), n.push(t), n.length > AT && n.shift();
	}
	hangTarget(e, t) {
		return (e && e.trim() || t || "call").replace(/\s+/g, " ").trim().slice(0, 48);
	}
	maybeEmitHang(e, t, n, r) {
		let i = this.stageMedianMs(e);
		i == null || i <= 0 || n <= 3 * i || this.emit(Cu(e, t, n, r));
	}
	authHeaders() {
		return this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {};
	}
	emit(e) {
		this.onProviderEvent?.(e);
	}
	async resolveModel() {
		if (this.modelOverride) return this.modelOverride;
		let e = await xT(this.baseURL, this.apiKey || void 0);
		if (!e) throw Error(`no model loaded on ${this.baseURL} — load one in LM Studio (RHA follows the loaded model), or set an explicit model override in Provider Vault`);
		return e.id;
	}
	async waitIfPaused() {
		for (; this.isPaused?.();) {
			if (this.isCancelled?.()) throw Error("cancelled by user");
			this.awaitResume ? await this.awaitResume() : await jT(500);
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
				let s = gu(t, e);
				s !== a && (a = s, this.emit(s)), t === "idle" && (o = !0, r.abort());
			})();
		}, c = setTimeout(s, n), l = setInterval(s, Math.min(3e4, Math.max(500, n))), u = () => {
			clearTimeout(c), clearInterval(l);
		};
		try {
			let { res: t, retries: n } = await MT(`${this.baseURL}/chat/completions`, {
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
		this.lastOp != null && this.lastOp !== e && (this.emit(`stage-transition spacing applied (${this.lastOp}→${e})`), await jT(250)), this.lastOp = e;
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
				if (h += 1, h > kT) throw Error(`provider desync persisted after ${kT} reissues (${du(e.quietMs)})`);
			}
			if (!g.ok) {
				let e = await g.text().catch(() => "");
				throw Error(`Local LLM ${g.status}: ${e.slice(0, 300)}`);
			}
			let i = await g.json(), a = i.choices?.[0]?.message?.content;
			if (!a) throw Error("Local LLM returned empty content");
			let _ = Date.now() - f, v = h > 0 ? "reissue" : "completed";
			this.maybeEmitHang(e, l, _, v), h === 0 && this.recordStageDuration(e, _);
			let y = i.usage?.prompt_tokens ?? 0, b = i.usage?.completion_tokens ?? 0, x = uu(y, b, _), S = pu(this.degradation, x);
			S && (this.emit(S), S.startsWith("provider degraded:") && this.providerProblems.push(S));
			let C = hu(this.ceiling, y + b);
			C.message && this.emit(C.message), C.pause && this.onPause?.();
			let w = Pw({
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
		return (await this.call("encode", null, Fw, Iw(e), RT, "enumerate features", t)).features;
	}
	async probeFeature(e, t) {
		return this.call("encode", null, Lw, Rw(e.name, e.scope), zT, `probe "${e.name}"`, t);
	}
	async encodeFeatures(e, t, n) {
		let r = await this.call("encode", null, zw, Bw(e, t), PT, t ? "encode features (stub feedback)" : "encode features", n);
		return {
			title: r.title,
			prompt: e,
			features: mT(r.features)
		};
	}
	async repairFeatures(e, t, n, r) {
		return mT((await this.call("encode", null, Vw, Hw(e, t, n), FT, `repair features [${t.join(", ")}]`, r)).features ?? []);
	}
	async fixStub(e, t, n) {
		return (await this.call("fixStub", null, Uw, Ww(e, t), LT, `fix stub ${e}`, n)).content;
	}
	async generateTests(e, t, n, r) {
		let i = await this.call("ir", t.id, Gw, Kw(e, t, n), IT, `fallback fill ${t.id}`, r);
		return {
			content: ne(t, i.imports, i.cases),
			parts: {
				imports: i.imports,
				cases: i.cases
			}
		};
	}
	async fixTestCases(e, t, n, r, i, a) {
		let o = await this.call("ir", t.id, Yw, Xw(e, t, n, r, i, a?.avoid), IT, `fill ${n.map((e) => `"${e.name}"`).join(", ")}`, a);
		return {
			imports: o.imports,
			cases: o.cases
		};
	}
	async generateImplementation(e, t, n, r, i) {
		return (await this.call("build", t.id, Zw, Qw(e, t, n, r, i?.avoid, i?.context), BT, t.files.join(", "), i)).files;
	}
	async repair(e, t) {
		return (await this.call("repair", e.feature.id, $w, eT(e), BT, e.findings[0]?.bugClass ?? "all", t)).files;
	}
	async drawConcept(e, t, n) {
		return bl((await this.call("concept", t.id, tT, nT(e, t), VT, `concept ${t.id}`, {
			...n,
			temperature: n?.temperature ?? 1.1
		})).concept ?? "");
	}
	async vanillaDraw(e) {
		let t = [
			"You are a coding assistant. Produce a complete TypeScript library from the user prompt.",
			"Return JSON only. Include working implementation files AND your own vitest test files.",
			"Do not omit tests. Prefer small, self-contained modules under src/ and tests/."
		].join(" ");
		return this.call("vanilla", null, t, e, HT, "single draw");
	}
}, PT = {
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
					stubs: rT
				}
			}
		}
	}
}, FT = {
	type: "object",
	additionalProperties: !1,
	required: ["features"],
	properties: { features: PT.properties.features }
}, IT = {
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
}, LT = {
	type: "object",
	additionalProperties: !1,
	required: ["content"],
	properties: { content: { type: "string" } }
}, RT = {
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
}, zT = {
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
}, BT = {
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
}, VT = {
	type: "object",
	additionalProperties: !1,
	required: ["concept"],
	properties: { concept: { type: "string" } }
}, HT = {
	type: "object",
	additionalProperties: !1,
	required: [
		"title",
		"files",
		"tests"
	],
	properties: {
		title: { type: "string" },
		files: BT.properties.files,
		tests: BT.properties.files
	}
};
//#endregion
//#region src/core/netHost.ts
function UT(e) {
	return (e.trim().replace(/^https?:\/\//i, "").split("/")[0] || "").toLowerCase();
}
function WT(e) {
	if (e.startsWith("[")) {
		let t = e.indexOf("]");
		return t >= 0 ? e.slice(1, t) : e;
	}
	return e.includes(":") && e.split(":").length === 2 || /^\d+\.\d+\.\d+\.\d+:\d+$/.test(e) ? e.split(":")[0] : e;
}
function GT(e) {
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
function KT(e) {
	let t = WT(UT(e));
	if (!t) return !1;
	if (t === "localhost" || t === "::1" || t === "0:0:0:0:0:0:0:1" || t.endsWith(".local")) return !0;
	let n = GT(t);
	return n ? n[0] === 127 || n[0] === 10 || n[0] === 172 && n[1] >= 16 && n[1] <= 31 || n[0] === 192 && n[1] === 168 : !1;
}
//#endregion
//#region src/tier1/pricing.ts
function qT(e) {
	let t = e.trim().toLowerCase(), n = t.lastIndexOf("/");
	n >= 0 && (t = t.slice(n + 1)), t = t.replace(/:free$/i, "");
	let r = t.indexOf(":");
	return r >= 0 && (t = t.slice(0, r)), t = t.replace(/-it$/i, ""), t;
}
function JT(e, t) {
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
	let n = qT(e);
	if (!n) return {
		matched: !1,
		reason: `price unavailable for ${e}`
	};
	let r = [];
	for (let e of Object.keys(t)) qT(e) === n && r.push(e);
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
function YT(e) {
	if (e.privateHost === !0 || e.baseURL && KT(e.baseURL)) return {
		kind: "local",
		label: "$0.00 (local compute)",
		usdTotal: 0,
		usdIn: 0,
		usdOut: 0
	};
	let t = JT(e.modelId, e.table);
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
var XT = [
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
function ZT(e) {
	return !!(/:free\b/i.test(e) || /:[a-z0-9_-]+$/i.test(e) || /-it$/i.test(e.split("/").pop() || ""));
}
function QT(e) {
	let t = [];
	for (let n of XT) {
		let r = null;
		for (let [t, i] of Object.entries(e)) {
			if (!n.test(t) || ZT(t)) continue;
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
function $T(e, t, n) {
	return QT(n).map((n) => {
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
function eE(e, t = 4) {
	return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "$0.00" : Math.abs(e) < 1e-4 ? `$${e.toExponential(2)}` : `$${e.toFixed(t)}`;
}
function tE(e) {
	if (e.feed.unavailable || !e.feed.table || !Object.keys(e.feed.table).length) return null;
	let t = YT({
		modelId: e.modelId,
		tokensIn: e.tokensIn,
		tokensOut: e.tokensOut,
		table: e.feed.table,
		baseURL: e.baseURL,
		privateHost: e.privateHost
	}), n = t.kind === "local" ? [] : $T(e.tokensIn, e.tokensOut, e.feed.table), r = `prices: openrouter.ai @ ${e.feed.fetchedAt}${e.feed.stale ? " — stale" : ""}`;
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
function nE(e) {
	return typeof e.vanillaDraw == "function";
}
function rE(e) {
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
		...e
	};
}
function iE(e, t) {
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
function aE(e) {
	let { prompt: t, spec: n, files: r, tests: i, failures: a } = e, o = 0, s = 0;
	for (let e of a) {
		let t = Lf(e.name, e.message);
		o++;
		for (let e of i) if (ap(t, r, e, n)) {
			s++;
			break;
		}
	}
	let c = 0;
	for (let e of n.features) try {
		let r = au(n, e), i = e.edgeCases?.length ? e.edgeCases : t.split(/\n/).map((e) => e.trim()).filter(Boolean).slice(0, 8);
		c += dm(r, i).templated;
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
async function oE(e) {
	let t = Date.now(), n = [], r = (t, r, i) => {
		let a = {
			ts: (/* @__PURE__ */ new Date()).toISOString(),
			phase: t,
			featureId: r,
			message: i
		};
		n.push(a), e.onEvent?.(a);
	};
	if (!nE(e.llm)) throw Error("LLM client does not support vanillaDraw");
	if (r("build", null, "vanilla: single draw (no scaffolding, no harness contract, no repair)"), e.isCancelled?.()) throw Error("cancelled by user");
	let i = await e.llm.vanillaDraw(e.prompt);
	r("build", null, `vanilla draw complete — ${i.files.length} impl file(s), ${i.tests.length} test file(s)`);
	let a = i.files.filter((e) => !e.path.startsWith("tests/") && !/\.test\.(ts|js)$/.test(e.path)), o = i.tests.length ? i.tests : i.files.filter((e) => e.path.startsWith("tests/") || /\.test\.(ts|js)$/.test(e.path)), s = a.length ? a : i.files.filter((e) => !o.includes(e)), c = o.length ? o : [], l = iE(e.prompt, {
		title: i.title,
		files: s,
		tests: c
	}), u = Ip(e.prompt), d = [], f = [], p = 0;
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
	let m = aE({
		prompt: e.prompt,
		spec: l,
		files: s,
		tests: c,
		failures: f
	});
	r("done", null, m.summary);
	let h = rE({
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
var sE = "run record missing (persist failed or never saved)";
function cE(e) {
	return `persist failed: ${(e || "unknown").trim() || "unknown"}`;
}
function lE(e) {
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
function uE(e) {
	return e.isCurrent ? e.running ? "starting…" : sE : e.recordMissing ? sE : "no events saved for this epoch";
}
//#endregion
//#region src/tier1/entry.ts
var dE = globalThis;
dE.Buffer === void 0 && (dE.Buffer = p.Buffer);
//#endregion
export { XT as COST_FAMILIES, eh as DEFAULT_CORPUS_BASE, Fl as FORMAT_STRING_CLADE, cd as GATE_UNAVAILABLE, qw as HARNESS_CONTRACT_SYSTEM, NT as LocalLlmClient, Il as PAGINATION_CLADE, cl as REPAIR_ORACLE, Pl as RESPONSE_SHAPE_CLADE, sE as RUN_RECORD_MISSING, Zm as TIER1_DEFAULT_GATES, Sl as assembleSuperbuffer, ip as attemptMechanicalFix, Gf as attemptSpecConstantConformance, jd as attributeEvalCrash, Aw as buildRepo, Mw as buildRepoZip, tE as buildRunCostSnapshot, ed as buildTestProgram, Xl as caseFamily, Lf as classifyFailure, lE as cloneSafeForPersist, $T as comparativeCosts, Jw as composeEncodePrompt, mf as conformExportsToStubs, aE as counterfactualSubstrate, Af as crashRepairPrecondition, sf as diffExportsVsStubs, El as draftCladePromotion, uE as emptyPipelineLogLabel, YT as estimateCost, Yl as extractDroppedCaseNames, ml as extractSpecConstants, nh as fetchCorpus, Fp as findPromptLineNumber, Dl as formatCladeCandidateMessage, Wu as formatClassKeyCoverageRule, cE as formatPersistFailed, ul as formatRepairOracleHint, Uu as formatSubstrateHitRate, eE as formatUsd, wl as freeformPatternKey, Mp as hasAssertableStructure, Df as isCrashClass, KT as isPrivateHost, ll as lookupRepairOracle, wd as makeEvalSuiteRunner, JT as matchPricing, Vp as mergeLessons, hl as nameTokenOverlap, kf as normalizeCrashSignature, qT as normalizeModelId, tp as ownerFileForSymbol, tf as parseExportedFunctions, Cp as parserGuidedImplRepair, QT as pickFamilyRefs, wp as polishParseCrashContent, Td as probeModuleEval, Od as probeWholeArtifactEval, hd as programParseErrorAsync, _f as promoteLessonsToHandlerCandidates, jw as repoToZip, $m as runTier1Job, oE as runVanillaJob, Ip as scanCapabilities, $l as scanRecurringFailures, ep as scanTopLevelDeclarations, zf as selectMechanicalCandidate, pd as setProgramParseProbe, Tl as shouldProposeCladePromotion, gl as signatureSimilarity, iE as specFromVanilla, np as stripTopLevelDecl, vd as vetProgramParseAfterWriteAsync };
