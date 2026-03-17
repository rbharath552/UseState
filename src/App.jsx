import { Form } from "react-router-dom"
import ChangeName from "./components/ChangeName"
import Counter from "./components/Counter"
import EvenOdd from "./components/EvenOdd"
import LoginStatus from "./components/LoginStatus"
import RemoveItem from "./components/RemoveItem"
import Skills from "./components/Skills"
import Student from "./components/Student"
import TextInput from "./components/TextInput"
import ThemeToggle from "./components/ThemeToggle"
import UpdateAge from "./components/UpdateAge"
import UpdateCity from "./components/UpdateCity"
import Product from "./components/Product"
import Numbers from "./components/Numbers"
import Profile from "./components/Profile"

function App()
{
  return(
    <>
    <Counter/>
    <TextInput/>
    <ThemeToggle/>
    <LoginStatus/>
    <ChangeName/>
    <UpdateAge/>
    <UpdateCity/>
    <Skills/>
    <RemoveItem/>
    <Student/>
    <EvenOdd/>
    <Form/>
    <Product/>
    <Numbers/>
    <Profile/>
    </>
  )
}
export default App