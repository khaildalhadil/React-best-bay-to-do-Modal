import { useState } from "react";
import styled from "styled-components";

export default function Modal({children}) {

  const HomeComponent = styled.div`
    width: 100vw;
    height: 100vh;
    background-color: aliceblue;
  `
  const BackgroundComponent = styled.div`
    position: absolute;
    background-color: chocolate;
    width: 100vw;
    height: 100vh;
    z-index: 10;
  `

  const Modal = styled.div`
    position: absolute;
    top: 10%;
    left: 26%;
    width: 50vw;
    height: 50vh;
    background-color: brown;
    color: #fff;
    z-index: 11;
  `

  const [show, setShow] = useState(false);

  return(
    <>
      <HomeComponent>
        <button onClick={() => setShow(true)}>Show</button>
        {show && 
          <BackgroundComponent onClick={()=> setShow(false)}>
            <Modal onClick={(e)=> e.stopPropagation()}>
              <button onClick={()=> setShow(false)}>X</button>
              {children}
            </Modal>
          </BackgroundComponent>    
        }
      </HomeComponent>
    </>
  )
}
