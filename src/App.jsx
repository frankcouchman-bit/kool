import { Routes, Route } from 'react-router-dom'
function PersistentOverlay() {
  const [dismissed, setDismissed] = React.useState(false);
  return (
    <div style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:9999}}>
      {!dismissed && (
        <div style={{pointerEvents:'auto',position:'absolute',top:12,left:12,background:'#111',color:'#fff',padding:'10px 12px',borderRadius:10,fontFamily:'ui-sans-serif,system-ui',boxShadow:'0 10px 30px rgba(0,0,0,.2)'}}>
          <div style={{fontWeight:700}}>SEOScribe — UI is running</div>
          <div style={{opacity:.8,marginTop:4}}>If you see a blank area behind this, the current route returned nothing. Try Home.</div>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <a href="#/" style={{background:'#fff',color:'#111',padding:'6px 10px',borderRadius:8,textDecoration:'none'}}>Home</a>
            <a href="#/article-writer" style={{background:'#fff',color:'#111',padding:'6px 10px',borderRadius:8,textDecoration:'none'}}>Article Writer</a>
            <button onClick={() => setDismissed(true)} style={{background:'transparent',color:'#fff',border:'1px solid #555',padding:'6px 10px',borderRadius:8,cursor:'pointer'}}>Dismiss</button>
          </div>
        </div>
      )}
    </div>
  );
}

// src/App.jsx
import React from "react";



import Navbar from "@/components/Navbar";
import ArticleWriter from "@/pages/landing/ArticleWriter.jsx";
import AIWriter from "@/pages/landing/AIWriter.jsx";
import WritingTool from "@/pages/landing/WritingTool.jsx";
import Generate from "@/pages/Generate.jsx";
import SEOTools from "@/pages/SEOTools.jsx";
import Templates from "@/pages/Templates.jsx";
import Account from "@/pages/Account.jsx";



function Home() {
  return (
    <div style={{ padding: 24, maxWidth: 960, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 8 }}>SEOScribe</h1>
      <p style={{ color: "#374151" }}>
        Choose a landing page to preview. Quota badge (top-right) shows your plan and remaining daily generations.
      </p>
    </div>
  );
}

function AlwaysVisible(){return (<div style={{position:'sticky',top:0,background:'#fff',borderBottom:'1px solid #eee',padding:'10px 14px',zIndex:1000,fontFamily:'ui-sans-serif,system-ui'}}><strong>SEOScribe</strong> — UI mounted</div>);}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AlwaysVisible />
      <PersistentOverlay />
      <Routes>
        <Route path="/" element={<Home />} />
  <Route path="/article-writer" element={<ArticleWriter />} />
  <Route path="/ai-writer" element={<AIWriter />} />
  <Route path="/writing-tool" element={<WritingTool />} />
  <Route path="/generate" element={<Generate />} />
  <Route path="/tools" element={<SEOTools />} />
  <Route path="/templates" element={<Templates />} />
  <Route path="/account" element={<Account />} />
                <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
