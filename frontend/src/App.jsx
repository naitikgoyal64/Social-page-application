import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import RegisterPage from './components/registerPage'
import LoginPage from './components/loginPage'
import Navbar from './components/Navbar'
import CreatePost from './components/CreatePost'
import Feed from './components/feed'
import axios from 'axios'
import CommentsPage from './components/commentsPage'
import LikePage from './components/likePage'

function App() {

  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [refreshFeed, setRefreshFeed] = useState(0)

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await axios.get("/users/current-user")
        setUser(response.data.data)
      } catch (error) {
        setUser(null)
      } finally {
        setCheckingAuth(false)
      }
    }

    checkUser()
  }, [])


  if (checkingAuth) {
    return <div>Loading...</div>
  }

  return (
    <div className="app">
      {!user ? (
        <>
          <Routes>
            <Route
              path="/"
              element={<RegisterPage setUser={setUser} />}
            />
            <Route
              path="/login"
              element={<LoginPage setUser={setUser} />}
            />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navbar user={user} setUser={setUser} />
                <CreatePost onPostCreated={() => setRefreshFeed(prev => prev + 1)} />
                <Feed refreshFeed={refreshFeed} user={user} />
              </>
            }
          />
          <Route
            path="/posts/:postId/likes"
            element={<LikePage />}
          />
          <Route
            path="/posts/:postId/comments"
            element={<CommentsPage user={user} />}
          />
        </Routes>
      )}
    </div>
  )
}

export default App
