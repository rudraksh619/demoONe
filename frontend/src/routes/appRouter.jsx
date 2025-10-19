import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignIn from "../components/SignIn";
import SignUp from "../components/SignUp";
import Home from "../components/Home";
import SearchPage from "../components/SearchPage";
import ChatPage from "../components/ChatPage";
import { Toaster } from "react-hot-toast";

const AppRouter = () => {
  return (
    <BrowserRouter>
    <Toaster
    position="top-right"
    />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path = "/signin"  element = {<SignIn/>} />
        <Route path="/signup" element = {<SignUp/>}></Route>
        <Route path="/search-page" element = {<SearchPage/>}></Route>
        <Route path="/chat-page/:id" element = {<ChatPage/>} ></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
