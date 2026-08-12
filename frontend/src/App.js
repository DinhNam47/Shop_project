import './App.css';
import Footer from './component/layout/Footer';
import Hearder from './component/layout/Header';
import MenuAcc from './component/layout/MenuAcc';
import MenuLeft from './component/layout/MenuLeft';
import { useLocation } from 'react-router-dom';
function App(props) {
  let params1 = useLocation();
  // console.log(params1)
  return (
    <>
      <Hearder/>
      <section>
        <div className='container'>
          <div className='row'>
            {params1['pathname'].includes('cart') ? null : params1['pathname'].includes("account") ? <MenuAcc/> : <MenuLeft/>}
            
              {/* <MenuLeft/> */}
              {props.children}
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
}

export default App;
