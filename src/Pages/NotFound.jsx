import { Headers } from "../Components/Headers";
import '../Components/header.css'
import './NotFound.css'
export function NotFound({cart}){
  return (
<>
<title>Not Found</title>
<Headers cart={cart}/>
<div className="page">

  <h1 className="page-detail">404 Not Found</h1>
</div>
</>

  )
} 