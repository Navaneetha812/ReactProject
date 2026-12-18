import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom';
function ErrorPage() {
    const navigate = useNavigate();
  return (
    <div>
      <h1>404 Page Not Found</h1>
      <button onClick={()=>{navigate("/")}}><Link>GoBack</Link></button>
    </div>
  )
}

export default ErrorPage
