
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      router.push("/");
      router.refresh();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "تعذر تسجيل الدخول"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight:"100vh",
      display:"grid",
      placeItems:"center",
      padding:20
    }}>
      <form onSubmit={login} style={{
        width:"100%",
        maxWidth:430,
        padding:30,
        background:"#111c30",
        border:"1px solid #263650",
        borderRadius:22
      }}>
        <div style={{textAlign:"center",marginBottom:30}}>
          <Sparkles size={42} color="#818cf8"/>
          <h1 className="logo">NOVA AI</h1>
          <h2 style={{marginTop:15}}>أهلاً بعودتك!</h2>
          <p style={{color:"#94a3b8",marginTop:8}}>
            سجل دخولك لمتابعة محادثاتك
          </p>
        </div>

        <label>البريد الإلكتروني</label>
        <input
          type="email"
          required
          value={email}
          onChange={e=>setEmail(e.target.value)}
          placeholder="example@email.com"
          style={inputStyle}
        />

        <label>كلمة المرور</label>
        <input
          type="password"
          required
          value={password}
          onChange={e=>setPassword(e.target.value)}
          placeholder="كلمة المرور"
          style={inputStyle}
        />

        {error && (
          <p style={{color:"#f87171",marginTop:12}}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width:"100%",
            padding:14,
            marginTop:20,
            background:"linear-gradient(135deg,#6366f1,#9333ea)",
            color:"white",
            border:0,
            borderRadius:12,
            fontSize:16
          }}
        >
          {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
        </button>

        <p style={{
          textAlign:"center",
          marginTop:22,
          color:"#94a3b8"
        }}>
          ليس لديك حساب؟{" "}
          <Link href="/signup" style={{color:"#a5b4fc"}}>
            إنشاء حساب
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
