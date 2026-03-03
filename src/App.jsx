import { useState } from "react";
import AppHeader from "./Components/App-header"
import Card from "./Components/card";
import Navbar from "./Components/navbar";
import Button  from "./Components/Button";
import UserCard from "./Components/usercard";
import StatusBanner from "./Components/StatusBanner";
import ToogleCard from "./Components/ToogleCard";
import PasswordInput from "./Components/passwordInput";
import UserList from "./Components/Userlist";
import LikeCard from "./Features/like/likecard";
import ToggleBio from "./Features/Bio/toggleBio";
import CounterApp from "./Features/Counter/CounterApp";
import GreetingApp from "./Features/Greeting/Greetingapp";
import NameContainer from "./Features/Greeting/NameContainer";
import BasicForms from "./Features/Forms/BasicForms";
import MultipleFieldForm from "./Features/Forms/MultipleFieldForm";
import ValidatedForm from "./Features/Forms/ValidatedForm";
import SelectRadio from "./Features/Forms/SelectRadio";
import Feedbackform from "./Features/Feedback/FeedbackForm";
import DigitalClock from "./Features/Clock/DigitalClock";
import ThemeToggle from "./Features/Theme/ThemeToggle";
import RefDemo from "./Features/RefDemo/RefDemo";
import TabbedContent from "./Features/Tabs/TabbedContent";
import ProductCart from "./Products/ProductCart";

const username = "JohnDoe";
const day = new Date().toLocaleDateString();

function App(){

  const footer = (
    <footer>
      <p>Made with React.</p>
    </footer>
  )

    const users = [
  {
    id: 1,
    name: "John Doe",
    age: 25,
    image: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    id: 2,
    name: "Emma Watson",
    age: 28,
    image: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    id: 3,
    name: "Michael Smith",
    age: 32,
    image: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    id: 4,
    name: "Sophia Brown",
    age: 24,
    image: "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    id: 5,
    name: "David Lee",
    age: 30,
    image: "https://randomuser.me/api/portraits/men/5.jpg"
  }
];

const products = [ 
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2499,
    status: "active",
    category: "Electronics",
    image: "https://picsum.photos/id/180/300/200"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 3999,
    status: "soldout",
    category: "Electronics",
    image: "https://picsum.photos/id/1062/300/200"
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 1999,
    status: "active",
    category: "Fashion",
    image: "https://picsum.photos/id/21/300/200"
  },
  {
    id: 4,
    name: "Backpack",
    price: 1499,
    status: "soldout",
    category: "Accessories",
    image: "https://picsum.photos/id/250/300/200"
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 2999,
    status: "active",
    category: "Electronics",
    image: "https://picsum.photos/id/1080/300/200"
  }
];
  
