import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const qc = new QueryClient()

const Layout = ({children}) => (
  <div style={{fontFamily: 'Inter, system-ui, sans-serif', maxWidth: 960, margin: '24px auto'}}>
    <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
      <h1>MindForum</h1>
      <nav style={{display:'flex', gap:12}}>
        <Link to="/">Home</Link>
        <Link to="/topics/anxiety">Anxiety</Link>
        <Link to="/login">Login</Link>
        <Link to="/moderation">Moderation</Link>
      </nav>
    </header>
    <hr/>
    <main>{children}</main>
  </div>
)

const Home = () => <div><h2>Home</h2><p>Recent topics and posts…</p></div>
const Topic = () => <div><h2>Topic</h2><p>Thread list…</p></div>
const Post = () => <div><h2>Post</h2><p>Comments thread…</p></div>
const Login = () => <div><h2>Login</h2><p>Auth flow placeholder…</p></div>
const Moderation = () => <div><h2>Moderation</h2><p>Queue and actions…</p></div>

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={qc}>
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/topics/:slug" element={<Topic/>}/>
          <Route path="/posts/:id" element={<Post/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/moderation" element={<Moderation/>}/>
        </Routes>
      </Layout>
    </BrowserRouter>
  </QueryClientProvider>
)
