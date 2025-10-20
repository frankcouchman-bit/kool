import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'

function Home() {
  return (
    <div style={{padding:24,fontFamily:'ui-sans-serif,system-ui'}}>
      <h1 style={{margin:0}}>SEOScribe — Safe Mode</h1>
      <p style={{opacity:.8,marginTop:8}}>App is rendering in Safe UI mode. Your original routes are preserved and can be re-enabled by building without SAFE mode.</p>
      <div style={{display:'flex',gap:12,marginTop:12}}>
        <Link to="/" style={{padding:'8px 12px',background:'#111',color:'#fff',borderRadius:8,textDecoration:'none'}}>Home</Link>
        <a href="#/article-writer" style={{padding:'8px 12px',border:'1px solid #ddd',borderRadius:8,textDecoration:'none',color:'#111'}}>Article Writer</a>
        <a href="#/pricing" style={{padding:'8px 12px',border:'1px solid #ddd',borderRadius:8,textDecoration:'none',color:'#111'}}>Pricing</a>
      </div>
    </div>
  )
}

export default function SafeApp() {
  return (
    <>
      <div style={{position:'sticky',top:0,background:'#fff',borderBottom:'1px solid #eee',padding:'10px 14px',zIndex:1000,fontFamily:'ui-sans-serif,system-ui'}}>
        <strong>SEOScribe</strong> — Safe UI overlay (HashRouter)
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
