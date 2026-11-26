import './App.css';
import img1 from './images/1.jpg.webp'
import img2 from './images/2.jpg'
function App() {
  return (
 <>

 {/* nav_start */}

 <div spellCheckclassName="">
  <div className="container-fluid bg-dark">
    <div className="container pt-4" style={{height: "80px"}}>
     <div className="row">
      <div className="col-4">
      <img src="\logo.png"></img>
      </div>
      <div className="col-6 text-white" style={{display:"flex"}}>
        <div className="col" > <a   href="#" style={{textDecoration:"none", color:"white" }}> Home </a></div>
        <div className="col"><a   href="#" style={{textDecoration:"none",color:"white"}}>Pages </a></div>
        <div className="col"><a  href="#" style={{textDecoration:"none" , color:"white"}}>Speakers </a></div>
        <div className="col"><a   href="#" style={{textDecoration:"none", color:"white"}}>Block </a></div>
        <div className="col"><a   href="#" style={{textDecoration:"none", color:"white"}}>Contact </a></div>
      </div>
      <div className="col-2 bg-white rounded-pill text-center  position-relative gradient-getTikec">
      Get Tickect
      <div className="col-2 bg-info  position-absolute   gradient-getTikect">
      Get Tickect
        
        
        </div>
        
        </div>
     </div>
    </div>
   </div>

   {/* nav_end */}

   <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={img1} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={img2} class="d-block w-100" alt="..."/>
    </div>
    
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
   </div>
 </>
  );
}

export default App;
