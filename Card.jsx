import "./App.css"
import './index.css'
function Card(props){
    console.log(props);
    
    
    
    return(
       <>
        {/* <div id="main-container"> */}
            <div id="container">
                <div id="top">
                    <img src={props.logo} alt="d" />
                    <button>Save🔖</button>
                </div>
                <div id="center">
                    <div>
                    <h2>{props.company}<span>{props.posted}</span></h2>
                    <h2>{props.role}</h2>
                </div>
                <div id="ctr-btn">
                    <p>Full Time</p>
                    <p>Juninor Level</p>
                </div>
                </div>
                <div>
                </div>
                {/* <hr></hr> */}
                <div id="bottom">
                    <hr></hr>
                    <h2>{props.salary}</h2>
                    <p>{props.location}</p>
                    <div id="btm-btn">
                        <button>Apply Now</button>
                    </div>
                </div>
            </div>
        {/* </div> */}

    </> 
    )
}
export default Card;