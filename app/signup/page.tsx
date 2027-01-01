
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Sparkles, Mail, Lock, User } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function signup(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("كلمة المرور يجب أن تكون 8 أحرف على الأقل");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
          emailRedirectTo: `${window.location.origin}/login`
        }
      });

      if (error) throw error;

      if (data.session) {
        router.push("/");
      } else {
        setError("راجع بريدك الإلكتروني واضغط رابط تأكيد الحساب.");
      }

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "حدث خطأ أثناء التسجيل"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      padding: 20
    }}>
      <form onSubmit={signup} style={{
        width: "100%",
        maxWidth: 430,
        background: "#111c30",
        border: "1px solid #263650",
        borderRadius: 22,
        padding: 30
      }}>
        <div style={{textAlign:"center",marginBottom:25}}>
          <Sparkles size={40} color="#818cf8"/>
          <h1 className="logo">NOVA AI</h1>
          <h2 style={{marginTop:15}}>إنشاء حساب جديد</h2>
          <p style={{color:"#94a3b8",marginTop:8}}>
            ابدأ رحلتك مع الذكاء الاصطناعي
          </p>
        </div>

        <label>الاسم</label>
        <input
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="اسمك"
          style={inputStyle}
        />

        <label>البريد الإلكتروني</label>
        <input
          required
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="example@email.com"
          style={inputStyle}
        />

        <label>كلمة المرور</label>
        <input
          required
          type="password"
          minLength={8}
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="8 أحرف على الأقل"
          style={inputStyle}
        />

        {error && (
          <p style={{
            color:"#f87171",
            marginTop:15,
            lineHeight:1.8
          }}>
            {error}
          </p>
        )}

        <button
          disabled={loading}
          type="submit"
          style={{
            width:"100%",
            padding:14,
            marginTop:22,
            background:"linear-gradient(135deg,#6366f1,#9333ea)",
            color:"white",
            border:0,
            borderRadius:12,
            fontSize:16
          }}
        >
          {loading ? "جاري إنشاء الحساب..." : "إنشاء حساب"}
        </button>

        <p style={{
          textAlign:"center",
          marginTop:22,
          color:"#94a3b8"
        }}>
          لديك حساب بالفعل؟{" "}
          <Link href="/login" style={{color:"#a5b4fc"}}>
            تسجيل الدخول
          </Link>
        </p>
      </form>
    </main>
  );
}

const inputStyle = {
  display:"block",
  width:"100%",
  padding:13,
  marginTop:9,
  marginBottom:18,
  background:"#080d19",
  border:"1px solid #334155",
  borderRadius:10,
  color:"white",
  outline:"none"
};
