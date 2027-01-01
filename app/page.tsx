
"use client";

import { useState } from "react";
import {
  Sparkles,
  Send,
  Plus,
  MessageSquare,
  Image,
  Crown,
  Menu,
  Bot,
  User,
  Trash2
} from "lucide-react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: string; content: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages(prev => [
      ...prev,
      { role: "user", content: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "حدث خطأ");
      }

      setMessages(prev => [
        ...prev,
        { role: "assistant", content: data.reply }
      ]);

    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: "تعذر الاتصال بالذكاء الاصطناعي. حاول مرة أخرى."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="main-layout">

      <aside className="sidebar">
        <div className="logo">✦ NOVA AI</div>

        <button
          className="sidebar-button"
          onClick={() => setMessages([])}
        >
          <Plus size={18} /> محادثة جديدة
        </button>

        <p style={{marginTop:35,color:"#94a3b8"}}>
          WORKSPACE
        </p>

        <button className="sidebar-button">
          <MessageSquare size={18}/> المحادثات
        </button>

        <button className="sidebar-button">
          <Image size={18}/> إنشاء الصور
        </button>

        <button className="sidebar-button">
          <Crown size={18}/> الاشتراكات
        </button>

        <div style={{marginTop:40,color:"#94a3b8",fontSize:12}}>
          NOVA AI © 2027
        </div>
      </aside>

      <section className="content">

        <header style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center"
        }}>
          <div>
            <h2>مرحباً بك في Nova AI ✨</h2>
            <p style={{color:"#94a3b8"}}>
              مساعدك الذكي في كل وقت
            </p>
          </div>

          <button className="sidebar-button" style={{width:"auto"}}>
            <Crown size={17}/> Upgrade
          </button>
        </header>

        <div style={{
          maxWidth:850,
          margin:"65px auto 0"
        }}>

          {messages.length === 0 ? (
            <div style={{textAlign:"center",padding:"35px 0"}}>
              <div style={{
                fontSize:55,
                marginBottom:15
              }}>
                ✨
              </div>

              <h1 style={{fontSize:32}}>
                كيف يمكنني مساعدتك؟
              </h1>

              <p style={{
                color:"#94a3b8",
                marginTop:12
              }}>
                اسأل، تعلم، اكتب أو استكشف أفكاراً جديدة.
              </p>
            </div>
          ) : (
            <div style={{
              display:"flex",
              flexDirection:"column",
              gap:22,
              marginBottom:30
            }}>
              {messages.map((msg,index) => (
                <div key={index} style={{
                  padding:20,
                  borderRadius:15,
                  background:msg.role === "user"
                    ? "#18243b"
                    : "#111c30",
                  border:"1px solid #26334c"
                }}>
                  <div style={{
                    display:"flex",
                    gap:10,
                    alignItems:"center",
                    marginBottom:12
                  }}>
                    {msg.role === "user"
                      ? <User size={19}/>
                      : <Bot size={19}/>}
                    <b>{msg.role === "user" ? "أنت" : "Nova AI"}</b>
                  </div>

                  <p style={{whiteSpace:"pre-wrap",lineHeight:1.9}}>
                    {msg.content}
                  </p>
                </div>
              ))}
              {loading && <p>Nova AI يفكر... ✨</p>}
            </div>
          )}

          <div style={{
            background:"#111c30",
            border:"1px solid #334155",
            borderRadius:18,
            padding:15
          }}>

            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="اكتب سؤالك هنا..."
              onKeyDown={e => {
                if(e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              style={{
                width:"100%",
                minHeight:85,
                background:"transparent",
                border:"none",
                outline:"none",
                color:"white",
                fontSize:16,
                resize:"vertical"
              }}
            />

            <div style={{
              display:"flex",
              justifyContent:"space-between",
              alignItems:"center"
            }}>
              <span style={{color:"#94a3b8",fontSize:12}}>
                Nova AI Assistant
              </span>

              <button
                onClick={sendMessage}
                disabled={loading || !message.trim()}
                style={{
                  background:"linear-gradient(135deg,#6366f1,#9333ea)",
                  color:"white",
                  border:"none",
                  borderRadius:12,
                  padding:"12px 20px",
                  display:"flex",
                  gap:8,
                  alignItems:"center"
                }}
              >
                إرسال <Send size={17}/>
              </button>
            </div>
          </div>

          <p style={{
            textAlign:"center",
            color:"#64748b",
            fontSize:12,
            marginTop:18
          }}>
            قد تقدم Nova AI إجابات غير دقيقة، تحقق من المعلومات المهمة.
          </p>

        </div>
      </section>
    </main>
  );
}
