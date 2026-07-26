//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, a) => (a = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), l = /* @__PURE__ */ o(((e) => {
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
})), u = /* @__PURE__ */ o(((e) => {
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
})), d = /* @__PURE__ */ o(((e) => {
	var t = l(), n = u(), r = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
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
		if (V(e, ArrayBuffer) || e && V(e.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (V(e, SharedArrayBuffer) || e && V(e.buffer, SharedArrayBuffer))) return _(e, t, n);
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
	function d(e) {
		if (typeof e != "number") throw TypeError("\"size\" argument must be of type number");
		if (e < 0) throw RangeError("The value \"" + e + "\" is invalid for option \"size\"");
	}
	function f(e, t, n) {
		return d(e), e <= 0 || t === void 0 ? o(e) : typeof n == "string" ? o(e).fill(t, n) : o(e).fill(t);
	}
	s.alloc = function(e, t, n) {
		return f(e, t, n);
	};
	function p(e) {
		return d(e), o(e < 0 ? 0 : y(e) | 0);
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
		if (V(e, Uint8Array)) {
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
		if (e.length !== void 0) return typeof e.length != "number" || H(e.length) ? o(0) : h(e);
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
		if (V(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)), V(t, Uint8Array) && (t = s.from(t, t.offset, t.byteLength)), !s.isBuffer(e) || !s.isBuffer(t)) throw TypeError("The \"buf1\", \"buf2\" arguments must be one of type Buffer or Uint8Array");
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
			if (V(t, Uint8Array)) i + t.length > r.length ? (s.isBuffer(t) || (t = s.from(t)), t.copy(r, i)) : Uint8Array.prototype.set.call(r, t, i);
			else if (s.isBuffer(t)) t.copy(r, i);
			else throw TypeError("\"list\" argument must be an Array of Buffers");
			i += t.length;
		}
		return r;
	};
	function x(e, t) {
		if (s.isBuffer(e)) return e.length;
		if (ArrayBuffer.isView(e) || V(e, ArrayBuffer)) return e.byteLength;
		if (typeof e != "string") throw TypeError("The \"string\" argument must be one of type string, Buffer, or ArrayBuffer. Received type " + typeof e);
		let n = e.length, r = arguments.length > 2 && arguments[2] === !0;
		if (!r && n === 0) return 0;
		let i = !1;
		for (;;) switch (t) {
			case "ascii":
			case "latin1":
			case "binary": return n;
			case "utf8":
			case "utf-8": return ge(e).length;
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return n * 2;
			case "hex": return n >>> 1;
			case "base64": return ve(e).length;
			default:
				if (i) return r ? -1 : ge(e).length;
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
			case "base64": return re(this, t, n);
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return j(this, t, n);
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
		if (V(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)), !s.isBuffer(e)) throw TypeError("The \"target\" argument must be one of type Buffer or Uint8Array. Received type " + typeof e);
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
		if (typeof n == "string" ? (r = n, n = 0) : n > 2147483647 ? n = 2147483647 : n < -2147483648 && (n = -2147483648), n = +n, H(n) && (n = i ? 0 : e.length - 1), n < 0 && (n = e.length + n), n >= e.length) {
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
			if (H(r)) return o;
			e[n + o] = r;
		}
		return o;
	}
	function ee(e, t, n, r) {
		return B(ge(t, e.length - n), e, n, r);
	}
	function D(e, t, n, r) {
		return B(_e(t), e, n, r);
	}
	function te(e, t, n, r) {
		return B(ve(t), e, n, r);
	}
	function ne(e, t, n, r) {
		return B(z(t, e.length - n), e, n, r);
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
			case "utf-16le": return ne(this, e, t, n);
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
	function re(e, n, r) {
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
		for (let r = t; r < n; ++r) i += U[e[r]];
		return i;
	}
	function j(e, t, n) {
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
	function se(e, t, n) {
		if (e % 1 != 0 || e < 0) throw RangeError("offset is not uint");
		if (e + t > n) throw RangeError("Trying to access beyond buffer length");
	}
	s.prototype.readUintLE = s.prototype.readUIntLE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || se(e, t, this.length);
		let r = this[e], i = 1, a = 0;
		for (; ++a < t && (i *= 256);) r += this[e + a] * i;
		return r;
	}, s.prototype.readUintBE = s.prototype.readUIntBE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || se(e, t, this.length);
		let r = this[e + --t], i = 1;
		for (; t > 0 && (i *= 256);) r += this[e + --t] * i;
		return r;
	}, s.prototype.readUint8 = s.prototype.readUInt8 = function(e, t) {
		return e >>>= 0, t || se(e, 1, this.length), this[e];
	}, s.prototype.readUint16LE = s.prototype.readUInt16LE = function(e, t) {
		return e >>>= 0, t || se(e, 2, this.length), this[e] | this[e + 1] << 8;
	}, s.prototype.readUint16BE = s.prototype.readUInt16BE = function(e, t) {
		return e >>>= 0, t || se(e, 2, this.length), this[e] << 8 | this[e + 1];
	}, s.prototype.readUint32LE = s.prototype.readUInt32LE = function(e, t) {
		return e >>>= 0, t || se(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
	}, s.prototype.readUint32BE = s.prototype.readUInt32BE = function(e, t) {
		return e >>>= 0, t || se(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
	}, s.prototype.readBigUInt64LE = ye(function(e) {
		e >>>= 0, me(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && he(e, this.length - 8);
		let r = t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24, i = this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
		return BigInt(r) + (BigInt(i) << BigInt(32));
	}), s.prototype.readBigUInt64BE = ye(function(e) {
		e >>>= 0, me(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && he(e, this.length - 8);
		let r = t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e], i = this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
		return (BigInt(r) << BigInt(32)) + BigInt(i);
	}), s.prototype.readIntLE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || se(e, t, this.length);
		let r = this[e], i = 1, a = 0;
		for (; ++a < t && (i *= 256);) r += this[e + a] * i;
		return i *= 128, r >= i && (r -= 2 ** (8 * t)), r;
	}, s.prototype.readIntBE = function(e, t, n) {
		e >>>= 0, t >>>= 0, n || se(e, t, this.length);
		let r = t, i = 1, a = this[e + --r];
		for (; r > 0 && (i *= 256);) a += this[e + --r] * i;
		return i *= 128, a >= i && (a -= 2 ** (8 * t)), a;
	}, s.prototype.readInt8 = function(e, t) {
		return e >>>= 0, t || se(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
	}, s.prototype.readInt16LE = function(e, t) {
		e >>>= 0, t || se(e, 2, this.length);
		let n = this[e] | this[e + 1] << 8;
		return n & 32768 ? n | 4294901760 : n;
	}, s.prototype.readInt16BE = function(e, t) {
		e >>>= 0, t || se(e, 2, this.length);
		let n = this[e + 1] | this[e] << 8;
		return n & 32768 ? n | 4294901760 : n;
	}, s.prototype.readInt32LE = function(e, t) {
		return e >>>= 0, t || se(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
	}, s.prototype.readInt32BE = function(e, t) {
		return e >>>= 0, t || se(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
	}, s.prototype.readBigInt64LE = ye(function(e) {
		e >>>= 0, me(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && he(e, this.length - 8);
		let r = this[e + 4] + this[e + 5] * 2 ** 8 + this[e + 6] * 2 ** 16 + (n << 24);
		return (BigInt(r) << BigInt(32)) + BigInt(t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24);
	}), s.prototype.readBigInt64BE = ye(function(e) {
		e >>>= 0, me(e, "offset");
		let t = this[e], n = this[e + 7];
		(t === void 0 || n === void 0) && he(e, this.length - 8);
		let r = (t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
		return (BigInt(r) << BigInt(32)) + BigInt(this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n);
	}), s.prototype.readFloatLE = function(e, t) {
		return e >>>= 0, t || se(e, 4, this.length), n.read(this, e, !0, 23, 4);
	}, s.prototype.readFloatBE = function(e, t) {
		return e >>>= 0, t || se(e, 4, this.length), n.read(this, e, !1, 23, 4);
	}, s.prototype.readDoubleLE = function(e, t) {
		return e >>>= 0, t || se(e, 8, this.length), n.read(this, e, !0, 52, 8);
	}, s.prototype.readDoubleBE = function(e, t) {
		return e >>>= 0, t || se(e, 8, this.length), n.read(this, e, !1, 52, 8);
	};
	function M(e, t, n, r, i, a) {
		if (!s.isBuffer(e)) throw TypeError("\"buffer\" argument must be a Buffer instance");
		if (t > i || t < a) throw RangeError("\"value\" argument is out of bounds");
		if (n + r > e.length) throw RangeError("Index out of range");
	}
	s.prototype.writeUintLE = s.prototype.writeUIntLE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, n >>>= 0, !r) {
			let r = 2 ** (8 * n) - 1;
			M(this, e, t, n, r, 0);
		}
		let i = 1, a = 0;
		for (this[t] = e & 255; ++a < n && (i *= 256);) this[t + a] = e / i & 255;
		return t + n;
	}, s.prototype.writeUintBE = s.prototype.writeUIntBE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, n >>>= 0, !r) {
			let r = 2 ** (8 * n) - 1;
			M(this, e, t, n, r, 0);
		}
		let i = n - 1, a = 1;
		for (this[t + i] = e & 255; --i >= 0 && (a *= 256);) this[t + i] = e / a & 255;
		return t + n;
	}, s.prototype.writeUint8 = s.prototype.writeUInt8 = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
	}, s.prototype.writeUint16LE = s.prototype.writeUInt16LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 2, 65535, 0), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
	}, s.prototype.writeUint16BE = s.prototype.writeUInt16BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
	}, s.prototype.writeUint32LE = s.prototype.writeUInt32LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 4, 4294967295, 0), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
	}, s.prototype.writeUint32BE = s.prototype.writeUInt32BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 4, 4294967295, 0), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
	};
	function N(e, t, n, r, i) {
		I(t, r, i, e, n, 7);
		let a = Number(t & BigInt(4294967295));
		e[n++] = a, a >>= 8, e[n++] = a, a >>= 8, e[n++] = a, a >>= 8, e[n++] = a;
		let o = Number(t >> BigInt(32) & BigInt(4294967295));
		return e[n++] = o, o >>= 8, e[n++] = o, o >>= 8, e[n++] = o, o >>= 8, e[n++] = o, n;
	}
	function P(e, t, n, r, i) {
		I(t, r, i, e, n, 7);
		let a = Number(t & BigInt(4294967295));
		e[n + 7] = a, a >>= 8, e[n + 6] = a, a >>= 8, e[n + 5] = a, a >>= 8, e[n + 4] = a;
		let o = Number(t >> BigInt(32) & BigInt(4294967295));
		return e[n + 3] = o, o >>= 8, e[n + 2] = o, o >>= 8, e[n + 1] = o, o >>= 8, e[n] = o, n + 8;
	}
	s.prototype.writeBigUInt64LE = ye(function(e, t = 0) {
		return N(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
	}), s.prototype.writeBigUInt64BE = ye(function(e, t = 0) {
		return P(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
	}), s.prototype.writeIntLE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, !r) {
			let r = 2 ** (8 * n - 1);
			M(this, e, t, n, r - 1, -r);
		}
		let i = 0, a = 1, o = 0;
		for (this[t] = e & 255; ++i < n && (a *= 256);) e < 0 && o === 0 && this[t + i - 1] !== 0 && (o = 1), this[t + i] = (e / a >> 0) - o & 255;
		return t + n;
	}, s.prototype.writeIntBE = function(e, t, n, r) {
		if (e = +e, t >>>= 0, !r) {
			let r = 2 ** (8 * n - 1);
			M(this, e, t, n, r - 1, -r);
		}
		let i = n - 1, a = 1, o = 0;
		for (this[t + i] = e & 255; --i >= 0 && (a *= 256);) e < 0 && o === 0 && this[t + i + 1] !== 0 && (o = 1), this[t + i] = (e / a >> 0) - o & 255;
		return t + n;
	}, s.prototype.writeInt8 = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
	}, s.prototype.writeInt16LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
	}, s.prototype.writeInt16BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
	}, s.prototype.writeInt32LE = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 4, 2147483647, -2147483648), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
	}, s.prototype.writeInt32BE = function(e, t, n) {
		return e = +e, t >>>= 0, n || M(this, e, t, 4, 2147483647, -2147483648), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
	}, s.prototype.writeBigInt64LE = ye(function(e, t = 0) {
		return N(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
	}), s.prototype.writeBigInt64BE = ye(function(e, t = 0) {
		return P(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
	});
	function F(e, t, n, r, i, a) {
		if (n + r > e.length || n < 0) throw RangeError("Index out of range");
	}
	function ce(e, t, r, i, a) {
		return t = +t, r >>>= 0, a || F(e, t, r, 4, 34028234663852886e22, -34028234663852886e22), n.write(e, t, r, i, 23, 4), r + 4;
	}
	s.prototype.writeFloatLE = function(e, t, n) {
		return ce(this, e, t, !0, n);
	}, s.prototype.writeFloatBE = function(e, t, n) {
		return ce(this, e, t, !1, n);
	};
	function le(e, t, r, i, a) {
		return t = +t, r >>>= 0, a || F(e, t, r, 8, 17976931348623157e292, -17976931348623157e292), n.write(e, t, r, i, 52, 8), r + 8;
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
		return Number.isInteger(n) && Math.abs(n) > 2 ** 32 ? i = fe(String(n)) : typeof n == "bigint" && (i = String(n), (n > BigInt(2) ** BigInt(32) || n < -(BigInt(2) ** BigInt(32))) && (i = fe(i)), i += "n"), r += ` It must be ${t}. Received ${i}`, r;
	}, RangeError);
	function fe(e) {
		let t = "", n = e.length, r = +(e[0] === "-");
		for (; n >= r + 4; n -= 3) t = `_${e.slice(n - 3, n)}${t}`;
		return `${e.slice(0, n)}${t}`;
	}
	function pe(e, t, n) {
		me(t, "offset"), (e[t] === void 0 || e[t + n] === void 0) && he(t, e.length - (n + 1));
	}
	function I(e, t, n, r, i, a) {
		if (e > n || e < t) {
			let r = typeof t == "bigint" ? "n" : "", i;
			throw i = a > 3 ? t === 0 || t === BigInt(0) ? `>= 0${r} and < 2${r} ** ${(a + 1) * 8}${r}` : `>= -(2${r} ** ${(a + 1) * 8 - 1}${r}) and < 2 ** ${(a + 1) * 8 - 1}${r}` : `>= ${t}${r} and <= ${n}${r}`, new ue.ERR_OUT_OF_RANGE("value", i, e);
		}
		pe(r, i, a);
	}
	function me(e, t) {
		if (typeof e != "number") throw new ue.ERR_INVALID_ARG_TYPE(t, "number", e);
	}
	function he(e, t, n) {
		throw Math.floor(e) === e ? t < 0 ? new ue.ERR_BUFFER_OUT_OF_BOUNDS() : new ue.ERR_OUT_OF_RANGE(n || "offset", `>= ${+!!n} and <= ${t}`, e) : (me(e, n), new ue.ERR_OUT_OF_RANGE(n || "offset", "an integer", e));
	}
	var L = /[^+/0-9A-Za-z-_]/g;
	function R(e) {
		if (e = e.split("=")[0], e = e.trim().replace(L, ""), e.length < 2) return "";
		for (; e.length % 4 != 0;) e += "=";
		return e;
	}
	function ge(e, t) {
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
	function _e(e) {
		let t = [];
		for (let n = 0; n < e.length; ++n) t.push(e.charCodeAt(n) & 255);
		return t;
	}
	function z(e, t) {
		let n, r, i, a = [];
		for (let o = 0; o < e.length && !((t -= 2) < 0); ++o) n = e.charCodeAt(o), r = n >> 8, i = n % 256, a.push(i), a.push(r);
		return a;
	}
	function ve(e) {
		return t.toByteArray(R(e));
	}
	function B(e, t, n, r) {
		let i;
		for (i = 0; i < r && !(i + n >= t.length || i >= e.length); ++i) t[i + n] = e[i];
		return i;
	}
	function V(e, t) {
		return e instanceof t || e != null && e.constructor != null && e.constructor.name != null && e.constructor.name === t.name;
	}
	function H(e) {
		return e !== e;
	}
	var U = (function() {
		let e = "0123456789abcdef", t = Array(256);
		for (let n = 0; n < 16; ++n) {
			let r = n * 16;
			for (let i = 0; i < 16; ++i) t[r + i] = e[n] + e[i];
		}
		return t;
	})();
	function ye(e) {
		return typeof BigInt > "u" ? be : e;
	}
	function be() {
		throw Error("BigInt not supported");
	}
})), f = d();
function p(e) {
	return e.replace(/\\/g, "/").replace(/^\.\//, "");
}
function m(e) {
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
function h(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = p(n.path), r = t.get(e);
		t.set(e, r ? {
			path: n.path,
			content: `${r.content.trimEnd()}\n\n${n.content}`
		} : n);
	}
	return [...t.values()];
}
function g(e, t) {
	let n = new Set(t.files.map(p)), r = [];
	for (let i of e) {
		let e = p(i.path);
		e.startsWith("tests/") || e.includes("/tests/") ? r.push(`${e}: writes into the frozen IR (tests/)`) : n.has(e) || r.push(`${e}: outside the ownership boundary of ${t.id} (${[...n].join(", ")})`);
	}
	return r;
}
function _(e) {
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
		t.files = [...new Set(t.files.map(p).filter((e) => e.startsWith("src/")))];
		let e = p(t.testFile || "");
		if (!e.startsWith("tests/")) {
			let n = (t.name || t.id).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "feature";
			e = `tests/${t.id.toLowerCase().replace(/[^a-z0-9.]+/g, "-")}-${n}.test.ts`;
		}
		t.testFile = e, t.stubs = h(t.stubs ?? []);
		let n = new Set(t.stubs.map((e) => p(e.path)));
		for (let e of t.files) {
			let r = p(e);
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
		t.stubs = t.stubs.filter((e) => t.files.map(p).includes(p(e.path)));
	}
	y(e);
}
function v(e) {
	let t = /^F?\d+/i.exec(e);
	return t ? t[0] : null;
}
function y(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	for (let r of e.features) {
		t.set(r.id, r.id);
		let e = v(r.id);
		e && (n.has(e) ? n.set(e, null) : n.set(e, r.id));
	}
	let r = (e) => {
		if (t.has(e)) return t.get(e);
		if (n.has(e) && n.get(e) != null) return n.get(e);
		let r = v(e);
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
function b(e, t) {
	let n = new Set(t), r = /* @__PURE__ */ new Set();
	for (let t of e) for (let e of n) (t.startsWith(`${e}:`) || t.startsWith(`${e} `) || t.includes(` ${e} `) || t.includes(` ${e}:`) || t.endsWith(` ${e}`) || t.includes(`both ${e} `) || t.includes(`and ${e}`)) && r.add(e);
	return [...r];
}
function x(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e.features) n.has(r.id) && t.push(`duplicate feature id ${r.id}`), n.add(r.id);
	for (let r of e.features) {
		for (let e of r.deps) n.has(e) || t.push(`${r.id} depends on unknown ${e}`);
		r.files.length === 0 && t.push(`${r.id} owns no implementation files`);
		for (let e of r.files) p(e).startsWith("src/") || t.push(`${r.id}: file ${e} must live under src/`);
		p(r.testFile).startsWith("tests/") || t.push(`${r.id}: test file must live under tests/`);
		let e = new Set(r.stubs.map((e) => p(e.path)));
		for (let n of r.files) e.has(p(n)) || t.push(`${r.id}: no interface stub for owned file ${n}`);
		for (let e of r.stubs) r.files.map(p).includes(p(e.path)) || t.push(`${r.id}: stub ${e.path} is not an owned file`);
		let i = /* @__PURE__ */ new Set();
		for (let e of r.stubs) {
			let n = p(e.path);
			i.has(n) && t.push(`${r.id}: duplicate stub for ${n} — ONE file must have ONE stub entry; merge all of the file's types/classes into a single stub content, each type imported or defined in-file`), i.add(n);
		}
	}
	let r = /* @__PURE__ */ new Map();
	for (let n of e.features) for (let e of n.files) {
		let i = p(e);
		r.has(i) && t.push(`file ${i} owned by both ${r.get(i)} and ${n.id}`), r.set(i, n.id);
	}
	try {
		m(e.features);
	} catch (e) {
		t.push(e.message);
	}
	return t;
}
function S(e) {
	let t = [];
	return /from ['"]vitest['"]/.test(e) || t.push("does not import from vitest"), /\bdescribe\s*\(/.test(e) || t.push("has no describe block"), /\bit\s*\(/.test(e) || t.push("has no test cases"), t;
}
//#endregion
//#region src/core/bounded.ts
var C = 20, w = 4, T = 2;
function E(e) {
	return Math.max(3, Math.ceil(.05 * e));
}
async function ee(e) {
	let t = e.maxPasses ?? C, n = e.stallLimit ?? T, r = e.progressStall ?? w, i = e.metric ?? ((e) => e.length), a = await e.measure(), o = e.signature(a), s = i(a), c = s, l = 0, u = 0, d = 0, f = !1;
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
		let m = E(c);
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
var D = {
	behavior: "",
	edge: "edge: ",
	integration: "integration: "
};
function te(e) {
	let t = e.trim().replace(/\.ts$/, "").replace(/^\.\//, "");
	return t.startsWith("src/") && (t = "../" + t), t;
}
function ne(e, t, n) {
	return re(e, t, n).content;
}
function re(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = te(e.from);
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
		let n = D[e.kind] ?? "", r = e.name.trim().replace(/\\/g, "\\\\").replace(/'/g, "\\'");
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
var O;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e._abstract = 1] = "_abstract", e[e._accessor = 2] = "_accessor", e[e._as = 3] = "_as", e[e._assert = 4] = "_assert", e[e._asserts = 5] = "_asserts", e[e._async = 6] = "_async", e[e._await = 7] = "_await", e[e._checks = 8] = "_checks", e[e._constructor = 9] = "_constructor", e[e._declare = 10] = "_declare", e[e._enum = 11] = "_enum", e[e._exports = 12] = "_exports", e[e._from = 13] = "_from", e[e._get = 14] = "_get", e[e._global = 15] = "_global", e[e._implements = 16] = "_implements", e[e._infer = 17] = "_infer", e[e._interface = 18] = "_interface", e[e._is = 19] = "_is", e[e._keyof = 20] = "_keyof", e[e._mixins = 21] = "_mixins", e[e._module = 22] = "_module", e[e._namespace = 23] = "_namespace", e[e._of = 24] = "_of", e[e._opaque = 25] = "_opaque", e[e._out = 26] = "_out", e[e._override = 27] = "_override", e[e._private = 28] = "_private", e[e._protected = 29] = "_protected", e[e._proto = 30] = "_proto", e[e._public = 31] = "_public", e[e._readonly = 32] = "_readonly", e[e._require = 33] = "_require", e[e._satisfies = 34] = "_satisfies", e[e._set = 35] = "_set", e[e._static = 36] = "_static", e[e._symbol = 37] = "_symbol", e[e._type = 38] = "_type", e[e._unique = 39] = "_unique", e[e._using = 40] = "_using";
})(O ||= {});
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/types.js
/* istanbul ignore file */
var k;
(function(e) {
	e[e.PRECEDENCE_MASK = 15] = "PRECEDENCE_MASK", e[e.IS_KEYWORD = 16] = "IS_KEYWORD", e[e.IS_ASSIGN = 32] = "IS_ASSIGN", e[e.IS_RIGHT_ASSOCIATIVE = 64] = "IS_RIGHT_ASSOCIATIVE", e[e.IS_PREFIX = 128] = "IS_PREFIX", e[e.IS_POSTFIX = 256] = "IS_POSTFIX", e[e.IS_EXPRESSION_START = 512] = "IS_EXPRESSION_START", e[e.num = 512] = "num", e[e.bigint = 1536] = "bigint", e[e.decimal = 2560] = "decimal", e[e.regexp = 3584] = "regexp", e[e.string = 4608] = "string", e[e.name = 5632] = "name", e[e.eof = 6144] = "eof", e[e.bracketL = 7680] = "bracketL", e[e.bracketR = 8192] = "bracketR", e[e.braceL = 9728] = "braceL", e[e.braceBarL = 10752] = "braceBarL", e[e.braceR = 11264] = "braceR", e[e.braceBarR = 12288] = "braceBarR", e[e.parenL = 13824] = "parenL", e[e.parenR = 14336] = "parenR", e[e.comma = 15360] = "comma", e[e.semi = 16384] = "semi", e[e.colon = 17408] = "colon", e[e.doubleColon = 18432] = "doubleColon", e[e.dot = 19456] = "dot", e[e.question = 20480] = "question", e[e.questionDot = 21504] = "questionDot", e[e.arrow = 22528] = "arrow", e[e.template = 23552] = "template", e[e.ellipsis = 24576] = "ellipsis", e[e.backQuote = 25600] = "backQuote", e[e.dollarBraceL = 27136] = "dollarBraceL", e[e.at = 27648] = "at", e[e.hash = 29184] = "hash", e[e.eq = 29728] = "eq", e[e.assign = 30752] = "assign", e[e.preIncDec = 32640] = "preIncDec", e[e.postIncDec = 33664] = "postIncDec", e[e.bang = 34432] = "bang", e[e.tilde = 35456] = "tilde", e[e.pipeline = 35841] = "pipeline", e[e.nullishCoalescing = 36866] = "nullishCoalescing", e[e.logicalOR = 37890] = "logicalOR", e[e.logicalAND = 38915] = "logicalAND", e[e.bitwiseOR = 39940] = "bitwiseOR", e[e.bitwiseXOR = 40965] = "bitwiseXOR", e[e.bitwiseAND = 41990] = "bitwiseAND", e[e.equality = 43015] = "equality", e[e.lessThan = 44040] = "lessThan", e[e.greaterThan = 45064] = "greaterThan", e[e.relationalOrEqual = 46088] = "relationalOrEqual", e[e.bitShiftL = 47113] = "bitShiftL", e[e.bitShiftR = 48137] = "bitShiftR", e[e.plus = 49802] = "plus", e[e.minus = 50826] = "minus", e[e.modulo = 51723] = "modulo", e[e.star = 52235] = "star", e[e.slash = 53259] = "slash", e[e.exponent = 54348] = "exponent", e[e.jsxName = 55296] = "jsxName", e[e.jsxText = 56320] = "jsxText", e[e.jsxEmptyText = 57344] = "jsxEmptyText", e[e.jsxTagStart = 58880] = "jsxTagStart", e[e.jsxTagEnd = 59392] = "jsxTagEnd", e[e.typeParameterStart = 60928] = "typeParameterStart", e[e.nonNullAssertion = 61440] = "nonNullAssertion", e[e._break = 62480] = "_break", e[e._case = 63504] = "_case", e[e._catch = 64528] = "_catch", e[e._continue = 65552] = "_continue", e[e._debugger = 66576] = "_debugger", e[e._default = 67600] = "_default", e[e._do = 68624] = "_do", e[e._else = 69648] = "_else", e[e._finally = 70672] = "_finally", e[e._for = 71696] = "_for", e[e._function = 73232] = "_function", e[e._if = 73744] = "_if", e[e._return = 74768] = "_return", e[e._switch = 75792] = "_switch", e[e._throw = 77456] = "_throw", e[e._try = 77840] = "_try", e[e._var = 78864] = "_var", e[e._let = 79888] = "_let", e[e._const = 80912] = "_const", e[e._while = 81936] = "_while", e[e._with = 82960] = "_with", e[e._new = 84496] = "_new", e[e._this = 85520] = "_this", e[e._super = 86544] = "_super", e[e._class = 87568] = "_class", e[e._extends = 88080] = "_extends", e[e._export = 89104] = "_export", e[e._import = 90640] = "_import", e[e._yield = 91664] = "_yield", e[e._null = 92688] = "_null", e[e._true = 93712] = "_true", e[e._false = 94736] = "_false", e[e._in = 95256] = "_in", e[e._instanceof = 96280] = "_instanceof", e[e._typeof = 97936] = "_typeof", e[e._void = 98960] = "_void", e[e._delete = 99984] = "_delete", e[e._async = 100880] = "_async", e[e._get = 101904] = "_get", e[e._set = 102928] = "_set", e[e._declare = 103952] = "_declare", e[e._readonly = 104976] = "_readonly", e[e._abstract = 106e3] = "_abstract", e[e._static = 107024] = "_static", e[e._public = 107536] = "_public", e[e._private = 108560] = "_private", e[e._protected = 109584] = "_protected", e[e._override = 110608] = "_override", e[e._as = 112144] = "_as", e[e._enum = 113168] = "_enum", e[e._type = 114192] = "_type", e[e._implements = 115216] = "_implements";
})(k ||= {});
function A(e) {
	switch (e) {
		case k.num: return "num";
		case k.bigint: return "bigint";
		case k.decimal: return "decimal";
		case k.regexp: return "regexp";
		case k.string: return "string";
		case k.name: return "name";
		case k.eof: return "eof";
		case k.bracketL: return "[";
		case k.bracketR: return "]";
		case k.braceL: return "{";
		case k.braceBarL: return "{|";
		case k.braceR: return "}";
		case k.braceBarR: return "|}";
		case k.parenL: return "(";
		case k.parenR: return ")";
		case k.comma: return ",";
		case k.semi: return ";";
		case k.colon: return ":";
		case k.doubleColon: return "::";
		case k.dot: return ".";
		case k.question: return "?";
		case k.questionDot: return "?.";
		case k.arrow: return "=>";
		case k.template: return "template";
		case k.ellipsis: return "...";
		case k.backQuote: return "`";
		case k.dollarBraceL: return "${";
		case k.at: return "@";
		case k.hash: return "#";
		case k.eq: return "=";
		case k.assign: return "_=";
		case k.preIncDec: return "++/--";
		case k.postIncDec: return "++/--";
		case k.bang: return "!";
		case k.tilde: return "~";
		case k.pipeline: return "|>";
		case k.nullishCoalescing: return "??";
		case k.logicalOR: return "||";
		case k.logicalAND: return "&&";
		case k.bitwiseOR: return "|";
		case k.bitwiseXOR: return "^";
		case k.bitwiseAND: return "&";
		case k.equality: return "==/!=";
		case k.lessThan: return "<";
		case k.greaterThan: return ">";
		case k.relationalOrEqual: return "<=/>=";
		case k.bitShiftL: return "<<";
		case k.bitShiftR: return ">>/>>>";
		case k.plus: return "+";
		case k.minus: return "-";
		case k.modulo: return "%";
		case k.star: return "*";
		case k.slash: return "/";
		case k.exponent: return "**";
		case k.jsxName: return "jsxName";
		case k.jsxText: return "jsxText";
		case k.jsxEmptyText: return "jsxEmptyText";
		case k.jsxTagStart: return "jsxTagStart";
		case k.jsxTagEnd: return "jsxTagEnd";
		case k.typeParameterStart: return "typeParameterStart";
		case k.nonNullAssertion: return "nonNullAssertion";
		case k._break: return "break";
		case k._case: return "case";
		case k._catch: return "catch";
		case k._continue: return "continue";
		case k._debugger: return "debugger";
		case k._default: return "default";
		case k._do: return "do";
		case k._else: return "else";
		case k._finally: return "finally";
		case k._for: return "for";
		case k._function: return "function";
		case k._if: return "if";
		case k._return: return "return";
		case k._switch: return "switch";
		case k._throw: return "throw";
		case k._try: return "try";
		case k._var: return "var";
		case k._let: return "let";
		case k._const: return "const";
		case k._while: return "while";
		case k._with: return "with";
		case k._new: return "new";
		case k._this: return "this";
		case k._super: return "super";
		case k._class: return "class";
		case k._extends: return "extends";
		case k._export: return "export";
		case k._import: return "import";
		case k._yield: return "yield";
		case k._null: return "null";
		case k._true: return "true";
		case k._false: return "false";
		case k._in: return "in";
		case k._instanceof: return "instanceof";
		case k._typeof: return "typeof";
		case k._void: return "void";
		case k._delete: return "delete";
		case k._async: return "async";
		case k._get: return "get";
		case k._set: return "set";
		case k._declare: return "declare";
		case k._readonly: return "readonly";
		case k._abstract: return "abstract";
		case k._static: return "static";
		case k._public: return "public";
		case k._private: return "private";
		case k._protected: return "protected";
		case k._override: return "override";
		case k._as: return "as";
		case k._enum: return "enum";
		case k._type: return "type";
		case k._implements: return "implements";
		default: return "";
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/state.js
var ie = class {
	constructor(e, t, n) {
		this.startTokenIndex = e, this.endTokenIndex = t, this.isFunctionScope = n;
	}
}, ae = class {
	constructor(e, t, n, r, i, a, o, s, c, l, u, d, f) {
		this.potentialArrowAt = e, this.noAnonFunctionType = t, this.inDisallowConditionalTypesContext = n, this.tokensLength = r, this.scopesLength = i, this.pos = a, this.type = o, this.contextualKeyword = s, this.start = c, this.end = l, this.isType = u, this.scopeDepth = d, this.error = f;
	}
}, oe = class e {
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
		this.type = k.eof;
	}
	__init8() {
		this.contextualKeyword = O.NONE;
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
		return new ae(this.potentialArrowAt, this.noAnonFunctionType, this.inDisallowConditionalTypesContext, this.tokens.length, this.scopes.length, this.pos, this.type, this.contextualKeyword, this.start, this.end, this.isType, this.scopeDepth, this.error);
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
var se, M, N, P, F, ce;
function le() {
	return ce++;
}
function ue(e) {
	if ("pos" in e) {
		let t = fe(e.pos);
		e.message += ` (${t.line}:${t.column})`, e.loc = t;
	}
	return e;
}
var de = class {
	constructor(e, t) {
		this.line = e, this.column = t;
	}
};
function fe(e) {
	let t = 1, n = 1;
	for (let r = 0; r < e; r++) F.charCodeAt(r) === j.lineFeed ? (t++, n = 1) : n++;
	return new de(t, n);
}
function pe(e, t, n, r) {
	F = e, P = new oe(), ce = 1, se = t, M = n, N = r;
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/util.js
function I(e) {
	return P.contextualKeyword === e;
}
function me(e) {
	let t = ze();
	return t.type === k.name && t.contextualKeyword === e;
}
function he(e) {
	return P.contextualKeyword === e && q(k.name);
}
function L(e) {
	he(e) || V();
}
function R() {
	return J(k.eof) || J(k.braceR) || ge();
}
function ge() {
	let e = P.tokens[P.tokens.length - 1], t = e ? e.end : 0;
	for (let e = t; e < P.start; e++) {
		let t = F.charCodeAt(e);
		if (t === j.lineFeed || t === j.carriageReturn || t === 8232 || t === 8233) return !0;
	}
	return !1;
}
function _e() {
	let e = Be();
	for (let t = P.end; t < e; t++) {
		let e = F.charCodeAt(t);
		if (e === j.lineFeed || e === j.carriageReturn || e === 8232 || e === 8233) return !0;
	}
	return !1;
}
function z() {
	return q(k.semi) || R();
}
function ve() {
	z() || V("Unexpected token, expected \";\"");
}
function B(e) {
	q(e) || V(`Unexpected token, expected "${A(e)}"`);
}
function V(e = "Unexpected token", t = P.start) {
	if (P.error) return;
	let n = SyntaxError(e);
	n.pos = t, P.error = n, P.pos = F.length, Je(k.eof);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/util/whitespace.js
var H = [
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
], U = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g, ye = /* @__PURE__ */ new Uint8Array(65536);
for (let e of H) ye[e] = 1;
//#endregion
//#region node_modules/sucrase/dist/esm/parser/util/identifier.js
function be(e) {
	if (e < 48) return e === 36;
	if (e < 58) return !0;
	if (e < 65) return !1;
	if (e < 91) return !0;
	if (e < 97) return e === 95;
	if (e < 123) return !0;
	if (e < 128) return !1;
	throw Error("Should not be called with non-ASCII char code.");
}
var xe = /* @__PURE__ */ new Uint8Array(65536);
for (let e = 0; e < 128; e++) xe[e] = +!!be(e);
for (let e = 128; e < 65536; e++) xe[e] = 1;
for (let e of H) xe[e] = 0;
xe[8232] = 0, xe[8233] = 0;
var Se = xe.slice();
for (let e = j.digit0; e <= j.digit9; e++) Se[e] = 0;
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/readWordTree.js
var W = new Int32Array([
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
	O._abstract << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._accessor << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	O._as << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._assert << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._asserts << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._async << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._await << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._break << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._case << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._catch << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._checks << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._class << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._const << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._constructor << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._continue << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._debugger << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._declare << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._default << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._delete << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(k._do << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._else << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._enum << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._export << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._exports << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._extends << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._false << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._finally << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._for << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._from << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._function << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._get << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._global << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._if << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._implements << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._import << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(k._in << 1) + 1,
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
	O._infer << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._instanceof << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._interface << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	O._is << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._keyof << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._let << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._mixins << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._module << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._namespace << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._new << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._null << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._of << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._opaque << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._out << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._override << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._private << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._protected << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	O._proto << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._public << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._readonly << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._require << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._return << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._satisfies << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._set << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._static << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._super << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._switch << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._symbol << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._this << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._throw << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._true << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	(k._try << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._type << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._typeof << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._unique << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	O._using << 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._var << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._void << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._while << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._with << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
	(k._yield << 1) + 1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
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
function Ce() {
	let e = 0, t = 0, n = P.pos;
	for (; n < F.length && (t = F.charCodeAt(n), !(t < j.lowercaseA || t > j.lowercaseZ));) {
		let r = W[e + (t - j.lowercaseA) + 1];
		if (r === -1) break;
		e = r, n++;
	}
	let r = W[e];
	if (r > -1 && !xe[t]) {
		P.pos = n, r & 1 ? Je(r >>> 1) : Je(k.name, r >>> 1);
		return;
	}
	for (; n < F.length;) {
		let e = F.charCodeAt(n);
		if (xe[e]) n++;
		else if (e === j.backslash) {
			if (n += 2, F.charCodeAt(n) === j.leftCurlyBrace) {
				for (; n < F.length && F.charCodeAt(n) !== j.rightCurlyBrace;) n++;
				n++;
			}
		} else if (e === j.atSign && F.charCodeAt(n + 1) === j.atSign) n += 2;
		else break;
	}
	P.pos = n, Je(k.name);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/tokenizer/index.js
var G;
(function(e) {
	e[e.Access = 0] = "Access", e[e.ExportAccess = 1] = "ExportAccess", e[e.TopLevelDeclaration = 2] = "TopLevelDeclaration", e[e.FunctionScopedDeclaration = 3] = "FunctionScopedDeclaration", e[e.BlockScopedDeclaration = 4] = "BlockScopedDeclaration", e[e.ObjectShorthandTopLevelDeclaration = 5] = "ObjectShorthandTopLevelDeclaration", e[e.ObjectShorthandFunctionScopedDeclaration = 6] = "ObjectShorthandFunctionScopedDeclaration", e[e.ObjectShorthandBlockScopedDeclaration = 7] = "ObjectShorthandBlockScopedDeclaration", e[e.ObjectShorthand = 8] = "ObjectShorthand", e[e.ImportDeclaration = 9] = "ImportDeclaration", e[e.ObjectKey = 10] = "ObjectKey", e[e.ImportAccess = 11] = "ImportAccess";
})(G ||= {});
var we;
(function(e) {
	e[e.NoChildren = 0] = "NoChildren", e[e.OneChild = 1] = "OneChild", e[e.StaticChildren = 2] = "StaticChildren", e[e.KeyAfterPropSpread = 3] = "KeyAfterPropSpread";
})(we ||= {});
function Te(e) {
	let t = e.identifierRole;
	return t === G.TopLevelDeclaration || t === G.FunctionScopedDeclaration || t === G.BlockScopedDeclaration || t === G.ObjectShorthandTopLevelDeclaration || t === G.ObjectShorthandFunctionScopedDeclaration || t === G.ObjectShorthandBlockScopedDeclaration;
}
function Ee(e) {
	let t = e.identifierRole;
	return t === G.FunctionScopedDeclaration || t === G.BlockScopedDeclaration || t === G.ObjectShorthandFunctionScopedDeclaration || t === G.ObjectShorthandBlockScopedDeclaration;
}
function De(e) {
	let t = e.identifierRole;
	return t === G.TopLevelDeclaration || t === G.ObjectShorthandTopLevelDeclaration || t === G.ImportDeclaration;
}
function Oe(e) {
	let t = e.identifierRole;
	return t === G.TopLevelDeclaration || t === G.BlockScopedDeclaration || t === G.ObjectShorthandTopLevelDeclaration || t === G.ObjectShorthandBlockScopedDeclaration;
}
function ke(e) {
	let t = e.identifierRole;
	return t === G.FunctionScopedDeclaration || t === G.ObjectShorthandFunctionScopedDeclaration;
}
function Ae(e) {
	return e.identifierRole === G.ObjectShorthandTopLevelDeclaration || e.identifierRole === G.ObjectShorthandBlockScopedDeclaration || e.identifierRole === G.ObjectShorthandFunctionScopedDeclaration;
}
var je = class {
	constructor() {
		this.type = P.type, this.contextualKeyword = P.contextualKeyword, this.start = P.start, this.end = P.end, this.scopeDepth = P.scopeDepth, this.isType = P.isType, this.identifierRole = null, this.jsxRole = null, this.shadowsGlobal = !1, this.isAsyncOperation = !1, this.contextId = null, this.rhsEndIndex = null, this.isExpression = !1, this.numNullishCoalesceStarts = 0, this.numNullishCoalesceEnds = 0, this.isOptionalChainStart = !1, this.isOptionalChainEnd = !1, this.subscriptStartIndex = null, this.nullishStartIndex = null;
	}
};
function K() {
	P.tokens.push(new je()), Ue();
}
function Me() {
	P.tokens.push(new je()), P.start = P.pos, pt();
}
function Ne() {
	P.type === k.assign && --P.pos, ct();
}
function Pe(e) {
	for (let t = P.tokens.length - e; t < P.tokens.length; t++) P.tokens[t].isType = !0;
	let t = P.isType;
	return P.isType = !0, t;
}
function Fe(e) {
	P.isType = e;
}
function q(e) {
	return J(e) ? (K(), !0) : !1;
}
function Ie(e) {
	let t = P.isType;
	P.isType = !0, q(e), P.isType = t;
}
function J(e) {
	return P.type === e;
}
function Le() {
	let e = P.snapshot();
	K();
	let t = P.type;
	return P.restoreFromSnapshot(e), t;
}
var Re = class {
	constructor(e, t) {
		this.type = e, this.contextualKeyword = t;
	}
};
function ze() {
	let e = P.snapshot();
	K();
	let t = P.type, n = P.contextualKeyword;
	return P.restoreFromSnapshot(e), new Re(t, n);
}
function Be() {
	return Ve(P.pos);
}
function Ve(e) {
	return U.lastIndex = e, e + U.exec(F)[0].length;
}
function He() {
	return F.charCodeAt(Be());
}
function Ue() {
	if (qe(), P.start = P.pos, P.pos >= F.length) {
		let e = P.tokens;
		e.length >= 2 && e[e.length - 1].start >= F.length && e[e.length - 2].start >= F.length && V("Unexpectedly reached the end of input."), Je(k.eof);
		return;
	}
	We(F.charCodeAt(P.pos));
}
function We(e) {
	Se[e] || e === j.backslash || e === j.atSign && F.charCodeAt(P.pos + 1) === j.atSign ? Ce() : ot(e);
}
function Ge() {
	for (; F.charCodeAt(P.pos) !== j.asterisk || F.charCodeAt(P.pos + 1) !== j.slash;) if (P.pos++, P.pos > F.length) {
		V("Unterminated comment", P.pos - 2);
		return;
	}
	P.pos += 2;
}
function Ke(e) {
	let t = F.charCodeAt(P.pos += e);
	if (P.pos < F.length) for (; t !== j.lineFeed && t !== j.carriageReturn && t !== j.lineSeparator && t !== j.paragraphSeparator && ++P.pos < F.length;) t = F.charCodeAt(P.pos);
}
function qe() {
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
						P.pos += 2, Ge();
						break;
					case j.slash:
						Ke(2);
						break;
					default: return;
				}
				break;
			default: if (ye[e]) ++P.pos;
			else return;
		}
	}
}
function Je(e, t = O.NONE) {
	P.end = P.pos, P.type = e, P.contextualKeyword = t;
}
function Ye() {
	let e = F.charCodeAt(P.pos + 1);
	if (e >= j.digit0 && e <= j.digit9) {
		dt(!0);
		return;
	}
	e === j.dot && F.charCodeAt(P.pos + 2) === j.dot ? (P.pos += 3, Je(k.ellipsis)) : (++P.pos, Je(k.dot));
}
function Xe() {
	F.charCodeAt(P.pos + 1) === j.equalsTo ? st(k.assign, 2) : st(k.slash, 1);
}
function Ze(e) {
	let t = e === j.asterisk ? k.star : k.modulo, n = 1, r = F.charCodeAt(P.pos + 1);
	e === j.asterisk && r === j.asterisk && (n++, r = F.charCodeAt(P.pos + 2), t = k.exponent), r === j.equalsTo && F.charCodeAt(P.pos + 2) !== j.greaterThan && (n++, t = k.assign), st(t, n);
}
function Qe(e) {
	let t = F.charCodeAt(P.pos + 1);
	if (t === e) {
		F.charCodeAt(P.pos + 2) === j.equalsTo ? st(k.assign, 3) : st(e === j.verticalBar ? k.logicalOR : k.logicalAND, 2);
		return;
	}
	if (e === j.verticalBar) {
		if (t === j.greaterThan) {
			st(k.pipeline, 2);
			return;
		} else if (t === j.rightCurlyBrace && N) {
			st(k.braceBarR, 2);
			return;
		}
	}
	if (t === j.equalsTo) {
		st(k.assign, 2);
		return;
	}
	st(e === j.verticalBar ? k.bitwiseOR : k.bitwiseAND, 1);
}
function $e() {
	F.charCodeAt(P.pos + 1) === j.equalsTo ? st(k.assign, 2) : st(k.bitwiseXOR, 1);
}
function et(e) {
	let t = F.charCodeAt(P.pos + 1);
	if (t === e) {
		st(k.preIncDec, 2);
		return;
	}
	t === j.equalsTo ? st(k.assign, 2) : e === j.plusSign ? st(k.plus, 1) : st(k.minus, 1);
}
function tt() {
	let e = F.charCodeAt(P.pos + 1);
	if (e === j.lessThan) {
		if (F.charCodeAt(P.pos + 2) === j.equalsTo) {
			st(k.assign, 3);
			return;
		}
		P.isType ? st(k.lessThan, 1) : st(k.bitShiftL, 2);
		return;
	}
	e === j.equalsTo ? st(k.relationalOrEqual, 2) : st(k.lessThan, 1);
}
function nt() {
	if (P.isType) {
		st(k.greaterThan, 1);
		return;
	}
	let e = F.charCodeAt(P.pos + 1);
	if (e === j.greaterThan) {
		let e = F.charCodeAt(P.pos + 2) === j.greaterThan ? 3 : 2;
		if (F.charCodeAt(P.pos + e) === j.equalsTo) {
			st(k.assign, e + 1);
			return;
		}
		st(k.bitShiftR, e);
		return;
	}
	e === j.equalsTo ? st(k.relationalOrEqual, 2) : st(k.greaterThan, 1);
}
function rt() {
	P.type === k.greaterThan && (--P.pos, nt());
}
function it(e) {
	let t = F.charCodeAt(P.pos + 1);
	if (t === j.equalsTo) {
		st(k.equality, F.charCodeAt(P.pos + 2) === j.equalsTo ? 3 : 2);
		return;
	}
	if (e === j.equalsTo && t === j.greaterThan) {
		P.pos += 2, Je(k.arrow);
		return;
	}
	st(e === j.equalsTo ? k.eq : k.bang, 1);
}
function at() {
	let e = F.charCodeAt(P.pos + 1), t = F.charCodeAt(P.pos + 2);
	e === j.questionMark && !(N && P.isType) ? t === j.equalsTo ? st(k.assign, 3) : st(k.nullishCoalescing, 2) : e === j.dot && !(t >= j.digit0 && t <= j.digit9) ? (P.pos += 2, Je(k.questionDot)) : (++P.pos, Je(k.question));
}
function ot(e) {
	switch (e) {
		case j.numberSign:
			++P.pos, Je(k.hash);
			return;
		case j.dot:
			Ye();
			return;
		case j.leftParenthesis:
			++P.pos, Je(k.parenL);
			return;
		case j.rightParenthesis:
			++P.pos, Je(k.parenR);
			return;
		case j.semicolon:
			++P.pos, Je(k.semi);
			return;
		case j.comma:
			++P.pos, Je(k.comma);
			return;
		case j.leftSquareBracket:
			++P.pos, Je(k.bracketL);
			return;
		case j.rightSquareBracket:
			++P.pos, Je(k.bracketR);
			return;
		case j.leftCurlyBrace:
			N && F.charCodeAt(P.pos + 1) === j.verticalBar ? st(k.braceBarL, 2) : (++P.pos, Je(k.braceL));
			return;
		case j.rightCurlyBrace:
			++P.pos, Je(k.braceR);
			return;
		case j.colon:
			F.charCodeAt(P.pos + 1) === j.colon ? st(k.doubleColon, 2) : (++P.pos, Je(k.colon));
			return;
		case j.questionMark:
			at();
			return;
		case j.atSign:
			++P.pos, Je(k.at);
			return;
		case j.graveAccent:
			++P.pos, Je(k.backQuote);
			return;
		case j.digit0: {
			let e = F.charCodeAt(P.pos + 1);
			if (e === j.lowercaseX || e === j.uppercaseX || e === j.lowercaseO || e === j.uppercaseO || e === j.lowercaseB || e === j.uppercaseB) {
				ut();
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
			dt(!1);
			return;
		case j.quotationMark:
		case j.apostrophe:
			ft(e);
			return;
		case j.slash:
			Xe();
			return;
		case j.percentSign:
		case j.asterisk:
			Ze(e);
			return;
		case j.verticalBar:
		case j.ampersand:
			Qe(e);
			return;
		case j.caret:
			$e();
			return;
		case j.plusSign:
		case j.dash:
			et(e);
			return;
		case j.lessThan:
			tt();
			return;
		case j.greaterThan:
			nt();
			return;
		case j.equalsTo:
		case j.exclamationMark:
			it(e);
			return;
		case j.tilde:
			st(k.tilde, 1);
			return;
		default: break;
	}
	V(`Unexpected character '${String.fromCharCode(e)}'`, P.pos);
}
function st(e, t) {
	P.pos += t, Je(e);
}
function ct() {
	let e = P.pos, t = !1, n = !1;
	for (;;) {
		if (P.pos >= F.length) {
			V("Unterminated regular expression", e);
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
	++P.pos, mt(), Je(k.regexp);
}
function lt() {
	for (;;) {
		let e = F.charCodeAt(P.pos);
		if (e >= j.digit0 && e <= j.digit9 || e === j.underscore) P.pos++;
		else break;
	}
}
function ut() {
	for (P.pos += 2;;) {
		let e = F.charCodeAt(P.pos);
		if (e >= j.digit0 && e <= j.digit9 || e >= j.lowercaseA && e <= j.lowercaseF || e >= j.uppercaseA && e <= j.uppercaseF || e === j.underscore) P.pos++;
		else break;
	}
	F.charCodeAt(P.pos) === j.lowercaseN ? (++P.pos, Je(k.bigint)) : Je(k.num);
}
function dt(e) {
	let t = !1, n = !1;
	e || lt();
	let r = F.charCodeAt(P.pos);
	if (r === j.dot && (++P.pos, lt(), r = F.charCodeAt(P.pos)), (r === j.uppercaseE || r === j.lowercaseE) && (r = F.charCodeAt(++P.pos), (r === j.plusSign || r === j.dash) && ++P.pos, lt(), r = F.charCodeAt(P.pos)), r === j.lowercaseN ? (++P.pos, t = !0) : r === j.lowercaseM && (++P.pos, n = !0), t) {
		Je(k.bigint);
		return;
	}
	if (n) {
		Je(k.decimal);
		return;
	}
	Je(k.num);
}
function ft(e) {
	for (P.pos++;;) {
		if (P.pos >= F.length) {
			V("Unterminated string constant");
			return;
		}
		let t = F.charCodeAt(P.pos);
		if (t === j.backslash) P.pos++;
		else if (t === e) break;
		P.pos++;
	}
	P.pos++, Je(k.string);
}
function pt() {
	for (;;) {
		if (P.pos >= F.length) {
			V("Unterminated template");
			return;
		}
		let e = F.charCodeAt(P.pos);
		if (e === j.graveAccent || e === j.dollarSign && F.charCodeAt(P.pos + 1) === j.leftCurlyBrace) {
			if (P.pos === P.start && J(k.template)) if (e === j.dollarSign) {
				P.pos += 2, Je(k.dollarBraceL);
				return;
			} else {
				++P.pos, Je(k.backQuote);
				return;
			}
			Je(k.template);
			return;
		}
		e === j.backslash && P.pos++, P.pos++;
	}
}
function mt() {
	for (; P.pos < F.length;) {
		let e = F.charCodeAt(P.pos);
		if (xe[e]) P.pos++;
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
function ht(e, t = e.currentIndex()) {
	let n = t + 1;
	if (gt(e, n)) {
		let r = e.identifierNameAtIndex(t);
		return {
			isType: !1,
			leftName: r,
			rightName: r,
			endIndex: n
		};
	}
	if (n++, gt(e, n)) return {
		isType: !0,
		leftName: null,
		rightName: null,
		endIndex: n
	};
	if (n++, gt(e, n)) return {
		isType: !1,
		leftName: e.identifierNameAtIndex(t),
		rightName: e.identifierNameAtIndex(t + 2),
		endIndex: n
	};
	if (n++, gt(e, n)) return {
		isType: !0,
		leftName: null,
		rightName: null,
		endIndex: n
	};
	throw Error(`Unexpected import/export specifier at ${t}`);
}
function gt(e, t) {
	let n = e.tokens[t];
	return n.type === k.braceR || n.type === k.comma;
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/jsx/xhtml.js
var _t = /* @__PURE__ */ new Map([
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
function vt(e) {
	let [t, n] = yt(e.jsxPragma || "React.createElement"), [r, i] = yt(e.jsxFragmentPragma || "React.Fragment");
	return {
		base: t,
		suffix: n,
		fragmentBase: r,
		fragmentSuffix: i
	};
}
function yt(e) {
	let t = e.indexOf(".");
	return t === -1 && (t = e.length), [e.slice(0, t), e.slice(t)];
}
//#endregion
//#region node_modules/sucrase/dist/esm/transformers/Transformer.js
var bt = class {
	getPrefixCode() {
		return "";
	}
	getHoistedCode() {
		return "";
	}
	getSuffixCode() {
		return "";
	}
}, xt = class e extends bt {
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
		super(), this.rootTransformer = t, this.tokens = n, this.importProcessor = r, this.nameManager = i, this.options = a, e.prototype.__init.call(this), e.prototype.__init2.call(this), e.prototype.__init3.call(this), e.prototype.__init4.call(this), e.prototype.__init5.call(this), this.jsxPragmaInfo = vt(a), this.isAutomaticRuntime = a.jsxRuntime === "automatic", this.jsxImportSource = a.jsxImportSource || "react";
	}
	process() {
		return this.tokens.matches1(k.jsxTagStart) ? (this.processJSXTag(), !0) : !1;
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
		this.isAutomaticRuntime && e !== we.KeyAfterPropSpread ? this.transformTagToJSXFunc(n, e) : this.transformTagToCreateElement(n);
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
		let n = t === we.StaticChildren;
		this.tokens.replaceToken(this.getJSXFuncInvocationCode(n));
		let r = null;
		if (this.tokens.matches1(k.jsxTagEnd)) this.tokens.replaceToken(`${this.getFragmentCode()}, {`), this.processAutomaticChildrenAndEndProps(t);
		else {
			if (this.processTagIntro(), this.tokens.appendCode(", {"), r = this.processProps(!0), this.tokens.matches2(k.slash, k.jsxTagEnd)) this.tokens.appendCode("}");
			else if (this.tokens.matches1(k.jsxTagEnd)) this.tokens.removeToken(), this.processAutomaticChildrenAndEndProps(t);
			else throw Error("Expected either /> or > at the end of the tag.");
			r && this.tokens.appendCode(`, ${r}`);
		}
		for (this.options.production || (r === null && this.tokens.appendCode(", void 0"), this.tokens.appendCode(`, ${n}, ${this.getDevSource(e)}, this`)), this.tokens.removeInitialToken(); !this.tokens.matches1(k.jsxTagEnd);) this.tokens.removeToken();
		this.tokens.replaceToken(")");
	}
	transformTagToCreateElement(e) {
		if (this.tokens.replaceToken(this.getCreateElementInvocationCode()), this.tokens.matches1(k.jsxTagEnd)) this.tokens.replaceToken(`${this.getFragmentCode()}, null`), this.processChildren(!0);
		else if (this.processTagIntro(), this.processPropsObjectWithDevInfo(e), !this.tokens.matches2(k.slash, k.jsxTagEnd)) if (this.tokens.matches1(k.jsxTagEnd)) this.tokens.removeToken(), this.processChildren(!0);
		else throw Error("Expected either /> or > at the end of the tag.");
		for (this.tokens.removeInitialToken(); !this.tokens.matches1(k.jsxTagEnd);) this.tokens.removeToken();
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
		for (; this.tokens.tokens[e].isType || !this.tokens.matches2AtIndex(e - 1, k.jsxName, k.jsxName) && !this.tokens.matches2AtIndex(e - 1, k.greaterThan, k.jsxName) && !this.tokens.matches1AtIndex(e, k.braceL) && !this.tokens.matches1AtIndex(e, k.jsxTagEnd) && !this.tokens.matches2AtIndex(e, k.slash, k.jsxTagEnd);) e++;
		if (e === this.tokens.currentIndex() + 1) {
			let e = this.tokens.identifierName();
			St(e) && this.tokens.replaceToken(`'${e}'`);
		}
		for (; this.tokens.currentIndex() < e;) this.rootTransformer.processToken();
	}
	processPropsObjectWithDevInfo(e) {
		let t = this.options.production ? "" : `__self: this, __source: ${this.getDevSource(e)}`;
		if (!this.tokens.matches1(k.jsxName) && !this.tokens.matches1(k.braceL)) {
			t ? this.tokens.appendCode(`, {${t}}`) : this.tokens.appendCode(", null");
			return;
		}
		this.tokens.appendCode(", {"), this.processProps(!1), t ? this.tokens.appendCode(` ${t}}`) : this.tokens.appendCode("}");
	}
	processProps(e) {
		let t = null;
		for (;;) {
			if (this.tokens.matches2(k.jsxName, k.eq)) {
				let n = this.tokens.identifierName();
				if (e && n === "key") {
					t !== null && this.tokens.appendCode(t.replace(/[^\n]/g, "")), this.tokens.removeToken(), this.tokens.removeToken();
					let e = this.tokens.snapshot();
					this.processPropValue(), t = this.tokens.dangerouslyGetAndRemoveCodeSinceSnapshot(e);
					continue;
				} else this.processPropName(n), this.tokens.replaceToken(": "), this.processPropValue();
			} else if (this.tokens.matches1(k.jsxName)) {
				let e = this.tokens.identifierName();
				this.processPropName(e), this.tokens.appendCode(": true");
			} else if (this.tokens.matches1(k.braceL)) this.tokens.replaceToken(""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken("");
			else break;
			this.tokens.appendCode(",");
		}
		return t;
	}
	processPropName(e) {
		e.includes("-") ? this.tokens.replaceToken(`'${e}'`) : this.tokens.copyToken();
	}
	processPropValue() {
		this.tokens.matches1(k.braceL) ? (this.tokens.replaceToken(""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken("")) : this.tokens.matches1(k.jsxTagStart) ? this.processJSXTag() : this.processStringPropValue();
	}
	processStringPropValue() {
		let e = this.tokens.currentToken(), t = this.tokens.code.slice(e.start + 1, e.end - 1), n = wt(t), r = Tt(t);
		this.tokens.replaceToken(r + n);
	}
	processAutomaticChildrenAndEndProps(e) {
		e === we.StaticChildren ? (this.tokens.appendCode(" children: ["), this.processChildren(!1), this.tokens.appendCode("]}")) : (e === we.OneChild && this.tokens.appendCode(" children: "), this.processChildren(!1), this.tokens.appendCode("}"));
	}
	processChildren(e) {
		let t = e;
		for (;;) {
			if (this.tokens.matches2(k.jsxTagStart, k.slash)) return;
			let e = !1;
			if (this.tokens.matches1(k.braceL)) this.tokens.matches2(k.braceL, k.braceR) ? (this.tokens.replaceToken(""), this.tokens.replaceToken("")) : (this.tokens.replaceToken(t ? ", " : ""), this.rootTransformer.processBalancedCode(), this.tokens.replaceToken(""), e = !0);
			else if (this.tokens.matches1(k.jsxTagStart)) this.tokens.appendCode(t ? ", " : ""), this.processJSXTag(), e = !0;
			else if (this.tokens.matches1(k.jsxText) || this.tokens.matches1(k.jsxEmptyText)) e = this.processChildTextElement(t);
			else throw Error("Unexpected token when processing JSX children.");
			e && (t = !0);
		}
	}
	processChildTextElement(e) {
		let t = this.tokens.currentToken(), n = this.tokens.code.slice(t.start, t.end), r = wt(n), i = Ct(n);
		return i === "\"\"" ? (this.tokens.replaceToken(r), !1) : (this.tokens.replaceToken(`${e ? ", " : ""}${i}${r}`), !0);
	}
	getDevSource(e) {
		return `{fileName: ${this.getFilenameVarName()}, ${e}}`;
	}
	getFilenameVarName() {
		return this.filenameVarName ||= this.nameManager.claimFreeName("_jsxFileName"), this.filenameVarName;
	}
};
function St(e) {
	let t = e.charCodeAt(0);
	return t >= j.lowercaseA && t <= j.lowercaseZ;
}
function Ct(e) {
	let t = "", n = "", r = !1, i = !1;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		if (o === " " || o === "	" || o === "\r") r || (n += o);
		else if (o === "\n") n = "", r = !0;
		else {
			if (i && r && (t += " "), t += n, n = "", o === "&") {
				let { entity: n, newI: r } = Et(e, a + 1);
				a = r - 1, t += n;
			} else t += o;
			i = !0, r = !1;
		}
	}
	return r || (t += n), JSON.stringify(t);
}
function wt(e) {
	let t = 0, n = 0;
	for (let r of e) r === "\n" ? (t++, n = 0) : r === " " && n++;
	return "\n".repeat(t) + " ".repeat(n);
}
function Tt(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\n") if (/\s/.test(e[n + 1])) for (t += " "; n < e.length && /\s/.test(e[n + 1]);) n++;
		else t += "\n";
		else if (r === "&") {
			let { entity: r, newI: i } = Et(e, n + 1);
			t += r, n = i - 1;
		} else t += r;
	}
	return JSON.stringify(t);
}
function Et(e, t) {
	let n = "", r = 0, i, a = t;
	if (e[a] === "#") {
		let t = 10;
		a++;
		let n;
		if (e[a] === "x") for (t = 16, a++, n = a; a < e.length && Ot(e.charCodeAt(a));) a++;
		else for (n = a; a < e.length && Dt(e.charCodeAt(a));) a++;
		if (e[a] === ";") {
			let r = e.slice(n, a);
			r && (a++, i = String.fromCodePoint(parseInt(r, t)));
		}
	} else for (; a < e.length && r++ < 10;) {
		let t = e[a];
		if (a++, t === ";") {
			i = _t.get(n);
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
function Dt(e) {
	return e >= j.digit0 && e <= j.digit9;
}
function Ot(e) {
	return e >= j.digit0 && e <= j.digit9 || e >= j.lowercaseA && e <= j.lowercaseF || e >= j.uppercaseA && e <= j.uppercaseF;
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getNonTypeIdentifiers.js
function kt(e, t) {
	let n = vt(t), r = /* @__PURE__ */ new Set();
	for (let t = 0; t < e.tokens.length; t++) {
		let i = e.tokens[t];
		i.type === k.name && !i.isType && (i.identifierRole === G.Access || i.identifierRole === G.ObjectShorthand || i.identifierRole === G.ExportAccess) && !i.shadowsGlobal && r.add(e.identifierNameForToken(i)), i.type === k.jsxTagStart && r.add(n.base), i.type === k.jsxTagStart && t + 1 < e.tokens.length && e.tokens[t + 1].type === k.jsxTagEnd && (r.add(n.base), r.add(n.fragmentBase)), i.type === k.jsxName && i.identifierRole === G.Access && (!St(e.identifierNameForToken(i)) || e.tokens[t + 1].type === k.dot) && r.add(e.identifierNameForToken(i));
	}
	return r;
}
//#endregion
//#region node_modules/sucrase/dist/esm/CJSImportProcessor.js
var At = class e {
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
		for (let e = 0; e < this.tokens.tokens.length; e++) this.tokens.matches1AtIndex(e, k._import) && !this.tokens.matches3AtIndex(e, k._import, k.name, k.eq) && this.preprocessImportAtIndex(e), this.tokens.matches1AtIndex(e, k._export) && !this.tokens.matches2AtIndex(e, k._export, k.eq) && this.preprocessExportAtIndex(e);
		this.generateImportReplacements();
	}
	pruneTypeOnlyImports() {
		this.nonTypeIdentifiers = kt(this.tokens, this.options);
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
		if (e++, (this.tokens.matchesContextualAtIndex(e, O._type) || this.tokens.matches1AtIndex(e, k._typeof)) && !this.tokens.matches1AtIndex(e + 1, k.comma) && !this.tokens.matchesContextualAtIndex(e + 1, O._from) || this.tokens.matches1AtIndex(e, k.parenL)) return;
		if (this.tokens.matches1AtIndex(e, k.name) && (t.push(this.tokens.identifierNameAtIndex(e)), e++, this.tokens.matches1AtIndex(e, k.comma) && e++), this.tokens.matches1AtIndex(e, k.star) && (e += 2, n.push(this.tokens.identifierNameAtIndex(e)), e++), this.tokens.matches1AtIndex(e, k.braceL)) {
			let n = this.getNamedImports(e + 1);
			e = n.newIndex;
			for (let e of n.namedImports) e.importedName === "default" ? t.push(e.localName) : r.push(e);
		}
		if (this.tokens.matchesContextualAtIndex(e, O._from) && e++, !this.tokens.matches1AtIndex(e, k.string)) throw Error("Expected string token at the end of import statement.");
		let i = this.tokens.stringValueAtIndex(e), a = this.getImportInfo(i);
		a.defaultNames.push(...t), a.wildcardNames.push(...n), a.namedImports.push(...r), t.length === 0 && n.length === 0 && r.length === 0 && (a.hasBareImport = !0);
	}
	preprocessExportAtIndex(e) {
		if (this.tokens.matches2AtIndex(e, k._export, k._var) || this.tokens.matches2AtIndex(e, k._export, k._let) || this.tokens.matches2AtIndex(e, k._export, k._const)) this.preprocessVarExportAtIndex(e);
		else if (this.tokens.matches2AtIndex(e, k._export, k._function) || this.tokens.matches2AtIndex(e, k._export, k._class)) {
			let t = this.tokens.identifierNameAtIndex(e + 2);
			this.addExportBinding(t, t);
		} else if (this.tokens.matches3AtIndex(e, k._export, k.name, k._function)) {
			let t = this.tokens.identifierNameAtIndex(e + 3);
			this.addExportBinding(t, t);
		} else this.tokens.matches2AtIndex(e, k._export, k.braceL) ? this.preprocessNamedExportAtIndex(e) : this.tokens.matches2AtIndex(e, k._export, k.star) && this.preprocessExportStarAtIndex(e);
	}
	preprocessVarExportAtIndex(e) {
		let t = 0;
		for (let n = e + 2;; n++) if (this.tokens.matches1AtIndex(n, k.braceL) || this.tokens.matches1AtIndex(n, k.dollarBraceL) || this.tokens.matches1AtIndex(n, k.bracketL)) t++;
		else if (this.tokens.matches1AtIndex(n, k.braceR) || this.tokens.matches1AtIndex(n, k.bracketR)) t--;
		else if (t === 0 && !this.tokens.matches1AtIndex(n, k.name)) break;
		else if (this.tokens.matches1AtIndex(1, k.eq)) {
			let e = this.tokens.currentToken().rhsEndIndex;
			if (e == null) throw Error("Expected = token with an end index.");
			n = e - 1;
		} else {
			let e = this.tokens.tokens[n];
			if (Te(e)) {
				let e = this.tokens.identifierNameAtIndex(n);
				this.identifierReplacements.set(e, `exports.${e}`);
			}
		}
	}
	preprocessNamedExportAtIndex(e) {
		e += 2;
		let { newIndex: t, namedImports: n } = this.getNamedImports(e);
		if (e = t, this.tokens.matchesContextualAtIndex(e, O._from)) e++;
		else {
			for (let { importedName: e, localName: t } of n) this.addExportBinding(e, t);
			return;
		}
		if (!this.tokens.matches1AtIndex(e, k.string)) throw Error("Expected string token at the end of import statement.");
		let r = this.tokens.stringValueAtIndex(e);
		this.getImportInfo(r).namedExports.push(...n);
	}
	preprocessExportStarAtIndex(e) {
		let t = null;
		if (this.tokens.matches3AtIndex(e, k._export, k.star, k._as) ? (e += 3, t = this.tokens.identifierNameAtIndex(e), e += 2) : e += 3, !this.tokens.matches1AtIndex(e, k.string)) throw Error("Expected string token at the end of star export statement.");
		let n = this.tokens.stringValueAtIndex(e), r = this.getImportInfo(n);
		t === null ? r.hasStarExport = !0 : r.exportStarNames.push(t);
	}
	getNamedImports(e) {
		let t = [];
		for (;;) {
			if (this.tokens.matches1AtIndex(e, k.braceR)) {
				e++;
				break;
			}
			let n = ht(this.tokens, e);
			if (e = n.endIndex, n.isType || t.push({
				importedName: n.leftName,
				localName: n.rightName
			}), this.tokens.matches2AtIndex(e, k.comma, k.braceR)) {
				e += 2;
				break;
			} else if (this.tokens.matches1AtIndex(e, k.braceR)) {
				e++;
				break;
			} else if (this.tokens.matches1AtIndex(e, k.comma)) e++;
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
}, jt = 44, Mt = 59, Nt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Pt = /* @__PURE__ */ new Uint8Array(64), Ft = /* @__PURE__ */ new Uint8Array(128);
for (let e = 0; e < Nt.length; e++) {
	let t = Nt.charCodeAt(e);
	Pt[e] = t, Ft[t] = e;
}
function It(e, t, n) {
	let r = t - n;
	r = r < 0 ? -r << 1 | 1 : r << 1;
	do {
		let t = r & 31;
		r >>>= 5, r > 0 && (t |= 32), e.write(Pt[t]);
	} while (r > 0);
	return t;
}
var Lt = 1024 * 16, Rt = typeof TextDecoder < "u" ? /* @__PURE__ */ new TextDecoder() : typeof Buffer < "u" ? { decode(e) {
	return Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString();
} } : { decode(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return t;
} }, zt = class {
	constructor() {
		this.pos = 0, this.out = "", this.buffer = new Uint8Array(Lt);
	}
	write(e) {
		let { buffer: t } = this;
		t[this.pos++] = e, this.pos === Lt && (this.out += Rt.decode(t), this.pos = 0);
	}
	flush() {
		let { buffer: e, out: t, pos: n } = this;
		return n > 0 ? t + Rt.decode(e.subarray(0, n)) : t;
	}
};
function Bt(e) {
	let t = new zt(), n = 0, r = 0, i = 0, a = 0;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if (o > 0 && t.write(Mt), s.length === 0) continue;
		let c = 0;
		for (let e = 0; e < s.length; e++) {
			let o = s[e];
			e > 0 && t.write(jt), c = It(t, o[0], c), o.length !== 1 && (n = It(t, o[1], n), r = It(t, o[2], r), i = It(t, o[3], i), o.length !== 4 && (a = It(t, o[4], a)));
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
var Vt = class {
	constructor() {
		this._indexes = { __proto__: null }, this.array = [];
	}
};
function Ht(e) {
	return e;
}
function Ut(e, t) {
	return Ht(e)._indexes[t];
}
function Wt(e, t) {
	let n = Ut(e, t);
	if (n !== void 0) return n;
	let { array: r, _indexes: i } = Ht(e);
	return i[t] = r.push(t) - 1;
}
var Gt = 0, Kt = 1, qt = 2, Jt = 3, Yt = 4, Xt = -1, Zt = class {
	constructor({ file: e, sourceRoot: t } = {}) {
		this._names = new Vt(), this._sources = new Vt(), this._sourcesContent = [], this._mappings = [], this.file = e, this.sourceRoot = t, this._ignoreList = new Vt();
	}
};
function Qt(e) {
	return e;
}
var $t = (e, t, n, r, i, a, o, s) => nn(!0, e, t, n, r, i, a, o, s);
function en(e) {
	let { _mappings: t, _sources: n, _sourcesContent: r, _names: i, _ignoreList: a } = Qt(e);
	return sn(t), {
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
function tn(e) {
	let t = en(e);
	return Object.assign({}, t, { mappings: Bt(t.mappings) });
}
function nn(e, t, n, r, i, a, o, s, c) {
	let { _mappings: l, _sources: u, _sourcesContent: d, _names: f } = Qt(t), p = rn(l, n), m = an(p, r);
	if (!i) return e && cn(p, m) ? void 0 : on(p, m, [r]);
	let h = Wt(u, i), g = s ? Wt(f, s) : Xt;
	if (h === d.length && (d[h] = c ?? null), !(e && ln(p, m, h, a, o, g))) return on(p, m, s ? [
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
function rn(e, t) {
	for (let n = e.length; n <= t; n++) e[n] = [];
	return e[t];
}
function an(e, t) {
	let n = e.length;
	for (let r = n - 1; r >= 0 && !(t >= e[r][Gt]); n = r--);
	return n;
}
function on(e, t, n) {
	for (let n = e.length; n > t; n--) e[n] = e[n - 1];
	e[t] = n;
}
function sn(e) {
	let { length: t } = e, n = t;
	for (let t = n - 1; t >= 0 && !(e[t].length > 0); n = t, t--);
	n < t && (e.length = n);
}
function cn(e, t) {
	return t === 0 || e[t - 1].length === 1;
}
function ln(e, t, n, r, i, a) {
	if (t === 0) return !1;
	let o = e[t - 1];
	return o.length !== 1 && n === o[Kt] && r === o[qt] && i === o[Jt] && a === (o.length === 5 ? o[Yt] : Xt);
}
//#endregion
//#region node_modules/sucrase/dist/esm/computeSourceMap.js
function un({ code: e, mappings: t }, n, r, i, a) {
	let o = dn(i, a), s = new Zt({ file: r.compiledFilename }), c = 0, l = t[0];
	for (; l === void 0 && c < t.length - 1;) c++, l = t[c];
	let u = 0, d = 0;
	l !== d && $t(s, u, 0, n, u, 0);
	for (let r = 0; r < e.length; r++) {
		if (r === l) {
			let e = l - d, i = o[c];
			for ($t(s, u, e, n, u, i); (l === r || l === void 0) && c < t.length - 1;) c++, l = t[c];
		}
		e.charCodeAt(r) === j.lineFeed && (u++, d = r + 1, l !== d && $t(s, u, 0, n, u, 0));
	}
	let { sourceRoot: f, sourcesContent: p, ...m } = tn(s);
	return m;
}
function dn(e, t) {
	let n = Array(t.length), r = 0, i = t[r].start, a = 0;
	for (let o = 0; o < e.length; o++) o === i && (n[r] = i - a, r++, i = t[r].start), e.charCodeAt(o) === j.lineFeed && (a = o + 1);
	return n;
}
//#endregion
//#region node_modules/sucrase/dist/esm/HelperManager.js
var fn = {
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
}, pn = class e {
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
		for (let [t, n] of Object.entries(fn)) {
			let r = this.helperNames[t], i = n;
			t === "optionalChainDelete" ? i = i.replace("OPTIONAL_CHAIN_NAME", this.helperNames.optionalChain) : t === "asyncOptionalChainDelete" ? i = i.replace("ASYNC_OPTIONAL_CHAIN_NAME", this.helperNames.asyncOptionalChain) : t === "require" && (this.createRequireName === null && (this.createRequireName = this.nameManager.claimFreeName("_createRequire")), i = i.replace(/CREATE_REQUIRE_NAME/g, this.createRequireName)), r && (e += " ", e += i.replace(t, r).replace(/\s+/g, " ").trim());
		}
		return e;
	}
};
//#endregion
//#region node_modules/sucrase/dist/esm/identifyShadowedGlobals.js
function mn(e, t, n) {
	hn(e, n) && gn(e, t, n);
}
function hn(e, t) {
	for (let n of e.tokens) if (n.type === k.name && !n.isType && Ee(n) && t.has(e.identifierNameForToken(n))) return !0;
	return !1;
}
function gn(e, t, n) {
	let r = [], i = t.length - 1;
	for (let a = e.tokens.length - 1;; a--) {
		for (; r.length > 0 && r[r.length - 1].startTokenIndex === a + 1;) r.pop();
		for (; i >= 0 && t[i].endTokenIndex === a + 1;) r.push(t[i]), i--;
		if (a < 0) break;
		let o = e.tokens[a], s = e.identifierNameForToken(o);
		if (r.length > 1 && !o.isType && o.type === k.name && n.has(s)) {
			if (Oe(o)) _n(r[r.length - 1], e, s);
			else if (ke(o)) {
				let t = r.length - 1;
				for (; t > 0 && !r[t].isFunctionScope;) t--;
				if (t < 0) throw Error("Did not find parent function scope.");
				_n(r[t], e, s);
			}
		}
	}
	if (r.length > 0) throw Error("Expected empty scope stack after processing file.");
}
function _n(e, t, n) {
	for (let r = e.startTokenIndex; r < e.endTokenIndex; r++) {
		let e = t.tokens[r];
		(e.type === k.name || e.type === k.jsxName) && t.identifierNameForToken(e) === n && (e.shadowsGlobal = !0);
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getIdentifierNames.js
function vn(e, t) {
	let n = [];
	for (let r of t) r.type === k.name && n.push(e.slice(r.start, r.end));
	return n;
}
//#endregion
//#region node_modules/sucrase/dist/esm/NameManager.js
var yn = class e {
	__init() {
		this.usedNames = /* @__PURE__ */ new Set();
	}
	constructor(t, n) {
		e.prototype.__init.call(this), this.usedNames = new Set(vn(t, n));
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
}, bn = /* @__PURE__ */ o(((e) => {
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
})), xn = /* @__PURE__ */ o(((e) => {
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
	var n = bn(), r = function() {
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
		return new ne(new k([...arguments].slice(1)), i(e));
	}
	e.func = te;
	var ne = function(e) {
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
	e.TFunc = ne;
	function re(e, t, n) {
		return new O(e, i(t), !!n);
	}
	e.param = re;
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
	}, j = 0, se = [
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
	]; j < se.length; j++) {
		var M = se[j];
		oe(M);
	}
})), Sn = /* @__PURE__ */ c((/* @__PURE__ */ o(((e) => {
	var t = e && e.__spreadArrays || function() {
		for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
		for (var r = Array(e), i = 0, t = 0; t < n; t++) for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++) r[i] = a[o];
		return r;
	};
	Object.defineProperty(e, "__esModule", { value: !0 }), e.Checker = e.createCheckers = void 0;
	var n = xn(), r = bn(), i = xn();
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
	var a = bn();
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
})))()), Cn = {
	Transform: Sn.union(Sn.lit("jsx"), Sn.lit("typescript"), Sn.lit("flow"), Sn.lit("imports"), Sn.lit("react-hot-loader"), Sn.lit("jest")),
	SourceMapOptions: Sn.iface([], { compiledFilename: "string" }),
	Options: Sn.iface([], {
		transforms: Sn.array("Transform"),
		disableESTransforms: Sn.opt("boolean"),
		jsxRuntime: Sn.opt(Sn.union(Sn.lit("classic"), Sn.lit("automatic"), Sn.lit("preserve"))),
		production: Sn.opt("boolean"),
		jsxImportSource: Sn.opt("string"),
		jsxPragma: Sn.opt("string"),
		jsxFragmentPragma: Sn.opt("string"),
		keepUnusedImports: Sn.opt("boolean"),
		preserveDynamicImport: Sn.opt("boolean"),
		injectCreateRequireForImportRequire: Sn.opt("boolean"),
		enableLegacyTypeScriptModuleInterop: Sn.opt("boolean"),
		enableLegacyBabel5ModuleInterop: Sn.opt("boolean"),
		sourceMapOptions: Sn.opt("SourceMapOptions"),
		filePath: Sn.opt("string")
	})
}, { Options: wn } = (0, Sn.createCheckers)(Cn);
function Tn(e) {
	wn.strictCheck(e);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/lval.js
function En() {
	K(), Wi(!1);
}
function Dn(e) {
	K(), jn(e);
}
function On(e) {
	Ma(), An(e);
}
function kn() {
	Ma(), P.tokens[P.tokens.length - 1].identifierRole = G.ImportDeclaration;
}
function An(e) {
	let t;
	t = P.scopeDepth === 0 ? G.TopLevelDeclaration : e ? G.BlockScopedDeclaration : G.FunctionScopedDeclaration, P.tokens[P.tokens.length - 1].identifierRole = t;
}
function jn(e) {
	switch (P.type) {
		case k._this: {
			let e = Pe(0);
			K(), Fe(e);
			return;
		}
		case k._yield:
		case k.name:
			P.type = k.name, On(e);
			return;
		case k.bracketL:
			K(), Mn(k.bracketR, e, !0);
			return;
		case k.braceL:
			ba(!0, e);
			return;
		default: V();
	}
}
function Mn(e, t, n = !1, r = !1, i = 0) {
	let a = !0, o = !1, s = P.tokens.length;
	for (; !q(e) && !P.error;) if (a ? a = !1 : (B(k.comma), P.tokens[P.tokens.length - 1].contextId = i, !o && P.tokens[s].isType && (P.tokens[P.tokens.length - 1].isType = !0, o = !0)), !(n && J(k.comma))) {
		if (q(e)) break;
		if (J(k.ellipsis)) {
			Dn(t), Pn(), q(k.comma), B(e);
			break;
		} else Nn(r, t);
	}
}
function Nn(e, t) {
	e && zn([
		O._public,
		O._protected,
		O._private,
		O._readonly,
		O._override
	]), Fn(t), Pn(), Fn(t, !0);
}
function Pn() {
	N ? Wo() : M && wi();
}
function Fn(e, t = !1) {
	if (t || jn(e), !q(k.eq)) return;
	let n = P.tokens.length - 1;
	Wi(), P.tokens[n].rhsEndIndex = P.tokens.length;
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/typescript.js
function In() {
	return J(k.name);
}
function Ln() {
	return J(k.name) || !!(P.type & k.IS_KEYWORD) || J(k.string) || J(k.num) || J(k.bigint) || J(k.decimal);
}
function Rn() {
	let e = P.snapshot();
	return K(), (J(k.bracketL) || J(k.braceL) || J(k.star) || J(k.ellipsis) || J(k.hash) || Ln()) && !ge() ? !0 : (P.restoreFromSnapshot(e), !1);
}
function zn(e) {
	for (; Bn(e) !== null;);
}
function Bn(e) {
	if (!J(k.name)) return null;
	let t = P.contextualKeyword;
	if (e.indexOf(t) !== -1 && Rn()) {
		switch (t) {
			case O._readonly:
				P.tokens[P.tokens.length - 1].type = k._readonly;
				break;
			case O._abstract:
				P.tokens[P.tokens.length - 1].type = k._abstract;
				break;
			case O._static:
				P.tokens[P.tokens.length - 1].type = k._static;
				break;
			case O._public:
				P.tokens[P.tokens.length - 1].type = k._public;
				break;
			case O._private:
				P.tokens[P.tokens.length - 1].type = k._private;
				break;
			case O._protected:
				P.tokens[P.tokens.length - 1].type = k._protected;
				break;
			case O._override:
				P.tokens[P.tokens.length - 1].type = k._override;
				break;
			case O._declare:
				P.tokens[P.tokens.length - 1].type = k._declare;
				break;
			default: break;
		}
		return t;
	}
	return null;
}
function Vn() {
	for (Ma(); q(k.dot);) Ma();
}
function Hn() {
	Vn(), !ge() && J(k.lessThan) && ri();
}
function Un() {
	K(), jr();
}
function Wn() {
	K();
}
function Gn() {
	B(k._typeof), J(k._import) ? Kn() : Vn(), !ge() && J(k.lessThan) && ri();
}
function Kn() {
	B(k._import), B(k.parenL), B(k.string), B(k.parenR), q(k.dot) && Vn(), J(k.lessThan) && ri();
}
function qn() {
	q(k._const);
	let e = q(k._in), t = he(O._out);
	q(k._const), (e || t) && !J(k.name) ? P.tokens[P.tokens.length - 1].type = k.name : Ma(), q(k._extends) && Mr(), q(k.eq) && Mr();
}
function Jn() {
	J(k.lessThan) && Yn();
}
function Yn() {
	let e = Pe(0);
	for (J(k.lessThan) || J(k.typeParameterStart) ? K() : V(); !q(k.greaterThan) && !P.error;) qn(), q(k.comma);
	Fe(e);
}
function Xn(e) {
	let t = e === k.arrow;
	Jn(), B(k.parenL), P.scopeDepth++, Zn(!1), P.scopeDepth--, (t || J(e)) && Er(e);
}
function Zn(e) {
	Mn(k.parenR, e);
}
function Qn() {
	q(k.comma) || ve();
}
function $n() {
	Xn(k.colon), Qn();
}
function er() {
	let e = P.snapshot();
	K();
	let t = q(k.name) && J(k.colon);
	return P.restoreFromSnapshot(e), t;
}
function tr() {
	if (!(J(k.bracketL) && er())) return !1;
	let e = Pe(0);
	return B(k.bracketL), Ma(), jr(), B(k.bracketR), Or(), Qn(), Fe(e), !0;
}
function nr(e) {
	q(k.question), !e && (J(k.parenL) || J(k.lessThan)) ? (Xn(k.colon), Qn()) : (Or(), Qn());
}
function rr() {
	if (J(k.parenL) || J(k.lessThan)) {
		$n();
		return;
	}
	if (J(k._new)) {
		K(), J(k.parenL) || J(k.lessThan) ? $n() : nr(!1);
		return;
	}
	let e = !!Bn([O._readonly]);
	tr() || ((I(O._get) || I(O._set)) && Rn(), Ta(-1), nr(e));
}
function ir() {
	ar();
}
function ar() {
	for (B(k.braceL); !q(k.braceR) && !P.error;) rr();
}
function or() {
	let e = P.snapshot(), t = sr();
	return P.restoreFromSnapshot(e), t;
}
function sr() {
	return K(), q(k.plus) || q(k.minus) ? I(O._readonly) : (I(O._readonly) && K(), !J(k.bracketL) || (K(), !In()) ? !1 : (K(), J(k._in)));
}
function cr() {
	Ma(), B(k._in), Mr();
}
function lr() {
	B(k.braceL), J(k.plus) || J(k.minus) ? (K(), L(O._readonly)) : he(O._readonly), B(k.bracketL), cr(), he(O._as) && Mr(), B(k.bracketR), J(k.plus) || J(k.minus) ? (K(), B(k.question)) : q(k.question), kr(), ve(), B(k.braceR);
}
function ur() {
	for (B(k.bracketL); !q(k.bracketR) && !P.error;) dr(), q(k.comma);
}
function dr() {
	q(k.ellipsis) ? Mr() : (Mr(), q(k.question)), q(k.colon) && Mr();
}
function fr() {
	B(k.parenL), Mr(), B(k.parenR);
}
function pr() {
	for (Me(), Me(); !J(k.backQuote) && !P.error;) B(k.dollarBraceL), Mr(), Me(), Me();
	K();
}
var mr;
(function(e) {
	e[e.TSFunctionType = 0] = "TSFunctionType", e[e.TSConstructorType = 1] = "TSConstructorType", e[e.TSAbstractConstructorType = 2] = "TSAbstractConstructorType";
})(mr ||= {});
function hr(e) {
	e === mr.TSAbstractConstructorType && L(O._abstract), (e === mr.TSConstructorType || e === mr.TSAbstractConstructorType) && B(k._new);
	let t = P.inDisallowConditionalTypesContext;
	P.inDisallowConditionalTypesContext = !1, Xn(k.arrow), P.inDisallowConditionalTypesContext = t;
}
function gr() {
	switch (P.type) {
		case k.name:
			Hn();
			return;
		case k._void:
		case k._null:
			K();
			return;
		case k.string:
		case k.num:
		case k.bigint:
		case k.decimal:
		case k._true:
		case k._false:
			da();
			return;
		case k.minus:
			K(), da();
			return;
		case k._this:
			Wn(), I(O._is) && !ge() && Un();
			return;
		case k._typeof:
			Gn();
			return;
		case k._import:
			Kn();
			return;
		case k.braceL:
			or() ? lr() : ir();
			return;
		case k.bracketL:
			ur();
			return;
		case k.parenL:
			fr();
			return;
		case k.backQuote:
			pr();
			return;
		default:
			if (P.type & k.IS_KEYWORD) {
				K(), P.tokens[P.tokens.length - 1].type = k.name;
				return;
			}
			break;
	}
	V();
}
function _r() {
	for (gr(); !ge() && q(k.bracketL);) q(k.bracketR) || (Mr(), B(k.bracketR));
}
function vr() {
	if (L(O._infer), Ma(), J(k._extends)) {
		let e = P.snapshot();
		B(k._extends);
		let t = P.inDisallowConditionalTypesContext;
		P.inDisallowConditionalTypesContext = !0, Mr(), P.inDisallowConditionalTypesContext = t, (P.error || !P.inDisallowConditionalTypesContext && J(k.question)) && P.restoreFromSnapshot(e);
	}
}
function yr() {
	if (I(O._keyof) || I(O._unique) || I(O._readonly)) K(), yr();
	else if (I(O._infer)) vr();
	else {
		let e = P.inDisallowConditionalTypesContext;
		P.inDisallowConditionalTypesContext = !1, _r(), P.inDisallowConditionalTypesContext = e;
	}
}
function br() {
	if (q(k.bitwiseAND), yr(), J(k.bitwiseAND)) for (; q(k.bitwiseAND);) yr();
}
function xr() {
	if (q(k.bitwiseOR), br(), J(k.bitwiseOR)) for (; q(k.bitwiseOR);) br();
}
function Sr() {
	return J(k.lessThan) ? !0 : J(k.parenL) && wr();
}
function Cr() {
	if (J(k.name) || J(k._this)) return K(), !0;
	if (J(k.braceL) || J(k.bracketL)) {
		let e = 1;
		for (K(); e > 0 && !P.error;) J(k.braceL) || J(k.bracketL) ? e++ : (J(k.braceR) || J(k.bracketR)) && e--, K();
		return !0;
	}
	return !1;
}
function wr() {
	let e = P.snapshot(), t = Tr();
	return P.restoreFromSnapshot(e), t;
}
function Tr() {
	return K(), !!(J(k.parenR) || J(k.ellipsis) || Cr() && (J(k.colon) || J(k.comma) || J(k.question) || J(k.eq) || J(k.parenR) && (K(), J(k.arrow))));
}
function Er(e) {
	let t = Pe(0);
	B(e), Ar() || Mr(), Fe(t);
}
function Dr() {
	J(k.colon) && Er(k.colon);
}
function Or() {
	J(k.colon) && jr();
}
function kr() {
	q(k.colon) && Mr();
}
function Ar() {
	let e = P.snapshot();
	return I(O._asserts) ? (K(), he(O._is) ? (Mr(), !0) : In() || J(k._this) ? (K(), he(O._is) && Mr(), !0) : (P.restoreFromSnapshot(e), !1)) : In() || J(k._this) ? (K(), I(O._is) && !ge() ? (K(), Mr(), !0) : (P.restoreFromSnapshot(e), !1)) : !1;
}
function jr() {
	let e = Pe(0);
	B(k.colon), Mr(), Fe(e);
}
function Mr() {
	if (Pr(), P.inDisallowConditionalTypesContext || ge() || !q(k._extends)) return;
	let e = P.inDisallowConditionalTypesContext;
	P.inDisallowConditionalTypesContext = !0, Pr(), P.inDisallowConditionalTypesContext = e, B(k.question), Mr(), B(k.colon), Mr();
}
function Nr() {
	return I(O._abstract) && Le() === k._new;
}
function Pr() {
	if (Sr()) {
		hr(mr.TSFunctionType);
		return;
	}
	if (J(k._new)) {
		hr(mr.TSConstructorType);
		return;
	} else if (Nr()) {
		hr(mr.TSAbstractConstructorType);
		return;
	}
	xr();
}
function Fr() {
	let e = Pe(1);
	Mr(), B(k.greaterThan), Fe(e), Zi();
}
function Ir() {
	if (q(k.jsxTagStart)) {
		P.tokens[P.tokens.length - 1].type = k.typeParameterStart;
		let e = Pe(1);
		for (; !J(k.greaterThan) && !P.error;) Mr(), q(k.comma);
		Ri(), Fe(e);
	}
}
function Lr() {
	for (; !J(k.braceL) && !P.error;) Rr(), q(k.comma);
}
function Rr() {
	Vn(), J(k.lessThan) && ri();
}
function zr() {
	On(!1), Jn(), q(k._extends) && Lr(), ar();
}
function Br() {
	On(!1), Jn(), B(k.eq), Mr(), ve();
}
function Vr() {
	if (J(k.string) ? da() : Ma(), q(k.eq)) {
		let e = P.tokens.length - 1;
		Wi(), P.tokens[e].rhsEndIndex = P.tokens.length;
	}
}
function Hr() {
	for (On(!1), B(k.braceL); !q(k.braceR) && !P.error;) Vr(), q(k.comma);
}
function Ur() {
	B(k.braceL), js(k.braceR);
}
function Wr() {
	On(!1), q(k.dot) ? Wr() : Ur();
}
function Gr() {
	I(O._global) ? Ma() : J(k.string) ? ca() : V(), J(k.braceL) ? Ur() : ve();
}
function Kr() {
	kn(), B(k.eq), Jr(), ve();
}
function qr() {
	return I(O._require) && Le() === k.parenL;
}
function Jr() {
	qr() ? Yr() : Vn();
}
function Yr() {
	L(O._require), B(k.parenL), J(k.string) || V(), da(), B(k.parenR);
}
function Xr() {
	if (z()) return !1;
	switch (P.type) {
		case k._function: {
			let e = Pe(1);
			K();
			let t = P.start;
			return Is(t, !0), Fe(e), !0;
		}
		case k._class: {
			let e = Pe(1);
			return Rs(!0, !1), Fe(e), !0;
		}
		case k._const: if (J(k._const) && me(O._enum)) {
			let e = Pe(1);
			return B(k._const), L(O._enum), P.tokens[P.tokens.length - 1].type = k._enum, Hr(), Fe(e), !0;
		}
		case k._var:
		case k._let: {
			let e = Pe(1);
			return Ts(P.type !== k._var), Fe(e), !0;
		}
		case k.name: {
			let e = Pe(1), t = P.contextualKeyword, n = !1;
			return t === O._global ? (Gr(), n = !0) : n = $r(t, !0), Fe(e), n;
		}
		default: return !1;
	}
}
function Zr() {
	return $r(P.contextualKeyword, !0);
}
function Qr(e) {
	switch (e) {
		case O._declare: {
			let e = P.tokens.length - 1;
			if (Xr()) return P.tokens[e].type = k._declare, !0;
			break;
		}
		case O._global:
			if (J(k.braceL)) return Ur(), !0;
			break;
		default: return $r(e, !1);
	}
	return !1;
}
function $r(e, t) {
	switch (e) {
		case O._abstract:
			if (ei(t) && J(k._class)) return P.tokens[P.tokens.length - 1].type = k._abstract, Rs(!0, !1), !0;
			break;
		case O._enum:
			if (ei(t) && J(k.name)) return P.tokens[P.tokens.length - 1].type = k._enum, Hr(), !0;
			break;
		case O._interface:
			if (ei(t) && J(k.name)) {
				let e = Pe(t ? 2 : 1);
				return zr(), Fe(e), !0;
			}
			break;
		case O._module:
			if (ei(t)) {
				if (J(k.string)) {
					let e = Pe(t ? 2 : 1);
					return Gr(), Fe(e), !0;
				} else if (J(k.name)) {
					let e = Pe(t ? 2 : 1);
					return Wr(), Fe(e), !0;
				}
			}
			break;
		case O._namespace:
			if (ei(t) && J(k.name)) {
				let e = Pe(t ? 2 : 1);
				return Wr(), Fe(e), !0;
			}
			break;
		case O._type:
			if (ei(t) && J(k.name)) {
				let e = Pe(t ? 2 : 1);
				return Br(), Fe(e), !0;
			}
			break;
		default: break;
	}
	return !1;
}
function ei(e) {
	return e ? (K(), !0) : !z();
}
function ti() {
	let e = P.snapshot();
	return Yn(), Ls(), Dr(), B(k.arrow), P.error ? (P.restoreFromSnapshot(e), !1) : (ka(!0), !0);
}
function ni() {
	P.type === k.bitShiftL && (--P.pos, Je(k.lessThan)), ri();
}
function ri() {
	let e = Pe(0);
	for (B(k.lessThan); !J(k.greaterThan) && !P.error;) Mr(), q(k.comma);
	e ? (B(k.greaterThan), Fe(e)) : (Fe(e), rt(), B(k.greaterThan), P.tokens[P.tokens.length - 1].isType = !0);
}
function ii() {
	if (J(k.name)) switch (P.contextualKeyword) {
		case O._abstract:
		case O._declare:
		case O._enum:
		case O._interface:
		case O._module:
		case O._namespace:
		case O._type: return !0;
		default: break;
	}
	return !1;
}
function ai(e, t) {
	if (J(k.colon) && Er(k.colon), !J(k.braceL) && z()) {
		let t = P.tokens.length - 1;
		for (; t >= 0 && (P.tokens[t].start >= e || P.tokens[t].type === k._default || P.tokens[t].type === k._export);) P.tokens[t].isType = !0, t--;
		return;
	}
	ka(!1, t);
}
function oi(e, t, n) {
	if (!ge() && q(k.bang)) {
		P.tokens[P.tokens.length - 1].type = k.nonNullAssertion;
		return;
	}
	if (J(k.lessThan) || J(k.bitShiftL)) {
		let n = P.snapshot();
		if (!t && ra() && ti()) return;
		if (ni(), !t && q(k.parenL) ? (P.tokens[P.tokens.length - 1].subscriptStartIndex = e, ia()) : J(k.backQuote) ? ya() : (P.type === k.greaterThan || P.type !== k.parenL && P.type & k.IS_EXPRESSION_START && !ge()) && V(), P.error) P.restoreFromSnapshot(n);
		else return;
	} else !t && J(k.questionDot) && Le() === k.lessThan && (K(), P.tokens[e].isOptionalChainStart = !0, P.tokens[P.tokens.length - 1].subscriptStartIndex = e, ri(), B(k.parenL), ia());
	na(e, t, n);
}
function si() {
	if (q(k._import)) return I(O._type) && Le() !== k.eq && L(O._type), Kr(), !0;
	if (q(k.eq)) return Ui(), ve(), !0;
	if (he(O._as)) return L(O._namespace), Ma(), ve(), !0;
	if (I(O._type)) {
		let e = Le();
		(e === k.braceL || e === k.star) && K();
	}
	return !1;
}
function ci() {
	if (Ma(), J(k.comma) || J(k.braceR)) {
		P.tokens[P.tokens.length - 1].identifierRole = G.ImportDeclaration;
		return;
	}
	if (Ma(), J(k.comma) || J(k.braceR)) {
		P.tokens[P.tokens.length - 1].identifierRole = G.ImportDeclaration, P.tokens[P.tokens.length - 2].isType = !0, P.tokens[P.tokens.length - 1].isType = !0;
		return;
	}
	if (Ma(), J(k.comma) || J(k.braceR)) {
		P.tokens[P.tokens.length - 3].identifierRole = G.ImportAccess, P.tokens[P.tokens.length - 1].identifierRole = G.ImportDeclaration;
		return;
	}
	Ma(), P.tokens[P.tokens.length - 3].identifierRole = G.ImportAccess, P.tokens[P.tokens.length - 1].identifierRole = G.ImportDeclaration, P.tokens[P.tokens.length - 4].isType = !0, P.tokens[P.tokens.length - 3].isType = !0, P.tokens[P.tokens.length - 2].isType = !0, P.tokens[P.tokens.length - 1].isType = !0;
}
function li() {
	if (Ma(), J(k.comma) || J(k.braceR)) {
		P.tokens[P.tokens.length - 1].identifierRole = G.ExportAccess;
		return;
	}
	if (Ma(), J(k.comma) || J(k.braceR)) {
		P.tokens[P.tokens.length - 1].identifierRole = G.ExportAccess, P.tokens[P.tokens.length - 2].isType = !0, P.tokens[P.tokens.length - 1].isType = !0;
		return;
	}
	if (Ma(), J(k.comma) || J(k.braceR)) {
		P.tokens[P.tokens.length - 3].identifierRole = G.ExportAccess;
		return;
	}
	Ma(), P.tokens[P.tokens.length - 3].identifierRole = G.ExportAccess, P.tokens[P.tokens.length - 4].isType = !0, P.tokens[P.tokens.length - 3].isType = !0, P.tokens[P.tokens.length - 2].isType = !0, P.tokens[P.tokens.length - 1].isType = !0;
}
function ui() {
	if (I(O._abstract) && Le() === k._class) return P.type = k._abstract, K(), Rs(!0, !0), !0;
	if (I(O._interface)) {
		let e = Pe(2);
		return $r(O._interface, !0), Fe(e), !0;
	}
	return !1;
}
function di() {
	if (P.type === k._const) {
		let e = ze();
		if (e.type === k.name && e.contextualKeyword === O._enum) return B(k._const), L(O._enum), P.tokens[P.tokens.length - 1].type = k._enum, Hr(), !0;
	}
	return !1;
}
function fi(e) {
	let t = P.tokens.length;
	zn([
		O._abstract,
		O._readonly,
		O._declare,
		O._static,
		O._override
	]);
	let n = P.tokens.length;
	if (tr()) {
		let r = e ? t - 1 : t;
		for (let e = r; e < n; e++) P.tokens[e].isType = !0;
		return !0;
	}
	return !1;
}
function pi(e) {
	Qr(e) || ve();
}
function mi() {
	let e = he(O._declare);
	e && (P.tokens[P.tokens.length - 1].type = k._declare);
	let t = !1;
	if (J(k.name)) if (e) {
		let e = Pe(2);
		t = Zr(), Fe(e);
	} else t = Zr();
	if (!t) if (e) {
		let e = Pe(2);
		as(!0), Fe(e);
	} else as(!0);
}
function hi(e) {
	if (e && (J(k.lessThan) || J(k.bitShiftL)) && ni(), he(O._implements)) {
		P.tokens[P.tokens.length - 1].type = k._implements;
		let e = Pe(1);
		Lr(), Fe(e);
	}
}
function gi() {
	Jn();
}
function _i() {
	Jn();
}
function vi() {
	let e = Pe(0);
	ge() || q(k.bang), Or(), Fe(e);
}
function yi() {
	J(k.colon) && jr();
}
function bi(e, t) {
	return se ? xi(e, t) : Si(e, t);
}
function xi(e, t) {
	if (!J(k.lessThan)) return Gi(e, t);
	let n = P.snapshot(), r = Gi(e, t);
	if (P.error) P.restoreFromSnapshot(n);
	else return r;
	return P.type = k.typeParameterStart, Yn(), r = Gi(e, t), r || V(), r;
}
function Si(e, t) {
	if (!J(k.lessThan)) return Gi(e, t);
	let n = P.snapshot();
	Yn();
	let r = Gi(e, t);
	if (r || V(), P.error) P.restoreFromSnapshot(n);
	else return r;
	return Gi(e, t);
}
function Ci() {
	if (J(k.colon)) {
		let e = P.snapshot();
		Er(k.colon), R() && V(), J(k.arrow) || V(), P.error && P.restoreFromSnapshot(e);
	}
	return q(k.arrow);
}
function wi() {
	let e = Pe(0);
	q(k.question), Or(), Fe(e);
}
function Ti() {
	(J(k.lessThan) || J(k.bitShiftL)) && ni(), ds();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/jsx/index.js
function Ei() {
	let e = !1, t = !1;
	for (;;) {
		if (P.pos >= F.length) {
			V("Unterminated JSX contents");
			return;
		}
		let n = F.charCodeAt(P.pos);
		if (n === j.lessThan || n === j.leftCurlyBrace) {
			if (P.pos === P.start) {
				if (n === j.lessThan) {
					P.pos++, Je(k.jsxTagStart);
					return;
				}
				ot(n);
				return;
			}
			Je(e && !t ? k.jsxEmptyText : k.jsxText);
			return;
		}
		n === j.lineFeed ? e = !0 : n !== j.space && n !== j.carriageReturn && n !== j.tab && (t = !0), P.pos++;
	}
}
function Di(e) {
	for (P.pos++;;) {
		if (P.pos >= F.length) {
			V("Unterminated string constant");
			return;
		}
		if (F.charCodeAt(P.pos) === e) {
			P.pos++;
			break;
		}
		P.pos++;
	}
	Je(k.string);
}
function Oi() {
	let e;
	do {
		if (P.pos > F.length) {
			V("Unexpectedly reached the end of input.");
			return;
		}
		e = F.charCodeAt(++P.pos);
	} while (xe[e] || e === j.dash);
	Je(k.jsxName);
}
function ki() {
	Ri();
}
function Ai(e) {
	if (ki(), !q(k.colon)) {
		P.tokens[P.tokens.length - 1].identifierRole = e;
		return;
	}
	ki();
}
function ji() {
	let e = P.tokens.length;
	Ai(G.Access);
	let t = !1;
	for (; J(k.dot);) t = !0, Ri(), ki();
	if (!t) {
		let t = P.tokens[e], n = F.charCodeAt(t.start);
		n >= j.lowercaseA && n <= j.lowercaseZ && (t.identifierRole = null);
	}
}
function Mi() {
	switch (P.type) {
		case k.braceL:
			K(), Ui(), Ri();
			return;
		case k.jsxTagStart:
			Li(), Ri();
			return;
		case k.string:
			Ri();
			return;
		default: V("JSX value should be either an expression or a quoted JSX text");
	}
}
function Ni() {
	B(k.ellipsis), Ui();
}
function Pi(e) {
	if (J(k.jsxTagEnd)) return !1;
	ji(), M && Ir();
	let t = !1;
	for (; !J(k.slash) && !J(k.jsxTagEnd) && !P.error;) {
		if (q(k.braceL)) {
			t = !0, B(k.ellipsis), Wi(), Ri();
			continue;
		}
		t && P.end - P.start === 3 && F.charCodeAt(P.start) === j.lowercaseK && F.charCodeAt(P.start + 1) === j.lowercaseE && F.charCodeAt(P.start + 2) === j.lowercaseY && (P.tokens[e].jsxRole = we.KeyAfterPropSpread), Ai(G.ObjectKey), J(k.eq) && (Ri(), Mi());
	}
	let n = J(k.slash);
	return n && Ri(), n;
}
function Fi() {
	J(k.jsxTagEnd) || ji();
}
function Ii() {
	let e = P.tokens.length - 1;
	P.tokens[e].jsxRole = we.NoChildren;
	let t = 0;
	if (!Pi(e)) for (zi();;) switch (P.type) {
		case k.jsxTagStart:
			if (Ri(), J(k.slash)) {
				Ri(), Fi(), P.tokens[e].jsxRole !== we.KeyAfterPropSpread && (t === 1 ? P.tokens[e].jsxRole = we.OneChild : t > 1 && (P.tokens[e].jsxRole = we.StaticChildren));
				return;
			}
			t++, Ii(), zi();
			break;
		case k.jsxText:
			t++, zi();
			break;
		case k.jsxEmptyText:
			zi();
			break;
		case k.braceL:
			K(), J(k.ellipsis) ? (Ni(), zi(), t += 2) : (J(k.braceR) || (t++, Ui()), zi());
			break;
		// istanbul ignore next - should never happen
		default:
			V();
			return;
	}
}
function Li() {
	Ri(), Ii();
}
function Ri() {
	P.tokens.push(new je()), qe(), P.start = P.pos;
	let e = F.charCodeAt(P.pos);
	if (Se[e]) Oi();
	else if (e === j.quotationMark || e === j.apostrophe) Di(e);
	else switch (++P.pos, e) {
		case j.greaterThan:
			Je(k.jsxTagEnd);
			break;
		case j.lessThan:
			Je(k.jsxTagStart);
			break;
		case j.slash:
			Je(k.slash);
			break;
		case j.equalsTo:
			Je(k.eq);
			break;
		case j.leftCurlyBrace:
			Je(k.braceL);
			break;
		case j.dot:
			Je(k.dot);
			break;
		case j.colon:
			Je(k.colon);
			break;
		default: V();
	}
}
function zi() {
	P.tokens.push(new je()), P.start = P.pos, Ei();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/types.js
function Bi(e) {
	if (J(k.question)) {
		let e = Le();
		if (e === k.colon || e === k.comma || e === k.parenR) return;
	}
	Ji(e);
}
function Vi() {
	Ie(k.question), J(k.colon) && (M ? jr() : N && Oo());
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/expression.js
var Hi = class {
	constructor(e) {
		this.stop = e;
	}
};
function Ui(e = !1) {
	if (Wi(e), J(k.comma)) for (; q(k.comma);) Wi(e);
}
function Wi(e = !1, t = !1) {
	return M ? bi(e, t) : N ? Xo(e, t) : Gi(e, t);
}
function Gi(e, t) {
	if (J(k._yield)) return Pa(), !1;
	(J(k.parenL) || J(k.name) || J(k._yield)) && (P.potentialArrowAt = P.start);
	let n = Ki(e);
	return t && ga(), P.type & k.IS_ASSIGN ? (K(), Wi(e), !1) : n;
}
function Ki(e) {
	return Yi(e) ? !0 : (qi(e), !1);
}
function qi(e) {
	M || N ? Bi(e) : Ji(e);
}
function Ji(e) {
	q(k.question) && (Wi(), B(k.colon), Wi(e));
}
function Yi(e) {
	let t = P.tokens.length;
	return Zi() ? !0 : (Xi(t, -1, e), !1);
}
function Xi(e, t, n) {
	if (M && (k._in & k.PRECEDENCE_MASK) > t && !ge() && (he(O._as) || he(O._satisfies))) {
		let r = Pe(1);
		Mr(), Fe(r), rt(), Xi(e, t, n);
		return;
	}
	let r = P.type & k.PRECEDENCE_MASK;
	if (r > 0 && (!n || !J(k._in)) && r > t) {
		let i = P.type;
		K(), i === k.nullishCoalescing && (P.tokens[P.tokens.length - 1].nullishStartIndex = e);
		let a = P.tokens.length;
		Zi(), Xi(a, i & k.IS_RIGHT_ASSOCIATIVE ? r - 1 : r, n), i === k.nullishCoalescing && (P.tokens[e].numNullishCoalesceStarts++, P.tokens[P.tokens.length - 1].numNullishCoalesceEnds++), Xi(e, t, n);
	}
}
function Zi() {
	if (M && !se && q(k.lessThan)) return Fr(), !1;
	if (I(O._module) && He() === j.leftCurlyBrace && !_e()) return Fa(), !1;
	if (P.type & k.IS_PREFIX) return K(), Zi(), !1;
	if (Qi()) return !0;
	for (; P.type & k.IS_POSTFIX && !R();) P.type === k.preIncDec && (P.type = k.postIncDec), K();
	return !1;
}
function Qi() {
	let e = P.tokens.length;
	return ca() ? !0 : ($i(e), P.tokens.length > e && P.tokens[e].isOptionalChainStart && (P.tokens[P.tokens.length - 1].isOptionalChainEnd = !0), !1);
}
function $i(e, t = !1) {
	N ? Qo(e, t) : ea(e, t);
}
function ea(e, t = !1) {
	let n = new Hi(!1);
	do
		ta(e, t, n);
	while (!n.stop && !P.error);
}
function ta(e, t, n) {
	M ? oi(e, t, n) : N ? Mo(e, t, n) : na(e, t, n);
}
function na(e, t, n) {
	if (!t && q(k.doubleColon)) sa(), n.stop = !0, $i(e, t);
	else if (J(k.questionDot)) {
		if (P.tokens[e].isOptionalChainStart = !0, t && Le() === k.parenL) {
			n.stop = !0;
			return;
		}
		K(), P.tokens[P.tokens.length - 1].subscriptStartIndex = e, q(k.bracketL) ? (Ui(), B(k.bracketR)) : q(k.parenL) ? ia() : la();
	} else if (q(k.dot)) P.tokens[P.tokens.length - 1].subscriptStartIndex = e, la();
	else if (q(k.bracketL)) P.tokens[P.tokens.length - 1].subscriptStartIndex = e, Ui(), B(k.bracketR);
	else if (!t && J(k.parenL)) if (ra()) {
		let t = P.snapshot(), r = P.tokens.length;
		K(), P.tokens[P.tokens.length - 1].subscriptStartIndex = e;
		let i = le();
		P.tokens[P.tokens.length - 1].contextId = i, ia(), P.tokens[P.tokens.length - 1].contextId = i, aa() && (P.restoreFromSnapshot(t), n.stop = !0, P.scopeDepth++, Ls(), oa(r));
	} else {
		K(), P.tokens[P.tokens.length - 1].subscriptStartIndex = e;
		let t = le();
		P.tokens[P.tokens.length - 1].contextId = t, ia(), P.tokens[P.tokens.length - 1].contextId = t;
	}
	else J(k.backQuote) ? ya() : n.stop = !0;
}
function ra() {
	return P.tokens[P.tokens.length - 1].contextualKeyword === O._async && !R();
}
function ia() {
	let e = !0;
	for (; !q(k.parenR) && !P.error;) {
		if (e) e = !1;
		else if (B(k.comma), q(k.parenR)) break;
		ja(!1);
	}
}
function aa() {
	return J(k.colon) || J(k.arrow);
}
function oa(e) {
	M ? yi() : N && Yo(), B(k.arrow), Da(e);
}
function sa() {
	let e = P.tokens.length;
	ca(), $i(e, !0);
}
function ca() {
	if (q(k.modulo)) return Ma(), !1;
	if (J(k.jsxText) || J(k.jsxEmptyText)) return da(), !1;
	if (J(k.lessThan) && se) return P.type = k.jsxTagStart, Li(), K(), !1;
	let e = P.potentialArrowAt === P.start;
	switch (P.type) {
		case k.slash:
		case k.assign: Ne();
		case k._super:
		case k._this:
		case k.regexp:
		case k.num:
		case k.bigint:
		case k.decimal:
		case k.string:
		case k._null:
		case k._true:
		case k._false: return K(), !1;
		case k._import: return K(), J(k.dot) && (P.tokens[P.tokens.length - 1].type = k.name, K(), Ma()), !1;
		case k.name: {
			let t = P.tokens.length, n = P.start, r = P.contextualKeyword;
			return Ma(), r === O._await ? (Na(), !1) : r === O._async && J(k._function) && !R() ? (K(), Is(n, !1), !1) : e && r === O._async && !R() && J(k.name) ? (P.scopeDepth++, On(!1), B(k.arrow), Da(t), !0) : J(k._do) && !R() ? (K(), As(), !1) : e && !R() && J(k.arrow) ? (P.scopeDepth++, An(!1), B(k.arrow), Da(t), !0) : (P.tokens[P.tokens.length - 1].identifierRole = G.Access, !1);
		}
		case k._do: return K(), As(), !1;
		case k.parenL: return pa(e);
		case k.bracketL: return K(), Aa(k.bracketR, !0), !1;
		case k.braceL: return ba(!1, !1), !1;
		case k._function: return ua(), !1;
		case k.at: cs();
		case k._class: return Rs(!1), !1;
		case k._new: return _a(), !1;
		case k.backQuote: return ya(), !1;
		case k.doubleColon: return K(), sa(), !1;
		case k.hash: {
			let e = He();
			return Se[e] || e === j.backslash ? la() : K(), !1;
		}
		default: return V(), !1;
	}
}
function la() {
	q(k.hash), Ma();
}
function ua() {
	let e = P.start;
	Ma(), q(k.dot) && Ma(), Is(e, !1);
}
function da() {
	K();
}
function fa() {
	B(k.parenL), Ui(), B(k.parenR);
}
function pa(e) {
	let t = P.snapshot(), n = P.tokens.length;
	B(k.parenL);
	let r = !0;
	for (; !J(k.parenR) && !P.error;) {
		if (r) r = !1;
		else if (B(k.comma), J(k.parenR)) break;
		if (J(k.ellipsis)) {
			Dn(!1), ga();
			break;
		} else Wi(!1, !0);
	}
	return B(k.parenR), e && ma() && ha() ? (P.restoreFromSnapshot(t), P.scopeDepth++, Ls(), ha(), Da(n), P.error ? (P.restoreFromSnapshot(t), pa(!1), !1) : !0) : !1;
}
function ma() {
	return J(k.colon) || !R();
}
function ha() {
	return M ? Ci() : N ? Zo() : q(k.arrow);
}
function ga() {
	(M || N) && Vi();
}
function _a() {
	if (B(k._new), q(k.dot)) {
		Ma();
		return;
	}
	va(), N && No(), q(k.parenL) && Aa(k.parenR);
}
function va() {
	sa(), q(k.questionDot);
}
function ya() {
	for (Me(), Me(); !J(k.backQuote) && !P.error;) B(k.dollarBraceL), Ui(), Me(), Me();
	K();
}
function ba(e, t) {
	let n = le(), r = !0;
	for (K(), P.tokens[P.tokens.length - 1].contextId = n; !q(k.braceR) && !P.error;) {
		if (r) r = !1;
		else if (B(k.comma), q(k.braceR)) break;
		let i = !1;
		if (J(k.ellipsis)) {
			let n = P.tokens.length;
			if (En(), e && (P.tokens.length === n + 2 && An(t), q(k.braceR))) break;
			continue;
		}
		e || (i = q(k.star)), !e && I(O._async) ? (i && V(), Ma(), J(k.colon) || J(k.parenL) || J(k.braceR) || J(k.eq) || J(k.comma) || (J(k.star) && (K(), i = !0), Ta(n))) : Ta(n), wa(e, t, n);
	}
	P.tokens[P.tokens.length - 1].contextId = n;
}
function xa(e) {
	return !e && (J(k.string) || J(k.num) || J(k.bracketL) || J(k.name) || !!(P.type & k.IS_KEYWORD));
}
function Sa(e, t) {
	let n = P.start;
	return J(k.parenL) ? (e && V(), Ea(n, !1), !0) : xa(e) ? (Ta(t), Ea(n, !1), !0) : !1;
}
function Ca(e, t) {
	if (q(k.colon)) {
		e ? Fn(t) : Wi(!1);
		return;
	}
	let n;
	n = e ? P.scopeDepth === 0 ? G.ObjectShorthandTopLevelDeclaration : t ? G.ObjectShorthandBlockScopedDeclaration : G.ObjectShorthandFunctionScopedDeclaration : G.ObjectShorthand, P.tokens[P.tokens.length - 1].identifierRole = n, Fn(t, !0);
}
function wa(e, t, n) {
	M ? gi() : N && Uo(), Sa(e, n) || Ca(e, t);
}
function Ta(e) {
	N && Ao(), q(k.bracketL) ? (P.tokens[P.tokens.length - 1].contextId = e, Wi(), B(k.bracketR), P.tokens[P.tokens.length - 1].contextId = e) : (J(k.num) || J(k.string) || J(k.bigint) || J(k.decimal) ? ca() : la(), P.tokens[P.tokens.length - 1].identifierRole = G.ObjectKey, P.tokens[P.tokens.length - 1].contextId = e);
}
function Ea(e, t) {
	let n = le();
	P.scopeDepth++;
	let r = P.tokens.length;
	Ls(t, n), Oa(e, n);
	let i = P.tokens.length;
	P.scopes.push(new ie(r, i, !0)), P.scopeDepth--;
}
function Da(e) {
	ka(!0);
	let t = P.tokens.length;
	P.scopes.push(new ie(e, t, !0)), P.scopeDepth--;
}
function Oa(e, t = 0) {
	M ? ai(e, t) : N ? jo(t) : ka(!1, t);
}
function ka(e, t = 0) {
	e && !J(k.braceL) ? Wi() : As(!0, t);
}
function Aa(e, t = !1) {
	let n = !0;
	for (; !q(e) && !P.error;) {
		if (n) n = !1;
		else if (B(k.comma), q(e)) break;
		ja(t);
	}
}
function ja(e) {
	e && J(k.comma) || (J(k.ellipsis) ? (En(), ga()) : J(k.question) ? K() : Wi(!1, !0));
}
function Ma() {
	K(), P.tokens[P.tokens.length - 1].type = k.name;
}
function Na() {
	Zi();
}
function Pa() {
	K(), !J(k.semi) && !R() && (q(k.star), Wi());
}
function Fa() {
	L(O._module), B(k.braceL), js(k.braceR);
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/plugins/flow.js
function Ia(e) {
	return (e.type === k.name || !!(e.type & k.IS_KEYWORD)) && e.contextualKeyword !== O._from;
}
function La(e) {
	let t = Pe(0);
	B(e || k.colon), Do(), Fe(t);
}
function Ra() {
	B(k.modulo), L(O._checks), q(k.parenL) && (Ui(), B(k.parenR));
}
function za() {
	let e = Pe(0);
	B(k.colon), J(k.modulo) ? Ra() : (Do(), J(k.modulo) && Ra()), Fe(e);
}
function Ba() {
	K(), Xa(!0);
}
function Va() {
	K(), Ma(), J(k.lessThan) && ro(), B(k.parenL), bo(), B(k.parenR), za(), ve();
}
function Ha() {
	J(k._class) ? Ba() : J(k._function) ? Va() : J(k._var) ? Ua() : he(O._module) ? q(k.dot) ? Ka() : Wa() : I(O._type) ? qa() : I(O._opaque) ? Ja() : I(O._interface) ? Ya() : J(k._export) ? Ga() : V();
}
function Ua() {
	K(), ko(), ve();
}
function Wa() {
	for (J(k.string) ? ca() : Ma(), B(k.braceL); !J(k.braceR) && !P.error;) J(k._import) ? (K(), dc()) : V();
	B(k.braceR);
}
function Ga() {
	B(k._export), q(k._default) ? J(k._function) || J(k._class) ? Ha() : (Do(), ve()) : J(k._var) || J(k._function) || J(k._class) || I(O._opaque) ? Ha() : J(k.star) || J(k.braceL) || I(O._interface) || I(O._type) || I(O._opaque) ? Xs() : V();
}
function Ka() {
	L(O._exports), Oo(), ve();
}
function qa() {
	K(), eo();
}
function Ja() {
	K(), to(!0);
}
function Ya() {
	K(), Xa();
}
function Xa(e = !1) {
	if ($a(), J(k.lessThan) && ro(), q(k._extends)) do
		Za();
	while (!e && q(k.comma));
	if (I(O._mixins)) {
		K();
		do
			Za();
		while (q(k.comma));
	}
	if (I(O._implements)) {
		K();
		do
			Za();
		while (q(k.comma));
	}
	fo(e, !1, e);
}
function Za() {
	ho(!1), J(k.lessThan) && io();
}
function Qa() {
	Xa();
}
function $a() {
	Ma();
}
function eo() {
	$a(), J(k.lessThan) && ro(), La(k.eq), ve();
}
function to(e) {
	L(O._type), $a(), J(k.lessThan) && ro(), J(k.colon) && La(k.colon), e || La(k.eq), ve();
}
function no() {
	Ao(), ko(), q(k.eq) && Do();
}
function ro() {
	let e = Pe(0);
	// istanbul ignore else: this condition is already checked at all call sites
	J(k.lessThan) || J(k.typeParameterStart) ? K() : V();
	do
		no(), J(k.greaterThan) || B(k.comma);
	while (!J(k.greaterThan) && !P.error);
	B(k.greaterThan), Fe(e);
}
function io() {
	let e = Pe(0);
	for (B(k.lessThan); !J(k.greaterThan) && !P.error;) Do(), J(k.greaterThan) || B(k.comma);
	B(k.greaterThan), Fe(e);
}
function ao() {
	if (L(O._interface), q(k._extends)) do
		Za();
	while (q(k.comma));
	fo(!1, !1, !1);
}
function oo() {
	J(k.num) || J(k.string) ? ca() : Ma();
}
function so() {
	Le() === k.colon ? (oo(), La()) : Do(), B(k.bracketR), La();
}
function co() {
	oo(), B(k.bracketR), B(k.bracketR), J(k.lessThan) || J(k.parenL) ? lo() : (q(k.question), La());
}
function lo() {
	for (J(k.lessThan) && ro(), B(k.parenL); !J(k.parenR) && !J(k.ellipsis) && !P.error;) yo(), J(k.parenR) || B(k.comma);
	q(k.ellipsis) && yo(), B(k.parenR), La();
}
function uo() {
	lo();
}
function fo(e, t, n) {
	let r;
	for (t && J(k.braceBarL) ? (B(k.braceBarL), r = k.braceBarR) : (B(k.braceL), r = k.braceR); !J(r) && !P.error;) {
		if (n && I(O._proto)) {
			let t = Le();
			t !== k.colon && t !== k.question && (K(), e = !1);
		}
		if (e && I(O._static)) {
			let e = Le();
			e !== k.colon && e !== k.question && K();
		}
		if (Ao(), q(k.bracketL)) q(k.bracketL) ? co() : so();
		else if (J(k.parenL) || J(k.lessThan)) uo();
		else {
			if (I(O._get) || I(O._set)) {
				let e = Le();
				(e === k.name || e === k.string || e === k.num) && K();
			}
			po();
		}
		mo();
	}
	B(r);
}
function po() {
	if (J(k.ellipsis)) {
		if (B(k.ellipsis), q(k.comma) || q(k.semi), J(k.braceR)) return;
		Do();
	} else oo(), J(k.lessThan) || J(k.parenL) ? lo() : (q(k.question), La());
}
function mo() {
	!q(k.semi) && !q(k.comma) && !J(k.braceR) && !J(k.braceBarR) && V();
}
function ho(e) {
	for (e || Ma(); q(k.dot);) Ma();
}
function go() {
	ho(!0), J(k.lessThan) && io();
}
function _o() {
	B(k._typeof), xo();
}
function vo() {
	for (B(k.bracketL); P.pos < F.length && !J(k.bracketR) && (Do(), !J(k.bracketR));) B(k.comma);
	B(k.bracketR);
}
function yo() {
	let e = Le();
	e === k.colon || e === k.question ? (Ma(), q(k.question), La()) : Do();
}
function bo() {
	for (; !J(k.parenR) && !J(k.ellipsis) && !P.error;) yo(), J(k.parenR) || B(k.comma);
	q(k.ellipsis) && yo();
}
function xo() {
	let e = !1, t = P.noAnonFunctionType;
	switch (P.type) {
		case k.name:
			if (I(O._interface)) {
				ao();
				return;
			}
			Ma(), go();
			return;
		case k.braceL:
			fo(!1, !1, !1);
			return;
		case k.braceBarL:
			fo(!1, !0, !1);
			return;
		case k.bracketL:
			vo();
			return;
		case k.lessThan:
			ro(), B(k.parenL), bo(), B(k.parenR), B(k.arrow), Do();
			return;
		case k.parenL:
			if (K(), !J(k.parenR) && !J(k.ellipsis)) if (J(k.name)) {
				let t = Le();
				e = t !== k.question && t !== k.colon;
			} else e = !0;
			if (e) if (P.noAnonFunctionType = !1, Do(), P.noAnonFunctionType = t, P.noAnonFunctionType || !(J(k.comma) || J(k.parenR) && Le() === k.arrow)) {
				B(k.parenR);
				return;
			} else q(k.comma);
			bo(), B(k.parenR), B(k.arrow), Do();
			return;
		case k.minus:
			K(), da();
			return;
		case k.string:
		case k.num:
		case k._true:
		case k._false:
		case k._null:
		case k._this:
		case k._void:
		case k.star:
			K();
			return;
		default: if (P.type === k._typeof) {
			_o();
			return;
		} else if (P.type & k.IS_KEYWORD) {
			K(), P.tokens[P.tokens.length - 1].type = k.name;
			return;
		}
	}
	V();
}
function So() {
	for (xo(); !R() && (J(k.bracketL) || J(k.questionDot));) q(k.questionDot), B(k.bracketL), q(k.bracketR) || (Do(), B(k.bracketR));
}
function Co() {
	q(k.question) ? Co() : So();
}
function wo() {
	Co(), !P.noAnonFunctionType && q(k.arrow) && Do();
}
function To() {
	for (q(k.bitwiseAND), wo(); q(k.bitwiseAND);) wo();
}
function Eo() {
	for (q(k.bitwiseOR), To(); q(k.bitwiseOR);) To();
}
function Do() {
	Eo();
}
function Oo() {
	La();
}
function ko() {
	Ma(), J(k.colon) && Oo();
}
function Ao() {
	(J(k.plus) || J(k.minus)) && (K(), P.tokens[P.tokens.length - 1].isType = !0);
}
function jo(e) {
	J(k.colon) && za(), ka(!1, e);
}
function Mo(e, t, n) {
	if (J(k.questionDot) && Le() === k.lessThan) {
		if (t) {
			n.stop = !0;
			return;
		}
		K(), io(), B(k.parenL), ia();
		return;
	} else if (!t && J(k.lessThan)) {
		let e = P.snapshot();
		if (io(), B(k.parenL), ia(), P.error) P.restoreFromSnapshot(e);
		else return;
	}
	na(e, t, n);
}
function No() {
	if (J(k.lessThan)) {
		let e = P.snapshot();
		io(), P.error && P.restoreFromSnapshot(e);
	}
}
function Po() {
	if (J(k.name) && P.contextualKeyword === O._interface) {
		let e = Pe(0);
		return K(), Qa(), Fe(e), !0;
	} else if (I(O._enum)) return es(), !0;
	return !1;
}
function Fo() {
	return I(O._enum) ? (es(), !0) : !1;
}
function Io(e) {
	if (e === O._declare) {
		if (J(k._class) || J(k.name) || J(k._function) || J(k._var) || J(k._export)) {
			let e = Pe(1);
			Ha(), Fe(e);
		}
	} else if (J(k.name)) {
		if (e === O._interface) {
			let e = Pe(1);
			Qa(), Fe(e);
		} else if (e === O._type) {
			let e = Pe(1);
			eo(), Fe(e);
		} else if (e === O._opaque) {
			let e = Pe(1);
			to(!1), Fe(e);
		}
	}
	ve();
}
function Lo() {
	return I(O._type) || I(O._interface) || I(O._opaque) || I(O._enum);
}
function Ro() {
	return J(k.name) && (P.contextualKeyword === O._type || P.contextualKeyword === O._interface || P.contextualKeyword === O._opaque || P.contextualKeyword === O._enum);
}
function zo() {
	if (I(O._type)) {
		let e = Pe(1);
		K(), J(k.braceL) ? (sc(), tc()) : eo(), Fe(e);
	} else if (I(O._opaque)) {
		let e = Pe(1);
		K(), to(!1), Fe(e);
	} else if (I(O._interface)) {
		let e = Pe(1);
		K(), Qa(), Fe(e);
	} else as(!0);
}
function Bo() {
	return J(k.star) || I(O._type) && Le() === k.star;
}
function Vo() {
	if (he(O._type)) {
		let e = Pe(2);
		ic(), Fe(e);
	} else ic();
}
function Ho(e) {
	if (e && J(k.lessThan) && io(), I(O._implements)) {
		let e = Pe(0);
		K(), P.tokens[P.tokens.length - 1].type = k._implements;
		do
			$a(), J(k.lessThan) && io();
		while (q(k.comma));
		Fe(e);
	}
}
function Uo() {
	J(k.lessThan) && (ro(), J(k.parenL) || V());
}
function Wo() {
	let e = Pe(0);
	q(k.question), J(k.colon) && Oo(), Fe(e);
}
function Go() {
	if (J(k._typeof) || I(O._type)) {
		let e = ze();
		(Ia(e) || e.type === k.braceL || e.type === k.star) && K();
	}
}
function Ko() {
	let e = P.contextualKeyword === O._type || P.type === k._typeof;
	e ? K() : Ma(), I(O._as) && !me(O._as) ? (Ma(), e && !J(k.name) && !(P.type & k.IS_KEYWORD) || Ma()) : (e && (J(k.name) || P.type & k.IS_KEYWORD) && Ma(), he(O._as) && Ma());
}
function qo() {
	if (J(k.lessThan)) {
		let e = Pe(0);
		ro(), Fe(e);
	}
}
function Jo() {
	J(k.colon) && Oo();
}
function Yo() {
	if (J(k.colon)) {
		let e = P.noAnonFunctionType;
		P.noAnonFunctionType = !0, Oo(), P.noAnonFunctionType = e;
	}
}
function Xo(e, t) {
	if (J(k.lessThan)) {
		let n = P.snapshot(), r = Gi(e, t);
		if (P.error) P.restoreFromSnapshot(n), P.type = k.typeParameterStart;
		else return r;
		let i = Pe(0);
		if (ro(), Fe(i), r = Gi(e, t), r) return !0;
		V();
	}
	return Gi(e, t);
}
function Zo() {
	if (J(k.colon)) {
		let e = Pe(0), t = P.snapshot(), n = P.noAnonFunctionType;
		P.noAnonFunctionType = !0, za(), P.noAnonFunctionType = n, R() && V(), J(k.arrow) || V(), P.error && P.restoreFromSnapshot(t), Fe(e);
	}
	return q(k.arrow);
}
function Qo(e, t = !1) {
	if (P.tokens[P.tokens.length - 1].contextualKeyword === O._async && J(k.lessThan)) {
		let e = P.snapshot();
		if ($o() && !P.error) return;
		P.restoreFromSnapshot(e);
	}
	ea(e, t);
}
function $o() {
	P.scopeDepth++;
	let e = P.tokens.length;
	return Ls(), ha() ? (Da(e), !0) : !1;
}
function es() {
	L(O._enum), P.tokens[P.tokens.length - 1].type = k._enum, Ma(), ts();
}
function ts() {
	he(O._of) && K(), B(k.braceL), ns(), B(k.braceR);
}
function ns() {
	for (; !J(k.braceR) && !P.error && !q(k.ellipsis);) rs(), J(k.braceR) || B(k.comma);
}
function rs() {
	Ma(), q(k.eq) && K();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/statement.js
function is() {
	if (js(k.eof), P.scopes.push(new ie(0, P.tokens.length, !0)), P.scopeDepth !== 0) throw Error(`Invalid scope depth at end of file: ${P.scopeDepth}`);
	return new vc(P.tokens, P.scopes);
}
function as(e) {
	N && Po() || (J(k.at) && cs(), os(e));
}
function os(e) {
	if (M && di()) return;
	let t = P.type;
	switch (t) {
		case k._break:
		case k._continue:
			fs();
			return;
		case k._debugger:
			ps();
			return;
		case k._do:
			ms();
			return;
		case k._for:
			hs();
			return;
		case k._function:
			if (Le() === k.dot) break;
			e || V(), vs();
			return;
		case k._class:
			e || V(), Rs(!0);
			return;
		case k._if:
			ys();
			return;
		case k._return:
			bs();
			return;
		case k._switch:
			xs();
			return;
		case k._throw:
			Ss();
			return;
		case k._try:
			ws();
			return;
		case k._let:
		case k._const: e || V();
		case k._var:
			Ts(t !== k._var);
			return;
		case k._while:
			Es();
			return;
		case k.braceL:
			As();
			return;
		case k.semi:
			Ds();
			return;
		case k._export:
		case k._import: {
			let e = Le();
			if (e === k.parenL || e === k.dot) break;
			K(), t === k._import ? dc() : Xs();
			return;
		}
		case k.name: if (P.contextualKeyword === O._async) {
			let e = P.start, t = P.snapshot();
			if (K(), J(k._function) && !R()) {
				B(k._function), Is(e, !0);
				return;
			} else P.restoreFromSnapshot(t);
		} else if (P.contextualKeyword === O._using && !_e() && Le() === k.name) {
			Ts(!0);
			return;
		} else if (ss()) {
			L(O._await), Ts(!0);
			return;
		}
		default: break;
	}
	let n = P.tokens.length;
	Ui();
	let r = null;
	if (P.tokens.length === n + 1) {
		let e = P.tokens[P.tokens.length - 1];
		e.type === k.name && (r = e.contextualKeyword);
	}
	if (r == null) {
		ve();
		return;
	}
	q(k.colon) ? Os() : ks(r);
}
function ss() {
	if (!I(O._await)) return !1;
	let e = P.snapshot();
	return K(), !I(O._using) || ge() || (K(), !J(k.name) || ge()) ? (P.restoreFromSnapshot(e), !1) : (P.restoreFromSnapshot(e), !0);
}
function cs() {
	for (; J(k.at);) ls();
}
function ls() {
	if (K(), q(k.parenL)) Ui(), B(k.parenR);
	else {
		for (Ma(); q(k.dot);) Ma();
		us();
	}
}
function us() {
	M ? Ti() : ds();
}
function ds() {
	q(k.parenL) && ia();
}
function fs() {
	K(), z() || (Ma(), ve());
}
function ps() {
	K(), ve();
}
function ms() {
	K(), as(!1), B(k._while), fa(), q(k.semi);
}
function hs() {
	P.scopeDepth++;
	let e = P.tokens.length;
	_s();
	let t = P.tokens.length;
	P.scopes.push(new ie(e, t, !1)), P.scopeDepth--;
}
function gs() {
	return !(!I(O._using) || me(O._of));
}
function _s() {
	K();
	let e = !1;
	if (I(O._await) && (e = !0, K()), B(k.parenL), J(k.semi)) {
		e && V(), Ms();
		return;
	}
	let t = ss();
	if (t || J(k._var) || J(k._let) || J(k._const) || gs()) {
		if (t && L(O._await), K(), Ps(!0, P.type !== k._var), J(k._in) || I(O._of)) {
			Ns(e);
			return;
		}
		Ms();
		return;
	}
	if (Ui(!0), J(k._in) || I(O._of)) {
		Ns(e);
		return;
	}
	e && V(), Ms();
}
function vs() {
	let e = P.start;
	K(), Is(e, !0);
}
function ys() {
	K(), fa(), as(!1), q(k._else) && as(!1);
}
function bs() {
	K(), z() || (Ui(), ve());
}
function xs() {
	K(), fa(), P.scopeDepth++;
	let e = P.tokens.length;
	for (B(k.braceL); !J(k.braceR) && !P.error;) if (J(k._case) || J(k._default)) {
		let e = J(k._case);
		K(), e && Ui(), B(k.colon);
	} else as(!0);
	K();
	let t = P.tokens.length;
	P.scopes.push(new ie(e, t, !1)), P.scopeDepth--;
}
function Ss() {
	K(), Ui(), ve();
}
function Cs() {
	jn(!0), M && Or();
}
function ws() {
	if (K(), As(), J(k._catch)) {
		K();
		let e = null;
		if (J(k.parenL) && (P.scopeDepth++, e = P.tokens.length, B(k.parenL), Cs(), B(k.parenR)), As(), e != null) {
			let t = P.tokens.length;
			P.scopes.push(new ie(e, t, !1)), P.scopeDepth--;
		}
	}
	q(k._finally) && As();
}
function Ts(e) {
	K(), Ps(!1, e), ve();
}
function Es() {
	K(), fa(), as(!1);
}
function Ds() {
	K();
}
function Os() {
	as(!0);
}
function ks(e) {
	M ? pi(e) : N ? Io(e) : ve();
}
function As(e = !1, t = 0) {
	let n = P.tokens.length;
	P.scopeDepth++, B(k.braceL), t && (P.tokens[P.tokens.length - 1].contextId = t), js(k.braceR), t && (P.tokens[P.tokens.length - 1].contextId = t);
	let r = P.tokens.length;
	P.scopes.push(new ie(n, r, e)), P.scopeDepth--;
}
function js(e) {
	for (; !q(e) && !P.error;) as(!0);
}
function Ms() {
	B(k.semi), J(k.semi) || Ui(), B(k.semi), J(k.parenR) || Ui(), B(k.parenR), as(!1);
}
function Ns(e) {
	e ? he(O._of) : K(), Ui(), B(k.parenR), as(!1);
}
function Ps(e, t) {
	for (;;) {
		if (Fs(t), q(k.eq)) {
			let t = P.tokens.length - 1;
			Wi(e), P.tokens[t].rhsEndIndex = P.tokens.length;
		}
		if (!q(k.comma)) break;
	}
}
function Fs(e) {
	jn(e), M ? vi() : N && Jo();
}
function Is(e, t, n = !1) {
	J(k.star) && K(), t && !n && !J(k.name) && !J(k._yield) && V();
	let r = null;
	J(k.name) && (t || (r = P.tokens.length, P.scopeDepth++), On(!1));
	let i = P.tokens.length;
	P.scopeDepth++, Ls(), Oa(e);
	let a = P.tokens.length;
	P.scopes.push(new ie(i, a, !0)), P.scopeDepth--, r !== null && (P.scopes.push(new ie(r, a, !0)), P.scopeDepth--);
}
function Ls(e = !1, t = 0) {
	M ? _i() : N && qo(), B(k.parenL), t && (P.tokens[P.tokens.length - 1].contextId = t), Mn(k.parenR, !1, !1, e, t), t && (P.tokens[P.tokens.length - 1].contextId = t);
}
function Rs(e, t = !1) {
	let n = le();
	K(), P.tokens[P.tokens.length - 1].contextId = n, P.tokens[P.tokens.length - 1].isExpression = !e;
	let r = null;
	e || (r = P.tokens.length, P.scopeDepth++), Js(e, t), Ys();
	let i = P.tokens.length;
	if (Vs(n), !P.error && (P.tokens[i].contextId = n, P.tokens[P.tokens.length - 1].contextId = n, r !== null)) {
		let e = P.tokens.length;
		P.scopes.push(new ie(r, e, !1)), P.scopeDepth--;
	}
}
function zs() {
	return J(k.eq) || J(k.semi) || J(k.braceR) || J(k.bang) || J(k.colon);
}
function Bs() {
	return J(k.parenL) || J(k.lessThan);
}
function Vs(e) {
	for (B(k.braceL); !q(k.braceR) && !P.error;) {
		if (q(k.semi)) continue;
		if (J(k.at)) {
			ls();
			continue;
		}
		let t = P.start;
		Hs(t, e);
	}
}
function Hs(e, t) {
	M && zn([
		O._declare,
		O._public,
		O._protected,
		O._private,
		O._override
	]);
	let n = !1;
	if (J(k.name) && P.contextualKeyword === O._static) {
		if (Ma(), Bs()) {
			Ws(e, !1);
			return;
		} else if (zs()) {
			qs();
			return;
		}
		if (P.tokens[P.tokens.length - 1].type = k._static, n = !0, J(k.braceL)) {
			P.tokens[P.tokens.length - 1].contextId = t, As();
			return;
		}
	}
	Us(e, n, t);
}
function Us(e, t, n) {
	if (M && fi(t)) return;
	if (q(k.star)) {
		Gs(n), Ws(e, !1);
		return;
	}
	Gs(n);
	let r = !1, i = P.tokens[P.tokens.length - 1];
	i.contextualKeyword === O._constructor && (r = !0), Ks(), Bs() ? Ws(e, r) : zs() ? qs() : i.contextualKeyword === O._async && !z() ? (P.tokens[P.tokens.length - 1].type = k._async, J(k.star) && K(), Gs(n), Ks(), Ws(e, !1)) : (i.contextualKeyword === O._get || i.contextualKeyword === O._set) && !(z() && J(k.star)) ? (i.contextualKeyword === O._get ? P.tokens[P.tokens.length - 1].type = k._get : P.tokens[P.tokens.length - 1].type = k._set, Gs(n), Ws(e, !1)) : i.contextualKeyword === O._accessor && !z() ? (Gs(n), qs()) : z() ? qs() : V();
}
function Ws(e, t) {
	M ? Jn() : N && J(k.lessThan) && ro(), Ea(e, t);
}
function Gs(e) {
	Ta(e);
}
function Ks() {
	if (M) {
		let e = Pe(0);
		q(k.question), Fe(e);
	}
}
function qs() {
	if (M ? (Ie(k.bang), Or()) : N && J(k.colon) && Oo(), J(k.eq)) {
		let e = P.tokens.length;
		K(), Wi(), P.tokens[e].rhsEndIndex = P.tokens.length;
	}
	ve();
}
function Js(e, t = !1) {
	M && (!e || t) && I(O._implements) || (J(k.name) && On(!0), M ? Jn() : N && J(k.lessThan) && ro());
}
function Ys() {
	let e = !1;
	q(k._extends) ? (Qi(), e = !0) : e = !1, M ? hi(e) : N && Ho(e);
}
function Xs() {
	let e = P.tokens.length - 1;
	M && si() || (nc() ? rc() : $s() ? (Ma(), J(k.comma) && Le() === k.star ? (B(k.comma), B(k.star), L(O._as), Ma()) : ec(), tc()) : q(k._default) ? Zs() : oc() ? Qs() : (sc(), tc()), P.tokens[e].rhsEndIndex = P.tokens.length);
}
function Zs() {
	if (M && ui() || N && Fo()) return;
	let e = P.start;
	q(k._function) ? Is(e, !0, !0) : I(O._async) && Le() === k._function ? (he(O._async), q(k._function), Is(e, !0, !0)) : J(k._class) ? Rs(!0, !0) : J(k.at) ? (cs(), Rs(!0, !0)) : (Wi(), ve());
}
function Qs() {
	M ? mi() : N ? zo() : as(!0);
}
function $s() {
	if (M && ii() || N && Ro()) return !1;
	if (J(k.name)) return P.contextualKeyword !== O._async;
	if (!J(k._default)) return !1;
	let e = Be(), t = ze(), n = t.type === k.name && t.contextualKeyword === O._from;
	if (t.type === k.comma) return !0;
	if (n) {
		let t = F.charCodeAt(Ve(e + 4));
		return t === j.quotationMark || t === j.apostrophe;
	}
	return !1;
}
function ec() {
	q(k.comma) && sc();
}
function tc() {
	he(O._from) && (ca(), gc()), ve();
}
function nc() {
	return N ? Bo() : J(k.star);
}
function rc() {
	N ? Vo() : ic();
}
function ic() {
	B(k.star), I(O._as) ? ac() : tc();
}
function ac() {
	K(), P.tokens[P.tokens.length - 1].type = k._as, Ma(), ec(), tc();
}
function oc() {
	return M && ii() || N && Lo() || P.type === k._var || P.type === k._const || P.type === k._let || P.type === k._function || P.type === k._class || I(O._async) || J(k.at);
}
function sc() {
	let e = !0;
	for (B(k.braceL); !q(k.braceR) && !P.error;) {
		if (e) e = !1;
		else if (B(k.comma), q(k.braceR)) break;
		cc();
	}
}
function cc() {
	if (M) {
		li();
		return;
	}
	Ma(), P.tokens[P.tokens.length - 1].identifierRole = G.ExportAccess, he(O._as) && Ma();
}
function lc() {
	let e = P.snapshot();
	return L(O._module), he(O._from) ? I(O._from) ? (P.restoreFromSnapshot(e), !0) : (P.restoreFromSnapshot(e), !1) : J(k.comma) ? (P.restoreFromSnapshot(e), !1) : (P.restoreFromSnapshot(e), !0);
}
function uc() {
	I(O._module) && lc() && K();
}
function dc() {
	if (M && J(k.name) && Le() === k.eq) {
		Kr();
		return;
	}
	if (M && I(O._type)) {
		let e = ze();
		if (e.type === k.name && e.contextualKeyword !== O._from) {
			if (L(O._type), Le() === k.eq) {
				Kr();
				return;
			}
		} else (e.type === k.star || e.type === k.braceL) && L(O._type);
	}
	J(k.string) ? ca() : (uc(), mc(), L(O._from), ca()), gc(), ve();
}
function fc() {
	return J(k.name);
}
function pc() {
	kn();
}
function mc() {
	N && Go();
	let e = !0;
	if (!(fc() && (pc(), !q(k.comma)))) {
		if (J(k.star)) {
			K(), L(O._as), pc();
			return;
		}
		for (B(k.braceL); !q(k.braceR) && !P.error;) {
			if (e) e = !1;
			else if (q(k.colon) && V("ES2015 named imports do not destructure. Use another statement for destructuring after the import."), B(k.comma), q(k.braceR)) break;
			hc();
		}
	}
}
function hc() {
	if (M) {
		ci();
		return;
	}
	if (N) {
		Ko();
		return;
	}
	kn(), I(O._as) && (P.tokens[P.tokens.length - 1].identifierRole = G.ImportAccess, K(), kn());
}
function gc() {
	(J(k._with) || I(O._assert) && !ge()) && (K(), ba(!1, !1));
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/traverser/index.js
function _c() {
	return P.pos === 0 && F.charCodeAt(0) === j.numberSign && F.charCodeAt(1) === j.exclamationMark && Ke(2), Ue(), is();
}
//#endregion
//#region node_modules/sucrase/dist/esm/parser/index.js
var vc = class {
	constructor(e, t) {
		this.tokens = e, this.scopes = t;
	}
};
function yc(e, t, n, r) {
	if (r && n) throw Error("Cannot combine flow and typescript plugins.");
	pe(e, t, n, r);
	let i = _c();
	if (P.error) throw ue(P.error);
	return i;
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/isAsyncOperation.js
function bc(e) {
	let t = e.currentIndex(), n = 0, r = e.currentToken();
	do {
		let i = e.tokens[t];
		if (i.isOptionalChainStart && n++, i.isOptionalChainEnd && n--, n += i.numNullishCoalesceStarts, n -= i.numNullishCoalesceEnds, i.contextualKeyword === O._await && i.identifierRole == null && i.scopeDepth === r.scopeDepth) return !0;
		t += 1;
	} while (n > 0 && t < e.tokens.length);
	return !1;
}
//#endregion
//#region node_modules/sucrase/dist/esm/TokenProcessor.js
var xc = class e {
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
		return this.matches1AtIndex(e, k.name) && this.tokens[e].contextualKeyword === t;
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
			if (this.matches1(k.braceL)) e++;
			else if (this.matches1(k.braceR)) {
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
		if ((e.numNullishCoalesceStarts || e.isOptionalChainStart) && (e.isAsyncOperation = bc(this)), !this.disableESTransforms) {
			if (e.numNullishCoalesceStarts) for (let t = 0; t < e.numNullishCoalesceStarts; t++) e.isAsyncOperation ? (this.resultCode += "await ", this.resultCode += this.helperManager.getHelperName("asyncNullishCoalesce")) : this.resultCode += this.helperManager.getHelperName("nullishCoalesce"), this.resultCode += "(";
			e.isOptionalChainStart && (e.isAsyncOperation && (this.resultCode += "await "), this.tokenIndex > 0 && this.tokenAtRelativeIndex(-1).type === k._delete ? e.isAsyncOperation ? this.resultCode += this.helperManager.getHelperName("asyncOptionalChainDelete") : this.resultCode += this.helperManager.getHelperName("optionalChainDelete") : e.isAsyncOperation ? this.resultCode += this.helperManager.getHelperName("asyncOptionalChain") : this.resultCode += this.helperManager.getHelperName("optionalChain"), this.resultCode += "([");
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
function Sc(e, t, n, r) {
	let i = t.snapshot(), a = wc(t), o = [], s = [], c = [], l = null, u = [], d = [], f = t.currentToken().contextId;
	if (f == null) throw Error("Expected non-null class context ID on class open-brace.");
	for (t.nextToken(); !t.matchesContextIdAndLabel(k.braceR, f);) if (t.matchesContextual(O._constructor) && !t.currentToken().isType) ({constructorInitializerStatements: o, constructorInsertPos: l} = Tc(t));
	else if (t.matches1(k.semi)) r || d.push({
		start: t.currentIndex(),
		end: t.currentIndex() + 1
	}), t.nextToken();
	else if (t.currentToken().isType) t.nextToken();
	else {
		let i = t.currentIndex(), a = !1, p = !1, m = !1;
		for (; Ec(t.currentToken());) t.matches1(k._static) && (a = !0), t.matches1(k.hash) && (p = !0), (t.matches1(k._declare) || t.matches1(k._abstract)) && (m = !0), t.nextToken();
		if (a && t.matches1(k.braceL)) {
			Cc(t, f);
			continue;
		}
		if (p) {
			Cc(t, f);
			continue;
		}
		if (t.matchesContextual(O._constructor) && !t.currentToken().isType) {
			({constructorInitializerStatements: o, constructorInsertPos: l} = Tc(t));
			continue;
		}
		let h = t.currentIndex();
		if (Dc(t), t.matches1(k.lessThan) || t.matches1(k.parenL)) {
			Cc(t, f);
			continue;
		}
		for (; t.currentToken().isType;) t.nextToken();
		if (t.matches1(k.eq)) {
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
function Cc(e, t) {
	for (e.nextToken(); e.currentToken().contextId !== t;) e.nextToken();
	for (; Ec(e.tokenAtRelativeIndex(-1));) e.previousToken();
}
function wc(e) {
	let t = e.currentToken(), n = t.contextId;
	if (n == null) throw Error("Expected context ID on class token.");
	let r = t.isExpression;
	if (r == null) throw Error("Expected isExpression on class token.");
	let i = null, a = !1;
	for (e.nextToken(), e.matches1(k.name) && (i = e.identifierName()); !e.matchesContextIdAndLabel(k.braceL, n);) e.matches1(k._extends) && !e.currentToken().isType && (a = !0), e.nextToken();
	return {
		isExpression: r,
		className: i,
		hasSuperclass: a
	};
}
function Tc(e) {
	let t = [];
	e.nextToken();
	let n = e.currentToken().contextId;
	if (n == null) throw Error("Expected context ID on open-paren starting constructor params.");
	for (; !e.matchesContextIdAndLabel(k.parenR, n);) if (e.currentToken().contextId === n) {
		if (e.nextToken(), Ec(e.currentToken())) {
			for (e.nextToken(); Ec(e.currentToken());) e.nextToken();
			let n = e.currentToken();
			if (n.type !== k.name) throw Error("Expected identifier after access modifiers in constructor arg.");
			let r = e.identifierNameForToken(n);
			t.push(`this.${r} = ${r}`);
		}
	} else e.nextToken();
	for (e.nextToken(); e.currentToken().isType;) e.nextToken();
	let r = e.currentIndex(), i = !1;
	for (; !e.matchesContextIdAndLabel(k.braceR, n);) {
		if (!i && e.matches2(k._super, k.parenL)) {
			e.nextToken();
			let t = e.currentToken().contextId;
			if (t == null) throw Error("Expected a context ID on the super call");
			for (; !e.matchesContextIdAndLabel(k.parenR, t);) e.nextToken();
			r = e.currentIndex(), i = !0;
		}
		e.nextToken();
	}
	return e.nextToken(), {
		constructorInitializerStatements: t,
		constructorInsertPos: r
	};
}
function Ec(e) {
	return [
		k._async,
		k._get,
		k._set,
		k.plus,
		k.minus,
		k._readonly,
		k._static,
		k._public,
		k._private,
		k._protected,
		k._override,
		k._abstract,
		k.star,
		k._declare,
		k.hash
	].includes(e.type);
}
function Dc(e) {
	if (e.matches1(k.bracketL)) {
		let t = e.currentToken().contextId;
		if (t == null) throw Error("Expected class context ID on computed name open bracket.");
		for (; !e.matchesContextIdAndLabel(k.bracketR, t);) e.nextToken();
		e.nextToken();
	} else e.nextToken();
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/elideImportEquals.js
function Oc(e) {
	if (e.removeInitialToken(), e.removeToken(), e.removeToken(), e.removeToken(), e.matches1(k.parenL)) e.removeToken(), e.removeToken(), e.removeToken();
	else for (; e.matches1(k.dot);) e.removeToken(), e.removeToken();
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/getDeclarationInfo.js
var kc = {
	typeDeclarations: /* @__PURE__ */ new Set(),
	valueDeclarations: /* @__PURE__ */ new Set()
};
function Ac(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let r = 0; r < e.tokens.length; r++) {
		let i = e.tokens[r];
		i.type === k.name && De(i) && (i.isType ? t.add(e.identifierNameForToken(i)) : n.add(e.identifierNameForToken(i)));
	}
	return {
		typeDeclarations: t,
		valueDeclarations: n
	};
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/isExportFrom.js
function jc(e) {
	let t = e.currentIndex();
	for (; !e.matches1AtIndex(t, k.braceR);) t++;
	return e.matchesContextualAtIndex(t + 1, O._from) && e.matches1AtIndex(t + 2, k.string);
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/removeMaybeImportAttributes.js
function Mc(e) {
	(e.matches2(k._with, k.braceL) || e.matches2(k.name, k.braceL) && e.matchesContextual(O._assert)) && (e.removeToken(), e.removeToken(), e.removeBalancedCode(), e.removeToken());
}
//#endregion
//#region node_modules/sucrase/dist/esm/util/shouldElideDefaultExport.js
function Nc(e, t, n, r) {
	if (!e || t) return !1;
	let i = n.currentToken();
	if (i.rhsEndIndex == null) throw Error("Expected non-null rhsEndIndex on export token.");
	let a = i.rhsEndIndex - n.currentIndex();
	if (a !== 3 && !(a === 4 && n.matches1AtIndex(i.rhsEndIndex - 1, k.semi))) return !1;
	let o = n.tokenAtRelativeIndex(2);
	if (o.type !== k.name) return !1;
	let s = n.identifierNameForToken(o);
	return r.typeDeclarations.has(s) && !r.valueDeclarations.has(s);
}
//#endregion
//#region node_modules/sucrase/dist/esm/transformers/CJSImportTransformer.js
var Pc = class e extends bt {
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
		super(), this.rootTransformer = t, this.tokens = n, this.importProcessor = r, this.nameManager = i, this.helperManager = a, this.reactHotLoaderTransformer = o, this.enableLegacyBabel5ModuleInterop = s, this.enableLegacyTypeScriptModuleInterop = c, this.isTypeScriptTransformEnabled = l, this.isFlowTransformEnabled = u, this.preserveDynamicImport = d, this.keepUnusedImports = f, e.prototype.__init.call(this), e.prototype.__init2.call(this), e.prototype.__init3.call(this), this.declarationInfo = l ? Ac(n) : kc;
	}
	getPrefixCode() {
		let e = "";
		return this.hadExport && (e += "Object.defineProperty(exports, \"__esModule\", {value: true});"), e;
	}
	getSuffixCode() {
		return this.enableLegacyBabel5ModuleInterop && this.hadDefaultExport && !this.hadNamedExport ? "\nmodule.exports = exports.default;\n" : "";
	}
	process() {
		return this.tokens.matches3(k._import, k.name, k.eq) ? this.processImportEquals() : this.tokens.matches1(k._import) ? (this.processImport(), !0) : this.tokens.matches2(k._export, k.eq) ? (this.tokens.replaceToken("module.exports"), !0) : this.tokens.matches1(k._export) && !this.tokens.currentToken().isType ? (this.hadExport = !0, this.processExport()) : this.tokens.matches2(k.name, k.postIncDec) && this.processPostIncDec() ? !0 : this.tokens.matches1(k.name) || this.tokens.matches1(k.jsxName) ? this.processIdentifier() : this.tokens.matches1(k.eq) ? this.processAssignment() : this.tokens.matches1(k.assign) ? this.processComplexAssignment() : this.tokens.matches1(k.preIncDec) ? this.processPreIncDec() : !1;
	}
	processImportEquals() {
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.importProcessor.shouldAutomaticallyElideImportedName(e) ? Oc(this.tokens) : this.tokens.replaceToken("const"), !0;
	}
	processImport() {
		if (this.tokens.matches2(k._import, k.parenL)) {
			if (this.preserveDynamicImport) {
				this.tokens.copyToken();
				return;
			}
			let e = this.enableLegacyTypeScriptModuleInterop ? "" : `${this.helperManager.getHelperName("interopRequireWildcard")}(`;
			this.tokens.replaceToken(`Promise.resolve().then(() => ${e}require`);
			let t = this.tokens.currentToken().contextId;
			if (t == null) throw Error("Expected context ID on dynamic import invocation.");
			for (this.tokens.copyToken(); !this.tokens.matchesContextIdAndLabel(k.parenR, t);) this.rootTransformer.processToken();
			this.tokens.replaceToken(e ? ")))" : "))");
			return;
		}
		if (this.removeImportAndDetectIfShouldElide()) this.tokens.removeToken();
		else {
			let e = this.tokens.stringValue();
			this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), this.tokens.appendCode(this.importProcessor.claimImportCode(e));
		}
		Mc(this.tokens), this.tokens.matches1(k.semi) && this.tokens.removeToken();
	}
	removeImportAndDetectIfShouldElide() {
		if (this.tokens.removeInitialToken(), this.tokens.matchesContextual(O._type) && !this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, k.comma) && !this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, O._from)) return this.removeRemainingImport(), !0;
		if (this.tokens.matches1(k.name) || this.tokens.matches1(k.star)) return this.removeRemainingImport(), !1;
		if (this.tokens.matches1(k.string)) return !1;
		let e = !1, t = !1;
		for (; !this.tokens.matches1(k.string);) (!e && this.tokens.matches1(k.braceL) || this.tokens.matches1(k.comma)) && (this.tokens.removeToken(), this.tokens.matches1(k.braceR) || (t = !0), (this.tokens.matches2(k.name, k.comma) || this.tokens.matches2(k.name, k.braceR) || this.tokens.matches4(k.name, k.name, k.name, k.comma) || this.tokens.matches4(k.name, k.name, k.name, k.braceR)) && (e = !0)), this.tokens.removeToken();
		return this.keepUnusedImports ? !1 : this.isTypeScriptTransformEnabled ? !e : this.isFlowTransformEnabled ? t && !e : !1;
	}
	removeRemainingImport() {
		for (; !this.tokens.matches1(k.string);) this.tokens.removeToken();
	}
	processIdentifier() {
		let e = this.tokens.currentToken();
		if (e.shadowsGlobal) return !1;
		if (e.identifierRole === G.ObjectShorthand) return this.processObjectShorthand();
		if (e.identifierRole !== G.Access) return !1;
		let t = this.importProcessor.getIdentifierReplacement(this.tokens.identifierNameForToken(e));
		if (!t) return !1;
		let n = this.tokens.currentIndex() + 1;
		for (; n < this.tokens.tokens.length && this.tokens.tokens[n].type === k.parenR;) n++;
		return this.tokens.tokens[n].type === k.parenL ? this.tokens.tokenAtRelativeIndex(1).type === k.parenL && this.tokens.tokenAtRelativeIndex(-1).type !== k._new ? (this.tokens.replaceToken(`${t}.call(void 0, `), this.tokens.removeToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(k.parenR)) : this.tokens.replaceToken(`(0, ${t})`) : this.tokens.replaceToken(t), !0;
	}
	processObjectShorthand() {
		let e = this.tokens.identifierName(), t = this.importProcessor.getIdentifierReplacement(e);
		return t ? (this.tokens.replaceToken(`${e}: ${t}`), !0) : !1;
	}
	processExport() {
		if (this.tokens.matches2(k._export, k._enum) || this.tokens.matches3(k._export, k._const, k._enum)) return this.hadNamedExport = !0, !1;
		if (this.tokens.matches2(k._export, k._default)) return this.tokens.matches3(k._export, k._default, k._enum) ? (this.hadDefaultExport = !0, !1) : (this.processExportDefault(), !0);
		if (this.tokens.matches2(k._export, k.braceL)) return this.processExportBindings(), !0;
		if (this.tokens.matches2(k._export, k.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, O._type)) {
			if (this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.matches1(k.braceL)) {
				for (; !this.tokens.matches1(k.braceR);) this.tokens.removeToken();
				this.tokens.removeToken();
			} else this.tokens.removeToken(), this.tokens.matches1(k._as) && (this.tokens.removeToken(), this.tokens.removeToken());
			return this.tokens.matchesContextual(O._from) && this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, k.string) && (this.tokens.removeToken(), this.tokens.removeToken(), Mc(this.tokens)), !0;
		}
		if (this.hadNamedExport = !0, this.tokens.matches2(k._export, k._var) || this.tokens.matches2(k._export, k._let) || this.tokens.matches2(k._export, k._const)) return this.processExportVar(), !0;
		if (this.tokens.matches2(k._export, k._function) || this.tokens.matches3(k._export, k.name, k._function)) return this.processExportFunction(), !0;
		if (this.tokens.matches2(k._export, k._class) || this.tokens.matches3(k._export, k._abstract, k._class) || this.tokens.matches2(k._export, k.at)) return this.processExportClass(), !0;
		if (this.tokens.matches2(k._export, k.star)) return this.processExportStar(), !0;
		throw Error("Unrecognized export syntax.");
	}
	processAssignment() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e - 1];
		if (t.isType || t.type !== k.name || t.shadowsGlobal || e >= 2 && this.tokens.matches1AtIndex(e - 2, k.dot) || e >= 2 && [
			k._var,
			k._let,
			k._const
		].includes(this.tokens.tokens[e - 2].type)) return !1;
		let n = this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(t));
		return n ? (this.tokens.copyToken(), this.tokens.appendCode(` ${n} =`), !0) : !1;
	}
	processComplexAssignment() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e - 1];
		if (t.type !== k.name || t.shadowsGlobal || e >= 2 && this.tokens.matches1AtIndex(e - 2, k.dot)) return !1;
		let n = this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(t));
		return n ? (this.tokens.appendCode(` = ${n}`), this.tokens.copyToken(), !0) : !1;
	}
	processPreIncDec() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e + 1];
		if (t.type !== k.name || t.shadowsGlobal || e + 2 < this.tokens.tokens.length && (this.tokens.matches1AtIndex(e + 2, k.dot) || this.tokens.matches1AtIndex(e + 2, k.bracketL) || this.tokens.matches1AtIndex(e + 2, k.parenL))) return !1;
		let n = this.tokens.identifierNameForToken(t), r = this.importProcessor.resolveExportBinding(n);
		return r ? (this.tokens.appendCode(`${r} = `), this.tokens.copyToken(), !0) : !1;
	}
	processPostIncDec() {
		let e = this.tokens.currentIndex(), t = this.tokens.tokens[e], n = this.tokens.tokens[e + 1];
		if (t.type !== k.name || t.shadowsGlobal || e >= 1 && this.tokens.matches1AtIndex(e - 1, k.dot)) return !1;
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
		if (this.tokens.matches4(k._export, k._default, k._function, k.name) || this.tokens.matches5(k._export, k._default, k.name, k._function, k.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, O._async)) {
			this.tokens.removeInitialToken(), this.tokens.removeToken();
			let e = this.processNamedFunction();
			this.tokens.appendCode(` exports.default = ${e};`);
		} else if (this.tokens.matches4(k._export, k._default, k._class, k.name) || this.tokens.matches5(k._export, k._default, k._abstract, k._class, k.name) || this.tokens.matches3(k._export, k._default, k.at)) {
			this.tokens.removeInitialToken(), this.tokens.removeToken(), this.copyDecorators(), this.tokens.matches1(k._abstract) && this.tokens.removeToken();
			let e = this.rootTransformer.processNamedClass();
			this.tokens.appendCode(` exports.default = ${e};`);
		} else if (Nc(this.isTypeScriptTransformEnabled, this.keepUnusedImports, this.tokens, this.declarationInfo)) e = !1, this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.removeToken();
		else if (this.reactHotLoaderTransformer) {
			let e = this.nameManager.claimFreeName("_default");
			this.tokens.replaceToken(`let ${e}; exports.`), this.tokens.copyToken(), this.tokens.appendCode(` = ${e} =`), this.reactHotLoaderTransformer.setExtractedDefaultExportName(e);
		} else this.tokens.replaceToken("exports."), this.tokens.copyToken(), this.tokens.appendCode(" =");
		e && (this.hadDefaultExport = !0);
	}
	copyDecorators() {
		for (; this.tokens.matches1(k.at);) if (this.tokens.copyToken(), this.tokens.matches1(k.parenL)) this.tokens.copyExpectedToken(k.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(k.parenR);
		else {
			for (this.tokens.copyExpectedToken(k.name); this.tokens.matches1(k.dot);) this.tokens.copyExpectedToken(k.dot), this.tokens.copyExpectedToken(k.name);
			this.tokens.matches1(k.parenL) && (this.tokens.copyExpectedToken(k.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(k.parenR));
		}
	}
	processExportVar() {
		this.isSimpleExportVar() ? this.processSimpleExportVar() : this.processComplexExportVar();
	}
	isSimpleExportVar() {
		let e = this.tokens.currentIndex();
		if (e++, e++, !this.tokens.matches1AtIndex(e, k.name)) return !1;
		for (e++; e < this.tokens.tokens.length && this.tokens.tokens[e].isType;) e++;
		return !!this.tokens.matches1AtIndex(e, k.eq);
	}
	processSimpleExportVar() {
		this.tokens.removeInitialToken(), this.tokens.copyToken();
		let e = this.tokens.identifierName();
		for (; !this.tokens.matches1(k.eq);) this.rootTransformer.processToken();
		let t = this.tokens.currentToken().rhsEndIndex;
		if (t == null) throw Error("Expected = token with an end index.");
		for (; this.tokens.currentIndex() < t;) this.rootTransformer.processToken();
		this.tokens.appendCode(`; exports.${e} = ${e}`);
	}
	processComplexExportVar() {
		this.tokens.removeInitialToken(), this.tokens.removeToken();
		let e = this.tokens.matches1(k.braceL);
		e && this.tokens.appendCode("(");
		let t = 0;
		for (;;) if (this.tokens.matches1(k.braceL) || this.tokens.matches1(k.dollarBraceL) || this.tokens.matches1(k.bracketL)) t++, this.tokens.copyToken();
		else if (this.tokens.matches1(k.braceR) || this.tokens.matches1(k.bracketR)) t--, this.tokens.copyToken();
		else if (t === 0 && !this.tokens.matches1(k.name) && !this.tokens.currentToken().isType) break;
		else if (this.tokens.matches1(k.eq)) {
			let e = this.tokens.currentToken().rhsEndIndex;
			if (e == null) throw Error("Expected = token with an end index.");
			for (; this.tokens.currentIndex() < e;) this.rootTransformer.processToken();
		} else {
			let e = this.tokens.currentToken();
			if (Te(e)) {
				let t = this.tokens.identifierName(), n = this.importProcessor.getIdentifierReplacement(t);
				if (n === null) throw Error(`Expected a replacement for ${t} in \`export var\` syntax.`);
				Ae(e) && (n = `${t}: ${n}`), this.tokens.replaceToken(n);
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
		if (this.tokens.matches1(k._function)) this.tokens.copyToken();
		else if (this.tokens.matches2(k.name, k._function)) {
			if (!this.tokens.matchesContextual(O._async)) throw Error("Expected async keyword in function export.");
			this.tokens.copyToken(), this.tokens.copyToken();
		}
		if (this.tokens.matches1(k.star) && this.tokens.copyToken(), !this.tokens.matches1(k.name)) throw Error("Expected identifier for exported function name.");
		let e = this.tokens.identifierName();
		if (this.tokens.copyToken(), this.tokens.currentToken().isType) for (this.tokens.removeInitialToken(); this.tokens.currentToken().isType;) this.tokens.removeToken();
		return this.tokens.copyExpectedToken(k.parenL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(k.parenR), this.rootTransformer.processPossibleTypeRange(), this.tokens.copyExpectedToken(k.braceL), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(k.braceR), e;
	}
	processExportClass() {
		this.tokens.removeInitialToken(), this.copyDecorators(), this.tokens.matches1(k._abstract) && this.tokens.removeToken();
		let e = this.rootTransformer.processNamedClass();
		this.tokens.appendCode(` exports.${e} = ${e};`);
	}
	processExportBindings() {
		this.tokens.removeInitialToken(), this.tokens.removeToken();
		let e = jc(this.tokens), t = [];
		for (;;) {
			if (this.tokens.matches1(k.braceR)) {
				this.tokens.removeToken();
				break;
			}
			let n = ht(this.tokens);
			for (; this.tokens.currentIndex() < n.endIndex;) this.tokens.removeToken();
			if (!(n.isType || !e && this.shouldElideExportedIdentifier(n.leftName))) {
				let e = n.rightName;
				e === "default" ? this.hadDefaultExport = !0 : this.hadNamedExport = !0;
				let r = n.leftName, i = this.importProcessor.getIdentifierReplacement(r);
				t.push(`exports.${e} = ${i || r};`);
			}
			if (this.tokens.matches1(k.braceR)) {
				this.tokens.removeToken();
				break;
			}
			if (this.tokens.matches2(k.comma, k.braceR)) {
				this.tokens.removeToken(), this.tokens.removeToken();
				break;
			} else if (this.tokens.matches1(k.comma)) this.tokens.removeToken();
			else throw Error(`Unexpected token: ${JSON.stringify(this.tokens.currentToken())}`);
		}
		if (this.tokens.matchesContextual(O._from)) {
			this.tokens.removeToken();
			let e = this.tokens.stringValue();
			this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), Mc(this.tokens);
		} else this.tokens.appendCode(t.join(" "));
		this.tokens.matches1(k.semi) && this.tokens.removeToken();
	}
	processExportStar() {
		for (this.tokens.removeInitialToken(); !this.tokens.matches1(k.string);) this.tokens.removeToken();
		let e = this.tokens.stringValue();
		this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(e)), Mc(this.tokens), this.tokens.matches1(k.semi) && this.tokens.removeToken();
	}
	shouldElideExportedIdentifier(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && !this.declarationInfo.valueDeclarations.has(e);
	}
}, Fc = class extends bt {
	constructor(e, t, n, r, i, a, o, s) {
		super(), this.tokens = e, this.nameManager = t, this.helperManager = n, this.reactHotLoaderTransformer = r, this.isTypeScriptTransformEnabled = i, this.isFlowTransformEnabled = a, this.keepUnusedImports = o, this.nonTypeIdentifiers = i && !o ? kt(e, s) : /* @__PURE__ */ new Set(), this.declarationInfo = i && !o ? Ac(e) : kc, this.injectCreateRequireForImportRequire = !!s.injectCreateRequireForImportRequire;
	}
	process() {
		if (this.tokens.matches3(k._import, k.name, k.eq)) return this.processImportEquals();
		if (this.tokens.matches4(k._import, k.name, k.name, k.eq) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, O._type)) {
			this.tokens.removeInitialToken();
			for (let e = 0; e < 7; e++) this.tokens.removeToken();
			return !0;
		}
		if (this.tokens.matches2(k._export, k.eq)) return this.tokens.replaceToken("module.exports"), !0;
		if (this.tokens.matches5(k._export, k._import, k.name, k.name, k.eq) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, O._type)) {
			this.tokens.removeInitialToken();
			for (let e = 0; e < 8; e++) this.tokens.removeToken();
			return !0;
		}
		if (this.tokens.matches1(k._import)) return this.processImport();
		if (this.tokens.matches2(k._export, k._default)) return this.processExportDefault();
		if (this.tokens.matches2(k._export, k.braceL)) return this.processNamedExports();
		if (this.tokens.matches2(k._export, k.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, O._type)) {
			if (this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.matches1(k.braceL)) {
				for (; !this.tokens.matches1(k.braceR);) this.tokens.removeToken();
				this.tokens.removeToken();
			} else this.tokens.removeToken(), this.tokens.matches1(k._as) && (this.tokens.removeToken(), this.tokens.removeToken());
			return this.tokens.matchesContextual(O._from) && this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, k.string) && (this.tokens.removeToken(), this.tokens.removeToken(), Mc(this.tokens)), !0;
		}
		return !1;
	}
	processImportEquals() {
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.shouldAutomaticallyElideImportedName(e) ? Oc(this.tokens) : this.injectCreateRequireForImportRequire ? (this.tokens.replaceToken("const"), this.tokens.copyToken(), this.tokens.copyToken(), this.tokens.replaceToken(this.helperManager.getHelperName("require"))) : this.tokens.replaceToken("const"), !0;
	}
	processImport() {
		if (this.tokens.matches2(k._import, k.parenL)) return !1;
		let e = this.tokens.snapshot();
		if (this.removeImportTypeBindings()) {
			for (this.tokens.restoreToSnapshot(e); !this.tokens.matches1(k.string);) this.tokens.removeToken();
			this.tokens.removeToken(), Mc(this.tokens), this.tokens.matches1(k.semi) && this.tokens.removeToken();
		}
		return !0;
	}
	removeImportTypeBindings() {
		if (this.tokens.copyExpectedToken(k._import), this.tokens.matchesContextual(O._type) && !this.tokens.matches1AtIndex(this.tokens.currentIndex() + 1, k.comma) && !this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 1, O._from)) return !0;
		if (this.tokens.matches1(k.string)) return this.tokens.copyToken(), !1;
		this.tokens.matchesContextual(O._module) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, O._from) && this.tokens.copyToken();
		let e = !1, t = !1, n = !1;
		if (this.tokens.matches1(k.name) && (this.shouldAutomaticallyElideImportedName(this.tokens.identifierName()) ? (this.tokens.removeToken(), this.tokens.matches1(k.comma) && this.tokens.removeToken()) : (e = !0, this.tokens.copyToken(), this.tokens.matches1(k.comma) && (n = !0, this.tokens.removeToken()))), this.tokens.matches1(k.star)) this.shouldAutomaticallyElideImportedName(this.tokens.identifierNameAtRelativeIndex(2)) ? (this.tokens.removeToken(), this.tokens.removeToken(), this.tokens.removeToken()) : (n && this.tokens.appendCode(","), e = !0, this.tokens.copyExpectedToken(k.star), this.tokens.copyExpectedToken(k.name), this.tokens.copyExpectedToken(k.name));
		else if (this.tokens.matches1(k.braceL)) {
			for (n && this.tokens.appendCode(","), this.tokens.copyToken(); !this.tokens.matches1(k.braceR);) {
				t = !0;
				let n = ht(this.tokens);
				if (n.isType || this.shouldAutomaticallyElideImportedName(n.rightName)) {
					for (; this.tokens.currentIndex() < n.endIndex;) this.tokens.removeToken();
					this.tokens.matches1(k.comma) && this.tokens.removeToken();
				} else {
					for (e = !0; this.tokens.currentIndex() < n.endIndex;) this.tokens.copyToken();
					this.tokens.matches1(k.comma) && this.tokens.copyToken();
				}
			}
			this.tokens.copyExpectedToken(k.braceR);
		}
		return this.keepUnusedImports ? !1 : this.isTypeScriptTransformEnabled ? !e : this.isFlowTransformEnabled ? t && !e : !1;
	}
	shouldAutomaticallyElideImportedName(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && !this.nonTypeIdentifiers.has(e);
	}
	processExportDefault() {
		if (Nc(this.isTypeScriptTransformEnabled, this.keepUnusedImports, this.tokens, this.declarationInfo)) return this.tokens.removeInitialToken(), this.tokens.removeToken(), this.tokens.removeToken(), !0;
		if (!(this.tokens.matches4(k._export, k._default, k._function, k.name) || this.tokens.matches5(k._export, k._default, k.name, k._function, k.name) && this.tokens.matchesContextualAtIndex(this.tokens.currentIndex() + 2, O._async) || this.tokens.matches4(k._export, k._default, k._class, k.name) || this.tokens.matches5(k._export, k._default, k._abstract, k._class, k.name)) && this.reactHotLoaderTransformer) {
			let e = this.nameManager.claimFreeName("_default");
			return this.tokens.replaceToken(`let ${e}; export`), this.tokens.copyToken(), this.tokens.appendCode(` ${e} =`), this.reactHotLoaderTransformer.setExtractedDefaultExportName(e), !0;
		}
		return !1;
	}
	processNamedExports() {
		if (!this.isTypeScriptTransformEnabled) return !1;
		this.tokens.copyExpectedToken(k._export), this.tokens.copyExpectedToken(k.braceL);
		let e = jc(this.tokens), t = !1;
		for (; !this.tokens.matches1(k.braceR);) {
			let n = ht(this.tokens);
			if (n.isType || !e && this.shouldElideExportedName(n.leftName)) {
				for (; this.tokens.currentIndex() < n.endIndex;) this.tokens.removeToken();
				this.tokens.matches1(k.comma) && this.tokens.removeToken();
			} else {
				for (t = !0; this.tokens.currentIndex() < n.endIndex;) this.tokens.copyToken();
				this.tokens.matches1(k.comma) && this.tokens.copyToken();
			}
		}
		return this.tokens.copyExpectedToken(k.braceR), !this.keepUnusedImports && e && !t && (this.tokens.removeToken(), this.tokens.removeToken(), Mc(this.tokens)), !0;
	}
	shouldElideExportedName(e) {
		return this.isTypeScriptTransformEnabled && !this.keepUnusedImports && this.declarationInfo.typeDeclarations.has(e) && !this.declarationInfo.valueDeclarations.has(e);
	}
}, Ic = class extends bt {
	constructor(e, t, n) {
		super(), this.rootTransformer = e, this.tokens = t, this.isImportsTransformEnabled = n;
	}
	process() {
		return this.rootTransformer.processPossibleArrowParamEnd() || this.rootTransformer.processPossibleAsyncArrowWithTypeParams() || this.rootTransformer.processPossibleTypeRange() ? !0 : this.tokens.matches1(k._enum) ? (this.processEnum(), !0) : this.tokens.matches2(k._export, k._enum) ? (this.processNamedExportEnum(), !0) : this.tokens.matches3(k._export, k._default, k._enum) ? (this.processDefaultExportEnum(), !0) : !1;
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
		this.tokens.replaceToken("const"), this.tokens.copyExpectedToken(k.name);
		let e = !1;
		this.tokens.matchesContextual(O._of) && (this.tokens.removeToken(), e = this.tokens.matchesContextual(O._symbol), this.tokens.removeToken());
		let t = this.tokens.matches3(k.braceL, k.name, k.eq);
		this.tokens.appendCode(" = require(\"flow-enums-runtime\")");
		let n = !e && !t;
		for (this.tokens.replaceTokenTrimmingLeftWhitespace(n ? ".Mirrored([" : "({"); !this.tokens.matches1(k.braceR);) {
			if (this.tokens.matches1(k.ellipsis)) {
				this.tokens.removeToken();
				break;
			}
			this.processEnumElement(e, t), this.tokens.matches1(k.comma) && this.tokens.copyToken();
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
function Lc(e) {
	let t, n = e[0], r = 1;
	for (; r < e.length;) {
		let i = e[r], a = e[r + 1];
		if (r += 2, (i === "optionalAccess" || i === "optionalCall") && n == null) return;
		i === "access" || i === "optionalAccess" ? (t = n, n = a(n)) : (i === "call" || i === "optionalCall") && (n = a((...e) => n.call(t, ...e)), t = void 0);
	}
	return n;
}
var Rc = "jest", zc = [
	"mock",
	"unmock",
	"enableAutomock",
	"disableAutomock"
], Bc = class e extends bt {
	__init() {
		this.hoistedFunctionNames = [];
	}
	constructor(t, n, r, i) {
		super(), this.rootTransformer = t, this.tokens = n, this.nameManager = r, this.importProcessor = i, e.prototype.__init.call(this);
	}
	process() {
		return this.tokens.currentToken().scopeDepth === 0 && this.tokens.matches4(k.name, k.dot, k.name, k.parenL) && this.tokens.identifierName() === Rc ? !Lc([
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
			(e) => e(Rc)
		]) && this.extractHoistedCalls() : !1;
	}
	getHoistedCode() {
		return this.hoistedFunctionNames.length > 0 ? this.hoistedFunctionNames.map((e) => `${e}();`).join("") : "";
	}
	extractHoistedCalls() {
		this.tokens.removeToken();
		let e = !1;
		for (; this.tokens.matches3(k.dot, k.name, k.parenL);) {
			let t = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
			if (zc.includes(t)) {
				let t = this.nameManager.claimFreeName("__jestHoist");
				this.hoistedFunctionNames.push(t), this.tokens.replaceToken(`function ${t}(){${Rc}.`), this.tokens.copyToken(), this.tokens.copyToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(k.parenR), this.tokens.appendCode(";}"), e = !1;
			} else e ? this.tokens.copyToken() : this.tokens.replaceToken(`${Rc}.`), this.tokens.copyToken(), this.tokens.copyToken(), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(k.parenR), e = !0;
		}
		return !0;
	}
}, Vc = class extends bt {
	constructor(e) {
		super(), this.tokens = e;
	}
	process() {
		if (this.tokens.matches1(k.num)) {
			let e = this.tokens.currentTokenCode();
			if (e.includes("_")) return this.tokens.replaceToken(e.replace(/_/g, "")), !0;
		}
		return !1;
	}
}, Hc = class extends bt {
	constructor(e, t) {
		super(), this.tokens = e, this.nameManager = t;
	}
	process() {
		return this.tokens.matches2(k._catch, k.braceL) ? (this.tokens.copyToken(), this.tokens.appendCode(` (${this.nameManager.claimFreeName("e")})`), !0) : !1;
	}
}, Uc = class extends bt {
	constructor(e, t) {
		super(), this.tokens = e, this.nameManager = t;
	}
	process() {
		if (this.tokens.matches1(k.nullishCoalescing)) {
			let e = this.tokens.currentToken();
			return this.tokens.tokens[e.nullishStartIndex].isAsyncOperation ? this.tokens.replaceTokenTrimmingLeftWhitespace(", async () => (") : this.tokens.replaceTokenTrimmingLeftWhitespace(", () => ("), !0;
		}
		if (this.tokens.matches1(k._delete) && this.tokens.tokenAtRelativeIndex(1).isOptionalChainStart) return this.tokens.removeInitialToken(), !0;
		let e = this.tokens.currentToken().subscriptStartIndex;
		if (e != null && this.tokens.tokens[e].isOptionalChainStart && this.tokens.tokenAtRelativeIndex(-1).type !== k._super) {
			let t = this.nameManager.claimFreeName("_"), n;
			if (n = e > 0 && this.tokens.matches1AtIndex(e - 1, k._delete) && this.isLastSubscriptInChain() ? `${t} => delete ${t}` : `${t} => ${t}`, this.tokens.tokens[e].isAsyncOperation && (n = `async ${n}`), this.tokens.matches2(k.questionDot, k.parenL) || this.tokens.matches2(k.questionDot, k.lessThan)) this.justSkippedSuper() && this.tokens.appendCode(".bind(this)"), this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalCall', ${n}`);
			else if (this.tokens.matches2(k.questionDot, k.bracketL)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${n}`);
			else if (this.tokens.matches1(k.questionDot)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${n}.`);
			else if (this.tokens.matches1(k.dot)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${n}.`);
			else if (this.tokens.matches1(k.bracketL)) this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${n}[`);
			else if (this.tokens.matches1(k.parenL)) this.justSkippedSuper() && this.tokens.appendCode(".bind(this)"), this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'call', ${n}(`);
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
			if (e === 0 && this.tokens.tokens[t].subscriptStartIndex != null) return this.tokens.tokens[t - 1].type === k._super;
			t--;
		}
	}
}, Wc = class extends bt {
	constructor(e, t, n, r) {
		super(), this.rootTransformer = e, this.tokens = t, this.importProcessor = n, this.options = r;
	}
	process() {
		let e = this.tokens.currentIndex();
		if (this.tokens.identifierName() === "createReactClass") {
			let t = this.importProcessor && this.importProcessor.getIdentifierReplacement("createReactClass");
			return t ? this.tokens.replaceToken(`(0, ${t})`) : this.tokens.copyToken(), this.tryProcessCreateClassCall(e), !0;
		}
		if (this.tokens.matches3(k.name, k.dot, k.name) && this.tokens.identifierName() === "React" && this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 2) === "createClass") {
			let t = this.importProcessor && this.importProcessor.getIdentifierReplacement("React") || "React";
			return t ? (this.tokens.replaceToken(t), this.tokens.copyToken(), this.tokens.copyToken()) : (this.tokens.copyToken(), this.tokens.copyToken(), this.tokens.copyToken()), this.tryProcessCreateClassCall(e), !0;
		}
		return !1;
	}
	tryProcessCreateClassCall(e) {
		let t = this.findDisplayName(e);
		t && this.classNeedsDisplayName() && (this.tokens.copyExpectedToken(k.parenL), this.tokens.copyExpectedToken(k.braceL), this.tokens.appendCode(`displayName: '${t}',`), this.rootTransformer.processBalancedCode(), this.tokens.copyExpectedToken(k.braceR), this.tokens.copyExpectedToken(k.parenR));
	}
	findDisplayName(e) {
		return e < 2 ? null : this.tokens.matches2AtIndex(e - 2, k.name, k.eq) || e >= 2 && this.tokens.tokens[e - 2].identifierRole === G.ObjectKey ? this.tokens.identifierNameAtIndex(e - 2) : this.tokens.matches2AtIndex(e - 2, k._export, k._default) ? this.getDisplayNameFromFilename() : null;
	}
	getDisplayNameFromFilename() {
		let e = (this.options.filePath || "unknown").split("/"), t = e[e.length - 1], n = t.lastIndexOf("."), r = n === -1 ? t : t.slice(0, n);
		return r === "index" && e[e.length - 2] ? e[e.length - 2] : r;
	}
	classNeedsDisplayName() {
		let e = this.tokens.currentIndex();
		if (!this.tokens.matches2(k.parenL, k.braceL)) return !1;
		let t = e + 1, n = this.tokens.tokens[t].contextId;
		if (n == null) throw Error("Expected non-null context ID on object open-brace.");
		for (; e < this.tokens.tokens.length; e++) {
			let t = this.tokens.tokens[e];
			if (t.type === k.braceR && t.contextId === n) {
				e++;
				break;
			}
			if (this.tokens.identifierNameAtIndex(e) === "displayName" && this.tokens.tokens[e].identifierRole === G.ObjectKey && t.contextId === n) return !1;
		}
		if (e === this.tokens.tokens.length) throw Error("Unexpected end of input when processing React class.");
		return this.tokens.matches1AtIndex(e, k.parenR) || this.tokens.matches2AtIndex(e, k.comma, k.parenR);
	}
}, Gc = class e extends bt {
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
		for (let t of this.tokens.tokens) !t.isType && De(t) && t.identifierRole !== G.ImportDeclaration && e.add(this.tokens.identifierNameForToken(t));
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
}, Kc = /* @__PURE__ */ new Set(/* @__PURE__ */ "break.case.catch.class.const.continue.debugger.default.delete.do.else.export.extends.finally.for.function.if.import.in.instanceof.new.return.super.switch.this.throw.try.typeof.var.void.while.with.yield.enum.implements.interface.let.package.private.protected.public.static.await.false.null.true".split("."));
function qc(e) {
	if (e.length === 0 || !Se[e.charCodeAt(0)]) return !1;
	for (let t = 1; t < e.length; t++) if (!xe[e.charCodeAt(t)]) return !1;
	return !Kc.has(e);
}
//#endregion
//#region node_modules/sucrase/dist/esm/transformers/TypeScriptTransformer.js
var Jc = class extends bt {
	constructor(e, t, n) {
		super(), this.rootTransformer = e, this.tokens = t, this.isImportsTransformEnabled = n;
	}
	process() {
		return this.rootTransformer.processPossibleArrowParamEnd() || this.rootTransformer.processPossibleAsyncArrowWithTypeParams() || this.rootTransformer.processPossibleTypeRange() ? !0 : this.tokens.matches1(k._public) || this.tokens.matches1(k._protected) || this.tokens.matches1(k._private) || this.tokens.matches1(k._abstract) || this.tokens.matches1(k._readonly) || this.tokens.matches1(k._override) || this.tokens.matches1(k.nonNullAssertion) ? (this.tokens.removeInitialToken(), !0) : this.tokens.matches1(k._enum) || this.tokens.matches2(k._const, k._enum) ? (this.processEnum(), !0) : this.tokens.matches2(k._export, k._enum) || this.tokens.matches3(k._export, k._const, k._enum) ? (this.processEnum(!0), !0) : !1;
	}
	processEnum(e = !1) {
		for (this.tokens.removeInitialToken(); this.tokens.matches1(k._const) || this.tokens.matches1(k._enum);) this.tokens.removeToken();
		let t = this.tokens.identifierName();
		this.tokens.removeToken(), e && !this.isImportsTransformEnabled && this.tokens.appendCode("export "), this.tokens.appendCode(`var ${t}; (function (${t})`), this.tokens.copyExpectedToken(k.braceL), this.processEnumBody(t), this.tokens.copyExpectedToken(k.braceR), e && this.isImportsTransformEnabled ? this.tokens.appendCode(`)(${t} || (exports.${t} = ${t} = {}));`) : this.tokens.appendCode(`)(${t} || (${t} = {}));`);
	}
	processEnumBody(e) {
		let t = null;
		for (; !this.tokens.matches1(k.braceR);) {
			let { nameStringCode: n, variableName: r } = this.extractEnumKeyInfo(this.tokens.currentToken());
			this.tokens.removeInitialToken(), this.tokens.matches3(k.eq, k.string, k.comma) || this.tokens.matches3(k.eq, k.string, k.braceR) ? this.processStringLiteralEnumMember(e, n, r) : this.tokens.matches1(k.eq) ? this.processExplicitValueEnumMember(e, n, r) : this.processImplicitValueEnumMember(e, n, r, t), this.tokens.matches1(k.comma) && this.tokens.removeToken(), t = r ?? `${e}[${n}]`;
		}
	}
	extractEnumKeyInfo(e) {
		if (e.type === k.name) {
			let t = this.tokens.identifierNameForToken(e);
			return {
				nameStringCode: `"${t}"`,
				variableName: qc(t) ? t : null
			};
		} else if (e.type === k.string) {
			let t = this.tokens.stringValueForToken(e);
			return {
				nameStringCode: this.tokens.code.slice(e.start, e.end),
				variableName: qc(t) ? t : null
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
}, Yc = class e {
	__init() {
		this.transformers = [];
	}
	__init2() {
		this.generatedVariables = [];
	}
	constructor(t, n, r, i) {
		e.prototype.__init.call(this), e.prototype.__init2.call(this), this.nameManager = t.nameManager, this.helperManager = t.helperManager;
		let { tokenProcessor: a, importProcessor: o } = t;
		this.tokens = a, this.isImportsTransformEnabled = n.includes("imports"), this.isReactHotLoaderTransformEnabled = n.includes("react-hot-loader"), this.disableESTransforms = !!i.disableESTransforms, i.disableESTransforms || (this.transformers.push(new Uc(a, this.nameManager)), this.transformers.push(new Vc(a)), this.transformers.push(new Hc(a, this.nameManager))), n.includes("jsx") && (i.jsxRuntime !== "preserve" && this.transformers.push(new xt(this, a, o, this.nameManager, i)), this.transformers.push(new Wc(this, a, o, i)));
		let s = null;
		if (n.includes("react-hot-loader")) {
			if (!i.filePath) throw Error("filePath is required when using the react-hot-loader transform.");
			s = new Gc(a, i.filePath), this.transformers.push(s);
		}
		if (n.includes("imports")) {
			if (o === null) throw Error("Expected non-null importProcessor with imports transform enabled.");
			this.transformers.push(new Pc(this, a, o, this.nameManager, this.helperManager, s, r, !!i.enableLegacyTypeScriptModuleInterop, n.includes("typescript"), n.includes("flow"), !!i.preserveDynamicImport, !!i.keepUnusedImports));
		} else this.transformers.push(new Fc(a, this.nameManager, this.helperManager, s, n.includes("typescript"), n.includes("flow"), !!i.keepUnusedImports, i));
		n.includes("flow") && this.transformers.push(new Ic(this, a, n.includes("imports"))), n.includes("typescript") && this.transformers.push(new Jc(this, a, n.includes("imports"))), n.includes("jest") && this.transformers.push(new Bc(this, a, this.nameManager, o));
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
			if (this.tokens.matches1(k.braceL) || this.tokens.matches1(k.dollarBraceL)) e++;
			else if (this.tokens.matches1(k.braceR)) {
				if (e === 0) return;
				e--;
			}
			if (this.tokens.matches1(k.parenL)) t++;
			else if (this.tokens.matches1(k.parenR)) {
				if (t === 0) return;
				t--;
			}
			this.processToken();
		}
	}
	processToken() {
		if (this.tokens.matches1(k._class)) {
			this.processClass();
			return;
		}
		for (let e of this.transformers) if (e.process()) return;
		this.tokens.copyToken();
	}
	processNamedClass() {
		if (!this.tokens.matches2(k._class, k.name)) throw Error("Expected identifier for exported class name.");
		let e = this.tokens.identifierNameAtIndex(this.tokens.currentIndex() + 1);
		return this.processClass(), e;
	}
	processClass() {
		let e = Sc(this, this.tokens, this.nameManager, this.disableESTransforms), t = (e.headerInfo.isExpression || !e.headerInfo.className) && e.staticInitializerNames.length + e.instanceInitializerNames.length > 0, n = e.headerInfo.className;
		t && (n = this.nameManager.claimFreeName("_class"), this.generatedVariables.push(n), this.tokens.appendCode(` (${n} =`));
		let r = this.tokens.currentToken().contextId;
		if (r == null) throw Error("Expected class to have a context ID.");
		for (this.tokens.copyExpectedToken(k._class); !this.tokens.matchesContextIdAndLabel(k.braceL, r);) this.processToken();
		this.processClassBody(e, n);
		let i = e.staticInitializerNames.map((e) => `${n}.${e}()`);
		t ? this.tokens.appendCode(`, ${i.map((e) => `${e}, `).join("")}${n})`) : e.staticInitializerNames.length > 0 && this.tokens.appendCode(` ${i.map((e) => `${e};`).join(" ")}`);
	}
	processClassBody(e, t) {
		let { headerInfo: n, constructorInsertPos: r, constructorInitializerStatements: i, fields: a, instanceInitializerNames: o, rangesToRemove: s } = e, c = 0, l = 0, u = this.tokens.currentToken().contextId;
		if (u == null) throw Error("Expected non-null context ID on class.");
		this.tokens.copyExpectedToken(k.braceL), this.isReactHotLoaderTransformEnabled && this.tokens.appendCode("__reactstandin__regenerateByEval(key, code) {this[key] = eval(code);}");
		let d = i.length + o.length > 0;
		if (r === null && d) {
			let e = this.makeConstructorInitCode(i, o, t);
			if (n.hasSuperclass) {
				let t = this.nameManager.claimFreeName("args");
				this.tokens.appendCode(`constructor(...${t}) { super(...${t}); ${e}; }`);
			} else this.tokens.appendCode(`constructor() { ${e}; }`);
		}
		for (; !this.tokens.matchesContextIdAndLabel(k.braceR, u);) if (c < a.length && this.tokens.currentIndex() === a[c].start) {
			let e = !1;
			for (this.tokens.matches1(k.bracketL) ? this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this`) : this.tokens.matches1(k.string) || this.tokens.matches1(k.num) ? (this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this[`), e = !0) : this.tokens.copyTokenWithPrefix(`${a[c].initializerName}() {this.`); this.tokens.currentIndex() < a[c].end;) e && this.tokens.currentIndex() === a[c].equalsIndex && this.tokens.appendCode("]"), this.processToken();
			this.tokens.appendCode("}"), c++;
		} else if (l < s.length && this.tokens.currentIndex() >= s[l].start) {
			for (this.tokens.currentIndex() < s[l].end && this.tokens.removeInitialToken(); this.tokens.currentIndex() < s[l].end;) this.tokens.removeToken();
			l++;
		} else this.tokens.currentIndex() === r ? (this.tokens.copyToken(), d && this.tokens.appendCode(`;${this.makeConstructorInitCode(i, o, t)};`), this.processToken()) : this.processToken();
		this.tokens.copyExpectedToken(k.braceR);
	}
	makeConstructorInitCode(e, t, n) {
		return [...e, ...t.map((e) => `${n}.prototype.${e}.call(this)`)].join(";");
	}
	processPossibleArrowParamEnd() {
		if (this.tokens.matches2(k.parenR, k.colon) && this.tokens.tokenAtRelativeIndex(1).isType) {
			let e = this.tokens.currentIndex() + 1;
			for (; this.tokens.tokens[e].isType;) e++;
			if (this.tokens.matches1AtIndex(e, k.arrow)) {
				for (this.tokens.removeInitialToken(); this.tokens.currentIndex() < e;) this.tokens.removeToken();
				return this.tokens.replaceTokenTrimmingLeftWhitespace(") =>"), !0;
			}
		}
		return !1;
	}
	processPossibleAsyncArrowWithTypeParams() {
		if (!this.tokens.matchesContextual(O._async) && !this.tokens.matches1(k._async)) return !1;
		let e = this.tokens.tokenAtRelativeIndex(1);
		if (e.type !== k.lessThan || !e.isType) return !1;
		let t = this.tokens.currentIndex() + 1;
		for (; this.tokens.tokens[t].isType;) t++;
		if (this.tokens.matches1AtIndex(t, k.parenL)) {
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
function Xc(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n = 0; n < e.tokens.length; n++) e.matches1AtIndex(n, k._import) && !e.matches3AtIndex(n, k._import, k.name, k.eq) && Zc(e, n, t);
	return t;
}
function Zc(e, t, n) {
	t++, !e.matches1AtIndex(t, k.parenL) && (e.matches1AtIndex(t, k.name) && (n.add(e.identifierNameAtIndex(t)), t++, e.matches1AtIndex(t, k.comma) && t++), e.matches1AtIndex(t, k.star) && (t += 2, n.add(e.identifierNameAtIndex(t)), t++), e.matches1AtIndex(t, k.braceL) && (t++, Qc(e, t, n)));
}
function Qc(e, t, n) {
	for (;;) {
		if (e.matches1AtIndex(t, k.braceR)) return;
		let r = ht(e, t);
		if (t = r.endIndex, r.isType || n.add(r.rightName), e.matches2AtIndex(t, k.comma, k.braceR) || e.matches1AtIndex(t, k.braceR)) return;
		if (e.matches1AtIndex(t, k.comma)) t++;
		else throw Error(`Unexpected token: ${JSON.stringify(e.tokens[t])}`);
	}
}
//#endregion
//#region node_modules/sucrase/dist/esm/index.js
function $c(e, t) {
	Tn(t);
	try {
		let n = el(e, t), r = new Yc(n, t.transforms, !!t.enableLegacyBabel5ModuleInterop, t).transform(), i = { code: r.code };
		if (t.sourceMapOptions) {
			if (!t.filePath) throw Error("filePath must be specified when generating a source map.");
			i = {
				...i,
				sourceMap: un(r, t.filePath, t.sourceMapOptions, e, n.tokenProcessor.tokens)
			};
		}
		return i;
	} catch (e) {
		throw t.filePath && (e.message = `Error transforming ${t.filePath}: ${e.message}`), e;
	}
}
function el(e, t) {
	let n = t.transforms.includes("jsx"), r = t.transforms.includes("typescript"), i = t.transforms.includes("flow"), a = t.disableESTransforms === !0, o = yc(e, n, r, i), s = o.tokens, c = o.scopes, l = new yn(e, s), u = new pn(l), d = new xc(e, s, i, a, u), f = !!t.enableLegacyTypeScriptModuleInterop, p = null;
	return t.transforms.includes("imports") ? (p = new At(l, d, f, t, t.transforms.includes("typescript"), !!t.keepUnusedImports, u), p.preprocessTokens(), mn(d, c, p.getGlobalNames()), t.transforms.includes("typescript") && !t.keepUnusedImports && p.pruneTypeOnlyImports()) : t.transforms.includes("typescript") && !t.keepUnusedImports && mn(d, c, Xc(d)), {
		tokenProcessor: d,
		scopes: c,
		nameManager: l,
		importProcessor: p,
		helperManager: u
	};
}
//#endregion
//#region src/tier1/testgenOracle.generated.ts
var tl = [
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
], nl = [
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
		id: "nullread",
		classKeyPattern: "^runtime\\|nullread\\|",
		category: "semantic",
		route: "impl",
		hint: "nullread playbook (apply in order): 1) identify which receiver is null/undefined at the property access 2) add a guard or early return matching the frozen contract 3) ensure upstream builders initialize the object before use 4) do not weaken tests — make the implementation satisfy them"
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
		hint: "throw-mismatch playbook (apply in order): 1) read whether the test expects throw vs not.toThrow 2) throw on the exact contract edge (empty/null/invalid) named by the case 3) match error type/message only when the frozen suite asserts them 4) do not swallow errors the suite requires"
	}
];
function rl(e) {
	if (!e) return null;
	for (let t of nl) if (new RegExp(t.classKeyPattern).test(e)) return t;
	return null;
}
function il(e) {
	let t = rl(e);
	return t ? `Repair oracle [${t.id} | ${t.category}/${t.route}]: ${t.hint}` : "Repair oracle: no-handler — no enumerated strategy for this classKey; enumerate candidates bounded by the frozen contract.";
}
function al(e, t) {
	let n = (e) => new Set(e.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean)), r = n(e), i = n(t);
	if (!r.size || !i.size) return 0;
	let a = 0;
	for (let e of r) i.has(e) && a++;
	return a / (r.size + i.size - a);
}
function ol(e, t, n) {
	if (!e) return n ? al(n, t.family) * .3 : 0;
	let r = e.params.length === t.paramCount ? 1 : 1 - Math.min(1, Math.abs(e.params.length - t.paramCount) / 3), i = 0, a = Math.min(e.params.length, t.paramTypes.length);
	if (a > 0) {
		let n = 0;
		for (let r = 0; r < a; r++) {
			let i = e.params[r].toLowerCase().replace(/\s+/g, ""), a = t.paramTypes[r].toLowerCase().replace(/\s+/g, "");
			(i === a || i.includes(a) || a.includes(i)) && n++;
		}
		i = n / Math.max(e.params.length, t.paramTypes.length);
	} else e.params.length === 0 && t.paramCount === 0 && (i = 1);
	let o = e.returnType.toLowerCase().replace(/\s+/g, ""), s = t.returnType.toLowerCase().replace(/\s+/g, ""), c = o === s || o.includes(s) || s.includes(o) ? 1 : 0, l = Math.max(al(e.name, t.family), al(e.name, t.id), n ? al(n, t.family) : 0);
	return .35 * r + .3 * i + .15 * c + .2 * l;
}
function sl(e) {
	return Math.ceil(e.length / 4);
}
function cl(e) {
	if (!e) return !0;
	try {
		return rl(e) == null;
	} catch {
		return !0;
	}
}
function ll(e) {
	let t = (e.parts?.cases ?? []).map((e) => ({
		name: e.name,
		body: e.body.slice(0, 240)
	})), n = [];
	for (let t of e.stubs) {
		for (let e of t.content.matchAll(/export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*:\s*([^{;]+)/g)) n.push(`${e[1]}(${e[2]}): ${e[3].trim()}`);
		for (let e of t.content.matchAll(/export\s+class\s+([A-Za-z_$][\w$]*)/g)) n.push(`class ${e[1]}`);
		for (let e of t.content.matchAll(/export\s+interface\s+([A-Za-z_$][\w$]*)/g)) n.push(`interface ${e[1]}`);
		for (let e of t.content.matchAll(/export\s+type\s+([A-Za-z_$][\w$]*)\s*=\s*([^;]+);/g)) n.push(`type ${e[1]} = ${e[2].trim()}`);
		for (let e of t.content.matchAll(/export\s+const\s+([A-Za-z_$][\w$]*)\s*:\s*([^=]+)=/g)) n.push(`${e[1]}: ${e[2].trim()}`);
	}
	let r = e.signature?.name ?? e.feature.exports[0]?.symbol ?? e.target, i = tl.map((t) => ({
		id: t.id,
		family: t.family,
		body: t.body.replace(/SYM/g, r).slice(0, 200),
		score: ol(e.signature, t, r)
	})).filter((e) => e.score > .15).sort((e, t) => t.score - e.score).slice(0, 6), a = e.target.split("|")[0] ?? e.target, o = e.lessons.filter((t) => {
		let n = t.classKey.split("|")[0] ?? "";
		return n === a || t.classKey.startsWith(a) || a.startsWith(n) || al(t.classKey, e.target) > .2;
	}).slice(0, 8), s = [];
	for (let [t, n] of e.siblingParts) if (t !== e.feature.id) for (let r of n.cases) {
		let n = Math.max(al(r.name, e.target), al(r.clade?.family ?? "", e.target), r.clade?.branch === "freeform" ? .1 : .05);
		n < .12 || s.push({
			featureId: t,
			name: r.name,
			body: r.body.slice(0, 200),
			score: n
		});
	}
	s.sort((e, t) => t.score - e.score);
	let c = s.slice(0, 6), l = [
		"Superbuffer — verified correctness algorithms for similar structures.",
		"Enumerate idiopathic edge cases / apply the analogous strategy to THIS node.",
		""
	], u = sl(l.join("\n")), d = (e) => {
		let t = sl(e);
		return u + t > 1200 ? !1 : (l.push(e), u += t, !0);
	}, f = 0;
	if (n.length) {
		let e = n.slice(0, 8);
		d(`Stub signatures:\n${e.map((e) => `- ${e}`).join("\n")}`) && (f = e.length);
	}
	let p = [];
	for (let e of t) d(`Frozen case "${e.name}":\n${e.body}`) && p.push(e);
	let m = [];
	for (let e of i) d(`Clade template ${e.id} (${e.family}, score=${e.score.toFixed(2)}):\n${e.body}`) && m.push(e);
	let h = [];
	for (let e of o) d(`Lesson [${e.classKey}]: ${e.idiom} → ${e.resolution}`) && h.push(e);
	let g = [];
	for (let e of c) d(`Sibling ${e.featureId} "${e.name}":\n${e.body}`) && g.push(e);
	let _ = l.join("\n"), v = [...new Set(m.map((e) => e.family))], y = [...new Set(h.map((e) => (e.classKey.split("|")[0] ?? e.classKey).slice(0, 48)))], b = m.length ? `${m.length} templates [${v.join(", ")}]` : `${m.length} templates`, x = h.length ? `${h.length} lessons [${y.join(", ")}]` : `${h.length} lessons`, S = `superbuffer: assembled (${f} stubs, ${p.length} frozen, ${b}, ${x}, ${g.length} siblings) for "${e.target}"`;
	return {
		templates: m,
		lessons: h,
		siblingCases: g,
		frozenCases: p,
		stubSignatures: n,
		packedStubCount: f,
		approxTokens: u,
		promptBlock: _,
		logLine: S
	};
}
function ul(e) {
	return e.promptBlock;
}
function dl(e) {
	return e.cladeFamily && e.cladeFamily !== "freeform" ? `family:${e.cladeFamily}` : e.classKey ? `class:${e.classKey.split("|").slice(0, 2).join("|")}` : e.caseName ? `case:${e.caseName.toLowerCase().replace(/\s+/g, "-")}` : "freeform:unknown";
}
function fl(e) {
	return e >= 3;
}
function pl(e) {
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
function ml(e) {
	return e.source === "in-run-win" ? `clade-candidate: "${e.family}" (won ${e.wins} times this run)` : `clade-candidate: "${e.family}" (failed ${e.wins} consecutive runs)`;
}
function hl(e) {
	return `seam-dump: ${e.leftPath} ⨝ ${e.rightPath} · «${e.snippet}»`;
}
function gl(e) {
	let t = e.crashMessage.replace(/\s+/g, " ").trim().slice(0, 240);
	return [
		e.miss,
		`crash: ${t}`,
		...e.seams.map(hl)
	];
}
function _l(e, t) {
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
function vl(e, t) {
	let { firstLine: n, snippet: r } = _l(e, t);
	return `dropped — unparseable: ${n} at "${r}"`;
}
function yl(e) {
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
async function bl(e) {
	let t = globalThis.crypto?.subtle;
	if (!t) throw Error("crypto.subtle required for SET 34c spec hash");
	let n = await t.digest("SHA-256", new TextEncoder().encode(e));
	return [...new Uint8Array(n)].map((e) => e.toString(16).padStart(2, "0")).join("").slice(0, 8);
}
function xl(e, t) {
	return `spec: ${e} of encode output — ${t ? `matches run ${t}` : "NEW carve"}`;
}
function Sl(e, t) {
	return t?.length ? t.find((t) => t.hash === e)?.runId ?? null : null;
}
function Cl(e, t) {
	let n = (e, t) => t === 0 ? 0 : Math.round(100 * e / t), r = e, i = t;
	return `buffer had templates: ${r.cases} cases, ${r.filled} filled (${n(r.filled, r.cases)}%) · no templates: ${i.cases} cases, ${i.filled} filled (${n(i.filled, i.cases)}%)`;
}
function wl(e) {
	return `planner bypass: ${e} matching templates unused`;
}
function Tl(e, t = []) {
	if (!e.length) return 0;
	let n = /* @__PURE__ */ new Set();
	for (let r of tl) for (let i of e) {
		let e = ol(i.signature ? {
			name: i.signature.name,
			params: i.signature.params.map((e) => e.type),
			returnType: i.signature.returnType
		} : null, r, i.symbol), a = al(r.family, i.name) >= .25 || al(r.license, i.license) >= .25 || t.some((e) => al(r.license, e) >= .25);
		if (e > 0 || a) {
			n.add(r.id);
			break;
		}
	}
	return n.size;
}
//#endregion
//#region src/tier1/testExec.ts
var El = String.raw`
const __cases = [];
const __beforeEach = [];
const __afterEach = [];
const __names = [];
function describe(name, fn) { __names.push(name); try { fn(); } finally { __names.pop(); } }
describe.skip = () => {};
function it(name, fn) { __cases.push({ name: [...__names, name].join(' > '), fn }); }
it.skip = () => {};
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
    return f;
  },
};
`, Dl = String.raw`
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
function Ol(e, t) {
	try {
		return $c(t, { transforms: ["typescript", "imports"] }).code;
	} catch (t) {
		return `throw new Error(${JSON.stringify(`transpile ${e}: ${t instanceof Error ? t.message : String(t)}`)});`;
	}
}
function kl(e, t) {
	return `;(function(){ __register(${JSON.stringify(e)}, function (require, module, exports) {\n${t}\n}); })();`;
}
function Al(e, t) {
	let n = [], r = (e, t) => {
		let r = e.replace(/\.(ts|js)$/, "");
		n.push(kl(r, Ol(e, t)));
	};
	for (let t of e) r(t.path, t.content);
	r(t.path, t.content);
	let i = t.path.replace(/\.(ts|js)$/, "");
	return [
		"\"use strict\";",
		El,
		Dl,
		String.raw`
const __registry = new Map();
const __instances = new Map();
function __register(key, factory) { __registry.set(key, factory); }
function __require(from, spec) {
  const key = __resolve(from, spec);
  if (key === 'vitest') return { describe, it, test, expect, beforeEach, afterEach, vi };
  if (__instances.has(key)) return __instances.get(key).exports;
  const factory = __registry.get(key);
  if (!factory) throw new Error('unresolved import ' + spec + ' (from ' + from + ')');
  const module = { exports: {} };
  __instances.set(key, module);
  factory((s) => __require(key, s), module, module.exports);
  return module.exports;
}
`,
		n.join("\n"),
		String.raw`
globalThis.__RHA_RUN__ = async function () {
  const failures = [];
  try {
    __require('.', ${JSON.stringify("./" + i)});
  } catch (e) {
    return { total: 0, failures: [], crashed: e instanceof Error ? e.message : String(e) };
  }
  for (const c of __cases) {
    try {
      for (const b of __beforeEach) await b();
      await c.fn();
      for (const a of __afterEach) await a();
    } catch (e) {
      failures.push({ name: c.name, message: e instanceof Error ? e.message : String(e) });
    }
  }
  return { total: __cases.length, failures };
};
`
	].join("\n");
}
function jl(e) {
	try {
		return $c(e, { transforms: ["typescript", "imports"] }), null;
	} catch (e) {
		return e instanceof Error ? e.message : String(e);
	}
}
function Ml(e) {
	return e.flatMap((e) => {
		try {
			return $c(`async function __t() {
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
function Nl() {
	return async (e, t) => {
		let n = Al(e, t), r = globalThis;
		delete r.__RHA_RUN__;
		try {
			Function(n)();
		} catch (e) {
			return {
				total: 0,
				failures: [],
				crashed: e instanceof Error ? e.message : String(e)
			};
		}
		let i = r.__RHA_RUN__;
		if (!i) return {
			total: 0,
			failures: [],
			crashed: "program did not define __RHA_RUN__"
		};
		try {
			return await i();
		} finally {
			delete r.__RHA_RUN__;
		}
	};
}
function Pl(e, t) {
	let n = t.replace(/\.(ts|js)$/, ""), r = [], i = (e, t) => {
		let n = e.replace(/\.(ts|js)$/, "");
		r.push(kl(n, Ol(e, t)));
	};
	for (let t of e) i(t.path, t.content);
	let a = [
		"\"use strict\";",
		El,
		Dl,
		String.raw`
const __registry = new Map();
const __instances = new Map();
function __register(key, factory) { __registry.set(key, factory); }
function __require(from, spec) {
  const key = __resolve(from, spec);
  if (key === 'vitest') return { describe, it, test, expect, beforeEach, afterEach, vi };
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
		return e instanceof Error ? e.message : String(e);
	} finally {
		delete o.__RHA_PROBE__;
	}
}
function Fl(e, t) {
	if (/Invalid regular expression/i.test(e) && /Invalid regular expression/i.test(t)) return !0;
	let n = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(e), r = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(t);
	return n && r ? n[1] === r[1] : e.split("\n")[0].slice(0, 60) === t.split("\n")[0].slice(0, 60);
}
function Il(e) {
	for (let t of e) {
		if (/\.test\.(ts|js)$/.test(t.path)) continue;
		let n = Pl(e, t.path);
		if (n) return n;
	}
	return null;
}
function Ll(e, t) {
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
function Rl(e, t, n) {
	let r = [...e, t], i = /* @__PURE__ */ new Set(), a = (e) => {
		i.add(e.path);
		let t = Ll(r, e.path), a = Pl(t.length ? t : [e], e.path);
		if (a && Fl(a, n)) return !0;
		if (a != null && /^unresolved import /.test(a)) {
			let t = Pl(r, e.path);
			if (t && Fl(t, n)) return !0;
		}
		return !1;
	};
	for (let t of e) if (a(t)) return { file: t.path };
	if (a(t)) return { file: t.path };
	let o = r.map((e) => e.path), s = o.filter((e) => !i.has(e)), c = s.length ? s.join(", ") : "none (all probed clean)";
	return {
		file: null,
		miss: `attribution-miss: program crashed, ${i.size}/${o.length} probes clean — probe set diff: ${c}`
	};
}
function zl(e, t, n) {
	return Rl(e, t, n).file;
}
function Bl(e, t) {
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
function Vl(e) {
	let t = e.map((e) => `__register(${JSON.stringify(e.key)}, function (require, module, exports) {\n${e.js}\n});`).join("\n");
	return [
		"\"use strict\";",
		El,
		Dl,
		String.raw`
const __registry = new Map();
const __instances = new Map();
function __register(key, factory) { __registry.set(key, factory); }
`,
		t
	].join("\n");
}
function Hl(e, t, n, r) {
	let i = [...e, t];
	if (i.length < 2) return null;
	let a = i.map((e) => ({
		path: e.path,
		key: e.path.replace(/\.(ts|js)$/, ""),
		js: Ol(e.path, e.content)
	})), o = (e) => {
		try {
			return Function(Vl(e)), null;
		} catch (e) {
			return e instanceof Error ? e.message : String(e);
		}
	}, s = Bl(a, o);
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
		}), r = Pl(n, t.path);
		if (r && Fl(r, u)) return !1;
		let a = n.map((e) => ({
			path: e.path,
			key: e.path.replace(/\.(ts|js)$/, ""),
			js: Ol(e.path, e.content)
		})), s = o(a);
		return !(s && Fl(s, u));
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
function Ul(e, t, n) {
	let r = n?.radius ?? 120, i = n?.isolated !== !1, a = [...e, t];
	if (a.length < 2) return [];
	let o = a.map((e) => {
		let t = e.path.replace(/\.(ts|js)$/, ""), n = Ol(e.path, e.content);
		return i ? kl(t, n) : `__register(${JSON.stringify(t)}, function (require, module, exports) {\n${n}\n});`;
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
//#endregion
//#region src/tier1/substrate.ts
function Wl(e) {
	return e === "crash" || e === "duplicate-decl" || e === "regex-literal";
}
function Gl(e) {
	return ql("__suite__", e).classKey;
}
function Kl(e, t, n) {
	let r = e.detail.file;
	if (!r) return !1;
	let i = n ? [...t, n] : t, a = i.find((e) => e.path === r) ?? i.find((e) => Yl(e.path) === Yl(r));
	if (!a) return !1;
	let o = e.detail.symbol;
	return !o || RegExp(`\\b${o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(a.content);
}
function ql(e, t) {
	let n = t.split("\n")[0], r = /^unresolved import (.+?) \(from (.+?)\)$/.exec(n);
	if (r) return {
		kind: "unresolved-import",
		classKey: `unresolved-import|${r[1]}`,
		name: e,
		message: t,
		detail: {
			spec: r[1],
			importer: r[2]
		}
	};
	if (r = /^transpile ([^:]+):/.exec(n), r) return {
		kind: "transpile",
		classKey: `transpile|${r[1]}`,
		name: e,
		message: t,
		detail: { file: r[1] }
	};
	if (r = /expect\(\.\.\.\)\.((?:not\.)?[A-Za-z]+) failed/.exec(n), r) {
		let n = r[1], i = n.includes("toThrow") ? "throw-mismatch" : "assertion";
		return {
			kind: i,
			classKey: `${i}|${n}`,
			name: e,
			message: t,
			detail: { matcher: n }
		};
	}
	if (r = /^([A-Za-z_$][\w$]*) is not defined/.exec(n), r) return {
		kind: "undefined-symbol",
		classKey: `undefined-symbol|${r[1]}`,
		name: e,
		message: t,
		detail: { symbol: r[1] }
	};
	if (r = /([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*) is not a function/.exec(n), r) {
		let n = r[1].split(".").pop();
		return {
			kind: "is-not-a-function",
			classKey: `is-not-a-function|${n}`,
			name: e,
			message: t,
			detail: { symbol: n }
		};
	}
	return r = /Cannot read propert(?:y|ies) of (?:undefined|null) \(reading '([^']+)'\)/.exec(n), r ? {
		kind: "runtime",
		classKey: `runtime|nullread|${r[1]}`,
		name: e,
		message: t,
		detail: { symbol: r[1] }
	} : (r = /Identifier '([A-Za-z_$][\w$]*)' has already been declared/i.exec(n), r ? {
		kind: "duplicate-decl",
		classKey: `duplicate-decl|${r[1]}`,
		name: e,
		message: t,
		detail: { symbol: r[1] }
	} : /Invalid regular expression/i.test(n) ? {
		kind: "regex-literal",
		classKey: `regex-literal|${n.slice(0, 40)}`,
		name: e,
		message: t,
		detail: {}
	} : /Invalid or unexpected token|Unexpected token|Unexpected end of input|Unexpected identifier/i.test(n) ? {
		kind: "crash",
		classKey: `crash|token|${n.slice(0, 40)}`,
		name: e,
		message: t,
		detail: {}
	} : e === "__suite__" ? {
		kind: "crash",
		classKey: "crash|suite",
		name: e,
		message: t,
		detail: {}
	} : {
		kind: "runtime",
		classKey: `runtime|${n.slice(0, 40)}`,
		name: e,
		message: t,
		detail: {}
	});
}
var Jl = (e) => e.toLowerCase().replace(/[-_]/g, ""), Yl = (e) => e.replace(/\.(ts|js|mjs|cjs)$/, ""), Xl = (e) => e.replace(/\.(ts|js|mjs|cjs)$/, "");
function Zl(e, t) {
	let n = Xl(t);
	return e.find((e) => Yl(e.path) === n) ?? e.find((e) => e.path === t) ?? e.find((e) => Yl(e.path).endsWith(`/${n.split("/").pop()}`));
}
function Ql(e, t) {
	let n = Xl(e).split("/").slice(0, -1);
	if (n.join("/") === t.split("/").slice(0, -1).join("/")) return `./${t.split("/").pop()}`;
	let r = n.length;
	return `${"../".repeat(r)}${t}`;
}
function $l(e, t, n) {
	for (let r of ["'", "\""]) {
		let i = `from ${r}${t}${r}`;
		if (e.includes(i)) return e.split(i).join(`from ${r}${n}${r}`);
		let a = `import ${r}${t}${r}`;
		if (e.includes(a)) return e.split(a).join(`import ${r}${n}${r}`);
	}
	return null;
}
var eu = /* @__PURE__ */ new Set([
	"unresolved-import",
	"undefined-symbol",
	"regex-literal",
	"duplicate-decl",
	"transpile",
	"crash"
]);
function tu(e) {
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
function nu(e, t) {
	let n = RegExp(`export\\s+(?:default\\s+)?(?:async\\s+)?(?:function\\*?|class|const|let|var|type|interface|enum)\\s+${t}\\b`);
	for (let n of e.features) for (let e of n.exports) if (e.symbol === t) return e.file;
	for (let t of e.features) for (let e of t.stubs) if (n.test(e.content)) return e.path;
	return null;
}
function ru(e, t) {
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
function iu(e, t, n, r) {
	return RegExp(`import\\s*(?:type\\s*)?\\{[^}]*\\b${t}\\b[^}]*\\}\\s*from\\s*['"]${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}['"]`).test(e) ? r && !RegExp(`export\\s*\\{[^}]*\\b${t}\\b`).test(e) ? `export { ${t} };\n${e}` : e : r ? `export { ${t} } from '${n}';\n${e}` : `import { ${t} } from '${n}';\n${e}`;
}
function au(e, t, n, r) {
	if (!eu.has(e.kind)) return {
		fix: null,
		status: "no-handler",
		reason: `no mechanical handler for ${e.kind}`
	};
	let i = [...t, n];
	if (e.kind === "duplicate-decl" && e.detail.symbol) {
		let n = e.detail.symbol, i = t.filter((e) => tu(e.content).includes(n));
		if (i.length < 2) return {
			fix: null,
			status: "refused",
			reason: "identifier not declared in ≥2 modules"
		};
		let a = nu(r, n);
		if (!a) return {
			fix: null,
			status: "refused",
			reason: "no stub owner for identifier"
		};
		let o = Yl(a);
		if (!t.find((e) => Yl(e.path) === o || e.path === a)) return {
			fix: null,
			status: "refused",
			reason: "owner module not in artifact"
		};
		let s = [];
		for (let t of i) {
			if (Yl(t.path) === o) continue;
			let r = RegExp(`export\\s+(?:default\\s+)?(?:async\\s+)?(?:function\\*?|class|const|let|var)\\s+${n}\\b`).test(t.content), i = ru(t.content, n);
			if (i == null || i === t.content) return {
				fix: null,
				status: "refused",
				reason: "could not strip non-owner redeclaration"
			};
			let a = Ql(Yl(t.path), o), c = iu(i, n, a, r);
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
		let r = Jl(e.detail.spec.replace(/^(\.\.?\/)+/, "").replace(/\.(ts|js)$/, "").split("/").pop() ?? ""), a = t.map((e) => Yl(e.path)).filter((e) => Jl(e.split("/").pop() ?? "") === r);
		if (a.length !== 1) return {
			fix: null,
			status: "refused",
			reason: a.length === 0 ? "no matching export module" : "ambiguous export module"
		};
		let o = Zl(i, e.detail.importer) ?? (/\.test\b|tests?\//i.test(e.detail.importer) ? i.find((e) => /\.test\.(ts|js)$/.test(e.path) || e.path === n.path) : void 0);
		if (!o) return {
			fix: null,
			status: "refused",
			reason: "importer file not in artifact"
		};
		let s = Ql(Yl(o.path), a[0]), c = $l(o.content, e.detail.spec, s);
		return c == null || c === o.content ? {
			fix: null,
			status: "refused",
			reason: "import spec rewrite failed"
		} : {
			status: "fixed",
			fix: {
				path: o.path,
				content: c,
				note: `rewired import '${e.detail.spec}' → '${s}' in ${o.path}`,
				classKey: e.classKey
			}
		};
	}
	if (e.kind === "undefined-symbol" && e.detail.symbol) {
		let n = e.detail.symbol, r = t.filter((e) => RegExp(`export (?:async )?(?:function|class|const|interface|type|enum)\\s+${n}\\b`).test(e.content));
		if (r.length !== 1) return {
			fix: null,
			status: "refused",
			reason: r.length === 0 ? "symbol not exported uniquely" : "ambiguous exporter"
		};
		let i = Yl(r[0].path), a = t.filter((e) => e.path !== r[0].path && RegExp(`\\b${n}\\b`).test(e.content) && !RegExp(`import\\s*(?:type\\s*)?{[^}]*\\b${n}\\b[^}]*}`).test(e.content));
		if (a.length !== 1) return {
			fix: null,
			status: "refused",
			reason: a.length === 0 ? "no unique import site" : "ambiguous import site"
		};
		let o = a[0], s = Ql(Yl(o.path), i);
		return {
			status: "fixed",
			fix: {
				path: o.path,
				content: `import { ${n} } from '${s}';\n${o.content}`,
				note: `added missing import { ${n} } from '${s}' to ${o.path}`,
				classKey: e.classKey
			}
		};
	}
	if (e.kind === "regex-literal") {
		let t = i.find((t) => t.path === e.detail.file) ?? null;
		if (!t) return {
			fix: null,
			status: "refused",
			reason: "regex offender file not attributed"
		};
		let n = cu(t.content);
		if (n && jl(n) == null) return {
			status: "fixed",
			fix: {
				path: t.path,
				content: n,
				note: `appended missing '/' to unterminated regex literal in ${t.path}`,
				classKey: e.classKey
			}
		};
		let r = Ou(t.content, e.message);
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
			let n = Ou(t.content, r);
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
		let a = wu(t.content, r);
		if (a) return {
			status: "fixed",
			fix: {
				path: t.path,
				content: a.content,
				note: `parser-guided impl repair (${a.token}) in ${t.path}`,
				classKey: e.classKey
			}
		};
		let o = Ou(t.content, r);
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
function ou(e, t, n, r) {
	return au(e, t, n, r).fix;
}
function su(e) {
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
function cu(e) {
	let t = e.split("\n"), n = !1, r = t.map((e) => {
		if (!su(e)) return e;
		let t = e.replace(/\s+$/, "");
		return t.endsWith("/") ? e : (n = !0, `${t}/`);
	});
	return n ? r.join("\n") : null;
}
function lu(e) {
	return e.includes("expect(") ? Ml([{
		name: "_",
		body: e
	}]).length === 0 : !1;
}
function uu(e) {
	return e.replace(/[\u2018\u2019\u201A\u201B]/g, "'").replace(/[\u201C\u201D\u201E\u201F]/g, "\"");
}
function du(e) {
	return e.replace(/,(\s*[)\]}])/g, "$1");
}
function fu(e) {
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
function pu(e) {
	let t = uu(e), n = t === e ? "noop" : "quotes";
	if (lu(t) && t !== e) return {
		body: t,
		token: "quotes"
	};
	if (lu(t)) return {
		body: t,
		token: "already-clean"
	};
	let r = fu(t);
	r !== t && (t = r, n = "closers");
	let i = du(t);
	return i !== t && (t = i, n = "trailing-comma"), t = du(fu(t)), t !== e && lu(t) ? {
		body: t,
		token: n === "noop" ? "combined" : n
	} : null;
}
function mu(e, t) {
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
function hu(e, t, n, r) {
	return t < 0 || t > e.length ? null : n === "insert" ? r ? e.slice(0, t) + r + e.slice(t) : null : t >= e.length ? null : e.slice(0, t) + e.slice(t + 1);
}
function gu(e) {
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
function _u(e) {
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
function vu(e) {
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
function yu(e, t) {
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
function bu(e, t, n = 3) {
	if (lu(e)) return {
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
		let t = mu(e.lastErr, e.body), a = [];
		if (t) {
			if (t.expected) {
				let n = hu(e.body, t.offset, "insert", t.expected);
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
				let r = hu(e.body, t.offset, "insert", n);
				r && a.push({
					next: r,
					token: `insert:${n}`
				});
			}
			let n = hu(e.body, t.offset, "delete");
			n && a.push({
				next: n,
				token: "delete"
			}), a.push(...yu(e.body, t.offset));
		}
		for (let t of gu(e.body)) {
			let n = hu(e.body, t, "insert", ")");
			n && a.push({
				next: n,
				token: "insert:)-before-dot"
			});
		}
		let o = _u(e.body);
		o && a.push(o);
		let s = vu(e.body);
		s && a.push(s), a.push(...yu(e.body, null));
		let c = fu(du(e.body));
		c !== e.body && a.push({
			next: c,
			token: "balance"
		});
		for (let t of a) {
			if (i.has(t.next)) continue;
			if (i.add(t.next), lu(t.next)) return {
				body: t.next,
				token: t.token
			};
			let n = Ml([{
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
function xu(e, t) {
	let n = pu(e);
	if (n && n.token !== "already-clean" || n?.token === "already-clean") return {
		body: n.body,
		token: n.token,
		via: "mechanical"
	};
	let r = t ?? Ml([{
		name: "_",
		body: e
	}])[0]?.error;
	if (!r) return null;
	let i = bu(e, r);
	return i ? {
		body: i.body,
		token: i.token,
		via: "parser-guided"
	} : null;
}
function Su(e) {
	return jl(e) == null;
}
function Cu(e, t) {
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
function wu(e, t, n = 3) {
	if (Su(e)) return {
		content: e,
		token: "already-clean"
	};
	let r = uu(e);
	r = du(fu(r));
	let i = _u(r);
	if (i && (r = i.next), r !== e && Su(r)) return {
		content: r,
		token: "mechanical-prepass"
	};
	let a = jl(r) ?? t, o = [{
		content: r,
		depth: 0,
		lastErr: a
	}], s = /* @__PURE__ */ new Set([e, r]);
	for (; o.length;) {
		let e = o.shift();
		if (e.depth >= n) continue;
		let t = Cu(e.lastErr, e.content), r = [];
		if (t) {
			if (t.expected) {
				let n = hu(e.content, t.offset, "insert", t.expected);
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
				let i = hu(e.content, t.offset, "insert", n);
				i && r.push({
					next: i,
					token: `insert:${n}`
				});
			}
			let n = hu(e.content, t.offset, "delete");
			n && r.push({
				next: n,
				token: "delete"
			}), r.push(...yu(e.content, t.offset));
		}
		for (let t of gu(e.content)) {
			let n = hu(e.content, t, "insert", ")");
			n && r.push({
				next: n,
				token: "insert:)-before-dot"
			});
		}
		let i = _u(e.content);
		i && r.push(i);
		let a = vu(e.content);
		a && r.push(a);
		let c = fu(du(e.content));
		c !== e.content && r.push({
			next: c,
			token: "balance"
		});
		let l = cu(e.content);
		l && r.push({
			next: l,
			token: "regex-slash"
		});
		for (let t of r) {
			if (s.has(t.next)) continue;
			if (s.add(t.next), Su(t.next)) return {
				content: t.next,
				token: t.token
			};
			let n = jl(t.next);
			n && o.push({
				content: t.next,
				depth: e.depth + 1,
				lastErr: n
			});
		}
	}
	return null;
}
function Tu(e, t, n) {
	let r = /\.test\.(ts|js)$/.test(e) ? n : n.replace(/^transpile [^:]+:\s*/, ""), i = Ou(t, r), a = i?.content ?? t, o = wu(a, r), s = o && o.token !== "already-clean", c = s ? o.content : a, l = s ? i ? `delimiter+guided:${o.token}` : o.token : i ? `delimiter:${i.classKey}` : "";
	if (c === t && !i && !s) return null;
	let u = jl(c);
	if (u != null) {
		let e = Ou(c, u);
		e && e.content !== c && (c = e.content, l = l ? `${l}+delimiter:${e.classKey}` : `delimiter:${e.classKey}`);
	}
	return c === t ? null : {
		content: c,
		token: l || "delimiter"
	};
}
var Eu = null;
function Du(e) {
	Eu = e;
}
function Ou(e, t) {
	if (!Eu) return null;
	let n = Eu(e, t);
	return n ? {
		content: n.content,
		classKey: n.classKey
	} : null;
}
var ku = /^\s*(?:\d+[.)]\s+|[-*•]\s+)/, Au = /\b(?:computed(?:\s*styles?)?|getComputedStyle|viewport\s*[≥≤<>]=?\s*\d*|axe-core|axe\.run|focus\s*ring|\d+px(?:\s*(?:at|@|wide|breakpoint))?)\b/i, ju = [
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
function Mu(e) {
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
function Nu(e) {
	return !!(/`[^`]*<\/?[A-Za-z][^`]*>/.test(e) || /\b(?:returns?\s+(?:an?\s+)?HTML|innerHTML|outerHTML|textContent|markup|DOM\s+structure|className|data-[\w-]+)\b/i.test(e) || /\b(?:renders?|contains?|includes?)\s+[`'"<\w]/i.test(e));
}
function Pu(e, t) {
	let n = e.replace(ku, "").trim(), r = [];
	if (t === "computed-style") r.push(/(?:when\s+)?viewport\s*[≥≤<>]=?\s*\d+\s*px[^.;]*/i, /computed\s*styles?[^.;]*/i, /getComputedStyle[^.;]*/i, /focus\s*ring[^.;]*/i, /axe-core[^.;]*/i, /\d+px(?:\s*(?:at|@|wide|breakpoint)[^.;]*)?/i);
	else {
		let e = ju.find((e) => e.capability === t);
		e && r.push(e.re);
	}
	for (let e of r) {
		let t = e.exec(n);
		if (t) return t[0].trim().slice(0, 120);
	}
	return n.slice(0, 120);
}
function Fu(e, t) {
	let { plain: n, code: r } = Mu(e);
	return t.test(n) ? !0 : !r.trim() || !Au.test(e) ? !1 : t.test(n + " " + r) && Au.test(n + " " + r);
}
function Iu(e, t) {
	let n = t.trim();
	if (!n) return;
	let r = e.split(/\r?\n/);
	for (let e = 0; e < r.length; e++) {
		let t = r[e], i = t.replace(ku, "").trim();
		if (t.includes(n) || i === n || i.includes(n) || n.includes(i) && i.length >= 8) return e + 1;
	}
}
function Lu(e) {
	let t = [], n = e.split(/\r?\n/), r = n.length > 1;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (i.trim() && !(r && !ku.test(i))) for (let { capability: n, re: r } of ju) {
			if (!Fu(i, r)) continue;
			let a = i.trim().slice(0, 80);
			Nu(i) ? t.push({
				item: a,
				capability: n,
				line: e + 1,
				partial: !0,
				clause: Pu(i, n)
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
function Ru(e) {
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
function zu(e, t) {
	return e === t || Ru(e) === Ru(t);
}
function Bu(e) {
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
			return Ml([{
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
function Vu(e, t) {
	let n = Math.min(e.length, t.length), r = [], i = 0;
	for (let a = 0; a < n; a++) {
		let n = e[a], o = t[a], s = Bu(o.body);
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
function Hu(e, t, n = 200) {
	let r = /* @__PURE__ */ new Set(), i = [];
	for (let n of [...e, ...t]) {
		if (!n?.classKey || !n?.idiom) continue;
		let e = `${n.classKey}|${n.idiom}`;
		r.has(e) || (r.add(e), i.push(n));
	}
	return i.slice(0, n);
}
function Uu(e, t) {
	let n = new Set(t), r = new Set(t.map((e) => e.split("|")[0])), i = /* @__PURE__ */ new Set(), a = [];
	for (let t of e) {
		let e = n.has(t.classKey) || r.has(t.classKey.split("|")[0]), o = `${t.classKey}|${t.idiom}`;
		e && !i.has(o) && (i.add(o), a.push(t));
	}
	return a.slice(0, 12);
}
function Wu(e) {
	return e.length ? ["Checked idioms from prior runs (apply mechanically when they match — do not rediscover):", ...e.map((e) => `- ${e.idiom} → ${e.resolution}`)].join("\n") : "";
}
function Gu(e, t, n) {
	return {
		classKey: e,
		idiom: t.split("\n")[0].slice(0, 160),
		resolution: n.slice(0, 200),
		ts: (/* @__PURE__ */ new Date()).toISOString()
	};
}
var Ku = [
	"transpile",
	"duplicate-decl",
	"regex-literal",
	"crash",
	"unresolved-import",
	"undefined-symbol",
	"is-not-a-function",
	"runtime",
	"throw-mismatch",
	"assertion"
];
function qu(e) {
	if (!e.length) return [];
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.classKey, [...t.get(n.classKey) ?? [], n]);
	return [...t.values()].sort((e, t) => {
		let n = Ku.indexOf(e[0].kind), r = Ku.indexOf(t[0].kind);
		return n === r ? t.length - e.length : n - r;
	})[0];
}
//#endregion
//#region src/tier1/delimiterOracle.generated.ts
var Ju = [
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
function Yu(e) {
	if (!e) return null;
	for (let t of Ju) if (new RegExp(t.detectPattern).test(e)) return t;
	return null;
}
//#endregion
//#region src/tier1/delimiterOracle.ts
var Xu = 5;
function Zu(e) {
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
function Qu(e) {
	let t = e.split("\n"), n = !1, r = t.map((e) => {
		let t = $u(e);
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
function $u(e) {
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
function ed(e) {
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
function td(e) {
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
function nd(e) {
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
function rd(e, t) {
	return jl(e) == null ? t && /Invalid regular expression/i.test(t) && (e.split("\n").some(Zu) || /\/\[[^\]]*$/m.test(e)) ? 1 : 0 : 2;
}
function id(e, t) {
	let n = [], r = (t, r) => {
		t && t !== e && n.push({
			next: t,
			classKey: r
		});
	};
	r(Qu(e), "regex-literal"), r(cu(e), "regex-literal"), r(td(e), "quote"), r(ed(e), "block-comment"), r(fu(e), "balance"), r(nd(e), "brace");
	let i = jl(e);
	if (i) {
		let t = wu(e, i, 1);
		if (t && t.content !== e) {
			let e = Yu(i);
			r(t.content, `parser-guided:${e?.id ?? t.token}`);
		}
	} else if (t) {
		let n = wu(e, t, 1);
		n && n.content !== e && r(n.content, `parser-guided:${n.token}`);
	}
	return n;
}
function ad(e, t) {
	if (rd(e, t) === 0) return null;
	let n = e, r = 0, i = null;
	for (let e = 0; e < Xu; e++) {
		let e = rd(n, t);
		if (e === 0) break;
		let a = id(n, t), o = null, s = e;
		for (let e of a) {
			let n = rd(e.next, t);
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
Du(ad);
//#endregion
//#region src/tier1/clades.ts
var od = {
	roundtrip: "algebraic",
	idempotency: "algebraic",
	determinism: "algebraic",
	involution: "algebraic",
	commutativity: "algebraic",
	"throws-on-invalid": "contract",
	"rejects-empty": "contract",
	"null-safety": "contract",
	"uses-dep": "contract",
	"crud-lifecycle": "state",
	expiry: "state",
	"collision-uniqueness": "state",
	ordering: "state",
	"model-schema": "state",
	"empty-input": "representation",
	"boundary-values": "representation",
	unicode: "representation"
}, sd = "model-schema", cd = "uses-dep", ld = /^[A-Z][A-Za-z0-9_]*Model$/;
function ud(e) {
	return ld.test(e);
}
function dd(e) {
	return e.cladeFamily ? e.cladeFamily : ud(e.name) || e.symbol != null && ud(e.symbol) ? sd : e.kind === "integration" || e.source === "dep" || /^uses\s+/i.test(e.name) ? cd : null;
}
function fd(e, t) {
	return {
		branch: e.branch,
		family: e.family,
		bindings: { symbol: t }
	};
}
function pd(e, t) {
	let n = e.body, r = `${e.name} ${e.kind}`.toLowerCase(), i = t ? { symbol: t } : {};
	return ud(e.name) || e.clade?.family === "model-schema" ? {
		branch: "state",
		family: sd,
		bindings: i
	} : e.kind === "integration" || /^uses\s+/i.test(e.name) || e.clade?.family === "uses-dep" ? {
		branch: "contract",
		family: cd,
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
	} : od[e.clade?.family ?? ""] ? e.clade : {
		branch: "freeform",
		family: "freeform",
		bindings: i
	};
}
function md(e) {
	let t = e.clade ?? pd(e), n = t.bindings.symbol || "fn";
	switch (t.family) {
		case "rejects-empty": return `expect(() => ${n}('')).toThrow();`;
		case "roundtrip": return `expect(${n}(${n}('abc'))).toBe(${n}('abc'));`;
		case "determinism": return `expect(${n}(1, 2)).toBe(${n}(1, 2));`;
		case "throws-on-invalid": return `expect(() => ${n}(null as unknown as string)).toThrow();`;
		case "empty-input": return `expect(() => ${n}('')).toThrow();`;
		case sd: return `expect(() => new ${n}({})).not.toThrow();\nexpect(new ${n}({})).toBeInstanceOf(${n});`;
		case cd: return `expect(${n}).toBeDefined();\nexpect(typeof ${n}).toBe('function');`;
		default: return null;
	}
}
function hd(e) {
	let t = 0, n = 0;
	for (let r of e) (r.clade ?? pd(r)).branch === "freeform" ? n++ : t++;
	return {
		schemad: t,
		freeform: n
	};
}
var gd = "model-schema:*Model", _d = /case "([^"]+)"\s+(?:dropped|unfilled)/;
function vd(e) {
	if (!e?.length) return [];
	let t = [];
	for (let n of e) {
		let e = _d.exec(n);
		e && t.push(e[1]);
	}
	return t;
}
function yd(e) {
	return ud(e) ? gd : /^uses\s+/i.test(e) ? cd : e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "freeform";
}
function bd(e, t) {
	return !e || !t ? !1 : e === t || al(e, t) >= .5;
}
function xd(e) {
	let t = /* @__PURE__ */ new Map(), n = [];
	for (let r of e) if (r.projectId) {
		let e = t.get(r.projectId) ?? [];
		e.push(r), t.set(r.projectId, e);
	} else n.push(r);
	let r = [];
	for (let e of n) {
		let t = r.find((t) => bd(t[0].prompt, e.prompt));
		t ? t.push(e) : r.push([e]);
	}
	let i = [...t.values(), ...r];
	for (let e of i) e.sort((e, t) => (e.ts || "").localeCompare(t.ts || ""));
	return i;
}
function Sd(e, t = {}) {
	let n = t.minConsecutive ?? 3, r = [];
	for (let t of xd(e)) {
		if (t.length < n) continue;
		let e = t.map((e) => {
			let t = vd(e.problems), n = /* @__PURE__ */ new Map();
			for (let e of t) n.has(yd(e)) || n.set(yd(e), e);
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
			let c = a === gd;
			r.push(pl({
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
function Cd(e, t) {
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
function wd(e) {
	let t = /* @__PURE__ */ new Set(), n = /export\s+(?:async\s+)?(?:function|class|const|let|interface|type)\s+([A-Za-z_$][\w$]*)/g;
	for (let r of e.stubs) for (let e of r.content.matchAll(n)) t.add(e[1]);
	for (let n of e.exports) t.add(n.symbol);
	return [...t];
}
function Td(e, t) {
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
function Ed(e, t) {
	let n = [];
	for (let e of t.exports) {
		let r = ud(e.symbol) ? sd : void 0;
		n.push({
			name: e.symbol,
			kind: "behavior",
			license: e.symbol,
			source: "export",
			symbol: e.symbol,
			signature: Cd(t, e.symbol),
			cladeFamily: r
		});
	}
	let r = t.exports[0], i = r ? Cd(t, r.symbol) : null;
	for (let e of t.edgeCases) {
		let t = e.trim();
		t && n.push({
			name: t,
			kind: "edge",
			license: t,
			source: "edge",
			symbol: r?.symbol,
			signature: i,
			cladeFamily: dd({
				name: t,
				kind: "edge",
				source: "edge",
				symbol: r?.symbol
			}) ?? void 0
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
			cladeFamily: cd
		});
	}
	return {
		imports: Td(e, t),
		cases: n
	};
}
function Dd(e, t) {
	let n = wd(t);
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
		signature: Cd(t, i),
		cladeFamily: ud(i) ? sd : void 0
	};
	return {
		plan: {
			imports: e.imports,
			cases: [a, ...e.cases]
		},
		injected: a
	};
}
function Od(e, t) {
	let n = /* @__PURE__ */ new Set(/* @__PURE__ */ "expect.describe.it.test.beforeEach.afterEach.async.await.return.throw.new.typeof.instanceof.if.else.for.while.const.let.var.function.true.false.null.undefined.String.Number.Boolean.Array.Object.Error.Math.JSON.Promise.Date.toBe.toEqual.toThrow.toMatch.toContain.toBeTruthy.toBeFalsy.toBeNull.toBeUndefined.toBeDefined.toBeCloseTo.toHaveLength.toBeInstanceOf.toStrictEqual.not.resolves.rejects".split(".")), r = [], i = /(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(/g, a, o = /* @__PURE__ */ new Set();
	for (; a = i.exec(e);) {
		let e = a[1];
		n.has(e) || o.has(e) || (o.add(e), t.has(e) || r.push(`undeclared symbol "${e}" — not in wiring contract`));
	}
	return r;
}
function kd(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let t of e.imports) for (let e of t.symbols) n.add(e);
	for (let e of t.exports) n.add(e.symbol);
	for (let e of t.stubs) for (let t of e.content.matchAll(/export\s+(?:async\s+)?(?:function|class|const)\s+([A-Za-z_$][\w$]*)/g)) n.add(t[1]);
	return n;
}
//#endregion
//#region src/tier1/testgen.ts
function Ad(e, t) {
	return e.length === t.length && e.every((e, n) => {
		let r = e.replace(/\s+/g, ""), i = t[n].replace(/\s+/g, "");
		return r === i || r.startsWith(i) || i.startsWith(r);
	});
}
function jd(e, t, n) {
	if (e.license === "export" || e.license === "model-schema" || e.license === "uses-dep" || t.kind !== "edge" && t.source !== "edge") return !1;
	let r = e.license.toLowerCase();
	return t.license.toLowerCase().includes(r);
}
function Md(e) {
	let t = dd(e);
	return t !== "model-schema" && t !== "uses-dep" ? null : tl.find((e) => e.family === t) ?? null;
}
function Nd(e, t) {
	let n = Md(e);
	if (n) return n;
	if (e.kind === "integration") return null;
	for (let n of tl) if (jd(n, e, t)) {
		if (e.kind === "behavior" && e.signature) {
			let t = e.signature;
			if (t.params.length !== n.paramCount || !Ad(t.params.map((e) => e.type), n.paramTypes) || !t.returnType.replace(/\s+/g, "").startsWith(n.returnType.replace(/\s+/g, ""))) continue;
			return n;
		}
		if (e.kind === "edge" && jd(n, e, t) && n.license !== "export" && e.symbol && e.signature) {
			let t = e.signature;
			if (t.params.length === n.paramCount && Ad(t.params.map((e) => e.type), n.paramTypes)) return n;
		}
	}
	return null;
}
function Pd(e, t, n) {
	let r = [], i = [], a = [], o = 0;
	for (let n of e.cases) {
		let e = Nd(n, t);
		if (e && n.symbol) {
			let t = e.body.replace(/SYM/g, n.symbol);
			if (lu(t)) {
				r.push({
					name: n.name,
					kind: n.kind,
					body: t,
					clade: fd(e, n.symbol)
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
function Fd(e, t) {
	return `fill batch: targets [${e.map((e) => `"${e}"`).join(", ")}]${t ? ` (${t})` : ""}`;
}
function Id(e, t, n, r) {
	if (t <= 0) return `planned case "${e}" never drawn — dropped (plan exceeded fill budget)`;
	let i = [];
	return i.push(`${n} candidate batch${n === 1 ? "" : "es"}`), i.push(`${r} fallback batch${r === 1 ? "" : "es"}`), `planned case "${e}" unfilled after ${t} draw${t === 1 ? "" : "s"} (${i.join(" + ")}) — dropped`;
}
//#endregion
//#region src/tier1/fillRelay.ts
function Ld(e) {
	let t = 0;
	for (let n of e.irPartsByFeature.values()) t += n.cases.length;
	return {
		frozenCount: e.frozenByFeature.size,
		lessonCount: e.lessonKeys.size,
		siblingCaseCount: t
	};
}
function Rd(e, t) {
	return t.frozenCount > e.frozenCount || t.lessonCount > e.lessonCount || t.siblingCaseCount > e.siblingCaseCount;
}
function zd(e, t, n) {
	let r = n?.base ?? 2, i = n?.cap ?? 4, a = 0;
	for (let n of t) n.deps?.includes(e.id) && a++;
	return Math.min(i, r + a);
}
function Bd(e) {
	return `feature deferred to end-of-phase retry (${e.frozenCount} frozen exemplars, ${e.siblingCaseCount} sibling cases now available)`;
}
function Vd(e, t) {
	return `replan (substrate-anchored): ${e} cases (${t} templated)`;
}
function Hd(e) {
	return `metaloop 2: retrying [${e.join(", ")}] (deferred)`;
}
function Ud(e) {
	return `metaloop 3: bracket pass [${e.join(", ")}]`;
}
function Wd() {
	return "retry skipped: no new track to lay";
}
function Gd(e) {
	return `${e}: no-coverage (abandoned after metaloop 3)`;
}
function Kd(e, t) {
	return `${e}: uses ${t} — dependency uncovered`;
}
function qd(e) {
	return `${e} feature${e === 1 ? "" : "s"} uncovered`;
}
function Jd(e, t) {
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
var Yd = [
	.3,
	.7,
	1
];
function Xd(e) {
	if (!e.length) throw Error("permutation-select: no candidates");
	return {
		picked: [...e].sort((e, t) => t.score === e.score ? e.findings === t.findings ? e.temp - t.temp : e.findings - t.findings : t.score - e.score)[0],
		candidates: e
	};
}
function Zd(e) {
	let t = e.picked.label ?? `${e.picked.score}`;
	return `permutation-select: ${e.candidates.length} candidates, picked t=${e.picked.temp} (${t})`;
}
//#endregion
//#region src/tier1/runner.ts
function Qd(e) {
	return e.map((e) => {
		let t = ql(e.name, e.errors[0] ?? "").classKey;
		return {
			...e,
			errors: [il(t), ...e.errors]
		};
	});
}
var $d = {
	gateRounds: 3,
	irAttempts: 2,
	maxPasses: 8,
	stallLimit: 2,
	progressStall: 4
}, ef = [
	void 0,
	.5,
	.75,
	1
];
async function tf(e) {
	let t = {
		...$d,
		...e.gates
	}, n = Date.now(), r = {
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
		bugsObserved: 0,
		bugsPatched: 0,
		bugsRemaining: 0,
		artifactFaults: 0,
		artifactFaultsRemaining: 0,
		artifactFaultsAffectedFeatures: 0
	}, i = [], a = [], o = [], s = [], c = {
		cases: 0,
		filled: 0
	}, l = {
		cases: 0,
		filled: 0
	}, u = (e, t) => {
		let n = e ? c : l;
		n.cases++, t && n.filled++;
	}, d = 0, f = 0, p = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Set(), T = () => {
		if (e.isCancelled?.()) throw Error("cancelled by user");
	}, E = (t, i, o) => {
		let s = {
			ts: (/* @__PURE__ */ new Date()).toISOString(),
			phase: t,
			featureId: i,
			message: o
		};
		a.push(s), e.onEvent?.(s), e.onMetrics?.({
			...r,
			passesPerFeature: { ...r.passesPerFeature },
			elapsedMs: Date.now() - n
		});
	}, D = (e, t, n) => {
		for (let r of n) s.push(r), E(e, t, r);
	}, te = e.rawPrompt ?? e.prompt, re = (e) => e == null ? "" : ` (line ${e})`;
	for (let e of Lu(te)) o.push(e), e.partial ? E("encode", null, `partially deferred: ${e.clause ?? e.item}${re(e.line)} — ${e.capability} (0 tok)`) : E("encode", null, `deferred: "${e.item}" requires ${e.capability} — out of Tier 1 scope${re(e.line)}`);
	E("encode", null, "encoding prompt into feature-coded spec");
	let O = await e.llm.encodeFeatures(e.encodePrompt ?? e.prompt, void 0, { temperature: 0 });
	_(O), y(O);
	let k = x(O);
	for (let n = 0; k.length && n < t.gateRounds; n++) {
		let t = b(k, O.features.map((e) => e.id));
		if (!t.length) break;
		E("gate", null, `round ${n + 1}: repairing ${t.join(", ")} (${k.length} problems)`);
		let r = await e.llm.repairFeatures(O, t, k);
		for (let e of r) {
			let t = O.features.findIndex((t) => t.id === e.id);
			t >= 0 && (O.features[t] = e);
		}
		_(O), y(O), k = x(O);
	}
	E("gate", null, k.length ? `spec gate exhausted with ${k.length} unresolved problems` : "spec gate clean");
	{
		let t = await bl(yl(O));
		D("encode", null, [xl(t, Sl(t, e.priorSpecHashes))]);
	}
	let A = m(O.features), ie = [], ae = /* @__PURE__ */ new Map(), oe = /* @__PURE__ */ new Map(), j = new Set((e.lessons ?? []).map((e) => e.classKey)), se = e.onLesson, M = (e) => {
		j.add(e.classKey), se?.(e);
	};
	e = {
		...e,
		onLesson: M
	};
	let N = async (n, a) => {
		let s = null, c, l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = Ed(O, n), g = Dd(h, n);
		h = g.plan, g.injected && E("ir", n.id, `plan: injected class-anchor case "${g.injected.name}" (from owned stub)`);
		let _ = [];
		for (let e of h.cases) {
			let t = Lu(e.license).map((t) => {
				let n = Iu(te, e.license), r = {
					...t,
					item: e.license.slice(0, 80)
				};
				return n == null ? delete r.line : r.line = n, r;
			}), r = t.filter((e) => !e.partial), i = t.filter((e) => e.partial);
			if (r.length) {
				for (let e of r) o.push(e), E("ir", n.id, `deferred: "${e.item}" requires ${e.capability} — out of Tier 1 scope${re(e.line)}`);
				k.push(`${n.id}: case "${e.name}" deferred — requires ${r[0].capability}`);
				continue;
			}
			for (let e of i) o.push(e), E("ir", n.id, `partially deferred: ${e.clause ?? e.item}${re(e.line)}`);
			_.push(e);
		}
		if (h = {
			...h,
			cases: _
		}, !h.cases.length) return k.push(`${n.id}: abandoned — all planned cases deferred (out of Tier 1 scope)`), E("ir", n.id, "abandoned — all planned cases deferred"), {
			status: "skipped",
			reason: "all planned cases out-of-scope"
		};
		let v = Pd(h, n.edgeCases);
		r.templatedCases += v.templated, E("ir", n.id, `plan: ${h.cases.length} cases (${v.templated} substrate-templated, ${v.holes.length} model draws)`);
		for (let e of v.events) E("ir", n.id, e);
		if (v.templated === 0) {
			let e = Tl(h.cases, n.edgeCases);
			e >= 1 && D("ir", n.id, [wl(e)]);
		}
		for (let t of h.cases) i.push({
			caseName: t.name,
			kind: t.kind,
			license: t.license,
			source: t.source,
			featureId: n.id,
			featureDescription: n.description,
			prompt: e.prompt
		});
		let y = {
			imports: h.imports.map((e) => ({
				...e,
				symbols: [...e.symbols]
			})),
			cases: v.cases.map((e) => ({ ...e }))
		}, b = kd(h, n), x = zd(n, A), C = 0;
		for (; C < x;) {
			if (C++, C > 1) {
				let e = Dd(Ed(O, n), n), t = e.plan.cases.filter((t) => _.some((e) => e.name === t.name) || t.name === e.injected?.name), i = {
					...e.plan,
					cases: t
				}, a = Pd(i, n.edgeCases), o = Math.max(0, a.templated - v.templated);
				r.templatedCases += o, h = i, v = a, b = kd(h, n);
				for (let e of a.cases) y.cases.some((t) => zu(t.name, e.name)) || y.cases.push({ ...e });
				E("ir", n.id, Vd(i.cases.length, a.templated));
			}
			let t = v.holes.filter((e) => !y.cases.some((t) => zu(t.name, e.name)));
			for (let i = 0; i < t.length; i += 3) {
				T();
				let a = t.slice(i, i + 3);
				for (let e of a) u.set(e.name, (u.get(e.name) ?? 0) + 1);
				E("ir", n.id, Fd(a.map((e) => e.name)));
				let o = "";
				{
					let t = a.find((e) => !e.signature || e.kind === "edge");
					if (t) {
						let i = ll({
							spec: O,
							feature: n,
							parts: y,
							stubs: n.stubs,
							lessons: e.lessons ?? [],
							siblingParts: oe,
							target: t.name,
							signature: t.signature ? {
								name: t.signature.name,
								params: t.signature.params.map((e) => e.type),
								returnType: t.signature.returnType
							} : null
						});
						E("ir", n.id, i.logLine), o = ul(i), r.superbufferDraws++, i.templates.length;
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
					r.permBatches++;
					for (let i = 0; i < Yd.length; i++) {
						let o = Yd[i];
						T(), r.permutationDraws++, r.permCandidates++, r.irGenAttempts++;
						for (let e of a) l.set(e.name, (l.get(e.name) ?? 0) + 1);
						let c = await e.llm.fixTestCases(O, n, s, [], y.imports, {
							temperature: o,
							candidate: {
								n: i + 1,
								k: Yd.length
							}
						}), u = Vu(a.map((e) => ({
							name: e.name,
							kind: e.kind
						})), c.cases);
						r.mechanicalFixes += u.unwrapFixes;
						let d = 0, f = 0, p = [];
						for (let t = 0; t < u.cases.length; t++) {
							let i = u.cases[t], o = a[t], s = i.body, c = Ml([{
								name: o.name,
								body: s
							}])[0];
							if (c) {
								let t = xu(s, c.error);
								t && (s = t.body, r.mechanicalFixes++, e.onLesson?.(Gu(`ir-syntax|${t.token}`, c.error, `${t.via} repair of case body (${t.token})`)), E("ir", n.id, `case "${o.name}" healed via ${t.via} (${t.token}, 0 tok)`));
							}
							if (Od(s, b).length || !lu(s)) {
								f++;
								continue;
							}
							d++, p.push({
								name: o.name,
								kind: o.kind,
								body: s,
								clade: pd({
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
						let i = Xd(t);
						if (r.permutationWins++, i.picked.score > 0 && r.permImproved++, o && i.picked.score > 0) {
							r.superbufferWins++;
							let t = dl({ caseName: a[0]?.name }), o = (p.get(t) ?? 0) + 1;
							if (p.set(t, o), fl(o)) {
								let r = pl({
									patternKey: t,
									featureId: n.id,
									wins: o,
									stubSketch: n.stubs[0]?.content,
									caseBody: i.picked.value[0]?.body,
									source: "in-run-win"
								});
								E("ir", n.id, ml(r)), e.onCladeCandidate?.(r);
							}
						}
						if (E("ir", n.id, Zd(i)), i.picked.score > 0) {
							for (let e of i.picked.value) y.cases.some((t) => zu(t.name, e.name)) || (y.cases.push(e), E("ir", n.id, `case "${e.name}" filled by model`));
							for (let e of a) {
								if (y.cases.some((t) => zu(t.name, e.name))) continue;
								let t = md({
									name: e.name,
									kind: e.kind,
									body: "",
									clade: pd({
										name: e.name,
										kind: e.kind,
										body: ""
									}, e.symbol)
								});
								if (t && lu(t) && !Od(t, b).length) {
									y.cases.push({
										name: e.name,
										kind: e.kind,
										body: t,
										clade: pd({
											name: e.name,
											kind: e.kind,
											body: t
										}, e.symbol)
									}), r.mechanicalFixes++, E("ir", n.id, `case "${e.name}" rebound via clade (0 tok)`);
									continue;
								}
								let i = vl("unparseable", "");
								k.push(`${n.id}: case "${e.name}" ${i} (coverage reduced)`), E("ir", n.id, `case "${e.name}" ${i} (coverage reduced)`);
							}
						}
					}
				} catch (e) {
					E("ir", n.id, `per-case fill failed for [${a.map((e) => `"${e.name}"`).join(", ")}]: ${e instanceof Error ? e.message : String(e)}`);
				}
			}
			if (y.cases.length > 0) break;
		}
		let w = new Set(y.cases.map((e) => e.name)), ee = h.cases.filter((e) => !w.has(e.name)), se = null;
		if (ee.length) {
			E("ir", n.id, Fd(ee.map((e) => e.name), "fallback"));
			for (let e of ee) m.set(e.name, (m.get(e.name) ?? 0) + 1);
			for (let i = 0; i < t.irAttempts; i++) {
				T();
				for (let e of ee) l.set(e.name, (l.get(e.name) ?? 0) + 1);
				let t = await e.llm.generateTests(O, n, `Plan-bound fallback. Required cases: ${h.cases.map((e) => `${e.kind}:${e.name}`).join(", ")}`, { attempt: i + 1 });
				if (t.parts?.cases.length) {
					for (let e of t.parts.cases) {
						let t = h.cases.find((t) => zu(t.name, e.name));
						if (!t) continue;
						let n = e.body, i = Bu(n);
						i.unwrapped && (n = i.body, r.mechanicalFixes++), lu(n) && (Od(n, b).length || w.has(t.name) || (y.cases.push({
							...e,
							name: t.name,
							kind: t.kind,
							body: n
						}), w.add(t.name)));
					}
					if (t.parts.imports.length && (y.imports = h.imports), !h.cases.some((e) => !w.has(e.name))) break;
				} else if (t.content && !S(t.content).length && !jl(t.content)) {
					se = t.content;
					break;
				}
				if (!ee.some((e) => !w.has(e.name))) break;
			}
		}
		if (se) return ie.push({
			path: n.testFile,
			content: se
		}), ae.set(n.id, se), E("ir", n.id, `frozen suite ${n.testFile} (fixture fallback)`), { status: "frozen" };
		let M = Ml(y.cases);
		if (M.length) {
			E("ir", n.id, `syntax — ${M.length} broken case(s) pinpointed`);
			for (let t of M) {
				let i = y.cases.findIndex((e) => zu(e.name, t.name));
				if (i < 0) continue;
				let a = xu(y.cases[i].body, t.error);
				a && (y.cases[i] = {
					...y.cases[i],
					body: a.body
				}, r.mechanicalFixes++, e.onLesson?.(Gu(`ir-syntax|${a.token}`, t.error, `${a.via} repair of case body (${a.token})`)), E("ir", n.id, `case "${t.name}" healed via ${a.via} (${a.token}, 0 tok)`));
			}
			if (M = Ml(y.cases), M.length) for (let t = 0; t < 2 && M.length; t++) {
				T();
				try {
					let i = M.map((e) => {
						let t = y.cases.find((t) => zu(t.name, e.name));
						return {
							name: t.name,
							kind: t.kind,
							errors: [e.error]
						};
					});
					for (let e of i) l.set(e.name, (l.get(e.name) ?? 0) + 1), m.set(e.name, (m.get(e.name) ?? 0) + 1);
					let a = await e.llm.fixTestCases(O, n, i, [], y.imports, {
						temperature: ef[Math.min(t + 1, ef.length - 1)],
						attempt: t + 1
					});
					r.irGenAttempts++;
					let o = Vu(i, a.cases);
					r.mechanicalFixes += o.unwrapFixes;
					for (let e = 0; e < o.cases.length; e++) {
						let t = o.cases[e], n = y.cases.findIndex((t) => zu(t.name, i[e].name));
						n < 0 || lu(t.body) && !Od(t.body, b).length && (y.cases[n] = {
							...y.cases[n],
							name: i[e].name,
							body: t.body
						});
					}
				} catch {}
				M = Ml(y.cases);
			}
			if (M.length) {
				let e = new Set(M.map((e) => e.name)), t = y.cases.filter((t) => !e.has(t.name) && lu(t.body));
				if (t.length >= 1) {
					for (let e of M) {
						let t = y.cases.find((t) => zu(t.name, e.name))?.body ?? "", r = vl(e.error, t);
						k.push(`${n.id}: case "${e.name}" ${r} (coverage reduced)`), E("ir", n.id, `case "${e.name}" ${r} (coverage reduced)`);
					}
					y = {
						...y,
						cases: t
					};
				}
			}
		}
		for (let e of h.cases.filter((e) => !y.cases.some((t) => t.name === e.name))) {
			let t = Id(e.name, l.get(e.name) ?? 0, u.get(e.name) ?? 0, m.get(e.name) ?? 0);
			k.push(`${n.id}: ${t}`), E("ir", n.id, t);
		}
		if (!y.cases.length) {
			let e = Ld({
				frozenByFeature: ae,
				lessonKeys: j,
				irPartsByFeature: oe
			});
			return E("ir", n.id, Bd({
				frozenCount: e.frozenCount,
				siblingCaseCount: e.siblingCaseCount
			})), {
				status: "deferred",
				reason: `fill exhaustion (cycles=${C}, floor=${x}, metaloop=${a})`
			};
		}
		let N = ne(n, y.imports, y.cases), P = S(N), F = P.length ? null : jl(N);
		if (!P.length && F) {
			let e = ad(N, F);
			e && !jl(e.content) && (N = e.content, F = null, r.mechanicalFixes++, E("ir", n.id, `pre-freeze delimiter oracle heal (${e.classKey}, ${e.edits} edit${e.edits === 1 ? "" : "s"}, 0 tok)`));
		}
		if (P.length || F) {
			let e = Ld({
				frozenByFeature: ae,
				lessonKeys: j,
				irPartsByFeature: oe
			});
			return E("ir", n.id, `IR suite invalid (${P.length || 1} shape/syntax finding) — ${Bd({
				frozenCount: e.frozenCount,
				siblingCaseCount: e.siblingCaseCount
			})}`), {
				status: "deferred",
				reason: "suite failed validation"
			};
		}
		s = N, c = {
			...y,
			cases: y.cases.map((e) => ({
				...e,
				clade: e.clade ?? pd(e)
			}))
		};
		let ce = hd(c.cases);
		return d += ce.schemad, f += ce.freeform, r.cladeRatio = `${d}:${f}`, ie.push({
			path: n.testFile,
			content: s
		}), ae.set(n.id, s), c && oe.set(n.id, c), E("ir", n.id, `frozen suite ${n.testFile} (clades ${ce.schemad}:${ce.freeform}; aggregate ${r.cladeRatio})`), { status: "frozen" };
	}, P = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Map(), ce = (e) => {
		let t = (P.get(e) ?? 0) + 1;
		return P.set(e, t), t;
	}, le = (e) => {
		F.set(e, Ld({
			frozenByFeature: ae,
			lessonKeys: j,
			irPartsByFeature: oe
		}));
	}, ue = (e) => {
		let t = F.get(e);
		return !t || Rd(t, Ld({
			frozenByFeature: ae,
			lessonKeys: j,
			irPartsByFeature: oe
		}));
	}, de = [];
	for (let e of A) T(), ce(e.id), le(e.id), (await N(e, 1)).status === "deferred" && de.push(e.id);
	let fe = [];
	if (de.length) {
		let e = Jd(de, O.features);
		E("ir", null, Hd(e));
		for (let t of e) {
			T();
			let e = A.find((e) => e.id === t);
			if (e) {
				if (!ue(t)) {
					E("ir", t, Wd()), fe.push(t);
					continue;
				}
				ce(t), le(t), (await N(e, 2)).status !== "frozen" && fe.push(t);
			}
		}
	}
	let pe = [];
	if (fe.length) {
		let e = Jd(fe, O.features);
		E("ir", null, Ud(e));
		for (let t of e) {
			T();
			let e = A.find((e) => e.id === t);
			if (!e) {
				pe.push(t);
				continue;
			}
			if (!ue(t)) {
				E("ir", t, Wd()), pe.push(t);
				continue;
			}
			ce(t), le(t), (await N(e, 3)).status !== "frozen" && pe.push(t);
		}
	}
	for (let e of pe) {
		k.some((t) => t.startsWith(`${e}: no-coverage`)) || k.push(Gd(e)), E("ir", e, "no-coverage — abandoned after metaloop 3");
		for (let t of O.features) {
			if (!t.deps.includes(e)) continue;
			let n = Kd(t.id, e);
			k.some((e) => e === n) || k.push(n), E("ir", t.id, `uses ${e} — dependency uncovered`);
		}
	}
	let I = /* @__PURE__ */ new Map();
	for (let t of A) {
		T();
		let n = ae.get(t.id);
		if (n == null) continue;
		let r = t.deps.flatMap((e) => O.features.find((t) => t.id === e)?.files ?? []).map((e) => I.get(e)).filter((e) => e != null), i = await e.llm.generateImplementation(O, t, n, r), a = g(i, t);
		a.length && E("build", t.id, `boundary violations dropped: ${a.join("; ")}`);
		for (let e of i) t.files.includes(e.path) && I.set(e.path, e);
		E("build", t.id, `built ${t.files.filter((e) => I.has(e)).length}/${t.files.length} owned files`);
	}
	let me = () => {
		let e = [];
		for (let t of A) for (let n of t.stubs) e.push(I.get(n.path) ?? n);
		return e;
	}, he = (e) => e.deps.flatMap((e) => O.features.find((t) => t.id === e)?.files ?? []).map((e) => I.get(e)).filter((e) => e != null);
	if (e.runSuite) {
		let n = /* @__PURE__ */ new Map(), i = (e, t) => e[0]?.crash ? `suite crashed: ${e[0].message.slice(0, 160)}` : `${t - e.length}/${t} passing`, a = (e, t, n) => (t.crashed ? [{
			name: "__suite__",
			message: t.crashed,
			crash: !0
		}] : t.failures.map((e) => ({
			name: e.name,
			message: e.message
		}))).map((t) => {
			let r = ql(t.name, t.message), i = "crash" in t && !!t.crash;
			if (i && !r.detail.file) {
				let i = Rl(me(), {
					path: e.testFile,
					content: n
				}, t.message);
				if (i.file) r.detail.file = i.file;
				else if (i.miss) {
					let a = Ul(me(), {
						path: e.testFile,
						content: n
					});
					D("rha", e.id, gl({
						miss: i.miss,
						crashMessage: t.message,
						seams: a
					}));
					let o = Hl(me(), {
						path: e.testFile,
						content: n
					}, t.message, null);
					o && (E("rha", e.id, o.event), o.pair && (r.detail.file = o.pair[0]));
				}
			}
			return {
				...t,
				crash: i,
				cls: r
			};
		}), o = (e, t, n) => {
			for (let i of e) {
				if (i.path === n) {
					ae.set(t, i.content);
					let e = ie.findIndex((e) => e.path === n);
					e >= 0 && (ie[e] = {
						path: n,
						content: i.content
					});
				} else I.set(i.path, {
					path: i.path,
					content: i.content
				});
				r.mechanicalFixes++, r.substrateFixes++;
			}
		}, s = (t, n, r, i) => {
			let a = {
				path: n,
				content: r
			}, s = Hl(me(), a, i, ad);
			if (!s || (E("rha", t, s.event), !s.fixes || !s.fixes.length)) return !1;
			let c = `boundary-fault|${s.pair ? s.pair.join("⨝") : ""}`;
			return o(s.fixes.map((e) => ({
				...e,
				classKey: c
			})), t, n), E("rha", t, `substrate: ${c} → fixed (0 tok)`), e.onLesson?.(Gu(c, i, `boundary seam-heal ${s.pair?.join(" ⨝ ") ?? ""}`)), !0;
		}, c = (e) => {
			let t = 0;
			for (let [r, i] of [...n]) {
				if (i.sig !== e) continue;
				n.delete(r);
				let a = k.findIndex((e) => e === `${r}: crash|unattributed`);
				a >= 0 && k.splice(a, 1), E("auth", r, `unparked — delimiter oracle cleared ${e}`), t++;
			}
			return t;
		}, l = (e, t, n, r) => {
			let i = 0;
			for (let n of e) {
				if (n === t) continue;
				let e = A.find((e) => e.id === n), a = e ? ae.get(n) : void 0;
				if (!e || a == null) continue;
				let s = ad(a, r);
				s && (o([{
					path: e.testFile,
					content: s.content,
					note: `propagated frozen-suite spot-heal (${s.classKey}) to ${e.testFile}`,
					classKey: `regex-literal|${r.slice(0, 40)}`
				}], n, e.testFile), E("rha", n, `frozen-suite spot-heal: ${e.testFile} (delimiter:${s.classKey}, ${s.edits} edit${s.edits === 1 ? "" : "s"}, 0 tok)`), E("ir", n, "suite re-frozen after quarantine spot-heal — parses clean"), i++);
			}
			return i;
		}, d = async (t, n) => {
			let i = n[0], a = A.find((e) => e.id === i), u = a ? ae.get(a.id) : void 0;
			if (!a || u == null) return !1;
			let d = await e.runSuite(me(), {
				path: a.testFile,
				content: u
			});
			if (!d.crashed) return !1;
			let f = ql("__suite__", d.crashed);
			if (!f.detail.file) {
				let e = Rl(me(), {
					path: a.testFile,
					content: u
				}, d.crashed);
				if (e.file) f.detail.file = e.file;
				else if (e.miss) {
					let n = Ul(me(), {
						path: a.testFile,
						content: u
					});
					if (D("rha", null, gl({
						miss: e.miss,
						crashMessage: d.crashed,
						seams: n
					})), s(a.id, a.testFile, u, d.crashed)) return c(t), !0;
				}
			}
			let p = {
				path: a.testFile,
				content: u
			};
			r.substrateAttempts++;
			let m = au(f, me(), p, O), h;
			if (m.status === "fixed" && m.fix) h = m.fixes?.length ? m.fixes : [m.fix];
			else {
				m.status === "refused" ? r.substrateRefusals++ : m.status === "no-handler" && r.substrateNoHandler++;
				let e = [{
					path: a.testFile,
					content: u
				}];
				if (f.detail.file && f.detail.file !== a.testFile) {
					let t = me().find((e) => e.path === f.detail.file);
					t && e.push({
						path: t.path,
						content: t.content
					});
				}
				let t = [];
				for (let n of e) {
					let e = ad(n.content, d.crashed);
					e && e.content !== n.content && t.push({
						path: n.path,
						content: e.content,
						note: `delimiter oracle last-sweep (${e.classKey}, ${e.edits} edit${e.edits === 1 ? "" : "s"}) on ${n.path}`,
						classKey: f.classKey
					});
				}
				if (!t.length) return E("rha", null, `crash quarantine diagnosis: ${f.classKey} → ${m.status}(${m.reason ?? ""})`), !1;
				h = t;
			}
			if (f.kind === "duplicate-decl" || f.kind === "regex-literal" || f.kind === "transpile" || f.kind === "crash") {
				let e = me().map((e) => {
					let t = h.find((t) => t.path === e.path);
					return t ? {
						path: e.path,
						content: t.content
					} : e;
				});
				for (let t of h) e.some((e) => e.path === t.path) || (e = [...e, {
					path: t.path,
					content: t.content
				}]);
				let t = !1;
				if (f.kind === "duplicate-decl") {
					let n = Il(e);
					n && /has already been declared/i.test(n) && (t = !0);
					for (let n of h) if (n.path !== a.testFile && Pl(e, n.path)) {
						t = !0;
						break;
					}
				} else for (let n of h) if (n.path !== a.testFile && Pl(e, n.path)) {
					t = !0;
					break;
				}
				if (t) return r.substrateRefusals++, E("rha", null, `crash quarantine diagnosis: ${f.classKey} → refused(probe-failed)`), !1;
			}
			o(h, a.id, a.testFile);
			let g = h.find((e) => e.path === a.testFile), _ = g != null;
			_ && (E("rha", a.id, `frozen-suite spot-heal: ${a.testFile} (delimiter:${f.classKey.split("|")[0]}, 0 tok)`), E("ir", a.id, "suite re-frozen after quarantine spot-heal — parses clean"));
			for (let t of h) e.onLesson?.(Gu(t.classKey, f.message, t.note));
			return E("rha", null, `crash quarantine diagnosis: ${f.classKey} → fixed (0 tok)`), _ && l(n, a.id, g, d.crashed), c(t), !0;
		}, f = async () => {
			let t = /* @__PURE__ */ new Map();
			for (let n of A) {
				let r = ae.get(n.id);
				if (r == null) continue;
				T();
				let i = await e.runSuite(me(), {
					path: n.testFile,
					content: r
				});
				if (!i.crashed) continue;
				let a = Gl(i.crashed);
				t.set(a, [...t.get(a) ?? [], n.id]);
			}
			for (let [e, n] of t) n.length < 2 || (E("rha", null, `crash quarantine: ${e} across ${n.length} features — ladders frozen`), await d(e, n));
		};
		await f();
		let m = async () => {
			for (let [t] of [...n]) {
				let r = A.find((e) => e.id === t), i = r ? ae.get(t) : void 0;
				if (!r || i == null) continue;
				let a = await e.runSuite(me(), {
					path: r.testFile,
					content: i
				});
				!a.crashed && a.failures.length === 0 && (n.delete(t), E("auth", t, "unparked — shared artifact change cleared crash"));
			}
		};
		for (let c of A) {
			let l = ae.get(c.id);
			if (l == null || n.has(c.id)) continue;
			let d = oe.get(c.id) ?? null, _ = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map(), b = !1, x = 0, D = !1, te = 0, re = /* @__PURE__ */ new Map(), A = "";
			{
				T();
				let t = await e.runSuite(me(), {
					path: c.testFile,
					content: l
				});
				if (te = t.total, !t.crashed && t.failures.length === 0) {
					r.passesPerFeature[c.id] = 0, E("auth", c.id, "converged in 0 passes");
					continue;
				}
				if (t.crashed) {
					let i = a(c, t, l)[0]?.cls;
					if (i && Wl(i.kind)) {
						let u = {
							path: c.testFile,
							content: l
						};
						if (!Kl(i, me(), u)) {
							r.substrateAttempts++;
							let d = au(i, me(), u, O);
							if (d.status === "fixed" && d.fix) {
								let t = d.fixes?.length ? d.fixes : [d.fix], n = !0;
								if (i.kind === "duplicate-decl") {
									let e = me().map((e) => {
										let n = t.find((t) => t.path === e.path);
										return n ? {
											path: e.path,
											content: n.content
										} : e;
									}), r = Il(e);
									r && /has already been declared/i.test(r) && (n = !1);
									for (let r of t) if (Pl(e, r.path)) {
										n = !1;
										break;
									}
								}
								if (n) {
									o(t, c.id, c.testFile), l = ae.get(c.id) ?? l;
									for (let n of t) {
										A = `substrate: ${n.note}`;
										let t = /delimiter oracle/.test(n.note) ? " [delimiter oracle heal]" : "";
										E("rha", c.id, `substrate: ${i.classKey} → fixed (0 tok)${t}`), e.onLesson?.(Gu(n.classKey, i.message, n.note));
									}
									let n = await e.runSuite(me(), {
										path: c.testFile,
										content: l
									});
									if (!n.crashed && n.failures.length === 0) {
										r.passesPerFeature[c.id] = 0, E("auth", c.id, "converged in 0 passes"), await m();
										continue;
									}
								} else r.substrateRefusals++;
							} else d.status === "refused" ? (r.substrateRefusals++, E("rha", c.id, `substrate: ${i.classKey} → refused(${d.reason ?? "unproven"}) (0 tok)`)) : d.status === "no-handler" && r.substrateNoHandler++;
							let f = await e.runSuite(me(), {
								path: c.testFile,
								content: l
							});
							if (!Kl(a(c, f, l)[0]?.cls ?? i, me(), u)) if (s(c.id, c.testFile, l, f.crashed ?? t.crashed)) {
								l = ae.get(c.id) ?? l;
								let t = await e.runSuite(me(), {
									path: c.testFile,
									content: l
								});
								if (!t.crashed && t.failures.length === 0) {
									r.passesPerFeature[c.id] = 0, E("auth", c.id, "converged in 0 passes"), await m();
									continue;
								}
							} else {
								n.set(c.id, { sig: Gl(t.crashed) }), k.push(`${c.id}: crash|unattributed`), r.passesPerFeature[c.id] = 0, E("rha", c.id, "blocked-crash: parked (crash|unattributed)");
								continue;
							}
						}
					}
				}
			}
			let j = async () => {
				T();
				let t = await e.runSuite(me(), {
					path: c.testFile,
					content: l
				});
				te = t.total;
				let n = a(c, t, l), r = new Set(n.map((e) => e.cls.classKey));
				for (let [t, n] of re) !r.has(t) && A && e.onLesson?.(Gu(t, n, A));
				re = new Map(n.map((e) => [e.cls.classKey, e.message]));
				let o = new Set(n.map((e) => e.name));
				for (let e of o) y.set(e, (y.get(e) ?? 0) + 1);
				for (let e of [...y.keys()]) o.has(e) || y.delete(e);
				for (let e of n) _.add(`${e.name === "__suite__" ? "" : e.name + ": "}${e.message.split("\n")[0].slice(0, 160)}`);
				for (let e of n) if (e.crash) {
					let t = Gl(e.message);
					h.add(`crash-sig|${t}`);
					let n = C.get(t);
					n || (n = /* @__PURE__ */ new Set(), C.set(t, n)), n.add(c.id);
				} else h.add(`${c.id}|${e.name}`);
				return E("auth", c.id, i(n, t.total)), n;
			}, se = (e) => {
				let t = g(e, c);
				t.length && E("rha", c.id, `boundary violations dropped: ${t.join("; ")}`);
				for (let t of e) c.files.includes(t.path) && I.set(t.path, t);
			}, M = (e) => e.map((e) => {
				let t = e.cls?.detail.file || c.files[0] || "";
				return e.crash || e.cls?.kind === "regex-literal" || e.cls?.kind === "duplicate-decl" || e.cls?.kind === "transpile" || e.cls?.kind === "crash" && e.cls.detail.file ? {
					bugClass: "syntax",
					file: t,
					line: null,
					message: e.message,
					featureId: c.id
				} : {
					bugClass: "test-failure",
					file: c.files[0] ?? "",
					line: null,
					message: e.message,
					featureId: c.id,
					testName: e.name
				};
			}), N = (e) => {
				let t = [...re.entries()].filter(([t]) => t === e || t.startsWith("boundary-fault|") || t === "crash|suite").map(([, e]) => e)[0] ?? [...re.values()][0];
				return t && s(c.id, c.testFile, l, t) ? (l = ae.get(c.id) ?? l, !0) : (D = !0, n.set(c.id, { sig: e }), k.some((e) => e.startsWith(`${c.id}: crash|unattributed`)) || k.push(`${c.id}: crash|unattributed`), E("rha", c.id, "blocked-crash: parked (crash|unattributed)"), !1);
			}, P = await ee({
				measure: j,
				signature: (e) => e.map((e) => `${e.name}|${e.message.split("\n")[0]}`).sort().join("~"),
				maxPasses: t.maxPasses,
				stallLimit: t.stallLimit,
				progressStall: t.progressStall,
				abort: () => D,
				repair: async (t, n) => {
					if (T(), D) return;
					let i = t.map((e) => e.cls).filter(Boolean), a = {
						path: c.testFile,
						content: l
					}, o = !1, s = !1, m = !1;
					for (let t of i) {
						r.substrateAttempts++;
						let n = au(t, me(), a, O);
						if (n.status === "no-handler") {
							r.substrateNoHandler++, E("rha", c.id, `substrate: ${t.classKey} → no-handler (0 tok)`);
							continue;
						}
						if (n.status === "refused" || !n.fix) {
							if (r.substrateRefusals++, E("rha", c.id, `substrate: ${t.classKey} → refused(${n.reason ?? "unproven"}) (0 tok)`), Wl(t.kind)) {
								if (!t.detail.file) {
									let e = zl(me(), a, t.message);
									e && (t.detail.file = e);
								}
								if (!Kl(t, me(), a)) {
									if (N(t.classKey)) {
										o = !0;
										continue;
									}
									s = !0;
									break;
								}
								m = !0, s = !0;
							}
							continue;
						}
						let i = n.fixes?.length ? n.fixes : [n.fix];
						if (t.kind === "regex-literal" || t.kind === "transpile" || t.kind === "crash" || t.kind === "duplicate-decl") {
							let e = me().map((e) => {
								let t = i.find((t) => t.path === e.path);
								return t ? {
									path: e.path,
									content: t.content
								} : e;
							});
							for (let t of i) e.some((e) => e.path === t.path) || (e = [...e, {
								path: t.path,
								content: t.content
							}]);
							let n = !1;
							if (t.kind === "duplicate-decl") {
								let t = Il(e);
								t && /has already been declared/i.test(t) && (n = !0);
								for (let t of i) if (Pl(e, t.path)) {
									n = !0;
									break;
								}
							} else for (let t of i) if (Pl(e, t.path)) {
								n = !0;
								break;
							}
							if (n) {
								if (r.substrateRefusals++, E("rha", c.id, `substrate: ${t.classKey} → refused(probe-failed) (0 tok)`), Wl(t.kind) && !Kl(t, me(), a)) {
									if (N(t.classKey)) {
										o = !0;
										continue;
									}
									s = !0;
									break;
								}
								Wl(t.kind) && (m = Kl(t, me(), a), s = !0);
								continue;
							}
						}
						for (let n of i) {
							if (n.path === c.testFile) {
								l = n.content, ae.set(c.id, n.content);
								let e = ie.findIndex((e) => e.path === c.testFile);
								e >= 0 && (ie[e] = {
									path: c.testFile,
									content: n.content
								});
							} else I.set(n.path, {
								path: n.path,
								content: n.content
							});
							r.mechanicalFixes++, r.substrateFixes++, A = `substrate: ${n.note}`;
							let i = /delimiter oracle/.test(n.note) ? " [delimiter oracle heal]" : "";
							E("rha", c.id, `substrate: ${t.classKey} → fixed (0 tok)${i}`), e.onLesson?.(Gu(n.classKey, t.message, n.note));
						}
						o = !0;
					}
					if (o || s && !m || D) return;
					let h = t[0]?.cls, g = !!h?.detail.file && h.detail.file === c.testFile && (h.kind === "transpile" || h.kind === "regex-literal" || h.kind === "crash" || !!t[0]?.crash);
					if (d && x < 2 && g) {
						x++;
						let t = Ml(d.cases).map((e) => {
							let t = d.cases.find((t) => t.name === e.name);
							return {
								name: t.name,
								kind: t.kind,
								errors: [e.error]
							};
						});
						if (t.length) {
							E("rha", c.id, `substrate: pinpointed ${t.length} unparseable case(s) — IR-side regeneration (impl untouched)`);
							try {
								let n = d.cases.map((e) => {
									if (!t.some((t) => t.name === e.name)) return e;
									let n = md(e);
									return n && lu(n) ? (r.mechanicalFixes++, {
										...e,
										body: n,
										clade: e.clade ?? pd(e)
									}) : e;
								}), i = t.filter((e) => Ml(n.filter((t) => t.name === e.name)).length > 0);
								if (i.length) {
									let t = Qd(i), a = [];
									for (let o = 0; o < Yd.length; o++) {
										let s = Yd[o];
										T(), r.permutationDraws++;
										let l = Vu(i, (await e.llm.fixTestCases(O, c, t, [], d.imports, {
											temperature: s,
											candidate: {
												n: o + 1,
												k: Yd.length
											}
										})).cases);
										r.mechanicalFixes += l.unwrapFixes;
										let u = n.map((e) => {
											let t = i.findIndex((t) => zu(t.name, e.name));
											return t >= 0 && l.cases[t] ? {
												...e,
												...l.cases[t],
												name: i[t].name,
												kind: i[t].kind
											} : e;
										}), f = ne(c, d.imports, u), p = !!jl(f) || !!S(f).length, m = Ml(u.filter((e) => i.some((t) => zu(t.name, e.name)))).length;
										a.push({
											value: u,
											temp: s,
											score: p ? 0 : Math.max(0, i.length - m),
											findings: p ? i.length + 1 : m,
											label: p ? "unparseable" : `${i.length - m}/${i.length} healed`
										});
									}
									if (a.length) {
										let e = Xd(a);
										r.permutationWins++, E("rha", c.id, Zd(e)), n = e.picked.value;
									}
								}
								d = {
									imports: d.imports,
									cases: n
								};
								let a = ne(c, d.imports, d.cases);
								if (!S(a).length && !jl(a)) {
									l = a, ae.set(c.id, a);
									let e = ie.findIndex((e) => e.path === c.testFile);
									e >= 0 && (ie[e] = {
										path: c.testFile,
										content: a
									}), oe.set(c.id, d), r.irSurgeries++, A = "IR-side case regeneration (suite did not parse)", E("rha", c.id, "suite re-frozen — parses clean");
									return;
								}
								E("rha", c.id, "case regeneration still does not parse — discarded");
							} catch (e) {
								E("rha", c.id, `IR-side regeneration failed: ${e instanceof Error ? e.message : String(e)}`);
							}
						}
					}
					let v = [...y.entries()].filter(([, e]) => e >= 3).map(([e]) => e);
					if (!b && d && n >= 3 && v.length && !t[0]?.crash) {
						b = !0;
						let n = d.cases.filter((e) => v.some((t) => t.includes(e.name))).map((e) => ({
							name: e.name,
							kind: e.kind,
							errors: t.filter((t) => t.name.includes(e.name)).map((e) => e.message.slice(0, 300))
						})).filter((e) => e.errors.length);
						if (n.length) {
							E("rha", c.id, `IR-case surgery: ${n.length} cases fail every pass — bounded conform-to-stub redraw`);
							try {
								let t = d.cases.map((e) => {
									if (!n.some((t) => t.name === e.name)) return e;
									let t = md(e);
									return t && lu(t) ? (r.mechanicalFixes++, E("rha", c.id, `case "${e.name}" rebound via clade (0 tok)`), {
										...e,
										body: t,
										clade: e.clade ?? pd(e)
									}) : e;
								}), i = n.filter((e) => t.find((t) => t.name === e.name)?.body === d.cases.find((t) => t.name === e.name)?.body);
								if (i.length) {
									let n = Qd(i), a = [];
									for (let o = 0; o < Yd.length; o++) {
										let s = Yd[o];
										T(), r.permutationDraws++;
										let l = Vu(i, (await e.llm.fixTestCases(O, c, n, [], d.imports, {
											temperature: s,
											candidate: {
												n: o + 1,
												k: Yd.length
											}
										})).cases);
										r.mechanicalFixes += l.unwrapFixes;
										let u = t.map((e) => {
											let t = i.findIndex((t) => zu(t.name, e.name));
											return t >= 0 && l.cases[t] ? {
												...e,
												...l.cases[t],
												name: i[t].name,
												kind: i[t].kind,
												clade: e.clade
											} : e;
										}), f = ne(c, d.imports, u), p = !!S(f).length || !!jl(f);
										a.push({
											value: u,
											temp: s,
											score: p ? 0 : i.length,
											findings: +!!p,
											label: p ? "invalid suite" : `${i.length} redrawn`
										});
									}
									if (a.length) {
										let e = Xd(a);
										r.permutationWins++, E("rha", c.id, Zd(e)), t = e.picked.value;
									}
								}
								d = {
									imports: d.imports,
									cases: t
								};
								let a = ne(c, d.imports, d.cases);
								if (!S(a).length) {
									l = a, ae.set(c.id, a);
									let e = ie.findIndex((e) => e.path === c.testFile);
									e >= 0 && (ie[e] = {
										path: c.testFile,
										content: a
									}), oe.set(c.id, d), r.irSurgeries++, E("rha", c.id, "suite re-frozen after case surgery");
									return;
								}
								E("rha", c.id, "case surgery produced an invalid suite — discarded");
							} catch (e) {
								E("rha", c.id, `IR-case surgery failed: ${e instanceof Error ? e.message : String(e)}`);
							}
						}
					}
					let C = i.find((e) => Wl(e.kind));
					if (C && !Kl(C, me(), a)) return N(C.classKey), void 0;
					let w = qu(i), ee = w.length ? t.filter((e) => e.cls && e.cls.classKey === w[0].classKey) : t, re = Wu(Uu(e.lessons ?? [], w.map((e) => e.classKey))), k = il(w[0]?.classKey), j = "", P = null, F = w[0]?.classKey;
					if (!(w[0] && Wl(w[0].kind)) && cl(F)) {
						let t = ll({
							spec: O,
							feature: c,
							parts: d,
							stubs: c.stubs,
							lessons: e.lessons ?? [],
							siblingParts: oe,
							target: F ?? ee[0]?.name ?? "freeform",
							signature: c.exports[0] ? {
								name: c.exports[0].symbol,
								params: [],
								returnType: "unknown"
							} : null
						});
						E("rha", c.id, t.logLine), j = ul(t), r.superbufferDraws++, P = t.templates.length > 0;
					}
					A = `LLM repair pass ${n} (permutation) on ${w[0]?.classKey ?? "all"}`, E("rha", c.id, `repair pass ${n}: ${ee.length}/${t.length} findings${w[0] ? ` [${w[0].classKey}]` : ""}${re ? " + checked idioms" : ""}${j ? " + superbuffer" : ""}, permutation K=${Yd.length}`);
					let ce = {
						spec: O,
						feature: c,
						findings: M(ee),
						parallelInstances: [],
						frozenTest: l,
						ownedFiles: [],
						dependencyContext: he(c),
						failureOutput: [
							k,
							j,
							re,
							[..._].slice(-30).join("\n")
						].filter(Boolean).join("\n\n"),
						attempt: n,
						lineage: [`tier1 authenticate pass ${n}: ${t.length} findings`]
					}, le = new Map(c.files.map((e) => [e, I.get(e)])), ue = () => {
						for (let e of c.files) {
							let t = le.get(e);
							t ? I.set(e, t) : I.delete(e);
						}
					}, de = [], fe = [], pe = Math.max(0, te - t.length), L = t[0]?.crash ? Gl(t[0].message) : null;
					try {
						r.permBatches++;
						for (let t = 0; t < Yd.length; t++) {
							let i = Yd[t];
							T(), ue(), r.permutationDraws++, r.permCandidates++, r.repairDraws++;
							let a = await e.llm.repair(ce, {
								temperature: i,
								candidate: {
									n: t + 1,
									k: Yd.length
								},
								attempt: n,
								attemptLabel: "pass",
								purpose: F ?? "all"
							});
							se(a);
							let o = await e.runSuite(me(), {
								path: c.testFile,
								content: l
							});
							if (o.crashed && /transpile |Invalid or unexpected token|Unexpected token|Invalid regular expression/i.test(o.crashed)) {
								let t = !1;
								a = a.map((e) => {
									let n = jl(e.content), r = n ?? o.crashed;
									if (!n && !/Invalid|Unexpected/i.test(o.crashed)) return e;
									let i = Tu(e.path, e.content, r);
									return i ? (t = !0, {
										...e,
										content: i.content
									}) : e;
								}), t && (se(a), o = await e.runSuite(me(), {
									path: c.testFile,
									content: l
								}), (!o.crashed || !/transpile |Invalid or unexpected token|Unexpected token/i.test(o.crashed)) && (r.mechanicalFixes++, r.substrateFixes++, E("rha", c.id, `substrate: polished permutation candidate t=${i} (0 tok)`)));
							}
							let s = o.crashed ? 1 : o.failures.length, u = o.crashed ? 0 : Math.max(0, o.total - o.failures.length);
							fe.push(o.crashed ? Gl(o.crashed) : null), de.push({
								value: a,
								temp: i,
								score: u,
								findings: s,
								label: o.crashed ? "crashed" : `${u}/${o.total} passing`
							});
						}
						if (L && de.length > 0 && fe.length === de.length && fe.every((e) => e === L)) {
							ue(), E("rha", c.id, "external-fault inferred"), await f();
							return;
						}
						if (de.length) {
							let t = Xd(de);
							if (r.permutationWins++, t.picked.score > pe && r.permImproved++, E("rha", c.id, Zd(t)), ue(), se(t.picked.value), j && t.picked.score > pe) {
								r.superbufferWins++;
								let t = dl({
									classKey: F,
									caseName: ee[0]?.name
								}), n = (p.get(t) ?? 0) + 1;
								if (p.set(t, n), fl(n)) {
									let r = pl({
										patternKey: t,
										featureId: c.id,
										wins: n,
										stubSketch: c.stubs[0]?.content,
										source: "in-run-win"
									});
									e.onCladeCandidate?.(r), E("rha", c.id, ml(r));
								}
							}
							P != null && u(P, t.picked.score > pe);
						}
					} catch (e) {
						ue(), E("rha", c.id, `repair draw failed: ${e instanceof Error ? e.message : String(e)}`);
					}
				},
				onStall: async (t, n) => {
					let i = t.filter((e) => e.crash || e.cls?.kind === "crash" || e.cls?.kind === "transpile" || e.cls?.kind === "duplicate-decl" || e.cls?.kind === "regex-literal");
					if (i.length > 0 && !i.some((e) => {
						let t = e.cls?.detail.file;
						return !!t && c.files.includes(t);
					})) return E("rha", c.id, `entropy reset skipped @ pass ${n}: failure not attributed to owned file`), !1;
					E("rha", c.id, `entropy reset @ pass ${n}: fresh implementation from frozen contract`);
					try {
						r.freshDraws++;
						let t = await e.llm.generateImplementation(O, c, l, he(c), {
							temperature: 1,
							avoid: [..._].slice(-20).map((e) => `- ${e}`).join("\n"),
							purpose: `entropy reset: ${c.files.join(", ")}`,
							attempt: n,
							attemptLabel: "pass"
						});
						return se(t), !0;
					} catch (e) {
						return E("rha", c.id, `entropy reset draw failed: ${e instanceof Error ? e.message : String(e)}`), !1;
					}
				}
			});
			r.passesTotal += P.passes, r.passesPerFeature[c.id] = P.passes;
			for (let e of P.errors) if (e.crash) {
				let t = Gl(e.message);
				v.add(`crash-sig|${t}`), w.add(t);
				let n = C.get(t);
				n || (n = /* @__PURE__ */ new Set(), C.set(t, n)), n.add(c.id);
			} else v.add(`${c.id}|${e.name}`);
			n.has(c.id) || (P.errors.length ? k.push(`${c.id}: ${i(P.errors, te)} after ${P.passes} passes${P.stalled ? " (stalled)" : ""}`) : E("auth", c.id, `converged in ${P.passes} pass${P.passes === 1 ? "" : "es"}`)), await m();
		}
		await m();
		for (let [e, t] of n) {
			k.some((t) => t.startsWith(`${e}: crash|unattributed`)) || k.push(`${e}: crash|unattributed`);
			let n = t.sig;
			v.add(`crash-sig|${n}`), h.add(`crash-sig|${n}`), w.add(n);
			let r = C.get(n);
			r || (r = /* @__PURE__ */ new Set(), C.set(n, r)), r.add(e);
		}
	} else E("auth", null, "no suite runner available — artifact NOT authenticated (frozen suites were not executed)"), k.push("artifact not authenticated: no suite runner in this environment");
	let L = me();
	r.elapsedMs = Date.now() - n, r.bugsObserved = h.size, r.bugsRemaining = v.size, r.bugsPatched = Math.max(0, r.bugsObserved - r.bugsRemaining), r.artifactFaults = C.size, r.artifactFaultsRemaining = w.size, r.artifactFaultsAffectedFeatures = [...C.values()].reduce((e, t) => e + t.size, 0);
	let R = [...w].reduce((e, t) => e + (C.get(t)?.size ?? 0), 0), ge = r.artifactFaultsRemaining > 0 ? `, ${r.artifactFaultsRemaining} artifact fault${r.artifactFaultsRemaining === 1 ? "" : "s"} affecting ${R} feature${R === 1 ? "" : "s"}` : "", _e = pe.length > 0 ? `, ${qd(pe.length)}` : "";
	if (c.cases + l.cases > 0 && D("done", null, [Cl(c, l)]), E("done", null, `${I.size} files built, ${ie.length} suites frozen, ${k.length} problems — ${r.passesTotal} cycles, ${r.bugsPatched}/${r.bugsObserved} bugs patched${ge}${_e}, ${Math.round(r.elapsedMs / 1e3)}s`), o.length) {
		let e = [...new Set(o.map((e) => e.capability))].sort().join(", ");
		k.push(`${o.length} prompt items deferred (capabilities: ${e}) — see TRACEABILITY.md`);
	}
	return {
		spec: O,
		files: L,
		frozenTests: ie,
		problems: k,
		metrics: r,
		log: a,
		provenance: i,
		contractVersion: e.contractVersion,
		deferred: o,
		evidence: s
	};
}
//#endregion
//#region src/tier1/corpus.ts
var nf = "https://rha.software/corpus/v1";
async function rf(e) {
	let t = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e));
	return [...new Uint8Array(t)].map((e) => e.toString(16).padStart(2, "0")).join("");
}
async function af(e = nf, t = fetch) {
	let n = e.replace(/\/$/, ""), r = async (e) => {
		let r = await t(`${n}/${e}`);
		if (!r.ok) throw Error(`corpus fetch ${e}: HTTP ${r.status}`);
		return r.text();
	}, i = JSON.parse(await r("manifest.json"));
	if (i.corpusVersion !== 1) throw Error(`unsupported corpusVersion ${i.corpusVersion} (runner speaks v1)`);
	let a = {};
	for (let e of i.files) {
		let t = await r(e.name), n = await rf(t);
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
var of = /* @__PURE__ */ o(((e, t) => {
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
})), sf = /* @__PURE__ */ o(((e, t) => {
	t.exports = of();
})), cf = /* @__PURE__ */ o(((e, t) => {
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
})), lf = /* @__PURE__ */ o(((e, t) => {
	var n = d(), r = n.Buffer;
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
})), uf = /* @__PURE__ */ o(((e, t) => {
	var n = {}.toString;
	t.exports = Array.isArray || function(e) {
		return n.call(e) == "[object Array]";
	};
})), df = /* @__PURE__ */ o(((e, t) => {
	t.exports = TypeError;
})), ff = /* @__PURE__ */ o(((e, t) => {
	t.exports = Object;
})), pf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Error;
})), mf = /* @__PURE__ */ o(((e, t) => {
	t.exports = EvalError;
})), hf = /* @__PURE__ */ o(((e, t) => {
	t.exports = RangeError;
})), gf = /* @__PURE__ */ o(((e, t) => {
	t.exports = ReferenceError;
})), _f = /* @__PURE__ */ o(((e, t) => {
	t.exports = SyntaxError;
})), vf = /* @__PURE__ */ o(((e, t) => {
	t.exports = URIError;
})), yf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.abs;
})), bf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.floor;
})), xf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.max;
})), Sf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.min;
})), Cf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.pow;
})), wf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Math.round;
})), Tf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), Ef = /* @__PURE__ */ o(((e, t) => {
	var n = Tf();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), Df = /* @__PURE__ */ o(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), Of = /* @__PURE__ */ o(((e, t) => {
	var n = Df();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), kf = /* @__PURE__ */ o(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), Af = /* @__PURE__ */ o(((e, t) => {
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
})), jf = /* @__PURE__ */ o(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = Af();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), Mf = /* @__PURE__ */ o(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), Nf = /* @__PURE__ */ o(((e, t) => {
	t.exports = ff().getPrototypeOf || null;
})), Pf = /* @__PURE__ */ o(((e, t) => {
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
})), Ff = /* @__PURE__ */ o(((e, t) => {
	var n = Pf();
	t.exports = Function.prototype.bind || n;
})), If = /* @__PURE__ */ o(((e, t) => {
	t.exports = Function.prototype.call;
})), Lf = /* @__PURE__ */ o(((e, t) => {
	t.exports = Function.prototype.apply;
})), Rf = /* @__PURE__ */ o(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), zf = /* @__PURE__ */ o(((e, t) => {
	var n = Ff(), r = Lf(), i = If();
	t.exports = Rf() || n.call(i, r);
})), Bf = /* @__PURE__ */ o(((e, t) => {
	var n = Ff(), r = df(), i = If(), a = zf();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), Vf = /* @__PURE__ */ o(((e, t) => {
	var n = Bf(), r = Of(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), Hf = /* @__PURE__ */ o(((e, t) => {
	var n = Mf(), r = Nf(), i = Vf();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), Uf = /* @__PURE__ */ o(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = Ff().call(n, r);
})), Wf = /* @__PURE__ */ o(((e, t) => {
	var n, r = ff(), i = pf(), a = mf(), o = hf(), s = gf(), c = _f(), l = df(), u = vf(), d = yf(), f = bf(), p = xf(), m = Sf(), h = Cf(), g = wf(), _ = Ef(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = Of(), x = kf(), S = function() {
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
	}() : S, w = jf()(), T = Hf(), E = Nf(), ee = Mf(), D = Lf(), te = If(), ne = {}, re = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), O = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": ne,
		"%AsyncGenerator%": ne,
		"%AsyncGeneratorFunction%": ne,
		"%AsyncIteratorPrototype%": ne,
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
		"%GeneratorFunction%": ne,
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
		"%TypedArray%": re,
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
	}, ie = Ff(), ae = Uf(), oe = ie.call(te, Array.prototype.concat), j = ie.call(D, Array.prototype.splice), se = ie.call(te, String.prototype.replace), M = ie.call(te, String.prototype.slice), N = ie.call(te, RegExp.prototype.exec), P = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, F = /\\(\\)?/g, ce = function(e) {
		var t = M(e, 0, 1), n = M(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return se(e, P, function(e, t, n, i) {
			r[r.length] = n ? se(i, F, "$1") : t || e;
		}), r;
	}, le = function(e, t) {
		var n = e, r;
		if (ae(A, n) && (r = A[n], n = "%" + r[0] + "%"), ae(O, n)) {
			var i = O[n];
			if (i === ne && (i = k(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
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
		if (N(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = ce(e), r = n.length > 0 ? n[0] : "", i = le("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], j(n, oe([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = M(p, 0, 1), h = M(p, -1);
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
})), Gf = /* @__PURE__ */ o(((e, t) => {
	var n = Wf(), r = Bf(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), Kf = /* @__PURE__ */ o(((e, t) => {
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
})), qf = /* @__PURE__ */ o(((e, t) => {
	var n = Kf(), r = Object.prototype.toString, i = Object.prototype.hasOwnProperty, a = function(e, t, n) {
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
})), Jf = /* @__PURE__ */ o(((e, t) => {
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
})), Yf = /* @__PURE__ */ o(((e, t) => {
	var n = Jf(), r = typeof globalThis > "u" ? global : globalThis;
	t.exports = function() {
		for (var e = [], t = 0; t < n.length; t++) typeof r[n[t]] == "function" && (e[e.length] = n[t]);
		return e;
	};
})), Xf = /* @__PURE__ */ o(((e, t) => {
	var n = kf(), r = _f(), i = df(), a = Of();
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
})), Zf = /* @__PURE__ */ o(((e, t) => {
	var n = kf(), r = function() {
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
})), Qf = /* @__PURE__ */ o(((e, t) => {
	var n = Wf(), r = Xf(), i = Zf()(), a = Of(), o = df(), s = n("%Math.floor%");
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
})), $f = /* @__PURE__ */ o(((e, t) => {
	var n = Ff(), r = Lf(), i = zf();
	t.exports = function() {
		return i(n, r, arguments);
	};
})), ep = /* @__PURE__ */ o(((e, t) => {
	var n = Qf(), r = kf(), i = Bf(), a = $f();
	t.exports = function(e) {
		var t = i(arguments), r = 1 + e.length - (arguments.length - 1);
		return n(t, r > 0 ? r : 0, !0);
	}, r ? r(t.exports, "apply", { value: a }) : t.exports.apply = a;
})), tp = /* @__PURE__ */ o(((e, t) => {
	var n = Af();
	t.exports = function() {
		return n() && !!Symbol.toStringTag;
	};
})), np = /* @__PURE__ */ o(((e, t) => {
	var n = qf(), r = Yf(), i = ep(), a = Gf(), o = Of(), s = Hf(), c = a("Object.prototype.toString"), l = tp()(), u = typeof globalThis > "u" ? global : globalThis, d = r(), f = a("String.prototype.slice"), p = a("Array.prototype.indexOf", !0) || function(e, t) {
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
})), rp = /* @__PURE__ */ o(((e, t) => {
	var n = np();
	t.exports = function(e) {
		return !!n(e);
	};
})), ip = /* @__PURE__ */ o(((e, t) => {
	var n = df(), r = Gf()("TypedArray.prototype.buffer", !0), i = rp();
	t.exports = r || function(e) {
		if (!i(e)) throw new n("Not a Typed Array");
		return e.buffer;
	};
})), ap = /* @__PURE__ */ o(((e, t) => {
	var n = lf().Buffer, r = uf(), i = ip(), a = ArrayBuffer.isView || function(e) {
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
})), op = /* @__PURE__ */ o(((e, t) => {
	var n = lf().Buffer, r = ap();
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
})), sp = /* @__PURE__ */ o(((e, t) => {
	var n = cf(), r = op(), i = lf().Buffer, a = [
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
})), cp = /* @__PURE__ */ o(((e) => {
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
})), lp = /* @__PURE__ */ o(((e) => {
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
})), up = /* @__PURE__ */ o(((e) => {
	var t = lp(), n = 4, r = 0, i = 1, a = 2;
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
	], te = 512, ne = Array((m + 2) * 2);
	o(ne);
	var re = Array(h * 2);
	o(re);
	var O = Array(te);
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
	var oe, j, se;
	function M(e, t) {
		this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
	}
	function N(e) {
		return e < 256 ? O[e] : O[256 + (e >>> 7)];
	}
	function P(e, t) {
		e.pending_buf[e.pending++] = t & 255, e.pending_buf[e.pending++] = t >>> 8 & 255;
	}
	function F(e, t, n) {
		e.bi_valid > y - n ? (e.bi_buf |= t << e.bi_valid & 65535, P(e, e.bi_buf), e.bi_buf = t >> y - e.bi_valid, e.bi_valid += n - y) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += n);
	}
	function ce(e, t, n) {
		F(e, n[t * 2], n[t * 2 + 1]);
	}
	function le(e, t) {
		var n = 0;
		do
			n |= e & 1, e >>>= 1, n <<= 1;
		while (--t > 0);
		return n >>> 1;
	}
	function ue(e) {
		e.bi_valid === 16 ? (P(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = e.bi_buf & 255, e.bi_buf >>= 8, e.bi_valid -= 8);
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
	function fe(e, t, n) {
		var r = Array(v + 1), i = 0, a, o;
		for (a = 1; a <= v; a++) r[a] = i = i + n[a - 1] << 1;
		for (o = 0; o <= t; o++) {
			var s = e[o * 2 + 1];
			s !== 0 && (e[o * 2] = le(r[s]++, s));
		}
	}
	function pe() {
		var e, t, n, r, i, a = Array(v + 1);
		for (n = 0, r = 0; r < f - 1; r++) for (A[r] = n, e = 0; e < 1 << T[r]; e++) k[n++] = r;
		for (k[n - 1] = r, i = 0, r = 0; r < 16; r++) for (ie[r] = i, e = 0; e < 1 << E[r]; e++) O[i++] = r;
		for (i >>= 7; r < h; r++) for (ie[r] = i << 7, e = 0; e < 1 << E[r] - 7; e++) O[256 + i++] = r;
		for (t = 0; t <= v; t++) a[t] = 0;
		for (e = 0; e <= 143;) ne[e * 2 + 1] = 8, e++, a[8]++;
		for (; e <= 255;) ne[e * 2 + 1] = 9, e++, a[9]++;
		for (; e <= 279;) ne[e * 2 + 1] = 7, e++, a[7]++;
		for (; e <= 287;) ne[e * 2 + 1] = 8, e++, a[8]++;
		for (fe(ne, m + 1, a), e = 0; e < h; e++) re[e * 2 + 1] = 5, re[e * 2] = le(e, 5);
		oe = new ae(ne, T, p + 1, m, v), j = new ae(re, E, 0, h, v), se = new ae([], ee, 0, g, b);
	}
	function I(e) {
		var t;
		for (t = 0; t < m; t++) e.dyn_ltree[t * 2] = 0;
		for (t = 0; t < h; t++) e.dyn_dtree[t * 2] = 0;
		for (t = 0; t < g; t++) e.bl_tree[t * 2] = 0;
		e.dyn_ltree[x * 2] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
	}
	function me(e) {
		e.bi_valid > 8 ? P(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
	}
	function he(e, n, r, i) {
		me(e), i && (P(e, r), P(e, ~r)), t.arraySet(e.pending_buf, e.window, n, r, e.pending), e.pending += r;
	}
	function L(e, t, n, r) {
		var i = t * 2, a = n * 2;
		return e[i] < e[a] || e[i] === e[a] && r[t] <= r[n];
	}
	function R(e, t, n) {
		for (var r = e.heap[n], i = n << 1; i <= e.heap_len && (i < e.heap_len && L(t, e.heap[i + 1], e.heap[i], e.depth) && i++, !L(t, r, e.heap[i], e.depth));) e.heap[n] = e.heap[i], n = i, i <<= 1;
		e.heap[n] = r;
	}
	function ge(e, t, n) {
		var r, i, a = 0, o, s;
		if (e.last_lit !== 0) do
			r = e.pending_buf[e.d_buf + a * 2] << 8 | e.pending_buf[e.d_buf + a * 2 + 1], i = e.pending_buf[e.l_buf + a], a++, r === 0 ? ce(e, i, t) : (o = k[i], ce(e, o + p + 1, t), s = T[o], s !== 0 && (i -= A[o], F(e, i, s)), r--, o = N(r), ce(e, o, n), s = E[o], s !== 0 && (r -= ie[o], F(e, r, s)));
		while (a < e.last_lit);
		ce(e, x, t);
	}
	function _e(e, t) {
		var n = t.dyn_tree, r = t.stat_desc.static_tree, i = t.stat_desc.has_stree, a = t.stat_desc.elems, o, s, c = -1, l;
		for (e.heap_len = 0, e.heap_max = _, o = 0; o < a; o++) n[o * 2] === 0 ? n[o * 2 + 1] = 0 : (e.heap[++e.heap_len] = c = o, e.depth[o] = 0);
		for (; e.heap_len < 2;) l = e.heap[++e.heap_len] = c < 2 ? ++c : 0, n[l * 2] = 1, e.depth[l] = 0, e.opt_len--, i && (e.static_len -= r[l * 2 + 1]);
		for (t.max_code = c, o = e.heap_len >> 1; o >= 1; o--) R(e, n, o);
		l = a;
		do
			o = e.heap[1], e.heap[1] = e.heap[e.heap_len--], R(e, n, 1), s = e.heap[1], e.heap[--e.heap_max] = o, e.heap[--e.heap_max] = s, n[l * 2] = n[o * 2] + n[s * 2], e.depth[l] = (e.depth[o] >= e.depth[s] ? e.depth[o] : e.depth[s]) + 1, n[o * 2 + 1] = n[s * 2 + 1] = l, e.heap[1] = l++, R(e, n, 1);
		while (e.heap_len >= 2);
		e.heap[--e.heap_max] = e.heap[1], de(e, t), fe(n, c, e.bl_count);
	}
	function z(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), t[(n + 1) * 2 + 1] = 65535, r = 0; r <= n; r++) a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o) && (s < l ? e.bl_tree[a * 2] += s : a === 0 ? s <= 10 ? e.bl_tree[C * 2]++ : e.bl_tree[w * 2]++ : (a !== i && e.bl_tree[a * 2]++, e.bl_tree[S * 2]++), s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4));
	}
	function ve(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), r = 0; r <= n; r++) if (a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o)) {
			if (s < l) do
				ce(e, a, e.bl_tree);
			while (--s !== 0);
			else a === 0 ? s <= 10 ? (ce(e, C, e.bl_tree), F(e, s - 3, 3)) : (ce(e, w, e.bl_tree), F(e, s - 11, 7)) : (a !== i && (ce(e, a, e.bl_tree), s--), ce(e, S, e.bl_tree), F(e, s - 3, 2));
			s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4);
		}
	}
	function B(e) {
		var t;
		for (z(e, e.dyn_ltree, e.l_desc.max_code), z(e, e.dyn_dtree, e.d_desc.max_code), _e(e, e.bl_desc), t = g - 1; t >= 3 && e.bl_tree[D[t] * 2 + 1] === 0; t--);
		return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
	}
	function V(e, t, n, r) {
		var i;
		for (F(e, t - 257, 5), F(e, n - 1, 5), F(e, r - 4, 4), i = 0; i < r; i++) F(e, e.bl_tree[D[i] * 2 + 1], 3);
		ve(e, e.dyn_ltree, t - 1), ve(e, e.dyn_dtree, n - 1);
	}
	function H(e) {
		var t = 4093624447, n;
		for (n = 0; n <= 31; n++, t >>>= 1) if (t & 1 && e.dyn_ltree[n * 2] !== 0) return r;
		if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0) return i;
		for (n = 32; n < p; n++) if (e.dyn_ltree[n * 2] !== 0) return i;
		return r;
	}
	var U = !1;
	function ye(e) {
		U ||= (pe(), !0), e.l_desc = new M(e.dyn_ltree, oe), e.d_desc = new M(e.dyn_dtree, j), e.bl_desc = new M(e.bl_tree, se), e.bi_buf = 0, e.bi_valid = 0, I(e);
	}
	function be(e, t, n, r) {
		F(e, (s << 1) + +!!r, 3), he(e, t, n, !0);
	}
	function xe(e) {
		F(e, c << 1, 3), ce(e, x, ne), ue(e);
	}
	function Se(e, t, r, i) {
		var o, s, u = 0;
		e.level > 0 ? (e.strm.data_type === a && (e.strm.data_type = H(e)), _e(e, e.l_desc), _e(e, e.d_desc), u = B(e), o = e.opt_len + 3 + 7 >>> 3, s = e.static_len + 3 + 7 >>> 3, s <= o && (o = s)) : o = s = r + 5, r + 4 <= o && t !== -1 ? be(e, t, r, i) : e.strategy === n || s === o ? (F(e, (c << 1) + +!!i, 3), ge(e, ne, re)) : (F(e, (l << 1) + +!!i, 3), V(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, u + 1), ge(e, e.dyn_ltree, e.dyn_dtree)), I(e), i && me(e);
	}
	function W(e, t, n) {
		return e.pending_buf[e.d_buf + e.last_lit * 2] = t >>> 8 & 255, e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = t & 255, e.pending_buf[e.l_buf + e.last_lit] = n & 255, e.last_lit++, t === 0 ? e.dyn_ltree[n * 2]++ : (e.matches++, t--, e.dyn_ltree[(k[n] + p + 1) * 2]++, e.dyn_dtree[N(t) * 2]++), e.last_lit === e.lit_bufsize - 1;
	}
	e._tr_init = ye, e._tr_stored_block = be, e._tr_flush_block = Se, e._tr_tally = W, e._tr_align = xe;
})), dp = /* @__PURE__ */ o(((e, t) => {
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
})), fp = /* @__PURE__ */ o(((e, t) => {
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
})), pp = /* @__PURE__ */ o(((e, t) => {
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
})), mp = /* @__PURE__ */ o(((e) => {
	var t = lp(), n = up(), r = dp(), i = fp(), a = pp(), o = 0, s = 1, c = 3, l = 4, u = 5, d = 0, f = 1, p = -2, m = -3, h = -5, g = -1, _ = 1, v = 2, y = 3, b = 4, x = 0, S = 2, C = 8, w = 9, T = 15, E = 8, ee = 286, D = 30, te = 19, ne = 2 * ee + 1, re = 15, O = 3, k = 258, A = k + O + 1, ie = 32, ae = 42, oe = 69, j = 73, se = 91, M = 103, N = 113, P = 666, F = 1, ce = 2, le = 3, ue = 4, de = 3;
	function fe(e, t) {
		return e.msg = a[t], t;
	}
	function pe(e) {
		return (e << 1) - (e > 4 ? 9 : 0);
	}
	function I(e) {
		for (var t = e.length; --t >= 0;) e[t] = 0;
	}
	function me(e) {
		var n = e.state, r = n.pending;
		r > e.avail_out && (r = e.avail_out), r !== 0 && (t.arraySet(e.output, n.pending_buf, n.pending_out, r, e.next_out), e.next_out += r, n.pending_out += r, e.total_out += r, e.avail_out -= r, n.pending -= r, n.pending === 0 && (n.pending_out = 0));
	}
	function he(e, t) {
		n._tr_flush_block(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, me(e.strm);
	}
	function L(e, t) {
		e.pending_buf[e.pending++] = t;
	}
	function R(e, t) {
		e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = t & 255;
	}
	function ge(e, n, a, o) {
		var s = e.avail_in;
		return s > o && (s = o), s === 0 ? 0 : (e.avail_in -= s, t.arraySet(n, e.input, e.next_in, s, a), e.state.wrap === 1 ? e.adler = r(e.adler, n, s, a) : e.state.wrap === 2 && (e.adler = i(e.adler, n, s, a)), e.next_in += s, e.total_in += s, s);
	}
	function _e(e, t) {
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
	function z(e) {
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
			if (i = ge(e.strm, e.window, e.strstart + e.lookahead, o), e.lookahead += i, e.lookahead + e.insert >= O) for (s = e.strstart - e.insert, e.ins_h = e.window[s], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + O - 1]) & e.hash_mask, e.prev[s & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = s, s++, e.insert--, !(e.lookahead + e.insert < O)););
		} while (e.lookahead < A && e.strm.avail_in !== 0);
	}
	function ve(e, t) {
		var n = 65535;
		for (n > e.pending_buf_size - 5 && (n = e.pending_buf_size - 5);;) {
			if (e.lookahead <= 1) {
				if (z(e), e.lookahead === 0 && t === o) return F;
				if (e.lookahead === 0) break;
			}
			e.strstart += e.lookahead, e.lookahead = 0;
			var r = e.block_start + n;
			if ((e.strstart === 0 || e.strstart >= r) && (e.lookahead = e.strstart - r, e.strstart = r, he(e, !1), e.strm.avail_out === 0) || e.strstart - e.block_start >= e.w_size - A && (he(e, !1), e.strm.avail_out === 0)) return F;
		}
		return e.insert = 0, t === l ? (he(e, !0), e.strm.avail_out === 0 ? le : ue) : (e.strstart > e.block_start && (he(e, !1), e.strm.avail_out), F);
	}
	function B(e, t) {
		for (var r, i;;) {
			if (e.lookahead < A) {
				if (z(e), e.lookahead < A && t === o) return F;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= O && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + O - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), r !== 0 && e.strstart - r <= e.w_size - A && (e.match_length = _e(e, r)), e.match_length >= O) if (i = n._tr_tally(e, e.strstart - e.match_start, e.match_length - O), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= O) {
				e.match_length--;
				do
					e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + O - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart;
				while (--e.match_length !== 0);
				e.strstart++;
			} else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
			else i = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
			if (i && (he(e, !1), e.strm.avail_out === 0)) return F;
		}
		return e.insert = e.strstart < O - 1 ? e.strstart : O - 1, t === l ? (he(e, !0), e.strm.avail_out === 0 ? le : ue) : e.last_lit && (he(e, !1), e.strm.avail_out === 0) ? F : ce;
	}
	function V(e, t) {
		for (var r, i, a;;) {
			if (e.lookahead < A) {
				if (z(e), e.lookahead < A && t === o) return F;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= O && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + O - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = O - 1, r !== 0 && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - A && (e.match_length = _e(e, r), e.match_length <= 5 && (e.strategy === _ || e.match_length === O && e.strstart - e.match_start > 4096) && (e.match_length = O - 1)), e.prev_length >= O && e.match_length <= e.prev_length) {
				a = e.strstart + e.lookahead - O, i = n._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - O), e.lookahead -= e.prev_length - 1, e.prev_length -= 2;
				do
					++e.strstart <= a && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + O - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart);
				while (--e.prev_length !== 0);
				if (e.match_available = 0, e.match_length = O - 1, e.strstart++, i && (he(e, !1), e.strm.avail_out === 0)) return F;
			} else if (e.match_available) {
				if (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), i && he(e, !1), e.strstart++, e.lookahead--, e.strm.avail_out === 0) return F;
			} else e.match_available = 1, e.strstart++, e.lookahead--;
		}
		return e.match_available &&= (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), 0), e.insert = e.strstart < O - 1 ? e.strstart : O - 1, t === l ? (he(e, !0), e.strm.avail_out === 0 ? le : ue) : e.last_lit && (he(e, !1), e.strm.avail_out === 0) ? F : ce;
	}
	function H(e, t) {
		for (var r, i, a, s, c = e.window;;) {
			if (e.lookahead <= k) {
				if (z(e), e.lookahead <= k && t === o) return F;
				if (e.lookahead === 0) break;
			}
			if (e.match_length = 0, e.lookahead >= O && e.strstart > 0 && (a = e.strstart - 1, i = c[a], i === c[++a] && i === c[++a] && i === c[++a])) {
				s = e.strstart + k;
				do				;
while (i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && a < s);
				e.match_length = k - (s - a), e.match_length > e.lookahead && (e.match_length = e.lookahead);
			}
			if (e.match_length >= O ? (r = n._tr_tally(e, 1, e.match_length - O), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (he(e, !1), e.strm.avail_out === 0)) return F;
		}
		return e.insert = 0, t === l ? (he(e, !0), e.strm.avail_out === 0 ? le : ue) : e.last_lit && (he(e, !1), e.strm.avail_out === 0) ? F : ce;
	}
	function U(e, t) {
		for (var r;;) {
			if (e.lookahead === 0 && (z(e), e.lookahead === 0)) {
				if (t === o) return F;
				break;
			}
			if (e.match_length = 0, r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (he(e, !1), e.strm.avail_out === 0)) return F;
		}
		return e.insert = 0, t === l ? (he(e, !0), e.strm.avail_out === 0 ? le : ue) : e.last_lit && (he(e, !1), e.strm.avail_out === 0) ? F : ce;
	}
	function ye(e, t, n, r, i) {
		this.good_length = e, this.max_lazy = t, this.nice_length = n, this.max_chain = r, this.func = i;
	}
	var be = [
		new ye(0, 0, 0, 0, ve),
		new ye(4, 4, 8, 4, B),
		new ye(4, 5, 16, 8, B),
		new ye(4, 6, 32, 32, B),
		new ye(4, 4, 16, 16, V),
		new ye(8, 16, 32, 32, V),
		new ye(8, 16, 128, 128, V),
		new ye(8, 32, 128, 256, V),
		new ye(32, 128, 258, 1024, V),
		new ye(32, 258, 258, 4096, V)
	];
	function xe(e) {
		e.window_size = 2 * e.w_size, I(e.head), e.max_lazy_match = be[e.level].max_lazy, e.good_match = be[e.level].good_length, e.nice_match = be[e.level].nice_length, e.max_chain_length = be[e.level].max_chain, e.strstart = 0, e.block_start = 0, e.lookahead = 0, e.insert = 0, e.match_length = e.prev_length = O - 1, e.match_available = 0, e.ins_h = 0;
	}
	function Se() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = C, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new t.Buf16(ne * 2), this.dyn_dtree = new t.Buf16((2 * D + 1) * 2), this.bl_tree = new t.Buf16((2 * te + 1) * 2), I(this.dyn_ltree), I(this.dyn_dtree), I(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new t.Buf16(re + 1), this.heap = new t.Buf16(2 * ee + 1), I(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new t.Buf16(2 * ee + 1), I(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function W(e) {
		var t;
		return !e || !e.state ? fe(e, p) : (e.total_in = e.total_out = 0, e.data_type = S, t = e.state, t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? ae : N, e.adler = t.wrap === 2 ? 0 : 1, t.last_flush = o, n._tr_init(t), d);
	}
	function Ce(e) {
		var t = W(e);
		return t === d && xe(e.state), t;
	}
	function G(e, t) {
		return !e || !e.state || e.state.wrap !== 2 ? p : (e.state.gzhead = t, d);
	}
	function we(e, n, r, i, a, o) {
		if (!e) return p;
		var s = 1;
		if (n === g && (n = 6), i < 0 ? (s = 0, i = -i) : i > 15 && (s = 2, i -= 16), a < 1 || a > w || r !== C || i < 8 || i > 15 || n < 0 || n > 9 || o < 0 || o > b) return fe(e, p);
		i === 8 && (i = 9);
		var c = new Se();
		return e.state = c, c.strm = e, c.wrap = s, c.gzhead = null, c.w_bits = i, c.w_size = 1 << c.w_bits, c.w_mask = c.w_size - 1, c.hash_bits = a + 7, c.hash_size = 1 << c.hash_bits, c.hash_mask = c.hash_size - 1, c.hash_shift = ~~((c.hash_bits + O - 1) / O), c.window = new t.Buf8(c.w_size * 2), c.head = new t.Buf16(c.hash_size), c.prev = new t.Buf16(c.w_size), c.lit_bufsize = 1 << a + 6, c.pending_buf_size = c.lit_bufsize * 4, c.pending_buf = new t.Buf8(c.pending_buf_size), c.d_buf = 1 * c.lit_bufsize, c.l_buf = 3 * c.lit_bufsize, c.level = n, c.strategy = o, c.method = r, Ce(e);
	}
	function Te(e, t) {
		return we(e, t, C, T, E, x);
	}
	function Ee(e, t) {
		var r, a, m, g;
		if (!e || !e.state || t > u || t < 0) return e ? fe(e, p) : p;
		if (a = e.state, !e.output || !e.input && e.avail_in !== 0 || a.status === P && t !== l) return fe(e, e.avail_out === 0 ? h : p);
		if (a.strm = e, r = a.last_flush, a.last_flush = t, a.status === ae) if (a.wrap === 2) e.adler = 0, L(a, 31), L(a, 139), L(a, 8), a.gzhead ? (L(a, +!!a.gzhead.text + (a.gzhead.hcrc ? 2 : 0) + (a.gzhead.extra ? 4 : 0) + (a.gzhead.name ? 8 : 0) + (a.gzhead.comment ? 16 : 0)), L(a, a.gzhead.time & 255), L(a, a.gzhead.time >> 8 & 255), L(a, a.gzhead.time >> 16 & 255), L(a, a.gzhead.time >> 24 & 255), L(a, a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0), L(a, a.gzhead.os & 255), a.gzhead.extra && a.gzhead.extra.length && (L(a, a.gzhead.extra.length & 255), L(a, a.gzhead.extra.length >> 8 & 255)), a.gzhead.hcrc && (e.adler = i(e.adler, a.pending_buf, a.pending, 0)), a.gzindex = 0, a.status = oe) : (L(a, 0), L(a, 0), L(a, 0), L(a, 0), L(a, 0), L(a, a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0), L(a, de), a.status = N);
		else {
			var _ = C + (a.w_bits - 8 << 4) << 8, b = -1;
			b = a.strategy >= v || a.level < 2 ? 0 : a.level < 6 ? 1 : a.level === 6 ? 2 : 3, _ |= b << 6, a.strstart !== 0 && (_ |= ie), _ += 31 - _ % 31, a.status = N, R(a, _), a.strstart !== 0 && (R(a, e.adler >>> 16), R(a, e.adler & 65535)), e.adler = 1;
		}
		if (a.status === oe) if (a.gzhead.extra) {
			for (m = a.pending; a.gzindex < (a.gzhead.extra.length & 65535) && !(a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), me(e), m = a.pending, a.pending === a.pending_buf_size));) L(a, a.gzhead.extra[a.gzindex] & 255), a.gzindex++;
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), a.gzindex === a.gzhead.extra.length && (a.gzindex = 0, a.status = j);
		} else a.status = j;
		if (a.status === j) if (a.gzhead.name) {
			m = a.pending;
			do {
				if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), me(e), m = a.pending, a.pending === a.pending_buf_size)) {
					g = 1;
					break;
				}
				g = a.gzindex < a.gzhead.name.length ? a.gzhead.name.charCodeAt(a.gzindex++) & 255 : 0, L(a, g);
			} while (g !== 0);
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), g === 0 && (a.gzindex = 0, a.status = se);
		} else a.status = se;
		if (a.status === se) if (a.gzhead.comment) {
			m = a.pending;
			do {
				if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), me(e), m = a.pending, a.pending === a.pending_buf_size)) {
					g = 1;
					break;
				}
				g = a.gzindex < a.gzhead.comment.length ? a.gzhead.comment.charCodeAt(a.gzindex++) & 255 : 0, L(a, g);
			} while (g !== 0);
			a.gzhead.hcrc && a.pending > m && (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)), g === 0 && (a.status = M);
		} else a.status = M;
		if (a.status === M && (a.gzhead.hcrc ? (a.pending + 2 > a.pending_buf_size && me(e), a.pending + 2 <= a.pending_buf_size && (L(a, e.adler & 255), L(a, e.adler >> 8 & 255), e.adler = 0, a.status = N)) : a.status = N), a.pending !== 0) {
			if (me(e), e.avail_out === 0) return a.last_flush = -1, d;
		} else if (e.avail_in === 0 && pe(t) <= pe(r) && t !== l) return fe(e, h);
		if (a.status === P && e.avail_in !== 0) return fe(e, h);
		if (e.avail_in !== 0 || a.lookahead !== 0 || t !== o && a.status !== P) {
			var x = a.strategy === v ? U(a, t) : a.strategy === y ? H(a, t) : be[a.level].func(a, t);
			if ((x === le || x === ue) && (a.status = P), x === F || x === le) return e.avail_out === 0 && (a.last_flush = -1), d;
			if (x === ce && (t === s ? n._tr_align(a) : t !== u && (n._tr_stored_block(a, 0, 0, !1), t === c && (I(a.head), a.lookahead === 0 && (a.strstart = 0, a.block_start = 0, a.insert = 0))), me(e), e.avail_out === 0)) return a.last_flush = -1, d;
		}
		return t === l ? a.wrap <= 0 ? f : (a.wrap === 2 ? (L(a, e.adler & 255), L(a, e.adler >> 8 & 255), L(a, e.adler >> 16 & 255), L(a, e.adler >> 24 & 255), L(a, e.total_in & 255), L(a, e.total_in >> 8 & 255), L(a, e.total_in >> 16 & 255), L(a, e.total_in >> 24 & 255)) : (R(a, e.adler >>> 16), R(a, e.adler & 65535)), me(e), a.wrap > 0 && (a.wrap = -a.wrap), a.pending === 0 ? f : d) : d;
	}
	function De(e) {
		var t;
		return !e || !e.state ? p : (t = e.state.status, t !== ae && t !== oe && t !== j && t !== se && t !== M && t !== N && t !== P ? fe(e, p) : (e.state = null, t === N ? fe(e, m) : d));
	}
	function Oe(e, n) {
		var i = n.length, a, o, s, c, l, u, f, m;
		if (!e || !e.state || (a = e.state, c = a.wrap, c === 2 || c === 1 && a.status !== ae || a.lookahead)) return p;
		for (c === 1 && (e.adler = r(e.adler, n, i, 0)), a.wrap = 0, i >= a.w_size && (c === 0 && (I(a.head), a.strstart = 0, a.block_start = 0, a.insert = 0), m = new t.Buf8(a.w_size), t.arraySet(m, n, i - a.w_size, a.w_size, 0), n = m, i = a.w_size), l = e.avail_in, u = e.next_in, f = e.input, e.avail_in = i, e.next_in = 0, e.input = n, z(a); a.lookahead >= O;) {
			o = a.strstart, s = a.lookahead - (O - 1);
			do
				a.ins_h = (a.ins_h << a.hash_shift ^ a.window[o + O - 1]) & a.hash_mask, a.prev[o & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = o, o++;
			while (--s);
			a.strstart = o, a.lookahead = O - 1, z(a);
		}
		return a.strstart += a.lookahead, a.block_start = a.strstart, a.insert = a.lookahead, a.lookahead = 0, a.match_length = a.prev_length = O - 1, a.match_available = 0, e.next_in = u, e.input = f, e.avail_in = l, a.wrap = c, d;
	}
	e.deflateInit = Te, e.deflateInit2 = we, e.deflateReset = Ce, e.deflateResetKeep = W, e.deflateSetHeader = G, e.deflate = Ee, e.deflateEnd = De, e.deflateSetDictionary = Oe, e.deflateInfo = "pako deflate (from Nodeca project)";
})), hp = /* @__PURE__ */ o(((e) => {
	var t = lp(), n = !0, r = !0;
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
})), gp = /* @__PURE__ */ o(((e, t) => {
	function n() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	t.exports = n;
})), _p = /* @__PURE__ */ o(((e) => {
	var t = mp(), n = lp(), r = hp(), i = pp(), a = gp(), o = Object.prototype.toString, s = 0, c = 4, l = 0, u = 1, d = 2, f = -1, p = 0, m = 8;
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
})), vp = /* @__PURE__ */ o(((e, t) => {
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
})), yp = /* @__PURE__ */ o(((e, t) => {
	var n = lp(), r = 15, i = 852, a = 592, o = 0, s = 1, c = 2, l = [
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
		var y = v.bits, b = 0, x = 0, S = 0, C = 0, w = 0, T = 0, E = 0, ee = 0, D = 0, te = 0, ne, re, O, k, A, ie = null, ae = 0, oe, j = new n.Buf16(r + 1), se = new n.Buf16(r + 1), M = null, N = 0, P, F, ce;
		for (b = 0; b <= r; b++) j[b] = 0;
		for (x = 0; x < m; x++) j[t[p + x]]++;
		for (w = y, C = r; C >= 1 && j[C] === 0; C--);
		if (w > C && (w = C), C === 0) return h[g++] = 20971520, h[g++] = 20971520, v.bits = 1, 0;
		for (S = 1; S < C && j[S] === 0; S++);
		for (w < S && (w = S), ee = 1, b = 1; b <= r; b++) if (ee <<= 1, ee -= j[b], ee < 0) return -1;
		if (ee > 0 && (e === o || C !== 1)) return -1;
		for (se[1] = 0, b = 1; b < r; b++) se[b + 1] = se[b] + j[b];
		for (x = 0; x < m; x++) t[p + x] !== 0 && (_[se[t[p + x]]++] = x);
		if (e === o ? (ie = M = _, oe = 19) : e === s ? (ie = l, ae -= 257, M = u, N -= 257, oe = 256) : (ie = d, M = f, oe = -1), te = 0, x = 0, b = S, A = g, T = w, E = 0, O = -1, D = 1 << w, k = D - 1, e === s && D > i || e === c && D > a) return 1;
		for (;;) {
			P = b - E, _[x] < oe ? (F = 0, ce = _[x]) : _[x] > oe ? (F = M[N + _[x]], ce = ie[ae + _[x]]) : (F = 96, ce = 0), ne = 1 << b - E, re = 1 << T, S = re;
			do
				re -= ne, h[A + (te >> E) + re] = P << 24 | F << 16 | ce | 0;
			while (re !== 0);
			for (ne = 1 << b - 1; te & ne;) ne >>= 1;
			if (ne === 0 ? te = 0 : (te &= ne - 1, te += ne), x++, --j[b] === 0) {
				if (b === C) break;
				b = t[p + _[x]];
			}
			if (b > w && (te & k) !== O) {
				for (E === 0 && (E = w), A += S, T = b - E, ee = 1 << T; T + E < C && (ee -= j[T + E], !(ee <= 0));) T++, ee <<= 1;
				if (D += 1 << T, e === s && D > i || e === c && D > a) return 1;
				O = te & k, h[O] = w << 24 | T << 16 | A - g | 0;
			}
		}
		return te !== 0 && (h[A + te] = b - E << 24 | 4194304), v.bits = w, 0;
	};
})), bp = /* @__PURE__ */ o(((e) => {
	var t = lp(), n = dp(), r = fp(), i = vp(), a = yp(), o = 0, s = 1, c = 2, l = 4, u = 5, d = 6, f = 0, p = 1, m = 2, h = -2, g = -3, _ = -4, v = -5, y = 8, b = 1, x = 2, S = 3, C = 4, w = 5, T = 6, E = 7, ee = 8, D = 9, te = 10, ne = 11, re = 12, O = 13, k = 14, A = 15, ie = 16, ae = 17, oe = 18, j = 19, se = 20, M = 21, N = 22, P = 23, F = 24, ce = 25, le = 26, ue = 27, de = 28, fe = 29, pe = 30, I = 31, me = 32, he = 852, L = 592, R = 15;
	function ge(e) {
		return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
	}
	function _e() {
		this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new t.Buf16(320), this.work = new t.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function z(e) {
		var n;
		return !e || !e.state ? h : (n = e.state, e.total_in = e.total_out = n.total = 0, e.msg = "", n.wrap && (e.adler = n.wrap & 1), n.mode = b, n.last = 0, n.havedict = 0, n.dmax = 32768, n.head = null, n.hold = 0, n.bits = 0, n.lencode = n.lendyn = new t.Buf32(he), n.distcode = n.distdyn = new t.Buf32(L), n.sane = 1, n.back = -1, f);
	}
	function ve(e) {
		var t;
		return !e || !e.state ? h : (t = e.state, t.wsize = 0, t.whave = 0, t.wnext = 0, z(e));
	}
	function B(e, t) {
		var n, r;
		return !e || !e.state || (r = e.state, t < 0 ? (n = 0, t = -t) : (n = (t >> 4) + 1, t < 48 && (t &= 15)), t && (t < 8 || t > 15)) ? h : (r.window !== null && r.wbits !== t && (r.window = null), r.wrap = n, r.wbits = t, ve(e));
	}
	function V(e, t) {
		var n, r;
		return e ? (r = new _e(), e.state = r, r.window = null, n = B(e, t), n !== f && (e.state = null), n) : h;
	}
	function H(e) {
		return V(e, R);
	}
	var U = !0, ye, be;
	function xe(e) {
		if (U) {
			var n;
			for (ye = new t.Buf32(512), be = new t.Buf32(32), n = 0; n < 144;) e.lens[n++] = 8;
			for (; n < 256;) e.lens[n++] = 9;
			for (; n < 280;) e.lens[n++] = 7;
			for (; n < 288;) e.lens[n++] = 8;
			for (a(s, e.lens, 0, 288, ye, 0, e.work, { bits: 9 }), n = 0; n < 32;) e.lens[n++] = 5;
			a(c, e.lens, 0, 32, be, 0, e.work, { bits: 5 }), U = !1;
		}
		e.lencode = ye, e.lenbits = 9, e.distcode = be, e.distbits = 5;
	}
	function Se(e, n, r, i) {
		var a, o = e.state;
		return o.window === null && (o.wsize = 1 << o.wbits, o.wnext = 0, o.whave = 0, o.window = new t.Buf8(o.wsize)), i >= o.wsize ? (t.arraySet(o.window, n, r - o.wsize, o.wsize, 0), o.wnext = 0, o.whave = o.wsize) : (a = o.wsize - o.wnext, a > i && (a = i), t.arraySet(o.window, n, r - i, a, o.wnext), i -= a, i ? (t.arraySet(o.window, n, r - i, i, 0), o.wnext = i, o.whave = o.wsize) : (o.wnext += a, o.wnext === o.wsize && (o.wnext = 0), o.whave < o.wsize && (o.whave += a))), 0;
	}
	function W(e, he) {
		var L, R, _e, z, ve, B, V, H, U, ye, be, W, Ce, G, we = 0, Te, Ee, De, Oe, ke, Ae, je, K, Me = new t.Buf8(4), Ne, Pe, Fe = [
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
		L = e.state, L.mode === re && (L.mode = O), ve = e.next_out, _e = e.output, V = e.avail_out, z = e.next_in, R = e.input, B = e.avail_in, H = L.hold, U = L.bits, ye = B, be = V, K = f;
		inf_leave: for (;;) switch (L.mode) {
			case b:
				if (L.wrap === 0) {
					L.mode = O;
					break;
				}
				for (; U < 16;) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				if (L.wrap & 2 && H === 35615) {
					L.check = 0, Me[0] = H & 255, Me[1] = H >>> 8 & 255, L.check = r(L.check, Me, 2, 0), H = 0, U = 0, L.mode = x;
					break;
				}
				if (L.flags = 0, L.head && (L.head.done = !1), !(L.wrap & 1) || (((H & 255) << 8) + (H >> 8)) % 31) {
					e.msg = "incorrect header check", L.mode = pe;
					break;
				}
				if ((H & 15) !== y) {
					e.msg = "unknown compression method", L.mode = pe;
					break;
				}
				if (H >>>= 4, U -= 4, je = (H & 15) + 8, L.wbits === 0) L.wbits = je;
				else if (je > L.wbits) {
					e.msg = "invalid window size", L.mode = pe;
					break;
				}
				L.dmax = 1 << je, e.adler = L.check = 1, L.mode = H & 512 ? te : re, H = 0, U = 0;
				break;
			case x:
				for (; U < 16;) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				if (L.flags = H, (L.flags & 255) !== y) {
					e.msg = "unknown compression method", L.mode = pe;
					break;
				}
				if (L.flags & 57344) {
					e.msg = "unknown header flags set", L.mode = pe;
					break;
				}
				L.head && (L.head.text = H >> 8 & 1), L.flags & 512 && (Me[0] = H & 255, Me[1] = H >>> 8 & 255, L.check = r(L.check, Me, 2, 0)), H = 0, U = 0, L.mode = S;
			case S:
				for (; U < 32;) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				L.head && (L.head.time = H), L.flags & 512 && (Me[0] = H & 255, Me[1] = H >>> 8 & 255, Me[2] = H >>> 16 & 255, Me[3] = H >>> 24 & 255, L.check = r(L.check, Me, 4, 0)), H = 0, U = 0, L.mode = C;
			case C:
				for (; U < 16;) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				L.head && (L.head.xflags = H & 255, L.head.os = H >> 8), L.flags & 512 && (Me[0] = H & 255, Me[1] = H >>> 8 & 255, L.check = r(L.check, Me, 2, 0)), H = 0, U = 0, L.mode = w;
			case w:
				if (L.flags & 1024) {
					for (; U < 16;) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					L.length = H, L.head && (L.head.extra_len = H), L.flags & 512 && (Me[0] = H & 255, Me[1] = H >>> 8 & 255, L.check = r(L.check, Me, 2, 0)), H = 0, U = 0;
				} else L.head && (L.head.extra = null);
				L.mode = T;
			case T:
				if (L.flags & 1024 && (W = L.length, W > B && (W = B), W && (L.head && (je = L.head.extra_len - L.length, L.head.extra || (L.head.extra = Array(L.head.extra_len)), t.arraySet(L.head.extra, R, z, W, je)), L.flags & 512 && (L.check = r(L.check, R, W, z)), B -= W, z += W, L.length -= W), L.length)) break inf_leave;
				L.length = 0, L.mode = E;
			case E:
				if (L.flags & 2048) {
					if (B === 0) break inf_leave;
					W = 0;
					do
						je = R[z + W++], L.head && je && L.length < 65536 && (L.head.name += String.fromCharCode(je));
					while (je && W < B);
					if (L.flags & 512 && (L.check = r(L.check, R, W, z)), B -= W, z += W, je) break inf_leave;
				} else L.head && (L.head.name = null);
				L.length = 0, L.mode = ee;
			case ee:
				if (L.flags & 4096) {
					if (B === 0) break inf_leave;
					W = 0;
					do
						je = R[z + W++], L.head && je && L.length < 65536 && (L.head.comment += String.fromCharCode(je));
					while (je && W < B);
					if (L.flags & 512 && (L.check = r(L.check, R, W, z)), B -= W, z += W, je) break inf_leave;
				} else L.head && (L.head.comment = null);
				L.mode = D;
			case D:
				if (L.flags & 512) {
					for (; U < 16;) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					if (H !== (L.check & 65535)) {
						e.msg = "header crc mismatch", L.mode = pe;
						break;
					}
					H = 0, U = 0;
				}
				L.head && (L.head.hcrc = L.flags >> 9 & 1, L.head.done = !0), e.adler = L.check = 0, L.mode = re;
				break;
			case te:
				for (; U < 32;) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				e.adler = L.check = ge(H), H = 0, U = 0, L.mode = ne;
			case ne:
				if (L.havedict === 0) return e.next_out = ve, e.avail_out = V, e.next_in = z, e.avail_in = B, L.hold = H, L.bits = U, m;
				e.adler = L.check = 1, L.mode = re;
			case re: if (he === u || he === d) break inf_leave;
			case O:
				if (L.last) {
					H >>>= U & 7, U -= U & 7, L.mode = ue;
					break;
				}
				for (; U < 3;) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				switch (L.last = H & 1, H >>>= 1, --U, H & 3) {
					case 0:
						L.mode = k;
						break;
					case 1:
						if (xe(L), L.mode = se, he === d) {
							H >>>= 2, U -= 2;
							break inf_leave;
						}
						break;
					case 2:
						L.mode = ae;
						break;
					case 3: e.msg = "invalid block type", L.mode = pe;
				}
				H >>>= 2, U -= 2;
				break;
			case k:
				for (H >>>= U & 7, U -= U & 7; U < 32;) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				if ((H & 65535) != (H >>> 16 ^ 65535)) {
					e.msg = "invalid stored block lengths", L.mode = pe;
					break;
				}
				if (L.length = H & 65535, H = 0, U = 0, L.mode = A, he === d) break inf_leave;
			case A: L.mode = ie;
			case ie:
				if (W = L.length, W) {
					if (W > B && (W = B), W > V && (W = V), W === 0) break inf_leave;
					t.arraySet(_e, R, z, W, ve), B -= W, z += W, V -= W, ve += W, L.length -= W;
					break;
				}
				L.mode = re;
				break;
			case ae:
				for (; U < 14;) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				if (L.nlen = (H & 31) + 257, H >>>= 5, U -= 5, L.ndist = (H & 31) + 1, H >>>= 5, U -= 5, L.ncode = (H & 15) + 4, H >>>= 4, U -= 4, L.nlen > 286 || L.ndist > 30) {
					e.msg = "too many length or distance symbols", L.mode = pe;
					break;
				}
				L.have = 0, L.mode = oe;
			case oe:
				for (; L.have < L.ncode;) {
					for (; U < 3;) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					L.lens[Fe[L.have++]] = H & 7, H >>>= 3, U -= 3;
				}
				for (; L.have < 19;) L.lens[Fe[L.have++]] = 0;
				if (L.lencode = L.lendyn, L.lenbits = 7, Ne = { bits: L.lenbits }, K = a(o, L.lens, 0, 19, L.lencode, 0, L.work, Ne), L.lenbits = Ne.bits, K) {
					e.msg = "invalid code lengths set", L.mode = pe;
					break;
				}
				L.have = 0, L.mode = j;
			case j:
				for (; L.have < L.nlen + L.ndist;) {
					for (; we = L.lencode[H & (1 << L.lenbits) - 1], Te = we >>> 24, Ee = we >>> 16 & 255, De = we & 65535, !(Te <= U);) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					if (De < 16) H >>>= Te, U -= Te, L.lens[L.have++] = De;
					else {
						if (De === 16) {
							for (Pe = Te + 2; U < Pe;) {
								if (B === 0) break inf_leave;
								B--, H += R[z++] << U, U += 8;
							}
							if (H >>>= Te, U -= Te, L.have === 0) {
								e.msg = "invalid bit length repeat", L.mode = pe;
								break;
							}
							je = L.lens[L.have - 1], W = 3 + (H & 3), H >>>= 2, U -= 2;
						} else if (De === 17) {
							for (Pe = Te + 3; U < Pe;) {
								if (B === 0) break inf_leave;
								B--, H += R[z++] << U, U += 8;
							}
							H >>>= Te, U -= Te, je = 0, W = 3 + (H & 7), H >>>= 3, U -= 3;
						} else {
							for (Pe = Te + 7; U < Pe;) {
								if (B === 0) break inf_leave;
								B--, H += R[z++] << U, U += 8;
							}
							H >>>= Te, U -= Te, je = 0, W = 11 + (H & 127), H >>>= 7, U -= 7;
						}
						if (L.have + W > L.nlen + L.ndist) {
							e.msg = "invalid bit length repeat", L.mode = pe;
							break;
						}
						for (; W--;) L.lens[L.have++] = je;
					}
				}
				if (L.mode === pe) break;
				if (L.lens[256] === 0) {
					e.msg = "invalid code -- missing end-of-block", L.mode = pe;
					break;
				}
				if (L.lenbits = 9, Ne = { bits: L.lenbits }, K = a(s, L.lens, 0, L.nlen, L.lencode, 0, L.work, Ne), L.lenbits = Ne.bits, K) {
					e.msg = "invalid literal/lengths set", L.mode = pe;
					break;
				}
				if (L.distbits = 6, L.distcode = L.distdyn, Ne = { bits: L.distbits }, K = a(c, L.lens, L.nlen, L.ndist, L.distcode, 0, L.work, Ne), L.distbits = Ne.bits, K) {
					e.msg = "invalid distances set", L.mode = pe;
					break;
				}
				if (L.mode = se, he === d) break inf_leave;
			case se: L.mode = M;
			case M:
				if (B >= 6 && V >= 258) {
					e.next_out = ve, e.avail_out = V, e.next_in = z, e.avail_in = B, L.hold = H, L.bits = U, i(e, be), ve = e.next_out, _e = e.output, V = e.avail_out, z = e.next_in, R = e.input, B = e.avail_in, H = L.hold, U = L.bits, L.mode === re && (L.back = -1);
					break;
				}
				for (L.back = 0; we = L.lencode[H & (1 << L.lenbits) - 1], Te = we >>> 24, Ee = we >>> 16 & 255, De = we & 65535, !(Te <= U);) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				if (Ee && !(Ee & 240)) {
					for (Oe = Te, ke = Ee, Ae = De; we = L.lencode[Ae + ((H & (1 << Oe + ke) - 1) >> Oe)], Te = we >>> 24, Ee = we >>> 16 & 255, De = we & 65535, !(Oe + Te <= U);) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					H >>>= Oe, U -= Oe, L.back += Oe;
				}
				if (H >>>= Te, U -= Te, L.back += Te, L.length = De, Ee === 0) {
					L.mode = le;
					break;
				}
				if (Ee & 32) {
					L.back = -1, L.mode = re;
					break;
				}
				if (Ee & 64) {
					e.msg = "invalid literal/length code", L.mode = pe;
					break;
				}
				L.extra = Ee & 15, L.mode = N;
			case N:
				if (L.extra) {
					for (Pe = L.extra; U < Pe;) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					L.length += H & (1 << L.extra) - 1, H >>>= L.extra, U -= L.extra, L.back += L.extra;
				}
				L.was = L.length, L.mode = P;
			case P:
				for (; we = L.distcode[H & (1 << L.distbits) - 1], Te = we >>> 24, Ee = we >>> 16 & 255, De = we & 65535, !(Te <= U);) {
					if (B === 0) break inf_leave;
					B--, H += R[z++] << U, U += 8;
				}
				if (!(Ee & 240)) {
					for (Oe = Te, ke = Ee, Ae = De; we = L.distcode[Ae + ((H & (1 << Oe + ke) - 1) >> Oe)], Te = we >>> 24, Ee = we >>> 16 & 255, De = we & 65535, !(Oe + Te <= U);) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					H >>>= Oe, U -= Oe, L.back += Oe;
				}
				if (H >>>= Te, U -= Te, L.back += Te, Ee & 64) {
					e.msg = "invalid distance code", L.mode = pe;
					break;
				}
				L.offset = De, L.extra = Ee & 15, L.mode = F;
			case F:
				if (L.extra) {
					for (Pe = L.extra; U < Pe;) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					L.offset += H & (1 << L.extra) - 1, H >>>= L.extra, U -= L.extra, L.back += L.extra;
				}
				if (L.offset > L.dmax) {
					e.msg = "invalid distance too far back", L.mode = pe;
					break;
				}
				L.mode = ce;
			case ce:
				if (V === 0) break inf_leave;
				if (W = be - V, L.offset > W) {
					if (W = L.offset - W, W > L.whave && L.sane) {
						e.msg = "invalid distance too far back", L.mode = pe;
						break;
					}
					W > L.wnext ? (W -= L.wnext, Ce = L.wsize - W) : Ce = L.wnext - W, W > L.length && (W = L.length), G = L.window;
				} else G = _e, Ce = ve - L.offset, W = L.length;
				W > V && (W = V), V -= W, L.length -= W;
				do
					_e[ve++] = G[Ce++];
				while (--W);
				L.length === 0 && (L.mode = M);
				break;
			case le:
				if (V === 0) break inf_leave;
				_e[ve++] = L.length, V--, L.mode = M;
				break;
			case ue:
				if (L.wrap) {
					for (; U < 32;) {
						if (B === 0) break inf_leave;
						B--, H |= R[z++] << U, U += 8;
					}
					if (be -= V, e.total_out += be, L.total += be, be && (e.adler = L.check = L.flags ? r(L.check, _e, be, ve - be) : n(L.check, _e, be, ve - be)), be = V, (L.flags ? H : ge(H)) !== L.check) {
						e.msg = "incorrect data check", L.mode = pe;
						break;
					}
					H = 0, U = 0;
				}
				L.mode = de;
			case de:
				if (L.wrap && L.flags) {
					for (; U < 32;) {
						if (B === 0) break inf_leave;
						B--, H += R[z++] << U, U += 8;
					}
					if (H !== (L.total & 4294967295)) {
						e.msg = "incorrect length check", L.mode = pe;
						break;
					}
					H = 0, U = 0;
				}
				L.mode = fe;
			case fe:
				K = p;
				break inf_leave;
			case pe:
				K = g;
				break inf_leave;
			case I: return _;
			case me:
			default: return h;
		}
		return e.next_out = ve, e.avail_out = V, e.next_in = z, e.avail_in = B, L.hold = H, L.bits = U, (L.wsize || be !== e.avail_out && L.mode < pe && (L.mode < ue || he !== l)) && Se(e, e.output, e.next_out, be - e.avail_out) ? (L.mode = I, _) : (ye -= e.avail_in, be -= e.avail_out, e.total_in += ye, e.total_out += be, L.total += be, L.wrap && be && (e.adler = L.check = L.flags ? r(L.check, _e, be, e.next_out - be) : n(L.check, _e, be, e.next_out - be)), e.data_type = L.bits + (L.last ? 64 : 0) + (L.mode === re ? 128 : 0) + (L.mode === se || L.mode === A ? 256 : 0), (ye === 0 && be === 0 || he === l) && K === f && (K = v), K);
	}
	function Ce(e) {
		if (!e || !e.state) return h;
		var t = e.state;
		return t.window &&= null, e.state = null, f;
	}
	function G(e, t) {
		var n;
		return !e || !e.state || (n = e.state, !(n.wrap & 2)) ? h : (n.head = t, t.done = !1, f);
	}
	function we(e, t) {
		var r = t.length, i, a, o;
		return !e || !e.state || (i = e.state, i.wrap !== 0 && i.mode !== ne) ? h : i.mode === ne && (a = 1, a = n(a, t, r, 0), a !== i.check) ? g : (o = Se(e, t, r, r), o ? (i.mode = I, _) : (i.havedict = 1, f));
	}
	e.inflateReset = ve, e.inflateReset2 = B, e.inflateResetKeep = z, e.inflateInit = H, e.inflateInit2 = V, e.inflate = W, e.inflateEnd = Ce, e.inflateGetHeader = G, e.inflateSetDictionary = we, e.inflateInfo = "pako inflate (from Nodeca project)";
})), xp = /* @__PURE__ */ o(((e, t) => {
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
})), Sp = /* @__PURE__ */ o(((e, t) => {
	function n() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	t.exports = n;
})), Cp = /* @__PURE__ */ o(((e) => {
	var t = bp(), n = lp(), r = hp(), i = xp(), a = pp(), o = gp(), s = Sp(), c = Object.prototype.toString;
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
})), wp = /* @__PURE__ */ o(((e, t) => {
	var n = lp().assign, r = _p(), i = Cp(), a = xp(), o = {};
	n(o, r, i, a), t.exports = o;
})), Tp = /* @__PURE__ */ o(((e, t) => {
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
})), Ep = /* @__PURE__ */ o(((e, t) => {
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
})), Dp = /* @__PURE__ */ o(((e, t) => {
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
})), Op = /* @__PURE__ */ o(((e, t) => {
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
})), kp = /* @__PURE__ */ o(((e, t) => {
	var n = Op();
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
})), Ap = /* @__PURE__ */ c(sf(), 1), jp = /* @__PURE__ */ c(sp(), 1), Mp = /* @__PURE__ */ c(cp(), 1), Np = /* @__PURE__ */ c(wp(), 1), Pp = /* @__PURE__ */ c(Tp(), 1), Fp = /* @__PURE__ */ c(Ep(), 1), Ip = /* @__PURE__ */ c(Dp(), 1), Lp = /* @__PURE__ */ c(kp(), 1), Rp = class e extends Error {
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
}, zp = class e extends Rp {
	constructor(t) {
		super(`Modifying the index is not possible because you have unmerged files: ${t.toString}. Fix them up in the work tree, and then use 'git add/rm as appropriate to mark resolution and make a commit.`), this.code = this.name = e.code, this.data = { filepaths: t };
	}
};
zp.code = "UnmergedPathsError";
var Bp = class e extends Rp {
	constructor(t) {
		super(`An internal error caused this command to fail.\n\nIf you're using an application that depends on isomorphic-git, please report this error to that application's developers.\n\nIf you're a developer and you believe this is a bug in isomorphic-git, please file an issue at https://github.com/isomorphic-git/isomorphic-git/issues with a minimal reproduction, version and environment details, and this error message: ${t}`), this.code = this.name = e.code, this.data = { message: t };
	}
};
Bp.code = "InternalError";
var Vp = class e extends Rp {
	constructor(t) {
		super(`The filepath "${t}" contains unsafe character sequences`), this.code = this.name = e.code, this.data = { filepath: t };
	}
};
Vp.code = "UnsafeFilepathError";
var Hp = class {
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
function Up(e, t) {
	return -(e < t) || +(e > t);
}
function Wp(e, t) {
	return Up(e.path, t.path);
}
function Gp(e) {
	let t = e > 0 ? e >> 12 : 0;
	t !== 4 && t !== 8 && t !== 10 && t !== 14 && (t = 8);
	let n = e & 511;
	return n = n & 73 ? 493 : 420, t !== 8 && (n = 0), (t << 12) + n;
}
var Kp = 2 ** 32;
function qp(e, t, n, r) {
	if (e !== void 0 && t !== void 0) return [e, t];
	n === void 0 && (n = r.valueOf());
	let i = Math.floor(n / 1e3);
	return [i, (n - i * 1e3) * 1e6];
}
function Jp(e) {
	let [t, n] = qp(e.ctimeSeconds, e.ctimeNanoseconds, e.ctimeMs, e.ctime), [r, i] = qp(e.mtimeSeconds, e.mtimeNanoseconds, e.mtimeMs, e.mtime);
	return {
		ctimeSeconds: t % Kp,
		ctimeNanoseconds: n % Kp,
		mtimeSeconds: r % Kp,
		mtimeNanoseconds: i % Kp,
		dev: e.dev % Kp,
		ino: e.ino % Kp,
		mode: Gp(e.mode % Kp),
		uid: e.uid % Kp,
		gid: e.gid % Kp,
		size: e.size > -1 ? e.size % Kp : 0
	};
}
function Yp(e) {
	let t = "";
	for (let n of new Uint8Array(e)) n < 16 && (t += "0"), t += n.toString(16);
	return t;
}
var Xp = null;
async function Zp(e) {
	return Xp === null && (Xp = await em()), Xp ? $p(e) : Qp(e);
}
function Qp(e) {
	return new jp.default().update(e).digest("hex");
}
async function $p(e) {
	return Yp(await crypto.subtle.digest("SHA-1", e));
}
async function em() {
	try {
		return await $p(new Uint8Array([])) === "da39a3ee5e6b4b0d3255bfef95601890afd80709";
	} catch {}
	return !1;
}
function tm(e) {
	return {
		assumeValid: !!(e & 32768),
		extended: !!(e & 16384),
		stage: (e & 12288) >> 12,
		nameLength: e & 4095
	};
}
function nm(e) {
	let t = e.flags;
	return t.extended = !1, t.nameLength = Math.min(Buffer.from(e.path).length, 4095), (t.assumeValid ? 32768 : 0) + (t.extended ? 16384 : 0) + ((t.stage & 3) << 12) + (t.nameLength & 4095);
}
var rm = class e {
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
		throw new Bp("invalid type passed to GitIndex.from");
	}
	static async fromBuffer(t) {
		if (t.length === 0) throw new Bp("Index file is empty (.git/index)");
		let n = new e(), r = new Hp(t), i = r.toString("utf8", 4);
		if (i !== "DIRC") throw new Bp(`Invalid dircache magic file number: ${i}`);
		let a = await Zp(t.slice(0, -20)), o = t.slice(-20).toString("hex");
		if (o !== a) throw new Bp(`Invalid checksum in GitIndex buffer: expected ${o} but saw ${a}`);
		let s = r.readUInt32BE();
		if (s !== 2) throw new Bp(`Unsupported dircache version: ${s}`);
		let c = r.readUInt32BE(), l = 0;
		for (; !r.eof() && l < c;) {
			let e = {};
			e.ctimeSeconds = r.readUInt32BE(), e.ctimeNanoseconds = r.readUInt32BE(), e.mtimeSeconds = r.readUInt32BE(), e.mtimeNanoseconds = r.readUInt32BE(), e.dev = r.readUInt32BE(), e.ino = r.readUInt32BE(), e.mode = r.readUInt32BE(), e.uid = r.readUInt32BE(), e.gid = r.readUInt32BE(), e.size = r.readUInt32BE(), e.oid = r.slice(20).toString("hex"), e.flags = tm(r.readUInt16BE());
			let i = t.indexOf(0, r.tell() + 1) - r.tell();
			if (i < 1) throw new Bp(`Got a path length of: ${i}`);
			if (e.path = r.toString("utf8", i), e.path.includes("..\\") || e.path.includes("../")) throw new Vp(e.path);
			let a = 8 - (r.tell() - 12) % 8;
			for (a === 0 && (a = 8); a--;) {
				let t = r.readUInt8();
				if (t !== 0) throw new Bp(`Expected 1-8 null characters but got '${t}' after ${e.path}`);
				if (r.eof()) throw new Bp("Unexpected end of file");
			}
			e.stages = [], n._addEntry(e), l++;
		}
		return n;
	}
	get unmergedPaths() {
		return [...this._unmergedPaths];
	}
	get entries() {
		return [...this._entries.values()].sort(Wp);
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
		}, t = Jp(t);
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
		let t = Buffer.from(e.path), n = Math.ceil((62 + t.length + 1) / 8) * 8, r = Buffer.alloc(n), i = new Hp(r), a = Jp(e);
		return i.writeUInt32BE(a.ctimeSeconds), i.writeUInt32BE(a.ctimeNanoseconds), i.writeUInt32BE(a.mtimeSeconds), i.writeUInt32BE(a.mtimeNanoseconds), i.writeUInt32BE(a.dev), i.writeUInt32BE(a.ino), i.writeUInt32BE(a.mode), i.writeUInt32BE(a.uid), i.writeUInt32BE(a.gid), i.writeUInt32BE(a.size), i.write(e.oid, 20, "hex"), i.writeUInt16BE(nm(e)), i.write(e.path, t.length, "utf8"), r;
	}
	async toObject() {
		let t = Buffer.alloc(12), n = new Hp(t);
		n.write("DIRC", 4, "utf8"), n.writeUInt32BE(2), n.writeUInt32BE(this.entriesFlat.length);
		let r = [];
		for (let t of this.entries) if (r.push(e._entryToBuffer(t)), t.stages.length > 1) for (let n of t.stages) n && n !== t && r.push(e._entryToBuffer(n));
		r = await Promise.all(r);
		let i = Buffer.concat(r), a = Buffer.concat([t, i]), o = await Zp(a);
		return Buffer.concat([a, Buffer.from(o, "hex")]);
	}
};
function im(e, t, n = !0, r = !0) {
	let i = Jp(e), a = Jp(t);
	return n && i.mode !== a.mode || i.mtimeSeconds !== a.mtimeSeconds || i.ctimeSeconds !== a.ctimeSeconds || i.uid !== a.uid || i.gid !== a.gid || r && i.ino !== a.ino || i.size !== a.size;
}
var am = null, om = Symbol("IndexCache");
function sm() {
	return {
		map: /* @__PURE__ */ new Map(),
		stats: /* @__PURE__ */ new Map()
	};
}
async function cm(e, t, n) {
	let [r, i] = await Promise.all([e.lstat(t), e.read(t)]), a = await rm.from(i);
	n.map.set(t, a), n.stats.set(t, r);
}
async function lm(e, t, n) {
	let r = n.stats.get(t);
	if (r === void 0) return !0;
	if (r === null) return !1;
	let i = await e.lstat(t);
	return i !== null && im(r, i);
}
var um = class {
	static async acquire({ fs: e, gitdir: t, cache: n, allowUnmerged: r = !0 }, i) {
		n[om] || (n[om] = sm());
		let a = `${t}/index`;
		am === null && (am = new Ap.default({ maxPending: Infinity }));
		let o, s = [];
		return await am.acquire(a, async () => {
			let t = n[om];
			await lm(e, a, t) && await cm(e, a, t);
			let c = t.map.get(a);
			if (s = c.unmergedPaths, s.length && !r) throw new zp(s);
			if (o = await i(c), c._dirty) {
				let n = await c.toObject();
				await e.write(a, n), t.stats.set(a, await e.lstat(a)), c._dirty = !1;
			}
		}), o;
	}
};
function dm(e) {
	let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
	return t > -1 && (e = e.slice(t + 1)), e;
}
function fm(e) {
	let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
	return t === -1 ? "." : t === 0 ? "/" : e.slice(0, t);
}
function pm(e) {
	let t = /* @__PURE__ */ new Map(), n = function(e) {
		if (!t.has(e)) {
			let r = {
				type: "tree",
				fullpath: e,
				basename: dm(e),
				metadata: {},
				children: []
			};
			t.set(e, r), r.parent = n(fm(e)), r.parent && r.parent !== r && r.parent.children.push(r);
		}
		return t.get(e);
	}, r = function(e, r) {
		if (!t.has(e)) {
			let i = {
				type: "blob",
				fullpath: e,
				basename: dm(e),
				metadata: r,
				parent: n(fm(e)),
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
function mm(e) {
	switch (e) {
		case 16384: return "tree";
		case 33188: return "blob";
		case 33261: return "blob";
		case 40960: return "blob";
		case 57344: return "commit";
	}
	throw new Bp(`Unexpected GitTree entry mode: ${e.toString(8)}`);
}
var hm = class {
	constructor({ fs: e, gitdir: t, cache: n }) {
		this.treePromise = um.acquire({
			fs: e,
			gitdir: t,
			cache: n
		}, async function(e) {
			return pm(e.entries);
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
		return r.sort(Up), r;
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
			let n = t.type === "tree" ? {} : Jp(t.metadata);
			e._type = t.type === "tree" ? "tree" : mm(n.mode), e._mode = n.mode, t.type === "tree" ? e._stat = void 0 : e._stat = n;
		}
		return e._stat;
	}
	async content(e) {}
	async oid(e) {
		return e._oid === !1 && (e._oid = (await this.treePromise).get(e._fullpath).metadata.oid), e._oid;
	}
}, gm = Symbol("GitWalkSymbol");
function _m() {
	let e = Object.create(null);
	return Object.defineProperty(e, gm, { value: function({ fs: e, gitdir: t, cache: n }) {
		return new hm({
			fs: e,
			gitdir: t,
			cache: n
		});
	} }), Object.freeze(e), e;
}
var vm = class e extends Rp {
	constructor(t) {
		super(`Could not find ${t}.`), this.code = this.name = e.code, this.data = { what: t };
	}
};
vm.code = "NotFoundError";
var ym = class e extends Rp {
	constructor(t, n, r, i) {
		super(`Object ${t} ${i ? `at ${i}` : ""}was anticipated to be a ${r} but it is a ${n}.`), this.code = this.name = e.code, this.data = {
			oid: t,
			actual: n,
			expected: r,
			filepath: i
		};
	}
};
ym.code = "ObjectTypeError";
var bm = class e extends Rp {
	constructor(t) {
		super(`Expected a 40-char hex object id but saw "${t}".`), this.code = this.name = e.code, this.data = { value: t };
	}
};
bm.code = "InvalidOidError";
var xm = class e extends Rp {
	constructor(t) {
		super(`Could not find a fetch refspec for remote "${t}". Make sure the config file has an entry like the following:
[remote "${t}"]
\tfetch = +refs/heads/*:refs/remotes/origin/*
`), this.code = this.name = e.code, this.data = { remote: t };
	}
};
xm.code = "NoRefspecError";
var Sm = class e {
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
}, Cm = class e {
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
		if (c !== (o === "*")) throw new Bp("Invalid refspec");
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
}, wm = class e {
	constructor(e = []) {
		this.rules = e;
	}
	static from(t) {
		let n = [];
		for (let e of t) n.push(Cm.from(e));
		return new e(n);
	}
	add(e) {
		let t = Cm.from(e);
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
function Tm(e, t) {
	let n = e.replace(/\^\{\}$/, ""), r = t.replace(/\^\{\}$/, ""), i = -(n < r) || +(n > r);
	return i === 0 ? e.endsWith("^{}") ? 1 : -1 : i;
}
function Em(e, t) {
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
function Dm(e) {
	return e.length >= 2 && /^[a-zA-Z]:/.test(e) ? e.slice(0, 2) : null;
}
function Om(e) {
	if (!e.length) return ".";
	e = e.replace(/\\/g, "/");
	let t = Dm(e), n = e[0] === "/" || t !== null && e[2] === "/", r = e.at(-1) === "/", i = Em(t ? e.slice(2) : e, !n);
	if (!i.length) {
		let e = t ? n ? t + "/" : t : n ? "/" : ".";
		return r && !n ? e + "/" : e;
	}
	return r && (i += "/"), t ? n ? `${t}/${i}` : `${t}${i}` : n ? `/${i}` : i;
}
function Y(...e) {
	if (e.length === 0) return ".";
	let t;
	for (let n = 0; n < e.length; ++n) {
		let r = e[n].replace(/\\/g, "/");
		r.length !== 0 && (/^[a-zA-Z]:\//.test(r) || t === void 0 ? t = r : t += "/" + r);
	}
	return t === void 0 ? "." : Om(t);
}
var km = (e) => {
	if (typeof e == "number") return e;
	e = e.toLowerCase();
	let t = parseInt(e);
	return e.endsWith("k") && (t *= 1024), e.endsWith("m") && (t *= 1024 * 1024), e.endsWith("g") && (t *= 1024 * 1024 * 1024), t;
}, Am = (e) => {
	if (typeof e == "boolean") return e;
	if (e = e.trim().toLowerCase(), e === "true" || e === "yes" || e === "on") return !0;
	if (e === "false" || e === "no" || e === "off") return !1;
	throw Error(`Expected 'true', 'false', 'yes', 'no', 'on', or 'off', but got ${e}`);
}, jm = { core: {
	filemode: Am,
	bare: Am,
	logallrefupdates: Am,
	symlinks: Am,
	ignorecase: Am,
	bigFileThreshold: km
} }, Mm = /^\[([A-Za-z0-9-.]+)(?: "(.*)")?\]$/, Nm = /^[A-Za-z0-9-.]+$/, Pm = /^([A-Za-z][A-Za-z-]*)(?: *= *(.*))?$/, Fm = /^[A-Za-z][A-Za-z-]*$/, Im = /^(.*?)( *[#;].*)$/, Lm = (e) => {
	let t = Mm.exec(e);
	if (t != null) {
		let [e, n] = t.slice(1);
		return [e, n];
	}
	return null;
}, Rm = (e) => {
	let t = Pm.exec(e);
	if (t != null) {
		let [e, n = "true"] = t.slice(1);
		return [e, Vm(zm(n))];
	}
	return null;
}, zm = (e) => {
	let t = Im.exec(e);
	if (t == null) return e;
	let [n, r] = t.slice(1);
	return Bm(n) && Bm(r) ? `${n}${r}` : n;
}, Bm = (e) => (e.match(/(?:^|[^\\])"/g) || []).length % 2 != 0, Vm = (e) => e.split("").reduce((e, t, n, r) => {
	let i = t === "\"" && r[n - 1] !== "\\", a = t === "\\" && r[n + 1] === "\"";
	return i || a ? e : e + t;
}, ""), Hm = (e) => e == null ? null : e.toLowerCase(), Um = (e, t, n) => [
	Hm(e),
	t,
	Hm(n)
].filter((e) => e != null).join("."), Wm = (e) => {
	let t = e.split("."), n = t.shift(), r = t.pop(), i = t.length ? t.join(".") : void 0;
	return {
		section: n,
		subsection: i,
		name: r,
		path: Um(n, i, r),
		sectionPath: Um(n, i, null),
		isSection: !!n
	};
}, Gm = (e, t) => e.reduce((e, n, r) => t(n) ? r : e, -1), Km = class e {
	constructor(e) {
		let t = null, n = null;
		this.parsedConfig = e ? e.split("\n").map((e) => {
			let r = null, i = null, a = e.trim(), o = Lm(a), s = o != null;
			if (s) [t, n] = o;
			else {
				let e = Rm(a);
				e != null && ([r, i] = e);
			}
			let c = Um(t, n, r);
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
		let n = Wm(e).path, r = this.parsedConfig.filter((e) => e.path === n).map(({ section: e, name: t, value: n }) => {
			let r = jm[e] && jm[e][t];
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
		let { section: r, subsection: i, name: a, path: o, sectionPath: s, isSection: c } = Wm(e), l = Gm(this.parsedConfig, (e) => e.path === o);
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
			if (Nm.test(r) && Fm.test(a)) if (e >= 0) this.parsedConfig.splice(e + 1, 0, n);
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
}, qm = class {
	static async get({ fs: e, gitdir: t }) {
		let n = await e.read(`${t}/config`, { encoding: "utf8" });
		return Km.from(n);
	}
	static async save({ fs: e, gitdir: t, config: n }) {
		await e.write(`${t}/config`, n.toString(), { encoding: "utf8" });
	}
}, Jm = (e) => [
	`${e}`,
	`refs/${e}`,
	`refs/tags/${e}`,
	`refs/heads/${e}`,
	`refs/remotes/${e}`,
	`refs/remotes/${e}/HEAD`
], Ym = [
	"config",
	"description",
	"index",
	"shallow",
	"commondir"
], Xm;
async function Zm(e, t) {
	return Xm === void 0 && (Xm = new Ap.default()), Xm.acquire(e, t);
}
var X = class e {
	static async updateRemoteRefs({ fs: t, gitdir: n, remote: r, refs: i, symrefs: a, tags: o, refspecs: s = void 0, prune: c = !1, pruneTags: l = !1 }) {
		for (let e of i.values()) if (!e.match(/[0-9a-f]{40}/)) throw new bm(e);
		let u = await qm.get({
			fs: t,
			gitdir: n
		});
		if (!s) {
			if (s = await u.getall(`remote.${r}.fetch`), s.length === 0) throw new xm(r);
			s.unshift(`+HEAD:refs/remotes/${r}/HEAD`);
		}
		let d = wm.from(s), f = /* @__PURE__ */ new Map();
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
		for (let [e, r] of f) await Zm(e, async () => t.write(Y(n, e), `${r.trim()}\n`, "utf8"));
		return { pruned: h };
	}
	static async writeRef({ fs: e, gitdir: t, ref: n, value: r }) {
		if (!r.match(/[0-9a-f]{40}/)) throw new bm(r);
		await Zm(n, async () => e.write(Y(t, n), `${r.trim()}\n`, "utf8"));
	}
	static async writeSymbolicRef({ fs: e, gitdir: t, ref: n, value: r }) {
		await Zm(n, async () => e.write(Y(t, n), `ref: ${r.trim()}\n`, "utf8"));
	}
	static async deleteRef({ fs: t, gitdir: n, ref: r }) {
		return e.deleteRefs({
			fs: t,
			gitdir: n,
			refs: [r]
		});
	}
	static async deleteRefs({ fs: e, gitdir: t, refs: n }) {
		await Promise.all(n.map((n) => e.rm(Y(t, n))));
		let r = await Zm("packed-refs", async () => e.read(`${t}/packed-refs`, { encoding: "utf8" })), i = Sm.from(r), a = i.refs.size;
		for (let e of n) i.refs.has(e) && i.delete(e);
		i.refs.size < a && (r = i.toString(), await Zm("packed-refs", async () => e.write(`${t}/packed-refs`, r, { encoding: "utf8" })));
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
		}), s = Jm(r).filter((e) => !Ym.includes(e));
		for (let r of s) {
			let s = await Zm(r, async () => await t.read(`${n}/${r}`, { encoding: "utf8" }) || o.get(r));
			if (s) {
				if (a.has(r)) throw new Bp(`Circular reference detected while resolving ref "${r}"`);
				return a.add(r), e.resolve({
					fs: t,
					gitdir: n,
					ref: s.trim(),
					depth: i,
					visited: a
				});
			}
		}
		throw new vm(r);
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
		}), a = Jm(r);
		for (let e of a) if (await Zm(e, async () => t.exists(`${n}/${e}`)) || i.has(e)) return e;
		throw new vm(r);
	}
	static async expandAgainstMap({ ref: e, map: t }) {
		let n = Jm(e);
		for (let e of n) if (await t.has(e)) return e;
		throw new vm(e);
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
		let a = Jm(t);
		for (let t of a) {
			let n = i.get(t);
			if (n) return e.resolveAgainstMap({
				ref: n.trim(),
				fullref: t,
				depth: r,
				map: i
			});
		}
		throw new vm(t);
	}
	static async packedRefs({ fs: e, gitdir: t }) {
		let n = await Zm("packed-refs", async () => e.read(`${t}/packed-refs`, { encoding: "utf8" }));
		return Sm.from(n).refs;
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
		return a.sort(Tm), a;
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
function Qm(e, t) {
	return Up($m(e), $m(t));
}
function $m(e) {
	return e.mode === "040000" ? e.path + "/" : e.path;
}
function eh(e) {
	switch (e) {
		case "040000": return "tree";
		case "100644": return "blob";
		case "100755": return "blob";
		case "120000": return "blob";
		case "160000": return "commit";
	}
	throw new Bp(`Unexpected GitTree entry mode: ${e}`);
}
function th(e) {
	let t = [], n = 0;
	for (; n < e.length;) {
		let r = e.indexOf(32, n);
		if (r === -1) throw new Bp(`GitTree: Error parsing buffer at byte location ${n}: Could not find the next space character.`);
		let i = e.indexOf(0, n);
		if (i === -1) throw new Bp(`GitTree: Error parsing buffer at byte location ${n}: Could not find the next null character.`);
		let a = e.slice(n, r).toString("utf8");
		a === "40000" && (a = "040000");
		let o = eh(a), s = e.slice(r + 1, i).toString("utf8"), c = s.replace(/[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/g, ""), l = c.split(":")[0].toLowerCase().replace(/[. ]+$/, "");
		if (s.includes("\\") || s.includes("/") || c === "." || c === ".." || l === ".git" || /^\.?git~[1-9]$/.test(l)) throw new Vp(s);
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
function nh(e) {
	if (typeof e == "number" && (e = e.toString(8)), e.match(/^0?4.*/)) return "040000";
	if (e.match(/^1006.*/)) return "100644";
	if (e.match(/^1007.*/)) return "100755";
	if (e.match(/^120.*/)) return "120000";
	if (e.match(/^160.*/)) return "160000";
	throw new Bp(`Could not understand file mode: ${e}`);
}
function rh(e) {
	return !e.oid && e.sha && (e.oid = e.sha), e.mode = nh(e.mode), e.type ||= eh(e.mode), e;
}
var ih = class e {
	constructor(e) {
		if (Buffer.isBuffer(e)) this._entries = th(e);
		else if (Array.isArray(e)) this._entries = e.map(rh);
		else throw new Bp("invalid type passed to GitTree constructor");
		this._entries.sort(Wp);
	}
	static from(t) {
		return new e(t);
	}
	render() {
		return this._entries.map((e) => `${e.mode} ${e.type} ${e.oid}    ${e.path}`).join("\n");
	}
	toObject() {
		let e = [...this._entries];
		return e.sort(Qm), Buffer.concat(e.map((e) => {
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
}, ah = class {
	static wrap({ type: e, object: t }) {
		let n = `${e} ${t.length}\x00`, r = n.length, i = r + t.length, a = new Uint8Array(i);
		for (let e = 0; e < r; e++) a[e] = n.charCodeAt(e);
		return a.set(t, r), a;
	}
	static unwrap(e) {
		let t = e.indexOf(32), n = e.indexOf(0), r = e.slice(0, t).toString("utf8"), i = e.slice(t + 1, n).toString("utf8"), a = e.length - (n + 1);
		if (parseInt(i) !== a) throw new Bp(`Length mismatch: expected ${i} bytes but got ${a} instead.`);
		return {
			type: r,
			object: Buffer.from(e.slice(n + 1))
		};
	}
};
async function oh({ fs: e, gitdir: t, oid: n }) {
	let r = `objects/${n.slice(0, 2)}/${n.slice(2)}`, i = await e.read(`${t}/${r}`);
	return i ? {
		object: i,
		format: "deflated",
		source: r
	} : null;
}
function sh(e, t) {
	let n = new Hp(e), r = ch(n);
	if (r !== t.byteLength) throw new Bp(`applyDelta expected source buffer to be ${r} bytes but the provided buffer was ${t.length} bytes`);
	let i = ch(n), a, o = uh(n, t);
	if (o.byteLength === i) a = o;
	else {
		let e = [o], r = o.byteLength;
		for (; !n.eof();) {
			let i = uh(n, t);
			e.push(i), r += i.byteLength;
		}
		if (i !== r) throw new Bp(`applyDelta expected target buffer to be ${i} bytes but the resulting buffer was ${r} bytes`);
		a = Buffer.concat(e, i);
	}
	return a;
}
function ch(e) {
	let t = 0, n = 0, r = null;
	do
		r = e.readUInt8(), t |= (r & 127) << n, n += 7;
	while (r & 128);
	return t;
}
function lh(e, t, n) {
	let r = 0, i = 0;
	for (; n--;) t & 1 && (r |= e.readUInt8() << i), t >>= 1, i += 8;
	return r;
}
function uh(e, t) {
	let n = e.readUInt8();
	if (n & 128) {
		let r = lh(e, n & 15, 4), i = lh(e, (n & 112) >> 4, 3);
		return i === 0 && (i = 65536), t.slice(r, r + i);
	} else return e.slice(n);
}
function dh(e) {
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
function fh(e) {
	return e[Symbol.asyncIterator] ? e[Symbol.asyncIterator]() : e[Symbol.iterator] ? e[Symbol.iterator]() : e.next ? e : dh(e);
}
var ph = class {
	constructor(e) {
		if (typeof Buffer > "u") throw Error("Missing Buffer dependency");
		this.stream = fh(e), this.buffer = null, this.cursor = 0, this.undoCursor = 0, this.started = !1, this._ended = !1, this._discardedBytes = 0;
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
		for (; this.cursor + e > mh(t);) {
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
function mh(e) {
	return e.reduce((e, t) => e + t.length, 0);
}
async function hh(e, t) {
	let n = new ph(e), r = await n.read(4);
	if (r = r.toString("utf8"), r !== "PACK") throw new Bp(`Invalid PACK header '${r}'`);
	let i = await n.read(4);
	if (i = i.readUInt32BE(0), i !== 2) throw new Bp(`Invalid packfile version: ${i}`);
	let a = await n.read(4);
	if (a = a.readUInt32BE(0), !(a < 1)) for (; !n.eof() && a--;) {
		let e = n.tell(), { type: r, length: i, ofs: o, reference: s } = await gh(n), c = new Np.default.Inflate();
		for (; !c.result;) {
			let l = await n.chunk();
			if (!l) break;
			if (c.push(l, !1), c.err) throw new Bp(`Pako error: ${c.msg}`);
			if (c.result) {
				if (c.result.length !== i) throw new Bp("Inflated object size is different from that stated in packfile.");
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
async function gh(e) {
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
var _h = !1;
async function vh(e) {
	return _h === null && (_h = bh()), _h ? yh(e) : Np.default.inflate(e);
}
async function yh(e) {
	let t = new DecompressionStream("deflate"), n = new Blob([e]).stream().pipeThrough(t);
	return new Uint8Array(await new Response(n).arrayBuffer());
}
function bh() {
	try {
		if (new DecompressionStream("deflate")) return !0;
	} catch {}
	return !1;
}
function xh(e) {
	let t = [], n = 0, r = 0;
	do {
		n = e.readUInt8();
		let i = n & 127;
		t.push(i), r = n & 128;
	} while (r);
	return t.reduce((e, t) => e + 1 << 7 | t, -1);
}
function Sh(e, t) {
	let n = t, r = 4, i = null;
	do
		i = e.readUInt8(), n |= (i & 127) << r, r += 7;
	while (i & 128);
	return n;
}
var Ch = class e {
	constructor(e) {
		Object.assign(this, e), this.offsetCache = {};
	}
	static async fromIdx({ idx: t, getExternalRefDelta: n }) {
		let r = new Hp(t);
		if (r.slice(4).toString("hex") !== "ff744f63") return;
		let i = r.readUInt32BE();
		if (i !== 2) throw new Bp(`Unable to read version ${i} packfile IDX. (Only version 2 supported)`);
		if (t.byteLength > 2048 * 1024 * 1024) throw new Bp("To keep implementation simple, I haven't implemented the layer 5 feature needed to support packfiles > 2GB in size.");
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
		await hh([t], async ({ data: e, type: t, reference: n, offset: o, num: s }) => {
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
			let r = e + 1 === f.length ? t.byteLength - 20 : f[e + 1], i = a[n], o = Mp.default.buf(t.slice(n, r)) >>> 0;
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
				let i = await Zp(ah.wrap({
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
		let n = new Hp(Buffer.alloc(256 * 4));
		for (let e = 0; e < 256; e++) {
			let t = 0;
			for (let n of this.hashes) parseInt(n.slice(0, 2), 16) <= e && t++;
			n.writeUInt32BE(t);
		}
		e.push(n.buffer);
		for (let e of this.hashes) t(e, "hex");
		let r = new Hp(Buffer.alloc(this.hashes.length * 4));
		for (let e of this.hashes) r.writeUInt32BE(this.crcs[e]);
		e.push(r.buffer);
		let i = new Hp(Buffer.alloc(this.hashes.length * 4));
		for (let e of this.hashes) i.writeUInt32BE(this.offsets.get(e));
		e.push(i.buffer), t(this.packfileSha, "hex");
		let a = Buffer.concat(e), o = await Zp(a), s = Buffer.alloc(20);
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
			throw new Bp(`Could not read object ${e} from packfile`);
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
		if (!n) throw new Bp("Could not read packfile data. The packfile may be missing, corrupted, or too large to read into memory.");
		let r = n.slice(e), i = new Hp(r), a = i.readUInt8(), o = a & 112, s = t[o];
		if (s === void 0) throw new Bp("Unrecognized type: 0b" + o.toString(2));
		let c = a & 15, l = c;
		a & 128 && (l = Sh(i, c));
		let u = null, d = null;
		if (s === "ofs_delta") {
			let t = e - xh(i);
			({object: u, type: s} = await this.readSlice({ start: t }));
		}
		if (s === "ref_delta") {
			let e = i.slice(20).toString("hex");
			({object: u, type: s} = await this.read({ oid: e }));
		}
		let f = r.slice(i.tell());
		if (d = Buffer.from(await vh(f)), d.byteLength !== l) throw new Bp(`Packfile told us object would have length ${l} but it had length ${d.byteLength}`);
		return u && (d = Buffer.from(sh(d, u))), this.readDepth > 3 && (this.offsetCache[e] = {
			type: s,
			object: d
		}), {
			type: s,
			format: "content",
			object: d
		};
	}
}, wh = Symbol("PackfileCache");
async function Th({ fs: e, filename: t, getExternalRefDelta: n, emitter: r, emitterPrefix: i }) {
	let a = await e.read(t);
	return Ch.fromIdx({
		idx: a,
		getExternalRefDelta: n
	});
}
function Eh({ fs: e, cache: t, filename: n, getExternalRefDelta: r, emitter: i, emitterPrefix: a }) {
	t[wh] || (t[wh] = /* @__PURE__ */ new Map());
	let o = t[wh].get(n);
	return o || (o = Th({
		fs: e,
		filename: n,
		getExternalRefDelta: r,
		emitter: i,
		emitterPrefix: a
	}), t[wh].set(n, o)), o;
}
async function Dh(e, { start: t = 0, end: n = e.length } = {}) {
	return Zp(e.subarray(t, n));
}
async function Oh({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content", getExternalRefDelta: a }) {
	let o = await e.readdir(Y(n, "objects/pack"));
	o = o.filter((e) => e.endsWith(".idx"));
	for (let i of o) {
		let o = `${n}/objects/pack/${i}`, s = await Eh({
			fs: e,
			cache: t,
			filename: o,
			getExternalRefDelta: a
		});
		if (s.error) throw new Bp(s.error);
		if (s.offsets.has(r)) {
			let t = o.replace(/idx$/, "pack");
			s.pack ||= e.read(t);
			let n = await s.pack;
			if (!n) throw s.pack = null, new Bp(`Could not read packfile at ${t}. The file may be missing, corrupted, or too large to read into memory.`);
			if (!s._checksumVerified) {
				let e = s.packfileSha, t = n.subarray(-20), r = Array.from(t).map((e) => e.toString(16).padStart(2, "0")).join("");
				if (r !== e) throw new Bp(`Packfile trailer mismatch: expected ${e}, got ${r}. The packfile may be corrupted.`);
				let i = await Dh(n, {
					start: 0,
					end: n.length - 20
				});
				if (i !== e) throw new Bp(`Packfile payload corrupted: calculated ${i} but expected ${e}. The packfile may have been tampered with.`);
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
async function kh({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content" }) {
	let a = (r) => kh({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), o;
	if (r === "4b825dc642cb6eb9a060e54bf8d69288fbee4904" && (o = {
		format: "wrapped",
		object: Buffer.from("tree 0\0")
	}), o ||= await oh({
		fs: e,
		gitdir: n,
		oid: r
	}), !o) {
		if (o = await Oh({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r,
			getExternalRefDelta: a
		}), !o) throw new vm(r);
		return o;
	}
	if (i === "deflated" || (o.format === "deflated" && (o.object = Buffer.from(await vh(o.object)), o.format = "wrapped"), i === "wrapped")) return o;
	let s = await Zp(o.object);
	if (s !== r) throw new Bp(`SHA check failed! Expected ${r}, computed ${s}`);
	let { object: c, type: l } = ah.unwrap(o.object);
	if (o.type = l, o.object = c, o.format = "content", i === "content") return o;
	throw new Bp(`invalid requested format "${i}"`);
}
var Ah = class e extends Rp {
	constructor(t, n, r = !0) {
		super(`Failed to create ${t} at ${n} because it already exists.${r ? ` (Hint: use 'force: true' parameter to overwrite existing ${t}.)` : ""}`), this.code = this.name = e.code, this.data = {
			noun: t,
			where: n,
			canForce: r
		};
	}
};
Ah.code = "AlreadyExistsError";
var jh = class e extends Rp {
	constructor(t, n, r) {
		super(`Found multiple ${t} matching "${n}" (${r.join(", ")}). Use a longer abbreviation length to disambiguate them.`), this.code = this.name = e.code, this.data = {
			nouns: t,
			short: n,
			matches: r
		};
	}
};
jh.code = "AmbiguousError";
var Mh = class e extends Rp {
	constructor(t) {
		super(`Your local changes to the following files would be overwritten by checkout: ${t.join(", ")}`), this.code = this.name = e.code, this.data = { filepaths: t };
	}
};
Mh.code = "CheckoutConflictError";
var Nh = class e extends Rp {
	constructor(t, n) {
		super(`Cannot cherry-pick merge commit ${t}. Merge commits have ${n} parents and require specifying which parent to use as the base.`), this.code = this.name = e.code, this.data = {
			oid: t,
			parentCount: n
		};
	}
};
Nh.code = "CherryPickMergeCommitError";
var Ph = class e extends Rp {
	constructor(t) {
		super(`Cannot cherry-pick root commit ${t}. Root commits have no parents.`), this.code = this.name = e.code, this.data = { oid: t };
	}
};
Ph.code = "CherryPickRootCommitError";
var Fh = class e extends Rp {
	constructor(t, n) {
		super(`Failed to checkout "${t}" because commit ${n} is not available locally. Do a git fetch to make the branch available locally.`), this.code = this.name = e.code, this.data = {
			ref: t,
			oid: n
		};
	}
};
Fh.code = "CommitNotFetchedError";
var Ih = class e extends Rp {
	constructor() {
		super("Cannot create an empty commit when disallowEmpty is true."), this.code = this.name = e.code, this.data = {};
	}
};
Ih.code = "EmptyCommitError";
var Lh = class e extends Rp {
	constructor() {
		super("Empty response from git server."), this.code = this.name = e.code, this.data = {};
	}
};
Lh.code = "EmptyServerResponseError";
var Rh = class e extends Rp {
	constructor() {
		super("A simple fast-forward merge was not possible."), this.code = this.name = e.code, this.data = {};
	}
};
Rh.code = "FastForwardError";
var zh = class e extends Rp {
	constructor(t, n) {
		super(`One or more branches were not updated: ${t}`), this.code = this.name = e.code, this.data = {
			prettyDetails: t,
			result: n
		};
	}
};
zh.code = "GitPushError";
var Bh = class e extends Rp {
	constructor(t, n, r) {
		super(`HTTP Error: ${t} ${n}`), this.code = this.name = e.code, this.data = {
			statusCode: t,
			statusMessage: n,
			response: r
		};
	}
};
Bh.code = "HttpError";
var Vh = class e extends Rp {
	constructor(t) {
		let n = "invalid filepath";
		t === "leading-slash" || t === "trailing-slash" ? n = "\"filepath\" parameter should not include leading or trailing directory separators because these can cause problems on some platforms." : t === "directory" && (n = "\"filepath\" should not be a directory."), super(n), this.code = this.name = e.code, this.data = { reason: t };
	}
};
Vh.code = "InvalidFilepathError";
var Hh = class e extends Rp {
	constructor(t, n) {
		super(`"${t}" would be an invalid git reference. (Hint: a valid alternative would be "${n}".)`), this.code = this.name = e.code, this.data = {
			ref: t,
			suggestion: n
		};
	}
};
Hh.code = "InvalidRefNameError";
var Uh = class e extends Rp {
	constructor(t) {
		super(`Maximum search depth of ${t} exceeded.`), this.code = this.name = e.code, this.data = { depth: t };
	}
};
Uh.code = "MaxDepthError";
var Wh = class e extends Rp {
	constructor() {
		super("Merges with conflicts are not supported yet."), this.code = this.name = e.code, this.data = {};
	}
};
Wh.code = "MergeNotSupportedError";
var Gh = class e extends Rp {
	constructor(t, n, r, i) {
		super(`Automatic merge failed with one or more merge conflicts in the following files: ${t.toString()}. Fix conflicts then commit the result.`), this.code = this.name = e.code, this.data = {
			filepaths: t,
			bothModified: n,
			deleteByUs: r,
			deleteByTheirs: i
		};
	}
};
Gh.code = "MergeConflictError";
var Kh = class e extends Rp {
	constructor(t) {
		super(`No name was provided for ${t} in the argument or in the .git/config file.`), this.code = this.name = e.code, this.data = { role: t };
	}
};
Kh.code = "MissingNameError";
var qh = class e extends Rp {
	constructor(t) {
		super(`The function requires a "${t}" parameter but none was provided.`), this.code = this.name = e.code, this.data = { parameter: t };
	}
};
qh.code = "MissingParameterError";
var Jh = class e extends Rp {
	constructor(t) {
		super("There are multiple errors that were thrown by the method. Please refer to the \"errors\" property to see more"), this.code = this.name = e.code, this.data = { errors: t }, this.errors = t;
	}
};
Jh.code = "MultipleGitError";
var Yh = class e extends Rp {
	constructor(t, n) {
		super(`Expected "${t}" but received "${n}".`), this.code = this.name = e.code, this.data = {
			expected: t,
			actual: n
		};
	}
};
Yh.code = "ParseError";
var Xh = class e extends Rp {
	constructor(t) {
		let n = "";
		t === "not-fast-forward" ? n = " because it was not a simple fast-forward" : t === "tag-exists" && (n = " because tag already exists"), super(`Push rejected${n}. Use "force: true" to override.`), this.code = this.name = e.code, this.data = { reason: t };
	}
};
Xh.code = "PushRejectedError";
var Zh = class e extends Rp {
	constructor(t, n) {
		super(`Remote does not support the "${t}" so the "${n}" parameter cannot be used.`), this.code = this.name = e.code, this.data = {
			capability: t,
			parameter: n
		};
	}
};
Zh.code = "RemoteCapabilityError";
var Qh = class e extends Rp {
	constructor(t, n) {
		super(`Remote did not reply using the "smart" HTTP protocol. Expected "001e# service=git-upload-pack" but received: ${t}`), this.code = this.name = e.code, this.data = {
			preview: t,
			response: n
		};
	}
};
Qh.code = "SmartHttpError";
var $h = class e extends Rp {
	constructor(t, n, r) {
		super(`Git remote "${t}" uses an unrecognized transport protocol: "${n}"`), this.code = this.name = e.code, this.data = {
			url: t,
			transport: n,
			suggestion: r
		};
	}
};
$h.code = "UnknownTransportError";
var eg = class e extends Rp {
	constructor(t) {
		super(`Cannot parse remote URL: "${t}"`), this.code = this.name = e.code, this.data = { url: t };
	}
};
eg.code = "UrlParseError";
var tg = class e extends Rp {
	constructor() {
		super("The operation was canceled."), this.code = this.name = e.code, this.data = {};
	}
};
tg.code = "UserCanceledError";
var ng = class e extends Rp {
	constructor(t) {
		super(`Could not merge index: Entry for '${t}' is not up to date. Either reset the index entry to HEAD, or stage your unstaged changes.`), this.code = this.name = e.code, this.data = { filepath: t };
	}
};
ng.code = "IndexResetError";
var rg = class e extends Rp {
	constructor(t) {
		super(`"${t}" does not point to any commit. You're maybe working on a repository with no commits yet. `), this.code = this.name = e.code, this.data = { ref: t };
	}
};
rg.code = "NoCommitError";
var ig = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	AlreadyExistsError: Ah,
	AmbiguousError: jh,
	CheckoutConflictError: Mh,
	CherryPickMergeCommitError: Nh,
	CherryPickRootCommitError: Ph,
	CommitNotFetchedError: Fh,
	EmptyCommitError: Ih,
	EmptyServerResponseError: Lh,
	FastForwardError: Rh,
	GitPushError: zh,
	HttpError: Bh,
	InternalError: Bp,
	InvalidFilepathError: Vh,
	InvalidOidError: bm,
	InvalidRefNameError: Hh,
	MaxDepthError: Uh,
	MergeNotSupportedError: Wh,
	MergeConflictError: Gh,
	MissingNameError: Kh,
	MissingParameterError: qh,
	MultipleGitError: Jh,
	NoRefspecError: xm,
	NotFoundError: vm,
	ObjectTypeError: ym,
	ParseError: Yh,
	PushRejectedError: Xh,
	RemoteCapabilityError: Zh,
	SmartHttpError: Qh,
	UnknownTransportError: $h,
	UnsafeFilepathError: Vp,
	UrlParseError: eg,
	UserCanceledError: tg,
	UnmergedPathsError: zp,
	IndexResetError: ng,
	NoCommitError: rg
});
function ag({ name: e, email: t, timestamp: n, timezoneOffset: r }) {
	return r = og(r), `${e} <${t}> ${n} ${r}`;
}
function og(e) {
	let t = sg(cg(e));
	e = Math.abs(e);
	let n = Math.floor(e / 60);
	e -= n * 60;
	let r = String(n), i = String(e);
	return r.length < 2 && (r = "0" + r), i.length < 2 && (i = "0" + i), (t === -1 ? "-" : "+") + r + i;
}
function sg(e) {
	return Math.sign(e) || (Object.is(e, -0) ? -1 : 1);
}
function cg(e) {
	return e === 0 ? e : -e;
}
function lg(e) {
	return e = e.replace(/\r/g, ""), e = e.replace(/^\n+/, ""), e = e.replace(/\n+$/, "") + "\n", e;
}
function ug(e) {
	let [, t, n, r, i] = e.match(/^(.*) <(.*)> (.*) (.*)$/);
	return {
		name: t,
		email: n,
		timestamp: Number(r),
		timezoneOffset: dg(i)
	};
}
function dg(e) {
	let [, t, n, r] = e.match(/(\+|-)(\d\d)(\d\d)/);
	return r = (t === "+" ? 1 : -1) * (Number(n) * 60 + Number(r)), fg(r);
}
function fg(e) {
	return e === 0 ? e : -e;
}
var pg = class e {
	constructor(t) {
		if (typeof t == "string") this._tag = t;
		else if (Buffer.isBuffer(t)) this._tag = t.toString("utf8");
		else if (typeof t == "object") this._tag = e.render(t);
		else throw new Bp("invalid type passed to GitAnnotatedTag constructor");
	}
	static from(t) {
		return new e(t);
	}
	static render(e) {
		return `object ${e.object}
type ${e.type}
tag ${e.tag}
tagger ${ag(e.tagger)}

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
		return n.tagger &&= ug(n.tagger), n.committer &&= ug(n.committer), n;
	}
	withoutSignature() {
		let e = lg(this._tag);
		return e.indexOf("\n-----BEGIN PGP SIGNATURE-----") === -1 ? e : e.slice(0, e.lastIndexOf("\n-----BEGIN PGP SIGNATURE-----"));
	}
	gpgsig() {
		if (this._tag.indexOf("\n-----BEGIN PGP SIGNATURE-----") !== -1) return lg(this._tag.slice(this._tag.indexOf("-----BEGIN PGP SIGNATURE-----"), this._tag.indexOf("-----END PGP SIGNATURE-----") + 27));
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
		a = lg(a);
		let o = i + a;
		return e.from(o);
	}
};
function mg(e) {
	return e.trim().split("\n").map((e) => " " + e).join("\n") + "\n";
}
function hg(e) {
	return e.split("\n").map((e) => e.replace(/^ /, "")).join("\n");
}
var gg = class e {
	constructor(t) {
		if (typeof t == "string") this._commit = t;
		else if (Buffer.isBuffer(t)) this._commit = t.toString("utf8");
		else if (typeof t == "object") this._commit = e.render(t);
		else throw new Bp("invalid type passed to GitCommit constructor");
	}
	static fromPayloadSignature({ payload: t, signature: n }) {
		let r = e.justHeaders(t), i = e.justMessage(t), a = lg(r + "\ngpgsig" + mg(n) + "\n" + i);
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
		return lg(e.slice(e.indexOf("\n\n") + 2));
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
		return r.author &&= ug(r.author), r.committer &&= ug(r.committer), r;
	}
	static renderHeaders(e) {
		let t = "";
		if (e.tree ? t += `tree ${e.tree}\n` : t += "tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904\n", e.parent) {
			if (e.parent.length === void 0) throw new Bp("commit 'parent' property should be an array");
			for (let n of e.parent) t += `parent ${n}\n`;
		}
		let n = e.author;
		t += `author ${ag(n)}\n`;
		let r = e.committer || e.author;
		return t += `committer ${ag(r)}\n`, e.gpgsig && (t += "gpgsig" + mg(e.gpgsig)), t;
	}
	static render(t) {
		return e.renderHeaders(t) + "\n" + lg(t.message);
	}
	render() {
		return this._commit;
	}
	withoutSignature() {
		let e = lg(this._commit);
		if (e.indexOf("\ngpgsig") === -1) return e;
		let t = e.slice(0, e.indexOf("\ngpgsig")), n = e.slice(e.indexOf("-----END PGP SIGNATURE-----\n") + 28);
		return lg(t + "\n" + n);
	}
	isolateSignature() {
		return hg(this._commit.slice(this._commit.indexOf("-----BEGIN PGP SIGNATURE-----"), this._commit.indexOf("-----END PGP SIGNATURE-----") + 27));
	}
	static async sign(t, n, r) {
		let i = t.withoutSignature(), a = e.justMessage(t._commit), { signature: o } = await n({
			payload: i,
			secretKey: r
		});
		o = lg(o);
		let s = e.justHeaders(t._commit) + "\ngpgsig" + mg(o) + "\n" + a;
		return e.from(s);
	}
};
async function _g({ fs: e, cache: t, gitdir: n, oid: r }) {
	if (r === "4b825dc642cb6eb9a060e54bf8d69288fbee4904") return {
		tree: ih.from([]),
		oid: r
	};
	let { type: i, object: a } = await kh({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = pg.from(a).parse().object, _g({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "commit") return r = gg.from(a).parse().tree, _g({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "tree") throw new ym(r, i, "tree");
	return {
		tree: ih.from(a),
		oid: r
	};
}
var vg = class {
	constructor({ fs: e, gitdir: t, ref: n, cache: r }) {
		this.fs = e, this.cache = r, this.gitdir = t, this.mapPromise = (async () => {
			let r = /* @__PURE__ */ new Map(), i;
			try {
				i = await X.resolve({
					fs: e,
					gitdir: t,
					ref: n
				});
			} catch (e) {
				e instanceof vm && (i = "4b825dc642cb6eb9a060e54bf8d69288fbee4904");
			}
			let a = await _g({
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
		let { type: c, object: l } = await kh({
			fs: n,
			cache: r,
			gitdir: i,
			oid: s
		});
		if (c !== o.type) throw new ym(s, c, o.type);
		let u = ih.from(l);
		for (let e of u) a.set(Y(t, e.path), e);
		return u.entries().map((e) => Y(t, e.path));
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
			e._mode = Gp(parseInt(t, 8));
		}
		return e._mode;
	}
	async stat(e) {}
	async content(e) {
		if (e._content === !1) {
			let t = await this.mapPromise, { fs: n, cache: r, gitdir: i } = this, a = t.get(e._fullpath).oid, { type: o, object: s } = await kh({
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
function yg({ ref: e = "HEAD" } = {}) {
	let t = Object.create(null);
	return Object.defineProperty(t, gm, { value: function({ fs: t, gitdir: n, cache: r }) {
		return new vg({
			fs: t,
			gitdir: n,
			ref: e,
			cache: r
		});
	} }), Object.freeze(t), t;
}
var bg = class {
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
		let t = e._fullpath, { fs: n, dir: r } = this, i = await n.readdir(Y(r, t));
		return i === null ? null : i.map((e) => Y(t, e));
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
			i === "blob" && !r.isFile() && !r.isSymbolicLink() && (i = "special"), e._type = i, r = Jp(r), e._mode = r.mode, r.size === -1 && e._actualSize && (r.size = e._actualSize), e._stat = r;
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
			await um.acquire({
				fs: n,
				gitdir: r,
				cache: i
			}, async function(i) {
				let o = i.entriesMap.get(e._fullpath), s = await e.stat(), c = await (await t._getGitConfig(n, r)).get("core.filemode"), l = typeof process < "u" ? process.platform !== "win32" : !0;
				if (!o || im(s, o, c, l)) {
					let n = await e.content();
					n === void 0 ? a = void 0 : (a = await Zp(ah.wrap({
						type: "blob",
						object: n
					})), t.refresh && o && a === o.oid && (!c || s.mode === o.mode) && im(s, o, c, l) && i.insert({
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
		return this.config ||= await qm.get({
			fs: e,
			gitdir: t
		}), this.config;
	}
};
function xg({ refresh: e = !0 } = {}) {
	let t = Object.create(null);
	return Object.defineProperty(t, gm, { value: function({ fs: t, dir: n, gitdir: r, cache: i }) {
		return new bg({
			fs: t,
			dir: n,
			gitdir: r,
			cache: i,
			refresh: e
		});
	} }), Object.freeze(t), t;
}
function Sg(e, t) {
	let n = t - e;
	return Array.from({ length: n }, (t, n) => e + n);
}
var Cg = Array.prototype.flat === void 0 ? (e) => e.reduce((e, t) => e.concat(t), []) : (e) => e.flat(), wg = class {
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
function* Tg(e) {
	let t = new wg(), n, r = [], i = e.length;
	for (let n = 0; n < i; n++) r[n] = e[n].next().value, r[n] !== void 0 && t.consider(r[n]);
	if (t.value !== null) for (;;) {
		let a = [];
		n = t.value, t.reset();
		for (let o = 0; o < i; o++) r[o] !== void 0 && r[o] === n ? (a[o] = r[o], r[o] = e[o].next().value) : a[o] = null, r[o] !== void 0 && t.consider(r[o]);
		if (yield a, t.value === null) return;
	}
}
async function Eg({ fs: e, cache: t, dir: n, gitdir: r, trees: i, map: a = async (e, t) => t, reduce: o = async (e, t) => {
	let n = Cg(t);
	return e !== void 0 && n.unshift(e), n;
}, iterate: s = (e, t) => Promise.all([...t].map(e)) }) {
	let c = i.map((i) => i[gm]({
		fs: e,
		dir: n,
		gitdir: r,
		cache: t
	})), l = Array(c.length).fill("."), u = Sg(0, c.length), d = async (e) => (u.forEach((t) => {
		let n = e[t];
		e[t] = n && new c[t].ConstructEntry(n);
	}), {
		entries: e,
		children: Tg((await Promise.all(u.map((t) => {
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
async function Dg(e, t) {
	let n = await e.readdir(t);
	n == null ? await e.rm(t) : n.length ? await Promise.all(n.map((n) => {
		let r = Y(t, n);
		return e.lstat(r).then((t) => {
			if (t) return t.isDirectory() ? Dg(e, r) : e.rm(r);
		});
	})).then(() => e.rmdir(t)) : await e.rmdir(t);
}
function Og(e) {
	return kg(e) && Ag(e.then) && Ag(e.catch);
}
function kg(e) {
	return e && typeof e == "object";
}
function Ag(e) {
	return typeof e == "function";
}
function jg(e) {
	return Og(((e) => {
		try {
			return e.readFile().catch((e) => e);
		} catch (e) {
			return e;
		}
	})(e));
}
var Mg = [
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
function Ng(e, t) {
	if (jg(t)) for (let n of Mg) e[`_${n}`] = t[n].bind(t);
	else for (let n of Mg) e[`_${n}`] = (0, Pp.default)(t[n].bind(t));
	jg(t) ? (t.cp && (e._cp = t.cp.bind(t)), t.rm ? e._rm = t.rm.bind(t) : t.rmdir.length > 1 ? e._rm = t.rmdir.bind(t) : e._rm = Dg.bind(null, e)) : (t.cp && (e._cp = (0, Pp.default)(t.cp.bind(t))), t.rm ? e._rm = (0, Pp.default)(t.rm.bind(t)) : t.rmdir.length > 2 ? e._rm = (0, Pp.default)(t.rmdir.bind(t)) : e._rm = Dg.bind(null, e));
}
var Z = class {
	constructor(e) {
		if (e._original_unwrapped_fs !== void 0) return e;
		let t = Object.getOwnPropertyDescriptor(e, "promises");
		t && t.enumerable ? Ng(this, e.promises) : Ng(this, e), this._original_unwrapped_fs = e;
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
			await this.mkdir(fm(e)), await this._writeFile(e, t, n);
		}
	}
	async mkdir(e, t = !1) {
		try {
			await this._mkdir(e);
		} catch (n) {
			if (n === null || n.code === "EEXIST") return;
			if (t) throw n;
			if (n.code === "ENOENT") {
				let t = fm(e);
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
			return t.sort(Up), t;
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
function Q(e, t) {
	if (t === void 0) throw new qh(e);
}
function Pg(e) {
	return e.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(e);
}
async function $({ fsp: e, dotgit: t }) {
	Q("fsp", e), Q("dotgit", t);
	let n = await e._stat(t).catch(() => ({
		isFile: () => !1,
		isDirectory: () => !1
	}));
	return n.isDirectory() ? t : n.isFile() ? e._readFile(t, "utf8").then((e) => e.trimRight().substr(8)).then((e) => Pg(e) ? e : Y(fm(t), e)) : t;
}
async function Fg(e, t) {
	return !e && !t ? !1 : e && !t || !e && t ? !0 : !(await e.type() === "tree" && await t.type() === "tree" || await e.type() === await t.type() && await e.mode() === await t.mode() && await e.oid() === await t.oid());
}
async function Ig({ fs: e, dir: t, gitdir: n = Y(t, ".git"), commit: r = "HEAD", cache: i = {} }) {
	try {
		Q("fs", e), Q("dir", t), Q("gitdir", n);
		let a = new Z(e), o = [
			yg({ ref: r }),
			xg(),
			_m()
		], s = [], c = await $({
			fsp: a,
			dotgit: n
		});
		await um.acquire({
			fs: a,
			gitdir: c,
			cache: i
		}, async function(e) {
			s = e.unmergedPaths;
		});
		let l = await Eg({
			fs: a,
			cache: i,
			dir: t,
			gitdir: c,
			trees: o,
			map: async function(e, [t, n, r]) {
				let i = !await Fg(n, r), a = s.includes(e), o = !await Fg(r, t);
				if (i || a) return t ? {
					path: e,
					mode: await t.mode(),
					oid: await t.oid(),
					type: await t.type(),
					content: await t.content()
				} : void 0;
				if (o) return !1;
				throw new ng(e);
			}
		});
		await um.acquire({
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
var Lg = class {
	static async isIgnored({ fs: e, dir: t, gitdir: n = Y(t, ".git"), filepath: r }) {
		if (dm(r) === ".git") return !0;
		if (r === ".") return !1;
		let i = "", a = Y(n, "info", "exclude");
		await e.exists(a) && (i = await e.read(a, "utf8"));
		let o = [{
			gitignore: Y(t, ".gitignore"),
			filepath: r
		}], s = r.split("/").filter(Boolean);
		for (let e = 1; e < s.length; e++) {
			let n = s.slice(0, e).join("/"), r = s.slice(e).join("/");
			o.push({
				gitignore: Y(t, n, ".gitignore"),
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
			let r = (0, Fp.default)().add(i);
			r.add(n);
			let a = fm(t.filepath);
			if (a !== "." && r.ignores(a)) return !0;
			c = c ? !r.test(t.filepath).unignored : r.test(t.filepath).ignored;
		}
		return c;
	}
};
async function Rg({ fs: e, gitdir: t, object: n, format: r, oid: i }) {
	if (r !== "deflated") throw new Bp("GitObjectStoreLoose expects objects to write to be in deflated format");
	let a = `${t}/${`objects/${i.slice(0, 2)}/${i.slice(2)}`}`;
	await e.exists(a) || await e.write(a, n);
}
var zg = null;
async function Bg(e) {
	return zg === null && (zg = Hg()), zg ? Vg(e) : Np.default.deflate(e);
}
async function Vg(e) {
	let t = new CompressionStream("deflate"), n = new Blob([e]).stream().pipeThrough(t);
	return new Uint8Array(await new Response(n).arrayBuffer());
}
function Hg() {
	try {
		return new CompressionStream("deflate").writable.close(), new Blob([]).stream().cancel(), !0;
	} catch {
		return !1;
	}
}
async function Ug({ fs: e, gitdir: t, type: n, object: r, format: i = "content", oid: a = void 0, dryRun: o = !1 }) {
	return i !== "deflated" && (i !== "wrapped" && (r = ah.wrap({
		type: n,
		object: r
	})), a = await Zp(r), r = Buffer.from(await Bg(r))), o || await Rg({
		fs: e,
		gitdir: t,
		object: r,
		format: "deflated",
		oid: a
	}), a;
}
function Wg(e) {
	let t;
	for (; ~(t = e.indexOf(92));) e[t] = 47;
	return e;
}
async function Gg({ fs: e, dir: t, gitdir: n = Y(t, ".git"), filepath: r, cache: i = {}, force: a = !1, parallel: o = !0 }) {
	try {
		Q("fs", e), Q("dir", t), Q("gitdir", n), Q("filepath", r);
		let s = new Z(e), c = await $({
			fsp: s,
			dotgit: n
		});
		await um.acquire({
			fs: s,
			gitdir: c,
			cache: i
		}, async (e) => {
			let n = await (await qm.get({
				fs: s,
				gitdir: c
			})).get("core.autocrlf");
			return Kg({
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
async function Kg({ dir: e, gitdir: t, fs: n, filepath: r, index: i, force: a, parallel: o, autocrlf: s }) {
	r = Array.isArray(r) ? r : [r];
	let c = r.map(async (r) => {
		if (!a && await Lg.isIgnored({
			fs: n,
			dir: e,
			gitdir: t,
			filepath: r
		})) return;
		let c = await n.lstat(Y(e, r));
		if (!c) throw new vm(r);
		if (c.isDirectory()) {
			let c = await n.readdir(Y(e, r));
			if (o) {
				let l = c.map((c) => Kg({
					dir: e,
					gitdir: t,
					fs: n,
					filepath: [Y(r, c)],
					index: i,
					force: a,
					parallel: o,
					autocrlf: s
				}));
				await Promise.all(l);
			} else for (let l of c) await Kg({
				dir: e,
				gitdir: t,
				fs: n,
				filepath: [Y(r, l)],
				index: i,
				force: a,
				parallel: o,
				autocrlf: s
			});
		} else {
			let a = c.isSymbolicLink() ? await n.readlink(Y(e, r)).then(Wg) : await n.read(Y(e, r), { autocrlf: s });
			if (a === null) throw new vm(r);
			let o = await Ug({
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
	if (u.length > 1) throw new Jh(u);
	if (u.length === 1) throw u[0];
	return l.filter((e) => e.status === "fulfilled" && e.value).map((e) => e.value);
}
async function qg({ fs: e, gitdir: t, path: n }) {
	return (await qm.get({
		fs: e,
		gitdir: t
	})).get(n);
}
function Jg(e, ...t) {
	for (let n of t) if (n) for (let t of Object.keys(n)) {
		let r = n[t];
		r !== void 0 && (e[t] = r);
	}
	return e;
}
async function Yg({ fs: e, gitdir: t, author: n, commit: r }) {
	let i = Math.floor(Date.now() / 1e3), a = Jg({}, {
		name: await qg({
			fs: e,
			gitdir: t,
			path: "user.name"
		}),
		email: await qg({
			fs: e,
			gitdir: t,
			path: "user.email"
		}) || "",
		timestamp: i,
		timezoneOffset: (/* @__PURE__ */ new Date(i * 1e3)).getTimezoneOffset()
	}, r ? r.author : void 0, n);
	if (a.name !== void 0) return a;
}
async function Xg({ fs: e, gitdir: t, author: n, committer: r, commit: i }) {
	let a = Math.floor(Date.now() / 1e3), o = Jg({}, {
		name: await qg({
			fs: e,
			gitdir: t,
			path: "user.name"
		}),
		email: await qg({
			fs: e,
			gitdir: t,
			path: "user.email"
		}) || "",
		timestamp: a,
		timezoneOffset: (/* @__PURE__ */ new Date(a * 1e3)).getTimezoneOffset()
	}, i ? i.committer : void 0, n, r);
	if (o.name !== void 0) return o;
}
async function Zg({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await kh({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = pg.from(a).parse().object, Zg({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "commit") throw new ym(r, i, "commit");
	return {
		commit: gg.from(a),
		oid: r
	};
}
async function Qg({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { commit: i, oid: a } = await Zg({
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
var $g = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
async function e_({ fs: e, cache: t, onSign: n, gitdir: r, message: i, author: a, committer: o, signingKey: s, amend: c = !1, dryRun: l = !1, noUpdateBranch: u = !1, disallowEmpty: d = !1, ref: f, parent: p, tree: m }) {
	let h = !1, g = !1;
	f ||= (g = !(await e.read(`${r}/HEAD`, { encoding: "utf8" })).startsWith("ref:"), await X.resolve({
		fs: e,
		gitdir: r,
		ref: "HEAD",
		depth: 2
	}));
	let _, v;
	try {
		_ = await X.resolve({
			fs: e,
			gitdir: r,
			ref: f
		}), v = await Qg({
			fs: e,
			gitdir: r,
			oid: _,
			cache: {}
		});
	} catch {
		h = !0;
	}
	if (c && h) throw new rg(f);
	let y = c ? await Yg({
		fs: e,
		gitdir: r,
		author: a,
		commit: v.commit
	}) : await Yg({
		fs: e,
		gitdir: r,
		author: a
	});
	if (!y) throw new Kh("author");
	let b = c ? await Xg({
		fs: e,
		gitdir: r,
		author: y,
		committer: o,
		commit: v.commit
	}) : await Xg({
		fs: e,
		gitdir: r,
		author: y,
		committer: o
	});
	if (!b) throw new Kh("committer");
	return um.acquire({
		fs: e,
		gitdir: r,
		cache: t,
		allowUnmerged: !1
	}, async function(t) {
		let a = pm(t.entries).get(".");
		if (m ||= await t_({
			fs: e,
			gitdir: r,
			inode: a,
			dryRun: l
		}), p = p ? await Promise.all(p.map((t) => X.resolve({
			fs: e,
			gitdir: r,
			ref: t
		}))) : c ? v.commit.parent : _ ? [_] : [], d && !c && (h && m === $g || !h && m === v.commit.tree)) throw new Ih();
		if (!i) if (c) i = v.commit.message;
		else throw new qh("message");
		let o = gg.from({
			tree: m,
			parent: p,
			author: y,
			committer: b,
			message: i
		});
		s && (o = await gg.sign(o, n, s));
		let x = await Ug({
			fs: e,
			gitdir: r,
			type: "commit",
			object: o.toObject(),
			dryRun: l
		});
		return !u && !l && await X.writeRef({
			fs: e,
			gitdir: r,
			ref: g ? "HEAD" : f,
			value: x
		}), x;
	});
}
async function t_({ fs: e, gitdir: t, inode: n, dryRun: r }) {
	let i = n.children;
	for (let n of i) n.type === "tree" && (n.metadata.mode = "040000", n.metadata.oid = await t_({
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
	return await Ug({
		fs: e,
		gitdir: t,
		type: "tree",
		object: ih.from(a).toObject(),
		dryRun: r
	});
}
async function n_({ fs: e, cache: t, gitdir: n, oid: r, filepath: i }) {
	if (i.startsWith("/")) throw new Vh("leading-slash");
	if (i.endsWith("/")) throw new Vh("trailing-slash");
	let a = r, o = await _g({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), s = o.tree;
	return r = i === "" ? o.oid : await r_({
		fs: e,
		cache: t,
		gitdir: n,
		tree: s,
		pathArray: i.split("/"),
		oid: a,
		filepath: i
	}), r;
}
async function r_({ fs: e, cache: t, gitdir: n, tree: r, pathArray: i, oid: a, filepath: o }) {
	let s = i.shift();
	for (let c of r) if (c.path === s) {
		if (i.length === 0) return c.oid;
		{
			let { type: s, object: l } = await kh({
				fs: e,
				cache: t,
				gitdir: n,
				oid: c.oid
			});
			if (s !== "tree") throw new ym(a, s, "tree", o);
			return r = ih.from(l), r_({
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
	throw new vm(`file or directory found at "${a}:${o}"`);
}
async function i_({ fs: e, cache: t, gitdir: n, oid: r, filepath: i = void 0 }) {
	i !== void 0 && (r = await n_({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		filepath: i
	}));
	let { tree: a, oid: o } = await _g({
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
async function a_({ fs: e, gitdir: t, tree: n }) {
	return await Ug({
		fs: e,
		gitdir: t,
		type: "tree",
		object: ih.from(n).toObject(),
		format: "content"
	});
}
async function o_({ fs: e, cache: t, onSign: n, gitdir: r, ref: i, oid: a, note: o, force: s, author: c, committer: l, signingKey: u }) {
	let d;
	try {
		d = await X.resolve({
			gitdir: r,
			fs: e,
			ref: i
		});
	} catch (e) {
		if (!(e instanceof vm)) throw e;
	}
	let f = (await i_({
		fs: e,
		cache: t,
		gitdir: r,
		oid: d || "4b825dc642cb6eb9a060e54bf8d69288fbee4904"
	})).tree;
	if (s) f = f.filter((e) => e.path !== a);
	else for (let e of f) if (e.path === a) throw new Ah("note", a);
	typeof o == "string" && (o = Buffer.from(o, "utf8"));
	let p = await Ug({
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
	}), await e_({
		fs: e,
		cache: t,
		onSign: n,
		gitdir: r,
		ref: i,
		tree: await a_({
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
async function s_({ fs: e, onSign: t, dir: n, gitdir: r = Y(n, ".git"), ref: i = "refs/notes/commits", oid: a, note: o, force: s, author: c, committer: l, signingKey: u, cache: d = {} }) {
	try {
		Q("fs", e), Q("gitdir", r), Q("oid", a), Q("note", o), u && Q("onSign", t);
		let n = new Z(e), f = await Yg({
			fs: n,
			gitdir: r,
			author: c
		});
		if (!f) throw new Kh("author");
		let p = await Xg({
			fs: n,
			gitdir: r,
			author: f,
			committer: l
		});
		if (!p) throw new Kh("committer");
		return await o_({
			fs: n,
			cache: d,
			onSign: t,
			gitdir: await $({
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
var c_ = /(^|[/.])([/.]|$)|^@$|@{|[\x00-\x20\x7f~^:?*[\\]|\.lock(\/|$)/;
function l_(e, t) {
	if (typeof e != "string") throw TypeError("Reference name must be a string");
	return !c_.test(e) && (!!t || e.includes("/"));
}
async function u_({ fs: e, gitdir: t, remote: n, url: r, force: i }) {
	if (!l_(n, !0)) throw new Hh(n, Ip.default.clean(n));
	let a = await qm.get({
		fs: e,
		gitdir: t
	});
	if (!i && (await a.getSubsections("remote")).includes(n) && r !== await a.get(`remote.${n}.url`)) throw new Ah("remote", n);
	await a.set(`remote.${n}.url`, r), await a.set(`remote.${n}.fetch`, `+refs/heads/*:refs/remotes/${n}/*`), await qm.save({
		fs: e,
		gitdir: t,
		config: a
	});
}
async function d_({ fs: e, dir: t, gitdir: n = Y(t, ".git"), remote: r, url: i, force: a = !1 }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("remote", r), Q("url", i);
		let t = new Z(e);
		return await u_({
			fs: t,
			gitdir: await $({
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
async function f_({ fs: e, cache: t, onSign: n, gitdir: r, ref: i, tagger: a, message: o = i, gpgsig: s, object: c, signingKey: l, force: u = !1 }) {
	if (i = i.startsWith("refs/tags/") ? i : `refs/tags/${i}`, !u && await X.exists({
		fs: e,
		gitdir: r,
		ref: i
	})) throw new Ah("tag", i);
	let d = await X.resolve({
		fs: e,
		gitdir: r,
		ref: c || "HEAD"
	}), { type: f } = await kh({
		fs: e,
		cache: t,
		gitdir: r,
		oid: d
	}), p = pg.from({
		object: d,
		type: f,
		tag: i.replace("refs/tags/", ""),
		tagger: a,
		message: o,
		gpgsig: s
	});
	l && (p = await pg.sign(p, n, l));
	let m = await Ug({
		fs: e,
		gitdir: r,
		type: "tag",
		object: p.toObject()
	});
	await X.writeRef({
		fs: e,
		gitdir: r,
		ref: i,
		value: m
	});
}
async function p_({ fs: e, onSign: t, dir: n, gitdir: r = Y(n, ".git"), ref: i, tagger: a, message: o = i, gpgsig: s, object: c, signingKey: l, force: u = !1, cache: d = {} }) {
	try {
		Q("fs", e), Q("gitdir", r), Q("ref", i), l && Q("onSign", t);
		let n = new Z(e), f = await $({
			fsp: n,
			dotgit: r
		}), p = await Yg({
			fs: n,
			gitdir: f,
			author: a
		});
		if (!p) throw new Kh("tagger");
		return await f_({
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
async function m_({ fs: e, gitdir: t, ref: n, object: r, checkout: i = !1, force: a = !1 }) {
	if (!l_(n, !0)) throw new Hh(n, Ip.default.clean(n));
	let o = `refs/heads/${n}`;
	if (!a && await X.exists({
		fs: e,
		gitdir: t,
		ref: o
	})) throw new Ah("branch", n, !1);
	let s;
	try {
		s = await X.resolve({
			fs: e,
			gitdir: t,
			ref: r || "HEAD"
		});
	} catch {}
	s && await X.writeRef({
		fs: e,
		gitdir: t,
		ref: o,
		value: s
	}), i && await X.writeSymbolicRef({
		fs: e,
		gitdir: t,
		ref: "HEAD",
		value: o
	});
}
async function h_({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r, object: i, checkout: a = !1, force: o = !1 }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r);
		let t = new Z(e);
		return await m_({
			fs: t,
			gitdir: await $({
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
async function g_(e, t, n) {
	let r = n.split("/");
	r.pop();
	let i = t;
	for (let t of r) {
		if (t === "" || t === ".") continue;
		i = `${i}/${t}`;
		let r = await e.lstat(i);
		if (r && r.isSymbolicLink()) throw new Vp(n);
	}
}
var __ = (e, t) => e === "." || t == null || t.length === 0 || t === "." ? !0 : t.length >= e.length ? t.startsWith(e) : e.startsWith(t);
async function v_({ fs: e, cache: t, onProgress: n, onPostCheckout: r, dir: i, gitdir: a, remote: o, ref: s, filepaths: c, noCheckout: l, noUpdateHead: u, dryRun: d, force: f, track: p = !0, nonBlocking: m = !1, batchSize: h = 100 }) {
	let g;
	if (r) try {
		g = await X.resolve({
			fs: e,
			gitdir: a,
			ref: "HEAD"
		});
	} catch {
		g = "0000000000000000000000000000000000000000";
	}
	let _;
	try {
		_ = await X.resolve({
			fs: e,
			gitdir: a,
			ref: s
		});
	} catch (t) {
		if (s === "HEAD") throw t;
		let n = `${o}/${s}`;
		if (_ = await X.resolve({
			fs: e,
			gitdir: a,
			ref: n
		}), p) {
			let t = await qm.get({
				fs: e,
				gitdir: a
			});
			await t.set(`branch.${s}.remote`, o), await t.set(`branch.${s}.merge`, `refs/heads/${s}`), await qm.save({
				fs: e,
				gitdir: a,
				config: t
			});
		}
		await X.writeRef({
			fs: e,
			gitdir: a,
			ref: `refs/heads/${s}`,
			value: _
		});
	}
	if (!l) {
		let o;
		try {
			o = await y_({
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
			throw e instanceof vm && e.data.what === _ ? new Fh(s, _) : e;
		}
		let l = o.filter(([e]) => e === "conflict").map(([e, t]) => t);
		if (l.length > 0) throw new Mh(l);
		let u = o.filter(([e]) => e === "error").map(([e, t]) => t);
		if (u.length > 0) throw new Bp(u.join(", "));
		if (d) {
			r && await r({
				previousHead: g,
				newHead: _,
				type: c != null && c.length > 0 ? "file" : "branch"
			});
			return;
		}
		let p = 0, v = o.length;
		if (await um.acquire({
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
		}), await um.acquire({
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
			await g_(e, i, r), await e.mkdir(a), n && await n({
				phase: "Updating workdir",
				loaded: ++p,
				total: v
			});
		})), m) {
			let r = await S_("Update Working Dir", o.filter(([e]) => e === "create" || e === "create-index" || e === "update" || e === "mkdir-index").map(([n, r, o, s, c]) => () => x_({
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
			await um.acquire({
				fs: e,
				gitdir: a,
				cache: t,
				allowUnmerged: !0
			}, async function(e) {
				await S_("Update Index", r.map(([t, n, r]) => () => b_({
					index: e,
					fullpath: t,
					oid: n,
					stats: r
				})), n, h);
			});
		} else await um.acquire({
			fs: e,
			gitdir: a,
			cache: t,
			allowUnmerged: !0
		}, async function(r) {
			let s = await Promise.allSettled(o.filter(([e]) => e === "create" || e === "create-index" || e === "update" || e === "mkdir-index").map(async function([o, s, c, l, u]) {
				let d = `${i}/${s}`;
				if (o !== "create-index" && o !== "mkdir-index") {
					await g_(e, i, s);
					let { object: n } = await kh({
						fs: e,
						cache: t,
						gitdir: a,
						oid: c
					});
					if (u && await e.rm(d), l === 33188) await e.write(d, n);
					else if (l === 33261) await e.write(d, n, { mode: 511 });
					else if (l === 40960) await e.writelink(d, n);
					else throw new Bp(`Invalid mode 0o${l.toString(8)} detected in blob ${c}`);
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
			if (c.length > 0) throw new Jh(c);
		});
		r && await r({
			previousHead: g,
			newHead: _,
			type: c != null && c.length > 0 ? "file" : "branch"
		});
	}
	if (!u) {
		let t = await X.expand({
			fs: e,
			gitdir: a,
			ref: s
		});
		t.startsWith("refs/heads") ? await X.writeSymbolicRef({
			fs: e,
			gitdir: a,
			ref: "HEAD",
			value: t
		}) : await X.writeRef({
			fs: e,
			gitdir: a,
			ref: "HEAD",
			value: _
		});
	}
}
async function y_({ fs: e, cache: t, onProgress: n, dir: r, gitdir: i, ref: a, force: o, filepaths: s }) {
	let c = 0;
	return Eg({
		fs: e,
		cache: t,
		dir: r,
		gitdir: i,
		trees: [
			yg({ ref: a }),
			xg(),
			_m()
		],
		map: async function(e, [t, r, i]) {
			if (e !== ".") {
				if (s && !s.some((t) => __(e, t))) return null;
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
			return t = Cg(t), e ? e && e[0] === "rmdir" ? (t.push(e), t) : (t.unshift(e), t) : t;
		}
	});
}
async function b_({ index: e, fullpath: t, stats: n, oid: r }) {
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
async function x_({ fs: e, cache: t, gitdir: n, dir: r }, [i, a, o, s, c]) {
	let l = `${r}/${a}`;
	if (i !== "create-index" && i !== "mkdir-index") {
		await g_(e, r, a);
		let { object: i } = await kh({
			fs: e,
			cache: t,
			gitdir: n,
			oid: o
		});
		if (c && await e.rm(l), s === 33188) await e.write(l, i);
		else if (s === 33261) await e.write(l, i, { mode: 511 });
		else if (s === 40960) await e.writelink(l, i);
		else throw new Bp(`Invalid mode 0o${s.toString(8)} detected in blob ${o}`);
	}
	let u = await e.lstat(l);
	return s === 33261 && (u.mode = 493), i === "mkdir-index" && (u.mode = 57344), [
		a,
		o,
		u
	];
}
async function S_(e, t, n, r) {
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
	if (a.length > 0) throw new Jh(a);
	return i;
}
async function C_({ fs: e, onProgress: t, onPostCheckout: n, dir: r, gitdir: i = Y(r, ".git"), remote: a = "origin", ref: o, filepaths: s, noCheckout: c = !1, noUpdateHead: l = o === void 0, dryRun: u = !1, force: d = !1, track: f = !0, cache: p = {}, nonBlocking: m = !1, batchSize: h = 100 }) {
	try {
		Q("fs", e), Q("dir", r), Q("gitdir", i);
		let g = o || "HEAD", _ = new Z(e);
		return await v_({
			fs: _,
			cache: p,
			onProgress: t,
			onPostCheckout: n,
			dir: r,
			gitdir: await $({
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
var w_ = /^.*(\r?\n|$)/gm;
function T_({ branches: e, contents: t }) {
	let n = e[1], r = e[2], i = t[0], a = t[1], o = t[2], s = (0, Lp.default)(a.match(w_), i.match(w_), o.match(w_)), c = "", l = !0;
	for (let e of s) e.ok && (c += e.ok.join("")), e.conflict && (l = !1, c += `${"<".repeat(7)} ${n}\n`, c += e.conflict.a.join(""), c += `${"=".repeat(7)}\n`, c += e.conflict.b.join(""), c += `${">".repeat(7)} ${r}\n`);
	return {
		cleanMerge: l,
		mergedText: c
	};
}
async function E_({ fs: e, cache: t, dir: n, gitdir: r = Y(n, ".git"), index: i, ourOid: a, baseOid: o, theirOid: s, ourName: c = "ours", baseName: l = "base", theirName: u = "theirs", dryRun: d = !1, abortOnConflict: f = !0, mergeDriver: p }) {
	let m = yg({ ref: a }), h = yg({ ref: o }), g = yg({ ref: s }), _ = [], v = [], y = [], b = [], x = await Eg({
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
			let s = dm(t);
			switch (`${await Fg(n, a)}-${await Fg(o, a)}`) {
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
					if (n && o && await n.type() === "blob" && await o.type() === "blob") return D_({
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
					throw new Wh();
			}
		},
		reduce: _.length !== 0 && (!n || f) ? void 0 : async (t, n) => {
			let i = n.filter(Boolean);
			if (t && !(t && t.type === "tree" && i.length === 0 && t.path !== ".")) return (i.length > 0 || t.path === "." && i.length === 0) && (t.oid = await Ug({
				fs: e,
				gitdir: r,
				type: "tree",
				object: new ih(i).toObject(),
				dryRun: d
			})), t;
		}
	});
	return _.length === 0 ? x.oid : (n && !f && await Eg({
		fs: e,
		cache: t,
		dir: n,
		gitdir: r,
		trees: [yg({ ref: x.oid })],
		map: async function(t, [r]) {
			let i = `${n}/${t}`;
			if (await r.type() === "blob") {
				let t = await r.mode(), n = await r.content();
				await e.write(i, n, { mode: t });
			}
			return !0;
		}
	}), new Gh(_, v, y, b));
}
async function D_({ fs: e, gitdir: t, path: n, ours: r, base: i, theirs: a, ourName: o, theirName: s, baseName: c, dryRun: l, mergeDriver: u = T_ }) {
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
			oid: await Ug({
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
var O_ = {
	stage: _m,
	workdir: xg
}, k_;
async function A_(e, t) {
	return k_ === void 0 && (k_ = new Ap.default()), k_.acquire(e, t);
}
async function j_(e, t, n, r, i = null) {
	let a = Y(n, r), o = await e.lstat(a);
	if (!o) throw new vm(a);
	if (o.isDirectory()) throw new Bp(`${a}: file expected, but found directory`);
	let s = i ? await oh({
		fs: e,
		gitdir: t,
		oid: i
	}) : void 0, c = s ? i : void 0;
	return s || await A_({
		fs: e,
		gitdir: t,
		currentFilepath: a
	}, async () => {
		let n = o.isSymbolicLink() ? await e.readlink(a).then(Wg) : await e.read(a);
		if (n === null) throw new vm(a);
		c = await Ug({
			fs: e,
			gitdir: t,
			type: "blob",
			object: n
		});
	}), c;
}
async function M_({ fs: e, dir: t, gitdir: n, entries: r }) {
	async function i(r) {
		return r.type === "tree" ? r.oid || (r.oid = await a_({
			fs: e,
			gitdir: n,
			tree: await Promise.all(r.children.map(i))
		}), r.mode = 16384) : r.type === "blob" && (r.oid = await j_(e, n, t, r.path, r.oid), r.mode = 33188), r.path = r.path.split("/").pop(), r;
	}
	return Promise.all(r.map(i));
}
async function N_({ fs: e, dir: t, gitdir: n, treePair: r }) {
	let i = r[1] === "stage", a = r.map((e) => typeof e == "string" ? O_[e]() : e), o = [], s = await Eg({
		fs: e,
		cache: {},
		dir: t,
		gitdir: n,
		trees: a,
		map: async (r, [i, a]) => {
			if (!(r === "." || await Lg.isIgnored({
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
	return o.length === 0 || s.length === 0 ? null : a_({
		fs: e,
		gitdir: n,
		tree: (await M_({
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
async function P_({ fs: e, dir: t, gitdir: n, stashCommit: r, parentCommit: i, wasStaged: a }) {
	let o = [], s = [], c = await Eg({
		fs: e,
		cache: {},
		dir: t,
		gitdir: n,
		trees: [yg({ ref: i }), yg({ ref: r })],
		map: async (r, [i, c]) => {
			if (r === "." || await Lg.isIgnored({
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
				stats: await e.lstat(Y(t, r))
			}), {
				method: "write",
				filepath: r,
				oid: u
			});
		}
	});
	await A_({
		fs: e,
		gitdir: n,
		dirRemoved: o,
		ops: c
	}, async () => {
		for (let r of c) {
			let i = Y(t, r.filepath);
			switch (r.method) {
				case "rmdir":
					await e.rmdir(i);
					break;
				case "mkdir":
					await g_(e, t, r.filepath), await e.mkdir(i);
					break;
				case "rm":
					await e.rm(i);
					break;
				case "write":
					if (!o.some((e) => i.startsWith(e))) {
						await g_(e, t, r.filepath);
						let { object: a } = await kh({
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
	}), await um.acquire({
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
async function F_({ fs: e, cache: t, dir: n, gitdir: r, oid: i, dryRun: a = !1, noUpdateBranch: o = !1, abortOnConflict: s = !0, committer: c, mergeDriver: l }) {
	let { commit: u, oid: d } = await Qg({
		fs: e,
		cache: t,
		gitdir: r,
		oid: i
	});
	if (u.parent.length > 1) throw new Nh(d, u.parent.length);
	if (u.parent.length === 0) throw new Ph(d);
	let f = await X.resolve({
		fs: e,
		gitdir: r,
		ref: "HEAD"
	}), { commit: p } = await Qg({
		fs: e,
		cache: t,
		gitdir: r,
		oid: f
	}), m = u.parent[0], { commit: h } = await Qg({
		fs: e,
		cache: t,
		gitdir: r,
		oid: m
	}), g = await um.acquire({
		fs: e,
		gitdir: r,
		cache: t,
		allowUnmerged: !1
	}, async (i) => E_({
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
	if (g instanceof Gh) throw g;
	let _ = await e_({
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
	return n && !a && !o && await P_({
		fs: e,
		dir: n,
		gitdir: r,
		stashCommit: _,
		parentCommit: f,
		wasStaged: !0
	}), _;
}
async function I_({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oid: r, cache: i = {}, committer: a, dryRun: o = !1, noUpdateBranch: s = !1, abortOnConflict: c = !0, mergeDriver: l }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oid", r);
		let u = new Z(e), d = await $({
			fsp: u,
			dotgit: n
		}), { commit: f } = await Qg({
			fs: u,
			cache: i,
			gitdir: d,
			oid: r
		});
		if (f.parent && f.parent.length > 1) return await F_({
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
		let p = await Xg({
			fs: u,
			gitdir: d,
			committer: a
		});
		if (!p) throw new Kh("committer");
		return await F_({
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
var L_ = /^refs\/(heads\/|tags\/|remotes\/)?(.*)/;
function R_(e) {
	let t = L_.exec(e);
	return t ? t[1] === "remotes/" && e.endsWith("/HEAD") ? t[2].slice(0, -5) : t[2] : e;
}
async function z_({ fs: e, gitdir: t, fullname: n = !1, test: r = !1 }) {
	let i = await X.resolve({
		fs: e,
		gitdir: t,
		ref: "HEAD",
		depth: 2
	});
	if (r) try {
		await X.resolve({
			fs: e,
			gitdir: t,
			ref: i
		});
	} catch {
		return;
	}
	if (i.startsWith("refs/")) return n ? i : R_(i);
}
function B_(e) {
	return e = e.replace(/^git@([^:]+):/, "https://$1/"), e = e.replace(/^ssh:\/\//, "https://"), e;
}
function V_({ username: e = "", password: t = "" }) {
	return `Basic ${Buffer.from(`${e}:${t}`).toString("base64")}`;
}
async function H_(e, t) {
	let n = fh(e);
	for (;;) {
		let { value: e, done: r } = await n.next();
		if (e && await t(e), r) break;
	}
	n.return && n.return();
}
async function U_(e) {
	let t = 0, n = [];
	await H_(e, (e) => {
		n.push(e), t += e.byteLength;
	});
	let r = new Uint8Array(t), i = 0;
	for (let e of n) r.set(e, i), i += e.byteLength;
	return r;
}
function W_(e) {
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
function G_(e, t) {
	let n = t.toString(16);
	return "0".repeat(e - n.length) + n;
}
var K_ = class {
	static flush() {
		return Buffer.from("0000", "utf8");
	}
	static delim() {
		return Buffer.from("0001", "utf8");
	}
	static encode(e) {
		typeof e == "string" && (e = Buffer.from(e));
		let t = G_(4, e.length + 4);
		return Buffer.concat([Buffer.from(t, "utf8"), e]);
	}
	static streamReader(e) {
		let t = new ph(e);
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
async function q_(e) {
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
async function J_(e, { service: t }) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = K_.streamReader(e), o = await a();
	for (; o === null;) o = await a();
	if (o === !0) throw new Lh();
	if (o.includes("version 2")) return q_(a);
	if (o.toString("utf8").replace(/\n$/, "") !== `# service=${t}`) throw new Yh(`# service=${t}\\n`, o.toString("utf8"));
	let s = await a();
	for (; s === null;) s = await a();
	if (s === !0) return {
		capabilities: n,
		refs: r,
		symrefs: i
	};
	if (s = s.toString("utf8"), s.includes("version 2")) return q_(a);
	let [c, l] = Y_(s, "\0", "\\x00");
	if (l.split(" ").map((e) => n.add(e)), c !== "0000000000000000000000000000000000000000 capabilities^{}") {
		let [e, t] = Y_(c, " ", " ");
		for (r.set(t, e);;) {
			let e = await a();
			if (e === !0) break;
			if (e !== null) {
				let [t, n] = Y_(e.toString("utf8"), " ", " ");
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
function Y_(e, t, n) {
	let r = e.trim().split(t);
	if (r.length !== 2) throw new Yh(`Two strings separated by '${n}'`, e.toString("utf8"));
	return r;
}
var X_ = (e, t) => e.endsWith("?") ? `${e}${t}` : `${e}/${t.replace(/^https?:\/\//, "")}`, Z_ = (e, t) => {
	(t.username || t.password) && (e.Authorization = V_(t)), t.headers && Object.assign(e, t.headers);
}, Q_ = async (e) => {
	try {
		let t = Buffer.from(await U_(e.body)), n = t.toString("utf8");
		return {
			preview: n.length < 256 ? n : n.slice(0, 256) + "...",
			response: n,
			data: t
		};
	} catch {
		return {};
	}
}, $_ = class {
	static async capabilities() {
		return ["discover", "connect"];
	}
	static async discover({ http: e, onProgress: t, onAuth: n, onAuthSuccess: r, onAuthFailure: i, corsProxy: a, service: o, url: s, headers: c, protocolVersion: l }) {
		let { url: u, auth: d } = W_(s), f = a ? X_(a, u) : u;
		(d.username || d.password) && (c.Authorization = V_(d)), l === 2 && (c["Git-Protocol"] = "version=2");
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
					}), d && d.cancel) throw new tg();
					d && (Z_(c, d), h = !0, m = !0);
				}
			} else p.statusCode === 200 && h && r && await r(u, d);
		while (m);
		if (p.statusCode !== 200) {
			let { response: e } = await Q_(p);
			throw new Bh(p.statusCode, p.statusMessage, e);
		}
		if (p.headers["content-type"] === `application/x-${o}-advertisement`) {
			let e = await J_(p.body, { service: o });
			return e.auth = d, e;
		} else {
			let { preview: e, response: t, data: n } = await Q_(p);
			try {
				let e = await J_([n], { service: o });
				return e.auth = d, e;
			} catch {
				throw new Qh(e, t);
			}
		}
	}
	static async connect({ http: e, onProgress: t, corsProxy: n, service: r, url: i, auth: a, body: o, headers: s }) {
		let c = W_(i);
		c && (i = c.url), n && (i = X_(n, i)), s["content-type"] = `application/x-${r}-request`, s.accept = `application/x-${r}-result`, Z_(s, a);
		let l = await e.request({
			onProgress: t,
			method: "POST",
			url: `${i}/${r}`,
			body: o,
			headers: s
		});
		if (l.statusCode !== 200) {
			let { response: e } = Q_(l);
			throw new Bh(l.statusCode, l.statusMessage, e);
		}
		return l;
	}
}, ev = class {
	static getRemoteHelperFor({ url: e }) {
		let t = /* @__PURE__ */ new Map();
		t.set("http", $_), t.set("https", $_);
		let n = tv({ url: e });
		if (!n) throw new eg(e);
		if (t.has(n.transport)) return t.get(n.transport);
		throw new $h(e, n.transport, n.transport === "ssh" ? B_(e) : void 0);
	}
};
function tv({ url: e }) {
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
var nv = null, rv = class {
	static async read({ fs: e, gitdir: t }) {
		nv === null && (nv = new Ap.default());
		let n = Y(t, "shallow"), r = /* @__PURE__ */ new Set();
		return await nv.acquire(n, async function() {
			let t = await e.read(n, { encoding: "utf8" });
			if (t === null || t.trim() === "") return r;
			t.trim().split("\n").map((e) => r.add(e));
		}), r;
	}
	static async write({ fs: e, gitdir: t, oids: n }) {
		nv === null && (nv = new Ap.default());
		let r = Y(t, "shallow");
		if (n.size > 0) {
			let t = [...n].join("\n") + "\n";
			await nv.acquire(r, async function() {
				await e.write(r, t, { encoding: "utf8" });
			});
		} else await nv.acquire(r, async function() {
			await e.rm(r);
		});
	}
};
async function iv({ fs: e, gitdir: t, oid: n }) {
	let r = `objects/${n.slice(0, 2)}/${n.slice(2)}`;
	return e.exists(`${t}/${r}`);
}
async function av({ fs: e, cache: t, gitdir: n, oid: r, getExternalRefDelta: i }) {
	let a = await e.readdir(Y(n, "objects/pack"));
	a = a.filter((e) => e.endsWith(".idx"));
	for (let o of a) {
		let a = await Eh({
			fs: e,
			cache: t,
			filename: `${n}/objects/pack/${o}`,
			getExternalRefDelta: i
		});
		if (a.error) throw new Bp(a.error);
		if (a.offsets.has(r)) return !0;
	}
	return !1;
}
async function ov({ fs: e, cache: t, gitdir: n, oid: r, format: i = "content" }) {
	let a = (r) => kh({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), o = await iv({
		fs: e,
		gitdir: n,
		oid: r
	});
	return o ||= await av({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		getExternalRefDelta: a
	}), o;
}
function sv({ config: e, onAuth: t }) {
	return t && (async (n, r) => {
		let i = r.username || await e.get(`credential.${n}.username`);
		return t(n, i ? {
			...r,
			username: i
		} : r);
	});
}
function cv(e) {
	return e.slice(0, 12).toString("hex") === "5041434b0000000200000000";
}
function lv(e, t) {
	let n = e.map((e) => e.split("=", 1)[0]);
	return t.filter((e) => {
		let t = e.split("=", 1)[0];
		return n.includes(t);
	});
}
var uv = {
	name: "isomorphic-git",
	version: "1.40.0",
	agent: "git/isomorphic-git@1.40.0"
}, dv = class {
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
function fv(e) {
	let t = e.indexOf("\r"), n = e.indexOf("\n");
	return t === -1 && n === -1 ? -1 : t === -1 ? n + 1 : n === -1 ? t + 1 : n === t + 1 ? n + 1 : Math.min(t, n) + 1;
}
function pv(e) {
	let t = new dv(), n = "";
	return (async () => {
		await H_(e, (e) => {
			for (e = e.toString("utf8"), n += e;;) {
				let e = fv(n);
				if (e === -1) break;
				t.write(n.slice(0, e)), n = n.slice(e);
			}
		}), n.length > 0 && t.write(n), t.end();
	})(), t;
}
var mv = class {
	static demux(e) {
		let t = K_.streamReader(e), n = new dv(), r = new dv(), i = new dv(), a = async function() {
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
async function hv(e) {
	let { packetlines: t, packfile: n, progress: r } = mv.demux(e), i = [], a = [], o = [], s = !1, c = !1;
	return new Promise((l, u) => {
		H_(t, (t) => {
			let d = t.toString("utf8").trim();
			if (d.startsWith("shallow")) {
				let e = d.slice(-41).trim();
				e.length !== 40 && u(new bm(e)), i.push(e);
			} else if (d.startsWith("unshallow")) {
				let e = d.slice(-41).trim();
				e.length !== 40 && u(new bm(e)), a.push(e);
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
function gv({ capabilities: e = [], wants: t = [], haves: n = [], shallows: r = [], depth: i = null, since: a = null, exclude: o = [] }) {
	let s = [];
	t = [...new Set(t)];
	let c = ` ${e.join(" ")}`;
	for (let e of t) s.push(K_.encode(`want ${e}${c}\n`)), c = "";
	for (let e of r) s.push(K_.encode(`shallow ${e}\n`));
	i !== null && s.push(K_.encode(`deepen ${i}\n`)), a !== null && s.push(K_.encode(`deepen-since ${Math.floor(a.valueOf() / 1e3)}\n`));
	for (let e of o) s.push(K_.encode(`deepen-not ${e}\n`));
	s.push(K_.flush());
	for (let e of n) s.push(K_.encode(`have ${e}\n`));
	return s.push(K_.encode("done\n")), s;
}
async function _v({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, gitdir: c, ref: l, remoteRef: u, remote: d, url: f, corsProxy: p, depth: m = null, since: h = null, exclude: g = [], relative: _ = !1, tags: v = !1, singleBranch: y = !1, headers: b = {}, prune: x = !1, pruneTags: S = !1 }) {
	let C = l || await z_({
		fs: e,
		gitdir: c,
		test: !0
	}), w = await qm.get({
		fs: e,
		gitdir: c
	}), T = d || C && await w.get(`branch.${C}.remote`) || "origin", E = f || await w.get(`remote.${T}.url`);
	if (E === void 0) throw new qh("remote OR url");
	let ee = u || C && await w.get(`branch.${C}.merge`) || l || "HEAD";
	p === void 0 && (p = await w.get("http.corsProxy"));
	let D = ev.getRemoteHelperFor({ url: E }), te = await D.discover({
		http: n,
		onAuth: sv({
			config: w,
			onAuth: a
		}),
		onAuthSuccess: o,
		onAuthFailure: sv({
			config: w,
			onAuth: s
		}),
		corsProxy: p,
		service: "git-upload-pack",
		url: E,
		headers: b,
		protocolVersion: 1
	}), ne = te.auth, re = te.refs;
	if (re.size === 0) return {
		defaultBranch: null,
		fetchHead: null,
		fetchHeadDescription: null
	};
	if (m !== null && !te.capabilities.has("shallow")) throw new Zh("shallow", "depth");
	if (h !== null && !te.capabilities.has("deepen-since")) throw new Zh("deepen-since", "since");
	if (g.length > 0 && !te.capabilities.has("deepen-not")) throw new Zh("deepen-not", "exclude");
	if (_ === !0 && !te.capabilities.has("deepen-relative")) throw new Zh("deepen-relative", "relative");
	let { oid: O, fullref: k } = X.resolveAgainstMap({
		ref: ee,
		map: re
	});
	for (let e of re.keys()) e === k || e === "HEAD" || e.startsWith("refs/heads/") || v && e.startsWith("refs/tags/") || re.delete(e);
	let A = lv([...te.capabilities], [
		"multi_ack_detailed",
		"no-done",
		"side-band-64k",
		"ofs-delta",
		`agent=${uv.agent}`
	]);
	_ && A.push("deepen-relative");
	let ie = y ? [O] : re.values(), ae = y ? [C] : await X.listRefs({
		fs: e,
		gitdir: c,
		filepath: "refs"
	}), oe = [];
	for (let n of ae) try {
		n = await X.expand({
			fs: e,
			gitdir: c,
			ref: n
		});
		let r = await X.resolve({
			fs: e,
			gitdir: c,
			ref: n
		});
		await ov({
			fs: e,
			cache: t,
			gitdir: c,
			oid: r
		}) && oe.push(r);
	} catch {}
	oe = [...new Set(oe)];
	let j = await rv.read({
		fs: e,
		gitdir: c
	}), se = te.capabilities.has("shallow") ? [...j] : [], M = gv({
		capabilities: A,
		wants: ie,
		haves: oe,
		shallows: se,
		depth: m,
		since: h,
		exclude: g
	}), N = Buffer.from(await U_(M)), P = await D.connect({
		http: n,
		onProgress: r,
		corsProxy: p,
		service: "git-upload-pack",
		url: E,
		auth: ne,
		body: [N],
		headers: b
	}), F = await hv(P.body);
	P.headers && (F.headers = P.headers);
	for (let n of F.shallows) if (!j.has(n)) try {
		let { object: r } = await kh({
			fs: e,
			cache: t,
			gitdir: c,
			oid: n
		}), i = new gg(r), a = await Promise.all(i.headers().parent.map((n) => ov({
			fs: e,
			cache: t,
			gitdir: c,
			oid: n
		})));
		a.length === 0 || a.every((e) => e) || j.add(n);
	} catch {
		j.add(n);
	}
	for (let e of F.unshallows) j.delete(e);
	if (await rv.write({
		fs: e,
		gitdir: c,
		oids: j
	}), y) {
		let t = /* @__PURE__ */ new Map([[k, O]]), n = /* @__PURE__ */ new Map(), r = 10, i = k;
		for (; r--;) {
			let e = te.symrefs.get(i);
			if (e === void 0) break;
			n.set(i, e), i = e;
		}
		let a = re.get(i);
		a && t.set(i, a);
		let { pruned: o } = await X.updateRemoteRefs({
			fs: e,
			gitdir: c,
			remote: T,
			refs: t,
			symrefs: n,
			tags: v,
			prune: x
		});
		x && (F.pruned = o);
	} else {
		let { pruned: t } = await X.updateRemoteRefs({
			fs: e,
			gitdir: c,
			remote: T,
			refs: re,
			symrefs: te.symrefs,
			tags: v,
			prune: x,
			pruneTags: S
		});
		x && (F.pruned = t);
	}
	if (F.HEAD = te.symrefs.get("HEAD"), F.HEAD === void 0) {
		let { oid: e } = X.resolveAgainstMap({
			ref: "HEAD",
			map: re
		});
		for (let [t, n] of re.entries()) if (t !== "HEAD" && n === e) {
			F.HEAD = t;
			break;
		}
	}
	F.FETCH_HEAD = {
		oid: O,
		description: `${k.startsWith("refs/tags") ? "tag" : "branch"} '${R_(k)}' of ${E}`
	}, (r || i) && H_(pv(F.progress), async (e) => {
		if (i && await i(e), r) {
			let t = e.match(/([^:]*).*\((\d+?)\/(\d+?)\)/);
			t && await r({
				phase: t[1].trim(),
				loaded: parseInt(t[2], 10),
				total: parseInt(t[3], 10)
			});
		}
	});
	let ce = Buffer.from(await U_(F.packfile));
	if (P.body.error) throw P.body.error;
	let le = ce.slice(-20).toString("hex"), ue = {
		defaultBranch: F.HEAD,
		fetchHead: F.FETCH_HEAD.oid,
		fetchHeadDescription: F.FETCH_HEAD.description
	};
	if (F.headers && (ue.headers = F.headers), x && (ue.pruned = F.pruned), le !== "" && !cv(ce)) {
		ue.packfile = `objects/pack/pack-${le}.pack`;
		let n = Y(c, ue.packfile);
		await e.write(n, ce);
		let i = await Ch.fromPack({
			pack: ce,
			getExternalRefDelta: (n) => kh({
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
async function vv({ fs: e, bare: t = !1, dir: n, gitdir: r = t ? n : Y(n, ".git"), defaultBranch: i = "master" }) {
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
async function yv({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, onPostCheckout: c, dir: l, gitdir: u, url: d, corsProxy: f, ref: p, remote: m, depth: h, since: g, exclude: _, relative: v, singleBranch: y, noCheckout: b, noTags: x, headers: S, nonBlocking: C, batchSize: w = 100 }) {
	try {
		if (await vv({
			fs: e,
			gitdir: u
		}), await u_({
			fs: e,
			gitdir: u,
			remote: m,
			url: d,
			force: !1
		}), f) {
			let t = await qm.get({
				fs: e,
				gitdir: u
			});
			await t.set("http.corsProxy", f), await qm.save({
				fs: e,
				gitdir: u,
				config: t
			});
		}
		let { defaultBranch: T, fetchHead: E } = await _v({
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
		p ||= T, p = p.replace("refs/heads/", ""), await v_({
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
async function bv({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, onPostCheckout: s, dir: c, gitdir: l = Y(c, ".git"), url: u, corsProxy: d = void 0, ref: f = void 0, remote: p = "origin", depth: m = void 0, since: h = void 0, exclude: g = [], relative: _ = !1, singleBranch: v = !1, noCheckout: y = !1, noTags: b = !1, headers: x = {}, cache: S = {}, nonBlocking: C = !1, batchSize: w = 100 }) {
	try {
		Q("fs", e), Q("http", t), Q("gitdir", l), y || Q("dir", c), Q("url", u);
		let T = new Z(e);
		return await yv({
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
			gitdir: await $({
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
async function xv({ fs: e, onSign: t, dir: n, gitdir: r = Y(n, ".git"), message: i, author: a, committer: o, signingKey: s, amend: c = !1, dryRun: l = !1, noUpdateBranch: u = !1, disallowEmpty: d = !1, ref: f, parent: p, tree: m, cache: h = {} }) {
	try {
		Q("fs", e), c || Q("message", i), s && Q("onSign", t);
		let n = new Z(e);
		return await e_({
			fs: n,
			cache: h,
			onSign: t,
			gitdir: await $({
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
async function Sv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), fullname: r = !1, test: i = !1 }) {
	try {
		Q("fs", e), Q("gitdir", n);
		let t = new Z(e);
		return await z_({
			fs: t,
			gitdir: await $({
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
async function Cv({ fs: e, gitdir: t, ref: n }) {
	if (n = n.startsWith("refs/heads/") ? n : `refs/heads/${n}`, !await X.exists({
		fs: e,
		gitdir: t,
		ref: n
	})) throw new vm(n);
	let r = await X.expand({
		fs: e,
		gitdir: t,
		ref: n
	});
	if (r === await z_({
		fs: e,
		gitdir: t,
		fullname: !0
	})) {
		let n = await X.resolve({
			fs: e,
			gitdir: t,
			ref: r
		});
		await X.writeRef({
			fs: e,
			gitdir: t,
			ref: "HEAD",
			value: n
		});
	}
	await X.deleteRef({
		fs: e,
		gitdir: t,
		ref: r
	});
	let i = R_(n), a = await qm.get({
		fs: e,
		gitdir: t
	});
	await a.deleteSection("branch", i), await qm.save({
		fs: e,
		gitdir: t,
		config: a
	});
}
async function wv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r }) {
	try {
		Q("fs", e), Q("ref", r);
		let t = new Z(e);
		return await Cv({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.deleteBranch", e;
	}
}
async function Tv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r }) {
	try {
		Q("fs", e), Q("ref", r);
		let t = new Z(e), i = await $({
			fsp: t,
			dotgit: n
		});
		await X.deleteRef({
			fs: t,
			gitdir: i,
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.deleteRef", e;
	}
}
async function Ev({ fs: e, gitdir: t, remote: n }) {
	let r = await qm.get({
		fs: e,
		gitdir: t
	});
	await r.deleteSection("remote", n), await qm.save({
		fs: e,
		gitdir: t,
		config: r
	});
}
async function Dv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), remote: r }) {
	try {
		Q("fs", e), Q("remote", r);
		let t = new Z(e);
		return await Ev({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			remote: r
		});
	} catch (e) {
		throw e.caller = "git.deleteRemote", e;
	}
}
async function Ov({ fs: e, gitdir: t, ref: n }) {
	n = n.startsWith("refs/tags/") ? n : `refs/tags/${n}`, await X.deleteRef({
		fs: e,
		gitdir: t,
		ref: n
	});
}
async function kv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r }) {
	try {
		Q("fs", e), Q("ref", r);
		let t = new Z(e);
		return await Ov({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.deleteTag", e;
	}
}
async function Av({ fs: e, gitdir: t, oid: n }) {
	let r = n.slice(0, 2);
	return (await e.readdir(`${t}/objects/${r}`)).map((e) => `${r}${e}`).filter((e) => e.startsWith(n));
}
async function jv({ fs: e, cache: t, gitdir: n, oid: r, getExternalRefDelta: i }) {
	let a = [], o = await e.readdir(Y(n, "objects/pack"));
	o = o.filter((e) => e.endsWith(".idx"));
	for (let s of o) {
		let o = await Eh({
			fs: e,
			cache: t,
			filename: `${n}/objects/pack/${s}`,
			getExternalRefDelta: i
		});
		if (o.error) throw new Bp(o.error);
		for (let e of o.offsets.keys()) e.startsWith(r) && a.push(e);
	}
	return a;
}
async function Mv({ fs: e, cache: t, gitdir: n, oid: r }) {
	let i = (r) => kh({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), a = await Av({
		fs: e,
		gitdir: n,
		oid: r
	}), o = await jv({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		getExternalRefDelta: i
	});
	for (let e of o) a.indexOf(e) === -1 && a.push(e);
	if (a.length === 1) return a[0];
	throw a.length > 1 ? new jh("oids", r, a) : new vm(`an object matching "${r}"`);
}
async function Nv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oid: r, cache: i = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oid", r);
		let t = new Z(e);
		return await Mv({
			fs: t,
			cache: i,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.expandOid", e;
	}
}
async function Pv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r);
		let t = new Z(e), i = await $({
			fsp: t,
			dotgit: n
		});
		return await X.expand({
			fs: t,
			gitdir: i,
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.expandRef", e;
	}
}
async function Fv({ fs: e, cache: t, gitdir: n, oids: r }) {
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
			let { object: o } = await kh({
				fs: e,
				cache: t,
				gitdir: n,
				oid: r
			}), { parent: c } = gg.from(o).parseHeaders();
			for (let e of c) (!i[e] || !i[e].has(a)) && s.set(e + ":" + a, {
				oid: e,
				index: a
			});
		} catch {}
		o = Array.from(s.values());
	}
	return [];
}
async function Iv({ fs: e, cache: t, dir: n, gitdir: r, ours: i, theirs: a, fastForward: o = !0, fastForwardOnly: s = !1, dryRun: c = !1, noUpdateBranch: l = !1, abortOnConflict: u = !0, message: d, author: f, committer: p, signingKey: m, onSign: h, mergeDriver: g, allowUnrelatedHistories: _ = !1 }) {
	i === void 0 && (i = await z_({
		fs: e,
		gitdir: r,
		fullname: !0
	})), i = await X.expand({
		fs: e,
		gitdir: r,
		ref: i
	}), a = await X.expand({
		fs: e,
		gitdir: r,
		ref: a
	});
	let v = await X.resolve({
		fs: e,
		gitdir: r,
		ref: i
	}), y = await X.resolve({
		fs: e,
		gitdir: r,
		ref: a
	}), b = await Fv({
		fs: e,
		cache: t,
		gitdir: r,
		oids: [v, y]
	});
	if (b.length !== 1) if (b.length === 0 && _) b.push("4b825dc642cb6eb9a060e54bf8d69288fbee4904");
	else throw new Wh();
	let x = b[0];
	if (x === y) return {
		oid: v,
		alreadyMerged: !0
	};
	if (o && x === v) return !c && !l && await X.writeRef({
		fs: e,
		gitdir: r,
		ref: i,
		value: y
	}), {
		oid: y,
		fastForward: !0
	};
	{
		if (s) throw new Rh();
		let o = await um.acquire({
			fs: e,
			gitdir: r,
			cache: t,
			allowUnmerged: !1
		}, async (o) => E_({
			fs: e,
			cache: t,
			dir: n,
			gitdir: r,
			index: o,
			ourOid: v,
			theirOid: y,
			baseOid: x,
			ourName: R_(i),
			baseName: "base",
			theirName: R_(a),
			dryRun: c,
			abortOnConflict: u,
			mergeDriver: g
		}));
		if (o instanceof Gh) throw o;
		return d ||= `Merge branch '${R_(a)}' into ${R_(i)}`, {
			oid: await e_({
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
async function Lv({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, dir: c, gitdir: l, ref: u, url: d, remote: f, remoteRef: p, prune: m, pruneTags: h, fastForward: g, fastForwardOnly: _, corsProxy: v, singleBranch: y, headers: b, author: x, committer: S, signingKey: C }) {
	try {
		if (!u) {
			let t = await z_({
				fs: e,
				gitdir: l
			});
			if (!t) throw new qh("ref");
			u = t;
		}
		let { fetchHead: w, fetchHeadDescription: T } = await _v({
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
		await Iv({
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
		}), await v_({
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
async function Rv({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Y(s, ".git"), ref: l, url: u, remote: d, remoteRef: f, corsProxy: p, singleBranch: m, headers: h = {}, cache: g = {} }) {
	try {
		Q("fs", e), Q("http", t), Q("gitdir", c);
		let _ = {
			name: "",
			email: "",
			timestamp: Date.now(),
			timezoneOffset: 0
		}, v = new Z(e);
		return await Lv({
			fs: v,
			cache: g,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			dir: s,
			gitdir: await $({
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
async function zv({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Y(s, ".git"), ref: l, remote: u, remoteRef: d, url: f, corsProxy: p, depth: m = null, since: h = null, exclude: g = [], relative: _ = !1, tags: v = !1, singleBranch: y = !1, headers: b = {}, prune: x = !1, pruneTags: S = !1, cache: C = {} }) {
	try {
		Q("fs", e), Q("http", t), Q("gitdir", c);
		let s = new Z(e);
		return await _v({
			fs: s,
			cache: C,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			gitdir: await $({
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
async function Bv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oids: r, cache: i = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oids", r);
		let t = new Z(e);
		return await Fv({
			fs: t,
			cache: i,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			oids: r
		});
	} catch (e) {
		throw e.caller = "git.findMergeBase", e;
	}
}
async function Vv({ fs: e, filepath: t }) {
	if (await e.exists(Y(t, ".git"))) return t;
	{
		let n = fm(t);
		if (n === t) throw new vm(`git root for ${t}`);
		return Vv({
			fs: e,
			filepath: n
		});
	}
}
async function Hv({ fs: e, filepath: t }) {
	try {
		return Q("fs", e), Q("filepath", t), await Vv({
			fs: new Z(e),
			filepath: t
		});
	} catch (e) {
		throw e.caller = "git.findRoot", e;
	}
}
async function Uv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), path: r }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("path", r);
		let t = new Z(e);
		return await qg({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			path: r
		});
	} catch (e) {
		throw e.caller = "git.getConfig", e;
	}
}
async function Wv({ fs: e, gitdir: t, path: n }) {
	return (await qm.get({
		fs: e,
		gitdir: t
	})).getall(n);
}
async function Gv({ fs: e, dir: t, gitdir: n = Y(t, ".git"), path: r }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("path", r);
		let t = new Z(e);
		return await Wv({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			path: r
		});
	} catch (e) {
		throw e.caller = "git.getConfigAll", e;
	}
}
async function Kv({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1 }) {
	try {
		Q("http", e), Q("url", a);
		let c = await ev.getRemoteHelperFor({ url: a }).discover({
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
function qv(e, t, n, r) {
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
async function Jv({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1, protocolVersion: c = 2 }) {
	try {
		Q("http", e), Q("url", a);
		let l = await ev.getRemoteHelperFor({ url: a }).discover({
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
			refs: qv(l, void 0, !0, !0)
		};
	} catch (e) {
		throw e.caller = "git.getRemoteInfo2", e;
	}
}
async function Yv({ type: e, object: t, format: n = "content", oid: r = void 0 }) {
	return n !== "deflated" && (n !== "wrapped" && (t = ah.wrap({
		type: e,
		object: t
	})), r = await Zp(t)), {
		oid: r,
		object: t
	};
}
async function Xv({ object: e }) {
	try {
		Q("object", e), typeof e == "string" ? e = Buffer.from(e, "utf8") : e instanceof Uint8Array || (e = new Uint8Array(e));
		let t = "blob", { oid: n, object: r } = await Yv({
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
async function Zv({ fs: e, cache: t, onProgress: n, dir: r, gitdir: i, filepath: a }) {
	try {
		a = Y(r, a);
		let o = await e.read(a), s = await Ch.fromPack({
			pack: o,
			getExternalRefDelta: (n) => kh({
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
async function Qv({ fs: e, onProgress: t, dir: n, gitdir: r = Y(n, ".git"), filepath: i, cache: a = {} }) {
	try {
		Q("fs", e), Q("dir", n), Q("gitdir", n), Q("filepath", i);
		let o = new Z(e);
		return await Zv({
			fs: o,
			cache: a,
			onProgress: t,
			dir: n,
			gitdir: await $({
				fsp: o,
				dotgit: r
			}),
			filepath: i
		});
	} catch (e) {
		throw e.caller = "git.indexPack", e;
	}
}
async function $v({ fs: e, bare: t = !1, dir: n, gitdir: r = t ? n : Y(n, ".git"), defaultBranch: i = "master" }) {
	try {
		Q("fs", e), Q("gitdir", r), t || Q("dir", n);
		let a = new Z(e);
		return await vv({
			fs: a,
			bare: t,
			dir: n,
			gitdir: await $({
				fsp: a,
				dotgit: r
			}),
			defaultBranch: i
		});
	} catch (e) {
		throw e.caller = "git.init", e;
	}
}
async function ey({ fs: e, cache: t, gitdir: n, oid: r, ancestor: i, depth: a }) {
	let o = await rv.read({
		fs: e,
		gitdir: n
	});
	if (!r) throw new qh("oid");
	if (!i) throw new qh("ancestor");
	if (r === i) return !1;
	let s = [r], c = /* @__PURE__ */ new Set(), l = 0;
	for (; s.length;) {
		if (l++ === a) throw new Uh(a);
		let r = s.shift(), { type: u, object: d } = await kh({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r
		});
		if (u !== "commit") throw new ym(r, u, "commit");
		let f = gg.from(d).parse();
		for (let e of f.parent) if (e === i) return !0;
		if (!o.has(r)) for (let e of f.parent) c.has(e) || (s.push(e), c.add(e));
	}
	return !1;
}
async function ty({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oid: r, ancestor: i, depth: a = -1, cache: o = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oid", r), Q("ancestor", i);
		let t = new Z(e);
		return await ey({
			fs: t,
			cache: o,
			gitdir: await $({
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
async function ny({ fs: e, dir: t, gitdir: n = Y(t, ".git"), filepath: r }) {
	try {
		Q("fs", e), Q("dir", t), Q("gitdir", n), Q("filepath", r);
		let i = new Z(e), a = await $({
			fsp: i,
			dotgit: n
		});
		return Lg.isIgnored({
			fs: i,
			dir: t,
			gitdir: a,
			filepath: r
		});
	} catch (e) {
		throw e.caller = "git.isIgnored", e;
	}
}
async function ry({ fs: e, dir: t, gitdir: n = Y(t, ".git"), remote: r }) {
	try {
		Q("fs", e), Q("gitdir", n);
		let t = new Z(e), i = await $({
			fsp: t,
			dotgit: n
		});
		return X.listBranches({
			fs: t,
			gitdir: i,
			remote: r
		});
	} catch (e) {
		throw e.caller = "git.listBranches", e;
	}
}
async function iy({ fs: e, gitdir: t, ref: n, cache: r }) {
	if (n) {
		let i = await X.resolve({
			gitdir: t,
			fs: e,
			ref: n
		}), a = [];
		return await ay({
			fs: e,
			cache: r,
			gitdir: t,
			oid: i,
			filenames: a,
			prefix: ""
		}), a;
	} else return um.acquire({
		fs: e,
		gitdir: t,
		cache: r
	}, async function(e) {
		return e.entries.map((e) => e.path);
	});
}
async function ay({ fs: e, cache: t, gitdir: n, oid: r, filenames: i, prefix: a }) {
	let { tree: o } = await i_({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	for (let r of o) r.type === "tree" ? await ay({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r.oid,
		filenames: i,
		prefix: Y(a, r.path)
	}) : i.push(Y(a, r.path));
}
async function oy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r, cache: i = {} }) {
	try {
		Q("fs", e), Q("gitdir", n);
		let t = new Z(e);
		return await iy({
			fs: t,
			cache: i,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.listFiles", e;
	}
}
async function sy({ fs: e, cache: t, gitdir: n, ref: r }) {
	let i;
	try {
		i = await X.resolve({
			gitdir: n,
			fs: e,
			ref: r
		});
	} catch (e) {
		if (e instanceof vm) return [];
	}
	return (await i_({
		fs: e,
		cache: t,
		gitdir: n,
		oid: i
	})).tree.map((e) => ({
		target: e.path,
		note: e.oid
	}));
}
async function cy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r = "refs/notes/commits", cache: i = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r);
		let t = new Z(e);
		return await sy({
			fs: t,
			cache: i,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			ref: r
		});
	} catch (e) {
		throw e.caller = "git.listNotes", e;
	}
}
async function ly({ fs: e, dir: t, gitdir: n = Y(t, ".git"), filepath: r }) {
	try {
		Q("fs", e), Q("gitdir", n);
		let t = new Z(e), i = await $({
			fsp: t,
			dotgit: n
		});
		return X.listRefs({
			fs: t,
			gitdir: i,
			filepath: r
		});
	} catch (e) {
		throw e.caller = "git.listRefs", e;
	}
}
async function uy({ fs: e, gitdir: t }) {
	let n = await qm.get({
		fs: e,
		gitdir: t
	}), r = await n.getSubsections("remote");
	return Promise.all(r.map(async (e) => ({
		remote: e,
		url: await n.get(`remote.${e}.url`)
	})));
}
async function dy({ fs: e, dir: t, gitdir: n = Y(t, ".git") }) {
	try {
		Q("fs", e), Q("gitdir", n);
		let t = new Z(e);
		return await uy({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			})
		});
	} catch (e) {
		throw e.caller = "git.listRemotes", e;
	}
}
async function fy(e) {
	let t = K_.streamReader(e), n = [], r;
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
async function py({ prefix: e, symrefs: t, peelTags: n }) {
	let r = [];
	return r.push(K_.encode("command=ls-refs\n")), r.push(K_.encode(`agent=${uv.agent}\n`)), (n || t || e) && r.push(K_.delim()), n && r.push(K_.encode("peel")), t && r.push(K_.encode("symrefs")), e && r.push(K_.encode(`ref-prefix ${e}`)), r.push(K_.flush()), r;
}
async function my({ http: e, onAuth: t, onAuthSuccess: n, onAuthFailure: r, corsProxy: i, url: a, headers: o = {}, forPush: s = !1, protocolVersion: c = 2, prefix: l, symrefs: u, peelTags: d }) {
	try {
		Q("http", e), Q("url", a);
		let f = await $_.discover({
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
		if (f.protocolVersion === 1) return qv(f, l, u, d);
		let p = await py({
			prefix: l,
			symrefs: u,
			peelTags: d
		});
		return fy((await $_.connect({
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
async function hy({ fs: e, dir: t, gitdir: n = Y(t, ".git") }) {
	try {
		Q("fs", e), Q("gitdir", n);
		let t = new Z(e), r = await $({
			fsp: t,
			dotgit: n
		});
		return X.listTags({
			fs: t,
			gitdir: r
		});
	} catch (e) {
		throw e.caller = "git.listTags", e;
	}
}
function gy(e, t) {
	return e.committer.timestamp - t.committer.timestamp;
}
var _y = "e69de29bb2d1d6434b8b29ae775ad8c2e48c5391";
async function vy({ fs: e, cache: t, gitdir: n, oid: r, fileId: i }) {
	if (i === _y) return;
	let a = r, o, s = await _g({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	}), c = s.tree;
	return i === s.oid ? o = s.path : (o = await yy({
		fs: e,
		cache: t,
		gitdir: n,
		tree: c,
		fileId: i,
		oid: a
	}), Array.isArray(o) && (o.length === 0 ? o = void 0 : o.length === 1 && (o = o[0]))), o;
}
async function yy({ fs: e, cache: t, gitdir: n, tree: r, fileId: i, oid: a, filepaths: o = [], parentPath: s = "" }) {
	let c = r.entries().map(function(r) {
		let c;
		return r.oid === i ? (c = Y(s, r.path), o.push(c)) : r.type === "tree" && (c = kh({
			fs: e,
			cache: t,
			gitdir: n,
			oid: r.oid
		}).then(function({ object: c }) {
			return yy({
				fs: e,
				cache: t,
				gitdir: n,
				tree: ih.from(c),
				fileId: i,
				oid: a,
				filepaths: o,
				parentPath: Y(s, r.path)
			});
		})), c;
	});
	return await Promise.all(c), o;
}
async function by({ fs: e, cache: t, gitdir: n, filepath: r, ref: i, depth: a, since: o, force: s, follow: c, includeChanges: l }) {
	let u = o === void 0 ? void 0 : Math.floor(o.valueOf() / 1e3), d = [], f = await rv.read({
		fs: e,
		gitdir: n
	}), p = [await Qg({
		fs: e,
		cache: t,
		gitdir: n,
		oid: await X.resolve({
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
				a = await n_({
					fs: e,
					cache: t,
					gitdir: n,
					oid: i.commit.tree,
					filepath: r
				}), h && m !== a && d.push(h), m = a, h = i, g = !0;
			} catch (a) {
				if (a instanceof vm) {
					let o = c && m;
					if (o && (o = await vy({
						fs: e,
						cache: t,
						gitdir: n,
						oid: i.commit.tree,
						fileId: m
					}), o)) if (Array.isArray(o)) {
						if (h) {
							let i = await vy({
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
			let i = await Qg({
				fs: e,
				cache: t,
				gitdir: n,
				oid: r
			});
			p.map((e) => e.oid).includes(i.oid) || p.push(i);
		}
		p.length === 0 && _(i), p.sort((e, t) => gy(e.commit, t.commit));
	}
	if (l) for (let r of d) r.commit.changes = await xy({
		fs: e,
		cache: t,
		gitdir: n,
		commit: r,
		shallow: f.has(r.oid)
	});
	return d;
}
async function xy({ fs: e, cache: t, gitdir: n, commit: r, shallow: i }) {
	let a = i || !r.commit.parent[0] ? "4b825dc642cb6eb9a060e54bf8d69288fbee4904" : r.commit.parent[0];
	return Eg({
		fs: e,
		cache: t,
		gitdir: n,
		trees: [yg({ ref: r.oid }), yg({ ref: a })],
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
async function Sy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), filepath: r, ref: i = "HEAD", depth: a, since: o, force: s, follow: c, includeChanges: l = !1, cache: u = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", i);
		let t = new Z(e);
		return await by({
			fs: t,
			cache: u,
			gitdir: await $({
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
async function Cy({ fs: e, onSign: t, dir: n, gitdir: r = Y(n, ".git"), ours: i, theirs: a, fastForward: o = !0, fastForwardOnly: s = !1, dryRun: c = !1, noUpdateBranch: l = !1, abortOnConflict: u = !0, message: d, author: f, committer: p, signingKey: m, cache: h = {}, mergeDriver: g, allowUnrelatedHistories: _ = !1 }) {
	try {
		Q("fs", e), m && Q("onSign", t);
		let v = new Z(e), y = await $({
			fsp: v,
			dotgit: r
		}), b = await Yg({
			fs: v,
			gitdir: y,
			author: f
		});
		if (!b && (!s || !o)) throw new Kh("author");
		let x = await Xg({
			fs: v,
			gitdir: y,
			author: b,
			committer: p
		});
		if (!x && (!s || !o)) throw new Kh("committer");
		return await Iv({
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
var wy = {
	commit: 16,
	tree: 32,
	blob: 48,
	tag: 64,
	ofs_delta: 96,
	ref_delta: 112
};
async function Ty({ fs: e, cache: t, dir: n, gitdir: r = Y(n, ".git"), oids: i }) {
	let a = new jp.default(), o = [];
	function s(e, t) {
		let n = Buffer.from(e, t);
		o.push(n), a.update(n);
	}
	async function c({ stype: e, object: t }) {
		let n = wy[e], r = t.length, i = r > 15 ? 128 : 0, a = r & 15;
		r >>>= 4;
		let o = (i | n | a).toString(16);
		for (s(o, "hex"); i;) i = r > 127 ? 128 : 0, o = i | r & 127, s(G_(2, o), "hex"), r >>>= 7;
		s(Buffer.from(await Bg(t)));
	}
	s("PACK"), s("00000002", "hex"), s(G_(8, i.length), "hex");
	for (let n of i) {
		let { type: i, object: a } = await kh({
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
async function Ey({ fs: e, cache: t, gitdir: n, oids: r, write: i }) {
	let a = await Ty({
		fs: e,
		cache: t,
		gitdir: n,
		oids: r
	}), o = Buffer.from(await U_(a)), s = `pack-${o.slice(-20).toString("hex")}.pack`;
	return i ? (await e.write(Y(n, `objects/pack/${s}`), o), { filename: s }) : {
		filename: s,
		packfile: new Uint8Array(o)
	};
}
async function Dy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oids: r, write: i = !1, cache: a = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oids", r);
		let t = new Z(e);
		return await Ey({
			fs: t,
			cache: a,
			gitdir: await $({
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
async function Oy({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, dir: s, gitdir: c = Y(s, ".git"), ref: l, url: u, remote: d, remoteRef: f, prune: p = !1, pruneTags: m = !1, fastForward: h = !0, fastForwardOnly: g = !1, corsProxy: _, singleBranch: v, headers: y = {}, author: b, committer: x, signingKey: S, cache: C = {} }) {
	try {
		Q("fs", e), Q("gitdir", c);
		let w = new Z(e), T = await $({
			fsp: w,
			dotgit: c
		}), E = await Yg({
			fs: w,
			gitdir: T,
			author: b
		});
		if (!E) throw new Kh("author");
		let ee = await Xg({
			fs: w,
			gitdir: T,
			author: E,
			committer: x
		});
		if (!ee) throw new Kh("committer");
		return await Lv({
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
async function ky({ fs: e, cache: t, dir: n, gitdir: r = Y(n, ".git"), start: i, finish: a }) {
	let o = await rv.read({
		fs: e,
		gitdir: r
	}), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
	for (let t of i) s.add(await X.resolve({
		fs: e,
		gitdir: r,
		ref: t
	}));
	for (let t of a) try {
		let n = await X.resolve({
			fs: e,
			gitdir: r,
			ref: t
		});
		c.add(n);
	} catch {}
	let l = /* @__PURE__ */ new Set();
	async function u(n) {
		l.add(n);
		let { type: i, object: a } = await kh({
			fs: e,
			cache: t,
			gitdir: r,
			oid: n
		});
		if (i === "tag") {
			let e = pg.from(a).headers().object;
			return u(e);
		}
		if (i !== "commit") throw new ym(n, i, "commit");
		if (!o.has(n)) for (n of gg.from(a).headers().parent) !c.has(n) && !l.has(n) && await u(n);
	}
	for (let e of s) await u(e);
	return l;
}
async function Ay({ fs: e, cache: t, dir: n, gitdir: r = Y(n, ".git"), oids: i }) {
	let a = /* @__PURE__ */ new Set();
	async function o(n) {
		if (a.has(n)) return;
		a.add(n);
		let { type: i, object: s } = await kh({
			fs: e,
			cache: t,
			gitdir: r,
			oid: n
		});
		if (i === "tag") {
			let e = pg.from(s).headers().object;
			await o(e);
		} else if (i === "commit") {
			let e = gg.from(s).headers().tree;
			await o(e);
		} else if (i === "tree") {
			let e = ih.from(s);
			for (let t of e) t.type === "blob" && a.add(t.oid), t.type === "tree" && await o(t.oid);
		}
	}
	for (let e of i) await o(e);
	return a;
}
async function jy(e) {
	let t = {}, n = "", r = K_.streamReader(e), i = await r();
	for (; i !== !0;) i !== null && (n += i.toString("utf8") + "\n"), i = await r();
	let a = n.toString("utf8").split("\n");
	if (i = a.shift(), !i.startsWith("unpack ")) throw new Yh("unpack ok\" or \"unpack [error message]", i);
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
async function My({ capabilities: e = [], triplets: t = [] }) {
	let n = [], r = `\x00 ${e.join(" ")}`;
	for (let e of t) n.push(K_.encode(`${e.oldoid} ${e.oid} ${e.fullRef}${r}\n`)), r = "";
	return n.push(K_.flush()), n;
}
async function Ny({ fs: e, cache: t, http: n, onProgress: r, onMessage: i, onAuth: a, onAuthSuccess: o, onAuthFailure: s, onPrePush: c, gitdir: l, ref: u, remoteRef: d, remote: f, url: p, force: m = !1, delete: h = !1, corsProxy: g, headers: _ = {} }) {
	let v = u || await z_({
		fs: e,
		gitdir: l
	});
	if (v === void 0) throw new qh("ref");
	let y = await qm.get({
		fs: e,
		gitdir: l
	});
	f = f || await y.get(`branch.${v}.pushRemote`) || await y.get("remote.pushDefault") || await y.get(`branch.${v}.remote`) || "origin";
	let b = p || await y.get(`remote.${f}.pushurl`) || await y.get(`remote.${f}.url`);
	if (b === void 0) throw new qh("remote OR url");
	let x = d || await y.get(`branch.${v}.merge`);
	if (b === void 0) throw new qh("remoteRef");
	g === void 0 && (g = await y.get("http.corsProxy"));
	let S = await X.expand({
		fs: e,
		gitdir: l,
		ref: v
	}), C = h ? "0000000000000000000000000000000000000000" : await X.resolve({
		fs: e,
		gitdir: l,
		ref: S
	}), w = ev.getRemoteHelperFor({ url: b }), T = await w.discover({
		http: n,
		onAuth: sv({
			config: y,
			onAuth: a
		}),
		onAuthSuccess: o,
		onAuthFailure: sv({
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
		ee = await X.expandAgainstMap({
			ref: x,
			map: T.refs
		});
	} catch (e) {
		if (e instanceof vm) ee = x.startsWith("refs/") ? x : `refs/heads/${x}`;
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
	})) throw new tg();
	let te = !T.capabilities.has("no-thin"), ne = /* @__PURE__ */ new Set();
	if (!h) {
		let n = [...T.refs.values()], r = /* @__PURE__ */ new Set();
		if (D !== "0000000000000000000000000000000000000000") {
			let i = await Fv({
				fs: e,
				cache: t,
				gitdir: l,
				oids: [C, D]
			});
			for (let e of i) n.push(e);
			te && (r = await Ay({
				fs: e,
				cache: t,
				gitdir: l,
				oids: i
			}));
		}
		if (n.includes(C) || (ne = await Ay({
			fs: e,
			cache: t,
			gitdir: l,
			oids: await ky({
				fs: e,
				cache: t,
				gitdir: l,
				start: [C],
				finish: n
			})
		})), te) {
			try {
				let n = await X.resolve({
					fs: e,
					gitdir: l,
					ref: `refs/remotes/${f}/HEAD`,
					depth: 2
				}), { oid: i } = await X.resolveAgainstMap({
					ref: n.replace(`refs/remotes/${f}/`, ""),
					fullref: n,
					map: T.refs
				}), a = [i];
				for (let n of await Ay({
					fs: e,
					cache: t,
					gitdir: l,
					oids: a
				})) r.add(n);
			} catch {}
			for (let e of r) ne.delete(e);
		}
		if (C === D && (m = !0), !m) {
			if (S.startsWith("refs/tags") && D !== "0000000000000000000000000000000000000000") throw new Xh("tag-exists");
			if (C !== "0000000000000000000000000000000000000000" && D !== "0000000000000000000000000000000000000000" && !await ey({
				fs: e,
				cache: t,
				gitdir: l,
				oid: C,
				ancestor: D,
				depth: -1
			})) throw new Xh("not-fast-forward");
		}
	}
	let re = await My({
		capabilities: lv([...T.capabilities], [
			"report-status",
			"side-band-64k",
			`agent=${uv.agent}`
		]),
		triplets: [{
			oldoid: D,
			oid: C,
			fullRef: ee
		}]
	}), O = h ? [] : await Ty({
		fs: e,
		cache: t,
		gitdir: l,
		oids: [...ne]
	}), k = await w.connect({
		http: n,
		onProgress: r,
		corsProxy: g,
		service: "git-receive-pack",
		url: b,
		auth: E,
		headers: _,
		body: [...re, ...O]
	}), { packfile: A, progress: ie } = await mv.demux(k.body);
	i && H_(pv(ie), async (e) => {
		await i(e);
	});
	let ae = await jy(A);
	if (k.headers && (ae.headers = k.headers), f && ae.ok && ae.refs[ee].ok && !S.startsWith("refs/tags")) {
		let t = `refs/remotes/${f}/${ee.replace("refs/heads", "")}`;
		h ? await X.deleteRef({
			fs: e,
			gitdir: l,
			ref: t
		}) : await X.writeRef({
			fs: e,
			gitdir: l,
			ref: t,
			value: C
		});
	}
	if (ae.ok && Object.values(ae.refs).every((e) => e.ok)) return ae;
	throw new zh(Object.entries(ae.refs).filter(([e, t]) => !t.ok).map(([e, t]) => `\n  - ${e}: ${t.error}`).join(""), ae);
}
async function Py({ fs: e, http: t, onProgress: n, onMessage: r, onAuth: i, onAuthSuccess: a, onAuthFailure: o, onPrePush: s, dir: c, gitdir: l = Y(c, ".git"), ref: u, remoteRef: d, remote: f = "origin", url: p, force: m = !1, delete: h = !1, corsProxy: g, headers: _ = {}, cache: v = {} }) {
	try {
		Q("fs", e), Q("http", t), Q("gitdir", l);
		let c = new Z(e);
		return await Ny({
			fs: c,
			cache: v,
			http: t,
			onProgress: n,
			onMessage: r,
			onAuth: i,
			onAuthSuccess: a,
			onAuthFailure: o,
			onPrePush: s,
			gitdir: await $({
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
async function Fy({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await kh({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i === "tag") return r = pg.from(a).parse().object, Fy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	if (i !== "blob") throw new ym(r, i, "blob");
	return {
		oid: r,
		blob: new Uint8Array(a)
	};
}
async function Iy({ fs: e, cache: t, gitdir: n, oid: r, filepath: i = void 0 }) {
	return i !== void 0 && (r = await n_({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		filepath: i
	})), await Fy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
}
async function Ly({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oid: r, filepath: i, cache: a = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oid", r);
		let t = new Z(e);
		return await Iy({
			fs: t,
			cache: a,
			gitdir: await $({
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
async function Ry({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oid: r, cache: i = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oid", r);
		let t = new Z(e);
		return await Qg({
			fs: t,
			cache: i,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.readCommit", e;
	}
}
async function zy({ fs: e, cache: t, gitdir: n, ref: r = "refs/notes/commits", oid: i }) {
	let { blob: a } = await Iy({
		fs: e,
		cache: t,
		gitdir: n,
		oid: await X.resolve({
			gitdir: n,
			fs: e,
			ref: r
		}),
		filepath: i
	});
	return a;
}
async function By({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r = "refs/notes/commits", oid: i, cache: a = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r), Q("oid", i);
		let t = new Z(e);
		return await zy({
			fs: t,
			cache: a,
			gitdir: await $({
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
async function Vy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oid: r, format: i = "parsed", filepath: a = void 0, encoding: o = void 0, cache: s = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oid", r);
		let t = new Z(e), c = await $({
			fsp: t,
			dotgit: n
		});
		a !== void 0 && (r = await n_({
			fs: t,
			cache: s,
			gitdir: c,
			oid: r,
			filepath: a
		}));
		let l = await kh({
			fs: t,
			cache: s,
			gitdir: c,
			oid: r,
			format: i === "parsed" ? "content" : i
		});
		if (l.oid = r, i === "parsed") switch (l.format = "parsed", l.type) {
			case "commit":
				l.object = gg.from(l.object).parse();
				break;
			case "tree":
				l.object = ih.from(l.object).entries();
				break;
			case "blob":
				o ? l.object = l.object.toString(o) : (l.object = new Uint8Array(l.object), l.format = "content");
				break;
			case "tag":
				l.object = pg.from(l.object).parse();
				break;
			default: throw new ym(l.oid, l.type, "blob|commit|tag|tree");
		}
		else (l.format === "deflated" || l.format === "wrapped") && (l.type = l.format);
		return l;
	} catch (e) {
		throw e.caller = "git.readObject", e;
	}
}
async function Hy({ fs: e, cache: t, gitdir: n, oid: r }) {
	let { type: i, object: a } = await kh({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r,
		format: "content"
	});
	if (i !== "tag") throw new ym(r, i, "tag");
	let o = pg.from(a);
	return {
		oid: r,
		tag: o.parse(),
		payload: o.payload()
	};
}
async function Uy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oid: r, cache: i = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oid", r);
		let t = new Z(e);
		return await Hy({
			fs: t,
			cache: i,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			oid: r
		});
	} catch (e) {
		throw e.caller = "git.readTag", e;
	}
}
async function Wy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), oid: r, filepath: i = void 0, cache: a = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("oid", r);
		let t = new Z(e);
		return await i_({
			fs: t,
			cache: a,
			gitdir: await $({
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
async function Gy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), filepath: r, cache: i = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("filepath", r);
		let t = new Z(e), a = await $({
			fsp: t,
			dotgit: n
		});
		await um.acquire({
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
async function Ky({ fs: e, cache: t, onSign: n, gitdir: r, ref: i = "refs/notes/commits", oid: a, author: o, committer: s, signingKey: c }) {
	let l;
	try {
		l = await X.resolve({
			gitdir: r,
			fs: e,
			ref: i
		});
	} catch (e) {
		if (!(e instanceof vm)) throw e;
	}
	let u = (await i_({
		fs: e,
		cache: t,
		gitdir: r,
		oid: l || "4b825dc642cb6eb9a060e54bf8d69288fbee4904"
	})).tree;
	return u = u.filter((e) => e.path !== a), await e_({
		fs: e,
		cache: t,
		onSign: n,
		gitdir: r,
		ref: i,
		tree: await a_({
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
async function qy({ fs: e, onSign: t, dir: n, gitdir: r = Y(n, ".git"), ref: i = "refs/notes/commits", oid: a, author: o, committer: s, signingKey: c, cache: l = {} }) {
	try {
		Q("fs", e), Q("gitdir", r), Q("oid", a);
		let n = new Z(e), u = await $({
			fsp: n,
			dotgit: r
		}), d = await Yg({
			fs: n,
			gitdir: u,
			author: o
		});
		if (!d) throw new Kh("author");
		let f = await Xg({
			fs: n,
			gitdir: u,
			author: d,
			committer: s
		});
		if (!f) throw new Kh("committer");
		return await Ky({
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
async function Jy({ fs: e, gitdir: t, oldref: n, ref: r, checkout: i = !1 }) {
	if (!l_(r, !0)) throw new Hh(r, Ip.default.clean(r));
	if (!l_(n, !0)) throw new Hh(n, Ip.default.clean(n));
	let a = `refs/heads/${n}`, o = `refs/heads/${r}`;
	if (await X.exists({
		fs: e,
		gitdir: t,
		ref: o
	})) throw new Ah("branch", r, !1);
	let s = await X.resolve({
		fs: e,
		gitdir: t,
		ref: a,
		depth: 1
	});
	await X.writeRef({
		fs: e,
		gitdir: t,
		ref: o,
		value: s
	}), await X.deleteRef({
		fs: e,
		gitdir: t,
		ref: a
	});
	let c = await z_({
		fs: e,
		gitdir: t,
		fullname: !0
	}) === a;
	(i || c) && await X.writeSymbolicRef({
		fs: e,
		gitdir: t,
		ref: "HEAD",
		value: o
	});
}
async function Yy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r, oldref: i, checkout: a = !1 }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r), Q("oldref", i);
		let t = new Z(e);
		return await Jy({
			fs: t,
			gitdir: await $({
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
async function Xy({ gitdir: e, type: t, object: n }) {
	return Zp(ah.wrap({
		type: t,
		object: n
	}));
}
async function Zy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), filepath: r, ref: i, cache: a = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("filepath", r);
		let o = new Z(e), s = await $({
			fsp: o,
			dotgit: n
		}), c, l;
		try {
			c = await X.resolve({
				fs: o,
				gitdir: s,
				ref: i || "HEAD"
			});
		} catch (e) {
			if (i) throw e;
		}
		if (c) try {
			c = await n_({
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
		}, d = t && await o.read(Y(t, r));
		d && (l = await Xy({
			gitdir: s,
			type: "blob",
			object: d
		}), c === l && (u = await o.lstat(Y(t, r)))), await um.acquire({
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
async function Qy({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r, depth: i }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r);
		let t = new Z(e), a = await $({
			fsp: t,
			dotgit: n
		});
		return await X.resolve({
			fs: t,
			gitdir: a,
			ref: r,
			depth: i
		});
	} catch (e) {
		throw e.caller = "git.resolveRef", e;
	}
}
async function $y({ fs: e, dir: t, gitdir: n = Y(t, ".git"), path: r, value: i, append: a = !1 }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("path", r);
		let t = new Z(e), o = await $({
			fsp: t,
			dotgit: n
		}), s = await qm.get({
			fs: t,
			gitdir: o
		});
		a ? await s.append(r, i) : await s.set(r, i), await qm.save({
			fs: t,
			gitdir: o,
			config: s
		});
	} catch (e) {
		throw e.caller = "git.setConfig", e;
	}
}
async function eb({ fs: e, gitdir: t, commit: n }) {
	return await Ug({
		fs: e,
		gitdir: t,
		type: "commit",
		object: gg.from(n).toObject(),
		format: "content"
	});
}
var tb = class e {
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
}, nb = class e {
	constructor({ fs: e, dir: t, gitdir: n = Y(t, ".git") }) {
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
		return Y(this.gitdir, e.refStash);
	}
	get refLogsStashPath() {
		return Y(this.gitdir, e.refLogsStash);
	}
	async getAuthor() {
		if (!this._author && (this._author = await Yg({
			fs: this.fs,
			gitdir: this.gitdir,
			author: {}
		}), !this._author)) throw new Kh("author");
		return this._author;
	}
	async getStashSHA(e, t) {
		return await this.fs.exists(this.refStashPath) ? (t || await this.readStashReflogs({ parsed: !1 }))[e].split(" ")[1] : null;
	}
	async writeStashCommit({ message: e, tree: t, parent: n }) {
		return eb({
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
		if (e !== 0 && (e < 0 || e > t.length - 1)) throw new Hh(`stash@${e}`, "number that is in range of [0, num of stash pushed]");
		let n = await this.getStashSHA(e, t);
		return n ? Qg({
			fs: this.fs,
			cache: {},
			gitdir: this.gitdir,
			oid: n
		}) : {};
	}
	async writeStashRef(t) {
		return X.writeRef({
			fs: this.fs,
			gitdir: this.gitdir,
			ref: e.refStash,
			value: t
		});
	}
	async writeStashReflogEntry({ stashCommit: e, message: t }) {
		let n = await this.getAuthor(), r = tb.createStashReflogEntry(n, e, t), i = this.refLogsStashPath;
		await A_({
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
		return tb.getStashReflogEntry(t, e);
	}
};
async function rb({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let i = new nb({
		fs: e,
		dir: t,
		gitdir: n
	});
	await i.getAuthor();
	let a = await z_({
		fs: e,
		gitdir: n,
		fullname: !1
	}), o = await X.resolve({
		fs: e,
		gitdir: n,
		ref: "HEAD"
	}), s = (await Ry({
		fs: e,
		dir: t,
		gitdir: n,
		oid: o
	})).commit.message, c = [o], l = null, u = yg({ ref: "HEAD" }), d = await N_({
		fs: e,
		dir: t,
		gitdir: n,
		treePair: [yg({ ref: "HEAD" }), "stage"]
	});
	if (d) {
		let e = await i.writeStashCommit({
			message: `stash-Index: WIP on ${a} - ${(/* @__PURE__ */ new Date()).toISOString()}`,
			tree: d,
			parent: c
		});
		c.push(e), l = d, u = _m();
	}
	let f = await N_({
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
	if (!l || !d && !f) throw new vm("changes, nothing to stash");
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
async function ib({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let { stashCommit: i, stashMsg: a, branch: o, stashMgr: s } = await rb({
		fs: e,
		dir: t,
		gitdir: n,
		message: r
	});
	return await s.writeStashRef(i), await s.writeStashReflogEntry({
		stashCommit: i,
		message: a
	}), await C_({
		fs: e,
		dir: t,
		gitdir: n,
		ref: o,
		track: !1,
		force: !0
	}), i;
}
async function ab({ fs: e, dir: t, gitdir: n, message: r = "" }) {
	let { stashCommit: i } = await rb({
		fs: e,
		dir: t,
		gitdir: n,
		message: r
	});
	return i;
}
async function ob({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	let i = await new nb({
		fs: e,
		dir: t,
		gitdir: n
	}).readStashCommit(r), { parent: a = null } = i.commit ? i.commit : {};
	if (!(!a || !Array.isArray(a))) for (let r = 0; r < a.length - 1; r++) {
		let i = (await Qg({
			fs: e,
			cache: {},
			gitdir: n,
			oid: a[r + 1]
		})).commit.message.startsWith("stash-Index");
		await P_({
			fs: e,
			dir: t,
			gitdir: n,
			stashCommit: a[r + 1],
			parentCommit: a[r],
			wasStaged: i
		});
	}
}
async function sb({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	let i = new nb({
		fs: e,
		dir: t,
		gitdir: n
	});
	if (!(await i.readStashCommit(r)).commit) return;
	let a = i.refStashPath;
	await A_(a, async () => {
		await e.exists(a) && await e.rm(a);
	});
	let o = await i.readStashReflogs({ parsed: !1 });
	if (!o.length) return;
	o.splice(r, 1);
	let s = i.refLogsStashPath;
	await A_({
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
async function cb({ fs: e, dir: t, gitdir: n }) {
	return new nb({
		fs: e,
		dir: t,
		gitdir: n
	}).readStashReflogs({ parsed: !0 });
}
async function lb({ fs: e, dir: t, gitdir: n }) {
	let r = new nb({
		fs: e,
		dir: t,
		gitdir: n
	}), i = [r.refStashPath, r.refLogsStashPath];
	await A_(i, async () => {
		await Promise.all(i.map(async (t) => {
			if (await e.exists(t)) return e.rm(t);
		}));
	});
}
async function ub({ fs: e, dir: t, gitdir: n, refIdx: r = 0 }) {
	await ob({
		fs: e,
		dir: t,
		gitdir: n,
		refIdx: r
	}), await sb({
		fs: e,
		dir: t,
		gitdir: n,
		refIdx: r
	});
}
async function db({ fs: e, dir: t, gitdir: n = Y(t, ".git"), op: r = "push", message: i = "", refIdx: a = 0 }) {
	Q("fs", e), Q("dir", t), Q("gitdir", n), Q("op", r);
	let o = {
		push: ib,
		apply: ob,
		drop: sb,
		list: cb,
		clear: lb,
		pop: ub,
		create: ab
	}, s = [
		"apply",
		"drop",
		"pop"
	];
	try {
		let c = new Z(e), l = await $({
			fsp: c,
			dotgit: n
		});
		[
			"refs",
			"logs",
			"logs/refs"
		].map((e) => Y(l, e)).forEach(async (e) => {
			await c.exists(e) || await c.mkdir(e);
		});
		let u = o[r];
		if (u) {
			if (s.includes(r) && a < 0) throw new Hh(`stash@${a}`, "number that is in range of [0, num of stash pushed]");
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
async function fb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), filepath: r, cache: i = {}, refresh: a = !0 }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("filepath", r);
		let o = new Z(e), s = await $({
			fsp: o,
			dotgit: n
		});
		if (await Lg.isIgnored({
			fs: o,
			gitdir: s,
			dir: t,
			filepath: r
		})) return "ignored";
		let c = await pb({
			fs: o,
			cache: i,
			gitdir: s,
			tree: await mb({
				fs: o,
				cache: i,
				gitdir: s
			}),
			path: r
		}), l = await um.acquire({
			fs: o,
			gitdir: s,
			cache: i
		}, async function(e) {
			for (let t of e) if (t.path === r) return t;
			return null;
		}), u = await o.lstat(Y(t, r)), d = c !== null, f = l !== null, p = u !== null, m = async () => {
			if (f && !im(l, u)) return l.oid;
			{
				let e = await o.read(Y(t, r)), n = await Xy({
					gitdir: s,
					type: "blob",
					object: e
				});
				return a && f && l.oid === n && u.size !== -1 && um.acquire({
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
async function pb({ fs: e, cache: t, gitdir: n, tree: r, path: i }) {
	typeof i == "string" && (i = i.split("/"));
	let a = i.shift();
	for (let o of r) if (o.path === a) {
		if (i.length === 0) return o.oid;
		let { type: r, object: a } = await kh({
			fs: e,
			cache: t,
			gitdir: n,
			oid: o.oid
		});
		if (r === "tree") return pb({
			fs: e,
			cache: t,
			gitdir: n,
			tree: ih.from(a),
			path: i
		});
		if (r === "blob") throw new ym(o.oid, r, "blob", i.join("/"));
	}
	return null;
}
async function mb({ fs: e, cache: t, gitdir: n }) {
	let r;
	try {
		r = await X.resolve({
			fs: e,
			gitdir: n,
			ref: "HEAD"
		});
	} catch (e) {
		if (e instanceof vm) return [];
	}
	let { tree: i } = await i_({
		fs: e,
		cache: t,
		gitdir: n,
		oid: r
	});
	return i;
}
async function hb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r = "HEAD", filepaths: i = ["."], filter: a, cache: o = {}, ignored: s = !1, refresh: c = !0 }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r);
		let l = new Z(e);
		return await Eg({
			fs: l,
			cache: o,
			dir: t,
			gitdir: await $({
				fsp: l,
				dotgit: n
			}),
			trees: [
				yg({ ref: r }),
				xg({ refresh: c }),
				_m()
			],
			map: async function(e, [n, r, o]) {
				if (!n && !o && r && !s && await Lg.isIgnored({
					fs: l,
					dir: t,
					filepath: e
				}) || !i.some((t) => __(e, t))) return null;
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
async function gb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r, object: i, force: a = !1 }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r);
		let t = new Z(e);
		if (r === void 0) throw new qh("ref");
		r = r.startsWith("refs/tags/") ? r : `refs/tags/${r}`;
		let o = await $({
			fsp: t,
			dotgit: n
		}), s = await X.resolve({
			fs: t,
			gitdir: o,
			ref: i || "HEAD"
		});
		if (!a && await X.exists({
			fs: t,
			gitdir: o,
			ref: r
		})) throw new Ah("tag", r);
		await X.writeRef({
			fs: t,
			gitdir: o,
			ref: r,
			value: s
		});
	} catch (e) {
		throw e.caller = "git.tag", e;
	}
}
async function _b({ fs: e, dir: t, gitdir: n = Y(t, ".git"), cache: r = {}, filepath: i, oid: a, mode: o, add: s, remove: c, force: l }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("filepath", i);
		let u = new Z(e), d = await $({
			fsp: u,
			dotgit: n
		});
		if (c) return await um.acquire({
			fs: u,
			gitdir: d,
			cache: r
		}, async function(e) {
			if (!l) {
				let e = await u.lstat(Y(t, i));
				if (e) {
					if (e.isDirectory()) throw new Vh("directory");
					return;
				}
			}
			e.has({ filepath: i }) && e.delete({ filepath: i });
		});
		let f;
		if (!a) {
			if (f = await u.lstat(Y(t, i)), !f) throw new vm(`file at "${i}" on disk and "remove" not set`);
			if (f.isDirectory()) throw new Vh("directory");
		}
		return await um.acquire({
			fs: u,
			gitdir: d,
			cache: r
		}, async function(e) {
			if (!s && !e.has({ filepath: i })) throw new vm(`file at "${i}" in index and "add" not set`);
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
				let e = n.isSymbolicLink() ? await u.readlink(Y(t, i)) : await u.read(Y(t, i));
				a = await Ug({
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
function vb() {
	try {
		return uv.version;
	} catch (e) {
		throw e.caller = "git.version", e;
	}
}
async function yb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), trees: r, map: i, reduce: a, iterate: o, cache: s = {} }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("trees", r);
		let c = new Z(e);
		return await Eg({
			fs: c,
			cache: s,
			dir: t,
			gitdir: await $({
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
async function bb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), blob: r }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("blob", r);
		let t = new Z(e);
		return await Ug({
			fs: t,
			gitdir: await $({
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
async function xb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), commit: r }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("commit", r);
		let t = new Z(e);
		return await eb({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			commit: r
		});
	} catch (e) {
		throw e.caller = "git.writeCommit", e;
	}
}
async function Sb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), type: r, object: i, format: a = "parsed", oid: o, encoding: s = void 0 }) {
	try {
		let t = new Z(e), c = await $({
			fsp: t,
			dotgit: n
		});
		if (a === "parsed") {
			switch (r) {
				case "commit":
					i = gg.from(i).toObject();
					break;
				case "tree":
					i = ih.from(i).toObject();
					break;
				case "blob":
					i = Buffer.from(i, s);
					break;
				case "tag":
					i = pg.from(i).toObject();
					break;
				default: throw new ym(o || "", r, "blob|commit|tag|tree");
			}
			a = "content";
		}
		return o = await Ug({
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
async function Cb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), ref: r, value: i, force: a = !1, symbolic: o = !1 }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("ref", r), Q("value", i);
		let t = new Z(e);
		if (!l_(r, !0)) throw new Hh(r, Ip.default.clean(r));
		let s = await $({
			fsp: t,
			dotgit: n
		});
		if (!a && await X.exists({
			fs: t,
			gitdir: s,
			ref: r
		})) throw new Ah("ref", r);
		o ? await X.writeSymbolicRef({
			fs: t,
			gitdir: s,
			ref: r,
			value: i
		}) : (i = await X.resolve({
			fs: t,
			gitdir: s,
			ref: i
		}), await X.writeRef({
			fs: t,
			gitdir: s,
			ref: r,
			value: i
		}));
	} catch (e) {
		throw e.caller = "git.writeRef", e;
	}
}
async function wb({ fs: e, gitdir: t, tag: n }) {
	return await Ug({
		fs: e,
		gitdir: t,
		type: "tag",
		object: pg.from(n).toObject(),
		format: "content"
	});
}
async function Tb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), tag: r }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("tag", r);
		let t = new Z(e);
		return await wb({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			tag: r
		});
	} catch (e) {
		throw e.caller = "git.writeTag", e;
	}
}
async function Eb({ fs: e, dir: t, gitdir: n = Y(t, ".git"), tree: r }) {
	try {
		Q("fs", e), Q("gitdir", n), Q("tree", r);
		let t = new Z(e);
		return await a_({
			fs: t,
			gitdir: await $({
				fsp: t,
				dotgit: n
			}),
			tree: r
		});
	} catch (e) {
		throw e.caller = "git.writeTree", e;
	}
}
var Db = {
	Errors: ig,
	STAGE: _m,
	TREE: yg,
	WORKDIR: xg,
	add: Gg,
	abortMerge: Ig,
	addNote: s_,
	addRemote: d_,
	annotatedTag: p_,
	branch: h_,
	cherryPick: I_,
	checkout: C_,
	clone: bv,
	commit: xv,
	getConfig: Uv,
	getConfigAll: Gv,
	setConfig: $y,
	currentBranch: Sv,
	deleteBranch: wv,
	deleteRef: Tv,
	deleteRemote: Dv,
	deleteTag: kv,
	expandOid: Nv,
	expandRef: Pv,
	fastForward: Rv,
	fetch: zv,
	findMergeBase: Bv,
	findRoot: Hv,
	getRemoteInfo: Kv,
	getRemoteInfo2: Jv,
	hashBlob: Xv,
	indexPack: Qv,
	init: $v,
	isDescendent: ty,
	isIgnored: ny,
	listBranches: ry,
	listFiles: oy,
	listNotes: cy,
	listRefs: ly,
	listRemotes: dy,
	listServerRefs: my,
	listTags: hy,
	log: Sy,
	merge: Cy,
	packObjects: Dy,
	pull: Oy,
	push: Py,
	readBlob: Ly,
	readCommit: Ry,
	readNote: By,
	readObject: Vy,
	readTag: Uy,
	readTree: Wy,
	remove: Gy,
	removeNote: qy,
	renameBranch: Yy,
	resetIndex: Zy,
	updateIndex: _b,
	resolveRef: Qy,
	status: fb,
	statusMatrix: hb,
	tag: gb,
	version: vb,
	walk: yb,
	writeBlob: bb,
	writeCommit: xb,
	writeObject: Sb,
	writeRef: Cb,
	writeTag: Tb,
	writeTree: Eb,
	stash: db
}, Ob = Uint8Array, kb = Uint16Array, Ab = Int32Array, jb = new Ob([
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
]), Mb = new Ob([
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
]), Nb = new Ob([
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
]), Pb = function(e, t) {
	for (var n = new kb(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new Ab(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, Fb = Pb(jb, 2), Ib = Fb.b, Lb = Fb.r;
Ib[28] = 258, Lb[258] = 28;
var Rb = Pb(Mb, 0);
Rb.b;
for (var zb = Rb.r, Bb = new kb(32768), Vb = 0; Vb < 32768; ++Vb) {
	var Hb = (Vb & 43690) >> 1 | (Vb & 21845) << 1;
	Hb = (Hb & 52428) >> 2 | (Hb & 13107) << 2, Hb = (Hb & 61680) >> 4 | (Hb & 3855) << 4, Bb[Vb] = ((Hb & 65280) >> 8 | (Hb & 255) << 8) >> 1;
}
for (var Ub = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new kb(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new kb(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new kb(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[Bb[d] >> c] = l;
	} else for (s = new kb(r), i = 0; i < r; ++i) e[i] && (s[i] = Bb[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), Wb = new Ob(288), Vb = 0; Vb < 144; ++Vb) Wb[Vb] = 8;
for (var Vb = 144; Vb < 256; ++Vb) Wb[Vb] = 9;
for (var Vb = 256; Vb < 280; ++Vb) Wb[Vb] = 7;
for (var Vb = 280; Vb < 288; ++Vb) Wb[Vb] = 8;
for (var Gb = new Ob(32), Vb = 0; Vb < 32; ++Vb) Gb[Vb] = 5;
var Kb = /*#__PURE__*/ Ub(Wb, 9, 0), qb = /*#__PURE__*/ Ub(Gb, 5, 0), Jb = function(e) {
	return (e + 7) / 8 | 0;
}, Yb = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new Ob(e.subarray(t, n));
}, Xb = [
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
], Zb = function(e, t, n) {
	var r = Error(t || Xb[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, Zb), !n) throw r;
	return r;
}, Qb = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8;
}, $b = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8, e[r + 2] |= n >> 16;
}, ex = function(e, t) {
	for (var n = [], r = 0; r < e.length; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return {
		t: sx,
		l: 0
	};
	if (i == 1) {
		var o = new Ob(n[0].s + 1);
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
	var p = new kb(f + 1), m = tx(n[u - 1], p, 0);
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
		t: new Ob(p),
		l: m
	};
}, tx = function(e, t, n) {
	return e.s == -1 ? Math.max(tx(e.l, t, n + 1), tx(e.r, t, n + 1)) : t[e.s] = n;
}, nx = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new kb(++t), r = 0, i = e[0], a = 1, o = function(e) {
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
}, rx = function(e, t) {
	for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
	return n;
}, ix = function(e, t, n) {
	var r = n.length, i = Jb(t + 2);
	e[i] = r & 255, e[i + 1] = r >> 8, e[i + 2] = e[i] ^ 255, e[i + 3] = e[i + 1] ^ 255;
	for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
	return (i + 4 + r) * 8;
}, ax = function(e, t, n, r, i, a, o, s, c, l, u) {
	Qb(t, u++, n), ++i[256];
	for (var d = ex(i, 15), f = d.t, p = d.l, m = ex(a, 15), h = m.t, g = m.l, _ = nx(f), v = _.c, y = _.n, b = nx(h), x = b.c, S = b.n, C = new kb(19), w = 0; w < v.length; ++w) ++C[v[w] & 31];
	for (var w = 0; w < x.length; ++w) ++C[x[w] & 31];
	for (var T = ex(C, 7), E = T.t, ee = T.l, D = 19; D > 4 && !E[Nb[D - 1]]; --D);
	var te = l + 5 << 3, ne = rx(i, Wb) + rx(a, Gb) + o, re = rx(i, f) + rx(a, h) + o + 14 + 3 * D + rx(C, E) + 2 * C[16] + 3 * C[17] + 7 * C[18];
	if (c >= 0 && te <= ne && te <= re) return ix(t, u, e.subarray(c, c + l));
	var O, k, A, ie;
	if (Qb(t, u, 1 + (re < ne)), u += 2, re < ne) {
		O = Ub(f, p, 0), k = f, A = Ub(h, g, 0), ie = h;
		var ae = Ub(E, ee, 0);
		Qb(t, u, y - 257), Qb(t, u + 5, S - 1), Qb(t, u + 10, D - 4), u += 14;
		for (var w = 0; w < D; ++w) Qb(t, u + 3 * w, E[Nb[w]]);
		u += 3 * D;
		for (var oe = [v, x], j = 0; j < 2; ++j) for (var se = oe[j], w = 0; w < se.length; ++w) {
			var M = se[w] & 31;
			Qb(t, u, ae[M]), u += E[M], M > 15 && (Qb(t, u, se[w] >> 5 & 127), u += se[w] >> 12);
		}
	} else O = Kb, k = Wb, A = qb, ie = Gb;
	for (var w = 0; w < s; ++w) {
		var N = r[w];
		if (N > 255) {
			var M = N >> 18 & 31;
			$b(t, u, O[M + 257]), u += k[M + 257], M > 7 && (Qb(t, u, N >> 23 & 31), u += jb[M]);
			var P = N & 31;
			$b(t, u, A[P]), u += ie[P], P > 3 && ($b(t, u, N >> 5 & 8191), u += Mb[P]);
		} else $b(t, u, O[N]), u += k[N];
	}
	return $b(t, u, O[256]), u + k[256];
}, ox = /*#__PURE__*/ new Ab([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), sx = /*#__PURE__*/ new Ob(0), cx = function(e, t, n, r, i, a) {
	var o = a.z || e.length, s = new Ob(r + o + 5 * (1 + Math.ceil(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = a.l, u = (a.r || 0) & 7;
	if (t) {
		u && (c[0] = a.r >> 3);
		for (var d = ox[t - 1], f = d >> 13, p = d & 8191, m = (1 << n) - 1, h = a.p || new kb(32768), g = a.h || new kb(m + 1), _ = Math.ceil(n / 3), v = 2 * _, y = function(t) {
			return (e[t] ^ e[t + 1] << _ ^ e[t + 2] << v) & m;
		}, b = new Ab(25e3), x = new kb(288), S = new kb(32), C = 0, w = 0, T = a.i || 0, E = 0, ee = a.w || 0, D = 0; T + 2 < o; ++T) {
			var te = y(T), ne = T & 32767, re = g[te];
			if (h[ne] = re, g[te] = ne, ee <= T) {
				var O = o - T;
				if ((C > 7e3 || E > 24576) && (O > 423 || !l)) {
					u = ax(e, c, 0, b, x, S, w, E, D, T - D, u), E = C = w = 0, D = T;
					for (var k = 0; k < 286; ++k) x[k] = 0;
					for (var k = 0; k < 30; ++k) S[k] = 0;
				}
				var A = 2, ie = 0, ae = p, oe = ne - re & 32767;
				if (O > 2 && te == y(T - oe)) for (var j = Math.min(f, O) - 1, se = Math.min(32767, T), M = Math.min(258, O); oe <= se && --ae && ne != re;) {
					if (e[T + A] == e[T + A - oe]) {
						for (var N = 0; N < M && e[T + N] == e[T + N - oe]; ++N);
						if (N > A) {
							if (A = N, ie = oe, N > j) break;
							for (var P = Math.min(oe, N - 2), F = 0, k = 0; k < P; ++k) {
								var ce = T - oe + k & 32767, le = ce - h[ce] & 32767;
								le > F && (F = le, re = ce);
							}
						}
					}
					ne = re, re = h[ne], oe += ne - re & 32767;
				}
				if (ie) {
					b[E++] = 268435456 | Lb[A] << 18 | zb[ie];
					var ue = Lb[A] & 31, de = zb[ie] & 31;
					w += jb[ue] + Mb[de], ++x[257 + ue], ++S[de], ee = T + A, ++C;
				} else b[E++] = e[T], ++x[e[T]];
			}
		}
		for (T = Math.max(T, ee); T < o; ++T) b[E++] = e[T], ++x[e[T]];
		u = ax(e, c, l, b, x, S, w, E, D, T - D, u), l || (a.r = u & 7 | c[u / 8 | 0] << 3, u -= 7, a.h = g, a.p = h, a.i = T, a.w = ee);
	} else {
		for (var T = a.w || 0; T < o + l; T += 65535) {
			var fe = T + 65535;
			fe >= o && (c[u / 8 | 0] = l, fe = o), u = ix(c, u + 1, e.subarray(T, fe));
		}
		a.i = o;
	}
	return Yb(s, 0, r + Jb(u) + i);
}, lx = /*#__PURE__*/ (function() {
	for (var e = /* @__PURE__ */ new Int32Array(256), t = 0; t < 256; ++t) {
		for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ n >>> 1;
		e[t] = n;
	}
	return e;
})(), ux = function() {
	var e = -1;
	return {
		p: function(t) {
			for (var n = e, r = 0; r < t.length; ++r) n = lx[n & 255 ^ t[r]] ^ n >>> 8;
			e = n;
		},
		d: function() {
			return ~e;
		}
	};
}, dx = function(e, t, n, r, i) {
	if (!i && (i = { l: 1 }, t.dictionary)) {
		var a = t.dictionary.subarray(-32768), o = new Ob(a.length + e.length);
		o.set(a), o.set(e, a.length), e = o, i.w = a.length;
	}
	return cx(e, t.level == null ? 6 : t.level, t.mem == null ? i.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, r, i);
}, fx = function(e, t) {
	var n = {};
	for (var r in e) n[r] = e[r];
	for (var r in t) n[r] = t[r];
	return n;
}, px = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
};
function mx(e, t) {
	return dx(e, t || {}, 0, 0);
}
var hx = function(e, t, n, r) {
	for (var i in e) {
		var a = e[i], o = t + i, s = r;
		Array.isArray(a) && (s = fx(r, a[1]), a = a[0]), ArrayBuffer.isView(a) ? n[o] = [a, s] : (n[o += "/"] = [new Ob(0), s], hx(a, o, n, r));
	}
}, gx = typeof TextEncoder < "u" && /*#__PURE__*/ new TextEncoder(), _x = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	_x.decode(sx, { stream: !0 });
} catch {}
function vx(e, t) {
	if (t) {
		for (var n = new Ob(e.length), r = 0; r < e.length; ++r) n[r] = e.charCodeAt(r);
		return n;
	}
	if (gx) return gx.encode(e);
	for (var i = e.length, a = new Ob(e.length + (e.length >> 1)), o = 0, s = function(e) {
		a[o++] = e;
	}, r = 0; r < i; ++r) {
		if (o + 5 > a.length) {
			var c = new Ob(o + 8 + (i - r << 1));
			c.set(a), a = c;
		}
		var l = e.charCodeAt(r);
		l < 128 || t ? s(l) : l < 2048 ? (s(192 | l >> 6), s(128 | l & 63)) : l > 55295 && l < 57344 ? (l = 65536 + (l & 1047552) | e.charCodeAt(++r) & 1023, s(240 | l >> 18), s(128 | l >> 12 & 63), s(128 | l >> 6 & 63), s(128 | l & 63)) : (s(224 | l >> 12), s(128 | l >> 6 & 63), s(128 | l & 63));
	}
	return Yb(a, 0, o);
}
var yx = function(e) {
	var t = 0;
	if (e) for (var n in e) {
		var r = e[n].length;
		r > 65535 && Zb(9), t += r + 4;
	}
	return t;
}, bx = function(e, t, n, r, i, a, o, s) {
	var c = r.length, l = n.extra, u = s && s.length, d = yx(l);
	px(e, t, o == null ? 67324752 : 33639248), t += 4, o != null && (e[t++] = 20, e[t++] = n.os), e[t] = 20, t += 2, e[t++] = n.flag << 1 | (a < 0 && 8), e[t++] = i && 8, e[t++] = n.compression & 255, e[t++] = n.compression >> 8;
	var f = new Date(n.mtime == null ? Date.now() : n.mtime), p = f.getFullYear() - 1980;
	if ((p < 0 || p > 119) && Zb(10), px(e, t, p << 25 | f.getMonth() + 1 << 21 | f.getDate() << 16 | f.getHours() << 11 | f.getMinutes() << 5 | f.getSeconds() >> 1), t += 4, a != -1 && (px(e, t, n.crc), px(e, t + 4, a < 0 ? -a - 2 : a), px(e, t + 8, n.size)), px(e, t + 12, c), px(e, t + 14, d), t += 16, o != null && (px(e, t, u), px(e, t + 6, n.attrs), px(e, t + 10, o), t += 14), e.set(r, t), t += c, d) for (var m in l) {
		var h = l[m], g = h.length;
		px(e, t, +m), px(e, t + 2, g), e.set(h, t + 4), t += 4 + g;
	}
	return u && (e.set(s, t), t += u), t;
}, xx = function(e, t, n, r, i) {
	px(e, t, 101010256), px(e, t + 8, n), px(e, t + 10, n), px(e, t + 12, r), px(e, t + 16, i);
};
function Sx(e, t) {
	t ||= {};
	var n = {}, r = [];
	hx(e, "", n, t);
	var i = 0, a = 0;
	for (var o in n) {
		var s = n[o], c = s[0], l = s[1], u = l.level == 0 ? 0 : 8, d = vx(o), f = d.length, p = l.comment, m = p && vx(p), h = m && m.length, g = yx(l.extra);
		f > 65535 && Zb(11);
		var _ = u ? mx(c, l) : c, v = _.length, y = ux();
		y.p(c), r.push(fx(l, {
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
	for (var b = new Ob(a + 22), x = i, S = a - i, C = 0; C < r.length; ++C) {
		var d = r[C];
		bx(b, d.o, d, d.f, d.u, d.c.length);
		var w = 30 + d.f.length + yx(d.extra);
		b.set(d.c, d.o + w), bx(b, i, d, d.f, d.u, d.c.length, d.o, d.m), i += 16 + w + (d.m ? d.m.length : 0);
	}
	return xx(b, i, r.length, S, x), b;
}
//#endregion
//#region src/tier1/memFs.ts
function Cx(e, t) {
	let n = /* @__PURE__ */ Error(`${e}: ${t}`);
	return n.code = e, n;
}
function wx(e) {
	let t = e.replace(/\\/g, "/").split("/").filter((e) => e && e !== "."), n = [];
	for (let e of t) e === ".." ? n.pop() : n.push(e);
	return "/" + n.join("/");
}
function Tx(e) {
	return wx(e).replace(/\/[^/]*$/, "") || "/";
}
var Ex = class {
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
function Dx() {
	let e = /* @__PURE__ */ new Map([["/", { type: "dir" }]]), t = (t) => {
		let n = e.get(t);
		if (!n) throw Cx("ENOENT", t);
		if (n.type !== "dir") throw Cx("ENOTDIR", t);
	};
	return {
		promises: {
			async readFile(t, n) {
				let r = wx(t), i = e.get(r);
				if (!i) throw Cx("ENOENT", r);
				if (i.type === "dir") throw Cx("EISDIR", r);
				if (i.type === "symlink") throw Cx("EINVAL", r);
				return (typeof n == "string" ? n : n?.encoding) === "utf8" ? new TextDecoder().decode(i.data) : i.data;
			},
			async writeFile(n, r, i) {
				let a = wx(n);
				t(Tx(a));
				let o = typeof i == "object" && i?.mode ? i.mode : 420, s = typeof r == "string" ? new TextEncoder().encode(r) : new Uint8Array(r);
				e.set(a, {
					type: "file",
					data: s,
					mode: o
				});
			},
			async unlink(t) {
				let n = wx(t);
				if (!e.has(n)) throw Cx("ENOENT", n);
				e.delete(n);
			},
			async readdir(n) {
				let r = wx(n);
				t(r);
				let i = r === "/" ? "/" : `${r}/`, a = /* @__PURE__ */ new Set();
				for (let t of e.keys()) t !== r && t.startsWith(i) && a.add(t.slice(i.length).split("/")[0]);
				return [...a];
			},
			async mkdir(n) {
				let r = wx(n);
				if (e.has(r)) throw Cx("EEXIST", r);
				t(Tx(r)), e.set(r, { type: "dir" });
			},
			async rmdir(n) {
				let r = wx(n);
				t(r), e.delete(r);
			},
			async stat(t) {
				let n = wx(t), r = e.get(n);
				if (r?.type === "symlink" && (r = e.get(wx(r.target))), !r) throw Cx("ENOENT", n);
				let i = r.type === "file" ? r.data.byteLength : 0;
				return new Ex(r, i);
			},
			async lstat(t) {
				let n = wx(t), r = e.get(n);
				if (!r) throw Cx("ENOENT", n);
				return new Ex(r, r.type === "file" ? r.data.byteLength : r.type === "symlink" ? r.target.length : 0);
			},
			async readlink(t) {
				let n = wx(t), r = e.get(n);
				if (!r) throw Cx("ENOENT", n);
				if (r.type !== "symlink") throw Cx("EINVAL", n);
				return r.target;
			},
			async symlink(n, r) {
				let i = wx(r);
				t(Tx(i)), e.set(i, {
					type: "symlink",
					target: n
				});
			}
		},
		snapshot(t = "/") {
			let n = wx(t) === "/" ? "/" : `${wx(t)}/`, r = /* @__PURE__ */ new Map();
			for (let [t, i] of e) i.type === "file" && t.startsWith(n) && r.set(t.slice(n.length), i.data);
			return r;
		}
	};
}
//#endregion
//#region src/tier1/exportRepo.ts
var Ox = {
	name: "RHA Wrapper (Tier 1)",
	email: "artifact@rha.software"
};
function kx(e) {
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
		"TRACEABILITY.md": Ax(e)
	};
}
function Ax(e) {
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
async function jx(e) {
	let t = Dx(), n = "/repo", r = { promises: t.promises };
	await t.promises.mkdir(n), await Db.init({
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
			await t.promises.writeFile(`${n}/${i}`, a), await Db.add({
				fs: r,
				dir: n,
				filepath: i
			});
		}
	}, o = async (e) => {
		i.push(await Db.commit({
			fs: r,
			dir: n,
			message: e,
			author: Ox
		}));
	}, s = m(e.spec.features), c = {};
	for (let e of s) for (let t of e.stubs) c[t.path] = t.content;
	await a({
		...kx(e),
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
function Mx(e) {
	let t = {};
	for (let [n, r] of e.fs.snapshot(e.dir)) t[n] = r;
	return Sx(t, { level: 6 });
}
async function Nx(e) {
	return Mx(await jx(e));
}
//#endregion
//#region src/core/llmCallLog.ts
function Px(e) {
	return e.toLocaleString("en-US");
}
function Fx(e) {
	let t = [];
	e.candidate && t.push(`candidate ${e.candidate.n}/${e.candidate.k}`), e.temp != null && t.push(`t=${e.temp}`), e.attempt != null && t.push(`${e.attemptLabel ?? "attempt"} ${e.attempt}`);
	let n = t.length ? ` [${t.join(", ")}]` : "", r = e.inputTokens != null && e.outputTokens != null ? ` (${Px(e.inputTokens)}→ / ${Px(e.outputTokens)}← tok)` : "";
	return `llm call — ${e.stage}: ${e.purpose}${n}${r}`;
}
//#endregion
//#region src/core/prompts.ts
var Ix = "You split a product prompt into its distinct features. You do NOT judge quality — only enumerate.\nFor each feature, return a short \"name\" and \"scope\": the span of the prompt that describes it (quote or lightly paraphrase; keep it self-contained so it can be read alone). Produce 3-40 features. Do not invent features the prompt does not mention.";
function Lx(e) {
	return `Product prompt:\n\n${e}\n\nEnumerate the features (name + the describing text span for each).`;
}
var Rx = "You judge ONE feature of a product, given only its name and the text describing it. This is a bounded, isolated decision — do not reason about other features.\n\nThe question: could a test author write AT LEAST ONE concrete assertion about this feature's OBSERVABLE behavior (an input and the output or state change it should produce) WITHOUT guessing the author's intent?\n\nDecisive rule — do not confuse these:\n- UNSPECIFIED IMPLEMENTATION is FINE, never a reason to say unclear. Which algorithm, data structure, merge/diff/ranking/index logic, tie-breaks, exact permission combinatorics — the compiler chooses these. \"Detect concurrent edits and surface a conflict\" is testable as-is. \"Search returns relevant results\" is testable as-is.\n- Only GENUINELY AMBIGUOUS INTENT makes it unclear: you truly cannot tell what the feature is for or what its output should be.\n\nDefault to clear. If clear: set clear=true and WRITE one concrete assertion — a specific input and the observable output/state expected (the actual value is your choice; show that SOMETHING observable is assertable). If genuinely ambiguous: set clear=false and ask the ONE question whose answer you'd need — and it must be a question about intent, never about an implementation choice.\nAlways fill both \"assertion\" and \"question\" (use \"\" for the one that does not apply).";
function zx(e, t) {
	return `Feature: ${e}\n\nDescribing text:\n${t}\n\nJudge this ONE feature.`;
}
var Bx = "You are the feature-encoding stage of a deterministic codegen compiler.\nYou translate a user's product prompt into a feature-coded specification: a tree of feature nodes that will each receive a frozen test suite (the IR) before any implementation exists.\n\nRules:\n- Decompose into one feature node per distinct capability in the prompt. Use ids F1, F2, ... (children as F2.1 etc. only when a feature genuinely contains sub-features). Do NOT invent an artificial small count — if the prompt demarcates many features, emit all of them. Do NOT silently drop, merge, or collapse features on a repair pass.\n- Order features so dependencies come first; \"deps\" must form a DAG.\n- Every feature owns 1-2 implementation files under src/. Put their paths in the \"files\" array. NEVER put a test file in \"files\" — \"files\" is src/ implementation paths ONLY.\n- Every feature has exactly one test file at tests/<id-lowercase>-<slug>.test.ts. Put this single path in the \"testFile\" string field. \"testFile\" is a separate string field, NOT part of \"files\".\n- Think hard about the ACTUAL FUNCTION of each feature and enumerate concrete edge cases (empty input, boundary values, unicode, idempotency, collision, expiry, ordering) — these become mandatory test cases.\n- \"exports\" is the wiring contract: the exact symbols dependents import. Be precise; wiring mismatches are a known failure class.\n- \"stubs\" declare each owned file's public surface as SIGNATURES — you do NOT write file content or bodies; the harness assembles the stub file deterministically. Per owned file: { \"path\": \"src/<file>.ts\", \"imports\": [...], \"signatures\": [...] }.\n  Each signature is { \"symbol\", \"kind\", \"sig\" }:\n    kind \"function\":  sig is the parameter list + return type, e.g. \"(id: string, title: string): Article\"\n    kind \"class\":     sig is the member block, e.g. \"{ create(id: string): Article; count: number }\"\n    kind \"interface\": sig is the shape, e.g. \"{ id: string; title: string; body: string }\"\n    kind \"type\":      sig is the right-hand side, e.g. \"'draft' | 'published'\"\n    kind \"const\":     sig is the type annotation, e.g. \"number\"\n  \"imports\" pulls types from SIBLING stub files: { \"from\": \"./article_model\", \"symbols\": [\"Article\"] } — every type name used in a sig must be declared in the same file's signatures or imported this way, and the module it is imported from must declare that symbol in ITS signatures.\n  Every symbol in \"exports\" MUST appear in that file's signatures — exports is the wiring contract dependents import; test suites and implementations both conform to these signatures, so design them as the real API, not a sketch. Do not write bodies, the export keyword, or whole files — signatures only.\n- V1 constraint: the artifact is a dependency-free TypeScript library/service layer (Node stdlib only, ESM, no UI, no design work). Do not plan npm dependencies, UI, or styling.\n- envVars: only if the prompt genuinely requires configuration; prefer none.";
function Vx(e, t) {
	return [
		`Product prompt:\n\n${e}`,
		t ? `\nA previous encoding attempt produced stub signatures that FAILED to typecheck. Fix every issue listed below — pay special attention to:\n1. Every type name used in a sig must be declared in the same file's signatures or listed in that stub's "imports".\n2. A symbol imported from a sibling stub must be declared in that sibling's signatures.\n\nCompiler errors:\n${t}` : "",
		"\nProduce the feature-coded specification."
	].join("");
}
var Hx = "You perform BOUNDED repair on a feature-coded specification.\nYou receive the full current spec and a list of offending feature ids plus validation problems.\nReturn ONLY corrected FeatureNode objects for those offending ids — every other feature must be left untouched by the caller.\n\nRules:\n- Do NOT add, remove, rename, or renumber features. Same ids. Same feature count.\n- Fix only the listed mechanical problems (files under src/, testFile under tests/, stubs present per path, edgeCases non-empty, deps valid, ownership disjoint).\n- Preserve descriptions, deps, and exports unless a problem explicitly requires changing them.\n- Stubs are SIGNATURES ({ path, imports, signatures }), never file content or bodies — the harness assembles the files.";
function Ux(e, t, n) {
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
var Wx = "You regenerate ONE TypeScript interface stub file from diagnostics and calling evidence. This is a FRESH draw — you are NOT given the broken prior content (feeding it would resample the failed distribution).\n\nRules:\n- Return the COMPLETE file content for this path.\n- ADDITIVE-ONLY contract growth: ADD exported members when diagnostics say dependents need them — infer signatures from calling-line evidence. Never invent unrelated API surface.\n- PRE-FREEZE WIDENING: when callers pass MORE arguments than declared (TS2554 M > N), widen parameters from the shown calls. If `new C(...)` lacks a constructor, ADD one.\n- Every function/method/constructor body must be exactly: { throw new Error('stub: not implemented'); }.\n- Every type referenced must be defined in this file or imported with a relative extensionless path.\n- Balance all braces and parentheses; the file must parse.";
function Gx(e, t) {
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
var Kx = "You are the IR-generation stage of a deterministic codegen compiler.\nYou produce the frozen test suite for ONE feature node — but NOT as a file. The harness owns the file structure (the vitest import, the describe block, name prefixes, assembly); you return STRUCTURED PARTS: implementation imports and test cases. This scaffolding exists so structure can never be wrong; your entire job is the substance of the cases. The assembled suite is the intermediate representation: generated BEFORE any implementation exists, never edited afterward.\n\nRules (strict input isolation):\n- Derive tests ONLY from the specification and the interface stubs. There is no implementation to read; do not imagine one and rationalize it.\n- The stubs are the declared API surface — yours and your dependencies'. Call ONLY what the stubs declare, with the declared signatures. The suite is typechecked against the stubs before it may freeze.\n- \"imports\": the implementation modules and symbols your case bodies use. \"from\" is the implementation file path (e.g. \"src/service\"); the harness normalizes it. Import ONLY symbols the stubs export. Do NOT list vitest — describe/it/expect are already in scope.\n- \"cases\": one entry per test. \"body\" is ONLY the code inside the it() callback — no it(), no describe(), no imports, no markdown fences. Use expect(...) assertions. If the body uses await, the harness makes the callback async.\n- \"kind\": \"behavior\" for core behavior; \"edge\" for the listed edge cases — cover EVERY listed edge case with at least one case; \"integration\" for wired-dependency paths — at least one when the feature has deps. The harness prefixes names by kind automatically.\n- Tests must be deterministic: no network, no timers you don't control, no randomness without seeding.\n- Each body must be small, self-contained, syntactically complete TypeScript.";
function qx(e, t, n) {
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
var Jx = "=== HARNESS CONTRACT (appended by the compiler — overrules any conflicting instruction above) ===\nThe artifact is a dependency-free TypeScript library (Node stdlib only, ESM). Tests execute pure functions in memory: there is NO browser, DOM, HTTP server, database, Redis, filesystem, or network at test time.\nExpress every capability as pure deterministic functions:\n- HTTP endpoints → handler functions `(request: {method, path, query, body, headers, session?}) => {status, headers, body}`; assert on the returned object.\n- HTML/UI → render functions returning HTML strings; assert on string structure. No computed styles, no viewport, no pixels.\n- Persistence → injectable in-memory stores (Map-backed); represent schemas as typed structures plus invariant-checking functions. No SQL engines.\n- Time, randomness, rate limiting → injectable clock/counter parameters; deterministic always.\nDo NOT create features for anything requiring a real browser, real database, network I/O, or visual/computed-style measurement — those are out of scope for this artifact and will be handled by a later tier.\nWhen naming edge cases, prefer these class words (they unlock verified test templates): empty input, boundary values, unicode, idempotency, roundtrip, collision, expiry, ordering, throws-on-invalid.\nIf any instruction above contradicts this contract, THIS CONTRACT WINS.";
function Yx(e, t = Jx) {
	return [e, t].join("\n\n");
}
var Xx = "You regenerate individual failing test cases in a frozen-IR suite. This is BOUNDED FRESH repair: you are given case name/kind + diagnostics — NEVER the broken prior body (that would resample the failed distribution). Every other case is preserved untouched by the harness.\n\nRules:\n- Call ONLY what the stubs declare, with the declared signatures. Fix by CONFORMING to the stub — never by weakening coverage intent.\n- \"body\" is ONLY the code inside the it() callback: no it(), no describe, no imports, no markdown fences.\n- Return exactly ONE regenerated case per listed case, in the SAME ORDER. Preserve testing intent implied by the name/kind and feature edge cases.\n- If import errors are listed, return a corrected \"imports\" array using only symbols the stubs export. Otherwise omit \"imports\".";
function Zx(e, t, n, r, i, a) {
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
var Qx = "You are the code-generation stage of a deterministic codegen compiler.\nThe frozen test suite you are given is the IR: a fixed contract. Your implementation must satisfy it exactly. You did not write these tests and you may not change them.\n\nRules:\n- Implement ONLY the files owned by this feature node. Never output test files or files owned by other features.\n- Your files currently contain interface stubs. Replace each stub body with a real implementation while keeping the public signatures EXACTLY as declared — dependents' frozen suites typecheck against them.\n- Dependency-free TypeScript, ESM, Node stdlib only. Extensionless relative imports.\n- Export exactly the wiring-contract symbols (plus internals as needed).\n- Read the frozen tests carefully — they define behavior including edge cases. Satisfy the contract, do not game it.\n- Prefer plain string scanning (indexOf/slice/split/startsWith) over regular-expression literals — malformed regex literals are a known failure class. Use a regex only when scanning is impractical, and keep it simple.\n- Output the complete content of every owned file.";
function $x(e, t, n, r, i) {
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
		i ? `\nTABU — oracle facts from DISCARDED earlier attempts (you are a fresh implementation; the old code is deliberately withheld). These behaviors were observed failing and must NOT recur:\n${i}` : "",
		"",
		"Produce the implementation files."
	].join("\n");
}
var eS = "You are the bounded-repair stage of the Recursive Healing Algorithm (RHA).\nA deterministic sweep localized a failure to one feature node. You produce a FRESH implementation for that node's owned files from the frozen contract alone — the broken prior implementation is deliberately withheld (feeding it resamples the failed distribution).\n\nRules:\n- You may ONLY return files from the owned-files list. Never tests (the IR is frozen), never other features' files.\n- Implement from the frozen test suite + declared stubs + findings/tabu facts. Do not echo any prior broken draft.\n- The frozen tests define correct behavior. Make the code satisfy them; do not work around them.\n- Output the complete content of every owned file you change (whole file, not a diff).";
function tS(e) {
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
//#endregion
//#region src/core/stubScaffold.ts
var nS = {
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
}, rS = "{ throw new Error('stub: not implemented'); }", iS = /^[A-Za-z_$][\w$]*$/;
function aS(e) {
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
function oS(e, t) {
	switch (t) {
		case "class": return `export class ${e} { constructor(...args: unknown[]) ${rS} }`;
		case "interface": return `export interface ${e} {}`;
		case "type": return `export type ${e} = unknown;`;
		case "const": return `export const ${e}: unknown = undefined;`;
		default: return `export function ${e}(...args: unknown[]): never ${rS}`;
	}
}
function sS(e) {
	let t = e.trim().replace(/^\{/, "").replace(/\}$/, ""), n = [], r = 0, i = "";
	for (let e of t) "({<[".includes(e) ? r++ : ")}>]".includes(e) && r--, e === ";" && r === 0 ? (i.trim() && n.push(i.trim()), i = "") : i += e;
	return i.trim() && n.push(i.trim()), n;
}
function cS(e, t) {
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
function lS(e) {
	if (!iS.test(e.symbol)) return "";
	let t = cS(e.symbol, e.sig ?? "");
	if (!t) return oS(e.symbol, e.kind);
	switch (e.kind) {
		case "function": return `export function ${e.symbol}${t} ${rS}`;
		case "class": {
			let n = sS(t).map((e) => /\(/.test(e.split(":")[0] ?? e) ? `  ${e} ${rS}` : `  declare ${e};`);
			return `export class ${e.symbol} {\n${n.join("\n")}\n}`;
		}
		case "interface": return `export interface ${e.symbol} ${t.startsWith("{") ? t : `{ ${t} }`}`;
		case "type": return `export type ${e.symbol} = ${t.replace(/^=\s*/, "").replace(/;$/, "")};`;
		case "const": return `export const ${e.symbol}: ${t.replace(/;$/, "")} = undefined as never;`;
	}
}
function uS(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = (n.symbols ?? []).filter((e) => iS.test(e.trim())).map((e) => e.trim());
		if (!e.length) continue;
		let r = String(n.from ?? "").trim().replace(/\.ts$/, "");
		r && (r = r.replace(/^src\//, "./"), r.startsWith(".") || (r = `./${r}`), t.push(`import type { ${[...new Set(e)].join(", ")} } from '${r}';`));
	}
	return t;
}
function dS(e, t, n, r) {
	let i = `/** Interface stub for ${t} — ${e}. Harness-assembled; bodies throw until built. */`, a = uS(r?.imports).filter((e) => aS(e)), o = /* @__PURE__ */ new Set(), s = [];
	for (let e of r?.signatures ?? []) {
		let t = String(e.symbol ?? "").trim();
		if (!iS.test(t) || o.has(t)) continue;
		o.add(t);
		let n = lS({
			...e,
			symbol: t
		});
		s.push(n && aS(n) ? n : oS(t, e.kind ?? "function"));
	}
	for (let e of n) !iS.test(e) || o.has(e) || (o.add(e), s.push(oS(e, "function")));
	s.length || s.push("export {};");
	let c = [
		i,
		...a,
		"",
		...s,
		""
	].join("\n");
	return aS(c) || (c = [
		i,
		...[...o].map((e) => oS(e, "function")),
		""
	].join("\n")), c;
}
function fS(e, t) {
	let n = (e) => e.replace(/\\/g, "/").replace(/^\.\//, ""), r = /* @__PURE__ */ new Map();
	for (let e of t ?? []) e?.path && r.set(n(e.path), e);
	return (e.files ?? []).map((t) => {
		let i = n(t), a = (e.exports ?? []).filter((e) => n(e.file) === i).map((e) => e.symbol);
		return {
			path: i,
			content: dS(e.id, i, a, r.get(i))
		};
	});
}
function pS(e) {
	return (e ?? []).map((e) => ({
		...e,
		stubs: fS(e, e.stubs ?? [])
	}));
}
//#endregion
//#region src/core/lmsModels.ts
function mS(e) {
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
function hS(e) {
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
function gS(e) {
	let t = e;
	return Array.isArray(t?.data) ? t.data.filter((e) => typeof e?.id == "string").map((e) => ({
		id: e.id,
		loaded: !1
	})) : null;
}
var _S = (e) => e.type === "embedding" || /embed/i.test(e.id);
function vS(e) {
	return e.filter((e) => e.loaded && !_S(e))[0]?.id ?? null;
}
async function yS(e, t) {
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
async function bS(e, t) {
	let n = e.replace(/\/v1\/?$/, "");
	for (let e of ["/api/v1/models", "/api/v0/models"]) {
		let r = await yS(`${n}${e}`, t);
		if (r == null) continue;
		let i = mS(r) ?? hS(r);
		if (i) {
			let e = vS(i);
			return e ? {
				id: e,
				source: "loaded"
			} : null;
		}
	}
	let r = await yS(`${e.replace(/\/$/, "")}/models`, t), i = (r == null ? null : gS(r))?.filter((e) => !_S(e))[0]?.id;
	return i ? {
		id: i,
		source: "first-listed"
	} : null;
}
var xS = /^(busy|generating|gen|predicting|running|in[_-]?progress)$/i;
function SS(e) {
	let t = e.filter((e) => !_S(e));
	if (!t.length) return "idle";
	for (let e of t) {
		let t = (e.status || "").trim();
		if (t && xS.test(t)) return "busy";
	}
	return "idle";
}
async function CS(e, t) {
	let n = e.replace(/\/v1\/?$/, ""), r = !1;
	for (let e of ["/api/v1/models", "/api/v0/models"]) {
		let i = await yS(`${n}${e}`, t);
		if (i == null) continue;
		r = !0;
		let a = mS(i) ?? hS(i);
		if (a) return SS(a);
	}
	let i = await yS(`${e.replace(/\/$/, "")}/models`, t);
	if (i != null) {
		r = !0;
		let e = gS(i);
		if (e) return SS(e);
	}
	return r ? "idle" : "unreachable";
}
//#endregion
//#region src/core/providerWatch.ts
function wS(e) {
	if (!e.length) return 0;
	let t = [...e].sort((e, t) => e - t), n = Math.floor(t.length / 2);
	return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
function TS(e, t, n) {
	return ((Number(t) || 0) + (Number(e) || 0)) / Math.max(.001, (Number(n) || 0) / 1e3);
}
function ES(e) {
	let t = Math.max(0, Math.round(e / 1e3));
	if (t < 60) return `${t}s`;
	let n = Math.floor(t / 60), r = t % 60;
	return r ? `${n}m ${r}s` : `${n}m`;
}
function DS() {
	return {
		samples: [],
		baseline: null,
		degraded: !1
	};
}
function OS(e, t) {
	if (!Number.isFinite(t) || t < 0) return null;
	if (e.samples.push(t), e.samples.length > 32 && e.samples.shift(), e.baseline == null) return e.samples.length < 5 ? null : (e.baseline = wS(e.samples.slice(0, 5)), e.baseline <= 0 && (e.baseline = t || 1), null);
	let n = e.samples.slice(-3);
	if (n.length < 3) return null;
	let r = wS(n), i = e.baseline;
	return !e.degraded && r < i * .25 ? (e.degraded = !0, `provider degraded: ${Math.round(r)} tok/s vs ${Math.round(i)} baseline — check host (GPU fallback?)`) : e.degraded && r >= i * .6 ? (e.degraded = !1, `provider recovered: ${Math.round(r)} tok/s (baseline ${Math.round(i)})`) : null;
}
function kS(e) {
	return {
		estimate: e?.estimate && e.estimate > 0 ? e.estimate : 0,
		multiplier: e?.multiplier && e.multiplier > 0 ? e.multiplier : 3,
		forcedEstimate: e?.estimate && e.estimate > 0 ? e.estimate : null,
		paused: !1,
		calls: 0,
		tokens: 0
	};
}
function AS(e, t, n = 40) {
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
function jS(e, t) {
	let n = ES(t);
	return e === "busy" ? `still generating (probed host: busy, ${n})` : e === "unreachable" ? `provider unreachable (${n}) — waiting` : `provider desync: host idle with call in-flight (${n}) — reissuing`;
}
function MS(e, t) {
	return `provider connection lost — retry ${e}/${t}`;
}
function NS(e) {
	return `provider recovered after ${ES(e)}`;
}
//#endregion
//#region src/core/localLlm.ts
var PS = typeof process < "u" ? process.env : {}, FS = Number(PS.LOCAL_LLM_TIMEOUT_MS || 24e4), IS = Math.max(1, Number(PS.LOCAL_LLM_RETRIES || 4)), LS = Number(PS.LOCAL_LLM_QUIET_MS || 9e4), RS = 2, zS = (e) => new Promise((t) => setTimeout(t, e));
async function BS(e, t, n, r) {
	let i = "", a = 0, o = null;
	for (let s = 1; s <= IS; s++) {
		if (r?.aborted) throw Error("local LLM call aborted (desync reissue)");
		let c = new AbortController(), l = () => c.abort();
		r?.addEventListener("abort", l, { once: !0 });
		let u = setTimeout(() => c.abort(), FS);
		try {
			let d = await fetch(e, {
				...t,
				signal: c.signal
			});
			if (clearTimeout(u), r?.removeEventListener("abort", l), d.status >= 502 && d.status <= 504 && s < IS) i = `HTTP ${d.status}`;
			else return o != null && n?.(NS(Date.now() - o)), {
				res: d,
				retries: a
			};
		} catch (e) {
			if (clearTimeout(u), r?.removeEventListener("abort", l), r?.aborted) throw Error("local LLM call aborted (desync reissue)");
			if (i = e instanceof Error ? e.name === "AbortError" ? `timeout after ${FS}ms` : e.message : String(e), s >= IS) break;
		}
		a += 1, o ??= Date.now(), n?.(MS(s, IS));
		let d = Math.min(8e3, 500 * 2 ** s);
		console.warn(`[localLlm] ${e} attempt ${s}/${IS} failed (${i}); retrying in ${d}ms`), await zS(d);
	}
	throw Error(`local LLM unreachable after ${IS} attempts: ${i}`);
}
var VS = class {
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
	quietProbeMs;
	degradation = DS();
	ceiling;
	providerProblems = [];
	constructor(e, t, n) {
		this.onUsage = e, this.onDebug = t;
		let r = typeof process < "u" ? process.env : {};
		this.baseURL = (n?.baseURL || r.LOCAL_LLM_URL || "http://localhost:1234/v1").replace(/\/$/, ""), this.apiKey = n?.apiKey ?? r.LLM_API_KEY ?? "", this.modelOverride = n?.model ?? r.LOCAL_LLM_MODEL ?? "", this.modelPromise = this.resolveModel(), this.onProviderEvent = n?.onProviderEvent, this.isCancelled = n?.isCancelled, this.isPaused = n?.isPaused, this.onPause = n?.onPause, this.awaitResume = n?.awaitResume, this.probeHost = n?.probeHost ?? (() => CS(this.baseURL, this.apiKey || void 0)), this.quietProbeMs = n?.quietProbeMs ?? LS, this.ceiling = kS({
			multiplier: n?.tokenCeilingMultiplier,
			estimate: n?.tokenHighWaterEstimate
		});
	}
	authHeaders() {
		return this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {};
	}
	emit(e) {
		this.onProviderEvent?.(e);
	}
	async resolveModel() {
		if (this.modelOverride) return this.modelOverride;
		let e = await bS(this.baseURL, this.apiKey || void 0);
		if (!e) throw Error(`no model loaded on ${this.baseURL} — load one in LM Studio (RHA follows the loaded model), or set an explicit model override in Provider Vault`);
		return e.id;
	}
	async waitIfPaused() {
		for (; this.isPaused?.();) {
			if (this.isCancelled?.()) throw Error("cancelled by user");
			this.awaitResume ? await this.awaitResume() : await zS(500);
		}
	}
	async attemptFetch(e, t) {
		let n = new AbortController(), r = Date.now(), i = "", a = !1, o = () => {
			(async () => {
				if (n.signal.aborted) return;
				let e = Date.now() - r;
				if (e < this.quietProbeMs) return;
				let t = "unreachable";
				try {
					t = await this.probeHost();
				} catch {
					t = "unreachable";
				}
				let o = jS(t, e);
				o !== i && (i = o, this.emit(o)), t === "idle" && (a = !0, n.abort());
			})();
		}, s = setTimeout(o, this.quietProbeMs), c = setInterval(o, Math.min(3e4, Math.max(500, this.quietProbeMs))), l = () => {
			clearTimeout(s), clearInterval(c);
		};
		try {
			let { res: t, retries: r } = await BS(`${this.baseURL}/chat/completions`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					...this.authHeaders()
				},
				body: JSON.stringify(e)
			}, this.onProviderEvent, n.signal);
			return l(), {
				kind: "ok",
				res: t,
				retries: r
			};
		} catch (e) {
			l();
			let t = Date.now() - r;
			if (a || n.signal.aborted && t >= this.quietProbeMs) return {
				kind: "desync",
				quietMs: t
			};
			throw e;
		} finally {
			l();
		}
	}
	async call(e, t, n, r, i, a, o) {
		if (await this.waitIfPaused(), this.isCancelled?.()) throw Error("cancelled by user");
		let s = o?.temperature, c = o?.purpose ?? a, l = await this.modelPromise, u = Date.now(), d = {
			model: l,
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
		}, f = 0, p = 0, m = null;
		for (;;) {
			if (await this.waitIfPaused(), this.isCancelled?.()) throw Error("cancelled by user");
			let e = await this.attemptFetch(d, p);
			if (e.kind === "ok") {
				m = e.res, f += e.retries;
				break;
			}
			if (p += 1, p > RS) throw Error(`provider desync persisted after ${RS} reissues (${ES(e.quietMs)})`);
		}
		if (!m.ok) {
			let e = await m.text().catch(() => "");
			throw Error(`Local LLM ${m.status}: ${e.slice(0, 300)}`);
		}
		let h = await m.json(), g = h.choices?.[0]?.message?.content;
		if (!g) throw Error("Local LLM returned empty content");
		let _ = Date.now() - u, v = h.usage?.prompt_tokens ?? 0, y = h.usage?.completion_tokens ?? 0, b = TS(v, y, _), x = OS(this.degradation, b);
		x && (this.emit(x), x.startsWith("provider degraded:") && this.providerProblems.push(x));
		let S = AS(this.ceiling, v + y);
		S.message && this.emit(S.message), S.pause && this.onPause?.();
		let C = Fx({
			stage: e,
			purpose: c,
			candidate: o?.candidate,
			temp: s,
			attempt: o?.attempt,
			attemptLabel: o?.attemptLabel,
			inputTokens: v,
			outputTokens: y
		});
		return this.onUsage?.({
			ts: (/* @__PURE__ */ new Date()).toISOString(),
			op: e,
			featureId: t,
			model: h.model ?? l,
			ms: _,
			inputTokens: v,
			outputTokens: y,
			cacheReadTokens: 0,
			cacheWriteTokens: 0,
			tokensPerSec: Math.round(b * 10) / 10,
			retries: f,
			reissues: p,
			purpose: c,
			candidate: o?.candidate,
			attempt: o?.attempt,
			attemptLabel: o?.attemptLabel,
			logLine: C
		}), this.onDebug?.({
			ts: (/* @__PURE__ */ new Date()).toISOString(),
			op: e,
			featureId: t,
			model: h.model ?? l,
			temperature: s ?? null,
			ms: _,
			inputTokens: v,
			outputTokens: y,
			system: n,
			user: r,
			schemaName: e,
			responseRaw: g
		}), JSON.parse(g);
	}
	async enumerateFeatures(e, t) {
		return (await this.call("encode", null, Ix, Lx(e), KS, "enumerate features", t)).features;
	}
	async probeFeature(e, t) {
		return this.call("encode", null, Rx, zx(e.name, e.scope), qS, `probe "${e.name}"`, t);
	}
	async encodeFeatures(e, t, n) {
		let r = await this.call("encode", null, Bx, Vx(e, t), HS, t ? "encode features (stub feedback)" : "encode features", n);
		return {
			title: r.title,
			prompt: e,
			features: pS(r.features)
		};
	}
	async repairFeatures(e, t, n, r) {
		return pS((await this.call("encode", null, Hx, Ux(e, t, n), US, `repair features [${t.join(", ")}]`, r)).features ?? []);
	}
	async fixStub(e, t, n) {
		return (await this.call("fixStub", null, Wx, Gx(e, t), GS, `fix stub ${e}`, n)).content;
	}
	async generateTests(e, t, n, r) {
		let i = await this.call("ir", t.id, Kx, qx(e, t, n), WS, `fallback fill ${t.id}`, r);
		return {
			content: ne(t, i.imports, i.cases),
			parts: {
				imports: i.imports,
				cases: i.cases
			}
		};
	}
	async fixTestCases(e, t, n, r, i, a) {
		let o = await this.call("ir", t.id, Xx, Zx(e, t, n, r, i, a?.avoid), WS, `fill ${n.map((e) => `"${e.name}"`).join(", ")}`, a);
		return {
			imports: o.imports,
			cases: o.cases
		};
	}
	async generateImplementation(e, t, n, r, i) {
		return (await this.call("build", t.id, Qx, $x(e, t, n, r, i?.avoid), JS, t.files.join(", "), i)).files;
	}
	async repair(e, t) {
		return (await this.call("repair", e.feature.id, eS, tS(e), JS, e.findings[0]?.bugClass ?? "all", t)).files;
	}
	async vanillaDraw(e) {
		let t = [
			"You are a coding assistant. Produce a complete TypeScript library from the user prompt.",
			"Return JSON only. Include working implementation files AND your own vitest test files.",
			"Do not omit tests. Prefer small, self-contained modules under src/ and tests/."
		].join(" ");
		return this.call("vanilla", null, t, e, YS, "single draw");
	}
}, HS = {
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
					stubs: nS
				}
			}
		}
	}
}, US = {
	type: "object",
	additionalProperties: !1,
	required: ["features"],
	properties: { features: HS.properties.features }
}, WS = {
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
}, GS = {
	type: "object",
	additionalProperties: !1,
	required: ["content"],
	properties: { content: { type: "string" } }
}, KS = {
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
}, qS = {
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
}, JS = {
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
}, YS = {
	type: "object",
	additionalProperties: !1,
	required: [
		"title",
		"files",
		"tests"
	],
	properties: {
		title: { type: "string" },
		files: JS.properties.files,
		tests: JS.properties.files
	}
};
//#endregion
//#region src/core/netHost.ts
function XS(e) {
	return (e.trim().replace(/^https?:\/\//i, "").split("/")[0] || "").toLowerCase();
}
function ZS(e) {
	if (e.startsWith("[")) {
		let t = e.indexOf("]");
		return t >= 0 ? e.slice(1, t) : e;
	}
	return e.includes(":") && e.split(":").length === 2 || /^\d+\.\d+\.\d+\.\d+:\d+$/.test(e) ? e.split(":")[0] : e;
}
function QS(e) {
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
function $S(e) {
	let t = ZS(XS(e));
	if (!t) return !1;
	if (t === "localhost" || t === "::1" || t === "0:0:0:0:0:0:0:1" || t.endsWith(".local")) return !0;
	let n = QS(t);
	return n ? n[0] === 127 || n[0] === 10 || n[0] === 172 && n[1] >= 16 && n[1] <= 31 || n[0] === 192 && n[1] === 168 : !1;
}
//#endregion
//#region src/tier1/pricing.ts
function eC(e) {
	let t = e.trim().toLowerCase(), n = t.lastIndexOf("/");
	n >= 0 && (t = t.slice(n + 1)), t = t.replace(/:free$/i, "");
	let r = t.indexOf(":");
	return r >= 0 && (t = t.slice(0, r)), t = t.replace(/-it$/i, ""), t;
}
function tC(e, t) {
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
	let n = eC(e);
	if (!n) return {
		matched: !1,
		reason: `price unavailable for ${e}`
	};
	let r = [];
	for (let e of Object.keys(t)) eC(e) === n && r.push(e);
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
function nC(e) {
	if (e.privateHost === !0 || e.baseURL && $S(e.baseURL)) return {
		kind: "local",
		label: "$0.00 (local compute)",
		usdTotal: 0,
		usdIn: 0,
		usdOut: 0
	};
	let t = tC(e.modelId, e.table);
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
var rC = [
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
function iC(e) {
	return !!(/:free\b/i.test(e) || /:[a-z0-9_-]+$/i.test(e) || /-it$/i.test(e.split("/").pop() || ""));
}
function aC(e) {
	let t = [];
	for (let n of rC) {
		let r = null;
		for (let [t, i] of Object.entries(e)) {
			if (!n.test(t) || iC(t)) continue;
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
function oC(e, t, n) {
	return aC(n).map((n) => {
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
function sC(e, t = 4) {
	return e == null || !Number.isFinite(e) ? "—" : e === 0 ? "$0.00" : Math.abs(e) < 1e-4 ? `$${e.toExponential(2)}` : `$${e.toFixed(t)}`;
}
function cC(e) {
	if (e.feed.unavailable || !e.feed.table || !Object.keys(e.feed.table).length) return null;
	let t = nC({
		modelId: e.modelId,
		tokensIn: e.tokensIn,
		tokensOut: e.tokensOut,
		table: e.feed.table,
		baseURL: e.baseURL,
		privateHost: e.privateHost
	}), n = t.kind === "local" ? [] : oC(e.tokensIn, e.tokensOut, e.feed.table), r = `prices: openrouter.ai @ ${e.feed.fetchedAt}${e.feed.stale ? " — stale" : ""}`;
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
function lC(e) {
	return typeof e.vanillaDraw == "function";
}
function uC(e) {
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
		bugsObserved: 0,
		bugsPatched: 0,
		bugsRemaining: 0,
		artifactFaults: 0,
		artifactFaultsRemaining: 0,
		artifactFaultsAffectedFeatures: 0,
		...e
	};
}
function dC(e, t) {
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
function fC(e) {
	let { prompt: t, spec: n, files: r, tests: i, failures: a } = e, o = 0, s = 0;
	for (let e of a) {
		let t = ql(e.name, e.message);
		o++;
		for (let e of i) if (ou(t, r, e, n)) {
			s++;
			break;
		}
	}
	let c = 0;
	for (let e of n.features) try {
		let r = Ed(n, e), i = e.edgeCases?.length ? e.edgeCases : t.split(/\n/).map((e) => e.trim()).filter(Boolean).slice(0, 8);
		c += Pd(r, i).templated;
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
async function pC(e) {
	let t = Date.now(), n = [], r = (t, r, i) => {
		let a = {
			ts: (/* @__PURE__ */ new Date()).toISOString(),
			phase: t,
			featureId: r,
			message: i
		};
		n.push(a), e.onEvent?.(a);
	};
	if (!lC(e.llm)) throw Error("LLM client does not support vanillaDraw");
	if (r("build", null, "vanilla: single draw (no scaffolding, no harness contract, no repair)"), e.isCancelled?.()) throw Error("cancelled by user");
	let i = await e.llm.vanillaDraw(e.prompt);
	r("build", null, `vanilla draw complete — ${i.files.length} impl file(s), ${i.tests.length} test file(s)`);
	let a = i.files.filter((e) => !e.path.startsWith("tests/") && !/\.test\.(ts|js)$/.test(e.path)), o = i.tests.length ? i.tests : i.files.filter((e) => e.path.startsWith("tests/") || /\.test\.(ts|js)$/.test(e.path)), s = a.length ? a : i.files.filter((e) => !o.includes(e)), c = o.length ? o : [], l = dC(e.prompt, {
		title: i.title,
		files: s,
		tests: c
	}), u = Lu(e.prompt), d = [], f = [], p = 0;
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
	let m = fC({
		prompt: e.prompt,
		spec: l,
		files: s,
		tests: c,
		failures: f
	});
	r("done", null, m.summary);
	let h = uC({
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
//#region src/tier1/entry.ts
var mC = globalThis;
mC.Buffer === void 0 && (mC.Buffer = f.Buffer);
//#endregion
export { rC as COST_FAMILIES, nf as DEFAULT_CORPUS_BASE, Jx as HARNESS_CONTRACT_SYSTEM, VS as LocalLlmClient, nl as REPAIR_ORACLE, $d as TIER1_DEFAULT_GATES, ll as assembleSuperbuffer, au as attemptMechanicalFix, zl as attributeEvalCrash, jx as buildRepo, Nx as buildRepoZip, cC as buildRunCostSnapshot, Al as buildTestProgram, yd as caseFamily, ql as classifyFailure, oC as comparativeCosts, Yx as composeEncodePrompt, fC as counterfactualSubstrate, Kl as crashRepairPrecondition, pl as draftCladePromotion, nC as estimateCost, vd as extractDroppedCaseNames, af as fetchCorpus, Iu as findPromptLineNumber, ml as formatCladeCandidateMessage, il as formatRepairOracleHint, sC as formatUsd, dl as freeformPatternKey, Nu as hasAssertableStructure, Wl as isCrashClass, $S as isPrivateHost, rl as lookupRepairOracle, Nl as makeEvalSuiteRunner, tC as matchPricing, Hu as mergeLessons, al as nameTokenOverlap, Gl as normalizeCrashSignature, eC as normalizeModelId, nu as ownerFileForSymbol, wu as parserGuidedImplRepair, aC as pickFamilyRefs, Tu as polishParseCrashContent, Pl as probeModuleEval, Il as probeWholeArtifactEval, Mx as repoToZip, tf as runTier1Job, pC as runVanillaJob, Lu as scanCapabilities, Sd as scanRecurringFailures, tu as scanTopLevelDeclarations, fl as shouldProposeCladePromotion, ol as signatureSimilarity, dC as specFromVanilla, ru as stripTopLevelDecl };