const [selectedId, setSelectedId] = useState(null);
const [filter, setFilter] = useState("all");
const filteredProducts = 
filter === "all" ? products
: products.filter((product) => product.status === filter); 

  return (
 /* <div>
 <AppHeader/>
 <p>Hello, {username}</p>
 <p>Today is {day}</p>
 </div> */

  // FRAGEMNT , MEAND BINA DIV DE ASI FUNCTION SHOW KAR SAKDE 
  <>
  <Navbar/>
  <AppHeader/>
  <div className="container my-3">
<div className="row justify-content-center">

{/* CARD EMOJIS  */}
  <div className="col-md-4">
 <Card title="React is Component-Based"
  description="Build UIs from small, reusable pieces"
  emoji ="☺️"
  showExtra = {true} />
 </div>
 <div className="col-md-4">
 <Card title="Props Make Components Flexible"
   description="Send Dynamic data to customize each instance" 
    emoji ="🙂‍"
  showExtra = {false} />
  </div>
  </div>

{/* SELECTED BUTTONS  */}
  <div className="row justify-content-center">
    <div className="col-md-8 text-center">
      <Button text="Learn More" variant ="primary" />
      <Button text="Delete" variant ="danger" />
      <Button text="Submit" variant ="success" />
      </div>
  </div>


  {/* USER DATA CONTENT WITH API  */}
  <div className="row justify content-center my-3">
    {users.map( ({name, age, image}, index) => {
      return (
        <div className="col-md-3" key={index}>
        <UserCard 
        name={name}
        age={age}
        image={image} />
        </div>
    )
    })}
    </div>

{/* LIKE POST CARD  */}
    <div className="row justify-content-center">
      <div className="col-md-6">
        <LikeCard/>
      </div>
    </div>

{/* TOGGLE BIO  */}
    <div className="row justify-content-center my-3">
<div className="col-md-6">
  <ToggleBio/>
</div>
    </div>


{/* COUNTER  */}
    <div className="row justify-content-center my-3">
      <div className="col-md-4">
        <CounterApp/>
      </div>
      </div> 
    </div>


 {/* GREETINGS     */}
   <div className="row justify-content-center my-3">
    <div className="col-md-6">
      <GreetingApp/>
    </div>
   </div>
 
 {/* LIFTING STATE UP  */}
  <div className="row justify-content-center my-3">
   <div className="col-md-6">
    <NameContainer/>
    </div> 
  </div>

{/* LIST OF PRODUCTS & ACTIVE ITEMS */}
  <div className="row justify-content-center">\
    <div className="col-md-6">
      <h4 className="text-center mb-4">Featured Products</h4>
    </div>
  </div>

  <div className="row justify-content-center">
    {
      products.map(product => {
        return (
          <div className="col-md-4" 
          key={product.id}>
            <ProductCart
            title={product.title}
            price={product.price}
            image={product.image}
            active={selectedId === product.id}
            onClick={() => setSelectedId(product.id)}
          />
          </div>
        )
      })}
  </div>

  <div className=" row justify-content-center">
    <div className="col text-center mt-3">
      <button className="btn btn-secondary" onClick={() => setSelectedId(null)}>
        Reset Selection 
      </button>
    </div>
  </div>

  {/* CONDITIONAL MESSSAGES  */}
<div className="row justify-content-center">
 <div className="col-md-6">
  <StatusBanner/>
  </div> 
</div>

{/* FILTER ITEMS DYNAMICALLLY  */}
<div className="row justify-content-center">
  <div className="col text-center">
    <h4 className="text-center mb-4">Filter products</h4>
  </div>
</div>

<div className="row justify-content-center">
<div className="col">
  <div className="text-center mb-3">
    <button className={`btn btn-outline-dark mx-1 
    ${filter === "all" ? "active" : ""}`}
      onClick={() => {setFilter("all")}}>
        All
    </button>

    <button className={`btn btn-outline-success mx-1 
    ${filter === "active" ? "active" : ""}`}
      onClick={() => {setFilter("active")}}>
        Active
    </button>

   <button className={`btn btn-outline-info mx-1 
    ${filter === "soldout" ? "active" : ""}`}
      onClick={() => {setFilter("soldout")}}>
        Soldout
    </button>
  </div>
</div>
</div>

<div className="row justify-content-center my-3">
{filteredProducts.map((product) => {
return (
    <div className="col-md-4" key={product.id}>
    <ProductCart
    title={product.title}
    price={product.price}
    image={product.image}
    status={product.status}
    />
  </div>
)
})}
</div>

{/* DYNAMIC TOGGLE CLASS  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <ToogleCard/>
  </div>
</div>


{/* SHOW OR HIDE PASSWORD  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <PasswordInput/>
  </div>
</div>

{/* BASIC CONTROLLED FORMS  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <BasicForms/>
  </div>
</div>

{/* MULTIPLE FIELD WITH ONE STATE  */}
<div className="row justify-content-center">
  <div className="col-md-6"></div>
  <MultipleFieldForm/>
</div>

{/* FORM VALIDATION  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <ValidatedForm/>
  </div>
</div>

{/* RADIO SELECTED BUTTON  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <SelectRadio/>
  </div>
</div>

{/* FEEDBACK FORM  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <Feedbackform/>
  </div>
</div>

{/* USEEFFECT IN ACTION  */}
<UserList/>

{/* EFFECTIVE CLEANUP TIMER  */}
<div className="row justify-content-center my-3">
  <DigitalClock/>
</div>


{/* MANAGING BOOLEAN TOGGLES  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <ThemeToggle/>
  </div>
</div>

{/* USEREF FOR FOCUS DOM  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <RefDemo/>
  </div>
</div>


{/* TABBED COMPONENT UI  */}
<div className="row justify-content-center my-3">
  <div className="col-md-6">
    <TabbedContent/>
  </div>
</div>
  <p>Hello, {username}</p>
  <p>Today is {day}</p>
  {footer}

  </>
  )
}

export default App
