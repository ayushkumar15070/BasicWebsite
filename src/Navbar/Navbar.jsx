import "./Navbar.css"
function Links(props){
    return (
        <>
        <li><a href={props.url} target="_blank" rel="noopener noreferrer">{props.linkname}</a></li>
        </>
    )
}

function Button(props){
    return (
        <>
        <button className={props.buttonname}>{props.buttonname}</button>
        </>
    )
}

function Taketohome(){
    
}

const Navbar = () => {
  return (
    <div className="container">
      <div className="left-section">
        <h1><a href="/">Logo.</a></h1>
      </div>
      <div className="right-section">
        <ul>
            <Links linkname = "Home" url = "https://www.google.com/" />
            <Links linkname = "Intagram" url = "https://www.instagram.com/ayush.kr.vishwakarma" />
            <Links linkname = "LinkedIn" url = "https://www.Linkedin.com/" />
            <Links linkname = "Pinterest" url = "https://www.pinterest.com/ayusharpcad" />
            <Links linkname = "Youtube" url = "https://www.youtube.com/ayusharpcad" />
        </ul>
        <Button buttonname = "Contact Us" />
      </div>
    </div>
  )
}

export default Navbar
