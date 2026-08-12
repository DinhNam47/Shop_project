import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import{
  BrowserRouter,
  Routes,
  Route
}from "react-router-dom";
import MemberIndex from './component/member/MemberIndex';
import Update from './component/member/Update';
import ForgotPassword from './component/member/ForgotPassword';
import ResetPassword from './component/member/ResetPassword';
import BlogList from './component/Blog/BlogList';
import BlogDetail from './component/Blog/BlogDetail';
import Add_product from './component/Product/Add_product';
import My_product from './component/Product/My_product';
import EditProduct from './component/Product/Edit_product';
import Home_product from './component/Product/Home_product';
import Product_detail from './component/Product/Product_detail';
import SearchProvider from './component/Context/SearchContext';
import Search from './component/Product/Search';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <SearchProvider>
        <App>
        <Routes>
          <Route path='/member/login-register' element={<MemberIndex/>}/>
          <Route path='/member/update' element={<Update/>}/>
          <Route path="/forgot-password" element={<ForgotPassword/>} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path='/blog/list' element={<BlogList/>}/>
          <Route path='/blog/detail/:id' element={<BlogDetail/>}/>
          <Route path='/account/product/create' element={<Add_product/>}/>
          <Route path='/account/product/list' element={<My_product/>}/>
          <Route path='/account/product/edit/:id' element={<EditProduct/>}/>
          <Route path='/Home' element={<Home_product/>}/>
          <Route path='/home/product/detail/:id' element={<Product_detail/>}/>
          <Route path='/Search-advanced' element={<Search/>}/>
        </Routes>
      </App>
      </SearchProvider>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
