import "./App.css"
import Card from "./Card";
import { jobListings } from "./Data";
import Nav from "./Nav";

function App(){
    console.log(jobListings);

    return(
       
        <div id="main-container">
            <Nav />
    {jobListings.map((ele,index)=>{
          
        return <div key={index}>
           
            <Card company={ele.company} 
                
            role={ele.role} salary={ele.salary}
            location={ele.location}
            level={ele.level}
            type={ele.type} 
            posted={ele.posted}
            logo={ele.logo}
            
            /> 
            </div>
        
    })}
    </div>
        
    )
}
export default App;